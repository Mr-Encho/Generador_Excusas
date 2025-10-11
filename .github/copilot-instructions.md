# Copilot Instructions for Generador_Excusas

## Visión general
Este proyecto es una plantilla de sitio web en Vanilla JS, HTML y CSS, orientada a la generación de excusas. La estructura es simple y está pensada para facilitar el desarrollo rápido y la integración de nuevos recursos.

## Estructura principal
- Todo el código fuente está en la carpeta `src/`:
  - `app.js`: Lógica principal de la aplicación. El flujo de JS inicia en `window.onload`.
  - `index.html`: Estructura base del sitio web.
  - `style.css`: Estilos globales.
  - `assets/img/`: Imágenes utilizadas en el sitio.
- Puedes agregar más archivos JS o HTML en `src/` y debes importarlos en `app.js` si quieres que participen en el flujo principal.

## Flujo de desarrollo
- Instala dependencias con `npm install`.
- Para desarrollo local y ver cambios en vivo, ejecuta: `npm run start` y abre `localhost` en el navegador.
- Los cambios en archivos dentro de `src/` se reflejan automáticamente gracias al hot deploy.
- Para limpiar la caché y ver cambios forzados, usa `Ctrl+Shift+R` (Linux/Windows) o `Cmd+Shift+R` (Mac).

## Convenciones y patrones
- El punto de entrada JS es siempre dentro de `window.onload`.
- Las imágenes deben estar en `src/assets/img` y se importan en los JS usando rutas relativas.
- Los nuevos archivos JS deben importarse explícitamente en `app.js`.
- Los nuevos archivos HTML pueden agregarse libremente, pero deben ser referenciados desde JS si requieren lógica.

## Integraciones y despliegue
- El proyecto está preparado para despliegue en Vercel y GitHub Pages.
- Para publicar en GitHub Pages, ejecuta `npm run deploy` y asegúrate de estar en la rama `main`.
- Para Vercel, sigue la documentación oficial enlazada en el README.

## Ejemplo de importación de recursos
```js
import "../assets/img/rigo-baby.jpg";
import myVar from "./file2.js";
```

## Archivos clave
- `src/app.js`: Ejemplo de inicialización y lógica principal.
- `src/index.html`: Estructura HTML base.
- `src/style.css`: Ejemplo de estilos globales.
- `src/assets/img/`: Carpeta de imágenes.

## Recursos
- Consulta el README para instrucciones detalladas y enlaces útiles.

---
¿Hay algún flujo, convención o integración que requiera más detalle o aclaración? Indica cualquier aspecto que no esté claro para mejorar estas instrucciones.