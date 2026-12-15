import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";

const eslintConfig = defineConfig([
  // Generic JS rules (no-unused-vars etc). eslint-config-next omits these.
  js.configs.recommended,

  // Next.js rules incl. Core Web Vitals (no-img-element, no-sync-scripts, ...)
  ...nextVitals,

  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),

  // Must stay last: disables stylistic rules that would fight Prettier.
  prettier,
]);

export default eslintConfig;
