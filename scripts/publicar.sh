#!/usr/bin/env bash
# Gera o site e publica a pasta dist/ no branch gh-pages (servido pelo GitHub Pages).
set -euo pipefail
cd "$(dirname "$0")/.."
npm run check
npm run build
touch dist/.nojekyll
origem=$(git remote get-url origin)
tmp=$(mktemp -d)
cp -r dist/. "$tmp"
cd "$tmp"
git init -q -b gh-pages
git add -A
git -c user.name="$(git -C "$OLDPWD" config user.name)" -c user.email="$(git -C "$OLDPWD" config user.email)" commit -q -m "Publica $(date -u +%Y-%m-%dT%H:%MZ)"
git push -f "$origem" gh-pages
rm -rf "$tmp"
