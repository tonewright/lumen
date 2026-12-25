// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import type { ReactNode } from "react";
import { classes, modified } from "./classes.js";

/** A column of `Setting`s, ruled between. */
export function SettingList({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={classes("lm-settinglist", className)}>{children}</div>;
}

/** What a setting is, what it does, and its control: beside it, or under it with `stack`. */
export function Setting({ label, hint, control, stack, className }: { label: ReactNode; hint?: ReactNode; control: ReactNode; stack?: boolean; className?: string }) {
  return (
    <div className={modified("lm-setting", { stack }, className)}>
      <div>
        <div className="lm-setting__label">{label}</div>
        {hint && <div className="lm-setting__hint">{hint}</div>}
      </div>
      <div className="lm-setting__control">{control}</div>
    </div>
  );
}
