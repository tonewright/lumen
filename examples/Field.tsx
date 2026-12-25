// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { Kbd } from "@lumen/core";
import { IconSearch } from "./icons.js";

/** `lm-field` is the ground of an input, which can hold none itself and is drawn bare. */
export function Input() {
  return (
    <label className="lm-field">
      <IconSearch size={14} />
      <input aria-label="Search" placeholder="Search" />
      <Kbd>/</Kbd>
    </label>
  );
}

/** `lm-select` is a closed list, for a button that opens one of yours. */
export function ClosedList() {
  return (
    <>
      <button type="button" className="lm-select" aria-haspopup="listbox">
        Any character
      </button>
      <button type="button" className="lm-select" aria-haspopup="listbox" disabled>
        Nothing to pick
      </button>
    </>
  );
}
