import { Moon, Sun } from "lucide-react";
import type { VariantMode } from "../types/theme";

interface VariantToggleProps {
  variant: VariantMode;
  onChange: (variant: VariantMode) => void;
  compact?: boolean;
}

export function VariantToggle({
  variant,
  onChange,
  compact = false,
}: VariantToggleProps) {
  return (
    <div
      role="group"
      aria-label="Theme variant preview"
      onClick={(event) => event.stopPropagation()}
      className="inline-flex items-center rounded-lg border border-[var(--host-border)] bg-[var(--host-code-bg)] p-0.5"
    >
      <button
        type="button"
        aria-pressed={variant === "dark"}
        onClick={() => onChange("dark")}
        className={`inline-flex items-center gap-1 rounded-md font-medium transition-colors cursor-pointer ${
          compact ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs"
        } ${
          variant === "dark"
            ? "bg-[var(--host-tab-active)] text-[var(--host-fg)] shadow-xs"
            : "text-[var(--host-muted)] hover:text-[var(--host-fg)]"
        }`}
      >
        <Moon className="h-3 w-3" />
        <span>Dark</span>
      </button>
      <button
        type="button"
        aria-pressed={variant === "light"}
        onClick={() => onChange("light")}
        className={`inline-flex items-center gap-1 rounded-md font-medium transition-colors cursor-pointer ${
          compact ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs"
        } ${
          variant === "light"
            ? "bg-[var(--host-tab-active)] text-[var(--host-fg)] shadow-xs"
            : "text-[var(--host-muted)] hover:text-[var(--host-fg)]"
        }`}
      >
        <Sun className="h-3 w-3" />
        <span>{compact ? "Light" : "Light (Latte)"}</span>
      </button>
    </div>
  );
}
