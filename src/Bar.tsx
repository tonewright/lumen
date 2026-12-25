// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import type { CSSProperties, ReactNode } from "react";
import { classes } from "./classes.js";

/** The settings of the tool in hand, in one row floating over a canvas. */
export function ToolBar({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <div role="toolbar" aria-label={label} className={classes("lm-toolbar", "lm-glass", className)}>
      {children}
    </div>
  );
}

/** The tool a bar sets, at its start. */
export function ToolName({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <span className="lm-toolbar__name">
      {icon}
      {children}
    </span>
  );
}

/** The line between two groups of a bar. */
export function ToolBarGap() {
  return <span className="lm-toolbar__gap" aria-hidden="true" />;
}

export interface BarButtonProps {
  label: string;
  title?: string;
  onClick?: () => void;
  pressed?: boolean;
  disabled?: boolean;
  small?: boolean;
  children: ReactNode;
}

/** A glyph alone, in the square a bar or a panel's head has room for. */
export function BarButton({ label, title = label, onClick, pressed, disabled, small, children }: BarButtonProps) {
  return (
    <button type="button" className="lm-barbtn" data-small={small || undefined} aria-label={label} title={title} aria-pressed={pressed} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}

/** A colour of a bar, `#rrggbb`, set in the system's own picker. */
export function SwatchInput({ label, value, onChange }: { label: string; value: string; onChange: (hex: string) => void }) {
  return (
    <label className="lm-swatchinput" title={label}>
      <span className="lm-swatchinput__label">{label}</span>
      <span className="lm-swatchinput__well" style={{ "--lm-swatch": value } as CSSProperties}>
        <input type="color" aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} />
      </span>
    </label>
  );
}
