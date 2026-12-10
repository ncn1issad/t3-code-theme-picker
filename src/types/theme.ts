export const FLAVOR_IDS = ["latte", "frappe", "macchiato", "mocha"] as const;
export type FlavorId = (typeof FLAVOR_IDS)[number];

export const ACCENT_IDS = [
  "rosewater",
  "flamingo",
  "pink",
  "mauve",
  "red",
  "maroon",
  "peach",
  "yellow",
  "green",
  "teal",
  "sky",
  "sapphire",
  "blue",
  "lavender",
] as const;
export type AccentId = (typeof ACCENT_IDS)[number];

export type ViewMode = "all" | FlavorId;
export type VariantMode = "dark" | "light";
export type ThemeAppearance = "dark" | "light";
export type HostAppearance = "system" | "light" | "dark";

export interface ThemeColors {
  canvas: string;
  chrome: string;
  toolbar: string;
  toolbarForeground: string;
  toolbarBorder: string;
  toolbarControl: string;
  toolbarControlForeground: string;
  toolbarControlHover: string;
  surface: string;
  surfaceRaised: string;
  surfaceOverlay: string;
  text: string;
  textMuted: string;
  border: string;
  input: string;
  focus: string;
  accent: string;
  accentForeground: string;
  secondary: string;
  secondaryForeground: string;
  muted: string;
  mutedForeground: string;
  placeholder: string;
  secondaryLabel: string;
  iconMuted: string;
  error: string;
  errorForeground: string;
  errorSurface: string;
  warning: string;
  warningForeground: string;
  warningSurface: string;
  update: string;
  updateForeground: string;
  updateSurface: string;
  accentSurface: string;
  accentSurfaceForeground: string;
  messageSurface: string;
  messageForeground: string;
  messageAction: string;
  messageActionForeground: string;
  messageActionHover: string;
  codeBackground: string;
  codeForeground: string;
  searchMatchBackground: string;
  searchMatchForeground: string;
  searchMatchActiveBackground: string;
  searchMatchActiveForeground: string;
  sidebar: string;
  sidebarForeground: string;
  sidebarMutedForeground: string;
  sidebarControlSurface: string;
  sidebarRowHover: string;
  sidebarRowActive: string;
  sidebarRowSelected: string;
  sidebarBorder: string;
  terminalBackground: string;
  terminalForeground: string;
  terminalCursor: string;
  terminalSelection: string;
  terminalScrollbar: string;
  terminalScrollbarHover: string;
}

export type ThemeColorRole = keyof ThemeColors;

export interface T3ThemeFile {
  version: number;
  id: string;
  name: string;
  appearance: ThemeAppearance;
  collection?: {
    id: string;
    label: string;
  };
  colors: ThemeColors;
  variants?: {
    light?: ThemeColors;
    dark?: ThemeColors;
  };
  css?: string;
}

export interface UpstreamConfig {
  owner: string;
  repo: string;
  branch: string;
  themesDir: string;
}

export interface FlavorMeta {
  id: FlavorId;
  label: string;
  tagline: string;
  appearance: ThemeAppearance;
  hasLightVariant: boolean;
  baseHex: string;
  mantleHex: string;
  crustHex: string;
}

export interface AccentMeta {
  id: AccentId;
  label: string;
}

export interface TokenGroup {
  id: string;
  label: string;
  description: string;
  roles: ReadonlyArray<{
    role: ThemeColorRole;
    label: string;
  }>;
}
