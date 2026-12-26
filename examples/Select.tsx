// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useState } from "react";
import { Select } from "@lumen/core";

const views = [{ value: "grid", label: "Grid" }, { value: "list", label: "List" }];

/** Type a name or use the arrow keys to pick a view. */
export function View() {
  const [view, setView] = useState("grid");
  return <Select ariaLabel="View" options={views} value={view} onChange={setView} />;
}
