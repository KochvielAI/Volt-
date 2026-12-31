# VOLT: estado y decisiones

## Parte 1: PWA propia (2026-12-31)
- Sitio estático sin build. Local: `npx serve`. Hosting previsto: Vercel.
- **Datos:** IndexedDB `volt`, almacén `kv`, registros `{u, d, v}`; `act` también en `localStorage.volt_act`. La nube es opcional (Parte 4).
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

## Parte 3: entrenamiento (2026-12-31)
- **Superseries:** ejercicios contiguos con el mismo campo opcional `g`, en sesiones (`exs`) y rutinas (`items`). El descanso parte al completar la vuelta y usa el mayor de los descansos del grupo.
- **Esfuerzo:** se guarda RPE en `e`, como siempre; el menú muestra además RIR = 10 − RPE.
- **Wake Lock:** `wake()` lo pide y `render()` lo suelta cuando no hay `act` (terminar, descartar o importar).
- **Notificación de descanso:** local, sin push, con `ntf` dentro de `set`; apagada por defecto y solo con la app oculta. En iPhone bloqueado el JS se congela y puede no salir.
- **Test:** `npm i --no-save --no-package-lock playwright-core && node tests/sesion.test.js` (usa Chrome).

## Parte 4: cuentas y sincronización (2026-12-31)
- **Servidor:** `supabase/schema.sql` (se puede correr más de una vez). `kv` y `profiles` con RLS. Un trigger ignora cambios con `updated_at` más antiguo, limita relojes adelantados y numera cada cambio (`seq`) para bajar solo lo nuevo. `value` nulo = borrado.
- **Borrar cuenta:** función SQL `delete_my_account()`, que solo borra a quien la llama. No hay llave de servidor en ningún lado.
- **Configuración:** `SUPABASE_URL` y `SUPABASE_ANON_KEY` en Vercel; `api/config.js` las entrega y rechaza llaves de servidor. Sin ellas, la app funciona en modo local y no muestra «Cuenta».
- **Cliente:** `vendor/supabase.js` es supabase-js 2.121.0 (UMD). Los registros locales suman `p` (0 = ya está en la nube). `localStorage.volt_sync` = `{uid, email, seq}` dice de quién son los datos del teléfono.
- **Cerrar sesión** sube lo pendiente y borra la copia local. Si la sesión vence, los datos se quedan.
- **Correos:** en iPhone el enlace abre Safari y no la app instalada; por eso se entra con código (`{{ .Token }}` en las plantillas).
- **Sin valores personales:** metas en 0 = sin meta; sin peso no hay dosis por kilo; no hay stack precargado. Las 5 rutinas base (`DEF`) se mantienen para todos.
- `sup.json` se editó a mano para quitar «recomposición»; `sup_src.py` todavía la tiene y la repondría si se regenera.
- **Test:** `npm i --no-save --no-package-lock playwright-core @electric-sql/pglite && node tests/cuenta.test.js`. Auth y REST son imitaciones; falta probar con Supabase real.

## Parte 5: perfil y calorías (2026-12-31)
- **Fórmulas:** `calorias.js`, funciones puras (`CAL`). Basal Mifflin-St Jeor, o Katch-McArdle si hay % de grasa. Piso = lo mayor entre basal y 1.500/1.200 kcal.
- **Clave nueva `perfil`** (se sincroniza y va en el respaldo): datos del registro + `extra` (suma de ajustes semanales aceptados), `calc` (último cálculo aceptado: firma y peso) y `rej` (último rechazado). `profiles` en Supabase sigue mínima.
- **Nada se aplica solo:** `recalc()` propone si cambió el perfil o si el promedio de 7 días (2 pesajes o más) se alejó más de 2 kg del último cálculo; las metas cambian solo con «Aceptar metas». `suggest()` muestra primero esa propuesta y después la semanal.
- **Revisión semanal:** sigue siendo de ±150 kcal, pero no baja del piso, no sugiere recortar si el objetivo no es bajar grasa y no aparece para menores de 18.
- **Recomposición:** −5 % todos los días. **Grasa:** 0,8 g/kg. Si no hay espacio para carbohidratos, baja la grasa hasta 0,6 y luego la proteína hasta 1,6 g/kg.
- **Menores de 18:** sin cálculo ni objetivo; las metas a mano siguen disponibles.
- **Registro inicial:** solo si la app está vacía; `localStorage.volt_onb` recuerda «Ahora no».
- Experiencia, equipamiento, lesiones, alimentación y presupuesto se guardan, pero todavía no cambian nada.
- **Fuentes por verificar:** año de Katch-McArdle, factores de actividad, ajustes por objetivo, mínimos de calorías y de grasa.
- **Tests:** `node --test tests/calorias.test.js` y `node tests/perfil.test.js` (este necesita playwright-core).

## Pendiente o conocido
- El respaldo no incluye borrados: una rutina base (`d1`–`d5`) borrada en la versión vieja reaparece al importar.
- Open Food Facts necesita internet. El lector funciona sin internet una vez guardado en el caché.
- 7 de los 880 ejercicios no tienen imagen en `ex.json` (ya venían así).
- Sin probar en iPhone real: Wake Lock, notificación, sonido en silencio, hoja de compartir, `.ics`, cámara y barra de estado.
