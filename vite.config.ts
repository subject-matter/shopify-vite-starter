import { defineConfig } from 'vite'
import shopify from 'vite-plugin-shopify'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // vite-plugin-shopify sets `publicDir: false` by default, so public/ is
  // never copied. We need it: the brand webfonts live there and must land in
  // assets/ for Shopify to serve them from its CDN.
  //
  // Keep public/ FLAT. Vite copies a subfolder as assets/<folder>/ and Shopify
  // rejects every nested file in a theme upload.
  publicDir: 'public',

  build: {
    // assets/ also holds files Vite does not own, so it is never emptied.
    // scripts/clean-stale-assets.mjs removes the previous hashed bundle after
    // each build instead. It only matches theme-*.{css,js}, so the fonts and
    // anything else copied from public/ are left alone.
    emptyOutDir: false,
  },

  plugins: [
    tailwindcss(),
    shopify()
  ]
})
