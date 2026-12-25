// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useState } from "react";
import { TrafficLights } from "@lumen/core";

/** Their signs show when they are pointed at. */
export function Window() {
  const [large, setLarge] = useState(false);
  return (
    <TrafficLights
      onClose={() => {}}
      onMinimize={() => {}}
      onZoom={() => setLarge(!large)}
      maximized={large}
      labels={{ close: "Close", minimize: "Minimize", zoom: "Zoom", restore: "Restore" }}
    />
  );
}
