// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useState } from "react";
import { ScrubValue, ToolBar } from "@lumen/core";

/** Drag across it, or step it with the arrow keys; Shift steps by ten. */
export function OnPictureInBar() {
  const [size, setSize] = useState(24);
  const [angle, setAngle] = useState(0);
  return (
    <ToolBar label="Stamp">
      <ScrubValue label="Size" value={size} min={1} max={200} step={1} format={(v) => `${v} px`} onChange={setSize} />
      <ScrubValue label="Angle" value={angle} min={-180} max={180} step={5} format={(v) => `${v}°`} onChange={setAngle} />
    </ToolBar>
  );
}
