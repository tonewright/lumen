// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useRef, type KeyboardEvent, type PointerEvent } from "react";

/** The pixels a drag takes from `min` to `max`. */
const SPAN = 200;

export interface ScrubValueProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format: (value: number) => string;
  onChange: (value: number) => void;
  /** Hears a drag that moved it let go, and each key. */
  onChangeEnd?: (value: number) => void;
}

/** A value named and read on one line, dragged across or stepped by the arrow keys: for a bar with no room for a track. */
export function ScrubValue({ label, value, min, max, step, format, onChange, onChangeEnd }: ScrubValueProps) {
  const held = useRef<{ x: number; from: number; now: number; moved: boolean } | null>(null);
  const fit = (v: number) => Math.min(max, Math.max(min, Math.round(v / step) * step));

  const move = (e: PointerEvent) => {
    const drag = held.current;
    if (!drag) return;
    const now = fit(drag.from + ((e.clientX - drag.x) / SPAN) * (max - min));
    if (now === drag.now) return;
    drag.now = now;
    drag.moved = true;
    onChange(now);
  };
  const end = () => {
    if (held.current?.moved) onChangeEnd?.(held.current.now);
    held.current = null;
  };
  const press = (e: KeyboardEvent) => {
    const by = e.key === "ArrowRight" || e.key === "ArrowUp" ? step : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -step : 0;
    if (!by) return;
    e.preventDefault();
    const next = fit(value + by * (e.shiftKey ? 10 : 1));
    onChange(next);
    onChangeEnd?.(next);
  };

  return (
    <span
      className="lm-scrub"
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={format(value)}
      onPointerDown={(e) => {
        held.current = { x: e.clientX, from: value, now: value, moved: false };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={move}
      onPointerUp={end}
      onPointerCancel={end}
      onKeyDown={press}
    >
      <span className="lm-scrub__label">{label}</span>
      <span className="lm-scrub__value lm-tnum">{format(value)}</span>
    </span>
  );
}
