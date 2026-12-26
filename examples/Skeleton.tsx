// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { Skeleton } from "@lumen/core";

/** A thumbnail and a caption share one loading announcement. */
export function Thumbnail() {
  return (
    <div role="status" aria-label="Loading" style={{ display: "grid", gap: "var(--lm-sp-2)" }}>
      <Skeleton width={160} height={96} />
      <Skeleton width="70%" />
    </div>
  );
}
