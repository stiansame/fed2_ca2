import js from "@eslint/js";
import globals from "globals";
import prettier from "eslint-config-prettier";
import jsdoc from "eslint-plugin-jsdoc";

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
    plugins: { jsdoc },
    rules: {
      "jsdoc/require-jsdoc": [
        "error",
        {
          publicOnly: true,
          require: {
            FunctionDeclaration: true,
            ArrowFunctionExpression: true,
            FunctionExpression: true,
          },
        },
      ],
      "jsdoc/require-param": "error",
      "jsdoc/require-param-type": "error",
      "jsdoc/require-returns": "error",
      "jsdoc/require-returns-type": "error",
      "jsdoc/check-param-names": "error",
      "jsdoc/check-types": "error",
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
