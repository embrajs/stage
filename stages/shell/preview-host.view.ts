import { el, listen, mount, type View, type ViewScope, view } from "@embra/dom";
import { computed, type Readable, writable } from "@embra/reactivity";
import type { StageGlobals } from "@embra/stage";
import { SHELL_STYLES } from "../../src/shell/styles";
import type { ShellTheme } from "../../src/shell/types";

export interface ShellPreviewOptions {
  readonly theme: ShellTheme | Readable<ShellTheme>;
  readonly width?: string;
  readonly height?: string;
  readonly borderRadius?: string;
}

export function resolvePreviewTheme(globals$: Readable<StageGlobals>, owner: ViewScope): Readable<ShellTheme> {
  const prefersDark$ = owner.use(writable(false));
  const mql = typeof window !== "undefined" ? window.matchMedia?.("(prefers-color-scheme: dark)") : undefined;
  if (mql) {
    prefersDark$.set(mql.matches);
    owner.use(
      listen(mql, "change", (e) => {
        prefersDark$.set(e.matches);
      }),
    );
  }
  return computed<ShellTheme>(() => {
    const theme = globals$.get().theme;
    if (theme === "dark") return "dark";
    if (theme === "auto") return prefersDark$.get() ? "dark" : "light";
    return "light";
  });
}

export function ShellPreview(options: ShellPreviewOptions, renderContent: () => View<HTMLElement>): View<HTMLElement> {
  return view((s) => {
    const host = el("div", {
      style: {
        display: "block",
        width: options.width ?? "100%",
        ...(options.height ? { height: options.height } : {}),
        border: "1px solid rgba(128, 120, 112, 0.25)",
        borderRadius: options.borderRadius ?? "6px",
        overflow: "hidden",
      },
    });
    const shadow = host.attachShadow({ mode: "open" });
    const styleEl = el("style");
    styleEl.textContent = SHELL_STYLES;
    const wrapper = s.h("div", {
      className: "shell-preview",
      attrs: { "data-shell-theme": options.theme },
    });
    shadow.append(styleEl, wrapper);
    s.use(mount(wrapper, renderContent()));
    return host;
  });
}
