import { view } from "@embra/dom";
import { derived, writable } from "@embra/reactivity";
import { ctrl, defineStage } from "@embra/stage";
import { ControlsPanel } from "../../src/shell/controls-panel.view";
import { SceneNotes } from "../../src/shell/scene-notes.view";
import type { ControlSchema } from "../../src/types";
import { resolvePreviewTheme, ShellPreview } from "./preview-host.view";

const PRESETS = {
  short: "Interactive sidebar wired to controls and top-bar theme switching.",
  "five-lines":
    "Line 1: exact 5-line threshold.\nLine 2: should not clamp.\nLine 3: no toggle rendered.\nLine 4: keeps controls steady.\nLine 5: final visible line.",
  long: [
    "Verifies edge-case behavior across themes, focus management, and keyboard shortcuts.",
    "",
    "Checklist:",
    "1. Clamps to 5 lines (90px) by default so Controls remain immediately reachable.",
    "2. Clicking Show more expands inline without losing text selection capability.",
    "3. Switching scenes automatically resets the expanded state back to collapsed.",
  ].join("\n"),
  unbreakable:
    "Repro link: https://example.com/stages/components/extremely-long-segment-without-spaces-for-word-break-verification?stage=shell/scene-notes&scene=Playground&g.theme=dark&c.preset=unbreakable\n\nLong identifiers such as EMBRA_STAGE_VERY_LONG_CONTINUOUS_TOKEN_WITHOUT_BREAKS must wrap inside the 268px inspector rail without causing horizontal overflow.",
} as const;

type PresetKey = keyof typeof PRESETS;

const MOCK_CONTROLS: ControlSchema = {
  label: { kind: "text", initial: "Save" },
  disabled: { kind: "bool", initial: false },
};

function makeStaticNotes(theme: "light" | "dark", text: string, withControls = false) {
  return ShellPreview({ theme, width: "268px" }, () =>
    view((s) => {
      const description$ = s.use(writable(text));
      if (!withControls) {
        return s.h(SceneNotes({ description$ }));
      }
      const schema$ = s.use(writable(MOCK_CONTROLS));
      const values$ = s.use(writable<Readonly<Record<string, unknown>>>({ label: "Save", disabled: false }));
      return s.h(
        "div",
        { className: "inspector" },
        s.h(SceneNotes({ description$ })),
        s.h(
          ControlsPanel({
            schema$,
            values$,
            onPatch: (patch) => {
              values$.set(patch === null ? { label: "Save", disabled: false } : { ...values$.get(), ...patch });
            },
          }),
        ),
      );
    }),
  );
}

export default defineStage({
  title: "Shell/SceneNotes",
  description:
    "Inspector top note block displaying optional scene-level context. Clamps silently at 5 lines and only reveals an expand toggle when content actually overflows.",
  layout: "centered",
  scenes: {
    Overview: {
      description:
        "2×2 matrix covering short text, exact 5-line boundary, multi-paragraph overflow, and dark unbreakable tokens.",
      render: () =>
        view((s) =>
          s.h(
            "div",
            {
              style: {
                display: "grid",
                gridTemplateColumns: "repeat(2, 268px)",
                gap: "16px",
                alignItems: "start",
              },
            },
            s.h(makeStaticNotes("light", PRESETS.short)),
            s.h(makeStaticNotes("light", PRESETS["five-lines"])),
            s.h(makeStaticNotes("light", PRESETS.long, true)),
            s.h(makeStaticNotes("dark", PRESETS.unbreakable, true)),
          ),
        ),
    },

    Playground: {
      description: PRESETS.long,
      layout: "padded",
      viewport: { width: 300, height: 480 },
      controls: {
        preset: ctrl.select(["short", "five-lines", "long", "unbreakable"] as const, "long"),
        customText: ctrl.text(""),
      },
      render: (controls, ctx) =>
        view((s) => {
          const description$ = derived([controls.preset, controls.customText], (preset, custom) =>
            custom.trim() ? custom : PRESETS[preset as PresetKey],
          );
          const schema$ = s.use(writable(MOCK_CONTROLS));
          const values$ = s.use(writable<Readonly<Record<string, unknown>>>({ label: "Save", disabled: false }));
          return s.h(
            ShellPreview({ theme: resolvePreviewTheme(ctx), width: "100%" }, () =>
              view((vs) =>
                vs.h(
                  "div",
                  { className: "inspector" },
                  vs.h(SceneNotes({ description$ })),
                  vs.h(
                    ControlsPanel({
                      schema$,
                      values$,
                      onPatch: (patch) => {
                        values$.set(
                          patch === null ? { label: "Save", disabled: false } : { ...values$.get(), ...patch },
                        );
                      },
                    }),
                  ),
                ),
              ),
            ),
          );
        }),
    },
  },
});
