// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import type { ReactNode } from "react";
import { classes } from "./classes.js";

/** What a screen reader calls each light; `restore` is the zoom of a maximised window. */
export interface TrafficLabels {
  close: string;
  minimize: string;
  zoom: string;
  restore: string;
}

export interface TrafficLightsProps {
  onClose: () => void;
  onMinimize: () => void;
  onZoom: () => void;
  maximized?: boolean;
  labels: TrafficLabels;
  className?: string;
}

/** A Mac's window controls, for a window that draws its own frame. */
export function TrafficLights({ onClose, onMinimize, onZoom, maximized, labels, className }: TrafficLightsProps) {
  return (
    <div className={classes("lm-traffic", className)}>
      <Light kind="close" label={labels.close} onClick={onClose}>
        <path {...STROKE} d="M2 2l4 4M6 2L2 6" />
      </Light>
      <Light kind="min" label={labels.minimize} onClick={onMinimize}>
        <path {...STROKE} d="M1.6 4h4.8" />
      </Light>
      <Light kind="zoom" label={maximized ? labels.restore : labels.zoom} onClick={onZoom}>
        <path fill="currentColor" d={maximized ? "M1.2 3.6h3V0.6L3 1.8 2.4 1.2 1.8 1.8 2.4 2.4z" : "M2 1.4h4.6V6L5.2 4.6 3.4 2.8z"} />
        <path fill="currentColor" d={maximized ? "M6.8 4.4h-3v3L5 6.2l0.6 0.6 0.6-0.6L5.6 5.6z" : "M6 6.6H1.4V2L2.8 3.4l1.8 1.8z"} />
      </Light>
    </div>
  );
}

const STROKE = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round" } as const;

function Light({ kind, label, onClick, children }: { kind: "close" | "min" | "zoom"; label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" className={`lm-traffic__light lm-traffic__light--${kind}`} onClick={onClick} aria-label={label}>
      <svg className="lm-traffic__glyph" viewBox="0 0 8 8" aria-hidden="true" focusable="false">
        {children}
      </svg>
    </button>
  );
}
