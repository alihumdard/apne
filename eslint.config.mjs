import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      // French copy is apostrophe-dense ("l'emploi", "d'emploi"). JSX escaping
      // would make `messages/fr.json` unreadable, and React escapes text nodes
      // on render anyway, so the rule costs legibility without adding safety.
      "react/no-unescaped-entities": "off",

      // Design tokens are only enforceable if hardcoded colours cannot compile.
      // Raw palette values live in src/app/globals.css (Layer 1) and nowhere else.
      "no-restricted-syntax": [
        "error",
        {
          selector: "Literal[value=/#[0-9a-fA-F]{3,8}\\b/]",
          message:
            "Couleur codée en dur. Utilisez un token sémantique (bg-primary, text-status-pending…) — voir src/app/globals.css.",
        },
        {
          selector:
            "Literal[value=/\\b(bg|text|border|ring|fill|stroke|from|via|to)-\\[#/]",
          message:
            "Classe Tailwind arbitraire avec couleur. Utilisez un token sémantique — voir src/app/globals.css.",
        },
      ],
    },
  },
  {
    // Fixtures must be reproducible: a random seed reshuffles the demo on every
    // refresh and makes screenshots non-comparable.
    files: ["src/mocks/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-properties": [
        "error",
        {
          object: "Math",
          property: "random",
          message:
            "Fixtures doivent être déterministes. Utilisez le PRNG seedé de src/mocks/seed.ts.",
        },
      ],
    },
  },
]);

export default eslintConfig;
