// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useCallback, useEffect, useRef, type PointerEvent, type RefObject } from "react";

/** The least a thumb may be and still be grabbed. */
const LEAST = 28;
/** From the scroller's top and bottom. */
const INSET = 4;
/** How long the thumb stays after the last scroll. */
const LINGER_MS = 900;

const thumbOf = (el: HTMLElement) => {
  const overflow = el.scrollHeight - el.clientHeight;
  const track = el.clientHeight - INSET * 2;
  const height = Math.max(LEAST, (el.clientHeight / el.scrollHeight) * track);
  return { overflow, height, travel: track - height };
};

/** The thumb of a scroller: its size and place written straight to the DOM, so no scroll renders anything. */
export function useOverlayScroll(scroller: RefObject<HTMLElement | null>) {
  const thumb = useRef<HTMLDivElement | null>(null);
  const frame = useRef(0);
  const idle = useRef(0);

  const measure = useCallback(() => {
    const el = scroller.current;
    const bar = thumb.current;
    if (!el || !bar) return;
    // All read before anything is written: a read after a write lays the page out again.
    const { overflow, height, travel } = thumbOf(el);
    const top = el.scrollTop;
    el.dataset.overflowing = overflow > 1 ? "true" : "false";
    if (overflow <= 1) return;
    bar.style.setProperty("--lm-scroll-h", `${height}px`);
    bar.style.setProperty("--lm-scroll-t", `${INSET + (top / overflow) * travel}px`);
  }, [scroller]);

  const schedule = useCallback(() => {
    frame.current ||= requestAnimationFrame(() => {
      frame.current = 0;
      measure();
    });
  }, [measure]);

  const scrolled = useCallback(() => {
    schedule();
    const el = scroller.current;
    if (!el) return;
    el.dataset.scrolling = "true";
    window.clearTimeout(idle.current);
    idle.current = window.setTimeout(() => (el.dataset.scrolling = "false"), LINGER_MS);
  }, [schedule, scroller]);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    measure();
    const sizes = new ResizeObserver(schedule);
    sizes.observe(el);
    // Its children too, and again as they change: the scroller's own box stays as it is while its content grows.
    const watch = () => {
      for (const child of el.children) sizes.observe(child);
      schedule();
    };
    watch();
    const children = new MutationObserver(watch);
    children.observe(el, { childList: true });
    return () => {
      children.disconnect();
      sizes.disconnect();
      cancelAnimationFrame(frame.current);
      frame.current = 0;
      window.clearTimeout(idle.current);
    };
  }, [measure, schedule, scroller]);

  const grab = useCallback((e: PointerEvent) => {
    const el = scroller.current;
    const bar = thumb.current;
    if (!el || !bar) return;
    e.preventDefault();
    e.stopPropagation();
    bar.setPointerCapture(e.pointerId);
    bar.dataset.dragging = "true";
    const from = { y: e.clientY, top: el.scrollTop };
    const { overflow, travel } = thumbOf(el);

    const move = (now: globalThis.PointerEvent) => {
      if (travel > 0) el.scrollTop = from.top + ((now.clientY - from.y) / travel) * overflow;
    };
    const drop = () => {
      bar.dataset.dragging = "false";
      bar.removeEventListener("pointermove", move);
      bar.removeEventListener("pointerup", drop);
      bar.removeEventListener("pointercancel", drop);
    };
    bar.addEventListener("pointermove", move);
    bar.addEventListener("pointerup", drop);
    bar.addEventListener("pointercancel", drop);
  }, [scroller]);

  return { thumb, scrolled, grab };
}
