// vite.config.ts sets emptyOutDir: false, because assets/ also holds files
// Vite does not own. Every build therefore leaves the previous hashed bundle
// behind. Left alone, the repo collects dead stylesheets and scripts and
// uploads them to the store.
//
// This removes any hashed bundle the current manifest does not name. It runs
// after the build, through the postbuild script.

import { readFile, readdir, rm } from 'node:fs/promises'
import { join } from 'node:path'

const ASSETS = 'assets'
const MANIFEST = join(ASSETS, '.vite', 'manifest.json')
const HASHED = /^.+-[A-Za-z0-9_-]{8}\.(css|js)$/

const manifest = JSON.parse(await readFile(MANIFEST, 'utf8'))

const live = new Set()
for (const entry of Object.values(manifest)) {
  if (entry.file) live.add(entry.file.replace(/^assets\//, ''))
  for (const css of entry.css ?? []) live.add(css.replace(/^assets\//, ''))
}

const stale = (await readdir(ASSETS)).filter(
  (name) => HASHED.test(name) && !live.has(name)
)

for (const name of stale) {
  await rm(join(ASSETS, name))
  console.log(`Removed stale asset: ${name}`)
}

console.log(
  stale.length
    ? `Removed ${stale.length} stale asset(s).`
    : 'No stale assets.'
)
