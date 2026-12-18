/**
 * Full usage guide and AI agent reference: `node_modules/@embra/stage/llms.txt`.
 *
 * @packageDocumentation
 */

import { readdir, readFile } from "node:fs/promises";
import { relative, resolve } from "node:path";
import type { HtmlTagDescriptor, Plugin, ViteDevServer } from "vite";
import { STAGE_MANIFEST_EVENT, type StageManifestEntry, type StageManifestMap } from "../manifest.ts";
import { extractStageManifestEntry } from "./extract.ts";

const STAGE_FILE_RE = /\.stage\.tsx?$/;

export interface StagePluginOptions {
  /**
   * Directory containing `*.stage.{ts,tsx}` files relative to Vite's `root`.
   * Defaults to `""` (Vite's `root` itself, e.g. when running `vite stages`).
   */
  readonly root?: string;
}

function toPosixPath(filePath: string): string {
  return filePath.replace(/\\/g, "/");
}

function toStageId(scanDir: string, absPath: string): string | null {
  const rel = toPosixPath(relative(scanDir, absPath));
  if (!rel || rel.startsWith("..") || !STAGE_FILE_RE.test(rel)) return null;
  return rel.replace(STAGE_FILE_RE, "");
}

async function collectStageFiles(dir: string, out: string[] = []): Promise<string[]> {
  let entries: readonly import("node:fs").Dirent[];
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const entry of entries) {
    if (entry.name === "node_modules" || entry.name.startsWith(".")) continue;
    const full = resolve(dir, entry.name);
    if (entry.isDirectory()) {
      await collectStageFiles(full, out);
    } else if (entry.isFile() && STAGE_FILE_RE.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

function toManifestObject(map: ReadonlyMap<string, StageManifestEntry>): StageManifestMap {
  const sorted: Record<string, StageManifestEntry> = {};
  for (const key of Array.from(map.keys()).sort()) {
    sorted[key] = map.get(key) as StageManifestEntry;
  }
  return sorted;
}

function serializeManifest(obj: StageManifestMap): string {
  return JSON.stringify(obj).replace(/</g, "\\u003c");
}

export function stagePlugin(options?: StagePluginOptions): Plugin {
  let scanDir = "";
  let isServe = false;
  let initialized = false;
  const manifest = new Map<string, StageManifestEntry>();
  let lastSerialized = "{}";

  const scanAll = async (): Promise<void> => {
    manifest.clear();
    const files = await collectStageFiles(scanDir);
    for (const absPath of files) {
      const stageId = toPosixPath(relative(scanDir, absPath)).replace(STAGE_FILE_RE, "");
      const code = await readFile(absPath, "utf8");
      const entry = extractStageManifestEntry(absPath, code, stageId);
      if (entry) {
        manifest.set(stageId, entry);
      }
    }
    lastSerialized = serializeManifest(toManifestObject(manifest));
    initialized = true;
  };

  const syncFile = async (absPath: string, server?: ViteDevServer): Promise<void> => {
    const stageId = toStageId(scanDir, absPath);
    if (!stageId) return;
    if (!initialized) {
      await scanAll();
    }
    try {
      const code = await readFile(absPath, "utf8");
      const entry = extractStageManifestEntry(absPath, code, stageId);
      if (entry) {
        manifest.set(stageId, entry);
      } else {
        manifest.delete(stageId);
      }
    } catch {
      manifest.delete(stageId);
    }
    const obj = toManifestObject(manifest);
    const nextSerialized = serializeManifest(obj);
    if (nextSerialized !== lastSerialized) {
      lastSerialized = nextSerialized;
      server?.ws.send({
        type: "custom",
        event: STAGE_MANIFEST_EVENT,
        data: obj,
      });
    }
  };

  return {
    name: "embra-stage-manifest",
    configResolved(config) {
      scanDir = resolve(config.root, options?.root ?? "");
      isServe = config.command === "serve";
    },
    async buildStart() {
      await scanAll();
    },
    configureServer(server) {
      const onFsChange = (file: string) => {
        void syncFile(file, server);
      };
      server.watcher.on("add", onFsChange);
      server.watcher.on("unlink", onFsChange);
    },
    async handleHotUpdate(ctx) {
      await syncFile(ctx.file, ctx.server);
    },
    async transformIndexHtml() {
      if (!initialized) {
        await scanAll();
      }
      const tags: HtmlTagDescriptor[] = [
        {
          tag: "script",
          injectTo: "head-prepend",
          children: `globalThis[Symbol.for("@embra/stage/manifest")]=${lastSerialized};`,
        },
      ];
      if (isServe) {
        tags.push({
          tag: "script",
          attrs: { type: "module" },
          injectTo: "head-prepend",
          children: `if(import.meta.hot){import.meta.hot.on(${JSON.stringify(STAGE_MANIFEST_EVENT)},(m)=>{globalThis[Symbol.for("@embra/stage/manifest")]=m;window.dispatchEvent(new CustomEvent(${JSON.stringify(STAGE_MANIFEST_EVENT)},{detail:m}));});}`,
        });
      }
      return tags;
    },
  };
}
