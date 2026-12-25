// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useState } from "react";
import { Button, rove, stopOf } from "@lumen/core";

const SIZES = ["Small", "Medium", "Large"];

/** For a radio group of your own: one stop for Tab, and the arrows move the choice with the focus. */
export function OwnGroup() {
  const [at, setAt] = useState(1);
  return (
    <div role="radiogroup" aria-label="Size" className="named">
      {SIZES.map((size, i) => (
        <Button key={size} role="radio" aria-checked={i === at} tabIndex={i === stopOf(at) ? 0 : -1} onClick={() => setAt(i)} onKeyDown={(e) => rove(e, i, SIZES.length, setAt)}>
          {size}
        </Button>
      ))}
    </div>
  );
}
