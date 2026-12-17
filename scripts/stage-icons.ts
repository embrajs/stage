import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import type { Plugin as EsbuildPlugin } from "esbuild";
import { createGenerator } from "unocss";
import type { Plugin as VitePlugin } from "vite";
import unoConfig from "../uno.config.ts";

export const STAGE_ICONS_VIRTUAL_ID = "virtual:stage-icons";
const RESOLVED_VIRTUAL_ID = `\0${STAGE_ICONS_VIRTUAL_ID}`;

async function collectTsSources(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectTsSources(full)));
    } else if (entry.isFile() && entry.name.endsWith(".ts") && !entry.name.endsWith(".test.ts")) {
      files.push(full);
    }
  }
  return files;
}

export async function generateStageIconsCss(root: string): Promise<string> {
  const dirs = [join(root, "src/shell"), join(root, "src/tools")];
  const files = (await Promise.all(dirs.map(collectTsSources))).flat();
  const contents = await Promise.all(files.map((file) => readFile(file, "utf8")));
  const uno = await createGenerator(unoConfig);
  const { css } = await uno.generate(contents.join("\n"), { preflights: false, minify: true });
  return css;
}

export function stageIconsEsbuildPlugin(root: string): EsbuildPlugin {
  return {
    name: "stage-icons",
    setup(build) {
      build.onResolve({ filter: /^virtual:stage-icons$/ }, () => ({
        path: STAGE_ICONS_VIRTUAL_ID,
        namespace: "stage-icons",
      }));
      build.onLoad({ filter: /.*/, namespace: "stage-icons" }, async () => ({
        contents: await generateStageIconsCss(root),
        loader: "text",
      }));
    },
  };
}

export function stageIconsVitePlugin(root: string): VitePlugin {
  const shellDir = join(root, "src/shell");
  const toolsDir = join(root, "src/tools");
  return {
    name: "stage-icons",
    resolveId(id) {
      if (id === STAGE_ICONS_VIRTUAL_ID) {
        return RESOLVED_VIRTUAL_ID;
      }
      return undefined;
    },
    async load(id) {
      if (id === RESOLVED_VIRTUAL_ID) {
        const css = await generateStageIconsCss(root);
        return `export default ${JSON.stringify(css)};`;
      }
      return undefined;
    },
    handleHotUpdate({ file, modules, server }) {
      if ((file.startsWith(shellDir) || file.startsWith(toolsDir)) && file.endsWith(".ts")) {
        const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_ID);
        if (mod) {
          server.moduleGraph.invalidateModule(mod);
          return [...modules, mod];
        }
      }
      return undefined;
    },
  };
}
