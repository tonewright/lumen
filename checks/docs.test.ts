// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { expect, it } from "vitest";

const ROOT = join(import.meta.dirname, "..");
const LINES = 200;
const TEXT = 24_000;
const STATUS = 300;

const markdown = (folder: string) => readdirSync(join(ROOT, folder), { withFileTypes: true }).filter((d) => d.isFile() && d.name.endsWith(".md")).map((d) => (folder ? `${folder}/${d.name}` : d.name));
const subjects = markdown("docs");
const docs = [...markdown("").filter((f) => f !== "AGENTS.md"), ...subjects].map((file) => ({ file, text: readFileSync(join(ROOT, file), "utf8") }));
const prose = (text: string) => text.split("```").filter((_, i) => i % 2 === 0).join("");
const anchors = (text: string) => prose(text).split("\n").filter((l) => /^#+ /.test(l)).map((l) => l.replace(/^#+ /, "").toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, "").replaceAll(" ", "-"));

it("a doc opens with its state, a date and what it covers, and stays short", () => {
  const status = (text: string) => text.split("\n\n")[1]?.replaceAll("\n", " ") ?? "";
  expect(docs.filter(({ text }) => !/^\*\*Status:\*\* (built|partly built|design|superseded|record), \d{4}-\d\d-\d\d\. \S/.test(status(text)) || status(text).length > STATUS).map((d) => d.file)).toEqual([]);
  expect(docs.filter(({ text }) => text.trimEnd().split("\n").length > LINES || prose(text).length > TEXT).map((d) => d.file)).toEqual([]);
});

it("every doc of docs/ has a row in the index", () => {
  const index = docs.find((d) => d.file === "DECISIONS.md")!.text;
  expect(subjects.filter((f) => !index.split("\n").some((l) => l.startsWith("- **") && l.includes(`](${f})`)))).toEqual([]);
});

it("a doc's link lands on a file here, and on a heading of it", () => {
  const broken = docs.flatMap(({ file, text }) =>
    [...prose(text).matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]).filter((to) => !/^https?:/.test(to)).filter((to) => {
      const [path, heading] = to.split("#");
      const at = path ? join(ROOT, dirname(file), path) : join(ROOT, file);
      return !existsSync(at) || (heading !== undefined && !anchors(readFileSync(at, "utf8")).includes(heading));
    }).map((to) => `${file}: ${to}`),
  );
  expect(broken).toEqual([]);
});
