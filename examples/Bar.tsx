// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useState } from "react";
import { ActionChip, BarButton, Slider, SwatchInput, ToolBar, ToolBarGap, ToolName } from "@lumen/core";
import { IconBrush, IconSearch } from "./icons.js";

/** The tool at its start, then its settings, in groups. */
export function OnPictureBrush() {
  const [size, setSize] = useState(40);
  const [tint, setTint] = useState("#d9c08a");
  const [zoomed, setZoomed] = useState(false);
  return (
    <ToolBar label="Brush">
      <ToolName icon={<IconBrush />}>Brush</ToolName>
      <ToolBarGap />
      <Slider inline label="Size" value={size} onChange={setSize} />
      <SwatchInput label="Tint" value={tint} onChange={setTint} />
      <ToolBarGap />
      <ActionChip>Mirror</ActionChip>
      <BarButton label="Zoom" pressed={zoomed} onClick={() => setZoomed(!zoomed)}>
        <IconSearch />
      </BarButton>
    </ToolBar>
  );
}
