#!/usr/bin/env bash
# Render the Hack The Algorithms pitch deck to MP4 via HyperFrames.
# Usage: ./render.sh [output_dir]
set -euo pipefail
cd "$(dirname "$0")"

OUTPUT_DIR="${1:-video/hack-algorithm-pitch}"

mkdir -p "$OUTPUT_DIR"
npx --yes hyperframes@0.10.79 render --quality looks -o "$OUTPUT_DIR/hack-algorithm-pitch.mp4"
echo "Rendered: $OUTPUT_DIR/hack-algorithm-pitch.mp4"
