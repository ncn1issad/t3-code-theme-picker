import { ACCENTS, getTheme } from "../data/catalog";
import type { AccentId, FlavorId, ViewMode } from "../types/theme";

interface AccentBarProps {
  accent: AccentId;
  view: ViewMode;
  onSelectAccent: (accent: AccentId) => void;
}

export function AccentBar({ accent, view, onSelectAccent }: AccentBarProps) {
  const swatchFlavor: FlavorId = view === "all" ? "mocha" : view;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium tracking-wide uppercase text-[var(--host-muted)]">
          Accent ({ACCENTS.length})
        </span>
        <span className="font-mono text-xs text-[var(--host-muted)]">
          {getTheme(swatchFlavor, accent).colors.accent}
        </span>
      </div>

      <div
        role="radiogroup"
        aria-label="Catppuccin accent color"
        className="flex flex-wrap gap-1.5"
      >
        {ACCENTS.map((item) => {
          const isSelected = item.id === accent;
          const dotColor = getTheme(swatchFlavor, item.id).colors.accent;

          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelectAccent(item.id)}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                isSelected
                  ? "border-[var(--host-strong-border)] bg-[var(--host-surface-elevated)] text-[var(--host-fg)] shadow-xs"
                  : "border-[var(--host-border)] bg-[var(--host-surface)] text-[var(--host-muted)] hover:border-[var(--host-strong-border)] hover:text-[var(--host-fg)]"
              }`}
              style={
                isSelected
                  ? {
                      boxShadow: `0 0 0 1px ${dotColor}`,
                      borderColor: dotColor,
                    }
                  : undefined
              }
            >
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-black/15"
                style={{ backgroundColor: dotColor }}
                aria-hidden="true"
              />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
