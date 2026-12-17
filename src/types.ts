import type { ScopeSnapshot } from "@embra/disposable/debug";
import type { Writable } from "@embra/reactivity";

export type StageLayout = "padded" | "centered" | "fullscreen";

export type SelectOption = string | number | boolean;

export interface TextControlDef {
  readonly kind: "text";
  readonly initial: string;
}

export interface BoolControlDef {
  readonly kind: "bool";
  readonly initial: boolean;
}

export interface NumberControlDef {
  readonly kind: "number";
  readonly initial: number;
  readonly min?: number;
  readonly max?: number;
  readonly step?: number;
}

export interface SelectControlDef<TOptions extends readonly SelectOption[] = readonly SelectOption[]> {
  readonly kind: "select";
  readonly options: TOptions;
  readonly initial: TOptions[number];
}

export type ControlDef = TextControlDef | BoolControlDef | NumberControlDef | SelectControlDef<readonly SelectOption[]>;

export type ControlSchema = Record<string, ControlDef>;

export type ControlValueOf<TDef extends ControlDef> = TDef extends TextControlDef
  ? string
  : TDef extends BoolControlDef
    ? boolean
    : TDef extends NumberControlDef
      ? number
      : TDef extends SelectControlDef<infer TOptions>
        ? TOptions[number]
        : never;

export type ControlValues = Record<string, any>;

export type InferControlValues<TSchema extends ControlSchema> = {
  [K in keyof TSchema]: ControlValueOf<TSchema[K]>;
};

export type Controls<V extends ControlValues> = {
  readonly [K in keyof V]: Writable<V[K]>;
};

export type RendererMode = "controls" | "args";

export type RenderParams<TMode extends RendererMode, V extends ControlValues> = TMode extends "args"
  ? [args: V, controls: Controls<V>]
  : [controls: Controls<V>];

export interface RendererContext<V extends ControlValues> {
  readonly controls: Controls<V>;
}

export interface RendererSession {
  dispose(): void | Promise<void>;
  flush?(): void | Promise<void>;
}

export interface RendererCapabilities {
  readonly scopeLeaks?: boolean;
}

export interface Renderer<TOutput = unknown, TMode extends RendererMode = "controls"> {
  readonly mode: TMode;
  readonly capabilities?: RendererCapabilities;
  mount<V extends ControlValues>(
    container: HTMLElement,
    render: (...args: RenderParams<TMode, V>) => TOutput,
    ctx: RendererContext<V>,
  ): RendererSession;
}

export type SceneFunction<TOutput> = () => TOutput;

export interface SceneObject<
  TOutput = unknown,
  TMode extends RendererMode = RendererMode,
  TSchema extends ControlSchema = ControlSchema,
> {
  readonly controls?: TSchema;
  readonly layout?: StageLayout;
  render(...args: RenderParams<TMode, InferControlValues<TSchema>>): TOutput;
}

export type SceneDefinition<
  TOutput = unknown,
  TMode extends RendererMode = RendererMode,
  TSchema extends ControlSchema = ControlSchema,
> = SceneFunction<TOutput> | SceneObject<TOutput, TMode, TSchema>;

export interface NormalizedScene {
  readonly name: string;
  readonly layout?: StageLayout;
  readonly controls: ControlSchema;
  readonly render: (...args: any[]) => unknown;
}

export interface StageDefinition<TOutput = unknown, TMode extends RendererMode = RendererMode> {
  readonly title?: string;
  readonly layout?: StageLayout;
  readonly renderer: Renderer<TOutput, TMode>;
  readonly scenes: Record<string, NormalizedScene>;
}

export interface StageEnv {
  readonly id: string;
  readonly label: string;
  readonly load?: () => Promise<unknown>;
  readonly attrs?: Readonly<Record<string, string>>;
}

export type StageLoader = () => Promise<{ readonly default?: unknown }>;

export interface StageManifestEntry {
  readonly title?: string;
  readonly scenes?: readonly string[];
}

export interface CreateStageOptions {
  readonly target: HTMLElement | null;
  readonly root?: string;
  readonly stages: Readonly<Record<string, StageLoader>>;
  readonly manifest?: Readonly<Record<string, StageManifestEntry>>;
  readonly envs?: readonly StageEnv[];
  readonly timeoutMs?: number;
}

export type LeakTrackingStatus = "active" | "inactive" | "not-applicable";

export interface StageError {
  readonly source: "error" | "unhandledrejection" | "console.error" | "bridge" | "load" | "timeout";
  readonly message: string;
  readonly stack?: string;
}

export interface ViewportSize {
  readonly width: number;
  readonly height: number;
}

export interface StageStatus {
  readonly stage: string | null;
  readonly scene: string | null;
  readonly env: string | null;
  readonly viewport: ViewportSize;
  readonly mounted: boolean;
  readonly controls: Record<string, unknown>;
  readonly errors: readonly StageError[];
  readonly leakTracking: LeakTrackingStatus | null;
  readonly leakCount: number | null;
  readonly leaks: readonly ScopeSnapshot[] | null;
}

export type FileErrorStatus = "load-error" | "timeout" | "invalid-definition";

export interface FileError {
  readonly file: string;
  readonly files?: readonly string[];
  readonly status: FileErrorStatus;
  readonly errors: readonly StageError[];
}

export type SceneCheckStatus = "pass" | "fail" | "incomplete" | "timeout" | "load-error";

export interface SceneCheckResult {
  readonly id: string;
  readonly status: SceneCheckStatus;
  readonly durationMs: number;
  readonly url: string;
  readonly viewport: ViewportSize;
  readonly errors: readonly StageError[];
  readonly leakTracking: LeakTrackingStatus | null;
  readonly leakCount: number | null;
  readonly leaks: readonly ScopeSnapshot[] | null;
}

export interface CheckReport {
  readonly ok: boolean;
  readonly matched: number;
  readonly executed: number;
  readonly passed: number;
  readonly failed: number;
  readonly incomplete: number;
  readonly fileErrors: readonly FileError[];
  readonly scenes: readonly SceneCheckResult[];
}

export interface CheckOptions {
  readonly stage?: string;
  readonly filter?: string;
  readonly env?: string;
  readonly width?: number;
  readonly height?: number;
  readonly timeoutMs?: number;
}

export interface StageSceneMeta {
  readonly name: string;
  readonly layout?: StageLayout;
  readonly controls: ControlSchema;
  readonly url: string;
}

export interface StageListEntry {
  readonly id: string;
  readonly file: string;
  readonly title: string;
  readonly layout: StageLayout;
  readonly scenes: readonly StageSceneMeta[];
}

export interface StageListResult {
  readonly stages: readonly StageListEntry[];
  readonly fileErrors: readonly FileError[];
}

export interface StageGlobalApi {
  list(): Promise<StageListResult>;
  status(): Promise<StageStatus>;
  set(patch: Record<string, unknown> | null): Promise<StageStatus>;
  mount(): Promise<StageStatus>;
  unmount(): Promise<StageStatus>;
  check(options?: CheckOptions): Promise<CheckReport>;
}

declare global {
  interface Window {
    __EMBRA_STAGE__?: StageGlobalApi;
  }
}
