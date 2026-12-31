// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useState } from "react";
import { Switch } from "@lumen/core";

/** It takes effect as it is pressed, so it needs no button after it. Its label is read out and not drawn. */
export function OnAndOff() {
  const [on, setOn] = useState(true);
  return (
    <>
      <Switch checked={on} onChange={setOn} label="Names under covers" />
      <Switch checked={false} disabled onChange={() => {}} label="Not here" />
    </>
  );
}

/** The visible name turns the switch too. */
export function Labelled() {
  const [on, setOn] = useState(false);
  return <Switch label="Show the grid" showLabel checked={on} onChange={setOn} />;
}
