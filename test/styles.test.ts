// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";
import { colours } from "../tools/colours.ts";
import { ROOT, declared, sheet, sheetNames, tokens } from "../tools/sheets.ts";

const sheets = sheetNames().map((name) => ({ name, css: sheet(name) }));
const rules = sheets.flatMap(({ name, css }) => [...css.matchAll(/([^{}@;]+)\{([^{}]*)\}/g)].map(([, selector, body]) => ({ name, selector: selector.trim(), body })));
const all = sheets.map((s) => s.css).join("\n");
const code = readdirSync(join(ROOT, "src")).map((file) => readFileSync(join(ROOT, "src", file), "utf8")).join("\n");

const HOSTS_CLASSES = ["lm-bed", "lm-bed--row", "lm-field", "lm-lit", "lm-on-media", "lm-select", "lm-unseen", "lm-well"];
const HOSTS_KNOBS = ["--lm-panel-foot-h", "--lm-panel-w", "--lm-scroll-inset", "--lm-slider-label"];
const COMPONENTS_KNOBS = ["--lm-plate-w", "--lm-plate-x", "--lm-scroll-h", "--lm-scroll-t", "--lm-swatch", "--lm-track", "--lm-well"];

it("imports every sheet once, into the one layer", () => {
  const imported = [...sheet("lumen.css").matchAll(/@import "\.\/([\w.]+)" layer\(lumen\);/g)].map((m) => m[1]);
  expect([...imported].sort()).toEqual(sheetNames().filter((name) => name !== "lumen.css").sort());
});

