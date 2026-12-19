declare const __DEV__: boolean;

declare module "*.svg?raw" {
  const content: string;
  export default content;
}

declare module "*.css?raw" {
  const content: string;
  export default content;
}

declare module "virtual:stage-icons" {
  const css: string;
  export default css;
}
