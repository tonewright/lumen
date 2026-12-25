// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { expect, it } from "vitest";
import { colours, type Rgba } from "../tools/colours.ts";
import { header, json } from "../tools/export.ts";

const TEXT = 4.5;
const GRAPHIC = 3;

const luminance = ({ r, g, b }: Rgba) => {
  const [R, G, B] = [r, g, b].map((c) => (c / 255 <= 0.04045 ? c / 255 / 12.92 : ((c / 255 + 0.055) / 1.055) ** 2.4));
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
};
const contrast = (one: Rgba, other: Rgba) => {
  const [low, high] = [luminance(one), luminance(other)].sort((a, b) => a - b);
  return (high + 0.05) / (low + 0.05);
};

const look = colours();

const PAIRS: [string, string, number][] = [
  ["fg", "bg", TEXT],
  ["fg-muted", "bg", TEXT],
  ["fg-faint", "bg", TEXT],
  ["fg", "surface", TEXT],
  ["fg-muted", "surface", TEXT],
  ["fg-faint", "surface", TEXT],
  ["fg-on-accent", "accent", TEXT],
  ["fg-on-accent", "accent-hover", TEXT],
  ["bg", "danger", TEXT],
  ...["accent", "live", "warn", "danger", "series-1", "series-2", "series-3", "series-4", "series-5", "series-6"].map((role): [string, string, number] => [role, "bg", GRAPHIC]),
];

it.each(PAIRS)("%s on %s reads at %s to 1", (role, ground, least) => {
  expect(contrast(look.get(role)!, look.get(ground)!)).toBeGreaterThanOrEqual(least);
});

it("computes a derived colour as Chromium does", () => {
  expect(look.get("accent-hover")).toEqual({ r: 240, g: 215, b: 160, a: 1 });
  expect(look.get("accent-ring")).toEqual({ ...look.get("accent")!, a: 0.45 });
  expect(look.get("float-tint")).toEqual({ ...look.get("surface")!, a: 0.76 });
});

it("leaves out what is no colour, and refuses a colour it cannot read", () => {
  expect(["control-h", "shadow-md", "ease", "font-ui"].filter((name) => look.has(name))).toEqual([]);
  for (const value of ["rgb(0 0 0 / 48%)", "white", "hsl(0 0% 0%)", "oklab(0.5 0 0)"]) expect(() => colours(new Map([["--lm-new", value]])), value).toThrow("--lm-new");
});

it("writes one colour alike into the tokens file and the header", () => {
  expect(JSON.parse(json("9.9.9"))["accent-soft"].$value).toEqual({ colorSpace: "srgb", components: [0.851, 0.7529, 0.5412], alpha: 0.16, hex: "#d9c08a" });
  expect(header("9.9.9")).toContain("#define LUMEN_ACCENT_SOFT 0xD9C08A29u\n");
  expect(header("9.9.9")).toContain('#define LUMEN_VERSION "9.9.9"\n');
});
