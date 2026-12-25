// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useState } from "react";
import { Capsule, Setting, SettingList, Switch } from "@lumen/core";

const LAYOUTS = [
  { id: "grid", label: "Grid" },
  { id: "rows", label: "Rows" },
];

/** What it is, what it does, and its control: beside it, or under it with `stack`. */
export function Settings() {
  const [names, setNames] = useState(true);
  const [layout, setLayout] = useState("grid");
  return (
    <SettingList className="wide">
      <Setting
        label="Names under covers"
        hint="A cover alone shows its name when pointed at"
        control={<Switch checked={names} onChange={setNames} label="Names under covers" />}
      />
      <Setting
        stack
        label="Layout"
        control={<Capsule inset items={LAYOUTS} active={layout} onSelect={setLayout} ariaLabel="Layout" />}
      />
    </SettingList>
  );
}
