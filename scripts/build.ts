import assert from "node:assert/strict";
import { readFile, rm, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { pruneBranchesPlugin } from "@embra/esbuild-plugin-prune-branches";
import { build as buildDts } from "@hyrious/dts";
import { build, type Plugin } from "esbuild";
import { stageIconsEsbuildPlugin } from "./stage-icons.ts";

const rawAssetPlugin: Plugin = {
  name: "raw-asset",
  setup(b) {
    b.onResolve({ filter: /\.(svg|css)\?raw$/ }, (args) => {
      const specifier = args.path.slice(0, -4);
      const resolved = specifier.startsWith(".")
        ? resolve(dirname(args.importer), specifier)
        : createRequire(args.importer).resolve(specifier);
      return { path: resolved, namespace: "raw-asset" };
    });
    b.onLoad({ filter: /.*/, namespace: "raw-asset" }, async (args) => ({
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
const agentRef = `Full usage guide and AI agent reference: \`../llms.txt\` (\`node_modules/${packageName}/llms.txt\`).`;
const jsBanner = `/** ${agentRef} */`;
const dtsBanner = `/**\n * ${agentRef}\n *\n * @packageDocumentation\n */\n`;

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
    banner: { js: jsBanner },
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
    plugins: [rawAssetPlugin, stageIconsEsbuildPlugin(root), pruneBranchesPlugin({ __DEV__: isDev })],
    logLevel: "info",
  });

  Object.assign(mangleCache, result.mangleCache);
}

await buildDts({
  entryPoints,
  outdir,
  exclude: [packageName],
  outputOptions: {
    entryFileNames: "[name].d.mts",
    banner: dtsBanner,
  },
});

for (const name of ["index", "tools", "react", "vite"] as const) {
  const dtsBundle = await readFile(join(outdir, `${name}.d.mts`), "utf8");
  assert(dtsBundle.startsWith(dtsBanner), `Missing agent banner in ${name}.d.mts`);
}

const prodBundle = await readFile(join(outdir, "index.mjs"), "utf8");
const devBundle = await readFile(join(outdir, "index.dev.mjs"), "utf8");
const toolsProdBundle = await readFile(join(outdir, "tools.mjs"), "utf8");
const toolsDevBundle = await readFile(join(outdir, "tools.dev.mjs"), "utf8");
const reactProdBundle = await readFile(join(outdir, "react.mjs"), "utf8");
const reactDevBundle = await readFile(join(outdir, "react.dev.mjs"), "utf8");
const viteProdBundle = await readFile(join(outdir, "vite.mjs"), "utf8");
const viteDevBundle = await readFile(join(outdir, "vite.dev.mjs"), "utf8");
for (const [label, bundle] of [
  ["index.mjs", prodBundle],
  ["index.dev.mjs", devBundle],
  ["tools.mjs", toolsProdBundle],
  ["tools.dev.mjs", toolsDevBundle],
  ["react.mjs", reactProdBundle],
  ["react.dev.mjs", reactDevBundle],
  ["vite.mjs", viteProdBundle],
  ["vite.dev.mjs", viteDevBundle],
] as const) {
  assert(bundle.startsWith(jsBanner), `Missing agent banner in ${label}`);
}
assert(!/process\.env|__DEV__/.test(prodBundle), "Dev token leaked into index.mjs");
assert(!/process\.env|__DEV__/.test(devBundle), "Unresolved env token leaked into index.dev.mjs");
assert(!/process\.env|__DEV__/.test(toolsProdBundle), "Dev token leaked into tools.mjs");
assert(!/process\.env|__DEV__/.test(toolsDevBundle), "Unresolved env token leaked into tools.dev.mjs");
assert(!/process\.env|__DEV__/.test(reactProdBundle), "Dev token leaked into react.mjs");
assert(!/process\.env|__DEV__/.test(reactDevBundle), "Unresolved env token leaked into react.dev.mjs");
assert(!/process\.env|__DEV__/.test(viteProdBundle), "Dev token leaked into vite.mjs");
assert(!/process\.env|__DEV__/.test(viteDevBundle), "Unresolved env token leaked into vite.dev.mjs");
assert(prodBundle.includes(".i-lucide-sun"), "index.mjs must inline generated UnoCSS icon styles");
assert(prodBundle.includes("@layer embra-ui"), "index.mjs must inline @embra/ui/base.css");
assert(toolsProdBundle.includes('"@embra/stage"'), "tools.mjs must externally import @embra/stage");
assert(
  reactProdBundle.includes('"@embra/stage"') && reactProdBundle.includes('"react"'),
  "react.mjs must externally import @embra/stage and react",
);
assert(viteProdBundle.includes('"vite"'), "vite.mjs must externally import vite");

await writeFile(cachePath, `${JSON.stringify(mangleCache, null, 2)}\n`);
