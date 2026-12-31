# VOLT: estado y decisiones

## Parte 1: PWA propia (2026-12-31)
- Sitio estático sin build. Local: `npx serve`. Hosting previsto: Vercel.
- **Datos:** IndexedDB `volt`, almacén `kv`, registros `{u, d, v}`; `act` también en `localStorage.volt_act`. Sin nube: el único traspaso entre dispositivos es Exportar/Importar.
- **Publicar una versión:** subir `VERSION` en `sw.js` (`volt-v1` → `volt-v2`). Sin eso, los teléfonos siguen con la versión anterior y no aparece el aviso.
- **Imágenes:** caché aparte (`volt-img-v1`), se llena al usarlas o con «Descargar imágenes». Subir `IMAGES` solo si cambian `img/` o `th/`.
- Los JSON e imágenes ya no se guardan en IndexedDB (no vencían y tapaban versiones nuevas); los guarda `sw.js`.
- **Descargas:** `saveFile()` usa la hoja de compartir en iPhone y `<a download>` en el resto.
- `.vercelignore` evita publicar los `*.py` y `*.md`.

## Pendiente o conocido
- El respaldo no incluye borrados: una rutina base (`d1`–`d5`) borrada en la versión vieja reaparece al importar.
- El escáner (ZXing por CDN) y Open Food Facts necesitan internet.
- Sin probar en iPhone real: hoja de compartir, `.ics`, cámara y barra de estado.
