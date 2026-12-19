import{C as e,E as t,_ as n,x as r}from"./index-BVquUbBB.js";var i=`
/* @embra/ui mechanical base layer (zero visual opinion, safe for custom design systems & Shadow DOM).
 * Never imported by JS — opt in via \`import "@embra/ui/base.css"\` (already included in \`@embra/ui/styles.css\`). */

@layer embra-ui {
  /* Strip browser UA defaults on native popover & dialog surfaces */
  :where(.embra-overlay[popover]) {
    margin: 0;
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    overflow: visible;
  }

  :where(dialog.embra-dialog) {
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
  }

  /* Keep hidden elements hidden even when utility classes set display */
  :where(
    [data-embra-overlay],
    [data-embra-list],
    [data-embra-scroll-area],
    [data-embra-split-view],
    [data-embra-resizable],
    [data-embra-scrollbar],
    [data-embra-sash],
    .embra-btn,
    .embra-input,
    .embra-select,
    .embra-checkbox,
    .embra-switch,
    .embra-radio,
    .embra-badge,
    .embra-panel,
    .embra-dialog
  )[hidden]:not([hidden="until-found"]) {
    /* biome-ignore lint/complexity/noImportantStyles: keep [hidden] effective even when higher layers set display */
    display: none !important;
  }

  /* Suppress native WebKit scrollbars on ScrollArea / VirtualList viewports */
  .embra-scroll-viewport::-webkit-scrollbar,
  .embra-list-viewport::-webkit-scrollbar {
    display: none;
  }

  /* Overridable baseline stacking & scrollbar thumb inset */
  .embra-scrollbar {
    z-index: 10;
  }

  .embra-scrollbar[data-orientation="vertical"] > .embra-scrollbar-thumb {
    left: 2px;
    right: 2px;
  }

  .embra-scrollbar[data-orientation="horizontal"] > .embra-scrollbar-thumb {
    top: 2px;
    bottom: 2px;
  }

  .embra-sash {
    z-index: 20;
  }

  .embra-overlay {
    z-index: 9999;
    overflow: visible;
  }

  /* Theme-inheriting Tooltip 4-side arrow geometry (inert when showArrow is false) */
  .embra-tooltip-body {
    position: relative;
    z-index: 1;
  }

  .embra-tooltip-arrow {
    position: absolute;
    box-sizing: border-box;
    width: var(--embra-tooltip-arrow-size, 8px);
    height: var(--embra-tooltip-arrow-size, 8px);
    background: inherit;
    border: inherit;
    pointer-events: none;
    z-index: 0;
  }

  .embra-overlay[data-side="top"] > .embra-tooltip-arrow {
    bottom: calc(-1 * var(--embra-border-width, 1px));
    left: clamp(
      min(calc(var(--embra-radius-sm, 6px) + 5px), 50%),
      calc(var(--embra-arrow-offset, 50%) - var(--embra-border-width, 1px)),
      max(50%, calc(100% - var(--embra-radius-sm, 6px) - 5px))
    );
    transform: translate(-50%, 50%) rotate(45deg);
    border-top: none;
    border-left: none;
  }

  .embra-overlay[data-side="bottom"] > .embra-tooltip-arrow {
    top: calc(-1 * var(--embra-border-width, 1px));
    left: clamp(
      min(calc(var(--embra-radius-sm, 6px) + 5px), 50%),
      calc(var(--embra-arrow-offset, 50%) - var(--embra-border-width, 1px)),
      max(50%, calc(100% - var(--embra-radius-sm, 6px) - 5px))
    );
    transform: translate(-50%, -50%) rotate(45deg);
    border-bottom: none;
    border-right: none;
  }

  .embra-overlay[data-side="left"] > .embra-tooltip-arrow {
    right: calc(-1 * var(--embra-border-width, 1px));
    top: clamp(
      min(calc(var(--embra-radius-sm, 6px) + 5px), 50%),
      calc(var(--embra-arrow-offset, 50%) - var(--embra-border-width, 1px)),
      max(50%, calc(100% - var(--embra-radius-sm, 6px) - 5px))
    );
    transform: translate(50%, -50%) rotate(45deg);
    border-bottom: none;
    border-left: none;
  }

  .embra-overlay[data-side="right"] > .embra-tooltip-arrow {
    left: calc(-1 * var(--embra-border-width, 1px));
    top: clamp(
      min(calc(var(--embra-radius-sm, 6px) + 5px), 50%),
      calc(var(--embra-arrow-offset, 50%) - var(--embra-border-width, 1px)),
      max(50%, calc(100% - var(--embra-radius-sm, 6px) - 5px))
    );
    transform: translate(-50%, -50%) rotate(45deg);
    border-top: none;
    border-right: none;
  }
}

:host,
[data-shell-theme="light"] {
  /* Radix Colors Pure Gray 12-Step (Light) */
  --gray-1: #fcfcfc;
  --gray-2: #f9f9f9;
  --gray-3: #f0f0f0;
  --gray-4: #e8e8e8;
  --gray-5: #e0e0e0;
  --gray-6: #d9d9d9;
  --gray-7: #cecece;
  --gray-8: #bbbbbb;
  --gray-9: #8d8d8d;
  --gray-10: #838383;
  --gray-11: #646464;
  --gray-12: #202020;

  --st-bg: var(--gray-1);
  --st-surface: var(--gray-2);
  --st-surface-elevated: #ffffff;
  --st-menu-bg: #ffffff;
  --st-menu-hover: var(--gray-3);
  --st-menu-shadow: 0 4px 16px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.04);
  --st-fill: var(--gray-3);
  --st-fill-hover: var(--gray-4);
  --st-well: var(--gray-3);
  --st-border: var(--gray-6);
  --st-border-strong: var(--gray-8);
  --st-text: var(--gray-12);
  --st-text-secondary: var(--gray-11);
  --st-text-muted: var(--gray-10);
  --st-accent: #fb4a1b;
  --st-accent-subtle: rgba(251, 74, 27, 0.08);
  --st-pass: #16a34a;
  --st-error-bg: rgba(251, 74, 27, 0.06);
  --st-error-border: rgba(251, 74, 27, 0.24);
  --st-error-text: #9a2b14;
  --st-scrollbar-thumb: rgba(32, 32, 32, 0.2);
  --st-scrollbar-thumb-hover: rgba(32, 32, 32, 0.36);
  --st-scrollbar-thumb-active: rgba(32, 32, 32, 0.5);
  --st-scroll-shadow: rgba(0, 0, 0, 0.08);
  color-scheme: light;
}

:host([data-shell-theme="dark"]),
[data-shell-theme="dark"] {
  /* Radix Colors Pure Gray 12-Step (Dark) */
  --gray-1: #111111;
  --gray-2: #191919;
  --gray-3: #222222;
  --gray-4: #2a2a2a;
  --gray-5: #313131;
  --gray-6: #3a3a3a;
  --gray-7: #484848;
  --gray-8: #606060;
  --gray-9: #6e6e6e;
  --gray-10: #7b7b7b;
  --gray-11: #b4b4b4;
  --gray-12: #eeeeee;

  --st-bg: var(--gray-1);
  --st-surface: var(--gray-2);
  --st-surface-elevated: var(--gray-4);
  --st-menu-bg: var(--gray-3);
  --st-menu-hover: var(--gray-5);
  --st-menu-shadow: 0 8px 24px rgba(0, 0, 0, 0.48), 0 1px 4px rgba(0, 0, 0, 0.24);
  --st-fill: var(--gray-3);
  --st-fill-hover: var(--gray-4);
  --st-well: var(--gray-1);
  --st-border: var(--gray-6);
  --st-border-strong: var(--gray-8);
  --st-text: var(--gray-12);
  --st-text-secondary: var(--gray-11);
  --st-text-muted: var(--gray-10);
  --st-accent: #fb4a1b;
  --st-accent-subtle: rgba(251, 74, 27, 0.14);
  --st-pass: #22c55e;
  --st-error-bg: rgba(251, 74, 27, 0.10);
  --st-error-border: rgba(251, 74, 27, 0.30);
  --st-error-text: #ffb8a8;
  --st-scrollbar-thumb: rgba(238, 238, 238, 0.18);
  --st-scrollbar-thumb-hover: rgba(238, 238, 238, 0.34);
  --st-scrollbar-thumb-active: rgba(238, 238, 238, 0.48);
  --st-scroll-shadow: rgba(0, 0, 0, 0.42);
  color-scheme: dark;
}

:host {
  all: initial;
  display: block;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;

  /* Radix 4px Spacing Scale */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 24px;

  /* Concentric Radii */
  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-full: 9999px;
}

*, *::before, *::after {
  box-sizing: border-box;
}

[hidden] {
  display: none !important;
}

.shell,
.shell-preview {
  color: var(--st-text);
  background: var(--st-bg);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  font-size: 13px;
  line-height: 18px;
  font-weight: 400;
  -webkit-font-smoothing: antialiased;
}

.shell {
  display: grid;
  grid-template-columns: 224px minmax(0, 1fr) var(--inspector-width, 268px);
  grid-template-rows: 40px minmax(0, 1fr);
  width: 100%;
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
}

.shell[data-inspector="closed"] {
  --inspector-width: 0px;
}

.shell-preview {
  width: 100%;
  height: 100%;
}

button:focus-visible,
select:focus-visible,
input:focus-visible,
summary:focus-visible,
a:focus-visible {
  outline: 1.5px solid var(--st-border-strong);
  outline-offset: -1px;
}

/* Icons */
.i-lucide-arrow-left-right{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cpath fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M8 3L4 7l4 4M4 7h16m-4 14l4-4l-4-4m4 4H4'%2F%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-arrow-up-right{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cpath fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M7 7h10v10M7 17L17 7'%2F%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-ban{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Ccircle cx='12' cy='12' r='10'%2F%3E%3Cpath d='M4.929 4.929L19.07 19.071'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-bookmark{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cpath fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z'%2F%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-box{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Cpath d='M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z'%2F%3E%3Cpath d='m3.3 7l8.7 5l8.7-5M12 22V12'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-box-dashed{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cpath fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M12 12v3m0 7v-3m6.268-.268l1.732-1a2 2 0 0 0 1-1.733V14m-.3-7L18 8.552M21 10V8a2 2 0 0 0-1-1.73l-1.732-1M3 10V8a2 2 0 0 1 1-1.73l1.732-1M3.3 7L6 8.552m-.268 10.18l-1.732-1A2 2 0 0 1 3 16v-2m6.268 6.732l1.732 1a2 2 0 0 0 2-.002l1.732-.998M9.268 3.27l1.732-1a2 2 0 0 1 2 0l1.732 1m-5.264 7.27l2.533 1.462l2.533-1.463'%2F%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-check{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cpath fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M20 6L9 17l-5-5'%2F%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-chevron-down{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cpath fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='m6 9l6 6l6-6'%2F%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-chevron-right{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cpath fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='m9 18l6-6l-6-6'%2F%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-copy{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Crect width='14' height='14' x='8' y='8' rx='2' ry='2'%2F%3E%3Cpath d='M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-eclipse{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Ccircle cx='12' cy='12' r='10'%2F%3E%3Cpath d='M12 2a7 7 0 1 0 10 10'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-ellipsis{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Ccircle cx='12' cy='12' r='1'%2F%3E%3Ccircle cx='19' cy='12' r='1'%2F%3E%3Ccircle cx='5' cy='12' r='1'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-globe{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Ccircle cx='12' cy='12' r='10'%2F%3E%3Cpath d='M12 2a14.5 14.5 0 0 0 0 20a14.5 14.5 0 0 0 0-20M2 12h20'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-grid-2x2{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Cpath d='M12 3v18m-9-9h18'%2F%3E%3Crect width='18' height='18' x='3' y='3' rx='2'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-info{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Ccircle cx='12' cy='12' r='10'%2F%3E%3Cpath d='M12 16v-4m0-4h.01'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-monitor{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Crect width='20' height='14' x='2' y='3' rx='2'%2F%3E%3Cpath d='M8 21h8m-4-4v4'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-moon{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cpath fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401'%2F%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-palette{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Cpath d='M12 22a1 1 0 0 1 0-20a10 9 0 0 1 10 9a5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z'%2F%3E%3Ccircle cx='13.5' cy='6.5' r='.5' fill='currentColor'%2F%3E%3Ccircle cx='17.5' cy='10.5' r='.5' fill='currentColor'%2F%3E%3Ccircle cx='6.5' cy='12.5' r='.5' fill='currentColor'%2F%3E%3Ccircle cx='8.5' cy='7.5' r='.5' fill='currentColor'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-panel-right{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Crect width='18' height='18' x='3' y='3' rx='2'%2F%3E%3Cpath d='M15 3v18'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-rotate-ccw{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Cpath d='M3 12a9 9 0 1 0 9-9a9.75 9.75 0 0 0-6.74 2.74L3 8'%2F%3E%3Cpath d='M3 3v5h5'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-search{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Cpath d='m21 21l-4.34-4.34'%2F%3E%3Ccircle cx='11' cy='11' r='8'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-settings{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Cpath d='M9.671 4.136a2.34 2.34 0 0 1 4.659 0a2.34 2.34 0 0 0 3.319 1.915a2.34 2.34 0 0 1 2.33 4.033a2.34 2.34 0 0 0 0 3.831a2.34 2.34 0 0 1-2.33 4.033a2.34 2.34 0 0 0-3.319 1.915a2.34 2.34 0 0 1-4.659 0a2.34 2.34 0 0 0-3.32-1.915a2.34 2.34 0 0 1-2.33-4.033a2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915'%2F%3E%3Ccircle cx='12' cy='12' r='3'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-sun{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Ccircle cx='12' cy='12' r='4'%2F%3E%3Cpath d='M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-swatch-book{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Cpath d='M11 17a4 4 0 0 1-8 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2Z'%2F%3E%3Cpath d='M16.7 13H19a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H7m0-4h.01'%2F%3E%3Cpath d='m11 8l2.3-2.3a2.4 2.4 0 0 1 3.404.004L18.6 7.6a2.4 2.4 0 0 1 .026 3.434L9.9 19.8'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-x{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cpath fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M18 6L6 18M6 6l12 12'%2F%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}

.st-icon {
  display: inline-block;
  font-size: 14px;
  line-height: 1;
  flex-shrink: 0;
}

.st-icon-raw {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}

.st-icon-raw svg,
.st-icon-img {
  width: 14px;
  height: 14px;
  display: block;
  object-fit: contain;
  flex-shrink: 0;
}

/* Sidebar */
.sidebar {
  grid-column: 1;
  grid-row: 1 / 3;
  display: flex;
  flex-direction: column;
  background: var(--st-surface);
  overflow: hidden;
  min-width: 0;
  height: 100%;
}

.shell > .sidebar {
  border-right: 1px solid var(--st-border);
}

.brand {
  height: 40px;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: 0 var(--space-3);
  font-weight: 500;
  font-size: 13px;
  line-height: 18px;
  letter-spacing: -0.01em;
  color: var(--st-text);
  text-decoration: none;
  min-width: 0;
  flex-shrink: 0;
}

.brand-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

.brand-mark svg,
.brand-logo,
.brand svg {
  width: 16px;
  height: 16px;
  object-fit: contain;
  display: block;
  flex-shrink: 0;
}

.brand-title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}

.sidebar-search {
  position: relative;
  margin: 2px var(--space-3) var(--space-2);
  flex-shrink: 0;
}

.search-icon {
  position: absolute;
  left: var(--space-2);
  top: 50%;
  transform: translateY(-50%);
  display: inline-flex;
  color: var(--st-text-muted);
  pointer-events: none;
}

.search-icon .st-icon {
  font-size: 13px;
}

.filter-input {
  width: 100%;
  height: 28px;
  padding: 0 26px 0 28px;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  background: var(--st-fill);
  color: var(--st-text);
  font: inherit;
  font-size: 12.5px;
  line-height: 16px;
  transition: background-color 120ms ease, border-color 120ms ease;
}

.search-clear {
  position: absolute;
  right: 5px;
  top: 50%;
  transform: translateY(-50%);
  width: 18px;
  height: 18px;
  padding: 0;
  border: 0;
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--st-text-muted);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 100ms ease, color 100ms ease;
}

.search-clear:hover {
  background: var(--st-fill-hover);
  color: var(--st-text);
}

.search-clear .st-icon {
  font-size: 12px;
}

.filter-input::placeholder {
  color: var(--st-text-muted);
}

.filter-input:focus {
  outline: none;
  background: var(--st-surface-elevated);
  border-color: var(--st-border-strong);
}

.filter-input::-webkit-search-cancel-button {
  -webkit-appearance: none;
  appearance: none;
}

.tree {
  flex: 1;
  min-height: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.tree-list {
  flex: 1;
  min-height: 0;
}

.sidebar-tree .embra-scrollbar {
  transition: opacity 150ms ease;
}

.sidebar-tree .embra-scrollbar-thumb {
  border-radius: var(--radius-full);
  background: var(--st-scrollbar-thumb);
  transition: background-color 120ms ease;
}

.sidebar-tree .embra-scrollbar:hover .embra-scrollbar-thumb {
  background: var(--st-scrollbar-thumb-hover);
}

.sidebar-tree .embra-scrollbar[data-dragging="true"] .embra-scrollbar-thumb {
  background: var(--st-scrollbar-thumb-active);
}

.sidebar-tree::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 6px;
  pointer-events: none;
  opacity: 0;
  z-index: 5;
  background: linear-gradient(to bottom, var(--st-scroll-shadow), transparent);
  transition: opacity 120ms ease;
}

.sidebar-tree[data-overflow-top="true"]::before {
  opacity: 1;
}

.sidebar-tree .embra-list-row {
  padding: 0 var(--space-3);
  user-select: none;
}

.sidebar-tree:focus-visible .embra-list-row[data-focused="true"] .tree-folder-head,
.sidebar-tree:focus-visible .embra-list-row[data-focused="true"] .tree-stage-row,
.sidebar-tree:focus-visible .embra-list-row[data-focused="true"] .tree-scene-btn {
  outline: 1.5px solid var(--st-border-strong);
  outline-offset: -1.5px;
}

.tree-folder-row {
  width: 100%;
  height: 100%;
  padding-top: 14px;
  padding-bottom: 2px;
}

.tree-folder-row[data-first="true"] {
  padding-top: 2px;
}

.tree-folder-row[data-nested="true"] {
  padding-top: 6px;
}

.tree-folder-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-1);
  cursor: pointer;
  height: 22px;
  padding: 0 6px;
  border-radius: var(--radius-sm);
  color: var(--gray-9);
  font-size: 10.5px;
  line-height: 16px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  user-select: none;
  transition: color 100ms ease;
}

.tree-folder-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}

.tree-folder-chevron {
  font-size: 12px;
  color: var(--gray-9);
  opacity: 0;
  transform: rotate(90deg);
  transition: transform 120ms ease, opacity 120ms ease;
}

.tree-folder-head:hover .tree-folder-chevron,
.sidebar-tree:focus-visible .embra-list-row[data-focused="true"] .tree-folder-chevron {
  opacity: 0.8;
}

.tree-folder-row[data-collapsed="true"] .tree-folder-chevron {
  opacity: 0.8;
  transform: rotate(0deg);
}

.tree-folder-head:hover {
  color: var(--st-text-secondary);
}

.tree-stage {
  width: 100%;
  height: 100%;
  padding: 1px 0;
}

.tree-stage-row {
  display: flex;
  align-items: center;
  height: 28px;
  border-radius: var(--radius-sm);
  transition: background-color 100ms ease;
}

.tree-stage-row:hover {
  background: var(--st-fill);
}

.tree-stage-row[data-active="true"][data-open="false"] {
  background: var(--st-fill-hover);
}

.tree-stage-btn {
  flex: 1;
  min-width: 0;
  height: 100%;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 6px;
  border-radius: var(--radius-sm);
  background: transparent;
  color: color-mix(in srgb, var(--st-text) 82%, var(--st-surface));
  font: inherit;
  font-size: 13px;
  line-height: 18px;
  font-weight: 450;
  letter-spacing: -0.01em;
  text-align: left;
  cursor: pointer;
  transition: color 100ms ease;
}

.tree-stage-row:hover .tree-stage-btn {
  color: var(--st-text);
}

.tree-stage-btn[data-active="true"] {
  color: var(--st-text);
  font-weight: 550;
}

.tree-stage-info {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  margin-right: 4px;
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--st-text-muted);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  opacity: 0;
  transition: opacity 100ms ease, background-color 100ms ease, color 100ms ease;
}

.tree-stage-info .st-icon {
  font-size: 12px;
}

.tree-stage-row[data-active="true"] .tree-stage-info {
  opacity: 0.45;
}

.tree-stage-row:hover .tree-stage-info,
.tree-stage-row:focus-within .tree-stage-info,
.sidebar-tree:focus-visible .embra-list-row[data-focused="true"] .tree-stage-info {
  opacity: 0.65;
}

.tree-stage-info:hover,
.tree-stage-info:focus-visible,
.tree-stage-info[data-open="true"] {
  opacity: 1;
  background: var(--st-fill-hover);
  color: var(--st-text);
}

.tree-stage-chevron {
  width: 11px;
  height: 11px;
  font-size: 11px;
  color: var(--gray-8);
  transition: transform 120ms ease, color 100ms ease, opacity 120ms ease;
}

.tree-stage-btn[data-has-scenes="false"] .tree-stage-chevron {
  opacity: 0;
}

.tree-stage-btn[data-has-scenes="true"][data-open="true"] .tree-stage-chevron {
  transform: rotate(90deg);
  color: var(--gray-9);
}

.tree-stage-row:hover .tree-stage-chevron {
  color: var(--st-text-muted);
}

.tree-stage-icon {
  width: 14px;
  height: 14px;
  font-size: 13.5px;
  color: var(--gray-9);
  transition: color 100ms ease;
}

.tree-stage-row:hover .tree-stage-icon {
  color: var(--st-text-secondary);
}

.tree-stage-btn[data-active="true"] .tree-stage-icon {
  color: var(--st-text);
}

.tree-stage-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
  flex: 1;
}

/* Stage description tooltip (@embra/ui Tooltip, arrow geometry from @embra/ui/base.css) */
.embra-overlay.stage-info-tooltip {
  --embra-radius-sm: var(--radius-md);
  padding: 8px 11px;
  width: max-content;
  max-width: min(280px, var(--embra-overlay-max-width, 280px));
  background: var(--st-menu-bg);
  color: var(--st-text);
  border: 1px solid var(--st-border);
  border-radius: var(--radius-md);
  box-shadow: var(--st-menu-shadow);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  font-size: 12px;
  line-height: 18px;
}

.stage-info-desc {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--st-text-secondary);
  white-space: pre-wrap;
  word-break: break-word;
  max-height: min(320px, var(--embra-overlay-max-height, 320px));
  overflow-y: auto;
}

.tree-scene-wrap {
  width: 100%;
  height: 100%;
}

.tree-scene-wrap[data-first="true"] {
  padding-top: 2px;
}

.tree-scene-wrap[data-last="true"] {
  padding-bottom: 4px;
}

.tree-scene-rail {
  height: 100%;
  margin-left: 11px;
  padding-left: 10px;
  padding-bottom: 1px;
  border-left: 1px solid var(--gray-5);
}

.tree-scene-wrap[data-last="true"] > .tree-scene-rail {
  padding-bottom: 0;
}

.tree-scene-btn {
  width: 100%;
  height: 26px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 var(--space-2);
  border-radius: var(--radius-sm);
  background: transparent;
  color: color-mix(in srgb, var(--st-text) 82%, var(--st-surface));
  font: inherit;
  font-size: 12.5px;
  line-height: 16px;
  letter-spacing: -0.008em;
  text-align: left;
  cursor: pointer;
  transition: background-color 100ms ease, color 100ms ease;
}

.tree-scene-icon {
  width: 12px;
  height: 12px;
  font-size: 12px;
  color: var(--gray-8);
  transition: color 100ms ease;
}

.tree-scene-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
  flex: 1;
}

.tree-scene-btn:hover {
  color: var(--st-text);
  background: var(--st-fill);
}

.tree-scene-btn:hover .tree-scene-icon {
  color: var(--st-text-secondary);
}

.tree-scene-btn[data-active="true"] {
  background: var(--st-fill-hover);
  color: var(--st-text);
  font-weight: 500;
}

.tree-scene-btn[data-active="true"] .tree-scene-icon {
  color: var(--st-accent);
}

.tree-empty {
  padding: 14px var(--space-3);
  color: var(--st-text-muted);
  font-size: 12px;
  line-height: 16px;
  margin: 0;
}

.search-results {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 6px var(--space-3) var(--space-3);
}

.search-result-btn {
  width: 100%;
  display: flex;
  align-items: flex-start;
  gap: var(--space-2);
  padding: 6px var(--space-2);
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  text-align: left;
  cursor: pointer;
  transition: background-color 100ms ease;
}

.search-result-btn:hover {
  background: var(--st-fill);
}

.search-result-btn[data-active="true"] {
  background: var(--st-fill-hover);
}

.search-result-icon {
  margin-top: 2px;
  width: 14px;
  height: 14px;
  font-size: 13px;
  color: var(--gray-9);
  transition: color 100ms ease;
}

.search-result-btn[data-kind="scene"] .search-result-icon {
  font-size: 12px;
  margin-top: 3px;
  color: var(--gray-8);
}

.search-result-btn:hover .search-result-icon {
  color: var(--st-text-secondary);
}

.search-result-btn[data-active="true"][data-kind="stage"] .search-result-icon {
  color: var(--st-text);
}

.search-result-btn[data-active="true"][data-kind="scene"] .search-result-icon {
  color: var(--st-accent);
}

.search-result-body {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
  flex: 1;
}

.search-result-label {
  font-size: 13px;
  line-height: 18px;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--st-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.search-result-path {
  font-size: 11px;
  line-height: 15px;
  color: var(--st-text-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.search-mark {
  background: transparent;
  color: var(--st-accent);
  font-weight: 600;
}

.sidebar-footer {
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  padding: 0 var(--space-3);
  border-top: 1px solid var(--st-border);
  flex-shrink: 0;
}

.sidebar-footer .btn-icon {
  margin-right: -7px;
}

.stage-credit {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  color: var(--st-text-muted);
  font-size: 11px;
  line-height: 16px;
  letter-spacing: 0.01em;
  text-decoration: none;
  user-select: none;
  transition: color 100ms ease;
}

.stage-credit:hover {
  color: var(--st-text);
}

.stage-credit-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}

.stage-credit-mark svg {
  width: 14px;
  height: 14px;
  display: block;
}

.stage-credit-mark svg path {
  fill: currentColor;
  transition: fill 120ms ease;
}

.stage-credit:hover .stage-credit-mark svg path,
.stage-credit:focus-visible .stage-credit-mark svg path {
  fill: var(--st-accent);
}

/* Toolbar */
.toolbar {
  grid-column: 2 / 4;
  grid-row: 1;
  height: 40px;
  display: grid;
  grid-template-columns: minmax(max-content, 1fr) auto minmax(max-content, 1fr);
  align-items: center;
  gap: var(--space-2);
  padding: 0 var(--space-3);
  background: var(--st-bg);
  min-width: 0;
  overflow: hidden;
}

.shell > .toolbar {
  border-bottom: 1px solid var(--st-border);
}

.toolbar-slot {
  display: flex;
  align-items: center;
  gap: var(--space-1);
}

.toolbar-slot-start {
  justify-self: start;
}

.toolbar-slot-center {
  justify-self: center;
}

.toolbar-slot-end {
  justify-self: end;
}

.toolbar-group,
.toolbar-core,
.toolbar-item,
.toolbar-control {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  flex-shrink: 0;
}

.toolbar-overflow-menu,
.sidebar-settings-menu {
  display: none;
  margin: 0;
  inset: auto;
  position: fixed;
  min-width: 184px;
  padding: var(--space-1);
  border: 1px solid var(--st-border);
  border-radius: calc(var(--radius-sm) + var(--space-1));
  background: var(--st-menu-bg);
  color: var(--st-text);
  box-shadow: var(--st-menu-shadow);
}

.toolbar-overflow-menu {
  min-width: 210px;
}

.toolbar-overflow-menu .segmented,
.sidebar-settings-menu .segmented {
  background: var(--st-well);
}

.sidebar-settings-menu .segmented .btn {
  width: 24px;
  padding: 0;
}

.toolbar-overflow-menu .btn:hover,
.toolbar-overflow-menu .select:hover,
.toolbar-overflow-menu .select:open {
  background: var(--st-menu-hover);
}

.toolbar-overflow-menu:popover-open,
.toolbar-overflow-menu[data-open],
.sidebar-settings-menu:popover-open,
.sidebar-settings-menu[data-open] {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.overflow-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  min-height: 32px;
  padding: 2px var(--space-2);
  border-radius: var(--radius-sm);
}

.overflow-label {
  font-size: 11px;
  line-height: 16px;
  color: var(--st-text-muted);
  white-space: nowrap;
}

.overflow-control {
  display: inline-flex;
  align-items: center;
}

.toolbar-sep {
  width: 1px;
  height: 16px;
  background: var(--st-border);
  margin: 0 var(--space-1);
  flex-shrink: 0;
}

.segmented {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  border-radius: var(--radius-md);
  background: var(--st-fill);
}

.segmented .btn {
  height: 24px;
  padding: 0 var(--space-2);
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--st-text-secondary);
  font-size: 11px;
  line-height: 16px;
}

.segmented .btn:hover {
  color: var(--st-text);
  background: transparent;
}

.segmented .btn[data-active="true"] {
  background: var(--st-surface-elevated);
  color: var(--st-text);
  font-weight: 500;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-1);
  height: 28px;
  padding: 0 var(--space-2);
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--st-text-secondary);
  font: inherit;
  font-size: 12px;
  line-height: 16px;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 100ms ease, color 100ms ease;
}

.btn:hover {
  background: var(--st-fill);
  color: var(--st-text);
}

.btn[data-active="true"] {
  background: var(--st-fill-hover);
  color: var(--st-text);
  font-weight: 500;
}

.btn-icon {
  width: 28px;
  padding: 0;
  text-decoration: none;
}

.select-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.select-icon {
  position: absolute;
  left: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  color: var(--st-text-secondary);
  pointer-events: none;
  transition: color 100ms ease;
}

.select-wrap:hover .select-icon,
.select-wrap:has(.select:open) .select-icon {
  color: var(--st-text);
}

.select-wrap[data-has-icon="true"] .select {
  padding-left: 26px;
}

.select-option-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  color: var(--st-text-secondary);
}

.select-swatch {
  display: inline-block;
  width: 12px;
  height: 12px;
  border-radius: 3px;
  border: 1px solid var(--st-border-strong);
  flex-shrink: 0;
}

.select {
  -webkit-appearance: none;
  appearance: none;
  height: 28px;
  padding: 0 var(--space-2);
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--st-text-secondary);
  font: inherit;
  font-size: 12px;
  line-height: 16px;
  cursor: pointer;
  transition: background-color 100ms ease, color 100ms ease;
}

.select:hover {
  background: var(--st-fill);
  color: var(--st-text);
}

.select option {
  background: var(--st-menu-bg);
  color: var(--st-text);
}

@supports (appearance: base-select) {
  .select,
  .select::picker(select) {
    appearance: base-select;
  }

  .select {
    display: inline-flex;
    align-items: center;
  }

  .select:open {
    background: var(--st-fill);
    color: var(--st-text);
  }

  .shell:has(.select:open) .canvas-frame {
    pointer-events: none;
  }

  .select::picker-icon {
    display: none;
  }

  .select::picker(select) {
    margin: var(--space-1) 0;
    padding: var(--space-1);
    border: 1px solid var(--st-border);
    border-radius: calc(var(--radius-sm) + var(--space-1));
    background: var(--st-menu-bg);
    color: var(--st-text);
    box-shadow: var(--st-menu-shadow);
    min-width: max(anchor-size(width), 112px);
  }

  .select optgroup {
    margin: 0;
    padding: 0;
  }

  .select legend {
    padding: 4px var(--space-2) 4px;
    font-size: 10px;
    line-height: 14px;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--st-text-muted);
    user-select: none;
  }

  .select option {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    min-height: 28px;
    padding: 0 var(--space-2);
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--st-text-secondary);
    font-size: 12px;
    line-height: 16px;
    cursor: pointer;
    transition: background-color 100ms ease, color 100ms ease;
  }

  .select option:hover .select-option-icon,
  .select option:checked .select-option-icon,
  .select:not(:has(option:hover)) option:focus-visible .select-option-icon {
    color: var(--st-text);
  }

  .select option:focus {
    outline: none;
  }

  .select option:checked {
    color: var(--st-text);
    font-weight: 500;
  }

  .select option:hover,
  .select:not(:has(option:hover)) option:focus-visible {
    background: var(--st-menu-hover);
    color: var(--st-text);
    outline: none;
  }

  .select option::checkmark {
    content: "";
    order: 1;
    margin-left: auto;
    width: 14px;
    height: 14px;
    flex-shrink: 0;
    background: var(--st-text-secondary);
    -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 6 9 17l-5-5'/%3E%3C/svg%3E") no-repeat center / contain;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 6 9 17l-5-5'/%3E%3C/svg%3E") no-repeat center / contain;
  }
}

.select-chevron {
  position: absolute;
  right: var(--space-1);
  display: inline-flex;
  color: var(--st-text-muted);
  pointer-events: none;
}

.status-pill {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  padding: 0 var(--space-2);
  margin-right: var(--space-1);
  height: 24px;
  border: 0;
  border-radius: var(--radius-sm);
  background: var(--st-fill);
  color: var(--st-text-secondary);
  font: inherit;
  font-size: 11px;
  line-height: 16px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 100ms ease, color 100ms ease;
}

.status-pill:hover {
  background: var(--st-fill-hover);
  color: var(--st-text);
}

.status-pill[data-tone="fail"] {
  background: var(--st-error-bg);
  color: var(--st-error-text);
}

.status-pill[data-tone="fail"]:hover {
  background: var(--st-accent-subtle);
  color: var(--st-error-text);
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: var(--radius-full);
  background: var(--st-text-muted);
  flex-shrink: 0;
}

.status-dot[data-tone="pass"] {
  background: var(--st-pass);
}

.status-dot[data-tone="fail"] {
  background: var(--st-accent);
}

.viewport-readout {
  display: inline-block;
  width: calc(9ch + var(--space-2));
  flex-shrink: 0;
  color: var(--st-text-muted);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  line-height: 16px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  padding: 0 var(--space-1);
}

/* Canvas Area */
.canvas-area {
  grid-column: 2;
  grid-row: 2;
  display: flex;
  align-items: stretch;
  justify-content: center;
  padding: var(--space-4);
  background: var(--st-well);
  overflow: auto;
  min-width: 0;
  min-height: 0;
}

.canvas-area[data-full="true"] {
  padding: 0;
}

.frame-shell {
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: stretch;
  background: #ffffff;
  border: 1px solid var(--st-border);
  border-radius: var(--radius-sm);
  overflow: hidden;
  max-width: 100%;
  max-height: 100%;
}

.canvas-area[data-full="true"] .frame-shell {
  width: 100%;
  height: 100%;
  border: 0;
  border-radius: 0;
}

.canvas-frame {
  display: block;
  border: 0;
  width: 100%;
  height: 100%;
  background: transparent;
  color-scheme: light;
}

.canvas-frame[data-dragging="true"],
.shell:has([popover]:popover-open, [popover][data-open]) .canvas-frame {
  pointer-events: none;
}

.resize-handle {
  position: relative;
  width: 8px;
  cursor: ew-resize;
  background: var(--st-surface);
  border-left: 1px solid var(--st-border);
  flex-shrink: 0;
}

.resize-handle::after {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  width: 2px;
  height: 20px;
  transform: translate(-50%, -50%);
  border-radius: var(--radius-full);
  background: var(--st-border-strong);
}

.resize-handle:hover {
  background: var(--st-fill-hover);
}

.resize-handle:hover::after {
  background: var(--st-accent);
}

.canvas-area[data-full="true"] .resize-handle {
  display: none;
}

/* Inspector */
.inspector {
  grid-column: 3;
  grid-row: 2;
  background: var(--st-surface);
  overflow-y: auto;
  overflow-x: hidden;
  display: flex;
  flex-direction: column;
}

.shell > .inspector {
  border-left: 1px solid var(--st-border);
}

.shell[data-inspector="closed"] .inspector {
  display: none;
}

.panel-section {
  padding: var(--space-3);
  border-bottom: 1px solid var(--st-border);
}

.panel-section:last-child {
  border-bottom: 0;
}

.scene-desc {
  margin: 0;
  color: var(--st-text-secondary);
  font-size: 12px;
  line-height: 18px;
  white-space: pre-wrap;
  word-break: break-word;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 5;
  line-clamp: 5;
  overflow: hidden;
}

.scene-desc[data-expanded="true"] {
  display: block;
  -webkit-line-clamp: unset;
  line-clamp: unset;
  overflow: visible;
}

.scene-desc-toggle {
  margin-top: 4px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--st-text-muted);
  font: inherit;
  font-size: 11px;
  line-height: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: color 100ms ease;
}

.scene-desc-toggle:hover {
  color: var(--st-text);
}

.panel-header {
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-2);
}

.panel-title {
  font-size: 11px;
  line-height: 16px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--st-text-muted);
}

.panel-header .btn {
  height: 24px;
  padding: 0 var(--space-2);
  font-size: 11px;
  line-height: 16px;
}

.panel-header .btn-icon {
  width: 24px;
  padding: 0;
  margin-right: -5px;
}

.controls-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-2);
}

.control-row {
  display: grid;
  grid-template-columns: 80px minmax(0, 1fr);
  align-items: center;
  gap: var(--space-2);
  min-height: 28px;
}

.control-label {
  color: var(--st-text-secondary);
  font-size: 11px;
  line-height: 16px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.control-row .select-wrap {
  width: 100%;
}

.control-row .select {
  width: 100%;
  padding: 0 var(--space-5) 0 var(--space-2);
  background: var(--st-fill);
  color: var(--st-text);
}

.control-row .select:hover {
  background: var(--st-fill-hover);
}

.control-row .select:focus,
.control-row .select:open {
  outline: none;
  background: var(--st-surface-elevated);
  border-color: var(--st-border-strong);
}

.input {
  width: 100%;
  height: 28px;
  padding: 0 var(--space-2);
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  background: var(--st-fill);
  color: var(--st-text);
  font: inherit;
  font-size: 12px;
  line-height: 16px;
  transition: background-color 120ms ease, border-color 120ms ease;
}

.input:hover {
  background: var(--st-fill-hover);
}

.input:focus {
  outline: none;
  background: var(--st-surface-elevated);
  border-color: var(--st-border-strong);
}

.input[type="number"] {
  -moz-appearance: textfield;
  appearance: textfield;
}

.input[type="number"]::-webkit-inner-spin-button,
.input[type="number"]::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.range-group {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  min-width: 0;
}

.range-group .input {
  width: 48px;
  flex-shrink: 0;
  text-align: right;
  font-variant-numeric: tabular-nums;
  padding: 0 var(--space-1);
}

.input-range {
  -webkit-appearance: none;
  appearance: none;
  flex: 1;
  min-width: 0;
  height: 4px;
  border-radius: var(--radius-full);
  background: var(--st-fill-hover);
  cursor: pointer;
}

.input-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 12px;
  height: 12px;
  border-radius: var(--radius-full);
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.18);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.14);
  cursor: pointer;
}

.input-range::-moz-range-thumb {
  width: 12px;
  height: 12px;
  border-radius: var(--radius-full);
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.18);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.14);
  cursor: pointer;
}

.check-row {
  display: grid;
  grid-template-columns: 80px minmax(0, 1fr);
  align-items: center;
  gap: var(--space-2);
  min-height: 28px;
  cursor: pointer;
}

.check-control {
  display: flex;
  justify-content: flex-end;
}

.switch {
  appearance: none;
  position: relative;
  width: 28px;
  height: 16px;
  margin: 0;
  border: 0;
  border-radius: var(--radius-full);
  background: var(--st-border-strong);
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 120ms ease;
}

.switch::after {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: 12px;
  height: 12px;
  border-radius: var(--radius-full);
  background: var(--st-surface-elevated);
  transition: transform 120ms ease;
}

.switch:checked {
  background: var(--st-text);
}

.switch:checked::after {
  transform: translateX(12px);
}

.empty-note {
  color: var(--st-text-muted);
  font-size: 12px;
  line-height: 16px;
  margin: 0;
}

.diag-meta {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.diag-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  min-height: 20px;
  font-size: 11px;
  line-height: 16px;
}

.diag-row-label {
  color: var(--st-text-muted);
}

.diag-row-value {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  line-height: 16px;
  font-variant-numeric: tabular-nums;
  color: var(--st-text-secondary);
}

.diag-error {
  margin-top: var(--space-2);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-sm);
  border: 1px solid var(--st-error-border);
  background: var(--st-error-bg);
  color: var(--st-error-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  line-height: 16px;
  word-break: break-word;
}

.diag-error details {
  margin-top: var(--space-1);
}

.diag-error summary {
  cursor: pointer;
  font-size: 11px;
  line-height: 16px;
  opacity: 0.85;
}

.diag-stack {
  margin: var(--space-1) 0 0;
  white-space: pre-wrap;
  color: var(--st-error-text);
  opacity: 0.85;
  font-size: 11px;
  line-height: 16px;
}

.fatal-error {
  padding: var(--space-5);
  margin: var(--space-5);
  border: 1px solid var(--st-error-border);
  border-radius: var(--radius-md);
  background: var(--st-error-bg);
  color: var(--st-error-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
  line-height: 18px;
  white-space: pre-wrap;
}
`;function a(e){return t(()=>{let t=e.globals$.get().theme;return t===`dark`?`dark`:t===`auto`?e.colorScheme$.get():`light`})}function o(t,a){return e(e=>{let o=e.h(`div`,{attrs:{"data-shell-theme":t.theme},style:{display:`block`,width:t.width??`100%`,...t.height?{height:t.height}:{},border:`1px solid rgba(128, 128, 128, 0.24)`,borderRadius:t.borderRadius??`6px`,overflow:`hidden`}}),s=o.attachShadow({mode:`open`}),c=n(`style`);c.textContent=i;let l=e.h(`div`,{className:`shell-preview`,attrs:{"data-shell-theme":t.theme}});return s.append(c,l),e.use(r(l,a())),o})}export{a as n,o as t};