// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import type { ComponentType, SVGProps } from "react";
import { ChevronLeft, ChevronRight, Eye, EyeOff } from "lucide-react";
import { classes } from "./classes.js";

/** What draws a glyph: a component that takes an `<svg>`'s props, as Lucide's do. */
export type Drawing = ComponentType<SVGProps<SVGSVGElement>>;

export interface GlyphProps {
  /** Its side in pixels, 16 where none is given. */
  size?: number;
  className?: string;
}

/** A glyph in the look's stroke and the colour of the text it stands in, hidden from a screen reader. */
export function glyph(Drawn: Drawing) {
  return function Glyph({ size = 16, className }: GlyphProps) {
    return <Drawn width={size} height={size} className={classes("lm-glyph", className)} aria-hidden="true" focusable="false" />;
  };
}

export const IconChevronLeft = glyph(ChevronLeft);
export const IconChevronRight = glyph(ChevronRight);
export const IconEye = glyph(Eye);
export const IconEyeOff = glyph(EyeOff);
