// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import type { HTMLAttributes } from "react";
import { classes } from "./classes.js";

/** A state light. Its colour is what its caller sets; hidden from a screen reader unless it is given a role. */
export function Dot({ className, ...rest }: HTMLAttributes<HTMLSpanElement>) {
  return <span {...rest} aria-hidden={rest.role ? undefined : true} className={classes("lm-dot", className)} />;
}

/** A key of the keyboard, named. */
export function Kbd({ className, ...rest }: HTMLAttributes<HTMLElement>) {
  return <kbd {...rest} className={classes("lm-kbd", className)} />;
}
