// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useState } from "react";
import { BarButton, Slider, StackPanel } from "@lumen/core";
import { IconBlend, IconBrush, IconImage, IconPlus } from "./icons.js";

const LABELS = { fold: "Fold", unfold: "Layers", hide: "Hide", show: "Show" };

/** Choose a layer for its opacity, hide one, or fold it all to a pill. */
export function OnPictureLayers() {
  const [chosen, setChosen] = useState("freckles");
  const [hidden, setHidden] = useState<string[]>([]);
  const [opacity, setOpacity] = useState(70);
  const [folded, setFolded] = useState(false);
  const layers = [
    { id: "freckles", name: "Freckles", thumb: <IconBrush />, meta: "Normal", mark: "Face" },
    { id: "warmth", name: "Warmth", thumb: <IconBlend />, meta: "Soft light" },
  ];
  return (
    <StackPanel
      title="Layers"
      items={layers.map((layer) => ({ ...layer, shown: !hidden.includes(layer.id) }))}
      chosen={chosen}
      onChoose={setChosen}
      onOpen={setChosen}
      onShow={(id, shown) => setHidden(shown ? hidden.filter((one) => one !== id) : [...hidden, id])}
      chosenLine={<Slider inline width="fill" label="Opacity" value={opacity} onChange={setOpacity} />}
      floor={{ icon: <IconImage />, label: "The mod's own" }}
      actions={
        <BarButton label="Add a layer">
          <IconPlus />
        </BarButton>
      }
      folded={folded}
      onFold={setFolded}
      labels={LABELS}
    />
  );
}
