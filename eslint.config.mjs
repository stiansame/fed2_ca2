import js from "@eslint/js";
import globals from "globals";
import prettier from "eslint-config-prettier";

export default [
  { ignores: ["node_modules/", "css/", "**/*.min.js"] },
  js.configs.recommended,
  // Prettier before our rules: it would otherwise switch off no-multiple-empty-lines and no-trailing-spaces.
  prettier,
  {
    files: ["js/**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: { ...globals.browser, feather: "readonly" },
    },
    rules: {
      "no-multiple-empty-lines": ["error", { max: 1, maxEOF: 0, maxBOF: 0 }],
      "prefer-const": "error",
      "no-unused-expressions": "error",
      "consistent-return": "error",
      "prefer-template": "error",
      "no-trailing-spaces": "error",
    },
  },
  {
    files: ["tailwind.config.js"],
    languageOptions: { sourceType: "commonjs", globals: globals.node },
  },
];
