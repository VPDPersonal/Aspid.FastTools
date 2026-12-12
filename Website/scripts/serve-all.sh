#!/bin/sh
# Build and serve both locales. Use --stop to stop this checkout's server.
set -eu
exec node "$(dirname "$0")/serve-all.mjs" "$@"
