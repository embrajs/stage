import { describe, expect, it } from "vitest";
import { ctrl } from "./controls";
import { defineTool } from "./globals";
import {
  buildCanvasUrl,
  buildCheckUrl,
  buildInternalIframeUrl,
  buildShellUrl,
  formatPageTitle,
  matchStageFilter,
  normalizeStageEntries,
  normalizeStageId,
  parseControlsFromUrl,
  parseStageUrl,
  resolveBaseTitle,
} from "./url";

describe("url protocol & path normalization", () => {
  it("normalizes stage paths with optional fixed root and detects duplicates", () => {
    expect(normalizeStageId("./stages/primitives/sash.stage.ts", "stages")).toBe("primitives/sash");
    expect(normalizeStageId("./stages/button.stage.tsx", "./stages/")).toBe("button");
    expect(normalizeStageId("stages\\button.stage.tsx", "stages")).toBe("button");
    expect(normalizeStageId("./src/Button.stage.tsx")).toBe("src/Button");
    expect(normalizeStageId("/other/Button.stage.ts", "stages")).toBe("other/Button");

    const loader = async () => ({ default: {} });
    const catalog = normalizeStageEntries(
      {
        "./stages/button.stage.ts": loader,
        "./stages/button.stage.tsx": loader,
        "./stages/primitives/sash.stage.ts": loader,
      },
      "stages",
    );
    expect(catalog.duplicates).toEqual([
      {
        id: "button",
        files: ["./stages/button.stage.ts", "./stages/button.stage.tsx"],
      },
    ]);
    expect(catalog.entries.map((e) => e.id)).toEqual(["primitives/sash"]);
    expect(catalog.byId.get("primitives/sash")?.file).toBe("./stages/primitives/sash.stage.ts");
  });

  it("matches exact stage id vs trailing-slash directory prefix", () => {
    expect(matchStageFilter("button", undefined)).toBe(true);
    expect(matchStageFilter("button", "")).toBe(true);
    expect(matchStageFilter("button", "button")).toBe(true);
    expect(matchStageFilter("button-group", "button")).toBe(false);
    expect(matchStageFilter("button/primary", "button/")).toBe(true);
    expect(matchStageFilter("button-group/primary", "button/")).toBe(false);
  });

  it("parses and builds shell, canvas, internal iframe, and check URLs with g.* globals", () => {
    const parsed = parseStageUrl(
      "?canvas=1&embedded=1&frame=f1&stage=button&scene=Playground&g.theme=dark&g.=bad&w=375&h=0&c.label=Hi&c.=bad",
    );
    expect(parsed).toEqual({
      mode: "canvas",
      discover: false,
      embedded: true,
      frame: "f1",
      stage: "button",
      scene: "Playground",
      filter: null,
      width: 375,
      height: null,
      globalsRaw: { theme: "dark" },
      controlsRaw: { label: "Hi" },
    });

    expect(parseStageUrl("?check=1&discover=1").mode).toBe("check");
    expect(parseStageUrl("?w=abc").mode).toBe("shell");
    expect(parseStageUrl("?w=abc").width).toBeNull();

    const schema = {
      label: ctrl.text("Save"),
      disabled: ctrl.bool(false),
    };
    const tools = [
      defineTool({ id: "theme", initial: "light", render: () => null }),
      defineTool({ id: "dir", initial: "ltr", render: () => null }),
    ];

    expect(parseControlsFromUrl(schema, { label: "Go", disabled: "1", extra: "x" })).toEqual({
      label: "Go",
      disabled: true,
    });
    expect(parseControlsFromUrl(schema, { disabled: "invalid" })).toEqual({});

    const base = "http://localhost:5173/stage.html?canvas=1&embedded=1&frame=old&g.old=1&c.old=1&keep=yes";
    const shellUrl = buildShellUrl(base, {
      stage: "button",
      scene: "Playground",
      tools,
      baselineGlobals: { theme: "light", dir: "ltr" },
      globals: { theme: "dark", dir: "ltr" },
      width: 375.4,
      height: 667,
      schema,
      controls: { label: "Save", disabled: true, extra: "x" },
    });
    expect(shellUrl).toBe(
      "http://localhost:5173/stage.html?keep=yes&stage=button&scene=Playground&g.theme=dark&w=375&h=667&c.disabled=1",
    );

    // Without baselineGlobals, compares against tool.initial; missing global key skipped
    const canvasUrl = buildCanvasUrl(shellUrl, {
      stage: "button",
      scene: "Playground",
      tools,
      globals: { theme: "dark" },
      schema,
      controls: { label: "Next", disabled: false },
    });
    expect(canvasUrl).toBe(
      "http://localhost:5173/stage.html?keep=yes&canvas=1&stage=button&scene=Playground&g.theme=dark&c.label=Next",
    );

    // Without tools, writes raw defined globals directly
    const rawGlobalsUrl = buildCanvasUrl("http://localhost:5173/", {
      stage: "button",
      globals: { theme: "dark", skip: undefined },
    });
    expect(rawGlobalsUrl).toBe("http://localhost:5173/?canvas=1&stage=button&g.theme=dark");

    const iframeUrl = buildInternalIframeUrl(canvasUrl, {
      stage: "button",
      scene: "Playground",
      embedded: true,
      discover: true,
      frame: "tok-1",
    });
    expect(iframeUrl).toBe(
      "http://localhost:5173/stage.html?keep=yes&canvas=1&stage=button&scene=Playground&embedded=1&discover=1&frame=tok-1",
    );

    const checkUrl = buildCheckUrl(base, {
      stage: "button/",
      filter: "Play",
      tools,
      globals: { theme: "dark" },
      width: 1024,
      height: 768,
    });
    expect(checkUrl).toBe(
      "http://localhost:5173/stage.html?keep=yes&check=1&stage=button%2F&filter=Play&g.theme=dark&w=1024&h=768",
    );

    expect(buildCheckUrl("http://localhost:5173/", {})).toBe("http://localhost:5173/?check=1");
    expect(
      buildShellUrl("http://localhost:5173/", {
        schema,
        controls: { label: "Changed" },
      }),
    ).toBe("http://localhost:5173/?c.label=Changed");

    expect(resolveBaseTitle("  @embra/stage  ", "Ignored")).toBe("@embra/stage");
    expect(resolveBaseTitle("", "Acme UI")).toBe("Acme UI");
    expect(resolveBaseTitle("   ")).toBe("Embra Stages");
    expect(formatPageTitle(null, null, "@embra/stage")).toBe("@embra/stage");
    expect(formatPageTitle("Shell/Sidebar", "Playground", "@embra/stage")).toBe("Sidebar / Playground · @embra/stage");
    expect(formatPageTitle("Primitives/Grid", null, "@embra/stage")).toBe("Grid · @embra/stage");
  });
});
