import { scope } from "@embra/disposable";
import { el, view } from "@embra/dom";
import { defineStage } from "@embra/stage";

export default defineStage({
  title: "Diagnostics/FailureCases",
  description:
    "Intentional failure fixtures for verifying ?check=1 leak detection and async unmount rejection capture.",
  scenes: {
    IntentionalLeak: {
      description:
        "Allocates an undisposed scope (LeakedDemoScope) on mount to verify LeakTracker reporting on unmount.",
      render: () =>
        view(() => {
          scope({ name: "LeakedDemoScope" });
          return el("div", "Leaked");
        }),
    },
    UnmountAsyncReject: {
      description: "Triggers an unhandled promise rejection during disposal to verify async unmount error capture.",
      render: () =>
        view((s) => {
          s.use(() => {
            Promise.reject(new Error("unmount async boom"));
          });
          return el("div", "Will reject on unmount");
        }),
    },
  },
});
