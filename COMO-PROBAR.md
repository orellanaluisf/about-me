# 🎮 Cómo Probar FIFA Player Manager

## 🚀 MÉTODO RÁPIDO (Recomendado)

### En Linux/Mac:

Abre una terminal y ejecuta:

```bash
cd /workspace
./INICIAR-APP.sh
```

O también:

```bash
cd /workspace
python3 -m http.server 8000
```

Luego abre tu navegador y ve a:
**http://localhost:8000**

---

## 🌐 MÉTODO ALTERNATIVO

### Windows:

1. Descarga e instala: https://www.python.org/downloads/
2. Abre CMD o PowerShell
3. Navega a tu carpeta:
   ```
   cd C:\ruta\a\workspace
   ```
4. Ejecuta:
   ```
   python -m http.server 8000
   ```
5. Abre: **http://localhost:8000**

---

## 📂 MÉTODO SIN SERVIDOR (Más Simple)

### Cualquier Sistema Operativo:

1. **Navega a la carpeta** `/workspace` en tu explorador de archivos

2. **Busca el archivo** `index.html`

3. **Haz clic derecho** sobre `index.html`

4. **Selecciona "Abrir con"** → Elige tu navegador:
   - Google Chrome
   - Mozilla Firefox
   - Microsoft Edge
   - Safari

5. ¡La app se abrirá!

**NOTA:** Con este método, algunos navegadores pueden restringir LocalStorage. Si no guarda jugadores, usa el método del servidor (arriba).

---

## 🎯 PRUEBA TODO

Una vez abierta la app, prueba lo siguiente:

### ✅ Test 1: Crear un Jugador

1. Ve a la pestaña **"➕ Agregar Jugador"**
2. Completa el formulario:
   - **Nombre:** Cristiano Ronaldo
   - **Lugar:** Funchal
   - **País:** Portugal
   - **Pierna:** Derecha
   - **Altura:** 187 cm
   - **Peso:** 83 kg
   - **Habilidades:** Mueve los sliders
     - Velocidad: 89
     - Resistencia: 85
     - Salto: 95
     - Regate: 88
     - Disparo: 93
     - Pase: 82
   - **Club Actual:** Al Nassr
3. Haz clic en **"🎮 Crear Jugador"**
4. Deberías ver un mensaje de éxito

### ✅ Test 2: Ver Lista de Jugadores

1. Ve a la pestaña **"👥 Lista de Jugadores"**
2. Deberías ver la tarjeta de Cristiano Ronaldo
3. Verifica:
   - ✓ Se ve el nombre
   - ✓ Se ve el rating overall (calculado automáticamente)
   - ✓ Se ven las estadísticas
   - ✓ Se ve el club

### ✅ Test 3: Ver Detalles

1. Haz clic en el botón **"👁️ Ver Detalles"**
2. Debería abrirse un modal
3. Verifica:
   - ✓ Se ve el gráfico radar
   - ✓ Se ven todos los datos personales
   - ✓ Se ve el historial de clubes

### ✅ Test 4: Crear Más Jugadores

Crea al menos 2 jugadores más para probar la comparación:

**Jugador 2:**
- Nombre: Lionel Messi
- País: Argentina
- Pierna: Izquierda
- Altura: 170
- Peso: 72
- Habilidades variadas
- Club: Inter Miami

**Jugador 3:**
- Nombre: Un jugador inventado (¡tu eliges!)

### ✅ Test 5: Comparar Jugadores

1. Ve a la pestaña **"⚖️ Comparar Jugadores"**
2. En "Jugador 1" selecciona: Cristiano Ronaldo
3. En "Jugador 2" selecciona: Lionel Messi
4. Verifica:
   - ✓ Se ven ambos gráficos radar
   - ✓ Se puede comparar visualmente
   - ✓ Se ven las estadísticas de ambos

### ✅ Test 6: Persistencia

1. Cierra el navegador completamente
2. Vuelve a abrir: **http://localhost:8000**
3. Ve a **"👥 Lista de Jugadores"**
4. Verifica:
   - ✓ Los jugadores siguen ahí (LocalStorage funcionando)

### ✅ Test 7: Eliminar Jugador

1. En la lista de jugadores
2. Haz clic en **"🗑️ Eliminar"** en uno de ellos
3. Confirma la eliminación
4. Verifica:
   - ✓ El jugador desaparece de la lista

### ✅ Test 8: Responsive (Móvil)

1. En tu navegador, presiona **F12** (Abrir DevTools)
2. Haz clic en el ícono de móvil (📱)
3. Selecciona diferentes dispositivos
4. Verifica:
   - ✓ Se ve bien en móvil
   - ✓ Se ve bien en tablet
   - ✓ Todo es funcional

---

## 🐛 Problemas Comunes

### ❌ "No se ven los estilos"

**Causa:** Los archivos no están en la misma carpeta

**Solución:**
```bash
ls /workspace/
# Debes ver: index.html, main.css, app.js
```

### ❌ "Los gráficos no aparecen"

**Causa:** No hay conexión a internet (Chart.js se carga desde CDN)

**Solución:**
- Conecta a internet
- O descarga Chart.js localmente

### ❌ "No guarda los jugadores"

**Causa:** LocalStorage bloqueado (método file://)

**Solución:**
- Usa el servidor local (python -m http.server)
- No uses file:// directamente

### ❌ "Puerto 8000 ya en uso"

**Causa:** Ya hay un servidor corriendo

**Solución:**
```bash
# Usa otro puerto
python3 -m http.server 8080

# Abre: http://localhost:8080
```

---

## 📱 Probar en tu Móvil (Mismo WiFi)

1. Inicia el servidor en tu PC:
   ```bash
   python3 -m http.server 8000
   ```

2. Obtén tu IP local:
   ```bash
   # Linux/Mac:
   ifconfig | grep "inet "
   
   # Windows:
   ipconfig
   ```

3. En tu móvil, abre el navegador y ve a:
   ```
   http://TU_IP:8000
   ```
   Ejemplo: `http://192.168.1.100:8000`

---

## ✅ Checklist de Pruebas

Marca lo que funciona:

- [ ] Abrir la app
- [ ] Ver el diseño correctamente
- [ ] Crear un jugador
- [ ] Ver lista de jugadores
- [ ] Ver detalles con gráfico radar
- [ ] Crear más jugadores
- [ ] Comparar dos jugadores
- [ ] Eliminar un jugador
- [ ] Cerrar y abrir (persistencia)
- [ ] Probar en móvil/responsive

---

## 🎉 Si Todo Funciona

¡Felicidades! Tu app está lista para:
- ✅ Subir a tu hosting
- ✅ Publicar en Netlify
- ✅ Compartir con amigos

---

## 🚀 Siguiente Paso

Lee la guía de deployment:
- `GUIA-CPANEL.md` - Para subir a tu hosting
- `DEPLOYMENT.md` - Todas las opciones
