import React from "react";
import ReactDOM from "react-dom/client";

import "@fontsource-variable/inter";
import "../index.css";

import {
  readBrowserClientSettings,
  writeBrowserClientSettings,
} from "../clientPersistenceStorage";
import { installFakeEnvironment } from "../../test/fakeEnvironment";
import { startAppServices } from "../appInit";
import { AppRoot } from "../AppRoot";
import { refreshTheme } from "../hooks/useTheme";
import { whenLocaleReady } from "../i18n/runtime";
import { DEMO_PROVIDERS, DEMO_THREADS, EXTRA_DEMO_PROJECTS } from "./fixtures";

// Mark onboarding complete in browser storage so the workspace mounts immediately without a first-run modal.
try {
  const settings = readBrowserClientSettings();
  if (!settings.onboardingCompletedAt) {
    writeBrowserClientSettings({
      ...settings,
      onboardingCompletedAt: "2026-03-17T19:00:00.000Z",
    });
  }
} catch {
  // Ignore storage restrictions.
}

installFakeEnvironment(DEMO_THREADS, {
  acceptCommands: true,
  providers: DEMO_PROVIDERS,
  extraProjects: EXTRA_DEMO_PROJECTS,
});

// Listen for explicit refresh messages from the parent theme picker page in addition to native storage events.
window.addEventListener("message", (event) => {
  if (event.origin !== window.location.origin) return;
  const data = event.data as { readonly type?: unknown } | null;
  if (data?.type === "catppuccin:refresh-theme") {
    refreshTheme();
  }
});

const router = startAppServices();

void router
  .load()
  .then(whenLocaleReady)
  .then(() => {
    ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
      <React.StrictMode>
        <AppRoot router={router} />
      </React.StrictMode>,
    );
  });
