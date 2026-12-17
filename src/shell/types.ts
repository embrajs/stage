import type { NormalizedStageEntry } from "../url";

export type ShellTheme = "light" | "dark";

export type CanvasBackdrop = "auto" | "light" | "dark" | "grid";

export interface StageMetaState {
  readonly title: string;
  readonly scenes: readonly string[];
}

export interface TreeStageItem {
  readonly entry: NormalizedStageEntry;
  readonly label: string;
}

export interface TreeFolder {
  readonly key: string;
  readonly name: string;
  readonly folders: readonly TreeFolder[];
  readonly stages: readonly TreeStageItem[];
}

export interface ViewportPreset {
  readonly label: string;
  readonly width: number | null;
}
