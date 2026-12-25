// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { tokens } from "./sheets.ts";

/** sRGB channels from 0 to 255, alpha from 0 to 1. */
export interface Rgba {
  r: number;
  g: number;
  b: number;
  a: number;
}

const linear = (c: number) => (c / 255 <= 0.04045 ? c / 255 / 12.92 : ((c / 255 + 0.055) / 1.055) ** 2.4);
const encoded = (x: number) => Math.min(255, Math.max(0, Math.round(255 * (x <= 0.0031308 ? x * 12.92 : 1.055 * x ** (1 / 2.4) - 0.055))));

/** `colour` with `by` more lightness in OKLCH, its hue and chroma kept, by Björn Ottosson's matrices. */
function lighter({ r, g, b, a }: Rgba, by: number): Rgba {
  const [R, G, B] = [linear(r), linear(g), linear(b)];
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B) + by;
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B) + by;
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B) + by;
  return {
    r: encoded(4.0767416621 * l ** 3 - 3.3077115913 * m ** 3 + 0.2309699292 * s ** 3),
    g: encoded(-1.2684380046 * l ** 3 + 2.6097574011 * m ** 3 - 0.3413193965 * s ** 3),
    b: encoded(-0.0041960863 * l ** 3 - 0.7034186147 * m ** 3 + 1.707614701 * s ** 3),
    a,
  };
}

/** `value` as the browser computes it, by the few forms `tokens.css` writes a colour in; null for what is none of them. */
export function colourOf(value: string, look: Map<string, string>): Rgba | null {
  const named = /^var\((--lm-[\w-]+)\)$/.exec(value);
  if (named) return look.has(named[1]) ? colourOf(look.get(named[1])!, look) : null;

  const hex = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/.exec(value);
  if (hex) return { r: parseInt(hex[1], 16), g: parseInt(hex[2], 16), b: parseInt(hex[3], 16), a: 1 };

  const rgba = /^rgba\((\d+), (\d+), (\d+), ([\d.]+)\)$/.exec(value);
  if (rgba) return { r: +rgba[1], g: +rgba[2], b: +rgba[3], a: +rgba[4] };

  const mixed = /^color-mix\(in oklab, (.+) (\d+)%, transparent\)$/.exec(value);
  const under = mixed && colourOf(mixed[1], look);
  if (under) return { ...under, a: under.a * (+mixed[2] / 100) };

  const lit = /^oklch\(from (.+) calc\(l \+ ([\d.]+)\) c h\)$/.exec(value);
  const from = lit && colourOf(lit[1], look);
  return from ? lighter(from, +lit[2]) : null;
}

/** How a value that is no colour starts: a number, a face, a curve, a filter, a sum, or another token. */
const NO_COLOUR = /^(-?[\d.]|"|cubic-bezier\(|blur\(|calc\(|var\()/;

/** Every colour of `look` by its role, `accent-soft`, in the order it declares them; throws at a value it cannot tell. */
export function colours(look: Map<string, string> = tokens()): Map<string, Rgba> {
  const read = new Map<string, Rgba>();
  for (const [name, value] of look) {
    const colour = colourOf(value, look);
    if (colour) read.set(name.slice("--lm-".length), colour);
    else if (!NO_COLOUR.test(value)) throw new Error(`${name}: ${value} is written in no form the export reads (docs/LOOK.md)`);
  }
  return read;
}
