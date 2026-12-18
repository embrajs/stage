import { el, mount, type View, view } from "@embra/dom";
import { computed, type Readable } from "@embra/reactivity";
import type { SceneRenderContext } from "@embra/stage";
import { SHELL_STYLES } from "../../src/shell/styles";
import type { ShellTheme } from "../../src/shell/types";

export interface ShellPreviewOptions {
  readonly theme: ShellTheme | Readable<ShellTheme>;
  readonly width?: string;
  readonly height?: string;
  readonly borderRadius?: string;
}

export function resolvePreviewTheme(ctx: SceneRenderContext): Readable<ShellTheme> {
  return computed<ShellTheme>(() => {
    const theme = ctx.globals$.get().theme;
    if (theme === "dark") return "dark";
    if (theme === "auto") return ctx.colorScheme$.get();
    return "light";
  });
}

export function ShellPreview(options: ShellPreviewOptions, renderContent: () => View<HTMLElement>): View<HTMLElement> {
  return view((s) => {
    const host = s.h("div", {
      attrs: { "data-shell-theme": options.theme },
      style: {
        display: "block",
        width: options.width ?? "100%",
        ...(options.height ? { height: options.height } : {}),
        border: "1px solid rgba(128, 128, 128, 0.24)",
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
