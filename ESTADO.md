# VOLT: estado y decisiones

## Parte 1: PWA propia (2026-12-31)
- Sitio estático sin build. Local: `npx serve`. Hosting previsto: Vercel.
- **Datos:** IndexedDB `volt`, almacén `kv`, registros `{u, d, v}`; `act` también en `localStorage.volt_act`. Sin nube: el único traspaso entre dispositivos es Exportar/Importar.
- **Publicar una versión:** subir `VERSION` en `sw.js` (`volt-v1` → `volt-v2`). Sin eso, los teléfonos siguen con la versión anterior y no aparece el aviso.
- **Imágenes:** caché aparte (`volt-img-v1`), se llena al usarlas o con «Descargar imágenes». Subir `IMAGES` solo si cambian `img/` o `th/`.
- Los JSON e imágenes ya no se guardan en IndexedDB (no vencían y tapaban versiones nuevas); los guarda `sw.js`.
- **Descargas:** `saveFile()` usa la hoja de compartir en iPhone y `<a download>` en el resto.
- `.vercelignore` evita publicar los `*.py` y `*.md`.

## Parte 2: escáner en vivo (2026-12-31)
- Lectores: `BarcodeDetector` si existe; si no (iPhone), ZXing 0.2.1 desde jsDelivr con integridad (SRI). La dirección está en `index.html` y `sw.js`: cambiarla en ambos, y actualizar `ZX_SRI`.
- ZXing para navegador no lee UPC-E: lo hace `upcE()`, propio. UPC-E se expande a UPC-A para buscar.
- Se aceptan códigos solo con dos lecturas iguales seguidas. `render()` cierra la cámara si la pantalla ya no es el escáner.
- Orden de búsqueda: propios y base local → Open Food Facts → crear a mano. Si faltan kcal o algún macro, se abre «Crear alimento» con lo que se sepa.
- Clave nueva `pend` = `{c:[{code,t}]}`: códigos leídos sin internet. Solo existe si hay pendientes. Los respaldos antiguos se importan igual, pero el artefacto viejo rechaza un respaldo que tenga `pend`.

## Pendiente o conocido
- El respaldo no incluye borrados: una rutina base (`d1`–`d5`) borrada en la versión vieja reaparece al importar.
- Open Food Facts necesita internet. El lector funciona sin internet una vez guardado en el caché.
- Sin probar en iPhone real: hoja de compartir, `.ics`, cámara y barra de estado.
