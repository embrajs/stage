import { scope } from "@embra/disposable";
import { el, view } from "@embra/dom";
import { defineStage } from "@embra/stage";

export default defineStage({
  title: "Diagnostics/FailureCases",
  scenes: {
    IntentionalLeak: () =>
      view(() => {
        scope({ name: "LeakedDemoScope" });
        return el("div", "Leaked");
      }),
    UnmountAsyncReject: () =>
      view((s) => {
        s.use(() => {
          Promise.reject(new Error("unmount async boom"));
        });
        return el("div", "Will reject on unmount");
      }),
  },
});
