import { scope } from "embra";
import { type LeakSnapshot, type ScopeSnapshot, trackLeaks } from "embra/debug";
import type { LeakTrackingStatus, RendererCapabilities, StageError } from "./types";

export function toStageError(source: StageError["source"], value: unknown): StageError {
  if (value instanceof Error) {
    return {
      source,
      message: value.message || value.name || "Error",
      ...(value.stack ? { stack: value.stack } : {}),
    };
  }
  if (typeof value === "string") {
    return { source, message: value };
  }
  try {
    return { source, message: JSON.stringify(value) ?? String(value) };
  } catch {
    return { source, message: String(value) };
  }
}

function formatResourceError(target: EventTarget | null): string | null {
  if (!target || typeof target !== "object") return null;
  const el = target as { tagName?: string; src?: string; href?: string };
  if (!el.tagName) return null;
  const url = el.src || el.href;
  return url ? `Failed to load <${el.tagName.toLowerCase()}>: ${url}` : `Failed to load <${el.tagName.toLowerCase()}>`;
}

export interface ErrorCollector {
  getErrors(): readonly StageError[];
  clear(): void;
  dispose(): void;
}

type WindowWithConsole = Window & { console: Console };

export function createErrorCollector(
  targetWindow: Window = window,
  onNewError?: (error: StageError) => void,
): ErrorCollector {
  const winConsole = (targetWindow as WindowWithConsole).console ?? console;
  const errors: StageError[] = [];
  const seenObjects = new WeakSet<object>();
  const seenKeys = new Set<string>();
  let disposed = false;

  const push = (source: StageError["source"], raw: unknown, fallbackMessage?: string): void => {
    if (disposed) return;
    if (raw !== null && typeof raw === "object") {
      if (seenObjects.has(raw)) return;
      seenObjects.add(raw);
    }
    const err =
      raw === undefined && fallbackMessage !== undefined
        ? { source, message: fallbackMessage }
        : toStageError(source, raw);
    const key = `${err.message}\n${err.stack ?? ""}`;
    if (seenKeys.has(key)) return;
    seenKeys.add(key);
    errors.push(err);
    onNewError?.(err);
  };

  const onWindowError = (event: Event): void => {
    const errEvent = event as ErrorEvent;
    if (errEvent.error !== undefined && errEvent.error !== null) {
      push("error", errEvent.error);
      return;
    }
    const resourceMsg = formatResourceError(event.target);
    if (resourceMsg) {
      push("error", undefined, resourceMsg);
      return;
    }
    push("error", undefined, errEvent.message || "Uncaught error");
  };

  const onUnhandledRejection = (event: PromiseRejectionEvent): void => {
    push("unhandledrejection", event.reason);
  };

  const originalConsoleError = winConsole.error;
  winConsole.error = (...args: unknown[]): void => {
    originalConsoleError.apply(winConsole, args);
    const firstError = args.find((arg) => arg instanceof Error);
    if (firstError) {
      push("console.error", firstError);
      return;
    }
    const msg = args
      .map((arg) => (typeof arg === "string" ? arg : toStageError("console.error", arg).message))
      .join(" ");
    push("console.error", undefined, msg || "console.error");
  };

  targetWindow.addEventListener("error", onWindowError, true);
  targetWindow.addEventListener("unhandledrejection", onUnhandledRejection);

  return {
    getErrors() {
      return errors.slice();
    },
    clear() {
      errors.length = 0;
      seenKeys.clear();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      targetWindow.removeEventListener("error", onWindowError, true);
      targetWindow.removeEventListener("unhandledrejection", onUnhandledRejection);
      winConsole.error = originalConsoleError;
    },
  };
}

export function probeLeakTracking(capabilities?: RendererCapabilities): LeakTrackingStatus {
  if (!capabilities?.scopeLeaks) {
    return "not-applicable";
  }
  const tracker = trackLeaks();
  if (!tracker.active) {
    return "inactive";
  }
  const probeScope = scope({ name: "stage:probe" });
  try {
    return tracker.size > 0 ? "active" : "inactive";
  } finally {
    probeScope.dispose();
    tracker.stop();
  }
}

function cloneScopeSnapshot(node: ScopeSnapshot): ScopeSnapshot {
  return {
    name: node.name,
    kind: node.kind,
    disposed: node.disposed,
    size: node.size,
    children: node.children.map(cloneScopeSnapshot),
    ...(node.createdAt !== undefined ? { createdAt: node.createdAt } : {}),
    ...(node.disposedAt !== undefined ? { disposedAt: node.disposedAt } : {}),
  };
}

export function cloneLeakSnapshot(node: LeakSnapshot): LeakSnapshot {
  if ("children" in node) {
    return cloneScopeSnapshot(node);
  }
  return {
    name: node.name,
    kind: node.kind,
    disposed: node.disposed,
    ...(node.createdAt !== undefined ? { createdAt: node.createdAt } : {}),
    ...(node.disposedAt !== undefined ? { disposedAt: node.disposedAt } : {}),
  };
}

export function cloneLeakSnapshots(nodes: readonly LeakSnapshot[]): LeakSnapshot[] {
  return nodes.map(cloneLeakSnapshot);
}

export function nextAnimationFrame(): Promise<void> {
  return new Promise((resolve) => {
    if (typeof requestAnimationFrame === "function") {
      requestAnimationFrame(() => resolve());
    } else {
      setTimeout(resolve, 16);
    }
  });
}

export function yieldMacrotask(): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      setTimeout(resolve, 0);
    }, 0);
  });
}

export async function settle(flushFn?: () => void | Promise<void>): Promise<void> {
  await flushFn?.();
  await nextAnimationFrame();
  await nextAnimationFrame();
  await flushFn?.();
  await yieldMacrotask();
}
