# Prompt para Claude Code: llevar VOLT a una app web instalable (PWA)

Pega esto en Claude Code dentro de la carpeta `volt-code` (esta misma). Va en 4 partes: pégalas de a una y no pases a la siguiente hasta probar la anterior en el iPhone.

---

## PARTE 0: contexto (pégala primero, siempre)

Esta carpeta tiene VOLT: una app web de una sola página (`index.html`, ~130 KB, JS y CSS adentro) para registrar entrenamiento y calorías. Nació como artefacto de claude.ai y funciona bien; hay que sacarla de ahí y dejarla como PWA propia, SIN cambiar cómo se ve ni cómo funciona. Se usa en iPhone (Safari, agregada a la pantalla de inicio).

Archivos de datos: `ex.json` (880 ejercicios), `foods.json` (315 alimentos), `recipes.json` (200 recetas), `sup.json` (40 fichas de suplementos), `img/` y `th/` (imágenes de ejercicios). Los `*_src.py` son los generadores de recetas y fichas; no los toques.

Reglas para todo el trabajo:
- Es español de Chile, modo oscuro, paleta: fondo #0B0D0F, superficie #15181C, borde #2A2F36, acento neón #39FF88. Unidades kg / g / kcal.
- NO cambies las claves de datos existentes: `set, notes, act, fav, recent, adj, s_*, r_*, c_*, f_YYYY-MM-DD, m_*, sm_*, w_*, bm_*` y las de suplementos `sp_cfg, sp_i_*, sp_l_*`. El formato del respaldo JSON (Exportar/Importar) tiene que seguir siendo compatible, porque voy a importar el respaldo de la versión vieja.
- No reescribas la app a otro framework. Mantén `index.html` como base y mejora desde ahí. Si quieres partir el archivo en `app.js` / `style.css`, hazlo sin cambiar la lógica.
- Antes de cambiar algo, lee el código relacionado. No inventes cómo funciona.
- Al final de cada parte, dime qué probaste, qué no pudiste probar y por qué.

Lee `index.html` completo y resúmeme en 10 líneas cómo está organizado (almacenamiento, vistas, acciones, carga de JSON) antes de tocar nada.

---

## PARTE 1: sacarla del artefacto y hacerla PWA

1. El código usa APIs que solo existen dentro del artefacto de claude.ai: sincronización en la nube del artefacto (busca `connectCloud`, `db`, `saveFile`, y todo lo que dependa de capacidades del artefacto). Reemplázalo así:
   - Almacenamiento principal: IndexedDB (ya existe, déjalo igual).
   - Descarga de archivos (respaldo, `.ics`): usar `<a download>` con un Blob; en iPhone, si no baja, usar la hoja de compartir (`navigator.share` con archivo).
   - Quita lo que no se use, sin dejar código muerto.
2. Agrega `manifest.webmanifest`: nombre "VOLT", `display: standalone`, `background_color` #0B0D0F, `theme_color` #0B0D0F, `lang: es-CL`, íconos 192 y 512 (genéralos: rayo neón #39FF88 sobre fondo #0B0D0F, también uno `maskable` y el `apple-touch-icon` de 180). En el `<head>`: meta de viewport con `viewport-fit=cover`, `apple-mobile-web-app-capable`, `apple-mobile-web-app-status-bar-style` = black-translucent.
3. Agrega `sw.js` (service worker): precachear `index.html`, el manifest, los 4 JSON y los íconos; el resto (`img/`, `th/`) con cache-first al usarse. Versionar el caché (`volt-v1`) y borrar los viejos al activar. La app debe abrir sin internet. Agrega aviso discreto "Hay una versión nueva, toca para actualizar".
4. Pide `navigator.storage.persist()` al abrir, para que Safari no borre los datos.
5. Agrega `vercel.json` si hace falta (headers: `sw.js` sin caché, `manifest` con content-type correcto). Es un sitio estático: sin build.
6. Prueba con Playwright en viewport 375×760: carga, navega las 4 pestañas, crea un entrenamiento, registra una comida, agrega un suplemento, exporta e importa respaldo, y recarga con la red cortada. Cero errores de consola.

