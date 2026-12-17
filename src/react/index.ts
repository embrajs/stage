/**
 * Full usage guide and AI agent reference: `node_modules/@embra/stage/llms.txt`.
 *
 * @packageDocumentation
 */

import { derived, type Owned, type Readable } from "@embra/reactivity";
import { useValue } from "@embra/reactivity/react";
import {
  type ControlValues,
  createDefineStage,
  ctrl,
  type Renderer,
  type RendererContext,
  type RendererSession,
  type RenderParams,
  type StageGlobals,
} from "@embra/stage";
import {
  Component,
  type ComponentType,
  createElement,
  type ErrorInfo,
  type ReactNode,
  StrictMode,
  useEffect,
} from "react";
import { createRoot } from "react-dom/client";

export type * from "@embra/stage";
export { createDefineStage, ctrl };

export interface ReactRendererOptions {
  readonly strictMode?: boolean;
  readonly wrapper?: ComponentType<{ readonly children: ReactNode; readonly globals: StageGlobals }>;
}

interface ErrorBoundaryProps {
  readonly onError: () => void;
  readonly children: ReactNode;
}

interface ErrorBoundaryState {
  readonly hasError: boolean;
}

class StageErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(_error: Error, _info: ErrorInfo): void {
    this.props.onError();
  }

  override render(): ReactNode {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

function shallowEqualByKeys(prev: Record<string, unknown>, next: Record<string, unknown>, keys: string[]): boolean {
  for (let i = 0; i < keys.length; i++) {
    const k = keys[i];
    if (!Object.is(prev[k], next[k])) {
      return false;
    }
  }
  return true;
}

export function createReactRenderer(options?: ReactRendererOptions): Renderer<ReactNode, "args"> {
  const strictMode = options?.strictMode ?? false;
  const Wrapper = options?.wrapper;

  return {
    mode: "args",
    capabilities: {
      scopeLeaks: false,
    },
    mount<V extends ControlValues>(
      container: HTMLElement,
      render: (...args: RenderParams<"args", V>) => ReactNode,
      ctx: RendererContext<V>,
    ): RendererSession {
      const keys = Object.keys(ctx.controls);
      const sources = keys.map((key) => ctx.controls[key]);

      let prevArgs: V | null = null;
      const args$: Owned<Readable<V>> = derived(sources, (...values: unknown[]) => {
        const next: Record<string, unknown> = {};
        for (let i = 0; i < keys.length; i++) {
          next[keys[i]] = values[i];
        }
        if (prevArgs !== null && shallowEqualByKeys(prevArgs, next, keys)) {
          return prevArgs;
        }
        prevArgs = next as V;
        return prevArgs;
      });

      let targetVersion = 1;
      let committedVersion = 0;
      let disposed = false;
      const waiters: Array<() => void> = [];

      const notifyWaiters = (): void => {
        if (disposed || committedVersion >= targetVersion) {
          let resolve = waiters.shift();
          while (resolve) {
            resolve();
            resolve = waiters.shift();
          }
        }
      };

      const unsub = args$.subscribe(
        () => {
          targetVersion += 1;
        },
        { sync: true, immediate: false },
      );

      const unsubGlobals = ctx.globals$.subscribe(
        () => {
          targetVersion += 1;
        },
        { sync: true, immediate: false },
      );

      const StageHost = (): ReactNode => {
        const args = useValue(args$);
        const globals = useValue(ctx.globals$);
        const renderVersion = targetVersion;

        useEffect(() => {
          if (renderVersion > committedVersion) {
            committedVersion = renderVersion;
          }
          notifyWaiters();
        });

        const content = render(args, ctx.controls, { globals$: ctx.globals$, colorScheme$: ctx.colorScheme$ });
        return Wrapper ? createElement(Wrapper, { globals, children: content }) : content;
      };

      const onBoundaryError = (): void => {
        committedVersion = targetVersion;
        notifyWaiters();
      };

      const root = createRoot(container);
      const hostEl = createElement(StageHost);
      let tree: ReactNode = createElement(StageErrorBoundary, {
        onError: onBoundaryError,
        children: hostEl,
      });
      if (strictMode) {
        tree = createElement(StrictMode, null, tree);
      }
      root.render(tree);

      return {
        flush(): Promise<void> {
          if (disposed || committedVersion >= targetVersion) {
            return Promise.resolve();
          }
          return new Promise<void>((resolve) => {
            waiters.push(resolve);
          });
        },
        dispose(): void {
          if (disposed) return;
          disposed = true;
          unsub();
          unsubGlobals();
          root.unmount();
          args$.dispose();
          notifyWaiters();
        },
      };
    },
  };
}

export const reactRenderer = createReactRenderer();

export const defineStage = createDefineStage(reactRenderer);
