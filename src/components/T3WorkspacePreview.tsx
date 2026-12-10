import { useId, useMemo, useState, type CSSProperties } from "react";
import {
  AlertCircle,
  AlertTriangle,
  ArrowUp,
  CheckCircle2,
  ChevronDown,
  FileCode2,
  FolderGit2,
  GitBranch,
  Plus,
  Search,
  Sparkles,
  SquareTerminal,
} from "lucide-react";
import {
  getActiveColors,
  getEffectiveAppearance,
  scopeThemeCss,
} from "../data/catalog";
import type { T3ThemeFile, VariantMode } from "../types/theme";

interface T3WorkspacePreviewProps {
  theme: T3ThemeFile;
  variant: VariantMode;
  compact?: boolean;
  interactive?: boolean;
}

interface PreviewThread {
  id: string;
  title: string;
  meta: string;
  running?: boolean;
}

const PREVIEW_THREADS: ReadonlyArray<PreviewThread> = [
  { id: "selected", title: "Catppuccin theme polish", meta: "now" },
  { id: "active", title: "Verify WCAG contrast", meta: "running", running: true },
  { id: "idle-1", title: "Sync 56 flavor JSONs", meta: "12m" },
  { id: "idle-2", title: "Terminal cursor tokens", meta: "1h" },
];