Entrégame: lista de archivos nuevos, cómo correrlo local (`npx serve`), y los pasos para subirlo a Vercel (repo de GitHub → Add New Project → sin framework).

---

## PARTE 2: cámara en vivo para calorías (código de barras)

Dentro del artefacto la cámara en vivo estaba bloqueada; ahora tiene que funcionar. Hoy hay escáner por foto/manual con ZXing (busca `scan`, `zxing`, `barcode` en `index.html`).

1. Escáner en vivo en Comida > Agregar > Escanear: `getUserMedia({video:{facingMode:'environment'}})`, `<video playsinline muted>` (obligatorio en iOS), lectura continua con `@zxing/browser` (o `BarcodeDetector` si existe, con ZXing de respaldo). Formatos: EAN-13, EAN-8, UPC-A, UPC-E. Cargar la librería desde `cdn.jsdelivr.net` y cachearla en el service worker.
2. Al detectar un código: vibrar si se puede, cerrar la cámara, y buscar el producto en este orden: (a) alimentos propios y base local por código; (b) Open Food Facts `https://world.openfoodfacts.org/api/v2/product/<codigo>.json` (campos: nombre, marca, `nutriments` por 100 g, `serving_size`). Mostrar la vista previa de cantidad que ya existe, con kcal y macros calculados por gramos.
3. Si el producto no existe o no trae macros, abrir "Crear alimento" con el código ya cargado, para completarlo a mano y guardarlo para la próxima.
4. Manejo de errores: permiso de cámara denegado (mensaje claro + botón de foto/manual), sin internet (buscar solo local y guardar el código para completar después), luz baja (botón de linterna si el navegador lo permite), cámara se cierra al salir de la pantalla (liberar `stream.getTracks()`).
5. Mantén la opción de foto del código y de escribir el número a mano.
6. Los datos de Open Food Facts son aproximados: muestra de dónde viene el dato ("Open Food Facts") y deja editarlo.

Prueba lo que se pueda con Playwright (cámara falsa con `--use-fake-device-for-media-stream`, y respuestas de Open Food Facts simuladas). Dime claramente qué NO se puede probar sin un iPhone real.

---

## PARTE 3: entrenamiento completo (igual que Hevy)

Revisa que todo esto siga funcionando exactamente igual en la versión instalada, y arregla lo que falle fuera del artefacto:
- Biblioteca de 880 ejercicios con imágenes (`img/`), búsqueda y filtros por músculo y equipo; ejercicios propios.
- Rutinas (crear, editar, duplicar), sesiones con series (peso, repeticiones, RIR, tipos de serie), temporizador de descanso con sonido, superseries, notas, historial por ejercicio, récords personales (PR) y volumen.
- La sesión sigue viva si cierro la app (clave `act`) y recupera el cronómetro.
- Que el temporizador de descanso funcione con la pantalla bloqueada de la mejor forma posible en iOS: pide Wake Lock (`navigator.wakeLock`) mientras haya sesión activa, y agrega una notificación local solo si el navegador la permite (no uses push).
- Panel de suplementos pre/intra/post dentro de la sesión (ya existe, no lo cambies).
- Progreso: peso con media móvil de 7 días, series por grupo muscular, frecuencia, PRs, medidas, sugerencia semanal de calorías (nunca se aplica sola).

Escribe un test con Playwright que haga una sesión completa (rutina → 3 series → descanso → terminar → ver en historial y en Progreso) y confirma que no hay errores. Indica qué comportamientos de iOS no puedes verificar.

---

## PARTE 4 (opcional, después de usarla 2–3 semanas): sincronización

Solo si de verdad la uso en más de un dispositivo: agregar login con Supabase (Auth por email/magic link) y una tabla `kv` (user_id, key, value jsonb, updated_at) con RLS por usuario. La app sigue siendo offline-first: IndexedDB es la fuente local y se sincroniza en segundo plano; en conflicto gana el `updated_at` más reciente por clave. No cambies las claves. Guarda las llaves en variables de entorno de Vercel, nunca en el código.
