import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import { stageIconsVitePlugin } from "../scripts/stage-icons.ts";
import { stagePlugin } from "../src/vite/index.ts";

const repoRoot = fileURLToPath(new URL("../", import.meta.url));
const embraRoot = fileURLToPath(new URL("../../", import.meta.url));
const dedupe = ["@embra/disposable", "@embra/dom", "@embra/reactivity"];

export default defineConfig(({ command }) => ({
  base: "./",
  plugins: [stageIconsVitePlugin(repoRoot), stagePlugin()],
  server: {
    fs: {
      allow: [repoRoot, embraRoot],
    },
  },
  ...(command === "serve"
    ? {
        define: { __DEV__: "true" },
        resolve: {
          dedupe,
          alias: [
            {
              find: "@embra/stage/tools",
              replacement: fileURLToPath(new URL("../src/tools/index.ts", import.meta.url)),
            },
            {
              find: "@embra/stage/react",
              replacement: fileURLToPath(new URL("../src/react/index.ts", import.meta.url)),
            },
            { find: "@embra/stage", replacement: fileURLToPath(new URL("../src/index.ts", import.meta.url)) },
          ],
        },
      }
    : {
        resolve: {
          dedupe,
        },
      }),
  build: {
    outDir: "../docs/stages",
    emptyOutDir: true,
  },
}));
