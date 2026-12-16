import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

export default defineConfig(({ command }) => ({
  ...(command === "serve"
    ? {
        define: { __DEV__: "true" },
        resolve: {
          alias: [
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
