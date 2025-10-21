# Shopify Theme with Vite

A modern Shopify theme development setup using Vite for blazing-fast builds and an optimized development experience.

## 🚀 Tech Stack

- [Vite](https://vitejs.dev/) - Next Generation Frontend Tooling
- [TailwindCSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Shopify CLI](https://shopify.dev/themes/tools/cli) - Official Shopify theme development tools

## 📁 Project Structure

```
├── assets/               # Compiled assets (auto-generated)
├── config/              # Theme settings
├── frontend/
│   └── entrypoints/    # Main entry points for Vite
│       ├── theme.css   # Global styles
│       └── theme.js    # JavaScript entry point
├── layout/             # Theme layout templates
├── sections/          # Theme sections
├── snippets/         # Reusable liquid snippets
└── templates/        # Theme templates
```

## 🔄 How Vite Works in This Theme

### Build Process

1. **Development Mode (`npm run dev`)**
   - Vite starts a development server
   - Provides Hot Module Replacement (HMR)
   - Assets are served from memory for faster development
   - Source maps are generated for debugging

2. **Production Build (`npm run build`)**
   - Vite bundles and optimizes all assets
   - CSS is extracted and minified
   - JavaScript is bundled and code-split
   - Assets are fingerprinted for cache busting

### Asset Pipeline

1. **Entry Points**
   - `frontend/entrypoints/theme.js`: Main JavaScript entry
   - `frontend/entrypoints/theme.css`: Main CSS entry
   - Vite processes these files and their imports

2. **Asset Processing**
   - JavaScript: Bundled and transpiled
   - CSS: Processed with PostCSS and TailwindCSS
   - Images: Optimized and copied to assets directory
   - Other assets: Copied to assets directory

3. **Integration with Shopify**
   - `vite-plugin-shopify` handles asset path resolution
   - Assets are properly referenced in Liquid templates
   - Development assets are served via local Vite server
   - Production assets are served from Shopify CDN

### Development Workflow

1. **Local Development**
   ```bash
   # Start Shopify CLI development server
   npm run shopify-dev

   # In a separate terminal, start Vite
   npm run vite-dev
   ```

2. **Build for Production**
   ```bash
   npm run build
   ```

## 🔧 Configuration Files

- **vite.config.ts**: Vite build configuration
  ```typescript
  export default defineConfig({
    build: {
      emptyOutDir: false,
    },
    plugins: [
      shopify()
    ]
  })
  ```

- **postcss.config.js**: PostCSS configuration for CSS processing
- **tailwind.config.ts**: TailwindCSS configuration

## 📦 Asset Handling

### How Assets are Processed

1. **JavaScript**
   - ES6+ features are transpiled for browser compatibility
   - Modules are bundled efficiently
   - Tree-shaking removes unused code
   - Code splitting for optimal loading

2. **CSS**
   - PostCSS processes modern CSS features
   - TailwindCSS utilities are generated
   - CSS is minified in production
   - Unused CSS is purged in production

3. **Static Assets**
   - Images are optimized
   - Fonts are copied to assets directory
   - SVGs can be imported as components or URLs

### Asset References in Liquid

The `vite-tag` snippet handles asset inclusion:
```liquid
{% render 'vite-tag' with 'theme.js' %}
{% render 'vite-tag' with 'theme.css' %}
```

## 🔍 Development Features

- Hot Module Replacement (HMR)
- Source maps for debugging
- Fast refresh for CSS changes
- Automatic asset optimization
- Development server with HTTPS support

## 📚 Best Practices

1. **Asset Organization**
   - Keep entry points minimal
   - Use dynamic imports for code splitting
   - Organize CSS by component/section

2. **Performance**
   - Leverage code splitting
   - Optimize images
   - Minimize bundle size
   - Use async loading where appropriate

## 🛠 Commands

```bash
# Development
npm run dev          # Start Vite development server
npm run shopify-dev  # Start Shopify CLI server
npm run vite-dev     # Start Vite in watch mode

# Production
npm run build        # Build for production

# Linting
npm run lint         # Run linting
```

## 📝 Notes

- Always run both Shopify CLI and Vite dev servers during development
- Production builds should be tested locally before deployment
- Keep entry points clean and minimal
- Use dynamic imports for better code splitting
- Monitor bundle sizes for optimal performance
