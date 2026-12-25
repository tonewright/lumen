// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import type { ReactNode } from "react";
import { Button as AriaButton, Dialog, DialogTrigger, Popover as AriaPopover } from "react-aria-components";
import { buttonClass } from "./Button.js";
import { classes } from "./classes.js";

export interface PopoverProps {
  /** What its trigger shows. */
  label: ReactNode;
  ariaLabel: string;
  title?: string;
  align?: "start" | "end";
  /** Under the trigger, or beside it at its end, as a rail's tools open theirs. */
  side?: "bottom" | "end";
  /** The trigger's classes, for one that is no button: `lm-chip`, `lm-barbtn`, `lm-well`. */
  trigger?: string;
  /** The panel's pixels. */
  width?: number;
  /** A function is given what closes it, for a choice that ends the visit. */
  children: ReactNode | ((close: () => void) => ReactNode);
}

const PLACES = { bottom: { start: "bottom start", end: "bottom end" }, end: { start: "end top", end: "end bottom" } } as const;

/** Controls on a panel hung off a trigger, turned over where the window ends. A list of actions is a menu, not this. */
export function Popover({ label, ariaLabel, title, align = "start", side = "bottom", trigger = buttonClass({}), width, children }: PopoverProps) {
  return (
    <DialogTrigger>
      <AriaButton className={trigger} aria-label={ariaLabel} {...{ title }}>
        {label}
      </AriaButton>
      <AriaPopover className={classes("lm-popover", "lm-glass")} placement={PLACES[side][align]} offset={8} style={width ? { width } : undefined}>
        <Dialog aria-label={ariaLabel} className="lm-popover__body">
          {typeof children === "function" ? ({ close }) => children(close) : children}
        </Dialog>
      </AriaPopover>
    </DialogTrigger>
  );
}
