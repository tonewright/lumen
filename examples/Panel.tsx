// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useState } from "react";
import { BarButton, Panel, PanelGroup, PanelItem } from "@lumen/core";
import { IconPlus } from "./icons.js";

const LABELS = { fold: "Fold", unfold: "Unfold" };

/** A title with a count and what can be done, over what it lists. It folds to a bar and is never closed. */
export function OnPictureTitled() {
  const [folded, setFolded] = useState(false);
  const add = (
    <BarButton label="Add a part">
      <IconPlus size={17} />
    </BarButton>
  );
  return (
    <Panel head={{ title: "Parts", count: 3, actions: add }} fold={{ folded, onFold: setFolded, labels: LABELS }} foot="48,210 vertices">
      <p>Body, hair and coat.</p>
    </Panel>
  );
}

/** Its lists as tabs, one marked for something to see. */
export function OnPictureTabs() {
  const [list, setList] = useState<"bones" | "issues">("bones");
  const tabs = [
    { id: "bones" as const, label: "Bones", count: 42 },
    { id: "issues" as const, label: "Issues", count: 2, marked: true },
  ];
  return (
    <Panel head={{ tabs, active: list, onSelect: setList, ariaLabel: "Lists" }}>
      <p>{list === "bones" ? "Each bone and its pair." : "Two seams open as it moves."}</p>
    </Panel>
  );
}

/** A page opened in it, with the way back. */
export function OnPicturePage() {
  return (
    <Panel head={{ title: "Coat", under: "Its textures", back: { label: "Back", onClick: () => {} } }}>
      <p>Diffuse, normal map and mask.</p>
    </Panel>
  );
}

/** A docked list keeps the page surface. Fold a group or pick an item. */
export function Docked() {
  const [picked, pick] = useState("Coat");
  const [width, setWidth] = useState(280);
  return (
    <Panel dock="end" head={{ title: "Parts" }} foot={picked}
      resize={{ label: "Resize parts", width, min: 220, max: 360, onChange: setWidth, onReset: () => setWidth(280) }}>
      <PanelGroup title="Clothes" count={2}>
        {["Coat", "Scarf"].map((name) => (
          <PanelItem key={name} label={name} meta="2 maps" selected={picked === name} onSelect={() => pick(name)} />
        ))}
      </PanelGroup>
    </Panel>
  );
}
