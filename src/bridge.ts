import type { ControlSchema, StageColorScheme, StageLayout, StageStatus, ViewportConfig } from "./types";

const BRIDGE_SYMBOL = Symbol.for("@embra/stage/bridge");

export interface DiscoveredStageMeta {
  readonly id: string;
  readonly file: string;
  readonly title: string;
  readonly description?: string;
  readonly layout: StageLayout;
  readonly scenes: readonly {
    readonly name: string;
    readonly description?: string;
    readonly layout?: StageLayout;
    readonly controls: ControlSchema;
  }[];
}

export interface DiscoveryPayload {
  readonly stages: readonly DiscoveredStageMeta[];
  readonly fileErrors: readonly {
    readonly file: string;
    readonly status: "load-error" | "invalid-definition";
    readonly message: string;
    readonly stack?: string;
  }[];
}

export interface CanvasSceneSchemaPayload {
  readonly title: string;
  readonly description?: string;
  readonly layout: StageLayout;
  readonly stageGlobals?: Readonly<Record<string, unknown>>;
  readonly sceneGlobals?: Readonly<Record<string, unknown>>;
  readonly stageViewport?: ViewportConfig;
  readonly sceneViewport?: ViewportConfig;
  readonly scenes: readonly {
    readonly name: string;
    readonly description?: string;
    readonly layout?: StageLayout;
    readonly controls: ControlSchema;
  }[];
  readonly activeScene: string | null;
  readonly controls: ControlSchema;
}

export interface CanvasReadyResult {
  readonly controls?: Readonly<Record<string, unknown>>;
  readonly globals?: Readonly<Record<string, unknown>>;
  readonly colorScheme?: StageColorScheme;
  readonly deferMount?: boolean;
}

export interface CanvasHostHandle {
  setControls(patch: Record<string, unknown> | null): Promise<StageStatus>;
  setGlobals(values: Readonly<Record<string, unknown>>): Promise<StageStatus>;
  setColorScheme?(scheme: StageColorScheme): void;
  mount(): Promise<StageStatus>;
  unmount(): Promise<StageStatus>;
  status(): Promise<StageStatus>;
}

export interface HostBridgeChannel {
  onDiscoverResult?(payload: DiscoveryPayload): void;
  onCanvasReady?(payload: CanvasSceneSchemaPayload, handle: CanvasHostHandle): Promise<CanvasReadyResult>;
  onControlsFromComponent?(patch: Record<string, unknown>): void;
  onStatusChange?(status: StageStatus): void;
}

type BridgeRegistry = Map<string, HostBridgeChannel>;

function getRegistry(win: Window): BridgeRegistry {
  const host = win as unknown as Record<symbol, BridgeRegistry | undefined>;
  let reg = host[BRIDGE_SYMBOL];
  if (!reg) {
    reg = new Map();
    host[BRIDGE_SYMBOL] = reg;
  }
  return reg;
}

export function registerHostBridgeChannel(
  frameId: string,
  channel: HostBridgeChannel,
  hostWindow: Window = window,
): () => void {
  const reg = getRegistry(hostWindow);
  reg.set(frameId, channel);
  return () => {
    if (reg.get(frameId) === channel) {
      reg.delete(frameId);
    }
  };
}

export type BridgeProbeResult =
  | { readonly ok: true; readonly channel: HostBridgeChannel }
  | { readonly ok: false; readonly reason: string };

export function probeParentHostBridge(frameId: string | null, currentWindow: Window = window): BridgeProbeResult {
  if (!frameId) {
    return { ok: false, reason: "Embedded canvas is missing frame bridge token." };
  }
  try {
    const parent = currentWindow.parent;
    if (!parent || parent === currentWindow) {
      return { ok: false, reason: "Embedded canvas has no parent window host." };
    }
    const reg = (parent as unknown as Record<symbol, BridgeRegistry | undefined>)[BRIDGE_SYMBOL];
    if (!reg) {
      return { ok: false, reason: "Same-origin stage host bridge not found on parent window." };
    }
    const channel = reg.get(frameId);
    if (!channel) {
      return { ok: false, reason: `Stage host bridge channel "${frameId}" is inactive or expired.` };
    }
    return { ok: true, channel };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return { ok: false, reason: `Cannot access parent stage host bridge: ${message}` };
  }
}
