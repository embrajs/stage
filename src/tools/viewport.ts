import { view } from "@embra/dom";
import { computed } from "@embra/reactivity";
import { defineTool, type StageIcon, type StageTool } from "@embra/stage";

export interface ViewportPreset {
  readonly label: string;
  readonly width: number | null;
  readonly height?: number | null;
}

export type ViewportPresetInput = number | ViewportPreset;

export interface ViewportToolOptions {
  readonly id?: string;
  readonly presets?: readonly ViewportPresetInput[];
  readonly label?: string;
  readonly icon?: StageIcon | null;
  readonly priority?: number;
  readonly showReadout?: boolean;
}

const DEFAULT_PRESETS: readonly ViewportPreset[] = [
  { label: "Full", width: null },
  { label: "375", width: 375 },
  { label: "768", width: 768 },
  { label: "1024", width: 1024 },
];

export function viewportTool(options?: ViewportToolOptions): StageTool<undefined> {
  const id = options?.id ?? "viewport";
  const label = options?.label ?? "Viewport";
  const priority = options?.priority ?? 10;
  const showReadout = options?.showReadout ?? true;
  const presets: readonly ViewportPreset[] = options?.presets
    ? options.presets.map((p) => (typeof p === "number" ? { label: String(p), width: p } : p))
    : DEFAULT_PRESETS;
  const byWidth = new Map<number | null, ViewportPreset>();
  for (const preset of presets) {
    byWidth.set(preset.width, preset);
  }
  const segmentedOptions = presets.map((p) => ({ value: p.width, label: p.label }));

  return defineTool({
    id,
    label,
    priority,
    render: (ctx) =>
      view((s) => {
        const readout$ = computed(() => {
          const vp = ctx.status$.get().viewport;
          return vp.width > 0 ? `${vp.width}×${vp.height}` : "—";
        });
        return s.h(
          "div",
          { className: "toolbar-group" },
          s.h(
            ctx.ui.segmented({
              value$: ctx.viewportWidth$,
              options: segmentedOptions,
              heading: label,
              icon: options?.icon === undefined ? "monitor" : options.icon,
              ariaLabel: label,
              compact: ctx.compact$,
              customLabel: (w) => (w === null ? "Full" : String(w)),
              onChange: (width) => {
                const preset = byWidth.get(width);
                ctx.setViewport(width, preset?.height);
              },
            }),
          ),
          showReadout ? s.h(ctx.ui.readout(readout$)) : null,
        );
      }),
  });
}
