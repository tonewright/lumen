// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useState } from "react";
import { ActionChip, BarButton, Button, Capsule, ColourPicker, Popover, RailGap, RailTool, Slider, StackPanel, SwatchInput, ToolBar, ToolBarGap, ToolName, ToolRail, WellFill } from "@lumen/core";
import { IconBlend, IconBrush, IconDroplet, IconEraser, IconImage, IconPipette, IconPlay, IconPlus, IconStamp } from "../examples/icons.js";

const PLACES = [
  { id: "mods", label: "Mods" },
  { id: "paint", label: "Paint" },
  { id: "settings", label: "Settings" },
];

const TOOLS = [
  { id: "brush", label: "Brush", keys: "B", title: "Paints on the chosen layer", Icon: IconBrush },
  { id: "eraser", label: "Eraser", keys: "E", title: "Takes paint off", Icon: IconEraser },
  { id: "fill", label: "Fill", keys: "G", title: "Fills what the edge holds", Icon: IconDroplet },
  { id: "stamp", label: "Stamp", keys: "S", title: "Lays a picture", Icon: IconStamp },
];

const LAYERS = [
  { id: "freckles", name: "Freckles", meta: "Normal", mark: "Face", Icon: IconStamp },
  { id: "warmth", name: "Warmth", meta: "Soft light", mark: undefined, Icon: IconBlend },
  { id: "base", name: "Base", meta: "Normal", mark: undefined, Icon: IconBrush },
];

/** The controls as a page of Timbre stands them: all glass, the picture the only colour but one gold. */
export function Together() {
  const [place, setPlace] = useState("paint");
  const [held, setHeld] = useState("brush");
  const [size, setSize] = useState(42);
  const [flow, setFlow] = useState(70);
  const [colour, setColour] = useState("#e0a48f");
  const [chosen, setChosen] = useState("freckles");
  const [hidden, setHidden] = useState<string[]>([]);
  const [opacity, setOpacity] = useState(80);
  const [folded, setFolded] = useState(false);
  const tool = TOOLS.find(({ id }) => id === held)!;

  return (
    <div className="desk">
      <header className="desk__top">
        <Capsule nav items={PLACES} active={place} onSelect={setPlace} ariaLabel="Pages" />
        <Button variant="accent" leading={<IconPlay />}>
          Play
        </Button>
      </header>
      <div className="desk__rail">
        <ToolRail label="Tools">
          {TOOLS.map(({ id, label, keys, title, Icon }) => (
            <RailTool key={id} label={label} keys={keys} title={title} pressed={id === held} onClick={() => setHeld(id)}>
              <Icon size={18} />
            </RailTool>
          ))}
          <RailGap />
          <Popover label={<WellFill fill={colour} />} ariaLabel="Colour" trigger="lm-well" side="end" align="end" width={280}>
            <ColourPicker label="Colour" value={colour} onChange={setColour} />
          </Popover>
        </ToolRail>
      </div>
      <div className="desk__layers">
        <StackPanel
          title="Layers"
          items={LAYERS.map(({ Icon, ...layer }) => ({ ...layer, thumb: <Icon />, shown: !hidden.includes(layer.id) }))}
          chosen={chosen}
          onChoose={setChosen}
          onOpen={setChosen}
          onShow={(id, shown) => setHidden(shown ? hidden.filter((one) => one !== id) : [...hidden, id])}
          chosenLine={<Slider inline width="fill" label="Opacity" value={opacity} onChange={setOpacity} format={(v) => `${v}%`} />}
          floor={{ icon: <IconImage />, label: "The mod's own" }}
          actions={
            <BarButton label="Add a layer">
              <IconPlus />
            </BarButton>
          }
          folded={folded}
          onFold={setFolded}
          labels={{ fold: "Fold", unfold: "Layers", hide: "Hide", show: "Show" }}
        />
      </div>
      <div className="desk__bar">
        <ToolBar label={tool.label}>
          <ToolName icon={<tool.Icon />}>{tool.label}</ToolName>
          <ToolBarGap />
          <Slider inline label="Size" value={size} onChange={setSize} format={(v) => `${v} px`} />
          <Slider inline label="Flow" value={flow} onChange={setFlow} format={(v) => `${v}%`} />
          <ToolBarGap />
          <SwatchInput label="Tint" value={colour} onChange={setColour} />
          <BarButton label="Pick a colour">
            <IconPipette />
          </BarButton>
          <ActionChip>Mirror</ActionChip>
        </ToolBar>
      </div>
    </div>
  );
}
