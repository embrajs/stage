import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { type Browser, chromium, type Page } from "playwright";
import { build, createServer, preview } from "vite";
import type { CheckReport } from "../src/types";

const root = fileURLToPath(new URL("../", import.meta.url));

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
    // 1. ?check=1 mixed DOM + React + failure cases + empty filter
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
    assert.equal(shellReport.matched, 8);
    assert.equal(shellReport.passed, 8);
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
    await page.goto(`${baseUrl}?canvas=1&stage=dom-demo&scene=FirstLayoutResize&env=light`, {
      waitUntil: "domcontentloaded",
    });
    const measuredWidth = page.locator("[data-measured-width]");
    await measuredWidth.waitFor({ state: "visible" });
    await page.waitForFunction(() => document.querySelector("[data-measured-width]")?.textContent === "200");
    assert.equal(await measuredWidth.textContent(), "200");

    // 3. Shell ShadowRoot + Reset + Reload restoring default on first render
    await page.goto(`${baseUrl}?stage=dom-demo&scene=Playground&env=dark&c.count=5`, {
      waitUntil: "domcontentloaded",
    });
    const frame = page.frameLocator("iframe.canvas-frame");
    await frame.locator("[data-readout]").waitFor({ state: "visible" });
    assert.equal(await frame.locator("[data-readout]").textContent(), "Save #5 (md)");
    assert.equal(await page.evaluate(() => Boolean(document.getElementById("app")?.shadowRoot)), true);

    await page.getByRole("button", { name: "Reset" }).click();
    await page.waitForFunction(() => !new URL(window.location.href).searchParams.has("c.count"));
    assert.equal(await frame.locator("[data-readout]").textContent(), "Save #0 (md)");

    await page.reload({ waitUntil: "domcontentloaded" });
    await frame.locator("[data-readout]").waitFor({ state: "visible" });
    assert.equal(await frame.locator("[data-readout]").textContent(), "Save #0 (md)");

    // 4. Viewport @media consistency (375px Shell iframe vs resized standalone Canvas)
    await page.goto(`${baseUrl}?stage=dom-demo&scene=Playground&env=light`, { waitUntil: "domcontentloaded" });
    await frame.locator("[data-responsive-box]").waitFor({ state: "visible" });
    const fullColor = await frame.locator("[data-responsive-box]").evaluate((el) => getComputedStyle(el).color);
    assert.equal(fullColor, "rgb(21, 19, 18)");

    await page.getByRole("button", { name: "375" }).click();
    await page.waitForFunction(() => new URL(window.location.href).searchParams.get("w") === "375");
    const narrowIframeColor = await frame.locator("[data-responsive-box]").evaluate((el) => getComputedStyle(el).color);
    assert.equal(narrowIframeColor, "rgb(251, 74, 27)");

    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto(`${baseUrl}?canvas=1&stage=dom-demo&scene=Playground&env=light`, {
      waitUntil: "domcontentloaded",
    });
    await page.locator("[data-responsive-box]").waitFor({ state: "visible" });
    const canvasStatus = await page.evaluate(() => window.__EMBRA_STAGE__?.status());
    assert.deepEqual(canvasStatus?.viewport, { width: 375, height: 667 });
    const narrowCanvasColor = await page.locator("[data-responsive-box]").evaluate((el) => getComputedStyle(el).color);
    assert.equal(narrowCanvasColor, "rgb(251, 74, 27)");

    // 5. Dev env=unstyled vs env=dark isolation
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(`${baseUrl}?canvas=1&stage=dom-demo&scene=Playground&env=unstyled`, {
      waitUntil: "domcontentloaded",
    });
    await page.locator("[data-readout]").waitFor({ state: "visible" });
    const unstyledDev = await page.evaluate(() => ({
      theme: document.documentElement.getAttribute("data-theme"),
      bg: getComputedStyle(document.body).backgroundColor,
    }));
    assert.equal(unstyledDev.theme, null);
    assert.notEqual(unstyledDev.bg, "rgb(21, 19, 18)");
    assert.notEqual(unstyledDev.bg, "rgb(253, 249, 245)");

    await page.goto(`${baseUrl}?canvas=1&stage=dom-demo&scene=Playground&env=dark`, {
      waitUntil: "domcontentloaded",
    });
    await page.locator("[data-readout]").waitFor({ state: "visible" });
    const darkDev = await page.evaluate(() => ({
      theme: document.documentElement.getAttribute("data-theme"),
      bg: getComputedStyle(document.body).backgroundColor,
    }));
    assert.equal(darkDev.theme, "dark");
    assert.equal(darkDev.bg, "rgb(21, 19, 18)");
  } finally {
    await context.close();
  }
}

async function runProdSuite(browser: Browser, baseUrl: string): Promise<void> {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await context.newPage();

  try {
    // 1. Prod env=unstyled vs env=dark CSS isolation
    await page.goto(`${baseUrl}?canvas=1&stage=dom-demo&scene=Playground&env=unstyled`, {
      waitUntil: "domcontentloaded",
    });
    await page.locator("[data-readout]").waitFor({ state: "visible" });
    const unstyledProd = await page.evaluate(() => ({
      theme: document.documentElement.getAttribute("data-theme"),
      styles: document.querySelectorAll("style").length,
      links: document.querySelectorAll('link[rel="stylesheet"]').length,
    }));
    assert.equal(unstyledProd.theme, null);
    assert.equal(unstyledProd.styles, 0);
    assert.equal(unstyledProd.links, 0);

    await page.goto(`${baseUrl}?canvas=1&stage=dom-demo&scene=Playground&env=dark`, {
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
    assert.equal(darkProd.bg, "rgb(21, 19, 18)");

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
    root,
    mode: "development",
    logLevel: "silent",
    server: { port: 0, strictPort: false },
  });

  try {
    await devServer.listen();
    const devBase = `${devServer.resolvedUrls?.local[0]}stage.html`;
    await runDevSuite(browser, devBase);
    await devServer.close();

    process.env.NODE_ENV = "production";
    await build({ root, mode: "production", logLevel: "silent" });
    const previewServer = await preview({
      root,
      mode: "production",
      logLevel: "silent",
      preview: { port: 0, strictPort: false },
    });
    try {
      const prodBase = `${previewServer.resolvedUrls?.local[0]}stage.html`;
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
