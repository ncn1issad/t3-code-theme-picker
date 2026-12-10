import { ArrowLeft, Sun } from "lucide-react";
import {
  ACCENT_MAP,
  FLAVOR_MAP,
  getTheme,
  getThemeFilename,
} from "../data/catalog";
import type { AccentId, FlavorId, VariantMode } from "../types/theme";
import { ExportPanel } from "./ExportPanel";
import { T3WorkspacePreview } from "./T3WorkspacePreview";
import { TokenInspector } from "./TokenInspector";
import { VariantToggle } from "./VariantToggle";

interface FlavorDetailViewProps {
  flavor: FlavorId;
  accent: AccentId;
  variant: VariantMode;
  onChangeVariant: (variant: VariantMode) => void;
  onBackToAll: () => void;
}

export function FlavorDetailView({
  flavor,
  accent,
  variant,
  onChangeVariant,
  onBackToAll,
}: FlavorDetailViewProps) {
  const flavorMeta = FLAVOR_MAP[flavor];
  const accentMeta = ACCENT_MAP[accent];
  const theme = getTheme(flavor, accent);
  const effectiveVariant: VariantMode = flavorMeta.hasLightVariant ? variant : "light";

  return (
    <div className="space-y-5">
      {/* Detail Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-[var(--host-border)] bg-[var(--host-surface)] px-4 py-3.5">
        <div className="flex items-start sm:items-center gap-3">
          <button
            type="button"
            onClick={onBackToAll}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--host-border)] bg-[var(--host-surface-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--host-fg)] transition-colors hover:border-[var(--host-strong-border)] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All 4</span>
          </button>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-semibold text-[var(--host-fg)]">
                {theme.name}
              </h2>
              <span
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--host-border)] bg-[var(--host-code-bg)] px-2 py-0.5 font-mono text-[11px] text-[var(--host-muted)]"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: theme.colors.accent }}
                  aria-hidden="true"
                />
                {accentMeta.label}
              </span>
            </div>
            <p className="mt-0.5 font-mono text-xs text-[var(--host-muted)]">
              {getThemeFilename(flavor, accent)} · {flavorMeta.tagline}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-center">
          {flavorMeta.hasLightVariant ? (
            <VariantToggle variant={effectiveVariant} onChange={onChangeVariant} />
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--host-border)] bg-[var(--host-code-bg)] px-2.5 py-1 text-xs font-medium text-[var(--host-muted)]">
              <Sun className="h-3.5 w-3.5" />
              <span>Light flavor only</span>
            </span>
          )}
        </div>
      </div>

      {/* Full Interactive Preview */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 px-0.5 text-xs text-[var(--host-muted)]">
          <span>
            Interactive T3 Code workspace preview — click sidebar threads, hover controls, or type in the composer.
          </span>
          {flavorMeta.hasLightVariant && effectiveVariant === "light" && (
            <span className="font-medium text-[var(--host-fg)]">
              Previewing bundled <code className="font-mono">variants.light</code> (Latte)
            </span>
          )}
        </div>
        <T3WorkspacePreview
          theme={theme}
          variant={effectiveVariant}
          compact={false}
          interactive={true}
        />
      </div>

      {/* Export Actions */}
      <ExportPanel flavor={flavor} accent={accent} theme={theme} />

      {/* Token Inspector */}
      <TokenInspector theme={theme} variant={effectiveVariant} />
    </div>
  );
}
