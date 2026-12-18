export type ShellTheme = "light" | "dark";

export type ShellThemeMode = "system" | "light" | "dark";

export interface StageMetaState {
  readonly title: string;
  readonly description?: string;
  readonly scenes: readonly string[];
  readonly sceneDescriptions?: Readonly<Record<string, string>>;
}
