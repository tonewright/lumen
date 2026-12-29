// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useState } from "react";
import { Trail } from "@lumen/core";

const FOLDERS = ["Archive", "Characters", "Seasonal costumes", "Winter", "Coats and long scarves", "Textures"].map((label) => ({ id: label, label }));

/** The way to a folder. Each part leads there. */
export function Folders() {
  const [at, setAt] = useState("Textures");
  const parts = FOLDERS.slice(0, FOLDERS.findIndex((folder) => folder.id === at) + 1);
  return <Trail parts={parts} onSelect={setAt} ariaLabel="Folder" moreLabel="More folders" />;
}

/** With little room, the last part stays whole. A name that is cut short shows whole while it is pointed at. */
export function Narrow() {
  const [at, setAt] = useState("Textures");
  const parts = FOLDERS.slice(0, FOLDERS.findIndex((folder) => folder.id === at) + 1);
  return (
    <div style={{ width: 340 }}>
      <Trail parts={parts} onSelect={setAt} ariaLabel="Folder" moreLabel="More folders" />
    </div>
  );
}
