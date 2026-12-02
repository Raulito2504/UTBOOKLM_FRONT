import type { CSSProperties } from "react";

/*
 * When each part of the landing's scroll scenes plays, as slices of its scene's progress. This file is the
 * only place the timing lives; motion.css only maps a slice to movement.
 *
 * Pinned story: 0 = top of the page, 1 = the last step centred. The scroll spans the hero plus three steps,
 * so the steps sit near 1/3, 2/3 and 1.
 */
const SHEET_RISE = { from: 0.04, to: 0.3 };
const WRITING = { start: 0.3, step: 0.08, length: 0.06 };
const CHECKS = { start: 0.7, step: 0.08, length: 0.04 };
/** The first passage and its check are already in place at rest, so the hero shows a cited answer. */
const SETTLED = { from: -1, to: 0 };
/** Each step's product fragment appears while its step scrolls in (steps centre near 1/3, 2/3 and 1). */
const STEP_FRAGMENTS = { start: 0.2, step: 1 / 3, length: 0.12 };

/*
 * Cover scenes (streak, room): 0 when the section starts entering the screen, 1 a little after its middle
 * (range in motion.css).
 */
const STREAK_DAYS = { start: 0.1, step: 0.13, length: 0.12 };
const BOARD_STROKES = { start: 0, step: 0.09, length: 0.2 };
const BENTO = { flip: { from: 0.3, to: 0.6 }, examChoice: { from: 0.4, to: 0.55 } };

/** A slice of the story progress, published to CSS as `--from` / `--to`. */
export function storySlice(from: number, to: number): CSSProperties {
  return { "--from": from, "--to": to };
}

export function sheetRiseSlice(): CSSProperties {
  return storySlice(SHEET_RISE.from, SHEET_RISE.to);
}

export function passageSlice(index: number): CSSProperties {
  if (index === 0) return storySlice(SETTLED.from, SETTLED.to);
  const from = WRITING.start + (index - 1) * WRITING.step;
  return storySlice(from, from + WRITING.length);
}

export function checkSlice(checkIndex: number): CSSProperties {
  if (checkIndex === 0) return storySlice(SETTLED.from, SETTLED.to);
  const from = CHECKS.start + (checkIndex - 1) * CHECKS.step;
  return storySlice(from, from + CHECKS.length);
}

export function stepFragmentSlice(stepIndex: number): CSSProperties {
  const from = STEP_FRAGMENTS.start + stepIndex * STEP_FRAGMENTS.step;
  return storySlice(from, from + STEP_FRAGMENTS.length);
}

/** Drives the "Revisando fuente N de M" counter: N counts the checks in place, the settled first one included. */
export function sourceCounterTiming(checkCount: number): CSSProperties {
  return {
    "--count-start": CHECKS.start + CHECKS.length - CHECKS.step,
    "--count-step": CHECKS.step,
    "--count-max": checkCount,
  };
}

export function streakDaySlice(dayIndex: number): CSSProperties {
  const from = STREAK_DAYS.start + dayIndex * STREAK_DAYS.step;
  return storySlice(from, from + STREAK_DAYS.length);
}

export function boardStrokeSlice(strokeIndex: number): CSSProperties {
  const from = BOARD_STROKES.start + strokeIndex * BOARD_STROKES.step;
  return storySlice(from, from + BOARD_STROKES.length);
}

export function flashcardFlipSlice(): CSSProperties {
  return storySlice(BENTO.flip.from, BENTO.flip.to);
}

export function examChoiceSlice(): CSSProperties {
  return storySlice(BENTO.examChoice.from, BENTO.examChoice.to);
}
