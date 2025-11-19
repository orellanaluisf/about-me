#!/bin/bash

# FIFA Player Manager - Servidor Local
# Este script inicia un servidor web local para probar la app

echo "═══════════════════════════════════════════════════════"
echo "⚽ FIFA PLAYER MANAGER - Servidor Local"
echo "═══════════════════════════════════════════════════════"
echo ""
echo "🚀 Iniciando servidor en el puerto 8000..."
echo ""
echo "📱 Abre tu navegador y ve a:"
echo ""
echo "   👉 http://localhost:8000"
echo ""
echo "   O también funciona:"
echo "   👉 http://127.0.0.1:8000"
echo ""
echo "═══════════════════════════════════════════════════════"
echo "⚠️  Para DETENER el servidor: Presiona Ctrl + C"
echo "═══════════════════════════════════════════════════════"
echo ""

cd /workspace
python3 -m http.server 8000
