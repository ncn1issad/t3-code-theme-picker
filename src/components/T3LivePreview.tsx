import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import {
  getAllThemes,
  getEffectiveAppearance,
} from "../data/catalog";
import type { T3ThemeFile, VariantMode } from "../types/theme";

const DEMO_URL = "./t3-demo/demo.html";
const CUSTOM_THEMES_KEY = "t3code:themes:v1";
const ACTIVE_THEME_KEY = "t3code:theme";
const FOLLOW_SYSTEM_KEY = "t3code:theme-follow-system";
const APPEARANCE_MODE_KEY = "t3code:theme-appearance-mode";
const THEME_HALVES_KEY = "t3code:theme-halves:v1";

interface StoredT3ThemeDefinition {
  id: string;
  label: string;
  appearance: "light" | "dark";
  colors: T3ThemeFile["colors"];
  variants?: T3ThemeFile["variants"];
  collection?: T3ThemeFile["collection"];
  css?: string;
}

function toStoredThemeDefinition(theme: T3ThemeFile): StoredT3ThemeDefinition {
  return {
    id: theme.id,
    label: theme.name,
    appearance: theme.appearance,
    colors: theme.colors,
    ...(theme.variants ? { variants: theme.variants } : {}),
    ...(theme.collection ? { collection: theme.collection } : {}),
    ...(theme.css ? { css: theme.css } : {}),
  };
}

let allThemesSeeded = false;

function syncThemeToStorage(theme: T3ThemeFile, variant: VariantMode): void {
  const appearance = getEffectiveAppearance(theme, variant);
  try {
    if (!allThemesSeeded) {
      const definitions = getAllThemes().map(toStoredThemeDefinition);
      window.localStorage.setItem(CUSTOM_THEMES_KEY, JSON.stringify(definitions));
      allThemesSeeded = true;
    }
    window.localStorage.removeItem(THEME_HALVES_KEY);
    window.localStorage.setItem(ACTIVE_THEME_KEY, theme.id);
    window.localStorage.setItem(FOLLOW_SYSTEM_KEY, "false");
    window.localStorage.setItem(APPEARANCE_MODE_KEY, appearance);
  } catch {
    // Ignore storage failures in restricted contexts.
  }
}

interface T3LivePreviewProps {
  theme: T3ThemeFile;
  variant: VariantMode;
}

export function T3LivePreview({ theme, variant }: T3LivePreviewProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [ready, setReady] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [frameKey, setFrameKey] = useState(0);

  // Write the initial theme into localStorage before mounting the iframe so T3 Code boots with it immediately.
  useEffect(() => {
    syncThemeToStorage(theme, variant);
    setReady(true);
    iframeRef.current?.contentWindow?.postMessage(
      { type: "catppuccin:refresh-theme" },
      window.location.origin,
    );
  }, [theme, variant]);

  const handleReload = () => {
    syncThemeToStorage(theme, variant);
    setLoaded(false);
    setFrameKey((prev) => prev + 1);
  };

  return (
    <section className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
        <div className="text-xs text-[var(--host-muted)]">
          Live T3 Code workspace preview — real app UI, live theme CSS, interactive sidebar, diffs, and composer.
        </div>
        <button
          type="button"
          onClick={handleReload}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--host-border)] bg-[var(--host-surface)] px-2.5 py-1 text-xs font-medium text-[var(--host-muted)] transition-colors hover:border-[var(--host-strong-border)] hover:text-[var(--host-fg)] cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Reset preview</span>
        </button>
      </div>

      <div
        className="relative overflow-hidden rounded-2xl border border-[var(--host-border)] shadow-sm"
        style={{ backgroundColor: theme.colors.chrome }}
      >
        {!loaded && (
          <div
            className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center text-xs font-medium"
            style={{
              backgroundColor: theme.colors.canvas,
              color: theme.colors.textMuted,
            }}
          >
            Loading T3 Code workspace…
          </div>
        )}

        {ready && (
          <iframe
            key={frameKey}
            ref={iframeRef}
            src={DEMO_URL}
            title={`Live T3 Code preview for ${theme.name}`}
            onLoad={() => {
              setLoaded(true);
              iframeRef.current?.contentWindow?.postMessage(
                { type: "catppuccin:refresh-theme" },
                window.location.origin,
              );
            }}
            className="block h-[580px] w-full border-0 sm:h-[660px] lg:h-[740px]"
          />
        )}
      </div>
    </section>
  );
}
