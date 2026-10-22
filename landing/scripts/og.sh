#!/bin/sh
# Render the share images and favicon PNGs with headless Chrome.
#
#     sh landing/scripts/og.sh
set -e
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
TMP="$(mktemp -d)"
shot() { # url width height out [extra flags]
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --virtual-time-budget=4000 --user-data-dir="$TMP/profile" \
    --allow-file-access-from-files --window-size="$2,$3" --screenshot="$4" $5 "$1" 2>/dev/null
}

for v in main falcon-9 super-heavy; do
  out=media/og.png; [ "$v" = main ] || out="media/og-$v.png"
  shot "file://$PWD/og/og.html?v=$v" 1200 630 "$PWD/$out"
done

# The favicon as PNG, for browsers and home screens that don't take SVG: one 512 px render, scaled down.
printf '<html><body style="margin:0;background:transparent"><img src="file://%s/favicon.svg" style="width:512px;height:512px;display:block"></body></html>' "$PWD" > "$TMP/icon.html"
shot "file://$TMP/icon.html" 640 640 "$TMP/icon.png" --default-background-color=00000000
python3 - "$TMP/icon.png" <<'PY'
import sys
from PIL import Image
im = Image.open(sys.argv[1]).convert("RGBA").crop((0, 0, 512, 512))
im.resize((180, 180), Image.Resampling.LANCZOS).save("apple-touch-icon.png", optimize=True)
im.resize((32, 32), Image.Resampling.LANCZOS).save("favicon-32.png", optimize=True)
PY
rm -rf "$TMP"
ls -la media/og*.png apple-touch-icon.png favicon-32.png
