// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useState, type CSSProperties } from "react";

const row = { width: 220, padding: "8px 16px", textAlign: "start" } as const;

/** `data-lit` on a bed of yours lights its leading side and lays the chosen row's plate. */
export function ChosenRow() {
  const [chosen, setChosen] = useState("coat");
  return (
    <div style={{ display: "grid" }}>
      {["body", "coat", "hair"].map((part) => (
        <button key={part} type="button" className="lm-bed lm-bed--row" style={row} aria-pressed={part === chosen} data-lit={part === chosen || undefined} onClick={() => setChosen(part)}>
          {part}
        </button>
      ))}
    </div>
  );
}

/** `--lm-lit` is its colour, the accent where none is given. */
export function InColour() {
  return (
    <span className="lm-bed" data-lit style={{ ...row, "--lm-lit": "var(--lm-series-3)" } as CSSProperties}>
      Second outfit
    </span>
  );
}

/** A part that is no bed wears `lm-lit` and draws with its words. */
export function OnPictureFoot() {
  return <span className="lm-lit" style={{ width: 220, height: 120, background: "var(--lm-lit-foot) 0 100% / 100% var(--lm-lit-w) no-repeat, var(--lm-lit-ground)" }} />;
}