export function T3WorkspacePreview({
  theme,
  variant,
  compact = false,
  interactive = true,
}: T3WorkspacePreviewProps) {
  const rawId = useId();
  const scopeId = useMemo(
    () => `t3p-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`,
    [rawId],
  );

  const [selectedThreadId, setSelectedThreadId] = useState<string>("selected");
  const [composerText, setComposerText] = useState<string>("");
  const [composerFocused, setComposerFocused] = useState<boolean>(true);
  const [activeTerminalTab, setActiveTerminalTab] = useState<"cli" | "tests">("cli");

  const colors = getActiveColors(theme, variant);
  const appearance = getEffectiveAppearance(theme, variant);
  const scopedThemeCss = useMemo(
    () => scopeThemeCss(theme.css, scopeId),
    [theme.css, scopeId],
  );

  const scopeCss = useMemo(() => {
    const s = `[data-t3-preview-scope="${scopeId}"]`;
    return `
${s} .t3p-toolbar-btn {
  background-color: var(--p-toolbar-control);
  color: var(--p-toolbar-control-fg);
  border: 1px solid var(--p-toolbar-border);
  transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease;
}
${s} .t3p-toolbar-btn:hover {
  background-color: var(--p-toolbar-control-hover);
}
${s} .t3p-sidebar-row {
  color: var(--p-sidebar-fg);
  transition: background-color 120ms ease, color 120ms ease;
}
${s} .t3p-sidebar-row:hover {
  background-color: var(--p-sidebar-row-hover);
}
${s} .t3p-sidebar-row[data-row-state="active"] {
  background-color: var(--p-sidebar-row-active);
}
${s} .t3p-sidebar-row[data-row-state="selected"] {
  background-color: var(--p-sidebar-row-selected);
}
${s} .t3p-sidebar-control {
  background-color: var(--p-sidebar-control-surface);
  color: var(--p-sidebar-fg);
  border: 1px solid var(--p-sidebar-border);
  transition: background-color 120ms ease, color 120ms ease;
}
${s} .t3p-sidebar-control:hover {
  background-color: var(--p-sidebar-row-hover);
}
${s} .t3p-composer-box {
  background-color: var(--p-input);
  border: 1px solid var(--p-border);
  transition: box-shadow 140ms ease, border-color 140ms ease;
}
${s} .t3p-composer-box[data-focused="true"],
${s} .t3p-composer-box:focus-within {
  border-color: var(--p-focus);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--p-focus) 38%, transparent);
}
${s} .t3p-composer-input::placeholder {
  color: var(--p-placeholder);
  opacity: 1;
}
${s} .t3p-send-btn {
  background-color: var(--p-message-action);
  color: var(--p-message-action-fg);
  transition: background-color 120ms ease, transform 120ms ease;
}
${s} .t3p-send-btn:hover {
  background-color: var(--p-message-action-hover);
}
${s} .t3p-select-chip {
  background-color: var(--p-surface-raised);
  color: var(--p-secondary-label);
  border: 1px solid var(--p-border);
  transition: background-color 120ms ease, color 120ms ease;
}
${s} .t3p-select-chip:hover {
  background-color: var(--p-surface-overlay);
}
${s} .t3p-term-scroll::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
${s} .t3p-term-scroll::-webkit-scrollbar-thumb {
  background-color: var(--p-terminal-scrollbar);
  border-radius: 999px;
}
${s} .t3p-term-scroll::-webkit-scrollbar-thumb:hover {
  background-color: var(--p-terminal-scrollbar-hover);
}
${scopedThemeCss}
`;
  }, [scopeId, scopedThemeCss]);

  const cssVars = {
    "--p-canvas": colors.canvas,
    "--p-chrome": colors.chrome,
    "--p-toolbar": colors.toolbar,
    "--p-toolbar-fg": colors.toolbarForeground,
    "--p-toolbar-border": colors.toolbarBorder,
    "--p-toolbar-control": colors.toolbarControl,
    "--p-toolbar-control-fg": colors.toolbarControlForeground,
    "--p-toolbar-control-hover": colors.toolbarControlHover,
    "--p-surface": colors.surface,
    "--p-surface-raised": colors.surfaceRaised,
    "--p-surface-overlay": colors.surfaceOverlay,
    "--p-text": colors.text,
    "--p-text-muted": colors.textMuted,
    "--p-secondary-label": colors.secondaryLabel,
    "--p-icon-muted": colors.iconMuted,
    "--p-border": colors.border,
    "--p-input": colors.input,
    "--p-focus": colors.focus,
    "--p-placeholder": colors.placeholder,
    "--p-accent": colors.accent,
    "--p-accent-fg": colors.accentForeground,
    "--p-accent-surface": colors.accentSurface,
    "--p-accent-surface-fg": colors.accentSurfaceForeground,
    "--p-warning-surface": colors.warningSurface,
    "--p-warning-fg": colors.warningForeground,
    "--p-error-surface": colors.errorSurface,
    "--p-error-fg": colors.errorForeground,
    "--p-update-surface": colors.updateSurface,
    "--p-update-fg": colors.updateForeground,
    "--p-message-surface": colors.messageSurface,
    "--p-message-fg": colors.messageForeground,
    "--p-message-action": colors.messageAction,
    "--p-message-action-fg": colors.messageActionForeground,
    "--p-message-action-hover": colors.messageActionHover,
    "--p-code-bg": colors.codeBackground,
    "--p-code-fg": colors.codeForeground,
    "--p-search-bg": colors.searchMatchBackground,
    "--p-search-fg": colors.searchMatchForeground,
    "--p-search-active-bg": colors.searchMatchActiveBackground,
    "--p-search-active-fg": colors.searchMatchActiveForeground,
    "--p-sidebar": colors.sidebar,
    "--p-sidebar-fg": colors.sidebarForeground,
    "--p-sidebar-muted-fg": colors.sidebarMutedForeground,
    "--p-sidebar-control-surface": colors.sidebarControlSurface,
    "--p-sidebar-row-hover": colors.sidebarRowHover,
    "--p-sidebar-row-active": colors.sidebarRowActive,
    "--p-sidebar-row-selected": colors.sidebarRowSelected,
    "--p-sidebar-border": colors.sidebarBorder,
    "--p-terminal-bg": colors.terminalBackground,
    "--p-terminal-fg": colors.terminalForeground,
    "--p-terminal-cursor": colors.terminalCursor,
    "--p-terminal-selection": colors.terminalSelection,
    "--p-terminal-scrollbar": colors.terminalScrollbar,
    "--p-terminal-scrollbar-hover": colors.terminalScrollbarHover,
  } as CSSProperties;

  const visibleThreads = compact ? PREVIEW_THREADS.slice(0, 3) : PREVIEW_THREADS;
  const filename = `${theme.id}.json`;

  return (
    <div
      data-t3-preview-scope={scopeId}
      className={`t3p-root relative overflow-hidden rounded-xl border text-left select-none ${
        appearance === "dark" ? "dark" : ""
      }`}
      style={{
        ...cssVars,
        backgroundColor: colors.chrome,
        borderColor: colors.border,
        color: colors.text,
      }}
    >
      <style>{scopeCss}</style>

      {/* Top Toolbar */}
      <div
        className={`flex items-center justify-between gap-2 border-b ${
          compact ? "px-2.5 py-1.5 text-[11px]" : "px-3.5 py-2 text-xs"
        }`}
        style={{
          backgroundColor: colors.toolbar,
          borderColor: colors.toolbarBorder,
          color: colors.toolbarForeground,
        }}
      >
        <div className="flex min-w-0 items-center gap-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: colors.error, opacity: 0.85 }}
            />
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: colors.warning, opacity: 0.85 }}
            />
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: colors.accent, opacity: 0.85 }}
            />
          </div>
          <span className="truncate font-medium">
            Catppuccin theme polish
          </span>
          <button
            type="button"
            tabIndex={interactive ? 0 : -1}
            className="t3p-toolbar-btn hidden sm:inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-medium"
          >
            <GitBranch className="lucide h-3 w-3" />
            <span>main</span>
          </button>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {!compact && (
            <div
              className="hidden md:flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px]"
              style={{
                backgroundColor: colors.toolbarControl,
                borderColor: colors.toolbarBorder,
                color: colors.toolbarControlForeground,
              }}
            >
              <Search
                className="lucide h-3 w-3 shrink-0"
                style={{ color: colors.iconMuted }}
              />
              <span className="font-mono text-[10px]">theme</span>
              <span
                className="rounded px-1 py-px text-[10px] font-medium"
                style={{
                  backgroundColor: colors.searchMatchActiveBackground,
                  color: colors.searchMatchActiveForeground,
                }}
              >
                1/2
              </span>
            </div>
          )}
          <button
            type="button"
            tabIndex={interactive ? 0 : -1}
            className="t3p-toolbar-btn inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-medium"
          >
            <FileCode2 className="lucide h-3 w-3" />
            <span>Diff</span>
          </button>
          <button
            type="button"
            tabIndex={interactive ? 0 : -1}
            data-active="true"
            className="t3p-toolbar-btn inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-medium"
          >
            <SquareTerminal className="lucide h-3 w-3" />
            {!compact && <span>Terminal</span>}
          </button>
        </div>
      </div>

      {/* Main Split: Sidebar + Canvas */}
      <div className={`grid ${compact ? "grid-cols-[126px_1fr] sm:grid-cols-[148px_1fr]" : "grid-cols-1 md:grid-cols-[216px_1fr]"}`}>
        {/* Sidebar */}
        <aside
          data-slot="sidebar"
          className={`flex flex-col border-b md:border-b-0 md:border-r ${
            compact ? "border-b-0 border-r p-2 gap-2" : "p-2.5 gap-2.5"
          }`}
          style={{
            backgroundColor: colors.sidebar,
            borderColor: colors.sidebarBorder,
            color: colors.sidebarForeground,
          }}
        >
          <button
            type="button"
            data-slot="sidebar-menu-button"
            tabIndex={interactive ? 0 : -1}
            className={`t3p-sidebar-control flex w-full items-center justify-between rounded-md font-medium ${
              compact ? "px-2 py-1 text-[10px]" : "px-2.5 py-1.5 text-xs"
            }`}
          >
            <span className="flex items-center gap-1.5 truncate">
              <Plus className="lucide h-3 w-3 shrink-0" />
              <span className="truncate">New thread</span>
            </span>
            {!compact && (
              <kbd
                className="font-mono text-[10px]"
                style={{ color: colors.sidebarMutedForeground }}
              >
                ⌘N
              </kbd>
            )}
          </button>

          <div className="space-y-1">
            <div
              className="flex items-center gap-1.5 px-1.5 text-[10px] font-medium uppercase tracking-wider"
              style={{ color: colors.sidebarMutedForeground }}
            >
              <FolderGit2 className="lucide h-3 w-3 shrink-0" />
              <span className="truncate">catppuccin/t3-code</span>
            </div>

            <div className="space-y-0.5">
              {visibleThreads.map((thread) => {
                const isSelected = interactive
                  ? selectedThreadId === thread.id
                  : thread.id === "selected";
                const isActive = !isSelected && Boolean(thread.running);
                const rowState = isSelected
                  ? "selected"
                  : isActive
                    ? "active"
                    : "idle";

                return (
                  <button
                    key={thread.id}
                    type="button"
                    data-thread-item=""
                    data-slot="sidebar-menu-button"
                    data-row-state={rowState}
                    aria-current={isSelected ? "page" : undefined}
                    tabIndex={interactive ? 0 : -1}
                    onClick={(event) => {
                      if (!interactive) return;
                      event.stopPropagation();
                      setSelectedThreadId(thread.id);
                    }}
                    className={`t3p-sidebar-row flex w-full items-center justify-between gap-1.5 rounded-md text-left ${
                      compact ? "px-2 py-1 text-[10px]" : "px-2 py-1.5 text-[11px]"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-1.5">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{
                          backgroundColor: isSelected
                            ? colors.accent
                            : isActive
                              ? colors.warning
                              : colors.sidebarMutedForeground,
                          opacity: isSelected || isActive ? 1 : 0.45,
                        }}
                      />
                      <span className="text-sidebar-foreground truncate">
                        {thread.title}
                      </span>
                    </span>
                    {!compact && (
                      <span
                        className="text-sidebar-muted-foreground shrink-0 text-[10px]"
                        style={{ color: colors.sidebarMutedForeground }}
                      >
                        {thread.meta}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {!compact && (
            <div
              className="mt-auto hidden md:flex items-center justify-between border-t pt-2 text-[10px]"
              style={{
                borderColor: colors.sidebarBorder,
                color: colors.sidebarMutedForeground,
              }}
            >
              <span>Hover rows to preview CSS</span>
              <span
                className="rounded px-1.5 py-0.5 font-mono"
                style={{
                  backgroundColor: colors.sidebarControlSurface,
                  color: colors.sidebarForeground,
                }}
              >
                {appearance}
              </span>
            </div>
          )}
        </aside>

        {/* Conversation Canvas + Composer + Terminal */}
        <div
          className="flex min-w-0 flex-col"
          style={{ backgroundColor: colors.canvas }}
        >
          {/* Thread Conversation Area */}
          <div className={`flex flex-1 flex-col ${compact ? "gap-2 p-2.5" : "gap-3 p-4"}`}>
            {/* User Message Bubble */}
            <div className="flex justify-end">
              <div
                className={`max-w-[92%] rounded-lg border ${
                  compact ? "px-2.5 py-1.5 text-[11px]" : "px-3 py-2 text-xs"
                }`}
                style={{
                  backgroundColor: colors.messageSurface,
                  color: colors.messageForeground,
                  borderColor: colors.border,
                }}
              >
                Preview{" "}
                <mark
                  className="rounded px-1 py-px font-medium"
                  style={{
                    backgroundColor: colors.searchMatchActiveBackground,
                    color: colors.searchMatchActiveForeground,
                  }}
                >
                  theme
                </mark>{" "}
                tokens and terminal contrast for {theme.name}.
              </div>
            </div>

            {/* Assistant Response */}
            <div className={`space-y-2 ${compact ? "text-[11px]" : "text-xs"}`}>
              <p className="leading-relaxed" style={{ color: colors.text }}>
                Applied{" "}
                <mark
                  className="rounded px-1 py-px font-medium"
                  style={{
                    backgroundColor: colors.searchMatchBackground,
                    color: colors.searchMatchForeground,
                  }}
                >
                  theme
                </mark>{" "}
                palette with scoped hover states and verified{" "}
                <span style={{ color: colors.textMuted }}>
                  {appearance === "light" ? "Latte light" : "dark"} roles.
                </span>
              </p>

              {/* Semantic Status Chips */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium"
                  style={{
                    backgroundColor: colors.accentSurface,
                    color: colors.accentSurfaceForeground,
                  }}
                >
                  <CheckCircle2 className="lucide h-3 w-3" />
                  <span>56 synced</span>
                </span>
                <span
                  className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium"
                  style={{
                    backgroundColor: colors.warningSurface,
                    color: colors.warningForeground,
                  }}
                >
                  <AlertTriangle className="lucide h-3 w-3" />
                  <span>32 env limit</span>
                </span>
                <span
                  className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium"
                  style={{
                    backgroundColor: colors.errorSurface,
                    color: colors.errorForeground,
                  }}
                >
                  <AlertCircle className="lucide h-3 w-3" />
                  <span>1 warning</span>
                </span>
                {!compact && (
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium"
                    style={{
                      backgroundColor: colors.updateSurface,
                      color: colors.updateForeground,
                    }}
                  >
                    <Sparkles className="lucide h-3 w-3" />
                    <span>T3 v0.1.13</span>
                  </span>
                )}
              </div>

              {/* Code Block */}
              <div
                className="overflow-hidden rounded-lg border font-mono"
                style={{
                  backgroundColor: colors.codeBackground,
                  color: colors.codeForeground,
                  borderColor: colors.border,
                }}
              >
                <div
                  className="flex items-center justify-between border-b px-2.5 py-1 text-[10px]"
                  style={{
                    borderColor: colors.border,
                    color: colors.secondaryLabel,
                  }}
                >
                  <span className="truncate">{filename}</span>
                  <span>JSON</span>
                </div>
                <pre
                  className={`overflow-x-auto leading-relaxed ${
                    compact ? "px-2.5 py-1.5 text-[10px]" : "px-3 py-2 text-[11px]"
                  }`}
                >
                  <code>
                    <span style={{ color: colors.textMuted }}>{"{"}</span>{" "}
                    <span style={{ color: colors.accent }}>"accent"</span>
                    <span style={{ color: colors.textMuted }}>: </span>
                    <span>"{colors.accent}"</span>
                    <span style={{ color: colors.textMuted }}>, </span>
                    <span style={{ color: colors.accent }}>"focus"</span>
                    <span style={{ color: colors.textMuted }}>: </span>
                    <span>"{colors.focus}"</span>{" "}
                    <span style={{ color: colors.textMuted }}>{"}"}</span>
                  </code>
                </pre>
              </div>
            </div>

            {/* Composer with focus ring */}
            <div
              className={`t3p-composer-box rounded-lg ${
                compact ? "p-2" : "p-2.5"
              }`}
              data-focused={composerFocused ? "true" : "false"}
              onClick={(event) => {
                if (interactive) {
                  event.stopPropagation();
                }
              }}
            >
              {interactive && !compact ? (
                <input
                  type="text"
                  value={composerText}
                  onChange={(event) => setComposerText(event.target.value)}
                  onFocus={() => setComposerFocused(true)}
                  onBlur={() => setComposerFocused(false)}
                  placeholder="Ask T3 Code to inspect a diff or run tests..."
                  aria-label="Preview composer input"
                  className="t3p-composer-input w-full bg-transparent text-xs outline-none select-text"
                  style={{ color: colors.text }}
                />
              ) : (
                <div
                  className="truncate text-[11px]"
                  style={{ color: colors.placeholder }}
                >
                  Ask T3 Code to inspect a diff or run tests...
                </div>
              )}

              <div className="mt-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    data-slot="select-trigger"
                    tabIndex={interactive ? 0 : -1}
                    className="t3p-select-chip inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-medium"
                  >
                    <span data-slot="select-item-text">Claude 4</span>
                    <ChevronDown className="lucide h-3 w-3" />
                  </button>
                  {!compact && (
                    <button
                      type="button"
                      data-slot="toggle"
                      tabIndex={interactive ? 0 : -1}
                      onClick={() => setComposerFocused((prev) => !prev)}
                      className="t3p-select-chip inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-medium"
                    >
                      <span>{composerFocused ? "Focus ring on" : "Focus ring off"}</span>
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  tabIndex={interactive ? 0 : -1}
                  aria-label="Send message preview"
                  className="t3p-send-btn bg-message-action text-message-action-foreground inline-flex h-6 w-6 items-center justify-center rounded-md"
                >
                  <ArrowUp className="lucide h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Terminal Strip */}
          <div
            data-thread-terminal-drawer=""
            className="border-t font-mono"
            style={{
              backgroundColor: colors.terminalBackground,
              color: colors.terminalForeground,
              borderColor: colors.border,
            }}
          >
            <div
              className="flex items-center justify-between border-b px-2.5 py-1 text-[10px]"
              style={{ borderColor: colors.border }}
            >
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  tabIndex={interactive ? 0 : -1}
                  onClick={(event) => {
                    if (!interactive) return;
                    event.stopPropagation();
                    setActiveTerminalTab("cli");
                  }}
                  className={`group/tab inline-flex items-center gap-1 rounded px-1.5 py-0.5 ${
                    activeTerminalTab === "cli" ? "bg-accent" : ""
                  }`}
                  style={{
                    backgroundColor:
                      activeTerminalTab === "cli"
                        ? colors.surfaceRaised
                        : "transparent",
                    color:
                      activeTerminalTab === "cli"
                        ? colors.terminalForeground
                        : colors.textMuted,
                  }}
                >
                  <SquareTerminal className="lucide h-2.5 w-2.5" />
                  <span>zsh</span>
                </button>
                {!compact && (
                  <button
                    type="button"
                    tabIndex={interactive ? 0 : -1}
                    onClick={(event) => {
                      if (!interactive) return;
                      event.stopPropagation();
                      setActiveTerminalTab("tests");
                    }}
                    className={`group/tab inline-flex items-center gap-1 rounded px-1.5 py-0.5 ${
                      activeTerminalTab === "tests" ? "bg-accent" : ""
                    }`}
                    style={{
                      backgroundColor:
                        activeTerminalTab === "tests"
                          ? colors.surfaceRaised
                          : "transparent",
                      color:
                        activeTerminalTab === "tests"
                          ? colors.terminalForeground
                          : colors.textMuted,
                    }}
                  >
                    <span>verify</span>
                  </button>
                )}
              </div>
              <span style={{ color: colors.textMuted }}>
                {colors.terminalBackground}
              </span>
            </div>

            <div
              className={`t3p-term-scroll overflow-x-auto whitespace-nowrap ${
                compact ? "px-2.5 py-1.5 text-[10px]" : "px-3 py-2 text-[11px]"
              }`}
            >
              {activeTerminalTab === "cli" ? (
                <div className="flex items-center gap-1">
                  <span style={{ color: colors.accent }}>❯</span>
                  <span>t3 theme set </span>
                  <span
                    className="rounded-xs px-1"
                    style={{
                      backgroundColor: colors.terminalSelection,
                      color: colors.terminalForeground,
                    }}
                  >
                    ./themes/{filename}
                  </span>
                  <span
                    aria-hidden="true"
                    className="ml-0.5 inline-block h-3.5 w-1.5 align-middle"
                    style={{ backgroundColor: colors.terminalCursor }}
                  />
                </div>
              ) : (
                <div className="flex items-center gap-1">
                  <span style={{ color: colors.accent }}>✓</span>
                  <span>
                    Published{" "}
                    <span
                      className="rounded-xs px-1"
                      style={{ backgroundColor: colors.terminalSelection }}
                    >
                      {theme.name}
                    </span>{" "}
                    to local environment
                  </span>
                  <span
                    aria-hidden="true"
                    className="ml-0.5 inline-block h-3.5 w-1.5 align-middle"
                    style={{ backgroundColor: colors.terminalCursor }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
