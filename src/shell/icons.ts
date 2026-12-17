import { svg } from "@embra/dom";

function icon(...children: SVGElement[]): SVGElement {
  return svg(
    "svg",
    {
      viewBox: "0 0 24 24",
      width: "14",
      height: "14",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "1.75",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true",
    },
    ...children,
  );
}

// Lucide: search
export function searchIcon(): SVGElement {
  return icon(svg("circle", { cx: "11", cy: "11", r: "8" }), svg("path", { d: "m21 21-4.3-4.3" }));
}

// Lucide: chevron-down
export function chevronDownIcon(): SVGElement {
  return icon(svg("path", { d: "m6 9 6 6 6-6" }));
}

// Lucide: sun
export function sunIcon(): SVGElement {
  return icon(
    svg("circle", { cx: "12", cy: "12", r: "4" }),
    svg("path", { d: "M12 2v2" }),
    svg("path", { d: "M12 20v2" }),
    svg("path", { d: "m4.93 4.93 1.41 1.41" }),
    svg("path", { d: "m17.66 17.66 1.41 1.41" }),
    svg("path", { d: "M2 12h2" }),
    svg("path", { d: "M20 12h2" }),
    svg("path", { d: "m6.34 17.66-1.41 1.41" }),
    svg("path", { d: "m19.07 4.93-1.41 1.41" }),
  );
}

// Lucide: moon
export function moonIcon(): SVGElement {
  return icon(svg("path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" }));
}

// Lucide: arrow-up-right
export function externalLinkIcon(): SVGElement {
  return icon(svg("path", { d: "M7 7h10v10" }), svg("path", { d: "M7 17 17 7" }));
}

// Lucide: panel-right
export function panelRightIcon(): SVGElement {
  return icon(svg("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }), svg("path", { d: "M15 3v18" }));
}

// Lucide: copy
export function copyIcon(): SVGElement {
  return icon(
    svg("rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }),
    svg("path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }),
  );
}

// Lucide: check
export function checkIcon(): SVGElement {
  return icon(svg("path", { d: "M20 6 9 17l-5-5" }));
}

// Lucide: play
export function mountIcon(): SVGElement {
  return icon(svg("polygon", { points: "6 3 20 12 6 21 6 3" }));
}

// Lucide: power
export function unmountIcon(): SVGElement {
  return icon(svg("path", { d: "M12 2v10" }), svg("path", { d: "M18.4 6.6a9 9 0 1 1-12.77.04" }));
}
