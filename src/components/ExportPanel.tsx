import { Check, Copy, Download, ExternalLink, Link2, Terminal } from "lucide-react";
import {
  getCliInstallCommand,
  getRawGitHubUrl,
  getThemeFilename,
} from "../data/catalog";
import { useCopyFeedback } from "../hooks/useCopyFeedback";
import type { AccentId, FlavorId, T3ThemeFile } from "../types/theme";

interface ExportPanelProps {
  flavor: FlavorId;
  accent: AccentId;
  theme: T3ThemeFile;
}

export function ExportPanel({ flavor, accent, theme }: ExportPanelProps) {
  const { copiedKey, copy } = useCopyFeedback();

  const filename = getThemeFilename(flavor, accent);
  const cliCommand = getCliInstallCommand(flavor, accent);
  const rawUrl = getRawGitHubUrl(flavor, accent);
  const serializedJson = `${JSON.stringify(theme, null, 2)}\n`;

  const handleDownload = () => {
    const blob = new Blob([serializedJson], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  return (
    <section className="rounded-xl border border-[var(--host-border)] bg-[var(--host-surface)] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-[var(--host-fg)]">
            Export &amp; Install
          </h2>
          <p className="mt-0.5 text-xs text-[var(--host-muted)]">
            Import via T3 Code <span className="font-medium text-[var(--host-fg)]">Settings → Appearance → Create theme → Import theme</span> or apply with the CLI.
          </p>
        </div>
        <button
          type="button"
          onClick={() => copy("share-link", window.location.href)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--host-border)] bg-[var(--host-surface-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--host-fg)] transition-colors hover:border-[var(--host-strong-border)] cursor-pointer"
        >
          {copiedKey === "share-link" ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-500" />
              <span>Link copied</span>
            </>
          ) : (
            <>
              <Link2 className="h-3.5 w-3.5 text-[var(--host-muted)]" />
              <span>Copy share link</span>
            </>
          )}
        </button>
      </div>

      {/* Primary Action Buttons */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => copy("json", serializedJson)}
          className="inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-opacity hover:opacity-90 cursor-pointer"
          style={{
            backgroundColor: theme.colors.messageAction,
            color: theme.colors.messageActionForeground,
          }}
        >
          {copiedKey === "json" ? (
            <>
              <Check className="h-3.5 w-3.5" />
              <span>Copied JSON</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy Theme JSON</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleDownload}
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--host-border)] bg-[var(--host-surface-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--host-fg)] transition-colors hover:border-[var(--host-strong-border)] cursor-pointer"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Download {filename}</span>
        </button>

        <a
          href={rawUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--host-border)] bg-[var(--host-surface-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--host-fg)] transition-colors hover:border-[var(--host-strong-border)]"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          <span>Raw GitHub JSON</span>
        </a>
      </div>

      {/* CLI Command Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg border border-[var(--host-border)] bg-[var(--host-code-bg)] px-3 py-2">
        <div className="flex min-w-0 items-center gap-2 font-mono text-xs text-[var(--host-fg)]">
          <Terminal className="h-3.5 w-3.5 shrink-0 text-[var(--host-muted)]" />
          <code className="truncate select-all">{cliCommand}</code>
        </div>
        <button
          type="button"
          onClick={() => copy("cli", cliCommand)}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md border border-[var(--host-border)] bg-[var(--host-surface)] px-2.5 py-1 text-xs font-medium text-[var(--host-fg)] transition-colors hover:border-[var(--host-strong-border)] cursor-pointer"
        >
          {copiedKey === "cli" ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-500" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-[var(--host-muted)]" />
              <span>Copy CLI</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
