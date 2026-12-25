import { defineConfig } from "vitest/config";

export default defineConfig({
  root: "showcase",
  server: { port: 5273, strictPort: true },
  esbuild: { jsx: "automatic" },
  test: {
    root: ".",
    include: ["{test,checks}/**/*.test.{ts,tsx}"],
    setupFiles: ["./test/setup.ts"],
  },
});
