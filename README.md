# Shopify Theme with Vite

A Shopify theme development setup using Vite, Tailwind 4 and the Shopify CLI.

## Tech stack

- [Vite](https://vitejs.dev/) — build and dev server
- [Tailwind 4](https://tailwindcss.com/) — through `@tailwindcss/vite`
- [Shopify CLI](https://shopify.dev/themes/tools/cli) — pinned as a devDependency

## Starting a project

```bash
pnpm install
```

Then point the CLI at the store. Create `shopify.theme.toml`:

```toml
[environments.development]
store = "your-store.myshopify.com"
```

Then replace the placeholder tokens in `frontend/styles/tokens.css`.

## Commands

| Command | What it does |
| --- | --- |
| `pnpm dev` | Vite dev server with HMR |
| `pnpm theme:dev` | Shopify CLI preview |
| `pnpm build` | Production build, then clears stale hashed assets |
| `pnpm theme:check` | Theme Check, fails on errors only |

**Do not run `pnpm build` while `pnpm dev` runs.** The build rewrites
`snippets/vite-tag.liquid` to built assets and the preview stops loading live
code. Restart `pnpm dev` after a build.

## Project structure

```
├── assets/                  # Build output, plus static files. Committed.
├── config/                  # Theme settings
├── frontend/
│   ├── entrypoints/
│   │   ├── theme.css        # Imports Tailwind, @source globs, base layer
│   │   └── theme.js         # JavaScript entry
│   └── styles/
│       └── tokens.css       # THE ONE FILE TO EDIT PER PROJECT
├── layout/
├── scripts/
│   └── clean-stale-assets.mjs
├── sections/
├── snippets/
│   └── vite-tag.liquid      # Generated. Do not edit.
└── templates/
```

## Design tokens

Tailwind 4 has no `tailwind.config.js`. Tokens live in
`frontend/styles/tokens.css`, which the entrypoint imports. That is the only
file you edit to re-skin the theme.

Every token becomes a custom property on `:root`, and every utility compiles to
`var(--token)`:

```css
@theme {
  --color-brand: #0f172a;
}
```

gives you `bg-brand`, `text-brand`, `border-brand` and `ring-brand`.

The prefix decides which utilities appear. `--color-brand` works;
`--brand-color` gives you nothing. The file lists every prefix.

A plain `@theme` prunes a token nothing uses. Tokens you read directly from
hand-written CSS or a Liquid `{% style %}` block belong in `@theme static`.

Because utilities resolve to `var(--token)`, a Liquid snippet rendered after
the bundle can feed any token from a theme setting, and every utility follows.
That is how you give a merchant editable colours without a second system.

## Assets and Shopify

Shopify does not run the build. A GitHub-connected theme is uploaded as it sits
in the branch, so `assets/theme-*.{css,js}` and `snippets/vite-tag.liquid` are
committed and must match a clean build of the committed source.

`vite.config.ts` sets `emptyOutDir: false`, because `assets/` also holds files
Vite does not own. `pnpm build` therefore runs `scripts/clean-stale-assets.mjs`
afterwards, which deletes any hashed bundle the manifest no longer names.

Keep theme assets flat. A Vite `public` subfolder copies into
`assets/<folder>/` and Shopify rejects every nested file.

## CI

| Workflow | What it checks |
| --- | --- |
| Theme Check | `shopify theme check --fail-level error` |
| Build | A frozen install reproduces the committed bundle, and the Vite snippet holds no localhost URL |
| Release Please | Keeps a release PR open against `main` |

The previous `shopify/theme-check-action@v1` fails on every run in every repo,
whatever the theme holds: it calls `git fetch --depth=0` internally and git
2.56 rejects a depth of 0. Theme Check now ships inside the Shopify CLI, so CI
calls the pinned devDependency.

`shopify/lighthouse-ci-action@v1` is dead the same way. Its Docker image pins
Ruby 2.7 and `gem install shopify-cli` now needs Ruby 3.2 or newer through
nokogiri. Do not add it.

## Releases

Release Please, `node` release type. **This repo uses Conventional Commits.**

A commit subject must open with a type: `feat:`, `fix:`, `perf:`, `a11y:`,
`content:`, `chore:`, `docs:`, `build:`, `ci:` or `refactor:`. A commit without
one moves no version and stays out of the changelog. `feat:` bumps the minor,
`fix:` the patch, and a `!` or a `BREAKING CHANGE:` footer the major.

Before the first release PR appears, enable **Allow GitHub Actions to create
and approve pull requests** in the repository or organisation Actions settings.
Without it the job fails with a 403.

## Starter debt

None outstanding. The demo sections came from the TailwindUI ecommerce kit and
originally held 27 hardcoded `tailwindui.com` images, hardcoded shipping and
warranty claims, dead `@tailwindcss/aspect-ratio` classes and 81 HTML
comments. All of it is replaced: media comes from image settings, claims come
from settings with no defaults, and Theme Check runs with nothing suppressed.

One warning stands on purpose. `snippets/quick-view.liquid` has no opener, so
Theme Check reports `OrphanedSnippet`. That is accurate — it is a pattern to
build on. Its comment says to wire it to a native `<dialog>` with
`showModal()`.
