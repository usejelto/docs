// ESLint for the documentation's browser code, its tests and the build and
// check scripts. `make lint` runs it; tsc (`make typecheck`) owns type errors, so
// this config adds the recommended JavaScript, TypeScript and React Hooks rules
// on top.
import js from '@eslint/js'
import reactHooks from 'eslint-plugin-react-hooks'
import globals from 'globals'
import ts from 'typescript-eslint'

export default ts.config(
  // Build output, the generated agent twins and vendored snapshots (the shared
  // UI and the quality tools: their producers lint them).
  { ignores: ['dist/', 'agents/', 'vendor/', 'web/vendor/', 'coverage/'] },
  js.configs.recommended,
  ts.configs.recommended,
  {
    // The enhancements in web/ run in the reader's browser.
    files: ['web/**'],
    languageOptions: { globals: { ...globals.browser } },
    plugins: { 'react-hooks': reactHooks },
    rules: { 'react-hooks/rules-of-hooks': 'error', 'react-hooks/exhaustive-deps': 'error' },
  },
  {
    // Build, content-check and vendor-check scripts and the tool configuration
    // run in Node.
    files: ['*.js', '*.mjs', '*.ts', 'tests/**'],
    languageOptions: { globals: { ...globals.node } },
  },
)
