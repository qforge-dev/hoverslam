#!/usr/bin/env bash
# Download a training run's exam flights from the rocket-flights volume into the viewer.
# Usage: bun run fetch NAME   (run again to pick up new exams)
set -euo pipefail
name="${1:?usage: fetch.sh NAME}"
cd "$(dirname "$0")/.."
mkdir -p "public/runs/$name"
# The Labqoat project is set in training/pyproject.toml.
(cd training && lab volume get rocket-flights "$name" "../public/runs/$name")
echo "Fetched $name into public/runs/$name"
