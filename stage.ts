import { createStage, type StageLoader } from "@embra/stage";

const globStages = import.meta.glob("./stages/**/*.stage.{ts,tsx}") as Record<string, StageLoader>;
const includeBroken = new URLSearchParams(window.location.search).get("includeBroken") === "1";

const stages: Record<string, StageLoader> = includeBroken
  ? {
      ...globStages,
      "./stages/diagnostics/broken.stage.ts": async () => {
        throw new Error("Simulated stage import failure");
      },
    }
  : globStages;

createStage({
  target: document.getElementById("app"),
  root: "stages",
  stages,
  envs: [
    { id: "unstyled", label: "Unstyled" },
    { id: "light", label: "Light", load: () => import("./stages/theme.css") },
    {
      id: "dark",
      label: "Dark",
      load: () => import("./stages/theme.css"),
      attrs: { "data-theme": "dark" },
    },
    { id: "rtl", label: "RTL", load: () => import("./stages/theme.css"), attrs: { dir: "rtl" } },
  ],
});
