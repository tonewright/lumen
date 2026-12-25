// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { ActionChip, ToolBar } from "@lumen/core";

/** Among the sliders of a bar. */
export function OnPictureTones() {
  return (
    <ToolBar label="Selection">
      <ActionChip>Mirror</ActionChip>
      <ActionChip tone="accent">Apply</ActionChip>
      <ActionChip tone="quiet">Cancel</ActionChip>
      <ActionChip tone="danger">Clear</ActionChip>
      <ActionChip disabled>Merge</ActionChip>
    </ToolBar>
  );
}
