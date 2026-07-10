#!/bin/bash
# postbuild.sh - Script shell para ejecución manual
# Uso: bash scripts/postbuild.sh

# Colores
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}📦 Post-build: Copiando CSS a dist/${NC}\n"

# Crear directorio si no existe
mkdir -p dist/styles

# Copiar archivos CSS
cp -f src/styles/core-design.css dist/styles/
echo -e "${GREEN}✅${NC} core-design.css → dist/styles/"

cp -f src/styles/styles.css dist/styles/
echo -e "${GREEN}✅${NC} styles.css → dist/styles/"

echo -e "\n${GREEN}✅ Post-build completo${NC}\n"