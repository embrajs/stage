import { mount } from "@embra/dom";
import { createShellStore } from "./shell/shell.store";
import { Shell } from "./shell/shell.view";
import { SHELL_STYLES } from "./shell/styles";
import type { CreateStageOptions, StageGlobalApi } from "./types";
import type { NormalizedStageCatalog, ParsedStageUrl } from "./url";

export function runShellMode(
  options: CreateStageOptions,
  catalog: NormalizedStageCatalog,
  parsed: ParsedStageUrl,
  currentWindow: Window,
): StageGlobalApi & { dispose(): void } {
  const target = options.target;
  const doc = currentWindow.document;

  if (catalog.duplicates.length > 0) {
    const msg = catalog.duplicates
      .map((d) => `Duplicate stage ID "${d.id}" from:\n  - ${d.files.join("\n  - ")}`)
      .join("\n\n");
    if (target) {
      const shadow = target.shadowRoot ?? target.attachShadow({ mode: "open" });
      shadow.innerHTML = "";
      const style = doc.createElement("style");
      style.textContent = SHELL_STYLES;
      const errBox = doc.createElement("div");
      errBox.className = "fatal-error";
      errBox.textContent = msg;
      shadow.append(style, errBox);
    }
    throw new Error(msg);
  }

  const store = createShellStore(options, catalog, parsed, currentWindow);
  currentWindow.__EMBRA_STAGE__ = store.api;

  if (target) {
    const body = doc.body;
    const prevMargin = body.style.margin;
    const prevOverflow = body.style.overflow;
    body.style.margin = "0";
    body.style.overflow = "hidden";
    store.scope.use(() => {
      body.style.margin = prevMargin;
      body.style.overflow = prevOverflow;
    });

    const shadow = target.shadowRoot ?? target.attachShadow({ mode: "open" });
    shadow.innerHTML = "";
    const styleEl = doc.createElement("style");
    styleEl.textContent = SHELL_STYLES;
    const mountHost = doc.createElement("div");
    shadow.append(styleEl, mountHost);

    store.scope.use(mount(mountHost, Shell({ entries: catalog.entries, store })));
    store.startBackgroundDiscovery();
  }

  return store.api;
}
