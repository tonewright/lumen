// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

/** Class names joined, the missing ones dropped. */
export function classes(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(" ");
}

/** `base` with `base--<name>` for each modifier that is on: `lm-btn lm-btn--sm`. */
export function modified(base: string, modifiers: Record<string, boolean | undefined>, extra?: string): string {
  const on = Object.entries(modifiers).filter(([, is]) => is).map(([name]) => `${base}--${name}`);
  return classes(base, ...on, extra);
}
