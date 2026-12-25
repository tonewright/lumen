// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import type { ReactNode } from "react";
import { Checkbox as AriaCheckbox, Radio as AriaRadio, RadioGroup as AriaRadioGroup } from "react-aria-components";
import { classes } from "./classes.js";

export type CheckboxProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** Neither on nor off: a parent whose children differ. */
  indeterminate?: boolean;
  disabled?: boolean;
  className?: string;
} & ({ children: ReactNode; ariaLabel?: never } | { children?: undefined; ariaLabel: string });

/** One thing taken or not, with its label, or named by `ariaLabel` where the row it stands in is the label. */
export function Checkbox({ checked, onChange, indeterminate, disabled, children, ariaLabel, className }: CheckboxProps) {
  return (
    <AriaCheckbox isSelected={checked} onChange={onChange} isIndeterminate={indeterminate} isDisabled={disabled} aria-label={ariaLabel} className={classes("lm-choice", children === undefined && "lm-choice--bare", className)}>
      <span className="lm-check" aria-hidden="true" />
      {children !== undefined && <span className="lm-choice__label">{children}</span>}
    </AriaCheckbox>
  );
}

/** One of several, all in sight: its rows are `Radio`s, and the arrow keys move between them. */
export function RadioGroup<T extends string>({ ariaLabel, value, onChange, children, className }: { ariaLabel: string; value?: T; onChange?: (value: T) => void; children: ReactNode; className?: string }) {
  return (
    <AriaRadioGroup value={value} onChange={(next) => onChange?.(next as T)} aria-label={ariaLabel} className={classes("lm-choicelist", className)}>
      {children}
    </AriaRadioGroup>
  );
}

/** A row of a `RadioGroup`: its mark, then whatever the host puts in it. */
export function Radio({ value, disabled, children, className }: { value: string; disabled?: boolean; children: ReactNode; className?: string }) {
  return (
    <AriaRadio value={value} isDisabled={disabled} className={classes("lm-choice", className)}>
      <span className="lm-radio" aria-hidden="true" />
      {children}
    </AriaRadio>
  );
}
