import type { Config } from 'tailwindcss'

export default {
  content: ['./*/*.{liquid,json,js}'],
  theme: {
    container: {
      padding: '2rem',
    },
    extend: {
      colors: {
        'primary': '#FF00FF',
        'secondary': '#00FF00',
      },
    },
  },
  plugins: []
} satisfies Config
