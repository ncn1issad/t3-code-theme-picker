import { createMemoryHistory } from "@tanstack/react-router";
import { getRouter as createRealRouter, type AppRouter } from "../router.ts?real";
import { INITIAL_DEMO_ROUTE } from "./fixtures";

export type { AppRouter };

export function getRouter(): AppRouter {
  return createRealRouter(
    createMemoryHistory({
      initialEntries: [INITIAL_DEMO_ROUTE],
    }),
  );
}
