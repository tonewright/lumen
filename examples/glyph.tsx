// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { Folder } from "lucide-react";
import { glyph } from "@lumen/core";

const IconFolder = glyph(Folder);

/** Made once from any icon of Lucide's, it takes the colour of the text it stands in. */
export function Sizes() {
  return (
    <>
      <IconFolder size={14} />
      <IconFolder />
      <IconFolder size={20} />
      <span className="named" style={{ color: "var(--lm-accent)" }}>
        <IconFolder /> Open folder
      </span>
    </>
  );
}
