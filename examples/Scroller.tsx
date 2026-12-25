// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { Scroller } from "@lumen/core";

/** Its thumb lies over what scrolls, and a pull past an end gives and springs back. */
export function List() {
  return (
    <Scroller className="scrolled">
      {Array.from({ length: 24 }, (_, at) => (
        <p key={at}>Row {at + 1}</p>
      ))}
    </Scroller>
  );
}
