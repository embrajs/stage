import { type MountTarget, mount } from "@embra/dom";
import { flush } from "@embra/reactivity";
import { createDefineStage } from "./define";
import type { ControlValues, Renderer, RendererContext, RendererSession, RenderParams } from "./types";

export const domRenderer: Renderer<MountTarget, "controls"> = {
  mode: "controls",
  capabilities: {
    scopeLeaks: true,
  },
  mount<V extends ControlValues>(
    container: HTMLElement,
    render: (...args: RenderParams<"controls", V>) => MountTarget,
    ctx: RendererContext<V>,
  ): RendererSession {
    const target = render(ctx.controls, { globals$: ctx.globals$, colorScheme$: ctx.colorScheme$ });
    const cleanup = mount(container, target);
    return {
      dispose() {
        cleanup();
      },
      flush() {
        flush();
      },
    };
  },
};

export const defineStage = createDefineStage(domRenderer);
