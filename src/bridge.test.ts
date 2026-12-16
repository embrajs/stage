import { describe, expect, it, vi } from "vitest";
import { probeParentHostBridge, registerHostBridgeChannel } from "./bridge";

describe("same-origin host bridge", () => {
  it("registers, resolves, and unregisters channels cleanly", () => {
    const parentWin = {} as unknown as Window;
    const childWin = { parent: parentWin } as unknown as Window;

    const channel = {
      onStatusChange: vi.fn(),
    };
    const unregister = registerHostBridgeChannel("frame-1", channel, parentWin);

    const hit = probeParentHostBridge("frame-1", childWin);
    expect(hit).toEqual({ ok: true, channel });

    const miss = probeParentHostBridge("frame-2", childWin);
    expect(miss.ok).toBe(false);

    // Replacing a channel prevents old unregister from deleting the new one
    const channel2 = { onStatusChange: vi.fn() };
    const unregister2 = registerHostBridgeChannel("frame-1", channel2, parentWin);
    unregister();
    expect(probeParentHostBridge("frame-1", childWin)).toEqual({ ok: true, channel: channel2 });

    unregister2();
    expect(probeParentHostBridge("frame-1", childWin).ok).toBe(false);

    // Default hostWindow / currentWindow arguments
    const unregisterGlobal = registerHostBridgeChannel("global-1", channel);
    expect(probeParentHostBridge("global-1").ok).toBe(false);
    unregisterGlobal();
  });

  it("fails explicitly on missing frameId, missing parent, missing registry, or cross-origin error", () => {
    expect(probeParentHostBridge(null).ok).toBe(false);
    expect(probeParentHostBridge("f1", window).ok).toBe(false);

    const bareParent = {} as unknown as Window;
    const childWin = { parent: bareParent } as unknown as Window;
    expect(probeParentHostBridge("f1", childWin).ok).toBe(false);

    const crossOriginChild = {
      get parent() {
        throw new DOMException("Blocked a frame with origin", "SecurityError");
      },
    } as unknown as Window;
    const result = probeParentHostBridge("f1", crossOriginChild);
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.reason).toContain("Blocked a frame");
    }

    const errorChild = {
      get parent() {
        throw new Error("denied err");
      },
    } as unknown as Window;
    const errRes = probeParentHostBridge("f1", errorChild);
    expect(errRes.ok).toBe(false);
    if (!errRes.ok) {
      expect(errRes.reason).toContain("denied err");
    }

    const primitiveThrowChild = {
      get parent() {
        throw "denied";
      },
    } as unknown as Window;
    const primRes = probeParentHostBridge("f1", primitiveThrowChild);
    expect(primRes.ok).toBe(false);
    if (!primRes.ok) {
      expect(primRes.reason).toContain("denied");
    }
  });
});
