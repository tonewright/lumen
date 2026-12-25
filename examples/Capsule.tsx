// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useState } from "react";
import { Capsule } from "@lumen/core";

const LAYOUTS = [
  { id: "grid", label: "Grid" },
  { id: "rows", label: "Rows" },
  { id: "wall", label: "Wall" },
];

/** A value of a few. The arrow keys move it. */
export function Value() {
  const [layout, setLayout] = useState("grid");
  return <Capsule items={LAYOUTS} active={layout} onSelect={setLayout} ariaLabel="Layout" />;
}

/** Sunk, where it stands on glass already. */
export function Inset() {
  const [layout, setLayout] = useState("rows");
  return <Capsule inset items={LAYOUTS} active={layout} onSelect={setLayout} ariaLabel="Layout on a panel" />;
}

/** Places to go: a landmark whose chosen item is the page. */
export function OnPictureNav() {
  const [page, setPage] = useState("mods");
  const pages = [
    { id: "mods", label: "Mods" },
    { id: "paint", label: "Paint" },
    { id: "settings", label: "Settings" },
  ];
  return <Capsule nav items={pages} active={page} onSelect={setPage} ariaLabel="Pages" />;
}
