import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Enforce modular monolith boundaries: external code may only import from a module's index.ts.
  {
    files: ["src/**/*.{ts,tsx,js,jsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              regex: "^@/modules/[^/]+/(?!index(\\.ts)?$).+",
              message:
                "Import only from a module's public index.ts entry point (e.g., '@/modules/fixtures').",
            },
            {
              regex: "modules/[^/]+/(?!index(\\.ts)?$).+",
              message:
                "Import only from a module's public index.ts entry point.",
            },
          ],
        },
      ],
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "MemberExpression[object.name='process'][property.name='env']",
          message:
            "Read process.env only inside src/lib/env (use @/lib/env/client or @/lib/env/server).",
        },
        {
          selector:
            "MemberExpression[object.name='process'][property.value='env']",
          message:
            "Read process.env only inside src/lib/env (use @/lib/env/client or @/lib/env/server).",
        },
        {
          selector:
            "MemberExpression[property.name='env'][object.property.name='process']",
          message:
            "Read process.env only inside src/lib/env (use @/lib/env/client or @/lib/env/server).",
        },
        {
          selector:
            "VariableDeclarator[init.name='process'] ObjectPattern Property[key.name='env']",
          message:
            "Read process.env only inside src/lib/env (use @/lib/env/client or @/lib/env/server).",
        },
        {
          selector:
            "VariableDeclarator[init.name='process'] ObjectPattern Property[key.value='env']",
          message:
            "Read process.env only inside src/lib/env (use @/lib/env/client or @/lib/env/server).",
        },
      ],
    },
  },
  {
    files: ["src/lib/env/**/*.{ts,tsx,js,jsx}"],
    rules: {
      "no-restricted-syntax": "off",
    },
  },
  {
    files: ["src/modules/**/*.{ts,tsx,js,jsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              regex: "^@/modules/[^/]+/(?!index(\\.ts)?$).+",
              message:
                "Import only from a module's public index.ts entry point (e.g., '@/modules/fixtures').",
            },
            {
              regex: "modules/[^/]+/(?!index(\\.ts)?$).+",
              message:
                "Import only from a module's public index.ts entry point.",
            },
            {
              regex: "^\\.\\./(?!\\.\\./)[^/]+/(?!index(\\.ts)?$).+",
              message:
                "Cross-module imports must go through the target module's index.ts.",
            },
          ],
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
