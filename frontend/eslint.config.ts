import js from "@eslint/js";
import tseslint from "typescript-eslint";
import pluginReact from "eslint-plugin-react";
import { globalIgnores } from "eslint/config";

export default tseslint.config([
  globalIgnores(["dist", "build", "node_modules", ".react-router/types"]),
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    extends: [js.configs.recommended, tseslint.configs.recommended],
    basePath: "./src",
    ignores: ["/dist", "node_modules"],
    plugins: { react: pluginReact },
    rules: {
      ...js.configs.recommended.rules,
      ...pluginReact.configs.recommended.rules,
      "@typescript-eslint/no-unused-imports": "error",
    },
    ...tseslint.configs.eslintRecommended,
  },
]);
