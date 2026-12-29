// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

/** The least pixels in which a name cut short still says something. */
const LEAST = 72;

/** The parts from `from` up to `to` have no room. The one at `to` is cut to `cut` pixels, or keeps its own width if that is 0. */
export interface Fitted {
  from: number;
  to: number;
  cut: number;
}

/**
 * Which parts of a trail fit in `space`, by their widths and that of the button in the place of others. The last one does before
 * all, then the first, then those nearest to the last.
 */
export function fitted(widths: readonly number[], more: number, space: number): Fitted {
  // Browsers round widths, each its own way.
  if (widths.reduce((sum, width) => sum + width, 0) <= space + 0.5) return { from: 0, to: 0, cut: 0 };
  let to = widths.length - 1;
  let left = space - (to > 0 ? more : 0) - widths[to];
  if (left < 0) return { from: 0, to, cut: Math.max(1, Math.floor(left + widths[to])) };
  const from = widths[0] <= left ? 1 : 0;
  if (from) left -= widths[0];
  while (to > from && widths[to - 1] <= left) left -= widths[--to];
  // One alone needs no button.
  if (to - from === 1) left += more;
  return to > from && left >= LEAST ? { from, to: to - 1, cut: Math.floor(left) } : { from, to, cut: 0 };
}
