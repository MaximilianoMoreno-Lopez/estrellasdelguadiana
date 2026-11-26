#!/usr/bin/env bash
# Exporta el logo a PNG con Chrome sin cabeza (Windows, Git Bash). Uso: bash scripts/marca.sh
# Salida en public/: logo.png (horizontal), logo-cuadrado.png (redes), icono-512.png,
# apple-touch-icon.png (180 px), og-image.png (al compartir enlaces) y favicon.svg.
set -e
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/c/Program Files/Google/Chrome/Application/chrome.exe}"
DIR="$(pwd -W)"
node --input-type=module -e "import {marcaSVG} from './src/lib/marca.js'; process.stdout.write(marcaSVG())" > public/favicon.svg
node --input-type=module -e "import {marcaSVG, VIEWBOX} from './src/lib/marca.js'; process.stdout.write('window.MARCA=' + JSON.stringify(marcaSVG({ fondo: false })) + ';window.VIEWBOX=' + JSON.stringify(VIEWBOX))" > scripts/.marca.js
URL="file:///$DIR/scripts/marca.html"
shot() { "$CHROME" --headless=new --disable-gpu --hide-scrollbars --default-background-color=00000000 \
  --allow-file-access-from-files --window-size="$2" --virtual-time-budget=3000 --screenshot="$DIR/public/$3" "$URL?v=$1" 2>/dev/null; }
shot horizontal 1800,520 logo.png
shot cuadrado 1080,1080 logo-cuadrado.png
shot icono 512,512 icono-512.png
shot og 1200,630 og-image.png
rm -f scripts/.marca.js
# apple-touch-icon: el icono de 512 px reducido a 180 px con .NET (viene con Windows)
powershell.exe -NoProfile -ExecutionPolicy Bypass -File scripts/reducir.ps1 "$DIR/public/icono-512.png" "$DIR/public/apple-touch-icon.png" 180
ls -la public/*.png public/favicon.svg
