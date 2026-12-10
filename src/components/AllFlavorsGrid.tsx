import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { FLAVORS, getTheme } from "../data/catalog";
import type { AccentId, FlavorId, VariantMode } from "../types/theme";
import { T3WorkspacePreview } from "./T3WorkspacePreview";
import { VariantToggle } from "./VariantToggle";

interface AllFlavorsGridProps {
  accent: AccentId;
  onOpenFlavor: (flavor: FlavorId, variant?: VariantMode) => void;
}

export function AllFlavorsGrid({ accent, onOpenFlavor }: AllFlavorsGridProps) {
  const [cardVariants, setCardVariants] = useState<Partial<Record<FlavorId, VariantMode>>>({});

  return (
    <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-2">
      {FLAVORS.map((flavor) => {
        const theme = getTheme(flavor.id, accent);
        const activeVariant: VariantMode = flavor.hasLightVariant
          ? (cardVariants[flavor.id] ?? "dark")
          : "light";

        return (
          <article
            key={flavor.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--host-border)] bg-[var(--host-surface)] transition-all hover:border-[var(--host-strong-border)] hover:shadow-md"
          >
            {/* Card Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenFlavor(flavor.id, activeVariant)}
                    className="text-left text-sm font-semibold text-[var(--host-fg)] hover:underline cursor-pointer"
                  >
                    {flavor.label}
                  </button>
                  <div className="flex items-center gap-1" aria-hidden="true">
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-black/15"
                      style={{ backgroundColor: flavor.crustHex }}
                    />
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-black/15"
                      style={{ backgroundColor: flavor.baseHex }}
                    />
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-black/15"
                      style={{ backgroundColor: theme.colors.accent }}
                    />
                  </div>
                </div>
                <p className="text-xs text-[var(--host-muted)]">{flavor.tagline}</p>
              </div>

              <div className="flex items-center gap-2">
                {flavor.hasLightVariant ? (
                  <VariantToggle
                    compact
                    variant={activeVariant}
                    onChange={(next) =>
                      setCardVariants((prev) => ({ ...prev, [flavor.id]: next }))
                    }
                  />
                ) : (
                  <span className="rounded-md border border-[var(--host-border)] bg-[var(--host-code-bg)] px-2 py-0.5 text-[11px] font-medium text-[var(--host-muted)]">
                    Light
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => onOpenFlavor(flavor.id, activeVariant)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--host-border)] bg-[var(--host-surface-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--host-fg)] transition-colors hover:border-[var(--host-strong-border)] cursor-pointer"
                >
                  <span>Inspect</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--host-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </div>

            {/* Clickable Preview Body */}
            <div
              role="button"
              tabIndex={0}
              aria-label={`Open ${theme.name} detail view`}
              onClick={() => onOpenFlavor(flavor.id, activeVariant)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onOpenFlavor(flavor.id, activeVariant);
                }
              }}
              className="px-3 pb-3 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--host-strong-border)]"
            >
              <T3WorkspacePreview
                theme={theme}
                variant={activeVariant}
                compact
                interactive={false}
              />
            </div>
          </article>
        );
      })}
    </div>
  );
}
