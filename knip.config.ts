// Knip: files nothing imports, unused exports and dependencies, and
// dependencies used but not declared. `make deadcode` runs it. Tests count as
// users. Everything a tool loads without an import is named here, with why.
import type { KnipConfig } from 'knip'

const config: KnipConfig = {
  entry: [
    // The vendored-snapshot check, run by `make vendor-check`; Knip reads
    // package.json scripts, not the Makefile. web/main.tsx, the Vite input, and
    // the npm scripts' files are found already.
    'vendor-check.mjs',
  ],
  // web/vendor/ is a vendored snapshot of another repository (the shared UI
  // as @jelto/ui, the brand and the fonts), checked by vendor-check.mjs and
  // reviewed where it is produced. shiki is imported only there;
  // Knip counts it as a peer dependency the @jelto/ui package declares.
  project: ['web/**/*.{ts,tsx}', '!web/vendor/**', 'tests/**/*.mjs', '*.{js,mjs,ts}'],
  // make format-check runs it; Knip reads package.json scripts, not the Makefile.
  ignoreDependencies: ['prettier'],
}

export default config
