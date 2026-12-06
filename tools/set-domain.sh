#!/usr/bin/env bash
# Point the site at the domain it is actually deployed on.
#
#   ./tools/set-domain.sh https://avenorai.netlify.app
#
# Rewrites the placeholder in every page, the sitemap and robots.txt, then
# leaves you to commit. Canonical, og:url and og:image all move together, which
# is what a link-preview crawler needs.
set -euo pipefail

NEW="${1:-}"
if [ -z "$NEW" ]; then
  echo "usage: ./tools/set-domain.sh https://your-domain.netlify.app" >&2
  exit 2
fi
NEW="${NEW%/}"
OLD="https://avenor.netlify.app"

if [ "$NEW" = "$OLD" ]; then
  echo "already $OLD, nothing to do"
  exit 0
fi

files=$(grep -rl "$OLD" --include="*.html" --include="*.xml" --include="*.txt" . || true)
if [ -z "$files" ]; then
  echo "no placeholder found; nothing to do"
  exit 0
fi

echo "$files" | while read -r f; do
  sed -i "s|$OLD|$NEW|g" "$f"
  echo "  updated $f"
done

echo
echo "domain set to $NEW"
echo "next: node tools/check-preview.js $NEW/"
