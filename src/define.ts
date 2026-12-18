import { isControlDef } from "./controls";
import { isValidViewportConfig } from "./globals";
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
  ViewportConfig,
} from "./types";

const STAGE_DEF_SYMBOL = Symbol.for("@embra/stage/definition");

function normalizeDescription(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

export function createDefineStage<TOutput, TMode extends RendererMode>(renderer: Renderer<TOutput, TMode>) {
  return function defineStage<const TSchemas>(config: {
    readonly title?: string;
    readonly description?: string;
    readonly layout?: StageLayout;
    readonly globals?: Readonly<Record<string, unknown>>;
    readonly viewport?: ViewportConfig;
    readonly scenes: {
      [K in keyof TSchemas]:
        | SceneFunction<TOutput>
        | {
            readonly description?: string;
            readonly controls?: TSchemas[K] & ControlSchema;
            readonly layout?: StageLayout;
            readonly globals?: Readonly<Record<string, unknown>>;
            readonly viewport?: ViewportConfig;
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
          render: (...args: unknown[]) => entry(args[args.length - 1] as never),
        };
      } else {
        const sceneDescription = normalizeDescription(entry.description);
        scenes[name] = {
          name,
          ...(sceneDescription ? { description: sceneDescription } : {}),
          ...(entry.layout ? { layout: entry.layout } : {}),
          ...(entry.globals ? { globals: entry.globals } : {}),
          ...(entry.viewport !== undefined ? { viewport: entry.viewport } : {}),
          controls: entry.controls ?? {},
          render: entry.render,
        };
      }
    }
    const stageDescription = normalizeDescription(config.description);
    const def: StageDefinition<TOutput, TMode> & { [STAGE_DEF_SYMBOL]?: true } = {
      ...(config.title !== undefined ? { title: config.title } : {}),
      ...(stageDescription ? { description: stageDescription } : {}),
      ...(config.layout !== undefined ? { layout: config.layout } : {}),
      ...(config.globals !== undefined ? { globals: config.globals } : {}),
      ...(config.viewport !== undefined ? { viewport: config.viewport } : {}),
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
  if (exported.viewport !== undefined && !isValidViewportConfig(exported.viewport)) {
    errors.push({
      source: "load",
      message: `Stage "${file}" has invalid viewport configuration.`,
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
    if (scene.viewport !== undefined && !isValidViewportConfig(scene.viewport)) {
      errors.push({
        source: "load",
        message: `Scene "${name}" in "${file}" has invalid viewport configuration.`,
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
