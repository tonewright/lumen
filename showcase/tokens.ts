// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import css from "../styles/tokens.css?raw";

export interface Token {
  name: string;
  value: string;
}

export interface Group {
  says: string;
  tokens: Token[];
}

const look = css.slice(css.indexOf(":root {") + ":root {".length, css.indexOf("\n}"));

/** The values of `tokens.css` under the comments that group them there. */
export const GROUPS: Group[] = look
  .split("/*")
  .slice(1)
  .map((part) => {
    const [says, rules] = part.split("*/");
    return { says: says.trim().replace(/\s+/g, " "), tokens: [...rules.matchAll(/(--lm-[\w-]+):\s*([^;]+);/g)].map(([, name, value]) => ({ name, value })) };
  });

export const isColour = ({ name }: Token) => CSS.supports("color", getComputedStyle(document.documentElement).getPropertyValue(name).trim());

export const starting = (...starts: string[]) => GROUPS.flatMap((group) => group.tokens).filter(({ name }) => starts.some((start) => name.startsWith(`--lm-${start}`)));
