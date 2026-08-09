import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";

const eslintConfig = defineConfig([
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "coverage/**",
    "playwright-report/**",
    "test-results/**",
    "next-env.d.ts",
  ]),

  ...nextVitals,
  ...nextTs,

  {
    rules: {
      // Unused vars are an error, but `_`-prefixed ones are an explicit opt-out.
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { prefer: "type-imports", fixStyle: "inline-type-imports" },
      ],
      // Read env through `@/env` so it stays validated in one place.
      "no-restricted-properties": [
        "error",
        {
          object: "process",
          property: "env",
          message:
            "Import the validated `env` object from '@/env' instead of reading process.env directly.",
        },
      ],
      "no-console": ["warn", { allow: ["warn", "error"] }],
      eqeqeq: ["error", "always", { null: "ignore" }],
    },
  },

  {
    // These files are the ones allowed to touch raw process.env.
    files: [
      "src/env.ts",
      "*.config.{ts,mts,js,mjs}",
      "e2e/**/*.ts",
      "vitest.setup.ts",
    ],
    rules: {
      "no-restricted-properties": "off",
    },
  },

  {
    // Tests assert on console output and stub globals.
    files: ["src/**/*.{test,spec}.{ts,tsx}", "e2e/**/*.ts"],
    rules: {
      "no-console": "off",
    },
  },

  // Must stay last: turns off stylistic rules that conflict with Prettier.
  prettier,
]);

export default eslintConfig;
