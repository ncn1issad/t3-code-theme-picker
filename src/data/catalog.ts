import upstreamConfigJson from "../../theme-source.config.json";
import themesBundleJson from "./themes.json";
import type {
  AccentId,
  AccentMeta,
  FlavorId,
  FlavorMeta,
  T3ThemeFile,
  ThemeAppearance,
  ThemeColors,
  TokenGroup,
  UpstreamConfig,
  VariantMode,
} from "../types/theme";

export const UPSTREAM_CONFIG: UpstreamConfig = upstreamConfigJson;

const THEMES_MAP = themesBundleJson as Record<string, T3ThemeFile>;

export const FLAVORS: ReadonlyArray<FlavorMeta> = [
  {
    id: "latte",
    label: "Latte",
    tagline: "Crisp light palette",
    appearance: "light",
    hasLightVariant: false,
    baseHex: "#eff1f5",
    mantleHex: "#e6e9ef",
    crustHex: "#dce0e8",
  },
  {
    id: "frappe",
    label: "Frappé",
    tagline: "Subdued, low-contrast dark",
    appearance: "dark",
    hasLightVariant: true,
    baseHex: "#303446",
    mantleHex: "#292c3c",
    crustHex: "#232634",
  },
  {
    id: "macchiato",
    label: "Macchiato",
    tagline: "Medium-contrast dark",
    appearance: "dark",
    hasLightVariant: true,
    baseHex: "#24273a",
    mantleHex: "#1e2030",
    crustHex: "#181926",
  },
  {
    id: "mocha",
    label: "Mocha",
    tagline: "Rich, high-contrast dark",
    appearance: "dark",
    hasLightVariant: true,
    baseHex: "#1e1e2e",
    mantleHex: "#181825",
    crustHex: "#11111b",
  },
];

export const FLAVOR_MAP: Record<FlavorId, FlavorMeta> = Object.fromEntries(
  FLAVORS.map((flavor) => [flavor.id, flavor]),
) as Record<FlavorId, FlavorMeta>;

export const ACCENTS: ReadonlyArray<AccentMeta> = [
  { id: "rosewater", label: "Rosewater" },
  { id: "flamingo", label: "Flamingo" },
  { id: "pink", label: "Pink" },
  { id: "mauve", label: "Mauve" },
  { id: "red", label: "Red" },
  { id: "maroon", label: "Maroon" },
  { id: "peach", label: "Peach" },
  { id: "yellow", label: "Yellow" },
  { id: "green", label: "Green" },
  { id: "teal", label: "Teal" },
  { id: "sky", label: "Sky" },
  { id: "sapphire", label: "Sapphire" },
  { id: "blue", label: "Blue" },
  { id: "lavender", label: "Lavender" },
];

export const ACCENT_MAP: Record<AccentId, AccentMeta> = Object.fromEntries(
  ACCENTS.map((accent) => [accent.id, accent]),
) as Record<AccentId, AccentMeta>;

export function getAllThemes(): ReadonlyArray<T3ThemeFile> {
  return Object.values(THEMES_MAP);
}

export function getTheme(flavor: FlavorId, accent: AccentId): T3ThemeFile {
  const key = `${flavor}-${accent}`;
  const theme = THEMES_MAP[key];
  if (!theme) {
    throw new Error(`Missing Catppuccin theme for key "${key}"`);
  }
  return theme;
}

export function getActiveColors(theme: T3ThemeFile, variant: VariantMode): ThemeColors {
  if (variant === "light" && theme.variants?.light) {
    return theme.variants.light;
  }
  return theme.colors;
}

export function getEffectiveAppearance(theme: T3ThemeFile, variant: VariantMode): ThemeAppearance {
  if (theme.appearance === "light") {
    return "light";
  }
  return variant === "light" && theme.variants?.light ? "light" : "dark";
}

export function scopeThemeCss(css: string | undefined, scopeId: string): string {
  if (!css) return "";
  return css.replace(/:root\b/g, `[data-t3-preview-scope="${scopeId}"]`);
}

export interface InteractionTokens {
  interaction: string | null;
  sidebarInteraction: string | null;
}

