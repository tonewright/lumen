// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useState } from "react";
import { ColourPicker } from "@lumen/core";

/** The square is saturation and brightness, the bar is hue, and the hex can be typed. */
export function Picker() {
  const [colour, setColour] = useState("#8fb9c9");
  return (
    <div className="narrow">
      <ColourPicker label="Colour" value={colour} onChange={setColour} />
    </div>
  );
}
