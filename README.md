<img src="assets/icon.svg" width="64" height="64" alt="">

# t3-code-theme-picker

Interactive static web app for browsing, previewing, inspecting, and exporting all **56 Catppuccin themes for [T3 Code](https://t3.codes)** (4 flavors × 14 accents).

## Features

- **Real T3 Code Live Preview**: Embeds an in-browser static build of the MIT-licensed [`pingdotgg/t3code`](https://github.com/pingdotgg/t3code) web app backed by a mock environment. Switching flavors, accents, or Dark/Light variants updates the running app live via `localStorage` and T3 Code's native theme/CSS engine.
- **4 Flavors × 14 Accents**: Switch between Latte, Frappé, Macchiato, and Mocha plus all 14 Catppuccin accents.
- **Dark / Light (`variants.light`) Toggle**: Preview the bundled Latte light variant inside Frappé, Macchiato, and Mocha themes.
- **Token Inspector**: Searchable, grouped color role swatches (plus `--catppuccin-interaction` / `--catppuccin-sidebar-interaction` CSS tokens) with click-to-copy hex values.
- **Export & Install**: Copy full theme JSON, download `catppuccin-<flavor>-<accent>.json`, copy `t3 theme set` CLI command, open the raw GitHub JSON file, or copy a shareable URL (`?flavor=mocha&accent=lavender`).

## Development

```sh
pnpm install
pnpm fetch:demo   # downloads prebuilt public/t3-demo from the demo-assets release
pnpm dev
```

To rebuild the T3 Code demo bundle from source (pinned in [`t3code-demo/t3code-ref.json`](./t3code-demo/t3code-ref.json)):

```sh
pnpm build:demo
```

Build and typecheck:

```sh
pnpm typecheck
pnpm build
```

## Syncing Upstream Themes

The upstream repository is configured in [`theme-source.config.json`](./theme-source.config.json). When the Catppuccin port moves from `ncn1issad/t3-code` to `catppuccin/t3-code`, update `owner` in that file and run:

```sh
pnpm sync:themes
```
