import { ExternalLink, Moon, Sun } from "lucide-react";
import { AccentBar } from "./components/AccentBar";
import { AllFlavorsGrid } from "./components/AllFlavorsGrid";
import { FlavorDetailView } from "./components/FlavorDetailView";
import { FlavorTabs } from "./components/FlavorTabs";
import { UPSTREAM_CONFIG, getUpstreamRepoUrl } from "./data/catalog";
import { useHostAppearance } from "./hooks/useHostAppearance";
import { usePickerState } from "./hooks/usePickerState";

export function App() {
  const { view, accent, variant, setView, setAccent, setVariant, openFlavorDetail } =
    usePickerState();
  const { resolvedDark, cycleAppearance } = useHostAppearance();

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
              {resolvedDark ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl space-y-5 px-4 py-6 sm:px-6 sm:py-8">
        {/* Controls Card */}
        <section className="space-y-4 rounded-2xl border border-[var(--host-border)] bg-[var(--host-surface)] p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <FlavorTabs view={view} accent={accent} onSelectView={setView} />
            <p className="text-xs text-[var(--host-muted)]">
              {view === "all"
                ? "Click any flavor card to inspect tokens and export."
                : "URL stays synced for easy sharing."}
            </p>
          </div>

          <AccentBar accent={accent} view={view} onSelectAccent={setAccent} />
        </section>

        {/* Preview Stage */}
        {view === "all" ? (
          <AllFlavorsGrid accent={accent} onOpenFlavor={openFlavorDetail} />
        ) : (
          <FlavorDetailView
            flavor={view}
            accent={accent}
            variant={variant}
            onChangeVariant={setVariant}
            onBackToAll={() => setView("all")}
          />
        )}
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
            . Scoped theme CSS runs isolated per preview.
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
