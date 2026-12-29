// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { Button, ListBox, ListBoxItem, Popover, Select as AriaSelect, SelectValue } from "react-aria-components";
import { Check, ChevronDown } from "lucide-react";
import { classes } from "./classes.js";
import { glyph } from "./glyph.js";

const Tick = glyph(Check);
const Down = glyph(ChevronDown);

interface SelectProps<T extends string> {
  /** The control's name, also shown when no option matches. */
  ariaLabel: string;
  /** A stable key and the words shown for each choice. */
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  disabled?: boolean;
  className?: string;
}

/** One choice from a list that opens over its surroundings. */
export function Select<T extends string>({ ariaLabel, options, value, onChange, disabled, className }: SelectProps<T>) {
  return (
    <AriaSelect
      className={classes("lm-picker", className)}
      aria-label={ariaLabel}
      isDisabled={disabled}
      selectedKey={value}
      onSelectionChange={(key) => {
        const next = options.find((option) => option.value === key);
        if (next && next.value !== value) onChange(next.value);
      }}
    >
      <Button className="lm-select">
        <SelectValue className="lm-picker__value">
          {() => options.find((option) => option.value === value)?.label ?? ariaLabel}
        </SelectValue>
        <Down size={15} />
      </Button>
      <Popover className="lm-picker__menu lm-glass" offset={6} style={{ minWidth: "var(--trigger-width)" }}>
        <ListBox className="lm-picker__list">
          {options.map((option) => (
            <ListBoxItem className="lm-picker__item lm-bed lm-bed--row" key={option.value} id={option.value} textValue={option.label}>
              {({ isSelected }) => (
                <>
                  <span>{option.label}</span>
                  {isSelected && <Tick />}
                </>
              )}
            </ListBoxItem>
          ))}
        </ListBox>
      </Popover>
    </AriaSelect>
  );
}
