// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useState, type CSSProperties } from "react";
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

/** Under each other they line up by one width of label. */
export function Aligned() {
  const [size, setSize] = useState(24);
  const [softness, setSoftness] = useState(60);
  return (
    <div className="wide" style={{ "--lm-slider-label": "64px" } as CSSProperties}>
      <Slider inline width="fill" label="Size" value={size} onChange={setSize} />
      <Slider inline width="fill" label="Softness" value={softness} onChange={setSoftness} />
    </div>
  );
}

/** On a line that names it already, its label is only read out. */
export function LabelUnseen() {
  const [opacity, setOpacity] = useState(70);
  return (
    <span className="named">
      Opacity <Slider inline hideLabel label="Opacity" value={opacity} onChange={setOpacity} />
    </span>
  );
}
