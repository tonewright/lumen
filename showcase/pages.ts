// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import type { ComponentType } from "react";
import read from "virtual:offered";
import type { Offered } from "../tools/offered.ts";
import { examplesOf, spoken, type Example } from "./source.js";

const offered: Offered[] = read;
const drawn = import.meta.glob<Record<string, ComponentType>>("../examples/*.tsx", { eager: true });
const written = import.meta.glob<string>("../examples/*.tsx", { eager: true, query: "?raw", import: "default" });

export interface Page {
  id: string;
  title: string;
  offers: Offered[];
  examples: (Example & { Drawn: ComponentType })[];
}

/** A page for each file of `examples/`, with what the file of `src/` it is named for offers. */
export const PAGES: Page[] = Object.entries(drawn)
  .map(([path, module]) => {
    const id = path.slice("../examples/".length, -".tsx".length);
    return {
      id,
      title: spoken(id),
      offers: offered.filter((one) => one.file === id),
      examples: examplesOf(written[path]).map((example) => ({ ...example, Drawn: module[example.name] })),
    };
  })
  .sort((a, b) => a.title.localeCompare(b.title));
