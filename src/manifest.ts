export const STAGE_MANIFEST_SYMBOL = Symbol.for("@embra/stage/manifest");
export const STAGE_MANIFEST_EVENT = "@embra/stage:manifest";

export interface StageManifestEntry {
  readonly title: string;
  readonly description?: string;
  readonly scenes: readonly string[];
}

export type StageManifestMap = Readonly<Record<string, StageManifestEntry>>;

export function readInjectedManifest(currentWindow: Window): StageManifestMap | undefined {
  return (currentWindow as unknown as Record<symbol, StageManifestMap | undefined>)[STAGE_MANIFEST_SYMBOL];
}
