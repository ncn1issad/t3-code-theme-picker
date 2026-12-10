import { ExternalLink, Moon, Sun } from "lucide-react";
import { AccentBar } from "./components/AccentBar";
import { ExportPanel } from "./components/ExportPanel";
import { FlavorTabs } from "./components/FlavorTabs";
import { T3LivePreview } from "./components/T3LivePreview";
import { TokenInspector } from "./components/TokenInspector";
import { VariantToggle } from "./components/VariantToggle";
import {
  ACCENT_MAP,
  FLAVOR_MAP,
  UPSTREAM_CONFIG,
  getTheme,
  getThemeFilename,
  getUpstreamRepoUrl,
} from "./data/catalog";
import { useHostAppearance } from "./hooks/useHostAppearance";
import { usePickerState } from "./hooks/usePickerState";
import type { VariantMode } from "./types/theme";

export function App() {
  const { flavor, accent, variant, setFlavor, setAccent, setVariant } = usePickerState();
  const { resolvedDark, cycleAppearance } = useHostAppearance();

  const flavorMeta = FLAVOR_MAP[flavor];
  const accentMeta = ACCENT_MAP[accent];
  const theme = getTheme(flavor, accent);
  const effectiveVariant: VariantMode = flavorMeta.hasLightVariant ? variant : "light";

  return (
    <div className="min-h-screen bg-[var(--host-bg)] text-[var(--host-fg)] transition-colors">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 border-b border-[var(--host-border)] bg-[var(--host-header-bg)] backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <img
              src="./icon.svg"
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 shrink-0 rounded-lg shadow-xs"
            />
            <div className="min-w-0">
              <h1 className="truncate text-sm font-semibold tracking-tight sm:text-base">
                Catppuccin for T3 Code
              </h1>
              <p className="hidden text-xs text-[var(--host-muted)] sm:block">
                56 themes · 4 flavors × 14 accents
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={getUpstreamRepoUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--host-border)] bg-[var(--host-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--host-fg)] transition-colors hover:border-[var(--host-strong-border)]"
            >
              <span className="hidden sm:inline font-mono text-[11px]">
                {UPSTREAM_CONFIG.owner}/{UPSTREAM_CONFIG.repo}
              </span>
              <span className="sm:hidden">GitHub</span>
              <ExternalLink className="h-3.5 w-3.5 text-[var(--host-muted)]" />
            </a>

            <button
              type="button"
              onClick={cycleAppearance}
              aria-label={`Switch page appearance to ${resolvedDark ? "light" : "dark"} mode`}
              title={`Switch page to ${resolvedDark ? "light" : "dark"} mode`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--host-border)] bg-[var(--host-surface)] text-[var(--host-fg)] transition-colors hover:border-[var(--host-strong-border)] cursor-pointer"
            >
              {resolvedDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl space-y-5 px-4 py-6 sm:px-6 sm:py-8">
        {/* Controls Card */}
        <section className="space-y-4 rounded-2xl border border-[var(--host-border)] bg-[var(--host-surface)] p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <FlavorTabs flavor={flavor} accent={accent} onSelectFlavor={setFlavor} />
              <div className="hidden md:flex items-center gap-2 text-xs text-[var(--host-muted)]">
                <span className="font-semibold text-[var(--host-fg)]">{theme.name}</span>
                <span>·</span>
                <span className="font-mono text-[11px]">{getThemeFilename(flavor, accent)}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-center">
              {flavorMeta.hasLightVariant ? (
                <VariantToggle variant={effectiveVariant} onChange={setVariant} />
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--host-border)] bg-[var(--host-code-bg)] px-2.5 py-1 text-xs font-medium text-[var(--host-muted)]">
                  <Sun className="h-3.5 w-3.5" />
                  <span>Light flavor only</span>
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--host-muted)] md:hidden">
            <span className="font-semibold text-[var(--host-fg)]">{theme.name}</span>
            <span>·</span>
            <span className="font-mono text-[11px]">{accentMeta.label}</span>
          </div>

          <AccentBar accent={accent} flavor={flavor} onSelectAccent={setAccent} />
        </section>

        {/* Live Real T3 Code Preview */}
        <T3LivePreview theme={theme} variant={effectiveVariant} />

        {/* Export & Install Actions */}
        <ExportPanel flavor={flavor} accent={accent} theme={theme} />

        {/* Token Inspector */}
        <TokenInspector theme={theme} variant={effectiveVariant} />
      </main>

      {/* Footer */}
      <footer className="mt-8 border-t border-[var(--host-border)] py-6 text-center text-xs text-[var(--host-muted)]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6">
          <span>
            Catppuccin palette for{" "}
            <a
              href="https://t3.codes"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[var(--host-fg)] hover:underline"
            >
              T3 Code
            </a>
            . Live preview runs the MIT-licensed T3 Code web app.
          </span>
          <span className="font-mono text-[11px]">
            Source: {UPSTREAM_CONFIG.owner}/{UPSTREAM_CONFIG.repo}@{UPSTREAM_CONFIG.branch}
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
