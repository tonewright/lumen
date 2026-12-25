// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { forwardRef, type ButtonHTMLAttributes } from "react";
import { modified } from "./classes.js";

export interface ActionChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: "accent" | "danger" | "quiet";
}

/** A button among the sliders of a bar, naming what it opens or acts on. */
export const ActionChip = forwardRef<HTMLButtonElement, ActionChipProps>(function ActionChip({ tone, className, ...rest }, ref) {
  return <button {...rest} ref={ref} type="button" className={modified("lm-chip", tone ? { [tone]: true } : {}, className)} />;
});
