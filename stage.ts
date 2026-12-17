import { createStage, type StageLoader } from "@embra/stage";
import { dirTool, localeTool, stylesTool, themeTool, viewportTool } from "@embra/stage/tools";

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
  toolbar: {
    start: [
      [
        stylesTool([
          { id: "unstyled", label: "Unstyled" },
          { id: "styled", label: "Styled", load: () => import("./stages/theme.css") },
        ]),
        themeTool(),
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
