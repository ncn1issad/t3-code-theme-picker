#!/usr/bin/env node
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const CONFIG_PATH = path.join(ROOT_DIR, "theme-source.config.json");
const OUTPUT_PATH = path.join(ROOT_DIR, "src", "data", "themes.json");
const DEFAULT_LOCAL_FALLBACK = "/home/ncn1/.t3/projects/catppuccin-t3-code/themes";

const FLAVORS = ["latte", "frappe", "macchiato", "mocha"];
const ACCENTS = [
  "rosewater",
  "flamingo",
  "pink",
  "mauve",
  "red",
  "maroon",
  "peach",
  "yellow",
  "green",
  "teal",
  "sky",
  "sapphire",
  "blue",
  "lavender",
];

async function readUpstreamConfig() {
  const raw = await readFile(CONFIG_PATH, "utf8");
  const config = JSON.parse(raw);
  if (!config.owner || !config.repo || !config.branch || !config.themesDir) {
    throw new Error(`Invalid theme-source.config.json: ${raw}`);
  }
  return config;
}

function buildRawUrl(config, filename) {
  return `https://raw.githubusercontent.com/${config.owner}/${config.repo}/${config.branch}/${config.themesDir}/${filename}`;
}

async function fetchRemoteTheme(config, filename) {
  const url = buildRawUrl(config, filename);
  const res = await fetch(url, {
    headers: { "User-Agent": "t3-code-theme-picker-sync" },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${url}`);
  }
  return res.json();
}

async function readLocalTheme(localDir, filename) {
  const filePath = path.join(localDir, filename);
  const raw = await readFile(filePath, "utf8");
  return JSON.parse(raw);
}

function validateTheme(theme, expectedId, flavor) {
  if (!theme || typeof theme !== "object") {
    throw new Error(`Theme ${expectedId} is not an object`);
  }
  if (theme.id !== expectedId) {
    throw new Error(`Theme ID mismatch: expected ${expectedId}, got ${theme.id}`);
  }
  if (!theme.colors || typeof theme.colors !== "object") {
    throw new Error(`Theme ${expectedId} is missing colors`);
  }
  if (flavor !== "latte" && !theme.variants?.light) {
    throw new Error(`Dark theme ${expectedId} is missing variants.light`);
  }
}

async function main() {
  const args = new Set(process.argv.slice(2));
  const preferLocal = args.has("--local");
  const config = await readUpstreamConfig();
  const localDir = process.env.LOCAL_THEMES_DIR || DEFAULT_LOCAL_FALLBACK;
  const hasLocalDir = existsSync(localDir);

  let useLocal = preferLocal;
  if (useLocal && !hasLocalDir) {
    throw new Error(`--local requested, but local themes directory not found: ${localDir}`);
  }

  // Probe one remote file first so we can cleanly fall back to local dev themes if offline.
  if (!useLocal) {
    try {
      await fetchRemoteTheme(config, "catppuccin-mocha-lavender.json");
    } catch (error) {
      if (hasLocalDir) {
        console.warn(
          `[sync-themes] Remote fetch from ${config.owner}/${config.repo}@${config.branch} failed (${error.message}). Falling back to local directory: ${localDir}`,
        );
        useLocal = true;
      } else {
        throw error;
      }
    }
  }

  const entries = [];
  for (const flavor of FLAVORS) {
    for (const accent of ACCENTS) {
      entries.push({
        key: `${flavor}-${accent}`,
        flavor,
        accent,
        id: `catppuccin-${flavor}-${accent}`,
        filename: `catppuccin-${flavor}-${accent}.json`,
      });
    }
  }

  const themes = {};
  const batchSize = useLocal ? 56 : 8;

  for (let i = 0; i < entries.length; i += batchSize) {
    const batch = entries.slice(i, i + batchSize);
    const loaded = await Promise.all(
      batch.map(async (entry) => {
        const theme = useLocal
          ? await readLocalTheme(localDir, entry.filename)
          : await fetchRemoteTheme(config, entry.filename);
        validateTheme(theme, entry.id, entry.flavor);
        return [entry.key, theme];
      }),
    );
    for (const [key, theme] of loaded) {
      themes[key] = theme;
    }
  }

  await mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await writeFile(OUTPUT_PATH, `${JSON.stringify(themes, null, 2)}\n`, "utf8");

  console.log(
    `[sync-themes] Wrote ${Object.keys(themes).length} themes to ${path.relative(ROOT_DIR, OUTPUT_PATH)} (source: ${
      useLocal ? localDir : `${config.owner}/${config.repo}@${config.branch}`
    })`,
  );
}

main().catch((error) => {
  console.error(`[sync-themes] Failed: ${error.message}`);
  process.exit(1);
});
