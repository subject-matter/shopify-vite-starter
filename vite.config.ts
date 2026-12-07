import { defineConfig } from 'vite'
import shopify from 'vite-plugin-shopify'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  build: {
    emptyOutDir: false,
  },
  plugins: [
    tailwindcss(),
    shopify()
  ]
})
