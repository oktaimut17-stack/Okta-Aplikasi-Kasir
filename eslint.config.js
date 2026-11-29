import js from '@eslint/js' // Aturan dasar pemeriksaan JavaScript.
import globals from 'globals' // Definisi global lingkungan browser.
import reactHooks from 'eslint-plugin-react-hooks' // Aturan penggunaan React Hooks.
import reactRefresh from 'eslint-plugin-react-refresh' // Aturan React Fast Refresh.
import { defineConfig, globalIgnores } from 'eslint/config' // Helper konfigurasi ESLint modern.

export default defineConfig([
  globalIgnores(['dist']), // Abaikan berkas hasil build.
  {
    files: ['**/*.{js,jsx}'], // Terapkan aturan pada berkas JavaScript dan JSX.
    extends: [
      js.configs.recommended, // Aktifkan aturan JavaScript yang direkomendasikan.
      reactHooks.configs.flat.recommended, // Periksa aturan pemanggilan Hooks.
      reactRefresh.configs.vite, // Periksa kompatibilitas Fast Refresh.
    ],
    languageOptions: {
      globals: globals.browser, // Kenali API bawaan browser.
      parserOptions: { ecmaFeatures: { jsx: true } }, // Izinkan sintaks JSX.
    },
  },
])
