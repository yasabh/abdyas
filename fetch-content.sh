#!/bin/sh
# Workers Builds only: clone the private content repo into content/ before the build.
# Needs the build secret CONTENT_TOKEN: a fine-grained GitHub token, read-only on abdyas-content.
# The token goes in a header, not the URL, so it is never saved in content/.git/config.
set -eu
cd "$(dirname "$0")"
rm -rf content
auth=$(printf 'x-access-token:%s' "$CONTENT_TOKEN" | base64 | tr -d '\n')
git -c http.extraHeader="Authorization: Basic $auth" \
  clone --quiet --depth 1 https://github.com/yasabh/abdyas-content.git content
echo "content: $(git -C content log -1 --format=%h)"
