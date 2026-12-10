import { useCallback, useEffect, useState } from "react";
import {
  ACCENT_IDS,
  FLAVOR_IDS,
  type AccentId,
  type FlavorId,
  type VariantMode,
} from "../types/theme";

export interface PickerState {
  flavor: FlavorId;
  accent: AccentId;
  variant: VariantMode;
}

const DEFAULT_STATE: PickerState = {
  flavor: "mocha",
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

  const flavor: FlavorId = isFlavorId(flavorParam) ? flavorParam : DEFAULT_STATE.flavor;
  const accent: AccentId = isAccentId(accentParam) ? accentParam : DEFAULT_STATE.accent;
  const variant: VariantMode =
    flavor === "latte" ? "light" : variantParam === "light" ? "light" : "dark";

  return { flavor, accent, variant };
}

function buildSearchFromState(state: PickerState): string {
  const params = new URLSearchParams();
  params.set("flavor", state.flavor);
  params.set("accent", state.accent);
  if (state.flavor !== "latte" && state.variant === "light") {
    params.set("variant", "light");
  }
  return `?${params.toString()}`;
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

  const setFlavor = useCallback(
    (nextFlavor: FlavorId) => {
      setState((prev) => {
        const nextVariant: VariantMode =
          nextFlavor === "latte"
            ? "light"
            : prev.flavor === "latte"
              ? "dark"
              : prev.variant;
        const next: PickerState = {
          flavor: nextFlavor,
          accent: prev.accent,
          variant: nextVariant,
        };
        syncUrl(next, prev.flavor !== nextFlavor);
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
        if (prev.flavor === "latte") return prev;
        const next: PickerState = { ...prev, variant: nextVariant };
        syncUrl(next, false);
        return next;
      });
    },
    [syncUrl],
  );

  return {
    ...state,
    setFlavor,
    setAccent,
    setVariant,
  };
}
