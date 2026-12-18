import type { NormalizedStageEntry } from "../url";

export type ShellTheme = "light" | "dark";

export type ShellThemeMode = "system" | "light" | "dark";

export interface StageMetaState {
  readonly title: string;
  readonly description?: string;
  readonly scenes: readonly string[];
  readonly sceneDescriptions?: Readonly<Record<string, string>>;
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
