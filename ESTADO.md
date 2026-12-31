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
- Experiencia, equipamiento, lesiones, alimentación y presupuesto se usan solo en el plan con IA (Parte 6).
- **Fuentes por verificar:** año de Katch-McArdle, factores de actividad, ajustes por objetivo, mínimos de calorías y de grasa.
- **Tests:** `node --test tests/calorias.test.js` y `node tests/perfil.test.js` (este necesita playwright-core).

## Parte 6: plan con IA (2026-12-31)
- **Servidor:** `api/plan.js` (sesión → datos de la cuenta → reglas → límite → IA → validación → un reintento). Reglas puras en `lib/plan.js`. `package.json` es solo para esta función: la app sigue sin compilarse.
- **Variables en Vercel:** `ANTHROPIC_API_KEY` (obligatoria; sin ella no aparece el botón) y `ANTHROPIC_MODEL` (opcional, por defecto `claude-opus-5-6`). Si se usa otro modelo, agregar su precio en `PRECIO` de `lib/plan.js`.
- **Límites:** `take_plan()` en `schema.sql`, 3 por persona y 50 en toda la app por día (hora de Chile). Se cambian en la tabla `usage_limits`. Una generación que falla en la IA también cuenta; lo rechazado antes, no.
- **El servidor lee perfil, metas y peso desde Supabase** con el token de la persona; no confía en lo que mande el teléfono.
- **Series:** mínimo 10 para pecho, espalda, hombros, cuádriceps y femorales/glúteos; máximo 20 para todos. Con 1 día el mínimo es 4; sin al menos 2 ejercicios del grupo, 0. Si la persona pidió evitar algo, la IA puede marcar un grupo como limitado.
- **Dieta:** la IA propone ids y gramos; `ajustar()` lleva los gramos a ±5 % de las metas. En el reintento se aceptan grasa y carbohidratos hasta ±10 %, con aviso.
- **Alergias:** `lib/etiquetas.json` clasifica los 315 alimentos (hecho a mano, por nombre, con criterio conservador). Un alimento nuevo en `foods.json` sin etiqueta no se usa en planes. Una alergia que no se reconoce bloquea la dieta.
- **Salud:** `SALUD` en `lib/plan.js` bloquea por palabras antes de llamar a la IA; la IA puede bloquear después. Puede bloquear de más («no tengo diabetes»).
- **Cliente:** la propuesta vive en `localStorage.volt_plan` hasta aceptarla. Los ítems de `r_*` del plan suman `rir` y `rest` (opcionales).
- **Costo:** una línea `plan_ia` por llamada en los logs de Vercel, con tokens y USD, sin datos de la persona.
- **Tests:** `node --test tests/plan.test.js` y `node tests/cuenta.test.js` (IA simulada; falta probar con la API real).

## Parte 7: privacidad y términos (2026-12-31)
- **Textos:** `legal.js` (política, términos, servicios externos, aviso fijo). Son un BORRADOR sin revisión legal. Faltan los datos de `RESPONSABLE`, que son públicos. Con la revisión hecha: `BORRADOR=false`. Direcciones directas: `/#privacidad` y `/#terminos`.
- **Cambiar el texto:** al subir `VERSION` en `legal.js`, a todos se les pide aceptar de nuevo antes de seguir sincronizando (y también para la IA).
- **Ley:** hoy rige la 19.628 en su versión actual. La 21.719 rige desde el 15-10-2027 (postergada por la 21.855, confirmado solo en fuentes secundarias). La política sigue el art. 14 ter de la nueva.
- **Permisos:** tabla `consents`, solo se agregan filas con `set_consent()` y vale la última de cada tipo (`terminos`, `salud`, `ia`). La base no deja guardar en `kv` sin `terminos` y `salud`; `take_plan()` devuelve -3 sin los tres. Leer y borrar lo propio siempre se puede.
- **Orden al publicar:** la app v7 necesita el `schema.sql` nuevo para sincronizar, y con el SQL nuevo la v6 deja de subir hasta actualizarse. Los datos esperan en el teléfono.
- **Cliente:** `localStorage.volt_cons` es copia de los permisos; `volt_cons_p` guarda lo marcado al registrarse hasta confirmar el correo. Reemplazan a `volt_ia_ok`.
- **Menores:** cuentas solo para mayores de 18 (casilla, y la fecha de nacimiento del perfil si existe). Sin cuenta pueden usar la app.
- **Servicio externo nuevo:** agregarlo en `SERVICIOS` de `legal.js` y en la CSP de `vercel.json`; `tests/legal.test.js` falla si no coinciden. La CSP bloquea lo demás.
- **Tabla nueva:** agregar su línea en la prueba «RLS: en ninguna tabla…» de `tests/cuenta.test.js`; si falta, la prueba falla.
- **Preguntas para el abogado:** si el art. 16 bis alcanza a esta app, contratos con Supabase, Anthropic y Vercel, prueba del consentimiento tras borrar la cuenta, plazo de copias de seguridad, responsabilidad y tribunales.

## Pendiente o conocido
- El respaldo no incluye borrados: una rutina base (`d1`–`d5`) borrada en la versión vieja reaparece al importar.
- Open Food Facts necesita internet. El lector funciona sin internet una vez guardado en el caché.
- 7 de los 880 ejercicios no tienen imagen en `ex.json` (ya venían así).
- Sin probar en iPhone real: Wake Lock, notificación, sonido en silencio, hoja de compartir, `.ics`, cámara y barra de estado.
