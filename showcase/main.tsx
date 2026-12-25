// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useState, type CSSProperties, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { Brush, Eraser, Layers, Search } from "lucide-react";
import * as Lumen from "../src/index.js";
import "../styles/lumen.css";
import "./showcase.css";
import colours from "../dist/colours.json";

const IconBrush = Lumen.glyph(Brush);
const IconEraser = Lumen.glyph(Eraser);
const IconLayers = Lumen.glyph(Layers);
const IconSearch = Lumen.glyph(Search);

const ROLES = Object.keys(colours).filter((role) => role !== "$description");

const LAYOUTS = [
  { id: "grid", label: "Grid" },
  { id: "rows", label: "Rows" },
  { id: "wall", label: "Wall" },
];

function Plate({ name, children, picture }: { name: string; children: ReactNode; picture?: boolean }) {
  return (
    <section className="plate">
      <h2>{name}</h2>
      <div className={picture ? "row picture" : "row"}>{children}</div>
    </section>
  );
}

function Calm({ name, attribute }: { name: string; attribute: string }) {
  const [on, setOn] = useState(false);
  const turn = (next: boolean) => {
    document.documentElement.setAttribute(attribute, next ? "on" : "off");
    setOn(next);
  };
  return <Lumen.Setting label={name} control={<Lumen.Switch checked={on} onChange={turn} label={name} />} />;
}

function Controls() {
  const [layout, setLayout] = useState("grid");
  const [on, setOn] = useState(true);
  const [size, setSize] = useState(40);
  const [copy, setCopy] = useState("winter");
  return (
    <>
      <Plate name="Button">
        {([undefined, "accent", "quiet-accent", "danger"] as const).map((variant) => (
          <Lumen.Button key={variant ?? "plain"} variant={variant}>
            {variant ?? "plain"}
          </Lumen.Button>
        ))}
        <Lumen.Button on={on} onClick={() => setOn(!on)}>
          toggle
        </Lumen.Button>
        <Lumen.Button size="sm" leading={<IconSearch size={14} />}>
          small
        </Lumen.Button>
        <Lumen.Button icon aria-label="Search">
          <IconSearch />
        </Lumen.Button>
        <Lumen.Button disabled>disabled</Lumen.Button>
      </Plate>
      <Plate name="Capsule, field and list">
        <Lumen.Capsule items={LAYOUTS} active={layout} onSelect={setLayout} ariaLabel="Layout" />
        <Lumen.Capsule inset items={LAYOUTS} active={layout} onSelect={setLayout} ariaLabel="Layout, sunk" />
        <label className="lm-field">
          <IconSearch size={14} />
          <input placeholder="Search" />
        </label>
        <button type="button" className="lm-select">
          Any character
        </button>
      </Plate>
      <Plate name="Choice">
        <Lumen.Checkbox checked={on} onChange={setOn}>
          Include hidden
        </Lumen.Checkbox>
        <Lumen.Checkbox checked={false} indeterminate onChange={() => {}} ariaLabel="Some of these" />
        <Lumen.RadioGroup ariaLabel="Which copy to keep?" value={copy} onChange={setCopy}>
          <Lumen.Radio value="winter">Winter</Lumen.Radio>
          <Lumen.Radio value="summer">Summer</Lumen.Radio>
        </Lumen.RadioGroup>
        <Lumen.Kbd>Ctrl</Lumen.Kbd>
        <Lumen.Dot />
        <Lumen.TrafficLights onClose={() => {}} onMinimize={() => {}} onZoom={() => {}} labels={{ close: "Close", minimize: "Minimize", zoom: "Zoom", restore: "Restore" }} />
      </Plate>
      <Plate name="Settings">
        <Lumen.SettingList className="side">
          <Lumen.Setting stack label="Layout" hint="How the covers stand" control={<Lumen.Capsule inset items={LAYOUTS} active={layout} onSelect={setLayout} ariaLabel="Layout in a setting" />} />
          <Calm name="Less motion" attribute="data-reduce-motion" />
          <Calm name="Less transparency" attribute="data-reduce-transparency" />
        </Lumen.SettingList>
        <Lumen.Slider className="side" label="Size" value={size} onChange={setSize} format={(v) => `${v} px`} />
        <Lumen.Scroller className="scrolled">
          {Array.from({ length: 20 }, (_, at) => (
            <p key={at}>Row {at + 1}</p>
          ))}
        </Lumen.Scroller>
        <Lumen.Empty title="Nothing here yet" body="What you add stands here." actions={<Lumen.Button variant="accent">Add one</Lumen.Button>} />
      </Plate>
    </>
  );
}

