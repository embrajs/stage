import type { Disposer } from "@embra/disposable";
import type { ScopeSnapshot } from "@embra/disposable/debug";
import type { View } from "@embra/dom";
import type { Readable, Writable } from "@embra/reactivity";

export type StageLayout = "padded" | "centered" | "fullscreen";

export type ViewportConfig =
  | number
  | {
      readonly width?: number | null;
      readonly height?: number | null;
    };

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

export type StageGlobals = Readonly<Record<string, unknown>>;

export type StageColorScheme = "light" | "dark";

export interface SceneRenderContext {
  readonly globals$: Readable<StageGlobals>;
  readonly colorScheme$: Readable<StageColorScheme>;
}

export type RendererMode = "controls" | "args";

export type RenderParams<TMode extends RendererMode, V extends ControlValues> = TMode extends "args"
  ? [args: V, controls: Controls<V>, ctx: SceneRenderContext]
  : [controls: Controls<V>, ctx: SceneRenderContext];

export interface RendererContext<V extends ControlValues> {
  readonly controls: Controls<V>;
  readonly globals$: Readable<StageGlobals>;
  readonly colorScheme$: Readable<StageColorScheme>;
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

export type SceneFunction<TOutput> = (ctx: SceneRenderContext) => TOutput;

export interface SceneObject<
  TOutput = unknown,
  TMode extends RendererMode = RendererMode,
  TSchema extends ControlSchema = ControlSchema,
> {
  readonly description?: string;
  readonly controls?: TSchema;
  readonly layout?: StageLayout;
  readonly globals?: Readonly<Record<string, unknown>>;
  readonly viewport?: ViewportConfig;
  render(...args: RenderParams<TMode, InferControlValues<TSchema>>): TOutput;
}

export type SceneDefinition<
  TOutput = unknown,
  TMode extends RendererMode = RendererMode,
  TSchema extends ControlSchema = ControlSchema,
> = SceneFunction<TOutput> | SceneObject<TOutput, TMode, TSchema>;

export interface NormalizedScene {
  readonly name: string;
  readonly description?: string;
  readonly layout?: StageLayout;
  readonly globals?: Readonly<Record<string, unknown>>;
  readonly viewport?: ViewportConfig;
  readonly controls: ControlSchema;
  readonly render: (...args: any[]) => unknown;
}

export interface StageDefinition<TOutput = unknown, TMode extends RendererMode = RendererMode> {
  readonly title?: string;
  readonly description?: string;
  readonly layout?: StageLayout;
  readonly globals?: Readonly<Record<string, unknown>>;
  readonly viewport?: ViewportConfig;
  readonly renderer: Renderer<TOutput, TMode>;
  readonly scenes: Record<string, NormalizedScene>;
}

export interface StageCanvasContext {
  readonly window: Window;
  readonly document: Document;
  readonly stage: string | null;
  readonly scene: string | null;
  readonly colorScheme$: Readable<StageColorScheme>;
}

export type SetupResult = void | Disposer | Promise<void> | Promise<Disposer | undefined>;

export type StageSetup = (ctx: StageCanvasContext) => SetupResult;

export type BuiltinStageIcon =
  | "eclipse"
  | "sun"
  | "moon"
  | "ban"
  | "palette"
  | "grid"
  | "swatch"
  | "globe"
  | "monitor"
  | "arrow-left-right";

export type StageIcon = BuiltinStageIcon | (string & {}) | Node | (() => Node);

export type ToolRenderResult = View<Node> | Node | null | undefined | false;

export interface ToolSelectOption<T extends string = string> {
  readonly value: T;
  readonly label: string;
  readonly icon?: StageIcon | null;
}

export interface ToolSegmentedOption<T> {
  readonly value: T;
  readonly label: string;
  readonly title?: string;
}

export interface ToolButtonProps {
  readonly label?: string | Readable<string>;
  readonly icon?: StageIcon | Readable<StageIcon | null> | View<Node> | null;
  readonly title?: string | Readable<string>;
  readonly ariaLabel?: string | Readable<string>;
  readonly active?: boolean | Readable<boolean>;
  readonly compact?: boolean | Readable<boolean>;
  readonly onClick: () => void;
}

export interface ToolToggleProps {
  readonly pressed$: Readable<boolean>;
  readonly label?: string | Readable<string>;
  readonly icon?: StageIcon | Readable<StageIcon | null> | View<Node> | null;
  readonly title?: string | Readable<string>;
  readonly ariaLabel?: string | Readable<string>;
  readonly compact?: boolean | Readable<boolean>;
  readonly onToggle: () => void;
}

export interface ToolSelectProps<T extends string = string> {
  readonly value$: Readable<T>;
  readonly options: readonly ToolSelectOption<T>[];
  readonly icon?: StageIcon | View<Node> | null;
  readonly heading?: string;
  readonly ariaLabel: string;
  readonly title?: string;
  readonly onChange: (value: T) => void;
}

export interface ToolSegmentedProps<T> {
  readonly value$: Readable<T>;
  readonly options: readonly ToolSegmentedOption<T>[];
  readonly icon?: StageIcon | View<Node> | null;
  readonly heading?: string;
  readonly ariaLabel: string;
  readonly compact?: boolean | Readable<boolean>;
  readonly customLabel?: (value: T) => string;
  readonly onChange: (value: T) => void;
}

export interface ToolUi {
  button(props: ToolButtonProps): View<HTMLButtonElement>;
  toggle(props: ToolToggleProps): View<HTMLButtonElement>;
  select<T extends string = string>(props: ToolSelectProps<T>): View<HTMLDivElement>;
  segmented<T>(props: ToolSegmentedProps<T>): View<HTMLDivElement>;
  readout(text$: string | Readable<string>): View<HTMLSpanElement>;
}

export interface ToolShellContext<T = unknown> {
  readonly value$: Readable<T>;
  set(value: T): void;
  reset(): void;
  getGlobal(id: string): unknown;
  setGlobal(id: string, value: unknown): void;
  readonly viewportWidth$: Readable<number | null>;
  readonly viewportHeight$: Readable<number | null>;
  setViewport(width: number | null, height?: number | null): void;
  readonly status$: Readable<StageStatus>;
  readonly compact$: Readable<boolean>;
  readonly ui: ToolUi;
}

export type ToolCanvasContext = StageCanvasContext;

export interface StageTool<T = any> {
  readonly id: string;
  readonly label?: string;
  readonly priority?: number;
  readonly initial?: T;
  readonly parse?: (raw: unknown) => { readonly ok: true; readonly value: T } | { readonly ok: false };
  readonly serialize?: (value: T) => string;
  readonly reload?: boolean | ((from: T, to: T, ctx: { readonly colorScheme: StageColorScheme }) => boolean);
  readonly apply?: (value: T, ctx: ToolCanvasContext) => SetupResult;
  readonly render: (ctx: ToolShellContext<T>) => ToolRenderResult;
}

export type ToolbarSlotEntry = StageTool<any> | readonly StageTool<any>[];

export interface ToolbarConfig {
  readonly start?: readonly ToolbarSlotEntry[];
  readonly center?: readonly ToolbarSlotEntry[];
  readonly end?: readonly ToolbarSlotEntry[];
}

export type StageLoader = () => Promise<{ readonly default?: unknown }>;

export interface StageManifestEntry {
  readonly title?: string;
  readonly description?: string;
  readonly scenes?: readonly string[];
}

export interface StageBrandConfig {
  readonly title?: string;
  readonly logo?: string | Node | (() => Node) | null;
  readonly href?: string;
}

export type StageMountTarget = HTMLElement | string | null;

export interface StageAppConfig {
  readonly stages: Readonly<Record<string, StageLoader>>;
  readonly root?: string;
  readonly brand?: StageBrandConfig;
  readonly layout?: StageLayout;
  readonly viewport?: ViewportConfig;
  readonly setup?: StageSetup;
  readonly toolbar?: ToolbarConfig;
  readonly manifest?: Readonly<Record<string, StageManifestEntry>>;
  readonly timeoutMs?: number;
}

export interface StageApp {
  readonly config: StageAppConfig;
  mount(target?: StageMountTarget, currentWindow?: Window): Promise<StageGlobalApi>;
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
  readonly globals: Record<string, unknown>;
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
  readonly globals?: Readonly<Record<string, unknown>>;
  readonly width?: number;
  readonly height?: number;
  readonly timeoutMs?: number;
}

export interface StageSceneMeta {
  readonly name: string;
  readonly description?: string;
  readonly layout?: StageLayout;
  readonly controls: ControlSchema;
  readonly url: string;
}

export interface StageListEntry {
  readonly id: string;
  readonly file: string;
  readonly title: string;
  readonly description?: string;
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
