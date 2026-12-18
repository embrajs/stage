import { createStageApp, type StageLoader } from "@embra/stage";
import { backgroundTool, dirTool, localeTool, themeTool, viewportTool } from "@embra/stage/tools";

const globStages = import.meta.glob("./**/*.stage.{ts,tsx}") as Record<string, StageLoader>;
const includeBroken = new URLSearchParams(window.location.search).get("includeBroken") === "1";

const stages: Record<string, StageLoader> = includeBroken
  ? {
      ...globStages,
      "./diagnostics/broken.stage.ts": async () => {
        throw new Error("Simulated stage import failure");
      },
    }
  : globStages;

const loadTheme = () => import("./theme.css");

const app = createStageApp({
  brand: {
    title: "@embra/stage",
    href: "../",
  },
  stages,
  toolbar: {
    start: [
      [
        themeTool([
          { id: "auto", label: "Auto", icon: "eclipse", light: "light", dark: "dark" },
          { id: "light", label: "Light", icon: "sun", load: loadTheme },
          { id: "dark", label: "Dark", icon: "moon", load: loadTheme },
          { id: "unstyled", label: "Unstyled", icon: "ban" },
        ]),
        backgroundTool([
          { id: "default", label: "Default" },
          { id: "grid", label: "Grid", grid: true },
        ]),
      ],
      [
        dirTool(),
        localeTool({
          options: [
            { value: "en", label: "EN" },
            { value: "zh", label: "中文" },
          ],
        }),
      ],
    ],
    center: [viewportTool()],
  },
});

app.mount("#app");
