// Build config for the editor client (separate from the Slidev decks' vite.config.js).
import { defineConfig } from 'vite'
import { cpSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const here = fileURLToPath(new URL('.', import.meta.url))
const fonts = fileURLToPath(new URL('../../node_modules/@excalidraw/excalidraw/dist/prod/fonts', import.meta.url))

export default defineConfig({
  root: here,
  base: '/',
  publicDir: false,
  define: { 'process.env.IS_PREACT': JSON.stringify('false') },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    chunkSizeWarningLimit: 6000,
    rollupOptions: { onwarn(w, warn) { if (w.code !== 'MODULE_LEVEL_DIRECTIVE') warn(w) } },
  },
  plugins: [{
    // Serve Excalidraw's hand-drawn fonts locally (no CDN needed on the LAN).
    name: 'excalidraw-fonts',
    writeBundle(opts) { cpSync(fonts, `${opts.dir}/fonts`, { recursive: true }) },
  }],
  server: { proxy: { '/api': 'http://127.0.0.1:3040' } },
})
