import { useMemo, useState } from "react";
import { Check, Copy, Search } from "lucide-react";
import {
  TOKEN_GROUPS,
  extractInteractionTokens,
  getActiveColors,
  getEffectiveAppearance,
} from "../data/catalog";
import { useCopyFeedback } from "../hooks/useCopyFeedback";
import type { T3ThemeFile, VariantMode } from "../types/theme";

interface TokenInspectorProps {
  theme: T3ThemeFile;
  variant: VariantMode;
}

export function TokenInspector({ theme, variant }: TokenInspectorProps) {
  const [query, setQuery] = useState("");
  const { copiedKey, copy } = useCopyFeedback();

  const colors = getActiveColors(theme, variant);
  const appearance = getEffectiveAppearance(theme, variant);
  const interactionTokens = useMemo(
    () => extractInteractionTokens(theme, appearance),
    [theme, appearance],
  );

  const normalizedQuery = query.trim().toLowerCase();

  const filteredGroups = useMemo(() => {
    if (!normalizedQuery) return TOKEN_GROUPS;
    return TOKEN_GROUPS.map((group) => ({
      ...group,
      roles: group.roles.filter((entry) => {
        const hex = colors[entry.role].toLowerCase();
        return (
          entry.role.toLowerCase().includes(normalizedQuery) ||
          entry.label.toLowerCase().includes(normalizedQuery) ||
          hex.includes(normalizedQuery) ||
          group.label.toLowerCase().includes(normalizedQuery)
        );
      }),
    })).filter((group) => group.roles.length > 0);
  }, [colors, normalizedQuery]);

  const interactionEntries = useMemo(() => {
    const list = [
      interactionTokens.interaction
        ? {
            id: "--catppuccin-interaction",
            label: "Interaction Hover / Active",
            hex: interactionTokens.interaction,
          }
        : null,
      interactionTokens.sidebarInteraction
        ? {
            id: "--catppuccin-sidebar-interaction",
            label: "Sidebar Interaction",
            hex: interactionTokens.sidebarInteraction,
          }
        : null,
    ].filter((item): item is { id: string; label: string; hex: string } => item !== null);

    if (!normalizedQuery) return list;
    return list.filter(
      (item) =>
        item.id.toLowerCase().includes(normalizedQuery) ||
        item.label.toLowerCase().includes(normalizedQuery) ||
        item.hex.toLowerCase().includes(normalizedQuery),
    );
  }, [interactionTokens, normalizedQuery]);

  return (
    <section className="rounded-xl border border-[var(--host-border)] bg-[var(--host-surface)] p-4 sm:p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-[var(--host-fg)]">
            Token Inspector
          </h2>
          <p className="mt-0.5 text-xs text-[var(--host-muted)]">
            Showing{" "}
            <span className="font-medium text-[var(--host-fg)]">
              {appearance === "light" && theme.appearance === "dark"
                ? "variants.light (Latte)"
                : "colors"}
            </span>{" "}
            — click any swatch to copy its hex value.
          </p>
        </div>

        <label className="relative flex items-center sm:w-64">
          <Search className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-[var(--host-muted)]" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter tokens or hex..."
            className="w-full rounded-lg border border-[var(--host-border)] bg-[var(--host-code-bg)] py-1.5 pr-3 pl-8 text-xs text-[var(--host-fg)] placeholder:text-[var(--host-muted)] outline-none focus:border-[var(--host-strong-border)]"
          />
        </label>
      </div>

      {/* Interaction CSS Variables */}
      {interactionEntries.length > 0 && (
        <div className="space-y-2">
          <div>
            <h3 className="text-xs font-semibold text-[var(--host-fg)]">
              Scoped CSS Interaction Tokens
            </h3>
            <p className="text-[11px] text-[var(--host-muted)]">
              Defined in the theme&apos;s <code className="font-mono">css</code> block for hover, focus, and active states.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {interactionEntries.map((item) => {
              const isCopied = copiedKey === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => copy(item.id, item.hex)}
                  className="group flex items-center justify-between gap-3 rounded-lg border border-[var(--host-border)] bg-[var(--host-surface-elevated)] px-3 py-2 text-left transition-colors hover:border-[var(--host-strong-border)] cursor-pointer"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className="h-6 w-6 shrink-0 rounded-md border border-black/15 shadow-xs"
                      style={{ backgroundColor: item.hex }}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-medium text-[var(--host-fg)]">
                        {item.label}
                      </div>
                      <div className="truncate font-mono text-[11px] text-[var(--host-muted)]">
                        {item.id}
                      </div>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5 font-mono text-xs text-[var(--host-muted)] group-hover:text-[var(--host-fg)]">
                    <span>{item.hex}</span>
                    {isCopied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="h-3 w-3 opacity-60 group-hover:opacity-100" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Color Role Groups */}
      {filteredGroups.length === 0 && interactionEntries.length === 0 ? (
        <div className="rounded-lg border border-dashed border-[var(--host-border)] py-8 text-center text-xs text-[var(--host-muted)]">
          No color roles match &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="space-y-5">
          {filteredGroups.map((group) => (
            <div key={group.id} className="space-y-2">
              <div>
                <h3 className="text-xs font-semibold text-[var(--host-fg)]">
                  {group.label}
                </h3>
                <p className="text-[11px] text-[var(--host-muted)]">
                  {group.description}
                </p>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {group.roles.map((entry) => {
                  const hex = colors[entry.role];
                  const isCopied = copiedKey === entry.role;

                  return (
                    <button
                      key={entry.role}
                      type="button"
                      onClick={() => copy(entry.role, hex)}
                      className="group flex items-center justify-between gap-2.5 rounded-lg border border-[var(--host-border)] bg-[var(--host-surface-elevated)] px-2.5 py-2 text-left transition-colors hover:border-[var(--host-strong-border)] cursor-pointer"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          className="h-6 w-6 shrink-0 rounded-md border border-black/15 shadow-xs"
                          style={{ backgroundColor: hex }}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <div className="truncate text-xs font-medium text-[var(--host-fg)]">
                            {entry.label}
                          </div>
                          <div className="truncate font-mono text-[10px] text-[var(--host-muted)]">
                            {entry.role}
                          </div>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-[var(--host-muted)] group-hover:text-[var(--host-fg)]">
                        <span>{hex}</span>
                        {isCopied ? (
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="h-3 w-3 opacity-60 group-hover:opacity-100" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
