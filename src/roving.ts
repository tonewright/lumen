// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import type { KeyboardEvent } from "react";

/** The one of a radio group's buttons Tab stops at: the chosen one, else the first. */
export function stopOf(chosen: number): number {
  return Math.max(chosen, 0);
}

/** An arrow key pressed on button `at` of `count` side by side: the next is chosen and takes the focus, wrapping at the ends. `flat` leaves Up and Down to the page. */
export function rove(e: KeyboardEvent<HTMLElement>, at: number, count: number, choose: (at: number) => void, flat = false): void {
  const by = e.key === "ArrowRight" || (e.key === "ArrowDown" && !flat) ? 1 : e.key === "ArrowLeft" || (e.key === "ArrowUp" && !flat) ? -1 : 0;
  if (!by) return;
  e.preventDefault();
  const next = (at + by + count) % count;
  choose(next);
  e.currentTarget.parentElement?.querySelectorAll<HTMLElement>(":scope > button")[next]?.focus();
}
