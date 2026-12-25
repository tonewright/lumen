// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

export const ROOT = join(import.meta.dirname, "..");

/** A stylesheet of `styles/` without its comments. */
export const sheet = (name: string) => readFileSync(join(ROOT, "styles", name), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

export const sheetNames = () => readdirSync(join(ROOT, "styles"));

/** The `--lm-*` properties `css` declares, each with its value on one line. */
export function declared(css: string): Map<string, string> {
  return new Map([...css.matchAll(/(--lm-[\w-]+)\s*:\s*([^;}]+)/g)].map(([, name, value]) => [name, value.trim().replace(/\s+/g, " ")]));
}

/** The look: what the first rule of `tokens.css` declares, before any setting of the person's changes it. */
export const tokens = () => declared(sheet("tokens.css").split("}")[0]);
