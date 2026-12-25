// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useEffect, type RefObject } from "react";

/** The most a pull moves the content, neared and never reached. */
const MOST = 96;
/** A wheel this long still has let go. */
const IDLE_MS = 90;
const SETTLE_MS = 420;

const resisted = (pull: number) => (MOST * pull) / (MOST + Math.abs(pull));
const still = () => document.documentElement.getAttribute("data-reduce-motion") === "on";

/** A scroller that gives a little past its ends and settles back, what is in `held` standing still over it; it stops
 * dead for a person who asked for less motion. */
export function useElasticOverscroll(scroller: RefObject<HTMLElement | null>, held: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    let pull = 0;
    let offset = 0;
    let idle = 0;
    let frame = 0;

    // On the scroller, not its children: moved children grow `scrollHeight`, which the thumb is measured from.
    const paint = (value: number) => {
      offset = value;
      el.style.transform = value ? `translate3d(0, ${value}px, 0)` : "";
      // Written on the one element: a custom property on the scroller restyles all it holds, every frame.
      if (held.current) held.current.style.transform = value ? `translate3d(0, ${-value}px, 0)` : "";
    };

    // By frames and not a transition, so what is held stays exact against what moves.
    const settle = () => {
      pull = 0;
      const from = offset;
      if (!from) return;
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / SETTLE_MS);
        paint(from * (1 - t) ** 3);
        frame = t < 1 ? requestAnimationFrame(step) : 0;
      };
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(step);
    };

    const wheel = (e: WheelEvent) => {
      // Content that fits is at both ends at once, where every turn of the wheel would pull.
      if (still() || el.scrollHeight <= el.clientHeight) return;
      const top = el.scrollTop <= 0;
      const bottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
      if (!(top && e.deltaY < 0) && !(bottom && e.deltaY > 0)) {
        if (pull === 0) return;
        window.clearTimeout(idle);
        settle();
        return;
      }
      e.preventDefault();
      cancelAnimationFrame(frame);
      pull -= e.deltaY;
      paint(resisted(pull));
      window.clearTimeout(idle);
      idle = window.setTimeout(settle, IDLE_MS);
    };

    el.addEventListener("wheel", wheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", wheel);
      window.clearTimeout(idle);
      cancelAnimationFrame(frame);
      paint(0);
    };
  }, [scroller, held]);
}
