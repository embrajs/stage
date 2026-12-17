import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import { stageIconsVitePlugin } from "./scripts/stage-icons.ts";

const root = fileURLToPath(new URL("./", import.meta.url));

export default defineConfig(({ command }) => ({
  plugins: [stageIconsVitePlugin(root)],
  ...(command === "serve"
    ? {
        define: { __DEV__: "true" },
        resolve: {
          alias: [
            {
              find: "@embra/stage/tools",
              replacement: fileURLToPath(new URL("./src/tools/index.ts", import.meta.url)),
            },
            {
              find: "@embra/stage/react",
              replacement: fileURLToPath(new URL("./src/react/index.ts", import.meta.url)),
            },
            { find: "@embra/stage", replacement: fileURLToPath(new URL("./src/index.ts", import.meta.url)) },
          ],
        },
      }
    : {}),
  build: {
    outDir: "dist-stage",
    emptyOutDir: true,
    rollupOptions: {
      input: "stage.html",
    },
  },
}));
