// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import type { CSSProperties } from "react";

interface SkeletonProps {
  /** The space to hold until the content arrives. Defaults to a line of text. */
  width?: CSSProperties["width"];
  height?: CSSProperties["height"];
}

/** A placeholder. Give the group one loading announcement, however many shapes it holds. */
export function Skeleton({ width, height }: SkeletonProps) {
  return <span aria-hidden="true" className="lm-skeleton" style={{ width, height }} />;
}