export function extractInteractionTokens(
  theme: T3ThemeFile,
  appearance: ThemeAppearance,
): InteractionTokens {
  const css = theme.css ?? "";
  const blockRegex =
    appearance === "dark"
      ? /:root\.dark\s*\{([^}]*)\}/
      : /:root:not\(\.dark\)\s*\{([^}]*)\}/;
  const match = blockRegex.exec(css);
  if (!match) {
    return { interaction: null, sidebarInteraction: null };
  }
  const body = match[1] ?? "";
  const interaction = /--catppuccin-interaction:\s*(#[0-9a-fA-F]{3,8})/.exec(body)?.[1] ?? null;
  const sidebarInteraction =
    /--catppuccin-sidebar-interaction:\s*(#[0-9a-fA-F]{3,8})/.exec(body)?.[1] ?? null;
  return { interaction, sidebarInteraction };
}

export function getThemeFilename(flavor: FlavorId, accent: AccentId): string {
  return `catppuccin-${flavor}-${accent}.json`;
}

export function getRawGitHubUrl(flavor: FlavorId, accent: AccentId): string {
  const { owner, repo, branch, themesDir } = UPSTREAM_CONFIG;
  return `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${themesDir}/${getThemeFilename(flavor, accent)}`;
}

export function getGitHubBlobUrl(flavor: FlavorId, accent: AccentId): string {
  const { owner, repo, branch, themesDir } = UPSTREAM_CONFIG;
  return `https://github.com/${owner}/${repo}/blob/${branch}/${themesDir}/${getThemeFilename(flavor, accent)}`;
}

export function getUpstreamRepoUrl(): string {
  const { owner, repo } = UPSTREAM_CONFIG;
  return `https://github.com/${owner}/${repo}`;
}

export function getCliInstallCommand(flavor: FlavorId, accent: AccentId): string {
  return `t3 theme set ./${UPSTREAM_CONFIG.themesDir}/${getThemeFilename(flavor, accent)}`;
}

export const TOKEN_GROUPS: ReadonlyArray<TokenGroup> = [
  {
    id: "surfaces",
    label: "Canvas & Surfaces",
    description: "Core workspace backgrounds, borders, and typography",
    roles: [
      { role: "canvas", label: "Canvas" },
      { role: "chrome", label: "Chrome" },
      { role: "surface", label: "Surface" },
      { role: "surfaceRaised", label: "Surface Raised" },
      { role: "surfaceOverlay", label: "Surface Overlay" },
      { role: "border", label: "Border" },
      { role: "text", label: "Text" },
      { role: "textMuted", label: "Text Muted" },
      { role: "secondaryLabel", label: "Secondary Label" },
      { role: "iconMuted", label: "Icon Muted" },
    ],
  },
  {
    id: "sidebar",
    label: "Sidebar",
    description: "Project navigation, thread rows, and active/selected states",
    roles: [
      { role: "sidebar", label: "Sidebar" },
      { role: "sidebarBorder", label: "Sidebar Border" },
      { role: "sidebarForeground", label: "Sidebar Foreground" },
      { role: "sidebarMutedForeground", label: "Sidebar Muted" },
      { role: "sidebarControlSurface", label: "Control Surface" },
      { role: "sidebarRowHover", label: "Row Hover" },
      { role: "sidebarRowActive", label: "Row Active" },
      { role: "sidebarRowSelected", label: "Row Selected" },
    ],
  },
  {
    id: "toolbar",
    label: "Toolbar",
    description: "Top header chrome and toolbar buttons",
    roles: [
      { role: "toolbar", label: "Toolbar" },
      { role: "toolbarBorder", label: "Toolbar Border" },
      { role: "toolbarForeground", label: "Toolbar Foreground" },
      { role: "toolbarControl", label: "Toolbar Control" },
      { role: "toolbarControlForeground", label: "Control Foreground" },
      { role: "toolbarControlHover", label: "Control Hover" },
    ],
  },
  {
    id: "composer",
    label: "Messages & Composer",
    description: "Message bubbles, accent actions, inputs, and focus rings",
    roles: [
      { role: "accent", label: "Accent" },
      { role: "accentForeground", label: "Accent Foreground" },
      { role: "messageSurface", label: "Message Surface" },
      { role: "messageForeground", label: "Message Foreground" },
      { role: "messageAction", label: "Message Action" },
      { role: "messageActionForeground", label: "Action Foreground" },
      { role: "messageActionHover", label: "Action Hover" },
      { role: "input", label: "Input" },
      { role: "focus", label: "Focus Ring" },
      { role: "placeholder", label: "Placeholder" },
    ],
  },
  {
    id: "semantic",
    label: "Semantic, Code & Search",
    description: "Status chips, code blocks, and in-thread search matches",
    roles: [
      { role: "accentSurface", label: "Accent Surface" },
      { role: "accentSurfaceForeground", label: "Accent Surface Text" },
      { role: "warningSurface", label: "Warning Surface" },
      { role: "warningForeground", label: "Warning Text" },
      { role: "errorSurface", label: "Error Surface" },
      { role: "errorForeground", label: "Error Text" },
      { role: "updateSurface", label: "Update Surface" },
      { role: "updateForeground", label: "Update Text" },
      { role: "codeBackground", label: "Code Background" },
      { role: "codeForeground", label: "Code Foreground" },
      { role: "searchMatchBackground", label: "Search Match" },
      { role: "searchMatchForeground", label: "Search Match Text" },
      { role: "searchMatchActiveBackground", label: "Active Search Match" },
      { role: "searchMatchActiveForeground", label: "Active Match Text" },
    ],
  },
  {
    id: "terminal",
    label: "Terminal Drawer",
    description: "Integrated bottom terminal palette and cursor",
    roles: [
      { role: "terminalBackground", label: "Terminal Background" },
      { role: "terminalForeground", label: "Terminal Foreground" },
      { role: "terminalCursor", label: "Terminal Cursor" },
      { role: "terminalSelection", label: "Terminal Selection" },
      { role: "terminalScrollbar", label: "Scrollbar" },
      { role: "terminalScrollbarHover", label: "Scrollbar Hover" },
    ],
  },
];
