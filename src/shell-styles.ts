export const SHELL_STYLES = `
:host {
  all: initial;
  display: block;
  width: 100%;
  height: 100vh;
  color: #f4efe9;
  background: #151312;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  font-size: 12px;
  line-height: 1.4;
  -webkit-font-smoothing: antialiased;
}

*, *::before, *::after {
  box-sizing: border-box;
}

.shell {
  display: grid;
  grid-template-columns: 224px minmax(0, 1fr) var(--inspector-width, 268px);
  grid-template-rows: 40px minmax(0, 1fr);
  width: 100%;
  height: 100vh;
  overflow: hidden;
  background: #151312;
}

.shell[data-inspector="closed"] {
  --inspector-width: 0px;
}

.sidebar {
  grid-column: 1;
  grid-row: 1 / 3;
  display: flex;
  flex-direction: column;
  border-right: 1px solid #2a2523;
  background: #181615;
  overflow: hidden;
}

.brand {
  height: 40px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 12px;
  border-bottom: 1px solid #2a2523;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: #fdf9f5;
  flex-shrink: 0;
}

.brand-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  flex-shrink: 0;
}

.brand-mark svg,
.brand svg {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
}

.tree {
  flex: 1;
  overflow-y: auto;
  padding: 8px 6px;
}

.tree-folder {
  margin-bottom: 2px;
}

.tree-folder > summary {
  list-style: none;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;
  color: #a99f96;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  user-select: none;
}

.tree-folder > summary:hover {
  color: #fdf9f5;
}

.tree-folder-items {
  padding-left: 8px;
}

.tree-stage {
  margin: 2px 0;
}

.tree-stage-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 5px 8px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: #dcd4cc;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.tree-stage-btn:hover {
  background: #24201e;
}

.tree-stage-btn[data-active="true"] {
  background: #2b2421;
  color: #fdf9f5;
}

.tree-scenes {
  display: flex;
  flex-direction: column;
  padding-left: 12px;
  margin-top: 2px;
  gap: 1px;
}

.tree-scene-btn {
  width: 100%;
  padding: 4px 8px;
  border: 0;
  border-left: 2px solid transparent;
  border-radius: 0 4px 4px 0;
  background: transparent;
  color: #b4aaa1;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.tree-scene-btn:hover {
  color: #fdf9f5;
  background: #211e1c;
}

.tree-scene-btn[data-active="true"] {
  border-left-color: #fb4a1b;
  background: #261e1c;
  color: #fdf9f5;
  font-weight: 500;
}

.toolbar {
  grid-column: 2 / 4;
  grid-row: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 0 12px;
  border-bottom: 1px solid #2a2523;
  background: #181615;
  min-width: 0;
}

.toolbar-group {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.btn, .select {
  height: 26px;
  padding: 0 8px;
  border: 1px solid #352f2c;
  border-radius: 4px;
  background: #211e1c;
  color: #f4efe9;
  font: inherit;
  cursor: pointer;
}

.btn:hover, .select:hover {
  border-color: #4f4642;
  background: #282422;
}

.btn[data-active="true"] {
  border-color: #fb4a1b;
  background: #361d17;
  color: #fdf9f5;
}

.btn-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
}

.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0 8px;
  height: 26px;
  border: 1px solid #352f2c;
  border-radius: 4px;
  background: #1b1817;
  font-variant-numeric: tabular-nums;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #78706a;
  flex-shrink: 0;
}

.status-dot[data-tone="pass"] {
  background: #22c55e;
}

.status-dot[data-tone="fail"] {
  background: #fb4a1b;
}

.viewport-readout {
  color: #a99f96;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  padding: 0 4px;
}

.canvas-area {
  grid-column: 2;
  grid-row: 2;
  display: flex;
  align-items: stretch;
  justify-content: center;
  padding: 16px;
  background: #11100f;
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
  border: 1px solid #2a2523;
  max-width: 100%;
  max-height: 100%;
}

.canvas-area[data-full="true"] .frame-shell {
  width: 100%;
  height: 100%;
  border: 0;
}

.canvas-frame {
  display: block;
  border: 0;
  width: 100%;
  height: 100%;
  background: transparent;
}

.canvas-frame[data-dragging="true"] {
  pointer-events: none;
}

.resize-handle {
  width: 8px;
  cursor: ew-resize;
  background: #24201e;
  border-left: 1px solid #352f2c;
  flex-shrink: 0;
}

.resize-handle:hover {
  background: #fb4a1b;
}

.canvas-area[data-full="true"] .resize-handle {
  display: none;
}

.inspector {
  grid-column: 3;
  grid-row: 2;
  border-left: 1px solid #2a2523;
  background: #181615;
  overflow-y: auto;
  overflow-x: hidden;
  display: flex;
  flex-direction: column;
}

.shell[data-inspector="closed"] .inspector {
  display: none;
}

.panel-section {
  padding: 12px;
  border-bottom: 1px solid #2a2523;
}

.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.panel-title {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #a99f96;
}

.controls-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
}

.control-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.control-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #dcd4cc;
  font-size: 11px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}

.input {
  width: 100%;
  height: 28px;
  padding: 0 8px;
  border: 1px solid #352f2c;
  border-radius: 4px;
  background: #12100f;
  color: #fdf9f5;
  font: inherit;
}

.input-range {
  width: 100%;
  accent-color: #fb4a1b;
}

.check-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.check-row input[type="checkbox"] {
  accent-color: #fb4a1b;
  width: 15px;
  height: 15px;
}

.empty-note {
  color: #827870;
  margin: 0;
}

.diag-meta {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
}

.diag-error {
  margin-top: 8px;
  padding: 8px;
  border-radius: 4px;
  border: 1px solid #6b2417;
  background: #271310;
  color: #ffd5cc;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  word-break: break-word;
}

.diag-stack {
  margin-top: 6px;
  white-space: pre-wrap;
  color: #f3b5a7;
  font-size: 10px;
}

.fatal-error {
  padding: 24px;
  margin: 24px;
  border: 1px solid #fb4a1b;
  border-radius: 6px;
  background: #271310;
  color: #ffd5cc;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  white-space: pre-wrap;
}
`;
