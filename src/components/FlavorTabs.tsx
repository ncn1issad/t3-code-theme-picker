import { FLAVORS, getTheme } from "../data/catalog";
import type { AccentId, FlavorId } from "../types/theme";

interface FlavorTabsProps {
  flavor: FlavorId;
  accent: AccentId;
  onSelectFlavor: (flavor: FlavorId) => void;
}

export function FlavorTabs({ flavor, accent, onSelectFlavor }: FlavorTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Catppuccin flavor"
      className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[var(--host-border)] bg-[var(--host-code-bg)] p-1"
    >
      {FLAVORS.map((item) => {
        const isSelected = item.id === flavor;
        const accentHex = getTheme(item.id, accent).colors.accent;

        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelectFlavor(item.id)}
            className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              isSelected
                ? "bg-[var(--host-tab-active)] text-[var(--host-fg)] shadow-xs"
                : "text-[var(--host-muted)] hover:text-[var(--host-fg)]"
            }`}
          >
            <span
              className="relative inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border border-black/15"
              style={{ backgroundColor: item.baseHex }}
              aria-hidden="true"
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: accentHex }}
              />
            </span>
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
