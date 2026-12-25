// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useState } from "react";
import { Popover, RailGap, RailTool, ToolRail, WellFill } from "@lumen/core";
import { IconBrush, IconEraser, IconPipette } from "./icons.js";

/** Point at a tool: its name, its key and what it does stand beside it at once. */
export function OnPictureTools() {
  const [tool, setTool] = useState("brush");
  const hold = (id: string) => ({ pressed: tool === id, onClick: () => setTool(id) });
  return (
    <ToolRail label="Tools">
      <RailTool label="Brush" keys="B" title="Paints on the chosen layer" {...hold("brush")}>
        <IconBrush size={18} />
      </RailTool>
      <RailTool label="Eraser" keys="E" {...hold("eraser")}>
        <IconEraser size={18} />
      </RailTool>
      <RailGap />
      <RailTool label="Pick a colour" keys="I" {...hold("pick")}>
        <IconPipette size={18} />
      </RailTool>
      <Popover label={<WellFill fill="var(--lm-series-1)" />} ariaLabel="Colour" trigger="lm-well" side="end">
        What the brush lays
      </Popover>
    </ToolRail>
  );
}
