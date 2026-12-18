import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";
import { stageIconsVitePlugin } from "./scripts/stage-icons.ts";

const root = fileURLToPath(new URL("./", import.meta.url));

export default defineConfig({
  plugins: [stageIconsVitePlugin(root)],
  resolve: {
    dedupe: ["@embra/disposable", "@embra/dom", "@embra/reactivity"],
    alias: [
      {
        find: "@embra/stage/tools",
        replacement: fileURLToPath(new URL("./src/tools/index.ts", import.meta.url)),
      },
      {
        find: "@embra/stage/react",
        replacement: fileURLToPath(new URL("./src/react/index.ts", import.meta.url)),
      },
      {
        find: "@embra/stage/vite",
        replacement: fileURLToPath(new URL("./src/vite/index.ts", import.meta.url)),
      },
      {
        find: "@embra/stage",
        replacement: fileURLToPath(new URL("./src/index.ts", import.meta.url)),
      },
    ],
  },
  test: {
    environment: "jsdom",
    coverage: {
      include: ["src/**"],
      reporter: ["html", "text", "json-summary"],
      thresholds: {
        branches: 100,
        functions: 100,
        lines: 100,
        statements: 100,
      },
    },
    execArgv: ["--expose-gc"],
    setupFiles: ["./test/setup.ts"],
  },
});