it("writes a colour in tokens.css alone", () => {
  const written = sheets.filter((s) => s.name !== "tokens.css").flatMap(({ name, css }) => [...css.matchAll(/#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|lab)\([^)]*\)/gi)].map((m) => `${name}: ${m[0]}`));
  expect(written).toEqual([]);
});

it("reads no property that nothing declares, and says which a host or a component sets", () => {
  const known = new Set([...sheets.flatMap((s) => [...declared(s.css).keys()])]);
  const read = [...new Set([...all.matchAll(/var\((--lm-[\w-]+)/g)].map((m) => m[1]))];
  expect(read.filter((name) => !known.has(name)).sort()).toEqual([...HOSTS_KNOBS, ...COMPONENTS_KNOBS].sort());
  expect([...all.matchAll(/(?<![\w-])--(?!lm-)[\w-]+/g)].map((m) => m[0])).toEqual([]);
  expect(COMPONENTS_KNOBS.filter((name) => !code.includes(`"${name}"`))).toEqual([]);
});

it("keeps no size, face or time that no rule reads", () => {
  const values = [...tokens().keys()].filter((name) => !colours().has(name.slice("--lm-".length)));
  expect(values.filter((name) => !all.includes(`var(${name})`))).toEqual([]);
});

it("styles no class that neither a component wears nor a host is offered", () => {
  const styled = new Set([...all.matchAll(/\.(lm-[\w-]+)/g)].map((m) => m[1]));
  const worn = (name: string) => {
    const [base, modifier] = name.split("--");
    return code.includes(name) || (modifier !== undefined && code.includes(`modified("${base}"`) && new RegExp(`\\b${modifier}\\b`).test(code)) || (base === "lm-traffic__light" && code.includes(`kind="${modifier}"`));
  };
  expect([...styled].filter((name) => !HOSTS_CLASSES.includes(name) && !worn(name))).toEqual([]);
  expect(HOSTS_CLASSES.filter((name) => !styled.has(name))).toEqual([]);
});

const BEDS = /^\.lm-(btn|capsule|chip|toolrail__tool|barbtn|stack__row|field|select|switch|choice|setting|bed)(--[\w-]+)?(?![\w-])/;
const subjects = (selector: string) => selector.split(",").map((one) => one.trim().split(/\s+|>/).filter(Boolean).at(-1) ?? "");

it("grounds a control by its bed, never by a background or a ring of its own", () => {
  const painted = rules.filter((r) => r.name !== "bed.css" && subjects(r.selector).some((s) => BEDS.test(s) && !s.includes("::")) && (/(^|[;\s])background(-color)?\s*:/.test(r.body) || (/:focus-visible/.test(r.selector) && /box-shadow/.test(r.body))));
  expect(painted.map((r) => `${r.name}: ${r.selector}`)).toEqual([]);
});

it("leaves a glyph alone the whole of its square, small too", () => {
  const last = (selector: string) => rules.filter((r) => r.name === "button.css" && r.selector === selector).at(-1)!.body;
  for (const selector of [".lm-btn--icon", ".lm-btn--sm.lm-btn--icon"]) expect(last(selector)).toMatch(/padding:\s*0;/);
});

it("stands every row of a list upright", () => {
  const upright = rules.find((r) => r.name === "bed.css" && r.body.trim() === "transform: none;")!;
  expect(subjects(upright.selector)).toEqual([".lm-choice::before", ".lm-setting::before", ".lm-stack__row::before", ".lm-bed--row::before"]);
});

it("starts every bed from none, so a row's ground never reaches a button in it", () => {
  const reset = rules.find((r) => r.name === "bed.css" && r.selector.startsWith(":where("))!;
  const read = [...new Set([...sheet("bed.css").matchAll(/var\((--lm-bed(?:-(?!skew)\w+)?),/g)].map((m) => m[1]))];
  expect(read.filter((name) => !reset.body.includes(`${name}: initial;`))).toEqual([]);
});

it("lays a chosen bed's plate over any ground its host gives it, at rest and under the pointer", () => {
  const grounds = rules.filter((r) => r.name === "bed.css" && /background:/.test(r.body));
  expect(grounds.map((r) => /var\(--lm-bed-lit, var\(--lm-bed/.test(r.body))).toEqual([true, true, true]);
});

it("leans by the one slant, no angle written elsewhere", () => {
  const angled = rules.filter((r) => r.name !== "tokens.css" && /\d(deg|rad|turn)\b|skewX\((?!var\(--lm-bed-skew\))/.test(r.body));
  expect(angled.map((r) => r.selector)).toEqual([".lm-choice[data-selected] .lm-check::after"]);
});

it("leaves the slider's thumb to React Aria: its anchor stated, its transform and its track's layout untouched", () => {
  const body = (selector: string) => rules.filter((r) => r.selector === selector).map((r) => r.body).join();
  expect(body(".lm-slider__thumb")).toMatch(/top: 50%/);
  expect(body(".lm-slider__thumb")).not.toMatch(/transform:/);
  expect(body(".lm-slider__track")).not.toMatch(/display:|align-items/);
});

it("keeps the switch track and knob visible when the system removes backgrounds", () => {
  const contrast = (selector: string) => rules.find((r) => r.name === "calm.css" && r.selector === selector)?.body;
  expect(contrast(".lm-switch")).toMatch(/--lm-bed-line: [1-9]\d*px solid CanvasText;/);
  expect(contrast(".lm-switch::after")).toMatch(/border: [1-9]\d*px solid CanvasText;/);
});

it("clears every blur for a person who asked for no transparency", () => {
  const cleared = declared(rules.find((r) => r.name === "tokens.css" && r.selector.includes("data-reduce-transparency"))!.body);
  const blurs = [...tokens().keys()].filter((name) => /blur|filter/.test(name));
  expect(blurs.filter((name) => !/^(0px|none)$/.test(cleared.get(name) ?? ""))).toEqual([]);
  expect([...all.matchAll(/blur\((?!var\()[^)]*\)/g)].map((m) => m[0])).toEqual([]);
});

it("places by logical sides, or says why it cannot", () => {
  const offending = sheetNames().flatMap((name) => {
    const lines = readFileSync(join(ROOT, "styles", name), "utf8").split("\n");
    return lines.flatMap((line, at) => (/^\s*((margin-|padding-|border-)?(left|right)|text-align: (left|right))\b/.test(line) && !lines[at - 1].includes("physical:") ? [`${name}:${at + 1}`] : []));
  });
  expect(offending).toEqual([]);
});
