import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'docs-embed-assets',
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'PLACEHOLDER', source: 'Run npm run build in docs to build the documentation assets.\n' })
        for (const [name, source] of [
          ['mascot-mark.svg', 'brand/mascot-mark.svg'],
          ['favicon.svg', 'brand/favicon.svg'],
          ['favicon.ico', 'brand/favicon.ico'],
          ['JELTO-BRAND-NOTICE.txt', 'brand/NOTICE.txt'],
          ['OFL-DM-Sans.txt', 'fonts/OFL-DM-Sans.txt'],
        ]) {
          this.emitFile({
            type: 'asset',
            name,
            originalFileName: 'web/vendor/' + source,
            source: readFileSync(new URL('./web/vendor/' + source, import.meta.url)),
          })
        }
      },
    },
  ],
  // web/vendor/ui is linked into node_modules; both sides must share one React.
  resolve: { dedupe: ['react', 'react-dom'] },
  base: '/docs/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsInlineLimit: 0,
    manifest: 'manifest.json',
    rollupOptions: { input: fileURLToPath(new URL('./web/main.tsx', import.meta.url)) },
  },
  test: {
    include: ['web/**/*.test.{ts,tsx}'],
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./web/test-setup.ts'],
  },
})
