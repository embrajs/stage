import { mkdir, mkdtemp, rm, unlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { HtmlTagDescriptor, ResolvedConfig, ViteDevServer } from "vite";
import { afterEach, describe, expect, it, vi } from "vitest";
import { STAGE_MANIFEST_EVENT } from "../manifest";
import { extractStageManifestEntry } from "./extract";
import { stagePlugin } from "./index";

describe("extractStageManifestEntry", () => {
  it("extracts static title, description, and scenes across TS/TSX patterns", () => {
    const basic = extractStageManifestEntry(
      "button.stage.tsx",
      `
      import { defineStage } from "@embra/stage/react";
      const { ignored } = { ignored: 1 };
      const PREFIX = "Components";
      const DESC = "Primary " + "trigger";
      export default defineStage({
        title: \`\${PREFIX}/Button\`,
        description: DESC,
        layout: "centered",
        scenes: {
          Overview: () => <button>Hi</button>,
          "Playground": { render: () => <button /> },
          200: { render: () => null },
          [PREFIX]: () => null,
        },
      });
      `,
      "button",
    );
    expect(basic).toEqual({
      title: "Components/Button",
      description: "Primary trigger",
      scenes: ["Overview", "Playground", "200", "Components"],
    });

    // Supports const indirection, TS type wrappers, omitted title (defaults to stageId), and blank description
    const wrapped = extractStageManifestEntry(
      "solo.stage.ts",
      `
      const cfg = ({
        description: "   ",
        scenes: ({ Plain: () => null } as const),
      }) satisfies Record<string, unknown>;
      const stage = (defineStage(cfg!));
      export default stage as unknown;
      `,
      "solo",
    );
    expect(wrapped).toEqual({
      title: "solo",
      scenes: ["Plain"],
    });

    // Empty string title falls back to stageId
    const emptyTitle = extractStageManifestEntry(
      "empty-title.stage.ts",
      `export default defineStage({ title: "", scenes: { A: () => null } });`,
      "empty-title",
    );
    expect(emptyTitle).toEqual({
      title: "empty-title",
      scenes: ["A"],
    });
  });

  it("bails out cleanly (null) on syntax errors, dynamic metadata, spreads, or invalid scenes", () => {
    // Syntax error
    expect(extractStageManifestEntry("bad.stage.ts", "export default defineStage({", "bad")).toBeNull();
    // Missing export default
    expect(extractStageManifestEntry("no-default.stage.ts", "export const x = 1;", "x")).toBeNull();
    // Non-call default export
    expect(extractStageManifestEntry("obj.stage.ts", "export default { scenes: { A: () => null } };", "x")).toBeNull();
    // Non-object first arg / missing arg
    expect(extractStageManifestEntry("no-arg.stage.ts", "export default defineStage();", "x")).toBeNull();
    expect(extractStageManifestEntry("dyn-arg.stage.ts", "export default defineStage(makeCfg());", "x")).toBeNull();
    // Spread in config object
    expect(
      extractStageManifestEntry(
        "spread.stage.ts",
        "export default defineStage({ ...base, scenes: { A: () => null } });",
        "x",
      ),
    ).toBeNull();
    // Dynamic / non-string / cyclic title
    expect(
      extractStageManifestEntry(
        "dyn-title.stage.ts",
        "export default defineStage({ title: getTitle(), scenes: { A: () => null } });",
        "x",
      ),
    ).toBeNull();
    expect(
      extractStageManifestEntry(
        "num-title.stage.ts",
        "export default defineStage({ title: 123, scenes: { A: () => null } });",
        "x",
      ),
    ).toBeNull();
    expect(
      extractStageManifestEntry(
        "cyc-title.stage.ts",
        "const a = b; const b = a; export default defineStage({ title: a, scenes: { A: () => null } });",
        "x",
      ),
    ).toBeNull();
    expect(
      extractStageManifestEntry(
        "dyn-tpl.stage.ts",
        `export default defineStage({ title: \`A/\${fn()}\`, scenes: { A: () => null } });`,
        "x",
      ),
    ).toBeNull();
    expect(
      extractStageManifestEntry(
        "dyn-bin.stage.ts",
        "export default defineStage({ title: 'A' + fn(), scenes: { A: () => null } });",
        "x",
      ),
    ).toBeNull();
    expect(
      extractStageManifestEntry(
        "bad-op.stage.ts",
        "export default defineStage({ title: 'A' - 'B', scenes: { A: () => null } });",
        "x",
      ),
    ).toBeNull();
    expect(
      extractStageManifestEntry(
        "unknown-id.stage.ts",
        "let notConst = 'A'; export default defineStage({ title: notConst, scenes: { A: () => null } });",
        "x",
      ),
    ).toBeNull();
    // Dynamic description
    expect(
      extractStageManifestEntry(
        "dyn-desc.stage.ts",
        "export default defineStage({ description: getDesc(), scenes: { A: () => null } });",
        "x",
      ),
    ).toBeNull();
    // Missing / dynamic / empty / spread / slash / invalid-key scenes
    expect(
      extractStageManifestEntry("no-scenes.stage.ts", "export default defineStage({ title: 'A' });", "x"),
    ).toBeNull();
    expect(
      extractStageManifestEntry("empty-scenes.stage.ts", "export default defineStage({ scenes: {} });", "x"),
    ).toBeNull();
    expect(
      extractStageManifestEntry("spread-scenes.stage.ts", "export default defineStage({ scenes: { ...extra } });", "x"),
    ).toBeNull();
    expect(
      extractStageManifestEntry(
        "slash-scenes.stage.ts",
        'export default defineStage({ scenes: { "a/b": () => null } });',
        "x",
      ),
    ).toBeNull();
    expect(
      extractStageManifestEntry(
        "dyn-key.stage.ts",
        "export default defineStage({ scenes: { [getKey()]: () => null } });",
        "x",
      ),
    ).toBeNull();
    expect(
      extractStageManifestEntry(
        "bool-key.stage.ts",
        "export default defineStage({ scenes: { [true]: () => null } });",
        "x",
      ),
    ).toBeNull();
    expect(
      extractStageManifestEntry(
        "null-key.stage.ts",
        "export default defineStage({ scenes: { null: () => null } });",
        "x",
      ),
    ).not.toBeNull();
    expect(
      extractStageManifestEntry(
        "re-key.stage.ts",
        "export default defineStage({ scenes: { [1n]: () => null } });",
        "x",
      ),
    ).toBeNull();
    expect(
      extractStageManifestEntry(
        "bigint-key.stage.ts",
        "export default defineStage({ scenes: { 1n: () => null } });",
        "x",
      ),
    ).toBeNull();
  });
});

describe("stagePlugin", () => {
  const tempDirs: string[] = [];

  afterEach(async () => {
    for (const dir of tempDirs.splice(0)) {
      await rm(dir, { recursive: true, force: true });
    }
  });

  async function makeTempStages(): Promise<string> {
    const dir = await mkdtemp(join(tmpdir(), "embra-stage-vite-"));
    tempDirs.push(dir);
    await mkdir(join(dir, "shell"), { recursive: true });
    await mkdir(join(dir, "node_modules/pkg"), { recursive: true });
    await mkdir(join(dir, ".hidden"), { recursive: true });
    await writeFile(
      join(dir, "shell/sidebar.stage.ts"),
      `export default defineStage({ title: "Shell/Sidebar", description: "Has </script> tag", scenes: { Overview: () => null } });`,
    );
    await writeFile(
      join(dir, "dynamic.stage.ts"),
      `export default defineStage({ title: getTitle(), scenes: { A: () => null } });`,
    );
    await writeFile(join(dir, "helper.ts"), `export const x = 1;`);
    await writeFile(
      join(dir, "node_modules/pkg/ignored.stage.ts"),
      `export default defineStage({ title: "Ignored", scenes: { A: () => null } });`,
    );
    await writeFile(
      join(dir, ".hidden/ignored.stage.ts"),
      `export default defineStage({ title: "Hidden", scenes: { A: () => null } });`,
    );
    return dir;
  }

  it("extracts manifest into head-prepend script in build mode and escapes HTML tags", async () => {
    const dir = await makeTempStages();
    const plugin = stagePlugin();
    (plugin.configResolved as (c: ResolvedConfig) => void)({ root: dir, command: "build" } as ResolvedConfig);
    await (plugin.buildStart as () => Promise<void>)();

    const tags = (await (plugin.transformIndexHtml as () => Promise<HtmlTagDescriptor[]>)()) as HtmlTagDescriptor[];
    expect(tags).toHaveLength(1);
    expect(tags[0].tag).toBe("script");
    expect(tags[0].injectTo).toBe("head-prepend");
    const script = String(tags[0].children);
    expect(script).toContain("Shell/Sidebar");
    expect(script).toContain("\\u003c/script>");
    expect(script).not.toContain("Ignored");
    expect(script).not.toContain("Hidden");
    expect(script).not.toContain("dynamic");
  });

  it("supports lazy scan, root option, nonexistent root, dev HMR bridge, and watcher add/change/unlink", async () => {
    // Nonexistent root degrades cleanly to empty manifest
    const missingPlugin = stagePlugin({ root: "does-not-exist" });
    (missingPlugin.configResolved as (c: ResolvedConfig) => void)({
      root: tmpdir(),
      command: "build",
    } as ResolvedConfig);
    const emptyTags = (await (
      missingPlugin.transformIndexHtml as () => Promise<HtmlTagDescriptor[]>
    )()) as HtmlTagDescriptor[];
    expect(String(emptyTags[0].children)).toContain("={};");

    // Dev mode: watcher add/unlink + handleHotUpdate + HMR script tag
    const dir = await makeTempStages();
    const plugin = stagePlugin();
    (plugin.configResolved as (c: ResolvedConfig) => void)({ root: dir, command: "serve" } as ResolvedConfig);

    const listeners = new Map<string, (file: string) => void>();
    const wsSend = vi.fn();
    const mockServer = {
      watcher: {
        on: (event: string, fn: (file: string) => void) => {
          listeners.set(event, fn);
        },
      },
      ws: { send: wsSend },
    } as unknown as ViteDevServer;
    (plugin.configureServer as (s: ViteDevServer) => void)(mockServer);

    // Triggering hot update before buildStart initializes lazily; non-stage & outside files are ignored
    await (plugin.handleHotUpdate as (ctx: { file: string; server: ViteDevServer }) => Promise<void>)({
      file: join(dir, "helper.ts"),
      server: mockServer,
    });
    await (plugin.handleHotUpdate as (ctx: { file: string; server: ViteDevServer }) => Promise<void>)({
      file: join(dir, "../outside.stage.ts"),
      server: mockServer,
    });
    expect(wsSend).not.toHaveBeenCalled();

    // Update sidebar.stage.ts without changing manifest -> no broadcast
    await (plugin.handleHotUpdate as (ctx: { file: string; server: ViteDevServer }) => Promise<void>)({
      file: join(dir, "shell/sidebar.stage.ts"),
      server: mockServer,
    });
    expect(wsSend).not.toHaveBeenCalled();

    // Serve mode transformIndexHtml emits both inline manifest and HMR listener script
    const devTags = (await (plugin.transformIndexHtml as () => Promise<HtmlTagDescriptor[]>)()) as HtmlTagDescriptor[];
    expect(devTags).toHaveLength(2);
    expect(String(devTags[1].children)).toContain(STAGE_MANIFEST_EVENT);

    // Edit sidebar.stage.ts title -> broadcasts updated manifest
    await writeFile(
      join(dir, "shell/sidebar.stage.ts"),
      `export default defineStage({ title: "Shell/Nav", scenes: { Overview: () => null, Search: () => null } });`,
    );
    await (plugin.handleHotUpdate as (ctx: { file: string; server: ViteDevServer }) => Promise<void>)({
      file: join(dir, "shell/sidebar.stage.ts"),
      server: mockServer,
    });
    expect(wsSend).toHaveBeenCalledTimes(1);
    expect(wsSend.mock.calls[0][0].data["shell/sidebar"]).toEqual({
      title: "Shell/Nav",
      scenes: ["Overview", "Search"],
    });

    // Make sidebar.stage.ts dynamic -> removes entry from static manifest
    await writeFile(
      join(dir, "shell/sidebar.stage.ts"),
      `export default defineStage({ title: dynamicTitle(), scenes: { Overview: () => null } });`,
    );
    await (plugin.handleHotUpdate as (ctx: { file: string; server: ViteDevServer }) => Promise<void>)({
      file: join(dir, "shell/sidebar.stage.ts"),
      server: mockServer,
    });
    expect(wsSend).toHaveBeenCalledTimes(2);
    expect(wsSend.mock.calls[1][0].data["shell/sidebar"]).toBeUndefined();

    // Add a new stage file via watcher -> broadcasts
    const addedPath = join(dir, "card.stage.ts");
    await writeFile(addedPath, `export default defineStage({ title: "Demo/Card", scenes: { Overview: () => null } });`);
    listeners.get("add")?.(addedPath);
    await vi.waitFor(() => {
      expect(wsSend).toHaveBeenCalledTimes(3);
    });
    expect(wsSend.mock.calls[2][0].data.card.title).toBe("Demo/Card");

    // Unlink file via watcher -> removes from manifest and broadcasts
    await unlink(addedPath);
    listeners.get("unlink")?.(addedPath);
    await vi.waitFor(() => {
      expect(wsSend).toHaveBeenCalledTimes(4);
    });
    expect(wsSend.mock.calls[3][0].data.card).toBeUndefined();
  });
});
