import { fileURLToPath } from "node:url";

import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    // Resolves the `@/*` alias straight from tsconfig.json.
    tsconfigPaths: true,
    alias: {
      // Vitest has no `react-server` condition, so the real `server-only`
      // marker would throw on import. The Next build still enforces the
      // client/server boundary for real.
      "server-only": fileURLToPath(
        new URL("./node_modules/server-only/empty.js", import.meta.url),
      ),
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
    // Playwright owns e2e/ — Vitest must not try to run those.
    exclude: ["node_modules/**", ".next/**", "e2e/**"],
    css: true,
    restoreMocks: true,
    coverage: {
      provider: "v8",
      reporter: ["text", "lcov", "html"],
      reportsDirectory: "./coverage",
      // Coverage is measured over logic, not presentation: routes, layout and
      // section components are exercised end-to-end by Playwright instead.
      include: [
        "src/lib/**/*.ts",
        "src/hooks/**/*.ts",
        "src/components/ui/**/*.tsx",
        "src/data/**/*.ts",
      ],
      exclude: [
        "src/**/*.{test,spec}.{ts,tsx}",
        "src/**/*.d.ts",
        // Driven entirely through the DOM; all four forms are covered
        // end-to-end in `e2e/forms.spec.ts`, including validation, error
        // focus management and the success state.
        "src/hooks/use-enquiry-form.ts",
      ],
      // Set just under the current numbers: a drop fails CI, small refactors
      // don't.
      thresholds: {
        statements: 85,
        branches: 75,
        functions: 85,
        lines: 85,
      },
    },
  },
});
