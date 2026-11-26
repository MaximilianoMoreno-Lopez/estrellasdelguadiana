#!/usr/bin/env bash
# Exporta el logo a PNG con Chrome sin cabeza (Windows, Git Bash). Uso: bash scripts/marca.sh
# Salida: public/logo.png, public/logo-oscuro.png, public/logo-cuadrado.png, public/icono-512.png,
#         public/apple-touch-icon.png (180 px) y public/og-image.png.
set -e
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/c/Program Files/Google/Chrome/Application/chrome.exe}"
URL="file:///$(pwd -W)/scripts/marca.html"
shot() { "$CHROME" --headless=new --disable-gpu --hide-scrollbars --default-background-color=00000000 \
  --allow-file-access-from-files --window-size="$2" --virtual-time-budget=3000 --screenshot="$(pwd -W)/public/$3" "$URL?v=$1" 2>/dev/null; }
shot claro 1600,600 logo.png
shot oscuro 1600,600 logo-oscuro.png
shot cuadrado 1080,1080 logo-cuadrado.png
shot icono 512,512 icono-512.png
shot og 1200,630 og-image.png
# apple-touch-icon: el icono de 512 px reducido a 180 px con .NET (viene con Windows)
powershell.exe -NoProfile -ExecutionPolicy Bypass -File scripts/reducir.ps1 "$(pwd -W)/public/icono-512.png" "$(pwd -W)/public/apple-touch-icon.png" 180
ls -la public/*.png
