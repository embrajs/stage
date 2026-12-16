import { scope } from "@embra/disposable";
import { el, view } from "@embra/dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { type CanvasSceneSchemaPayload, registerHostBridgeChannel } from "./bridge";
import { runCanvasMode } from "./canvas";
import { ctrl } from "./controls";
import { defineStage } from "./dom-renderer";
import type { CreateStageOptions, Renderer, StageStatus } from "./types";
import { normalizeStageEntries, parseStageUrl } from "./url";

function createTestWindow(search: string, parent?: Window): Window {
  const doc = document.implementation.createHTMLDocument("stage-test");
  const listeners = new Map<string, Set<EventListener>>();
  const win = {
    document: doc,
    location: new URL(`http://localhost:5173/${search}`),
    innerWidth: 375,
    innerHeight: 667,
    console: { error: vi.fn() },
    addEventListener(type: string, fn: EventListener) {
      let set = listeners.get(type);
      if (!set) {
        set = new Set();
        listeners.set(type, set);
      }
      set.add(fn);
    },
    removeEventListener(type: string, fn: EventListener) {
      listeners.get(type)?.delete(fn);
    },
    dispatchEvent(event: Event) {
      for (const fn of listeners.get(event.type) ?? []) {
        fn(event);
      }
      return true;
    },
  } as unknown as Window;
  (win as unknown as { parent: Window }).parent = parent ?? win;
  return win;
}