function Canvas() {
  const [tool, setTool] = useState("brush");
  const [flow, setFlow] = useState(60);
  const [colour, setColour] = useState("#d9c08a");
  const [chosen, setChosen] = useState("ink");
  const [hidden, setHidden] = useState<string[]>([]);
  const [folded, setFolded] = useState(false);
  const items = ["ink", "wash"].map((id) => ({ id, thumb: <IconBrush />, name: id, meta: "Normal", mark: id === "wash" ? "sleeve" : undefined, shown: !hidden.includes(id) }));
  return (
    <Plate name="On a picture and a canvas" picture>
      <Lumen.Button variant="on-media">on a picture</Lumen.Button>
      <Lumen.ToolRail label="Tools">
        <Lumen.RailTool label="Brush" keys="B" title="Paints" pressed={tool === "brush"} onClick={() => setTool("brush")}>
          <IconBrush size={18} />
        </Lumen.RailTool>
        <Lumen.RailTool label="Eraser" keys="E" pressed={tool === "eraser"} onClick={() => setTool("eraser")}>
          <IconEraser size={18} />
        </Lumen.RailTool>
        <Lumen.RailGap />
        <Lumen.Popover ariaLabel="Colour" side="end" align="end" width={280} trigger="lm-well" label={<Lumen.WellFill fill={colour} />}>
          <Lumen.ColourPicker label="Colour" value={colour} onChange={setColour} />
        </Lumen.Popover>
      </Lumen.ToolRail>
      <Lumen.ToolBar label="Brush">
        <Lumen.ToolName icon={<IconBrush />}>Brush</Lumen.ToolName>
        <Lumen.ToolBarGap />
        <Lumen.Slider inline label="Flow" value={flow} onChange={setFlow} format={(v) => `${v}%`} />
        <Lumen.ScrubValue label="Flow" value={flow} min={0} max={100} step={1} format={(v) => `${v}%`} onChange={setFlow} />
        <Lumen.SwatchInput label="Tint" value={colour} onChange={setColour} />
        {([undefined, "accent", "danger", "quiet"] as const).map((tone) => (
          <Lumen.ActionChip key={tone ?? "chip"} tone={tone}>
            {tone ?? "chip"}
          </Lumen.ActionChip>
        ))}
        <Lumen.BarButton label="Search">
          <IconSearch />
        </Lumen.BarButton>
      </Lumen.ToolBar>
      <Lumen.StackPanel
        title="Layers"
        items={items}
        chosen={chosen}
        onChoose={setChosen}
        onOpen={() => {}}
        onShow={(id, shown) => setHidden((was) => (shown ? was.filter((one) => one !== id) : [...was, id]))}
        chosenLine={<Lumen.Slider inline width="fill" label="Opacity" value={flow} onChange={setFlow} />}
        floor={{ icon: <IconLayers />, label: "The mod's own" }}
        folded={folded}
        onFold={setFolded}
        labels={{ fold: "Fold", unfold: "Unfold", hide: "Hide", show: "Show" }}
      />
    </Plate>
  );
}

function Colours() {
  return (
    <section className="plate">
      <h2>Colours</h2>
      <div className="swatches">
        {ROLES.map((role) => (
          <span key={role} className="swatch">
            <i style={{ background: `var(--lm-${role})` } as CSSProperties} />
            {role}
          </span>
        ))}
      </div>
    </section>
  );
}

createRoot(document.getElementById("root")!).render(
  <main className="page">
    <Controls />
    <Canvas />
    <Colours />
  </main>,
);
