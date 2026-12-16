import { isControlDef } from "./controls";
import type {
  ControlSchema,
  InferControlValues,
  NormalizedScene,
  Renderer,
  RendererMode,
  RenderParams,
  SceneDefinition,
  SceneFunction,
  StageDefinition,
  StageError,
  StageLayout,
} from "./types";

const STAGE_DEF_SYMBOL = Symbol.for("@embra/stage/definition");

export function createDefineStage<TOutput, TMode extends RendererMode>(renderer: Renderer<TOutput, TMode>) {
  return function defineStage<const TSchemas>(config: {
    readonly title?: string;
    readonly layout?: StageLayout;
    readonly scenes: {
      [K in keyof TSchemas]:
        | SceneFunction<TOutput>
        | {
            readonly controls?: TSchemas[K] & ControlSchema;
            readonly layout?: StageLayout;
            render(
              ...args: RenderParams<
                TMode,
                TSchemas[K] extends ControlSchema ? InferControlValues<NoInfer<TSchemas[K]>> : Record<never, never>
              >
            ): TOutput;
          };
    };
  }): StageDefinition<TOutput, TMode> {
    const rawScenes = config.scenes as Record<string, SceneDefinition<TOutput, TMode, ControlSchema>>;
    const scenes: Record<string, NormalizedScene> = {};
    for (const name of Object.keys(rawScenes)) {
      const entry = rawScenes[name];
      if (typeof entry === "function") {
        scenes[name] = {
          name,
          controls: {},
          render: entry,
        };
      } else {
        scenes[name] = {
          name,
          ...(entry.layout ? { layout: entry.layout } : {}),
          controls: entry.controls ?? {},
          render: entry.render,
        };
      }
    }
    const def: StageDefinition<TOutput, TMode> & { [STAGE_DEF_SYMBOL]?: true } = {
      ...(config.title !== undefined ? { title: config.title } : {}),
      ...(config.layout !== undefined ? { layout: config.layout } : {}),
      renderer,
      scenes,
    };
    Object.defineProperty(def, STAGE_DEF_SYMBOL, {
      value: true,
      enumerable: false,
    });
    return def;
  };
}

export function isStageDefinition(value: unknown): value is StageDefinition {
  return typeof value === "object" && value !== null && STAGE_DEF_SYMBOL in value;
}

export function validateStageModule(
  mod: unknown,
  file: string,
): { ok: true; stage: StageDefinition } | { ok: false; errors: StageError[] } {
  const exported = typeof mod === "object" && mod !== null ? (mod as { default?: unknown }).default : undefined;
  if (!isStageDefinition(exported)) {
    return {
      ok: false,
      errors: [
        {
          source: "load",
          message: `Stage module "${file}" must export a default stage created with defineStage().`,
        },
      ],
    };
  }
  const errors: StageError[] = [];
  if (exported.layout !== undefined && !isValidLayout(exported.layout)) {
    errors.push({
      source: "load",
      message: `Stage "${file}" has invalid layout "${String(exported.layout)}".`,
    });
  }
  const sceneNames = Object.keys(exported.scenes);
  if (sceneNames.length === 0) {
    errors.push({
      source: "load",
      message: `Stage "${file}" must define at least one scene.`,
    });
  }
  for (const name of sceneNames) {
    if (name.includes("/")) {
      errors.push({
        source: "load",
        message: `Scene name "${name}" in "${file}" must not contain "/".`,
      });
    }
    const scene = exported.scenes[name];
    if (scene.layout !== undefined && !isValidLayout(scene.layout)) {
      errors.push({
        source: "load",
        message: `Scene "${name}" in "${file}" has invalid layout "${String(scene.layout)}".`,
      });
    }
    for (const key of Object.keys(scene.controls)) {
      if (!isControlDef(scene.controls[key])) {
        errors.push({
          source: "load",
          message: `Control "${key}" in scene "${name}" of "${file}" is invalid.`,
        });
      }
    }
  }
  if (errors.length > 0) {
    return { ok: false, errors };
  }
  return { ok: true, stage: exported };
}

function isValidLayout(layout: unknown): layout is StageLayout {
  return layout === "padded" || layout === "centered" || layout === "fullscreen";
}
