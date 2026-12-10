#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const OUTPUT_DIR = path.join(ROOT_DIR, "public", "t3-demo");
const REPO = process.env.DEMO_ASSETS_REPO || "ncn1issad/t3-code-theme-picker";
const RELEASE_TAG = process.env.DEMO_ASSETS_TAG || "demo-assets";
const ASSET_NAME = "t3-demo.tar.gz";

async function main() {
  if (existsSync(path.join(OUTPUT_DIR, "demo.html")) && !process.argv.includes("--force")) {
    console.log("[fetch-t3code-demo] public/t3-demo already present (pass --force to re-download).");
    return;
  }

  const url = `https://github.com/${REPO}/releases/download/${RELEASE_TAG}/${ASSET_NAME}`;
  console.log(`[fetch-t3code-demo] Downloading ${url}`);
  const headers = { "User-Agent": "t3-code-theme-picker" };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} downloading ${url}`);
  }

  const archivePath = path.join(os.tmpdir(), `t3-demo-${Date.now()}.tar.gz`);
  const bytes = Buffer.from(await res.arrayBuffer());
  await writeFile(archivePath, bytes);

  try {
    await rm(OUTPUT_DIR, { recursive: true, force: true });
    await mkdir(path.join(ROOT_DIR, "public"), { recursive: true });
    execFileSync("tar", ["-xzf", archivePath, "-C", path.join(ROOT_DIR, "public")], {
      stdio: "inherit",
    });
  } finally {
    await rm(archivePath, { force: true });
  }

  if (!existsSync(path.join(OUTPUT_DIR, "demo.html"))) {
    throw new Error("Extracted archive did not contain public/t3-demo/demo.html");
  }
  console.log("[fetch-t3code-demo] Restored public/t3-demo from release archive.");
}

main().catch((error) => {
  console.error(`[fetch-t3code-demo] Failed: ${error.message}`);
  process.exit(1);
});
