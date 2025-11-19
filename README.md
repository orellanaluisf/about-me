# ⚽ FIFA Player Manager - Ultimate Team

Una aplicación web moderna estilo FIFA 26 para crear, gestionar y comparar jugadores de fútbol con estadísticas detalladas y visualizaciones interactivas.

![FIFA Style](https://img.shields.io/badge/Style-FIFA%2026-00ff87?style=for-the-badge)
![Version](https://img.shields.io/badge/Version-1.0.0-00d9ff?style=for-the-badge)

## 🎮 Características Principales

### ✨ Crear Jugadores
- **Información Personal**: Nombre completo, lugar y país de nacimiento
- **Características Físicas**: Altura, peso, pierna hábil
- **Estadísticas FIFA**: 6 atributos principales (Velocidad, Resistencia, Salto, Regate, Disparo, Pase)
- **Historial**: Clubes anteriores y club actual
- **Rating Overall**: Cálculo automático basado en estadísticas

### 👥 Lista de Jugadores
- Tarjetas visuales estilo FIFA con diseño premium
- Vista de estadísticas rápidas
- Rating overall con colores dinámicos:
  - 🥇 Dorado (85+)
  - 🟢 Verde (75-84)
  - 🔵 Azul (65-74)
  - ⚪ Gris (<65)

### ⚖️ Comparar Jugadores
- Comparación lado a lado de dos jugadores
- Gráficos radar interactivos
- Comparación de estadísticas detalladas
- Visualización de características físicas

### 📊 Gráficos Radar
- Visualización tipo FIFA de las 6 habilidades principales
- Gráficos interactivos con Chart.js
- Comparación visual de fortalezas y debilidades

### 💾 Persistencia de Datos
- Almacenamiento local con LocalStorage
- Los jugadores se guardan automáticamente
- No se pierden datos al cerrar el navegador

## 🚀 Cómo Usar

### Instalación
1. Descarga o clona este repositorio
2. Abre `index.html` en tu navegador
3. ¡Listo! No requiere instalación ni dependencias

### Uso Básico

#### 1. Agregar un Jugador
- Ve a la pestaña "➕ Agregar Jugador"
- Completa el formulario con los datos del jugador
- Usa los sliders para ajustar las habilidades (0-99)
- Haz clic en "🎮 Crear Jugador"

#### 2. Ver Jugadores
- Ve a la pestaña "👥 Lista de Jugadores"
- Haz clic en cualquier tarjeta para ver detalles completos
- Usa "👁️ Ver Detalles" para abrir el modal con gráfico radar
- Usa "🗑️ Eliminar" para borrar un jugador

#### 3. Comparar Jugadores
- Ve a la pestaña "⚖️ Comparar Jugadores"
- Selecciona dos jugadores de las listas desplegables
- Visualiza la comparación lado a lado con gráficos radar

## 🎨 Diseño

### Paleta de Colores
- **Primary**: `#00ff87` (Verde neón)
- **Secondary**: `#00d9ff` (Azul cian)
- **Background**: `#0a0e27` (Azul oscuro)
- **Cards**: `#1a1e3e` (Azul medio)
- **Gold**: `#ffd700` (Dorado FIFA)

### Características del Diseño
- ✅ Diseño responsive (mobile, tablet, desktop)
- ✅ Animaciones suaves y transiciones
- ✅ Efectos hover interactivos
- ✅ Gradientes estilo FIFA
- ✅ Tarjetas con efecto shine
- ✅ Modal para detalles del jugador

## 🛠️ Tecnologías

- **HTML5**: Estructura semántica
- **CSS3**: Estilos modernos con gradientes y animaciones
- **JavaScript (ES6+)**: Programación orientada a objetos
- **Chart.js**: Gráficos radar interactivos
- **LocalStorage**: Persistencia de datos

## 📱 Responsive Design

La aplicación es totalmente responsive y se adapta a:
- 📱 Móviles (< 768px)
- 📱 Tablets (768px - 1024px)
- 💻 Desktop (> 1024px)

## 🔮 Futuras Mejoras

### Ideas para Expandir la Aplicación:

1. **🎯 Sistema de Posiciones**
   - Agregar posiciones (ST, CAM, CDM, CB, etc.)
   - Calcular rating específico por posición
   - Filtrar jugadores por posición

2. **⭐ Más Estadísticas**
   - Defensa
   - Portería
   - Físico
   - Mental
   - Estadísticas derivadas (Ataque, Defensa, etc.)

3. **🏆 Equipos y Formaciones**
   - Crear equipos completos
   - Diseñar formaciones (4-4-2, 4-3-3, etc.)
   - Química entre jugadores

4. **📸 Avatares de Jugadores**
   - Subir fotos de jugadores
   - Logos de clubes
   - Banderas de países

5. **📊 Estadísticas Avanzadas**
   - Historial de rendimiento
   - Gráficos de progresión
   - Comparación múltiple (3+ jugadores)

6. **💾 Exportar/Importar**
   - Exportar jugadores a JSON
   - Importar desde archivos
   - Compartir jugadores

7. **🎮 Modo Carrera**
   - Entrenar jugadores
   - Mejorar estadísticas con el tiempo
   - Sistema de experiencia

8. **🌐 Base de Datos Real**
   - Conectar con API de jugadores reales
   - Importar datos de FIFA/EA Sports
   - Sincronización en la nube

9. **🎨 Temas Personalizables**
   - Tema oscuro/claro
   - Colores de equipo favorito
   - Fondos personalizados

10. **📱 Progressive Web App (PWA)**
    - Instalable en móviles
    - Funciona offline
    - Notificaciones push

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Siéntete libre de:
- Reportar bugs
- Sugerir nuevas características
- Mejorar el diseño
- Optimizar el código

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👨‍💻 Desarrollado por

Luis F. Orellana - Aspiring Full Stack Web Developer

**Habilidades**: HTML, CSS, JavaScript, jQuery

**Pasión**: Coding, Playing, Coaching and Refereeing Futsal ⚽

---

### 🎮 ¡Disfruta creando tu Ultimate Team!

**Abre `index.html` en tu navegador y comienza a crear tus jugadores estilo FIFA!** ⚽🔥
