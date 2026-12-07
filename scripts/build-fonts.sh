#!/usr/bin/env bash
# Rebuild the brand webfaces in public/ from the licensed sources in fonts-src/.
#
# Run this only when a source file changes. The output is committed, so a
# normal build and CI never need it.
#
# Needs uv (https://docs.astral.sh/uv/). It fetches fonttools and brotli into a
# throwaway environment, so nothing is installed globally.
#
#   ./scripts/build-fonts.sh
#
# The subset below is deliberate, not a default:
#   U+0000-00FF  Basic Latin + Latin-1
#   U+0100-017F  Latin Extended-A  <- the Maori macrons live here. Keep it.
#   U+0180-024F  Latin Extended-B
#   U+2000-206F  General punctuation (quotes, dashes, ellipsis)
#   U+20A0-20BF  Currency symbols
#   U+2122       Trademark
#   U+2190-2193  Arrows
#   U+2212       Minus
#   U+25A0-25FF  Geometric shapes
#   U+FB01-FB02  fi / fl ligatures
#
# Dropping a range here silently replaces glyphs with tofu on the storefront.
# Check the result before committing:
#   full WOFF2 was 832 KB across 13 faces; this subset is 316 KB.

set -euo pipefail

cd "$(dirname "$0")/.."

RANGES='U+0000-00FF,U+0100-017F,U+0180-024F,U+2000-206F,U+20A0-20BF,U+2122,U+2190-2193,U+2212,U+25A0-25FF,U+FB01-FB02'
FEATURES='kern,liga,calt,ccmp,locl,mark,mkmk,frac,tnum,onum,salt,ss01,ss02'

if [ ! -d fonts-src ]; then
  echo "error: fonts-src/ is missing. It holds the licensed source files." >&2
  exit 1
fi

shopt -s nullglob
sources=(fonts-src/*.otf fonts-src/*.ttf)
if [ ${#sources[@]} -eq 0 ]; then
  echo "error: no .otf or .ttf files in fonts-src/." >&2
  exit 1
fi

mkdir -p public

for src in "${sources[@]}"; do
  stem=$(basename "${src%.*}")
  out="public/${stem}.woff2"
  echo "subsetting ${stem}"
  uv run --quiet --with fonttools --with brotli pyftsubset "$src" \
    --output-file="$out" \
    --flavor=woff2 \
    --unicodes="$RANGES" \
    --layout-features="$FEATURES" \
    --no-hinting \
    --desubroutinize \
    --drop-tables+=DSIG
done

echo
echo "public/ is now:"
ls -la public/*.woff2 | awk '{printf "  %-40s %7d bytes\n", $9, $5}'
echo
echo "Total: $(du -sh public | cut -f1)"
echo
echo "Next: pnpm build, then commit public/ and assets/."
