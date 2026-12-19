import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { type Browser, chromium, type Page } from "playwright";
import { build, createServer, preview } from "vite";
import type { CheckReport } from "../src/types";

const stageRoot = fileURLToPath(new URL("../stages", import.meta.url));

async function launchBrowser(): Promise<Browser> {
  try {
    return await chromium.launch();
  } catch {
    return await chromium.launch({ channel: "chrome" });
  }
}

async function fetchCheckReport(page: Page, url: string): Promise<CheckReport> {
  await page.goto(url, { waitUntil: "domcontentloaded" });
  const reportEl = page.locator('#stage-report[data-stage-check="done"]');
  await reportEl.waitFor({ state: "attached", timeout: 15_000 });
  const text = await reportEl.textContent();
  assert(text, `Missing report JSON at ${url}`);
  return JSON.parse(text) as CheckReport;
}

async function runDevSuite(browser: Browser, baseUrl: string): Promise<void> {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await context.newPage();

  try {
    // 1. ?check=1 mixed DOM + React + self-hosted Shell + failure cases + empty filter
    const domReport = await fetchCheckReport(page, `${baseUrl}?check=1&stage=dom-demo`);
    assert.equal(domReport.ok, true);
    assert.equal(domReport.matched, 3);
    assert.equal(domReport.passed, 3);
    assert.equal(domReport.scenes[0].leakTracking, "active");
    assert.equal(domReport.scenes[0].leakCount, 0);

    const reactReport = await fetchCheckReport(page, `${baseUrl}?check=1&stage=react-demo`);
    assert.equal(reactReport.ok, true);
    assert.equal(reactReport.matched, 2);
    assert.equal(reactReport.passed, 2);
    assert.equal(reactReport.scenes[0].leakTracking, "not-applicable");

    const shellReport = await fetchCheckReport(page, `${baseUrl}?check=1&stage=shell/`);
    assert.equal(shellReport.ok, true);
    assert.equal(shellReport.matched, 13);
    assert.equal(shellReport.passed, 13);
    assert.equal(shellReport.scenes[0].leakTracking, "active");
    assert.equal(shellReport.scenes[0].leakCount, 0);

    const leaksReport = await fetchCheckReport(page, `${baseUrl}?check=1&stage=diagnostics/leaks`);
    assert.equal(leaksReport.ok, false);
    assert.equal(leaksReport.failed, 2);
    const leakScene = leaksReport.scenes.find((s) => s.id === "diagnostics/leaks/IntentionalLeak");
    assert.equal(leakScene?.status, "fail");
    assert.equal(leakScene?.leakCount, 1);
    assert.equal(leakScene?.leaks?.[0].name, "LeakedDemoScope");
    const rejectScene = leaksReport.scenes.find((s) => s.id === "diagnostics/leaks/UnmountAsyncReject");
    assert.equal(rejectScene?.status, "fail");
    assert(
      rejectScene?.errors.some((e) => e.source === "unhandledrejection" && e.message.includes("unmount async boom")),
    );

    const brokenReport = await fetchCheckReport(page, `${baseUrl}?check=1&includeBroken=1&stage=diagnostics/broken`);
    assert.equal(brokenReport.ok, false);
    assert.equal(brokenReport.matched, 0);
    assert.equal(brokenReport.fileErrors.length, 1);
    assert.equal(brokenReport.fileErrors[0].status, "load-error");

    const emptyReport = await fetchCheckReport(page, `${baseUrl}?check=1&filter=DoesNotExist`);
    assert.equal(emptyReport.ok, false);
    assert.equal(emptyReport.matched, 0);

    // 2. First layout ResizeObserver
    await page.goto(`${baseUrl}?canvas=1&stage=dom-demo&scene=FirstLayoutResize`, {
      waitUntil: "domcontentloaded",
    });
    const measuredWidth = page.locator("[data-measured-width]");
    await measuredWidth.waitFor({ state: "visible" });
    await page.waitForFunction(() => document.querySelector("[data-measured-width]")?.textContent === "200");
    assert.equal(await measuredWidth.textContent(), "200");

    // 3. Shell ShadowRoot + live theme/bg/dir/locale tools + decoupled Shell theme + Reset & Reload
    await page.goto(`${baseUrl}?stage=dom-demo&scene=Playground&g.theme=dark&c.count=5`, {
      waitUntil: "domcontentloaded",
    });
    const frame = page.frameLocator("iframe.canvas-frame");
    await frame.locator("[data-readout]").waitFor({ state: "visible" });
    assert.equal(await frame.locator("[data-readout]").textContent(), "Save #5 (md)");
    assert.equal(await page.evaluate(() => Boolean(document.getElementById("app")?.shadowRoot)), true);
    const iconMask = await page.evaluate(() => {
      const icon = document.getElementById("app")?.shadowRoot?.querySelector(".i-lucide-search");
      return icon ? getComputedStyle(icon).maskImage || getComputedStyle(icon).webkitMaskImage : "";
    });
    assert(iconMask.includes("data:image/svg+xml"), `Expected UnoCSS icon mask, got: ${iconMask}`);

    // Verify 2-tier responsive toolbar (compact density + Priority-Plus overflow popover + zero horizontal scroll)
    const measureToolbar = () =>
      page.evaluate(() => {
        const root = document.getElementById("app")?.shadowRoot;
        const header = root?.querySelector("header.toolbar") as HTMLElement | null;
        const start = root?.querySelector(".toolbar-slot-start")?.getBoundingClientRect();
        const center = root?.querySelector(".toolbar-slot-center")?.getBoundingClientRect();
        const end = root?.querySelector(".toolbar-slot-end")?.getBoundingClientRect();
        const overflowBtn = root?.querySelector('button[aria-label="More tools"]') as HTMLButtonElement | null;
        const compactViewport = Boolean(root?.querySelector('select[aria-label="Viewport"]'));
        const segmentedViewport = Boolean(root?.querySelector(".toolbar-slot-center .segmented"));
        return {
          clientWidth: header?.clientWidth ?? 0,
          scrollWidth: header?.scrollWidth ?? 0,
          startRight: start?.right ?? 0,
          centerLeft: center?.left ?? 0,
          centerRight: center?.right ?? 0,
          endLeft: end?.left ?? 0,
          overflowVisible: Boolean(overflowBtn && !overflowBtn.hidden),
          compactViewport,
          segmentedViewport,
        };
      });

    // Stage 0 at 1280px: segmented viewport, no overflow, no horizontal scroll
    await page.waitForFunction(() =>
      Boolean(document.getElementById("app")?.shadowRoot?.querySelector(".toolbar-slot-center .segmented")),
    );
    const wide = await measureToolbar();
    assert(wide.segmentedViewport, `Expected segmented viewport at 1280px: ${JSON.stringify(wide)}`);
    assert(!wide.overflowVisible, `Expected no overflow button at 1280px: ${JSON.stringify(wide)}`);
    assert(
      wide.scrollWidth <= wide.clientWidth + 1,
      `Unexpected horizontal overflow at 1280px: ${JSON.stringify(wide)}`,
    );

    // Stage 1 at 780px: compact select viewport, zero overlap, no horizontal scroll
    await page.setViewportSize({ width: 780, height: 800 });
    await page.waitForFunction(() =>
      Boolean(document.getElementById("app")?.shadowRoot?.querySelector('select[aria-label="Viewport"]')),
    );
    const compact = await measureToolbar();
    assert(compact.compactViewport, `Expected compact select viewport at 780px: ${JSON.stringify(compact)}`);
    assert(
      compact.startRight <= compact.centerLeft + 1 && compact.centerRight <= compact.endLeft + 1,
      `Toolbar slots overlapped at 780px: ${JSON.stringify(compact)}`,
    );
    assert(
      compact.scrollWidth <= compact.clientWidth + 1,
      `Unexpected horizontal overflow at 780px: ${JSON.stringify(compact)}`,
    );

    // Stage 2 at 600px: user tools overflow into native popover="auto" menu, live controls keep working inside popover
    await page.setViewportSize({ width: 600, height: 800 });
    await page.waitForFunction(() => {
      const btn = document
        .getElementById("app")
        ?.shadowRoot?.querySelector('button[aria-label="More tools"]') as HTMLButtonElement | null;
      return Boolean(btn && !btn.hidden);
    });
    const narrow = await measureToolbar();
    assert(narrow.overflowVisible, `Expected overflow button at 600px: ${JSON.stringify(narrow)}`);
    assert(
      narrow.scrollWidth <= narrow.clientWidth + 1,
      `Unexpected horizontal overflow at 600px: ${JSON.stringify(narrow)}`,
    );

    await page.getByRole("button", { name: "More tools" }).click();
    const popoverOpen = await page.evaluate(() =>
      Boolean(document.getElementById("app")?.shadowRoot?.querySelector(".toolbar-overflow-menu:popover-open")),
    );
    assert.equal(popoverOpen, true);

    // Switching overflowed dirTool inside popover live-updates iframe dir
    await page.locator('select[aria-label="Direction"]').selectOption("rtl");
    await page.waitForFunction(() => new URL(window.location.href).searchParams.get("g.dir") === "rtl");
    assert.equal(await frame.locator("html").evaluate((el) => el.getAttribute("dir")), "rtl");
    // Reset dir back to ltr before remaining checks
    await page.locator('select[aria-label="Direction"]').selectOption("ltr");
    await page.waitForFunction(() => !new URL(window.location.href).searchParams.has("g.dir"));

    // Restore to 1280px -> all tools return inline, popover closes, segmented viewport restored
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.waitForFunction(() =>
      Boolean(document.getElementById("app")?.shadowRoot?.querySelector(".toolbar-slot-center .segmented")),
    );
    const restored = await measureToolbar();
    assert(
      restored.segmentedViewport && !restored.overflowVisible,
      `Failed to restore toolbar at 1280px: ${JSON.stringify(restored)}`,
    );
    assert.equal(await frame.locator("html").evaluate((el) => el.getAttribute("data-theme")), "dark");

    // Switch Theme live (dark -> auto shares theme.css, no iframe reload, does NOT change Shell theme)
    const initialFrameSrc = await page.locator("iframe.canvas-frame").getAttribute("src");
    await page.locator('select[aria-label="Theme"]').selectOption("auto");
    await page.waitForFunction(() => !new URL(window.location.href).searchParams.has("g.theme"));
    assert.equal(await page.locator("iframe.canvas-frame").getAttribute("src"), initialFrameSrc);
    assert.equal(await frame.locator("html").evaluate((el) => el.getAttribute("data-theme")), "light");

    // Auto theme follows OS prefers-color-scheme live without reloading iframe
    await page.emulateMedia({ colorScheme: "dark" });
    await page.waitForFunction(() => {
      const iframe = document.getElementById("app")?.shadowRoot?.querySelector("iframe") as HTMLIFrameElement | null;
      return iframe?.contentDocument?.documentElement.getAttribute("data-theme") === "dark";
    });
    await page.emulateMedia({ colorScheme: "light" });
    await page.waitForFunction(() => {
      const iframe = document.getElementById("app")?.shadowRoot?.querySelector("iframe") as HTMLIFrameElement | null;
      return iframe?.contentDocument?.documentElement.getAttribute("data-theme") === "light";
    });

    // Opening a toolbar select or popover can be light-dismissed by clicking the canvas iframe area
    const themeSel = page.locator('select[aria-label="Theme"]');
    await themeSel.click();
    assert.equal(await themeSel.evaluate((el) => el.matches(":open")), true);
    await page.mouse.click(600, 300);
    assert.equal(await themeSel.evaluate((el) => el.matches(":open")), false);

    // Open Settings popover in sidebar footer, verify canvas click light-dismisses it, then switch Shell theme
    await page.getByRole("button", { name: "Settings" }).click();
    const settingsOpen = await page.evaluate(() =>
      Boolean(document.getElementById("app")?.shadowRoot?.querySelector(".sidebar-settings-menu:popover-open")),
    );
    assert.equal(settingsOpen, true);
    await page.mouse.click(600, 300);
    assert.equal(
      await page.evaluate(() =>
        Boolean(document.getElementById("app")?.shadowRoot?.querySelector(".sidebar-settings-menu:popover-open")),
      ),
      false,
    );
    await page.getByRole("button", { name: "Settings" }).click();
    await page.getByRole("button", { name: "Dark theme" }).click();
    assert.equal(
      await page.evaluate(() =>
        document.getElementById("app")?.shadowRoot?.querySelector(".shell")?.getAttribute("data-shell-theme"),
      ),
      "dark",
    );
    // Canvas in Auto theme follows Shell theme live!
    assert.equal(await frame.locator("html").evaluate((el) => el.getAttribute("data-theme")), "dark");
    await page.getByRole("button", { name: "Light theme" }).click();
    assert.equal(await frame.locator("html").evaluate((el) => el.getAttribute("data-theme")), "light");
    await page.getByRole("button", { name: "System theme" }).click();
    await page.keyboard.press("Escape");

    // Toggle Background checkerboard live via backgroundTool
    await page.getByRole("button", { name: "Background" }).click();
    await page.waitForFunction(() => new URL(window.location.href).searchParams.get("g.bg") === "grid");
    const gridImg = await frame.locator("body").evaluate((el) => el.style.backgroundImage);
    assert(gridImg.includes("linear-gradient"), `Expected checkerboard grid background, got: ${gridImg}`);
    await page.getByRole("button", { name: "Background" }).click();
    await page.waitForFunction(() => !new URL(window.location.href).searchParams.has("g.bg"));

    // Switch RTL live via dirTool select
    await page.locator('select[aria-label="Direction"]').selectOption("rtl");
    await page.waitForFunction(() => new URL(window.location.href).searchParams.get("g.dir") === "rtl");
    assert.equal(await frame.locator("html").evaluate((el) => el.getAttribute("dir")), "rtl");

    // Status badge stays hidden when healthy mounted; Diagnostics Unmount reveals "0 leaks" badge, clicking badge re-opens Inspector
    assert.equal(
      await page.evaluate(() => {
        const pill = document.getElementById("app")?.shadowRoot?.querySelector(".status-pill") as HTMLElement | null;
        return Boolean(pill?.hidden);
      }),
      true,
    );
    await page.getByRole("button", { name: "Unmount" }).click();
    await page.waitForFunction(() => {
      const pill = document.getElementById("app")?.shadowRoot?.querySelector(".status-pill") as HTMLElement | null;
      return Boolean(pill && !pill.hidden && pill.textContent?.includes("0 leaks"));
    });
    await page.getByRole("button", { name: "Toggle inspector" }).click();
    assert.equal(
      await page.evaluate(() =>
        document.getElementById("app")?.shadowRoot?.querySelector(".shell")?.getAttribute("data-inspector"),
      ),
      "closed",
    );
    await page.getByRole("button", { name: "Diagnostics: 0 leaks" }).click();
    assert.equal(
      await page.evaluate(() =>
        document.getElementById("app")?.shadowRoot?.querySelector(".shell")?.getAttribute("data-inspector"),
      ),
      "open",
    );
    await page.getByRole("button", { name: "Mount" }).click();
    await page.waitForFunction(() => {
      const pill = document.getElementById("app")?.shadowRoot?.querySelector(".status-pill") as HTMLElement | null;
      return Boolean(pill?.hidden);
    });

    // Reset controls & reload restores default on first render
    await page.getByRole("button", { name: "Reset" }).click();
    await page.waitForFunction(() => !new URL(window.location.href).searchParams.has("c.count"));
    assert.equal(await frame.locator("[data-readout]").textContent(), "Save #0 (md)");

    await page.reload({ waitUntil: "domcontentloaded" });
    await frame.locator("[data-readout]").waitFor({ state: "visible" });
    assert.equal(await frame.locator("[data-readout]").textContent(), "Save #0 (md)");

    // Self-hosted Shell/Sidebar Playground reacts live to top-bar themeTool (including auto) via globals$
    await page.goto(`${baseUrl}?stage=shell%2Fsidebar&scene=Playground&g.theme=dark`, {
      waitUntil: "domcontentloaded",
    });
    await frame.locator(".shell-preview").waitFor({ state: "visible" });
    assert.equal(await frame.locator(".shell-preview").getAttribute("data-shell-theme"), "dark");
    // Scene description renders at top of Inspector; Stage description opens via @embra/ui Tooltip inside ShadowRoot
    await page.waitForFunction(() =>
      Boolean(document.getElementById("app")?.shadowRoot?.querySelector(".scene-desc")?.textContent),
    );
    const sceneDesc = await page.evaluate(
      () => document.getElementById("app")?.shadowRoot?.querySelector(".scene-desc")?.textContent,
    );
    assert(sceneDesc?.includes("Interactive sidebar"), `Unexpected scene description: ${sceneDesc}`);
    await page.getByRole("button", { name: "Sidebar description" }).click();
    await page.waitForFunction(() =>
      Boolean(document.getElementById("app")?.shadowRoot?.querySelector(".stage-info-tooltip")),
    );
    const stageDesc = await page.evaluate(
      () => document.getElementById("app")?.shadowRoot?.querySelector(".stage-info-desc")?.textContent,
    );
    assert(stageDesc?.includes("Navigation rail"), `Unexpected stage description: ${stageDesc}`);
    await page.keyboard.press("Escape");
    await page.waitForFunction(() => !document.getElementById("app")?.shadowRoot?.querySelector(".stage-info-tooltip"));
    // __EMBRA_STAGE__.list() exposes stage & scene descriptions for AI agents
    const listed = await page.evaluate(() => window.__EMBRA_STAGE__?.list());
    const sidebarEntry = listed?.stages.find((st) => st.id === "shell/sidebar");
    assert(sidebarEntry?.description?.includes("Navigation rail"));
    assert(sidebarEntry?.scenes.find((sc) => sc.name === "Playground")?.description?.includes("Interactive sidebar"));
    await page.locator('select[aria-label="Theme"]').selectOption("auto");
    await page.waitForFunction(() => !new URL(window.location.href).searchParams.has("g.theme"));
    assert.equal(await frame.locator(".shell-preview").getAttribute("data-shell-theme"), "light");
    await page.emulateMedia({ colorScheme: "dark" });
    await frame.locator('.shell-preview[data-shell-theme="dark"]').waitFor({ state: "visible" });
    await page.emulateMedia({ colorScheme: "light" });

    // Self-hosted Shell/SceneNotes: short & exact-5-line notes stay clean, >5-line notes clamp and toggle live
    await page.goto(`${baseUrl}?stage=shell%2Fscene-notes&scene=Playground`, { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() =>
      Boolean(document.getElementById("app")?.shadowRoot?.querySelector(".scene-desc-toggle")),
    );
    const inspectorClampedH = await page.evaluate(
      () => document.getElementById("app")?.shadowRoot?.querySelector(".scene-desc")?.clientHeight ?? 0,
    );
    assert.equal(inspectorClampedH, 90);
    await page.getByRole("button", { name: "Show more" }).click();
    const inspectorExpandedH = await page.evaluate(
      () => document.getElementById("app")?.shadowRoot?.querySelector(".scene-desc")?.clientHeight ?? 0,
    );
    assert(inspectorExpandedH > 90, `Expected expanded height > 90, got ${inspectorExpandedH}`);
    await page.getByRole("button", { name: "Show less" }).click();
    assert.equal(
      await page.evaluate(
        () => document.getElementById("app")?.shadowRoot?.querySelector(".scene-desc")?.clientHeight ?? 0,
      ),
      90,
    );
    // Switching to short Overview scene hides Show more toggle cleanly, updates document.title, and never flashes "—" in viewport readout
    assert.equal(await page.title(), "SceneNotes / Playground · @embra/stage");
    await page.evaluate(() => {
      const readout = document.getElementById("app")?.shadowRoot?.querySelector(".viewport-readout");
      const seen: string[] = [];
      (window as unknown as { __readoutSeen?: string[] }).__readoutSeen = seen;
      if (readout) {
        seen.push(readout.textContent ?? "");
        const obs = new MutationObserver(() => seen.push(readout.textContent ?? ""));
        obs.observe(readout, { childList: true, characterData: true, subtree: true });
        (window as unknown as { __readoutObs?: MutationObserver }).__readoutObs = obs;
      }
    });
    await page.getByRole("treeitem", { name: "Overview", exact: true }).click();
    await page.waitForFunction(() => !document.getElementById("app")?.shadowRoot?.querySelector(".scene-desc-toggle"));
    assert.equal(await page.title(), "SceneNotes / Overview · @embra/stage");
    const readoutSeen = await page.evaluate(() => {
      (window as unknown as { __readoutObs?: MutationObserver }).__readoutObs?.disconnect();
      return (window as unknown as { __readoutSeen?: string[] }).__readoutSeen ?? [];
    });
    assert(
      readoutSeen.length > 0 && !readoutSeen.includes("—"),
      `Readout flashed placeholder: ${JSON.stringify(readoutSeen)}`,
    );
    // Sidebar VirtualTree keeps DOM focus on role="tree" and supports ArrowDown + Enter keyboard navigation
    const focusedTreeRole = await page.evaluate(() =>
      document.getElementById("app")?.shadowRoot?.activeElement?.getAttribute("role"),
    );
    assert.equal(focusedTreeRole, "tree");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    await page.waitForFunction(() => new URL(window.location.href).searchParams.get("scene") === "Playground");
    await page.getByRole("treeitem", { name: "Overview", exact: true }).click();
    await page.waitForFunction(() => !document.getElementById("app")?.shadowRoot?.querySelector(".scene-desc-toggle"));
    // Verify Overview 2x2 matrix inside canvas: cards 0 & 1 (short + exact 5 lines) have no toggle, cards 2 & 3 do
    await frame.locator(".scene-desc").nth(3).waitFor({ state: "visible" });
    const overviewToggles = await frame
      .locator(".scene-notes")
      .evaluateAll((els) => els.map((el) => Boolean(el.querySelector(".scene-desc-toggle"))));
    assert.deepEqual(overviewToggles, [false, false, true, true]);

    // Self-hosted Shell/Toolbar viewport-driven scenes: CompactViewport (580px) & OverflowViewport (440px)
    await page.goto(`${baseUrl}?stage=shell%2Ftoolbar&scene=CompactViewport`, { waitUntil: "domcontentloaded" });
    await frame.locator('select[aria-label="Viewport"]').waitFor({ state: "visible" });
    await page.goto(`${baseUrl}?stage=shell%2Ftoolbar&scene=OverflowViewport`, { waitUntil: "domcontentloaded" });
    await frame.locator('button[aria-label="More tools"]:not([hidden])').waitFor({ state: "visible" });

    // 4. Viewport @media consistency (375px Shell iframe vs resized standalone Canvas)
    await page.goto(`${baseUrl}?stage=dom-demo&scene=Playground`, { waitUntil: "domcontentloaded" });
    await frame.locator("[data-responsive-box]").waitFor({ state: "visible" });
    const fullColor = await frame.locator("[data-responsive-box]").evaluate((el) => getComputedStyle(el).color);
    assert.equal(fullColor, "rgb(32, 32, 32)");

    await page.getByRole("button", { name: "375" }).click();
    await page.waitForFunction(() => new URL(window.location.href).searchParams.get("w") === "375");
    const narrowIframeColor = await frame.locator("[data-responsive-box]").evaluate((el) => getComputedStyle(el).color);
    assert.equal(narrowIframeColor, "rgb(251, 74, 27)");

    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto(`${baseUrl}?canvas=1&stage=dom-demo&scene=Playground`, {
      waitUntil: "domcontentloaded",
    });
    await page.locator("[data-responsive-box]").waitFor({ state: "visible" });
    assert.equal(await page.title(), "DomCard / Playground · @embra/stage");
    const canvasStatus = await page.evaluate(() => window.__EMBRA_STAGE__?.status());
    assert.deepEqual(canvasStatus?.viewport, { width: 375, height: 667 });
    const narrowCanvasColor = await page.locator("[data-responsive-box]").evaluate((el) => getComputedStyle(el).color);
    assert.equal(narrowCanvasColor, "rgb(251, 74, 27)");

    // 5. Dev g.theme=unstyled vs g.theme=dark isolation
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(`${baseUrl}?canvas=1&stage=dom-demo&scene=Playground&g.theme=unstyled`, {
      waitUntil: "domcontentloaded",
    });
    await page.locator("[data-readout]").waitFor({ state: "visible" });
    const unstyledDev = await page.evaluate(() => ({
      theme: document.documentElement.getAttribute("data-theme"),
      bg: getComputedStyle(document.body).backgroundColor,
    }));
    assert.equal(unstyledDev.theme, "unstyled");
    assert.notEqual(unstyledDev.bg, "rgb(17, 17, 17)");
    assert.notEqual(unstyledDev.bg, "rgb(255, 255, 255)");

    await page.goto(`${baseUrl}?canvas=1&stage=dom-demo&scene=Playground&g.theme=dark`, {
      waitUntil: "domcontentloaded",
    });
    await page.locator("[data-readout]").waitFor({ state: "visible" });
    const darkDev = await page.evaluate(() => ({
      theme: document.documentElement.getAttribute("data-theme"),
      bg: getComputedStyle(document.body).backgroundColor,
    }));
    assert.equal(darkDev.theme, "dark");
    assert.equal(darkDev.bg, "rgb(17, 17, 17)");
  } finally {
    await context.close();
  }
}

async function runProdSuite(browser: Browser, baseUrl: string): Promise<void> {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await context.newPage();

  try {
    // 0. Prod Shell uses @embra/stage/vite build-time manifest: instant data-only sidebar & zero eager loading of unopened chunks
    const requestedUrls: string[] = [];
    const onRequest = (req: { url(): string }) => requestedUrls.push(req.url());
    page.on("request", onRequest);
    await page.goto(`${baseUrl}?stage=dom-demo&scene=Overview`, { waitUntil: "networkidle" });
    const prodLabels = await page.evaluate(() =>
      Array.from(document.getElementById("app")?.shadowRoot?.querySelectorAll(".tree-stage-btn") ?? []).map(
        (b) => b.textContent,
      ),
    );
    assert.deepEqual(prodLabels, [
      "FailureCases",
      "DomCard",
      "ReactCard",
      "ControlsPanel",
      "DiagnosticsPanel",
      "SceneNotes",
      "Sidebar",
      "Toolbar",
    ]);
    const runnerCount = await page.evaluate(() => document.querySelectorAll('iframe[data-stage-runner="true"]').length);
    assert.equal(runnerCount, 0, "Expected zero background discovery iframes in production build");
    assert(
      !requestedUrls.some((u) => u.includes("react-demo.stage")),
      `Unopened react-demo chunk should not be fetched on initial load: ${requestedUrls.join(", ")}`,
    );
    // Selecting ReactCard loads its chunk lazily on demand
    await page.getByRole("treeitem", { name: "ReactCard", exact: true }).click();
    await page.frameLocator("iframe.canvas-frame").locator('[data-stage-card="true"]').waitFor({ state: "visible" });
    assert(
      requestedUrls.some((u) => u.includes("react-demo.stage")),
      "Expected react-demo chunk to be fetched lazily when selected",
    );
    page.off("request", onRequest);

    // 1. Prod g.theme=unstyled vs g.theme=dark CSS isolation
    await page.goto(`${baseUrl}?canvas=1&stage=dom-demo&scene=Playground&g.theme=unstyled`, {
      waitUntil: "domcontentloaded",
    });
    await page.locator("[data-readout]").waitFor({ state: "visible" });
    const unstyledProd = await page.evaluate(() => ({
      theme: document.documentElement.getAttribute("data-theme"),
      styles: document.querySelectorAll("style").length,
      links: document.querySelectorAll('link[rel="stylesheet"]').length,
    }));
    assert.equal(unstyledProd.theme, "unstyled");
    assert.equal(unstyledProd.styles, 0);
    assert.equal(unstyledProd.links, 0);

    await page.goto(`${baseUrl}?canvas=1&stage=dom-demo&scene=Playground&g.theme=dark`, {
      waitUntil: "domcontentloaded",
    });
    await page.locator("[data-readout]").waitFor({ state: "visible" });
    const darkProd = await page.evaluate(() => ({
      theme: document.documentElement.getAttribute("data-theme"),
      links: document.querySelectorAll('link[rel="stylesheet"]').length,
      bg: getComputedStyle(document.body).backgroundColor,
    }));
    assert.equal(darkProd.theme, "dark");
    assert.equal(darkProd.links, 1);
    assert.equal(darkProd.bg, "rgb(17, 17, 17)");

    // 2. Prod build honestly reports leakTracking: "inactive" for DOM and "not-applicable" for React
    const prodDom = await fetchCheckReport(page, `${baseUrl}?check=1&stage=dom-demo`);
    assert.equal(prodDom.ok, false);
    assert.equal(prodDom.incomplete, 3);
    assert.equal(prodDom.scenes[0].leakTracking, "inactive");
    assert.equal(prodDom.scenes[0].leakCount, null);

    const prodReact = await fetchCheckReport(page, `${baseUrl}?check=1&stage=react-demo`);
    assert.equal(prodReact.ok, true);
    assert.equal(prodReact.passed, 2);
    assert.equal(prodReact.scenes[0].leakTracking, "not-applicable");
  } finally {
    await context.close();
  }
}

async function main(): Promise<void> {
  const browser = await launchBrowser();
  process.env.NODE_ENV = "development";
  const devServer = await createServer({
    root: stageRoot,
    mode: "development",
    logLevel: "silent",
    server: { port: 0, strictPort: false },
  });

  try {
    await devServer.listen();
    const devBase = devServer.resolvedUrls?.local[0];
    assert(devBase, "Missing dev server URL");
    await runDevSuite(browser, devBase);
    await devServer.close();

    process.env.NODE_ENV = "production";
    await build({ root: stageRoot, mode: "production", logLevel: "silent" });
    const previewServer = await preview({
      root: stageRoot,
      mode: "production",
      logLevel: "silent",
      preview: { port: 0, strictPort: false },
    });
    try {
      const prodBase = previewServer.resolvedUrls?.local[0];
      assert(prodBase, "Missing preview server URL");
      await runProdSuite(browser, prodBase);
    } finally {
      await previewServer.close();
    }

    console.log("Browser verification passed (dev + production build).");
  } finally {
    await browser.close();
  }
}

await main();
