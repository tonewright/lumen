// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import type { CSSProperties, ReactNode } from "react";
import { classes } from "./classes.js";
import { Kbd } from "./Marks.js";

/** A column of tools floating beside a canvas. `quiet` holds it back until it is pointed at. */
export function ToolRail({ label, quiet, className, children }: { label: string; quiet?: boolean; className?: string; children: ReactNode }) {
  return (
    <div role="toolbar" aria-orientation="vertical" aria-label={label} className={classes("lm-toolrail", "lm-glass", className)} data-quiet={quiet || undefined}>
      {children}
    </div>
  );
}

export interface RailToolProps {
  label: string;
  /** Its key, as it is printed. */
  keys?: string;
  /** What it does, after its name. */
  title?: string;
  /** Whether it is the tool in hand; left out for a button that is an action. */
  pressed?: boolean;
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
}

/** A tool of a rail, its name, its key and what it does beside it at once, as a rail is read by sweeping down it. */
export function RailTool({ label, keys, title, pressed, onClick, disabled, children }: RailToolProps) {
  return (
    <span className="lm-toolrail__slot">
      <button type="button" className="lm-toolrail__tool" aria-label={label} aria-pressed={pressed} onClick={onClick} disabled={disabled}>
        {children}
      </button>
      <span role="tooltip" className="lm-toolrail__tip">
        <span>{label}</span>
        {keys && <Kbd>{keys}</Kbd>}
        {title && <span className="lm-toolrail__says">{title}</span>}
      </span>
    </span>
  );
}

/** The line between two groups of a rail. */
export function RailGap() {
  return <span className="lm-toolrail__gap" aria-hidden="true" />;
}

/** What a tool lays, a colour or any CSS image, shown in the well (`lm-well`) at a rail's foot. */
export function WellFill({ fill }: { fill: string }) {
  return <span className="lm-well__fill" style={{ "--lm-well": fill } as CSSProperties} />;
}
