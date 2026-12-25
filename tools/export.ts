// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { colours, type Rgba } from "./colours.ts";
import { ROOT } from "./sheets.ts";

const two = (v: number) => Math.round(v).toString(16).padStart(2, "0");
const unit = (v: number) => Number(v.toFixed(4));
const hex = ({ r, g, b }: Rgba) => `${two(r)}${two(g)}${two(b)}`;

/** The colours in the W3C's Design Tokens format, for code that reads no stylesheet. */
export function json(version: string): string {
  const tokens = [...colours()].map(([role, c]) => [role, { $type: "color", $value: { colorSpace: "srgb", components: [c.r / 255, c.g / 255, c.b / 255].map(unit), alpha: unit(c.a), hex: `#${hex(c)}` } }]);
  return `${JSON.stringify({ $description: `Lumen ${version}: every colour of the look.`, ...Object.fromEntries(tokens) }, null, 2)}\n`;
}

/** The colours as a C header of `0xRRGGBBAA` macros, for a native build. */
export function header(version: string): string {
  const macros = [...colours()].map(([role, c]) => `#define LUMEN_${role.replaceAll("-", "_").toUpperCase()} 0x${(hex(c) + two(c.a * 255)).toUpperCase()}u`);
  return ["// SPDX-FileCopyrightText: 2026 stringwright", "// SPDX-License-Identifier: GPL-3.0-or-later", "", `/* Every colour of Lumen ${version} as 0xRRGGBBAA. Written by Lumen's tools/export.ts: export again, never edit. */`, "#pragma once", "", `#define LUMEN_VERSION "${version}"`, "", ...macros, ""].join("\n");
}

if (process.argv[1]?.endsWith("export.ts")) {
  const { version } = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));
  mkdirSync(join(ROOT, "dist"), { recursive: true });
  writeFileSync(join(ROOT, "dist/colours.json"), json(version));
  writeFileSync(join(ROOT, "dist/colours.h"), header(version));
}
