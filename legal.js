/* Política de privacidad y Términos. BORRADOR: falta la revisión de un abogado y los datos de RESPONSABLE.
   Al cambiar algo importante, sube VERSION: a cada persona se le pide aceptar de nuevo. */
const LEGAL=(()=>{
const VERSION='2026-12-31.1',FECHA='31 de diciembre de 2026',BORRADOR=true;
/* Estos datos se publican. Mientras estén vacíos, el texto dice [Pendiente] */
const RESPONSABLE={nombre:'',representante:'',domicilio:'',correo:'',regionSupabase:''};
const AVISO='VOLT es información general y no reemplaza a un médico ni a un nutricionista.';
/* Todo servicio externo que usa la app. hosts: lo que permite la CSP de vercel.json; tests/legal.test.js compara ambas listas con el código */
const SERVICIOS=[
 {n:'Supabase',hosts:['*.supabase.co'],para:'Guardar tu cuenta y sincronizar tus datos.',que:'Tu correo, tu contraseña cifrada y todo lo que registras en la app. Solo si creas una cuenta.'},
 {n:'Anthropic (IA Claude)',hosts:[],para:'Generar tu plan con IA.',que:'Edad, sexo, peso, estatura, objetivo, metas, experiencia, días de entreno, equipamiento, limitaciones, alergias, preferencias, presupuesto, los cambios que pides y el plan anterior. Sin nombre, correo ni fecha de nacimiento. Solo si das ese permiso y pides un plan. Puede guardarlos por 30 días.'},
 {n:'Vercel',hosts:[],para:'Publicar la app y ejecutar su servidor.',que:'Tu dirección IP y datos técnicos de la conexión. Al generar un plan con IA, los datos de tu perfil pasan por su servidor; no los escribimos en sus registros.'},
 {n:'Open Food Facts',hosts:['*.openfoodfacts.org'],para:'Buscar alimentos y códigos de barras.',que:'Lo que buscas o el código escaneado, y tu dirección IP. Solo cuando usas esa búsqueda.'},
 {n:'jsDelivr',hosts:['cdn.jsdelivr.net'],para:'Descargar el lector de códigos de barras.',que:'Tu dirección IP. No recibe tus registros.'},
 {n:'Proveedor de correo',hosts:[],para:'Enviarte códigos para entrar.',que:'Tu correo y el código. Hoy lo envía Supabase; si contratamos otro proveedor, lo nombraremos aquí.'}];
const P=(v,q)=>v||`[Pendiente: ${q}]`,R=RESPONSABLE;
/* cada sección: [título, [párrafos]]; un párrafo que es lista se escribe como arreglo */
const POLITICA=[
['En simple',['VOLT guarda lo que registras en tu teléfono. Si creas una cuenta, también lo guarda en la nube para que lo uses en otros teléfonos. No vendemos tus datos, no mostramos publicidad y no usamos analíticas de terceros.']],
['1. Quién responde por tus datos',[`Responsable: ${P(R.nombre,'nombre o razón social')}.`,`Representante legal: ${P(R.representante,'nombre, si corresponde')}.`,`Domicilio: ${P(R.domicilio,'dirección postal')}.`,`Correo para tus solicitudes: ${P(R.correo,'correo de contacto')}.`]],
['2. Qué datos tratamos',[['Cuenta: correo y contraseña cifrada.','Perfil: fecha de nacimiento, sexo, estatura, objetivo, actividad, experiencia, equipamiento, presupuesto y alimentación.','Salud y cuerpo (datos sensibles): peso, medidas, % de grasa, lesiones o limitaciones, alergias, comidas, suplementos y entrenamientos.','Uso del plan con IA: cuántas veces lo generas por día.','Permisos: qué aceptaste o retiraste, la versión del texto y la fecha.'],'Todos estos datos los entregas tú. Corresponden a personas mayores de 18 años que usan la app. Lesiones, alergias y % de grasa son opcionales.','La cámara se usa solo para leer códigos de barras: la imagen se procesa en tu teléfono y no se guarda ni se envía.']],
['3. Para qué los usamos',[['Mostrarte tus registros, calcular tus metas y tu progreso.','Sincronizarlos entre tus teléfonos, si tienes cuenta.','Preparar un plan con IA, si lo pides.','Mantener la seguridad y los límites de uso del servicio.'],'No los usamos para publicidad ni para otros fines.']],
['4. Con qué permiso',['Tratamos tus datos de salud solo con tu consentimiento expreso, que das en casillas separadas. El permiso de la IA es opcional: VOLT funciona sin él.','Puedes retirar tu permiso cuando quieras en Ajustes → Privacidad y datos, sin dar motivos. Lo hecho antes de retirarlo sigue siendo válido.','Sin cuenta, tus registros se quedan en tu teléfono y no los recibimos.']],
['5. Quién más los recibe',['Estos son todos los servicios externos que usa VOLT:',SERVICIOS.map(s=>`${s.n}. ${s.para} Recibe: ${s.que}`),'No entregamos tus datos de salud a ningún servicio que no esté en esta lista.']],
['6. Datos fuera de Chile',['Varios de estos servicios están o pueden estar fuera de Chile, en países cuyo nivel de protección puede ser distinto al chileno.',`Región donde Supabase guarda los datos: ${P(R.regionSupabase,'región del proyecto')}.`,'[Pendiente de revisión legal: contratos y garantías con cada proveedor].']],
['7. Cuánto tiempo los guardamos',['Mientras exista tu cuenta. Si la borras, eliminamos de inmediato tus datos de nuestra base, incluido el registro de tus permisos. Pueden quedar por un tiempo en copias de seguridad del proveedor [Pendiente: confirmar plazo].','Lo guardado en cada teléfono permanece ahí hasta que cierres sesión o borres los datos de la app. Si tenías VOLT en otro teléfono, bórralo también ahí.']],
['8. Cómo los protegemos',['La conexión va cifrada (HTTPS). En la base de datos, cada cuenta puede leer y cambiar solo sus propios datos. Las llaves privadas están en el servidor, no en la app. El navegador bloquea conexiones a servicios que no estén en esta lista.','Ningún sistema es infalible. Si una filtración pone en riesgo tus datos, te avisaremos con un mensaje claro.']],
['9. Tus derechos',['Puedes pedir acceso, rectificación, supresión, oposición, bloqueo y portabilidad de tus datos. Varias cosas las haces directamente en la app:',['Ver y corregir: en cada pantalla y en tu perfil.','Llevártelos: Ajustes → Exportar mis datos.','Borrarlos: Ajustes → Cuenta → Borrar mi cuenta y todos mis datos.'],'Para lo demás, escribe al correo de contacto. Responderemos dentro del plazo que fije la ley vigente.','Si no respondemos o no quedas conforme, puedes reclamar ante los tribunales y, cuando entre en funciones, ante la Agencia de Protección de Datos Personales.']],
['10. Cálculos automáticos',['VOLT calcula tus calorías y macros con fórmulas que puedes ver en «Cómo calculamos tus calorías». El plan con IA propone rutinas y comidas según tu perfil, y un programa verifica el resultado. Son sugerencias: nada cambia hasta que lo aceptas.']],
['11. Menores de edad',['Las cuentas y el plan con IA son solo para mayores de 18 años. Un menor puede usar VOLT sin cuenta: sus registros se quedan en su teléfono.']],
['12. Cambios',['Si cambiamos algo importante, te mostraremos el texto nuevo y te pediremos aceptarlo antes de seguir sincronizando.']],
['13. Leyes',['Esta política toma en cuenta la Ley 19.628 sobre protección de la vida privada y la Ley 21.719, que la modifica y rige desde el 15 de octubre de 2027.']]];
const TERMINOS=[
['1. Qué es VOLT',['Una app para registrar entrenamientos, comidas, peso y suplementos, y calcular metas estimadas.',AVISO]],
['2. Salud',['Consulta a un profesional antes de empezar si estás embarazada, tienes una enfermedad, una lesión seria, un trastorno alimentario o tomas medicamentos. Si sientes dolor en el pecho, mareo o falta de aire, detente y busca ayuda médica.','Las calorías, macros, dosis y pesos sugeridos son estimaciones y pueden estar equivocados.']],
['3. Alergias',['El plan con IA descarta alimentos según las alergias que escribes, pero puede fallar y no conoce trazas ni marcas. Lee siempre las etiquetas. No uses VOLT como única protección si tienes una alergia grave.']],
['4. Tu cuenta',['Debes tener 18 años o más. Cuida tu contraseña y entrega datos verdaderos. Usa la app solo para ti y no intentes entrar a datos de otras personas ni saltarte los límites de uso.']],
['5. Plan con IA',['Lo genera un sistema automático. Revísalo antes de aceptarlo. Tiene un número limitado de usos al día, que puede cambiar.']],
['6. Datos de alimentos',['Los valores nutricionales son aproximados. Parte de la información viene de Open Food Facts, una base abierta hecha por voluntarios.']],
['7. Disponibilidad',['La app puede fallar, cambiar o dejar de estar disponible. Exporta un respaldo de vez en cuando.']],
['8. Término',['Puedes borrar tu cuenta cuando quieras. Podemos cerrar cuentas que pongan en riesgo el servicio o a otras personas.']],
['9. Responsabilidad y ley aplicable',['Se aplica la ley chilena. Nada de este texto limita los derechos que la ley te da como consumidor o como titular de tus datos.','[Pendiente de revisión legal: límites de responsabilidad y tribunales].']],
['10. Contacto',[`${P(R.nombre,'nombre o razón social')} · ${P(R.correo,'correo de contacto')}`]]];
return {VERSION,FECHA,BORRADOR,RESPONSABLE,AVISO,SERVICIOS,POLITICA,TERMINOS}})();
if(typeof module!=='undefined')module.exports=LEGAL;
