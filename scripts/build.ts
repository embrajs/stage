import assert from "node:assert/strict";
import { readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { pruneBranchesPlugin } from "@embra/esbuild-plugin-prune-branches";
import { build as buildDts } from "@hyrious/dts";
import { build, type Plugin } from "esbuild";
import { stageIconsEsbuildPlugin } from "./stage-icons.ts";

const rawSvgPlugin: Plugin = {
  name: "raw-svg",
  setup(b) {
    b.onResolve({ filter: /\.svg\?raw$/ }, (args) => ({
      path: resolve(dirname(args.importer), args.path.slice(0, -4)),
      namespace: "raw-svg",
    }));
    b.onLoad({ filter: /.*/, namespace: "raw-svg" }, async (args) => ({
      contents: await readFile(args.path, "utf8"),
      loader: "text",
    }));
  },
};

const root = fileURLToPath(new URL("../", import.meta.url));
const outdir = join(root, "dist");
const entryPoints = {
  index: join(root, "src/index.ts"),
  tools: join(root, "src/tools/index.ts"),
  react: join(root, "src/react/index.ts"),
  vite: join(root, "src/vite/index.ts"),
};
const { name: packageName } = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
const cachePath = join(root, "mangle-cache.json");
const mangleCache: Record<string, string | false> = JSON.parse(await readFile(cachePath, "utf8"));
const minify = Boolean(process.env.MINIFY);

await rm(outdir, { recursive: true, force: true });

for (const [extension, isDev] of [
  [".mjs", false],
  [".dev.mjs", true],
] as const) {
  const result = await build({
    absWorkingDir: root,
    entryPoints,
    outdir,
    outExtension: { ".js": extension },
    bundle: true,
    format: "esm",
    platform: "neutral",
    packages: "external",
    external: [packageName],
    target: "esnext",
    treeShaking: true,
    define: { __DEV__: String(isDev) },
    minify: !isDev && minify,
    mangleProps: /[^_]_$/,
    mangleQuoted: true,
    mangleCache,
    plugins: [rawSvgPlugin, stageIconsEsbuildPlugin(root), pruneBranchesPlugin({ __DEV__: isDev })],
    logLevel: "info",
  });

  Object.assign(mangleCache, result.mangleCache);
}

const entryHeader = (await readFile(entryPoints.index, "utf8")).match(/^\/\*\*[\s\S]*?\*\//)?.[0];
assert(entryHeader, "Package guide comment missing from src/index.ts");

await buildDts({
  entryPoints,
  outdir,
  exclude: [packageName],
  outputOptions: {
    entryFileNames: "[name].d.mts",
    banner: `${entryHeader}\n\n`,
  },
});

for (const name of ["index", "tools", "react", "vite"] as const) {
  const dtsBundle = await readFile(join(outdir, `${name}.d.mts`), "utf8");
  assert(dtsBundle.includes("llms.txt"), `Package guide missing from ${name}.d.mts`);
}

const prodBundle = await readFile(join(outdir, "index.mjs"), "utf8");
const devBundle = await readFile(join(outdir, "index.dev.mjs"), "utf8");
const toolsProdBundle = await readFile(join(outdir, "tools.mjs"), "utf8");
const toolsDevBundle = await readFile(join(outdir, "tools.dev.mjs"), "utf8");
const reactProdBundle = await readFile(join(outdir, "react.mjs"), "utf8");
const reactDevBundle = await readFile(join(outdir, "react.dev.mjs"), "utf8");
const viteProdBundle = await readFile(join(outdir, "vite.mjs"), "utf8");
const viteDevBundle = await readFile(join(outdir, "vite.dev.mjs"), "utf8");
assert(!prodBundle.includes("llms.txt"), "Package guide leaked into index.mjs");
assert(!toolsProdBundle.includes("llms.txt"), "Package guide leaked into tools.mjs");
assert(!reactProdBundle.includes("llms.txt"), "Package guide leaked into react.mjs");
assert(!viteProdBundle.includes("llms.txt"), "Package guide leaked into vite.mjs");
assert(!/process\.env|__DEV__/.test(prodBundle), "Dev token leaked into index.mjs");
assert(!/process\.env|__DEV__/.test(devBundle), "Unresolved env token leaked into index.dev.mjs");
assert(!/process\.env|__DEV__/.test(toolsProdBundle), "Dev token leaked into tools.mjs");
assert(!/process\.env|__DEV__/.test(toolsDevBundle), "Unresolved env token leaked into tools.dev.mjs");
assert(!/process\.env|__DEV__/.test(reactProdBundle), "Dev token leaked into react.mjs");
assert(!/process\.env|__DEV__/.test(reactDevBundle), "Unresolved env token leaked into react.dev.mjs");
assert(!/process\.env|__DEV__/.test(viteProdBundle), "Dev token leaked into vite.mjs");
assert(!/process\.env|__DEV__/.test(viteDevBundle), "Unresolved env token leaked into vite.dev.mjs");
assert(prodBundle.includes(".i-lucide-sun"), "index.mjs must inline generated UnoCSS icon styles");
assert(toolsProdBundle.includes('"@embra/stage"'), "tools.mjs must externally import @embra/stage");
assert(
  reactProdBundle.includes('"@embra/stage"') && reactProdBundle.includes('"react"'),
  "react.mjs must externally import @embra/stage and react",
);
assert(viteProdBundle.includes('"vite"'), "vite.mjs must externally import vite");

await writeFile(cachePath, `${JSON.stringify(mangleCache, null, 2)}\n`);
