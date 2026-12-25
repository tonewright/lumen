// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { Switch as AriaSwitch } from "react-aria-components";
import { classes } from "./classes.js";

/** On or off, taking effect as it is pressed. `label` is read out and not drawn. */
export function Switch({ checked, onChange, label, disabled, className }: { checked: boolean; onChange: (value: boolean) => void; label: string; disabled?: boolean; className?: string }) {
  return <AriaSwitch isSelected={checked} onChange={onChange} isDisabled={disabled} aria-label={label} className={classes("lm-switch", className)} />;
}
