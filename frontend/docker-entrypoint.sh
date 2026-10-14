#!/bin/sh
set -e

# Install dependencies if node_modules is missing or incomplete
if [ ! -d node_modules ] || [ ! -f node_modules/next/package.json ]; then
  npm install
fi

exec "$@"
