/**
 * Full usage guide and AI agent reference: `node_modules/@embra/stage/llms.txt`.
 *
 * @packageDocumentation
 */

export {
  type BackgroundItem,
  type BackgroundPresetId,
  type BackgroundToolOptions,
  backgroundTool,
} from "./background";
export { type DirToolOptions, type DirValue, dirTool } from "./dir";
export { type LocaleOption, type LocaleToolOptions, localeTool } from "./locale";
export {
  type ThemeAutoItem,
  type ThemeIdOf,
  type ThemeInput,
  type ThemeItem,
  type ThemeToolOptions,
  type ThemeValue,
  themeTool,
} from "./theme";
export { type ViewportPreset, type ViewportPresetInput, type ViewportToolOptions, viewportTool } from "./viewport";
