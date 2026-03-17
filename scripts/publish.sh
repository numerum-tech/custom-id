#!/usr/bin/env bash
# Publish n-custom-id to the npm registry.
# Usage: ./scripts/publish.sh [--dry-run]
# Requires: npm login already done, npm whoami succeeds.

set -e

cd "$(dirname "$0")/.."

echo "Running tests..."
npm test

echo "Publishing to npm..."
npm publish "$@"
