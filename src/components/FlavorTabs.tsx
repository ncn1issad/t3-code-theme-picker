import { LayoutGrid } from "lucide-react";
import { FLAVORS, getTheme } from "../data/catalog";
import type { AccentId, ViewMode } from "../types/theme";

interface FlavorTabsProps {
  view: ViewMode;
  accent: AccentId;
  onSelectView: (view: ViewMode) => void;
}

export function FlavorTabs({ view, accent, onSelectView }: FlavorTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Catppuccin flavor view"
      className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[var(--host-border)] bg-[var(--host-surface)] p-1"
    >
      <button
        type="button"
        role="tab"
        aria-selected={view === "all"}
        onClick={() => onSelectView("all")}
        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
          view === "all"
            ? "bg-[var(--host-tab-active)] text-[var(--host-fg)] shadow-xs"
            : "text-[var(--host-muted)] hover:text-[var(--host-fg)]"
        }`}
      >
        <LayoutGrid className="h-3.5 w-3.5" />
        <span>All 4</span>
      </button>

      {FLAVORS.map((flavor) => {
        const isSelected = view === flavor.id;
        const accentHex = getTheme(flavor.id, accent).colors.accent;

        return (
          <button
            key={flavor.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelectView(flavor.id)}
            className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              isSelected
                ? "bg-[var(--host-tab-active)] text-[var(--host-fg)] shadow-xs"
                : "text-[var(--host-muted)] hover:text-[var(--host-fg)]"
            }`}
          >
            <span
              className="relative inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border border-black/15"
              style={{ backgroundColor: flavor.baseHex }}
              aria-hidden="true"
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: accentHex }}
              />
            </span>
            <span>{flavor.label}</span>
          </button>
        );
      })}
    </div>
  );
}