describe("canvas runtime", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("handles discovery mode cleanly and reports valid stages + file errors", async () => {
    const parentWin = {} as unknown as Window;
    const onDiscoverResult = vi.fn();
    registerHostBridgeChannel("disc-1", { onDiscoverResult }, parentWin);

    const goodStage = defineStage({
      title: "Demo/Button",
      layout: "centered",
      scenes: {
        Main: {
          layout: "fullscreen",
          controls: { label: ctrl.text("Go") },
          render: ({ label }) => view((s) => s.h("button", label)),
        },
      },
    });

    const options: CreateStageOptions = {
      target: null,
      root: "stages",
      stages: {
        "./stages/button.stage.ts": async () => ({ default: goodStage }),
        "./stages/bad-def.stage.ts": async () => ({ default: { invalid: true } }),
        "./stages/crash.stage.ts": async () => {
          throw new Error("import crash");
        },
        "./stages/other.stage.ts": async () => ({ default: goodStage }),
      },
    };
    const catalog = normalizeStageEntries(options.stages, options.root);

    // Fails explicitly when bridge is missing
    await expect(
      runCanvasMode(
        options,
        catalog,
        parseStageUrl("?canvas=1&discover=1&frame=missing"),
        { list: vi.fn(), check: vi.fn() },
        createTestWindow("?canvas=1&discover=1&frame=missing", parentWin),
      ),
    ).rejects.toThrow("inactive or expired");

    const win = createTestWindow("?canvas=1&discover=1&frame=disc-1&stage=button", parentWin);
    const api = await runCanvasMode(
      options,
      catalog,
      parseStageUrl("?canvas=1&discover=1&frame=disc-1&stage=button"),
      { list: vi.fn(), check: vi.fn() },
      win,
    );

    expect(onDiscoverResult).toHaveBeenCalledTimes(1);
    const payload = onDiscoverResult.mock.calls[0][0];
    expect(payload.stages).toHaveLength(1);
    expect(payload.stages[0]).toMatchObject({
      id: "button",
      title: "Demo/Button",
      layout: "centered",
    });
    expect(payload.fileErrors).toHaveLength(0);

    // Now discover all (including bad-def without stack, crash with string error, default title/layout)
    const onDiscoverAll = vi.fn();
    registerHostBridgeChannel("disc-2", { onDiscoverResult: onDiscoverAll }, parentWin);
    const bareStage = defineStage({
      scenes: {
        Plain: () => el("div", "plain"),
      },
    });
    const allOptions: CreateStageOptions = {
      target: null,
      root: "stages",
      stages: {
        "./stages/bare.stage.ts": async () => ({ default: bareStage }),
        "./stages/bad-def.stage.ts": async () => ({ default: { invalid: true } }),
        "./stages/crash.stage.ts": async () => {
          throw "raw string crash";
        },
        "./stages/crash-err.stage.ts": async () => {
          throw new Error("error crash");
        },
      },
    };
    const allCatalog = normalizeStageEntries(allOptions.stages, allOptions.root);
    await runCanvasMode(
      allOptions,
      allCatalog,
      parseStageUrl("?canvas=1&discover=1&frame=disc-2"),
      { list: vi.fn(), check: vi.fn() },
      createTestWindow("?canvas=1&discover=1&frame=disc-2", parentWin),
    );
    expect(onDiscoverAll.mock.calls[0][0].stages[0]).toMatchObject({
      id: "bare",
      title: "bare",
      layout: "padded",
    });
    expect(onDiscoverAll.mock.calls[0][0].fileErrors).toHaveLength(3);

    // No-op API on discovery frame
    expect((await api.status()).mounted).toBe(false);
    expect((await api.set(null)).mounted).toBe(false);
    expect((await api.mount()).mounted).toBe(false);
    expect((await api.unmount()).mounted).toBe(false);
  });

  it("mounts standalone canvas with env, layout, URL controls, set, unmount leak detection, and remount", async () => {
    const win = createTestWindow("?canvas=1&stage=button&scene=Playground&env=dark&c.label=World");
    const target = win.document.createElement("div");
    win.document.body.appendChild(target);

    let leaked: ReturnType<typeof scope> | null = null;
    const stage = defineStage({
      layout: "centered",
      scenes: {
        Playground: {
          controls: {
            label: ctrl.text("Hello"),
            leak: ctrl.bool(false),
          },
          render: ({ label, leak }) =>
            view((s) => {
              if (leak.get()) {
                leaked = scope({ name: "IntentionalLeak" });
              }
              return s.h("button", label);
            }),
        },
        Full: {
          layout: "fullscreen",
          render: () => el("div", "full"),
        },
      },
    });

    const envLoad = vi.fn(async () => {});
    const options: CreateStageOptions = {
      target,
      root: "stages",
      stages: {
        "./stages/button.stage.ts": async () => ({ default: stage }),
      },
      envs: [
        { id: "unstyled", label: "Unstyled" },
        { id: "dark", label: "Dark", load: envLoad, attrs: { "data-theme": "dark" } },
      ],
    };
    const catalog = normalizeStageEntries(options.stages, options.root);

    const api = await runCanvasMode(
      options,
      catalog,
      parseStageUrl(win.location.search),
      { list: vi.fn(), check: vi.fn() },
      win,
    );

    expect(envLoad).toHaveBeenCalledTimes(1);
    expect(win.document.documentElement.getAttribute("data-theme")).toBe("dark");
    expect(target.style.display).toBe("flex");
    expect(target.textContent).toBe("World");

    const st1 = await api.status();
    expect(st1.mounted).toBe(true);
    expect(st1.controls).toEqual({ label: "World", leak: false });
    expect(st1.leakTracking).toBe("active");
    expect(st1.leakCount).toBeNull();
    expect(st1.leaks).toBeNull();

    // Update control and reset
    await api.set({ label: "Next" });
    expect(target.textContent).toBe("Next");
    await api.set(null);
    expect(target.textContent).toBe("Hello");

    // Unmount cleanly -> 0 leaks
    const st2 = await api.unmount();
    expect(st2.mounted).toBe(false);
    expect(st2.leakCount).toBe(0);
    expect(st2.leaks).toEqual([]);

    // Unmount when already unmounted is safe no-op
    expect((await api.unmount()).mounted).toBe(false);

    // Enable leak, remount, then unmount -> detects leak
    await api.set({ leak: true });
    await api.mount();
    const st3 = await api.unmount();
    expect(st3.leakCount).toBe(1);
    expect(st3.leaks?.[0].name).toBe("IntentionalLeak");
    (leaked as unknown as { dispose(): void } | null)?.dispose();

    // Standalone with body removed and fullscreen layout
    const win2 = createTestWindow("?canvas=1");
    const target2 = win2.document.createElement("div");
    win2.document.body.remove();
    const catalog2 = normalizeStageEntries({ "./stages/button.stage.ts": async () => ({ default: stage }) }, "stages");
    await runCanvasMode(
      { target: target2, stages: { "./stages/button.stage.ts": async () => ({ default: stage }) } },
      catalog2,
      parseStageUrl("?canvas=1&scene=Full"),
      { list: vi.fn(), check: vi.fn() },
      win2,
    );
    expect(target2.style.padding).toBe("0px");
  });

  it("handles embedded handshake, component writeback, status updates, and resize", async () => {
    const parentWin = {} as unknown as Window;
    const onControlsFromComponent = vi.fn();
    const statuses: StageStatus[] = [];

    let writeControl!: (next: string) => void;
    const stage = defineStage({
      scenes: {
        Main: {
          controls: { label: ctrl.text("Default") },
          render: ({ label }) => {
            writeControl = (next: string) => label.set(next);
            return view((s) => s.h("span", label));
          },
        },
      },
    });

    let capturedHandle: { setControls(p: Record<string, unknown> | null): Promise<StageStatus> } | null = null;
    registerHostBridgeChannel(
      "emb-1",
      {
        async onCanvasReady(payload, handle) {
          expect(payload.activeScene).toBe("Main");
          capturedHandle = handle;
          return { label: "FromShell" };
        },
        onControlsFromComponent,
        onStatusChange: (s) => statuses.push(s),
      },
      parentWin,
    );

    const win = createTestWindow("?canvas=1&embedded=1&frame=emb-1&stage=button", parentWin);
    const target = win.document.createElement("div");
    win.document.body.appendChild(target);

    const options: CreateStageOptions = {
      target,
      root: "stages",
      stages: { "./stages/button.stage.ts": async () => ({ default: stage }) },
      envs: [{ id: "unstyled", label: "Unstyled" }],
    };
    const catalog = normalizeStageEntries(options.stages, options.root);

    await runCanvasMode(options, catalog, parseStageUrl(win.location.search), { list: vi.fn(), check: vi.fn() }, win);

    expect(target.textContent).toBe("FromShell");
    writeControl("FromComp");
    expect(onControlsFromComponent).toHaveBeenCalledWith({ label: "FromComp" });

    const handle = capturedHandle as {
      setControls(p: Record<string, unknown> | null): Promise<StageStatus>;
      status(): Promise<StageStatus>;
    } | null;
    await handle?.setControls({ label: "ViaHandle" });
    expect((await handle?.status())?.controls).toEqual({ label: "ViaHandle" });
    expect(target.textContent).toBe("ViaHandle");

    win.dispatchEvent(new Event("resize"));
    expect(statuses.length).toBeGreaterThan(0);

    // Trigger uncaught error event via window so errorCollector onNewError callback runs
    win.dispatchEvent(new ErrorEvent("error", { error: new Error("late error") }));
    expect((await handle?.status())?.errors.some((e) => e.message === "late error")).toBe(true);

    // Embedded with failed stage load + __deferMount=true + default window fallback
    const parentFail = {} as unknown as Window;
    const onReadyFail = vi.fn<(payload: CanvasSceneSchemaPayload) => Promise<Record<string, unknown>>>(async () => ({
      __deferMount: true,
    }));
    registerHostBridgeChannel("emb-fail", { onCanvasReady: onReadyFail }, parentFail);
    const winFail = createTestWindow("?canvas=1&embedded=1&frame=emb-fail", parentFail);
    await runCanvasMode(
      { target: null, stages: {} },
      normalizeStageEntries({}),
      parseStageUrl(winFail.location.search),
      { list: vi.fn(), check: vi.fn() },
      winFail,
    );
    expect(onReadyFail.mock.calls[0][0]).toMatchObject({
      title: "Error",
      activeScene: null,
      scenes: [],
    });

    // Embedded valid stage with layout & default title, plus missing scene check
    const parentOk = {} as unknown as Window;
    const onReadyOk = vi.fn<(payload: CanvasSceneSchemaPayload) => Promise<Record<string, unknown>>>(async () => ({
      __deferMount: true,
    }));
    registerHostBridgeChannel("emb-ok", { onCanvasReady: onReadyOk }, parentOk);
    const winOk = createTestWindow("?canvas=1&embedded=1&frame=emb-ok", parentOk);
    const bare = defineStage({ scenes: { S: { layout: "fullscreen", render: () => el("div", "ok") } } });
    await runCanvasMode(
      { target: winOk.document.createElement("div"), stages: { "./bare.stage.ts": async () => ({ default: bare }) } },
      normalizeStageEntries({ "./bare.stage.ts": async () => ({ default: bare }) }),
      parseStageUrl(winOk.location.search),
      { list: vi.fn(), check: vi.fn() },
      winOk,
    );
    expect(onReadyOk.mock.calls[0][0].title).toBe("bare");
    expect(onReadyOk.mock.calls[0][0].scenes[0].layout).toBe("fullscreen");

    const onReadyMissingScene = vi.fn<(payload: CanvasSceneSchemaPayload) => Promise<Record<string, unknown>>>(
      async () => ({}),
    );
    registerHostBridgeChannel("emb-miss", { onCanvasReady: onReadyMissingScene }, parentOk);
    const winMiss = createTestWindow("?canvas=1&embedded=1&frame=emb-miss&scene=Nope", parentOk);
    await runCanvasMode(
      { target: winMiss.document.createElement("div"), stages: { "./bare.stage.ts": async () => ({ default: bare }) } },
      normalizeStageEntries({ "./bare.stage.ts": async () => ({ default: bare }) }),
      parseStageUrl(winMiss.location.search),
      { list: vi.fn(), check: vi.fn() },
      winMiss,
    );
    expect(onReadyMissingScene.mock.calls[0][0].activeScene).toBeNull();
    expect(onReadyMissingScene.mock.calls[0][0].controls).toEqual({});
  });

  it("reports explicit errors for bridge failures, invalid env/stage/scene, load throws, mount throws, and unmount throws", async () => {
    // 1. Embedded with missing bridge (with and without target)
    const winBridgeErr = createTestWindow("?canvas=1&embedded=1&frame=nope");
    const target1 = winBridgeErr.document.createElement("div");
    winBridgeErr.document.body.appendChild(target1);
    const api1 = await runCanvasMode(
      { target: target1, stages: {} },
      normalizeStageEntries({}),
      parseStageUrl(winBridgeErr.location.search),
      { list: vi.fn(), check: vi.fn() },
      winBridgeErr,
    );
    expect((await api1.status()).errors[0].source).toBe("bridge");
    expect(target1.querySelector("[data-stage-error]")?.textContent).toContain("no parent window");

    await runCanvasMode(
      { target: null, stages: {} },
      normalizeStageEntries({}),
      parseStageUrl(winBridgeErr.location.search),
      { list: vi.fn(), check: vi.fn() },
      winBridgeErr,
    );

    // 2. Unknown env
    const winEnvErr = createTestWindow("?canvas=1&env=missing");
    const target2 = winEnvErr.document.createElement("div");
    const api2 = await runCanvasMode(
      { target: target2, stages: {}, envs: [{ id: "light", label: "Light" }] },
      normalizeStageEntries({}),
      parseStageUrl(winEnvErr.location.search),
      { list: vi.fn(), check: vi.fn() },
      winEnvErr,
    );
    expect((await api2.status()).errors[0].message).toContain('Unknown environment "missing"');
    expect((await api2.set(null)).errors.length).toBeGreaterThan(0);
    expect((await api2.mount()).errors.length).toBeGreaterThan(0);

    // 3. Env load failure
    const winEnvLoadErr = createTestWindow("?canvas=1&env=broken");
    const target3 = winEnvLoadErr.document.createElement("div");
    const api3 = await runCanvasMode(
      {
        target: target3,
        stages: {},
        envs: [
          {
            id: "broken",
            label: "Broken",
            load: async () => {
              throw new Error("css fail");
            },
          },
        ],
      },
      normalizeStageEntries({}),
      parseStageUrl(winEnvLoadErr.location.search),
      { list: vi.fn(), check: vi.fn() },
      winEnvLoadErr,
    );
    expect((await api3.status()).errors[0].message).toContain("css fail");

    // 4. Duplicate stage, missing stage, no stages, missing target, missing scene, invalid module, loader throw
    const dupCatalog = normalizeStageEntries({
      "./a.stage.ts": async () => ({ default: {} }),
      "./a.stage.tsx": async () => ({ default: {} }),
    });
    const apiDup = await runCanvasMode(
      { target: null, stages: {} },
      dupCatalog,
      parseStageUrl("?canvas=1&stage=a"),
      { list: vi.fn(), check: vi.fn() },
      createTestWindow("?canvas=1&stage=a"),
    );
    expect((await apiDup.status()).errors.map((e) => e.message).join(" ")).toContain('Duplicate stage ID "a"');
    expect((await apiDup.mount()).errors.length).toBeGreaterThan(0);

    const apiMissingStage = await runCanvasMode(
      { target: document.createElement("div"), stages: {} },
      normalizeStageEntries({}),
      parseStageUrl("?canvas=1&stage=ghost"),
      { list: vi.fn(), check: vi.fn() },
      createTestWindow("?canvas=1&stage=ghost"),
    );
    expect((await apiMissingStage.status()).errors[0].message).toContain('Stage "ghost" not found');

    const apiEmpty = await runCanvasMode(
      { target: document.createElement("div"), stages: {} },
      normalizeStageEntries({}),
      parseStageUrl("?canvas=1"),
      { list: vi.fn(), check: vi.fn() },
      createTestWindow("?canvas=1"),
    );
    expect((await apiEmpty.status()).errors[0].message).toContain("No stages available");

    const validStage = defineStage({ scenes: { Only: () => el("div", "ok") } });
    const apiBadScene = await runCanvasMode(
      { target: document.createElement("div"), stages: { "./a.stage.ts": async () => ({ default: validStage }) } },
      normalizeStageEntries({ "./a.stage.ts": async () => ({ default: validStage }) }),
      parseStageUrl("?canvas=1&stage=a&scene=Nope"),
      { list: vi.fn(), check: vi.fn() },
      createTestWindow("?canvas=1&stage=a&scene=Nope"),
    );
    expect((await apiBadScene.status()).errors[0].message).toContain('Scene "Nope" not found');

    const apiBadDef = await runCanvasMode(
      { target: document.createElement("div"), stages: { "./a.stage.ts": async () => ({ default: {} }) } },
      normalizeStageEntries({ "./a.stage.ts": async () => ({ default: {} }) }),
      parseStageUrl("?canvas=1&stage=a"),
      { list: vi.fn(), check: vi.fn() },
      createTestWindow("?canvas=1&stage=a"),
    );
    expect((await apiBadDef.status()).errors[0].message).toContain("defineStage()");

    const apiLoaderThrow = await runCanvasMode(
      {
        target: document.createElement("div"),
        stages: {
          "./a.stage.ts": async () => {
            throw new Error("network");
          },
        },
      },
      normalizeStageEntries({
        "./a.stage.ts": async () => {
          throw new Error("network");
        },
      }),
      parseStageUrl("?canvas=1&stage=a"),
      { list: vi.fn(), check: vi.fn() },
      createTestWindow("?canvas=1&stage=a"),
    );
    expect((await apiLoaderThrow.status()).errors[0].message).toContain("network");

    // 5. Mount throw & unmount throw
    const throwingRenderer: Renderer<unknown, "controls"> = {
      mode: "controls",
      capabilities: { scopeLeaks: true },
      mount() {
        throw new Error("mount failed");
      },
    };
    const badStage: ReturnType<typeof defineStage> = {
      renderer: throwingRenderer as unknown as ReturnType<typeof defineStage>["renderer"],
      scenes: { Broken: { name: "Broken", controls: {}, render: () => null } },
    };
    Object.defineProperty(badStage, Symbol.for("@embra/stage/definition"), { value: true });

    const winMountErr = createTestWindow("?canvas=1&stage=bad");
    const targetMountErr = winMountErr.document.createElement("div");
    const apiMountErr = await runCanvasMode(
      { target: targetMountErr, stages: { "./bad.stage.ts": async () => ({ default: badStage }) } },
      normalizeStageEntries({ "./bad.stage.ts": async () => ({ default: badStage }) }),
      parseStageUrl("?canvas=1&stage=bad"),
      { list: vi.fn(), check: vi.fn() },
      winMountErr,
    );
    const stMountErr = await apiMountErr.status();
    expect(stMountErr.mounted).toBe(false);
    expect(stMountErr.errors[0].message).toContain("mount failed");
    expect(stMountErr.leakCount).toBe(0);

    // Unmount throw + remount while already mounted
    const badDisposeRenderer: Renderer<unknown, "controls"> = {
      mode: "controls",
      mount() {
        return {
          dispose() {
            throw new Error("dispose failed");
          },
        };
      },
    };
    const badDisposeStage: ReturnType<typeof defineStage> = {
      renderer: badDisposeRenderer as unknown as ReturnType<typeof defineStage>["renderer"],
      scenes: { S: { name: "S", controls: {}, render: () => null } },
    };
    Object.defineProperty(badDisposeStage, Symbol.for("@embra/stage/definition"), { value: true });

    const winDisposeErr = createTestWindow("?canvas=1&stage=bad2");
    const apiDisposeErr = await runCanvasMode(
      {
        target: winDisposeErr.document.createElement("div"),
        stages: { "./bad2.stage.ts": async () => ({ default: badDisposeStage }) },
      },
      normalizeStageEntries({ "./bad2.stage.ts": async () => ({ default: badDisposeStage }) }),
      parseStageUrl("?canvas=1&stage=bad2"),
      { list: vi.fn(), check: vi.fn() },
      winDisposeErr,
    );
    const remountSt = await apiDisposeErr.mount();
    expect(remountSt.errors.some((e) => e.message.includes("dispose failed"))).toBe(true);

    // Embedded onCanvasReady reject
    const parentReject = {} as unknown as Window;
    registerHostBridgeChannel(
      "rej-1",
      {
        async onCanvasReady() {
          throw new Error("handshake failed");
        },
      },
      parentReject,
    );
    const winHandshakeErr = createTestWindow("?canvas=1&embedded=1&frame=rej-1&stage=ok", parentReject);
    const apiHandshakeErr = await runCanvasMode(
      {
        target: winHandshakeErr.document.createElement("div"),
        stages: { "./ok.stage.ts": async () => ({ default: validStage }) },
      },
      normalizeStageEntries({ "./ok.stage.ts": async () => ({ default: validStage }) }),
      parseStageUrl(winHandshakeErr.location.search),
      { list: vi.fn(), check: vi.fn() },
      winHandshakeErr,
    );
    expect((await apiHandshakeErr.status()).errors[0].source).toBe("bridge");
  });
});
