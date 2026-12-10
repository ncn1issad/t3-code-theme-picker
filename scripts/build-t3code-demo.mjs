#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { cp, mkdir, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const OVERLAY_DIR = path.join(ROOT_DIR, "t3code-demo");
const OUTPUT_DIR = path.join(ROOT_DIR, "public", "t3-demo");
const REF_CONFIG_PATH = path.join(OVERLAY_DIR, "t3code-ref.json");

function run(cmd, args, cwd, extraEnv = {}) {
  console.log(`[build-t3code-demo] $ ${cmd} ${args.join(" ")}`);
  execFileSync(cmd, args, {
    cwd,
    stdio: "inherit",
    env: { ...process.env, ...extraEnv },
  });
}

function parseArgs(argv) {
  let t3codeDir = null;
  let skipInstall = false;
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--t3code-dir" && argv[i + 1]) {
      t3codeDir = path.resolve(argv[i + 1]);
      i += 1;
    } else if (arg === "--skip-install") {
      skipInstall = true;
    }
  }
  return { t3codeDir, skipInstall };
}

async function main() {
  const { t3codeDir: providedDir, skipInstall } = parseArgs(process.argv.slice(2));
  const refConfig = JSON.parse(await readFile(REF_CONFIG_PATH, "utf8"));

  let workDir = providedDir;
  let ownsTempDir = false;

  if (!workDir) {
    workDir = await mkdtemp(path.join(os.tmpdir(), "t3code-demo-build-"));
    ownsTempDir = true;
    run("git", ["init", "-q"], workDir);
    run("git", ["fetch", "-q", "--depth", "1", refConfig.repo, refConfig.ref], workDir);
    run("git", ["checkout", "-q", "FETCH_HEAD"], workDir);
  }

  try {
    const webDir = path.join(workDir, "apps", "web");
    const demoSrcDir = path.join(webDir, "src", "demo");

    await mkdir(demoSrcDir, { recursive: true });
    for (const file of ["driver.ts", "router.ts", "fixtures.ts", "main.tsx"]) {
      await cp(path.join(OVERLAY_DIR, file), path.join(demoSrcDir, file));
    }
    await cp(
      path.join(OVERLAY_DIR, "vite.demo.config.ts"),
      path.join(webDir, "vite.demo.config.ts"),
    );

    // Derive demo.html from upstream index.html so the theme boot script stays identical to T3 Code.
    const indexHtml = await readFile(path.join(webDir, "index.html"), "utf8");
    const demoHtml = indexHtml
      .replaceAll('href="/favicon.ico"', 'href="./favicon.ico"')
      .replaceAll('href="/apple-touch-icon.png"', 'href="./apple-touch-icon.png"')
      .replaceAll('src="/apple-touch-icon.png"', 'src="./apple-touch-icon.png"')
      .replaceAll('href="/manifest.webmanifest"', 'href="./manifest.webmanifest"')
      .replace('src="/src/bootstrap.ts"', 'src="/src/demo/main.tsx"');

    if (!demoHtml.includes('src="/src/demo/main.tsx"')) {
      throw new Error("Failed to rewrite bootstrap script in upstream apps/web/index.html");
    }
    await writeFile(path.join(webDir, "demo.html"), demoHtml, "utf8");

    if (!skipInstall || !existsSync(path.join(workDir, "node_modules"))) {
      run("pnpm", ["install", "--frozen-lockfile", "--filter", "@t3tools/web..."], workDir);
    }

    run(
      "pnpm",
      ["exec", "vp", "build", "--config", "vite.demo.config.ts"],
      webDir,
      {
        T3CODE_WEB_SOURCEMAP: "0",
        T3CODE_BUILT_DEV: "0",
      },
    );

    const distDemoDir = path.join(webDir, "dist-demo");
    if (!existsSync(path.join(distDemoDir, "demo.html"))) {
      throw new Error(`Expected built demo at ${path.join(distDemoDir, "demo.html")}`);
    }

    await rm(OUTPUT_DIR, { recursive: true, force: true });
    await mkdir(path.dirname(OUTPUT_DIR), { recursive: true });
    await cp(distDemoDir, OUTPUT_DIR, { recursive: true });

    // Drop lazy Office/3D/CJK viewer blobs that are never loaded by the theme picker preview.
    const assetsDir = path.join(OUTPUT_DIR, "assets");
    if (existsSync(assetsDir)) {
      const files = await readdir(assetsDir);
      const removable = /^(?:(?:docx|pptx|xlsx|ooxml)_.*\.wasm|.*\.(?:zst|glb))$/;
      await Promise.all(
        files
          .filter((name) => removable.test(name))
          .map((name) => rm(path.join(assetsDir, name), { force: true })),
      );
    }

    console.log(`[build-t3code-demo] Built T3 Code demo bundle into ${path.relative(ROOT_DIR, OUTPUT_DIR)}`);
  } finally {
    if (ownsTempDir) {
      await rm(workDir, { recursive: true, force: true });
    }
  }
}

main().catch((error) => {
  console.error(`[build-t3code-demo] Failed: ${error.message}`);
  process.exit(1);
});
