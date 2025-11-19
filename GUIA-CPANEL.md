# 📘 Guía Paso a Paso: Subir FIFA Player Manager a cPanel

## 🎯 Resultado Final
Tu app estará en: `https://tudominio.com/fifa/`

---

## 📋 Pasos Detallados

### PASO 1: Acceder a cPanel

1. Abre tu navegador
2. Ve a una de estas URLs:
   - `https://tudominio.com/cpanel`
   - `https://tudominio.com:2083`
   - O desde el panel de tu proveedor (GoDaddy, Hostinger, etc.)

3. Ingresa tu usuario y contraseña de cPanel

---

### PASO 2: Abrir File Manager

1. En el panel de cPanel, busca la sección **"Files"** (Archivos)
2. Haz clic en **"File Manager"** (Administrador de archivos)
3. Se abrirá una nueva ventana

---

### PASO 3: Navegar a public_html

1. En el panel izquierdo, haz clic en **"public_html"**
2. Esta es la carpeta raíz de tu sitio web
3. Todo lo que subas aquí será visible en `https://tudominio.com`

---

### PASO 4: Crear Carpeta para la App (RECOMENDADO)

**¿Por qué crear una carpeta?**
- No interfiere con tu sitio actual
- Más organizado
- Puedes tener múltiples apps

**Pasos:**
1. Haz clic en **"+ Folder"** (Nueva Carpeta) en la barra superior
2. Nombre de la carpeta: `fifa`
3. Haz clic en **"Create New Folder"**
4. **Entra a la carpeta** haciendo doble clic en `fifa`

---

### PASO 5: Subir Archivos

**Opción A: Subir archivo ZIP (MÁS RÁPIDO)**

1. En la barra superior, haz clic en **"Upload"** (Subir)
2. Haz clic en **"Select File"** (Seleccionar archivo)
3. Busca el archivo `fifa-player-manager.zip` en `/workspace`
4. Espera a que se suba (barra verde al 100%)
5. Cierra la ventana de upload
6. **Vuelve al File Manager**
7. Haz clic derecho en `fifa-player-manager.zip`
8. Selecciona **"Extract"** (Extraer)
9. Haz clic en **"Extract Files"**
10. **Borra el archivo ZIP** (ya no lo necesitas)

**Opción B: Subir archivos uno por uno**

1. En la barra superior, haz clic en **"Upload"**
2. Arrastra estos archivos:
   - `index.html`
   - `main.css`
   - `app.js`
3. Espera a que se suban todos

---

### PASO 6: Verificar Archivos

Tu carpeta `fifa` debe tener:
```
public_html/
  └── fifa/
      ├── index.html
      ├── main.css
      └── app.js
```

---

### PASO 7: Probar tu App

1. Abre tu navegador
2. Ve a: `https://tudominio.com/fifa/`
3. ¡Deberías ver tu app funcionando!

**Si ves tu sitio principal:** Ve a `https://tudominio.com/fifa/index.html`

---

## 🔧 Configuración Adicional (OPCIONAL)

### Hacer que se vea en la raíz: `https://tudominio.com`

Si quieres que la app se vea directamente en tu dominio:

1. **Opción 1: Mover archivos a raíz**
   - Mueve `index.html`, `main.css`, `app.js` a `public_html/`
   - Accede desde: `https://tudominio.com`

2. **Opción 2: Redirección (mantener ambos sitios)**
   - Crea un archivo `index.html` en `public_html/`:
   ```html
   <!DOCTYPE html>
   <html>
   <head>
       <meta http-equiv="refresh" content="0; url=/fifa/" />
   </head>
   <body>
       <p>Redirigiendo a FIFA Player Manager...</p>
   </body>
   </html>
   ```

---

## ⚠️ Problemas Comunes

### ❌ "Error 404 - Not Found"
**Solución:**
- Verifica que los archivos estén en la carpeta correcta
- Asegúrate de que `index.html` tenga exactamente ese nombre (minúsculas)
- Verifica los permisos de archivo (644 para archivos, 755 para carpetas)

### ❌ "No se ven los estilos"
**Solución:**
- Verifica que `main.css` esté en la misma carpeta que `index.html`
- Limpia caché del navegador (Ctrl + F5)

### ❌ "Los gráficos no aparecen"
**Solución:**
- Verifica tu conexión a internet (Chart.js se carga desde CDN)
- Asegúrate de que tu hosting permite conexiones externas

---

## 🎨 Personalizar la URL

Si quieres una URL más corta:

### Opción 1: Subdirectorio corto
- Renombra la carpeta `fifa` a `f`
- URL: `https://tudominio.com/f/`

### Opción 2: Subdominio
1. En cPanel, busca **"Subdomains"**
2. Crea: `fifa.tudominio.com`
3. Apunta a la carpeta `/public_html/fifa`
4. URL: `https://fifa.tudominio.com`

---

## 📱 Verificar en Móvil

1. Abre tu móvil
2. Ve a la URL en el navegador
3. La app es responsive, debería verse perfecto

---

## 🚀 Actualizaciones Futuras

Cuando quieras actualizar la app:

1. Ve a File Manager en cPanel
2. Navega a la carpeta `fifa`
3. Haz clic derecho en el archivo a actualizar
4. Selecciona **"Delete"**
5. Sube la nueva versión

---

## ✅ Checklist Final

- [ ] Archivos subidos correctamente
- [ ] App visible en `https://tudominio.com/fifa/`
- [ ] Formulario funciona
- [ ] Se pueden crear jugadores
- [ ] Gráficos radar se ven
- [ ] Comparación funciona
- [ ] Se ve bien en móvil

---

## 💡 Consejo Pro

**Haz un backup antes de subir:**
- Si ya tienes contenido en public_html
- Descarga todo primero como backup
- Luego sube la nueva app

---

¿Problemas? Revisa el archivo `DEPLOYMENT.md` para otras opciones.
