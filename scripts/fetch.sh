#!/usr/bin/env bash
# Download a training run's exam flights from the rocket-flights volume into the viewer.
# Usage: ./scripts/fetch.sh NAME   (run again to pick up new exams)
set -euo pipefail
name="${1:?usage: fetch.sh NAME}"
cd "$(dirname "$0")/.."
mkdir -p "viewer/runs/$name"
lab volume get rocket-flights "$name" "viewer/runs/$name"
echo "Fetched $name into viewer/runs/$name"
