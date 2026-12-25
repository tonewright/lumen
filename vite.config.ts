// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { readdirSync } from "node:fs";
import { join } from "node:path";
import type { Plugin } from "vite";
import { defineConfig } from "vitest/config";
import { offered } from "./tools/offered.ts";

const SRC = join(import.meta.dirname, "src");

/** `virtual:offered`: every component's props as the types say them now, read again as a file of `src/` changes. */
function props(): Plugin {
  const id = "\0virtual:offered";
  return {
    name: "lumen-offered",
    resolveId: (asked) => (asked === "virtual:offered" ? id : undefined),
    load(asked) {
      if (asked !== id) return;
      for (const file of readdirSync(SRC)) this.addWatchFile(join(SRC, file));
      return `export default ${JSON.stringify(offered())}`;
    },
  };
}

export default defineConfig({
  root: "showcase",
  server: { port: 5273, strictPort: true },
  plugins: [props()],
  resolve: { alias: { "@lumen/core": join(SRC, "index.ts") } },
  esbuild: { jsx: "automatic" },
  test: {
    root: ".",
    include: ["{test,checks}/**/*.test.{ts,tsx}"],
    setupFiles: ["./test/setup.ts"],
  },
});
