// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { modified } from "./classes.js";

/** `accent` is a surface's one primary action, `quiet-accent` a chosen or lesser one, `danger` one that cannot be
 * undone, `danger-fill` the same where a question asks whether to, `on-media` one standing on a picture, `glass` one
 * standing on a picture that may be light. */
export type ButtonVariant = "plain" | "accent" | "quiet-accent" | "danger" | "danger-fill" | "on-media" | "glass";

export interface ButtonRecipe {
  variant?: ButtonVariant;
  size?: "sm" | "md";
  /** A glyph alone, in a square: it needs an `aria-label`. */
  icon?: boolean;
  className?: string;
}

/** The classes a `Button` of these props wears, for an element that cannot be one. */
export function buttonClass({ variant = "plain", size = "md", icon, className }: ButtonRecipe): string {
  return modified("lm-btn", { icon, sm: size === "sm", [variant]: variant !== "plain" }, className);
}

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type">, ButtonRecipe {
  /** Whether a toggle is on; left out for a button that is no toggle. */
  on?: boolean;
  /** Before the label. */
  leading?: ReactNode;
}

/** The one button. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button({ variant, size, icon, on, leading, className, children, ...rest }, ref) {
  return (
    <button {...rest} ref={ref} type="button" data-on={on || undefined} aria-pressed={on ?? rest["aria-pressed"]} className={buttonClass({ variant, size, icon, className })}>
      {leading}
      {children}
    </button>
  );
});
