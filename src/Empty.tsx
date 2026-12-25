// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import type { HTMLAttributes, ReactNode } from "react";
import { classes } from "./classes.js";

/** What stands on a page that has nothing to show, and the way out of it. */
export function Empty({ title, body, art, actions, className, ...rest }: HTMLAttributes<HTMLDivElement> & { title: string; body?: ReactNode; art?: ReactNode; actions?: ReactNode }) {
  return (
    <div {...rest} className={classes("lm-empty", className)}>
      {art && <div className="lm-empty__art">{art}</div>}
      <h2 className="lm-empty__title">{title}</h2>
      {body && <p className="lm-empty__body">{body}</p>}
      {actions && <div className="lm-empty__actions">{actions}</div>}
    </div>
  );
}
