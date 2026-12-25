// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useState } from "react";
import { Button, ColourPicker, Popover, Slider, WellFill } from "@lumen/core";

/** Hung off its trigger, and turned over where the window ends. Escape closes it. */
export function Settings() {
  const [size, setSize] = useState(40);
  return (
    <Popover label="View" ariaLabel="View" width={260}>
      <Slider label="Size" value={size} onChange={setSize} format={(v) => `${v} px`} />
    </Popover>
  );
}

/** Given a function, its children can close it: for a choice that ends the visit. */
export function Closing() {
  return (
    <Popover label="Delete" ariaLabel="Delete this look" width={240}>
      {(close) => (
        <Button variant="danger" onClick={close}>
          Delete for good
        </Button>
      )}
    </Popover>
  );
}

/** A trigger that is no button wears the classes of what it is. */
export function OnPictureWell() {
  const [colour, setColour] = useState("#d9c08a");
  return (
    <Popover label={<WellFill fill={colour} />} ariaLabel="Colour" trigger="lm-well" side="end" width={280}>
      <ColourPicker label="Colour" value={colour} onChange={setColour} />
    </Popover>
  );
}
