import { useCallback, useEffect, useState } from "react";
import type { HostAppearance } from "../types/theme";

const STORAGE_KEY = "host-appearance";

function readStoredPreference(): HostAppearance {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === "light" || raw === "dark" || raw === "system") {
      return raw;
    }
  } catch {
    // Ignore storage errors in restricted contexts.
  }
  return "system";
}

function getSystemPrefersDark(): boolean {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function useHostAppearance() {
  const [preference, setPreferenceState] = useState<HostAppearance>(readStoredPreference);
  const [systemDark, setSystemDark] = useState<boolean>(getSystemPrefersDark);

  const resolvedDark = preference === "dark" || (preference === "system" && systemDark);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const listener = (event: MediaQueryListEvent) => setSystemDark(event.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("host-dark", resolvedDark);
  }, [resolvedDark]);

  const setPreference = useCallback((next: HostAppearance) => {
    setPreferenceState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors.
    }
  }, []);

  const cycleAppearance = useCallback(() => {
    setPreference(resolvedDark ? "light" : "dark");
  }, [resolvedDark, setPreference]);

  return {
    preference,
    resolvedDark,
    setPreference,
    cycleAppearance,
  };
}
