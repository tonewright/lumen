// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { Button, Empty } from "@lumen/core";
import { IconFolder } from "./icons.js";

/** What is not here, and the way to have it. */
export function Nothing() {
  return (
    <Empty
      art={<IconFolder size={28} />}
      title="No mods yet"
      body="Drop a folder or an archive here."
      actions={<Button variant="accent">Add a mod</Button>}
    />
  );
}
