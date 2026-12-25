// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useState } from "react";
import { Checkbox, Radio, RadioGroup } from "@lumen/core";

/** Taken or not, with a third state for a parent whose children differ. */
export function Checkboxes() {
  const [hidden, setHidden] = useState(true);
  return (
    <>
      <Checkbox checked={hidden} onChange={setHidden}>
        Include hidden
      </Checkbox>
      <Checkbox checked={false} indeterminate onChange={() => {}}>
        Some of these
      </Checkbox>
      <Checkbox checked={false} disabled onChange={() => {}}>
        Not here
      </Checkbox>
    </>
  );
}

/** One of several, all in sight. */
export function Radios() {
  const [copy, setCopy] = useState("winter");
  return (
    <RadioGroup ariaLabel="Which copy to keep?" value={copy} onChange={setCopy}>
      <Radio value="winter">Winter coat</Radio>
      <Radio value="summer">Summer dress</Radio>
      <Radio value="none" disabled>
        Neither
      </Radio>
    </RadioGroup>
  );
}
