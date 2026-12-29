// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { execSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";

const ROOT = join(import.meta.dirname, "..");
const FOLDERS = ["src", "styles", "test", "checks", "tools", "examples", "showcase"];
const FILE = 500;

const files = FOLDERS.flatMap((folder) => readdirSync(join(ROOT, folder)).map((name) => ({ folder, name, file: `${folder}/${name}`, text: readFileSync(join(ROOT, folder, name), "utf8") })));
const code = files.filter((f) => /\.(ts|tsx|css)$/.test(f.name));
const comment = (line: string) => /^\s*(\/\/|\/\*|\*)/.test(line);
const imports = (text: string) => [...text.matchAll(/^(?:import|export)\b[^;"']*?\bfrom "([^"]+)"|^import "([^"]+)"/gm)].map((m) => m[1] ?? m[2]);

it("a file stays under 500 lines of code", () => {
  expect(code.filter((f) => f.text.split("\n").filter((l) => l.trim() && !comment(l)).length > FILE).map((f) => f.file)).toEqual([]);
});

it("every source names its licence", () => {
  expect(code.filter((f) => !f.text.includes("SPDX-License-Identifier: GPL-3.0-or-later")).map((f) => f.file)).toEqual([]);
});

it("no file is named for having no subject", () => {
  expect(files.filter((f) => /^(util|utils|common|helpers|misc)\./.test(f.name)).map((f) => f.file)).toEqual([]);
});

it("what ships imports React, React Aria, Lucide and itself", () => {
  const allowed = /^(\.\/\w+\.js|react|react-aria-components|lucide-react)$/;
  expect(files.filter((f) => f.folder === "src").flatMap((f) => imports(f.text).filter((to) => !allowed.test(to)).map((to) => `${f.file} imports ${to}`))).toEqual([]);
});

it("no two modules need each other", () => {
  const needs = new Map(files.filter((f) => f.folder === "src").map((f) => [f.name.replace(/\.tsx?$/, ""), imports(f.text).filter((to) => to.startsWith("./")).map((to) => to.slice(2, -3))]));
  const reached = (from: string) => {
    const seen = new Set<string>();
    const next = [...needs.get(from)!];
    for (let at = next.pop(); at; at = next.pop()) if (!seen.has(at)) (seen.add(at), next.push(...needs.get(at)!));
    return seen;
  };
  expect([...needs.keys()].filter((name) => reached(name).has(name))).toEqual([]);
});

it("every component is offered, but the parts of others", () => {
  const offered = imports(files.find((f) => f.file === "src/index.ts")!.text).map((to) => to.slice(2, -3));
  const parts = files.filter((f) => f.folder === "src").map((f) => f.name.replace(/\.tsx?$/, "")).filter((name) => name !== "index" && !offered.includes(name));
  expect(parts.sort()).toEqual(["classes", "fitted", "useElasticOverscroll", "useOverlayScroll"]);
});

it("the package holds what it offers, and nothing of the workshop", () => {
  const { exports, version } = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")) as { exports: Record<string, string | Record<string, string>>; version: string };
  const [packed] = JSON.parse(execSync("npm pack --dry-run --json --ignore-scripts", { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] })) as { files: { path: string }[] }[];
  const held = packed.files.map((f) => f.path);
  const offered = Object.values(exports).flatMap((to) => (typeof to === "string" ? [to] : Object.values(to))).map((path) => path.slice(2));
  expect(offered.filter((path) => !held.includes(path))).toEqual([]);
  expect([...new Set(held.map((path) => path.split("/")[0]))].sort()).toEqual(["LICENSE", "README.md", "dist", "package.json", "styles"]);
  expect(readFileSync(join(ROOT, "dist/colours.h"), "utf8")).toContain(`LUMEN_VERSION "${version}"`);
}, 60_000);
