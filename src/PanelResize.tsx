// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useLayoutEffect, useRef, type PointerEvent } from "react";

/** Width and bounds in CSS pixels. A drag previews locally and commits on release. */
export interface PanelResize {
  label: string;
  title?: string;
  width: number;
  min: number;
  max: number;
  onChange: (width: number) => void;
  onReset: () => void;
}

type Grip = PanelResize & { dock: "start" | "end"; preview: (width?: number) => void };

// Eight CSS pixels per key, or one for precision with Shift.
const STEP = 8;

export function Divider({ label, title, dock, width, min, max, preview, onChange, onReset }: Grip) {
  const drag = useRef<{ id: number; x: number; from: number; sign: number } | null>(null);
  // Responsive layouts can remove the divider before lostpointercapture fires.
  useLayoutEffect(() => () => { if (drag.current) preview(); }, [preview]);
  const fit = (value: number) => Math.round(Math.max(min, Math.min(max, value)));
  const direction = (element: HTMLElement) => {
    const inline = getComputedStyle(element).direction === "rtl" ? -1 : 1;
    return dock === "start" ? inline : -inline;
  };
  function cancel() {
    drag.current = null;
    preview();
  }
  function move(e: PointerEvent, commit: boolean) {
    const start = drag.current;
    if (!start || start.id !== e.pointerId) return;
    const next = fit(start.from + start.sign * (e.clientX - start.x));
    if (commit) {
      cancel();
      if (next !== start.from) onChange(next);
    } else preview(next);
  }
  return (
    <div
      role="separator" aria-orientation="vertical" aria-label={label} title={title}
      aria-valuenow={width} aria-valuemin={min} aria-valuemax={max}
      tabIndex={0} className="lm-panel-divider"
      onPointerDown={(e) => {
        if (e.button !== 0 || drag.current) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        e.currentTarget.focus({ preventScroll: true });
        drag.current = { id: e.pointerId, x: e.clientX, from: width, sign: direction(e.currentTarget) };
        e.preventDefault();
      }}
      onPointerMove={(e) => move(e, false)}
      onPointerUp={(e) => move(e, true)}
      onLostPointerCapture={(e) => { if (drag.current?.id === e.pointerId) cancel(); }}
      onPointerCancel={(e) => { if (drag.current?.id === e.pointerId) cancel(); }}
      onDoubleClick={onReset}
      onKeyDown={(e) => {
        if (drag.current) {
          if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); cancel(); }
          return;
        }
        if (e.altKey || e.ctrlKey || e.metaKey) return;
        const step = direction(e.currentTarget) * (e.shiftKey ? 1 : STEP);
        switch (e.key) {
          case "ArrowLeft": onChange(fit(width - step)); break;
          case "ArrowRight": onChange(fit(width + step)); break;
          case "Home": onChange(min); break;
          case "End": onChange(max); break;
          case "Enter": onReset(); break;
          default: return;
        }
        e.preventDefault();
        e.stopPropagation();
      }}
    />
  );
}
