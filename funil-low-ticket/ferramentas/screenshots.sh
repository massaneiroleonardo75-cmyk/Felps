#!/usr/bin/env bash
# Gera prints (PNG) das abas da planilha de EXEMPLO, em português, para a página e os criativos.
# Uso: bash ferramentas/screenshots.sh   (rodar dentro de funil-low-ticket/)
set -e
RAIZ=$(pwd)
TMP=$(mktemp -d)
mkdir -p "$TMP/loprof/user"
cat > "$TMP/loprof/user/registrymodifications.xcu" <<'XCU'
<?xml version="1.0" encoding="UTF-8"?>
<oor:items xmlns:oor="http://openoffice.org/2001/registry" xmlns:xs="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
<item oor:path="/org.openoffice.Setup/L10N"><prop oor:name="ooSetupSystemLocale" oor:op="fuse"><value>pt-BR</value></prop></item>
<item oor:path="/org.openoffice.Setup/L10N"><prop oor:name="ooLocale" oor:op="fuse"><value>pt-BR</value></prop></item>
</oor:items>
XCU
cd "$TMP"
python3 "$RAIZ/ferramentas/screenshots_prep.py" "$RAIZ/01-produto/Quanto-Sobra-Planilha-EXEMPLO.xlsx"
for f in Painel Vale_a_Pena Diario Configurar; do
  soffice -env:UserInstallation=file://$TMP/loprof --headless --convert-to pdf $f.xlsx >/dev/null 2>&1
  pdftoppm -png -r 150 -f 1 -l 1 $f.pdf $f
  convert $f-1.png -trim -bordercolor white -border 30 "$RAIZ/02-pagina/img/print-$(echo $f | tr 'A-Z_' 'a-z-').png"
done
echo "prints em 02-pagina/img/"
