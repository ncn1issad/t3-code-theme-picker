<img src="assets/icon.svg" width="64" height="64" alt="">

# t3-code-theme-picker

Interactive static web app for browsing, previewing, inspecting, and exporting all **56 Catppuccin themes for [T3 Code](https://t3.codes)** (4 flavors × 14 accents).

## Features

- **All 4 Flavors Comparison**: 2×2 side-by-side grid for Latte, Frappé, Macchiato, and Mocha, plus dedicated single-flavor detail views.
- **14 Catppuccin Accents**: Live accent pill bar updating all visible previews immediately.
- **Dark / Light (`variants.light`) Toggle**: Preview the bundled Latte light variant included inside Frappé, Macchiato, and Mocha themes.
- **Authentic Isolated T3 Code Preview**: Renders sidebar, toolbar, message bubble, search & active search highlights, code block, semantic chips, focus-ring composer, and terminal strip — with each theme's scoped `css` hover/active rules isolated per preview container.
- **Token Inspector**: Searchable, grouped color role swatches (plus `--catppuccin-interaction` CSS tokens) with click-to-copy hex values.
- **Export & Install**: Copy full theme JSON, download `catppuccin-<flavor>-<accent>.json`, copy `t3 theme set` CLI command, open the raw GitHub JSON file, or copy a shareable URL (`?flavor=mocha&accent=lavender`).

## Development

```sh
pnpm install
pnpm dev
```

Build and typecheck:

```sh
pnpm typecheck
pnpm build
```

## Syncing Upstream Themes

The upstream repository is configured in a single file: [`theme-source.config.json`](./theme-source.config.json).

When the Catppuccin port moves from `ncn1issad/t3-code` to `catppuccin/t3-code`, update `owner` in `theme-source.config.json` and re-run:

```sh
pnpm sync:themes
```

For offline local development against a local clone of the port repository, pass `--local` (or set `LOCAL_THEMES_DIR`):

```sh
node scripts/sync-themes.mjs --local
```
