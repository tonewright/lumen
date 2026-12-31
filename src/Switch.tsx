// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { Switch as AriaSwitch } from "react-aria-components";
import { classes } from "./classes.js";

interface SwitchProps {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
  /** Draw the name beside the switch and let a press anywhere on the row turn it. */
  showLabel?: boolean;
  disabled?: boolean;
  className?: string;
}

/** On or off, taking effect as it is pressed. The name is read out even when hidden. */
export function Switch({ checked, onChange, label, showLabel, disabled, className }: SwitchProps) {
  return (
    <AriaSwitch isSelected={checked} onChange={onChange} isDisabled={disabled} aria-label={label}
      className={classes(showLabel ? "lm-switch-row" : "lm-switch", className)}>
      {showLabel && <>
        <span>{label}</span>
        <span aria-hidden="true" className="lm-switch" data-selected={checked || undefined} />
      </>}
    </AriaSwitch>
  );
}
