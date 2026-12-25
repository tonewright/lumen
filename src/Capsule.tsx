// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode, type Ref } from "react";
import { classes } from "./classes.js";

export interface CapsuleItem<T extends string> {
  id: T;
  label: ReactNode;
  /** Its name, where the label is a glyph. */
  ariaLabel?: string;
  title?: string;
}

export interface CapsuleProps<T extends string> {
  items: readonly CapsuleItem<T>[];
  /** None where nothing is chosen yet. */
  active: T | null;
  onSelect: (id: T) => void;
  ariaLabel: string;
  /** Places to go rather than a value to choose: a landmark whose current item is the page. */
  nav?: boolean;
  /** Sunk into a bar or a panel, which is glass already. */
  inset?: boolean;
  className?: string;
}

/** One of a few, as a plate that moves behind the labels. */
export function Capsule<T extends string>({ items, active, onSelect, ariaLabel, nav, inset, className }: CapsuleProps<T>) {
  const ref = useRef<HTMLElement | null>(null);
  const [plate, setPlate] = useState<{ x: number; w: number } | null>(null);

  const measure = useCallback(() => {
    const root = ref.current;
    const on = root?.querySelector<HTMLElement>('[aria-current="page"], [aria-checked="true"]');
    setPlate(root && on ? { x: on.offsetLeft - root.clientLeft, w: on.offsetWidth } : null);
  }, []);

  useLayoutEffect(measure, [measure, active, items]);

  // A face that loads late changes every label's width.
  useEffect(() => {
    if (!ref.current || typeof ResizeObserver === "undefined") return;
    const watch = new ResizeObserver(measure);
    watch.observe(ref.current);
    return () => watch.disconnect();
  }, [measure]);

  const step = (e: KeyboardEvent) => {
    const by = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!by) return;
    e.preventDefault();
    const at = items.findIndex((item) => item.id === active);
    onSelect(items[(at + by + items.length) % items.length].id);
  };

  const Frame = nav ? "nav" : "div";
  return (
    <Frame ref={ref as Ref<HTMLDivElement>} className={classes("lm-capsule", inset ? "lm-capsule--inset" : "lm-capsule--float", className)} role={nav ? undefined : "radiogroup"} aria-label={ariaLabel} onKeyDown={step}>
      {plate && <span className="lm-capsule__thumb" aria-hidden="true" style={{ "--lm-plate-x": `${plate.x}px`, "--lm-plate-w": `${plate.w}px` } as CSSProperties} />}
      {items.map((item) => {
        const current = item.id === active;
        return (
          <button
            key={item.id}
            type="button"
            className="lm-capsule__item"
            role={nav ? undefined : "radio"}
            aria-label={item.ariaLabel}
            title={item.title}
            aria-checked={nav ? undefined : current}
            aria-current={nav && current ? "page" : undefined}
            tabIndex={current || (active === null && item === items[0]) ? 0 : -1}
            onClick={() => onSelect(item.id)}
          >
            {item.label}
          </button>
        );
      })}
    </Frame>
  );
}
