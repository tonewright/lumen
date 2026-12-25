// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useState, type CSSProperties } from "react";
import { LineTabs } from "@lumen/core";

const VIEWS = [
  { id: "looks", label: "Looks" },
  { id: "files", label: "Files" },
  { id: "notes", label: "Notes", marked: true },
];

/** Views of one thing, on a page or a picture. A mark says there is something to see in one. */
export function OnPictureViews() {
  const [view, setView] = useState("looks");
  return <LineTabs tabs={VIEWS} active={view} onSelect={setView} ariaLabel="View" />;
}

/** The line takes the colour of what they are about. */
export function OnPictureInColour() {
  const [view, setView] = useState("files");
  return (
    <div style={{ "--lm-lit": "var(--lm-series-1)" } as CSSProperties}>
      <LineTabs tabs={VIEWS} active={view} onSelect={setView} ariaLabel="View of an outfit" />
    </div>
  );
}
