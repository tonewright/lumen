// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { Dot, Kbd } from "@lumen/core";

/** Running, until its caller gives it another colour. */
export function Lights() {
  return (
    <>
      <span className="named">
        <Dot /> Running
      </span>
      <span className="named">
        <Dot style={{ background: "var(--lm-warn)" }} /> Look here
      </span>
    </>
  );
}

/** A key of the keyboard. */
export function Keys() {
  return (
    <span className="named">
      <Kbd>Ctrl</Kbd>
      <Kbd>S</Kbd>
    </span>
  );
}

/** One with no key yet, for something that takes one. */
export function NoKey() {
  return <Kbd data-empty>Add</Kbd>;
}
