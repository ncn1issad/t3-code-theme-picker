import path from "node:path";
import { defineConfig, type ConfigEnv, type Plugin, type UserConfig } from "vite-plus";
import baseConfigFactory from "./vite.config";

const DEMO_DRIVER_PATH = path.resolve(import.meta.dirname, "src/demo/driver.ts");
const DEMO_ROUTER_PATH = path.resolve(import.meta.dirname, "src/demo/router.ts");
const REAL_DRIVER_SUFFIX = path.normalize("packages/client-runtime/src/connection/driver.ts");
const REAL_ROUTER_PATH = path.resolve(import.meta.dirname, "src/router.ts");

function t3codeDemoAliasPlugin(): Plugin {
  return {
    name: "t3code-theme-picker:demo-alias",
    enforce: "pre",
    async resolveId(source, importer, options) {
      if (source.endsWith("?real")) {
        const cleanSource = source.slice(0, -5);
        return this.resolve(cleanSource, importer, {
          ...options,
          skipSelf: true,
        });
      }

      const resolved = await this.resolve(source, importer, {
        ...options,
        skipSelf: true,
      });
      if (!resolved) return null;

      const normalized = path.normalize(resolved.id);
      if (normalized.endsWith(REAL_DRIVER_SUFFIX) && importer !== DEMO_DRIVER_PATH) {
        return DEMO_DRIVER_PATH;
      }
      if (normalized === REAL_ROUTER_PATH && importer !== DEMO_ROUTER_PATH) {
        return DEMO_ROUTER_PATH;
      }
      return null;
    },
  };
}

export default defineConfig(async (env: ConfigEnv): Promise<UserConfig> => {
  const baseConfig =
    typeof baseConfigFactory === "function" ? await baseConfigFactory(env) : baseConfigFactory;

  return {
    ...baseConfig,
    base: "./",
    plugins: [t3codeDemoAliasPlugin(), ...(baseConfig.plugins ?? [])],
    build: {
      ...baseConfig.build,
      outDir: "dist-demo",
      emptyOutDir: true,
      manifest: false,
      sourcemap: false,
      rolldownOptions: {
        ...baseConfig.build?.rolldownOptions,
        input: ["demo.html"],
      },
    },
  };
});
