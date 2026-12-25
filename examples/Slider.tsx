// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useState } from "react";
import { Slider, ToolBar } from "@lumen/core";

/** Its reading stands beside its label. */
export function Range() {
  const [size, setSize] = useState(40);
  return <Slider className="wide" label="Size" value={size} onChange={setSize} format={(v) => `${v} px`} />;
}

/** On one line, for a bar. */
export function OnPictureInline() {
  const [flow, setFlow] = useState(60);
  return (
    <ToolBar label="Brush">
      <Slider inline label="Flow" value={flow} onChange={setFlow} format={(v) => `${v}%`} />
    </ToolBar>
  );
}
