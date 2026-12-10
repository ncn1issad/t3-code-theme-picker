import { useCallback, useEffect, useState } from "react";
import {
  ACCENT_IDS,
  FLAVOR_IDS,
  type AccentId,
  type FlavorId,
  type VariantMode,
  type ViewMode,
} from "../types/theme";

export interface PickerState {
  view: ViewMode;
  accent: AccentId;
  variant: VariantMode;
}

const DEFAULT_STATE: PickerState = {
  view: "all",
  accent: "lavender",
  variant: "dark",
};

function isFlavorId(value: string | null): value is FlavorId {
  return value !== null && (FLAVOR_IDS as readonly string[]).includes(value);
}

function isAccentId(value: string | null): value is AccentId {
  return value !== null && (ACCENT_IDS as readonly string[]).includes(value);
}

function parseStateFromSearch(search: string): PickerState {
  const params = new URLSearchParams(search);
  const flavorParam = params.get("flavor");
  const accentParam = params.get("accent");
  const variantParam = params.get("variant");

  const view: ViewMode = isFlavorId(flavorParam) ? flavorParam : "all";
  const accent: AccentId = isAccentId(accentParam) ? accentParam : DEFAULT_STATE.accent;
  const variant: VariantMode =
    view === "latte" ? "light" : variantParam === "light" ? "light" : "dark";

  return { view, accent, variant };
}

function buildSearchFromState(state: PickerState): string {
  const params = new URLSearchParams();
  if (state.view !== "all") {
    params.set("flavor", state.view);
  }
  params.set("accent", state.accent);
  if (state.view !== "all" && state.view !== "latte" && state.variant === "light") {
    params.set("variant", "light");
  }
  const serialized = params.toString();
  return serialized ? `?${serialized}` : "";
}

export function usePickerState() {
  const [state, setState] = useState<PickerState>(() =>
    parseStateFromSearch(window.location.search),
  );

  const syncUrl = useCallback((next: PickerState, push: boolean) => {
    const nextSearch = buildSearchFromState(next);
    const nextUrl = `${window.location.pathname}${nextSearch}${window.location.hash}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (nextUrl === currentUrl) return;
    if (push) {
      window.history.pushState(null, "", nextUrl);
    } else {
      window.history.replaceState(null, "", nextUrl);
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setState(parseStateFromSearch(window.location.search));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const setView = useCallback(
    (nextView: ViewMode) => {
      setState((prev) => {
        const nextVariant: VariantMode =
          nextView === "latte"
            ? "light"
            : prev.view === "latte" && nextView !== "all"
              ? "dark"
              : prev.variant;
        const next: PickerState = {
          view: nextView,
          accent: prev.accent,
          variant: nextView === "all" ? "dark" : nextVariant,
        };
        syncUrl(next, prev.view !== nextView);
        return next;
      });
    },
    [syncUrl],
  );

  const setAccent = useCallback(
    (nextAccent: AccentId) => {
      setState((prev) => {
        const next: PickerState = { ...prev, accent: nextAccent };
        syncUrl(next, false);
        return next;
      });
    },
    [syncUrl],
  );

  const setVariant = useCallback(
    (nextVariant: VariantMode) => {
      setState((prev) => {
        if (prev.view === "latte") return prev;
        const next: PickerState = { ...prev, variant: nextVariant };
        syncUrl(next, false);
        return next;
      });
    },
    [syncUrl],
  );

  const openFlavorDetail = useCallback(
    (flavor: FlavorId, initialVariant?: VariantMode) => {
      setState((prev) => {
        const nextVariant: VariantMode =
          flavor === "latte" ? "light" : (initialVariant ?? "dark");
        const next: PickerState = {
          view: flavor,
          accent: prev.accent,
          variant: nextVariant,
        };
        syncUrl(next, true);
        return next;
      });
    },
    [syncUrl],
  );

  return {
    ...state,
    setView,
    setAccent,
    setVariant,
    openFlavorDetail,
  };
}
