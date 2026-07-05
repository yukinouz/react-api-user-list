import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import eslintConfigPrettier from "eslint-config-prettier";
import globals from "globals";

export default defineConfig(
  { ignores: ["dist", "node_modules", "coverage"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["**/*.{ts,tsx}"],
    // React Hooks と Fast Refresh 用プラグイン
    plugins: { "react-hooks": reactHooks, "react-refresh": reactRefresh },
    // window 等のブラウザグローバルを未定義エラーにしない
    languageOptions: { globals: { ...globals.browser } },
    rules: {
      ...reactHooks.configs.recommended.rules,
      // コンポーネント以外の export は警告（定数 export は許可）
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],
    },
  },
  // Prettier と競合するフォーマット系ルールを無効化
  eslintConfigPrettier,
);
