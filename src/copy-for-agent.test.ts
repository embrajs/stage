import { describe, expect, it } from "vitest";
import { ctrl } from "./controls";
import { formatCopyForAgent } from "./copy-for-agent";
import { defineTool } from "./globals";

describe("formatCopyForAgent", () => {
  it("formats scene metadata, globals, non-default controls, errors, leaks, and both URLs without embedded=1", () => {
    const schema = {
      label: ctrl.text("Save"),
      disabled: ctrl.bool(false),
    };
    const tools = [defineTool({ id: "theme", initial: "light", render: () => null })];
    const text = formatCopyForAgent({
      baseHref: "http://localhost:5173/stage.html?embedded=1",
      stageId: "components/button",
      file: "./stages/components/button.stage.ts",
      sceneName: "Playground",
      tools,
      baselineGlobals: { theme: "light" },
      width: null,
      height: null,
      schema,
      status: {
        stage: "components/button",
        scene: "Playground",
        globals: { theme: "dark" },
        viewport: { width: 375, height: 667 },
        mounted: false,
        controls: { label: "Save", disabled: true },
        errors: [{ source: "error", message: "boom" }],
        leakTracking: "active",
        leakCount: 1,
        leaks: [],
      },
    });

    expect(text).toContain("Stage/Scene: components/button/Playground");
    expect(text).toContain("File: ./stages/components/button.stage.ts");
    expect(text).toContain('Globals: {"theme":"dark"}');
    expect(text).toContain('Controls (non-default): {"disabled":true}');
    expect(text).toContain("Viewport: 375x667");
    expect(text).toContain("- [error] boom");
    expect(text).toContain("Leak Tracking: active | Leak Count: 1");
    expect(text).toContain("g.theme=dark&w=375&h=667&c.disabled=1");
    expect(text).toContain("canvas=1&stage=components%2Fbutton&scene=Playground&g.theme=dark&c.disabled=1");
    expect(text).not.toContain("embedded=1");

    const empty = formatCopyForAgent({
      baseHref: "http://localhost:5173/",
      stageId: null,
      file: null,
      sceneName: null,
      width: null,
      height: null,
      schema: {},
      status: {
        stage: null,
        scene: null,
        globals: {},
        viewport: { width: 0, height: 0 },
        mounted: true,
        controls: {},
        errors: [],
        leakTracking: null,
        leakCount: null,
        leaks: null,
      },
    });
    expect(empty).toContain("Stage/Scene: (none)");
    expect(empty).toContain("Globals: {}");
    expect(empty).toContain("Controls (non-default): {}");
    expect(empty).toContain("Leak Tracking: pending | Leak Count: null");

    const explicitDims = formatCopyForAgent({
      baseHref: "http://localhost:5173/",
      stageId: "btn",
      file: null,
      sceneName: "Main",
      width: 400,
      height: 500,
      schema: {},
      status: {
        stage: "btn",
        scene: "Main",
        globals: {},
        viewport: { width: 400, height: 500 },
        mounted: true,
        controls: {},
        errors: [],
        leakTracking: null,
        leakCount: null,
        leaks: null,
      },
    });
    expect(explicitDims).toContain("w=400&h=500");
  });
});
