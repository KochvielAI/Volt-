/* Plan de entreno y dieta con IA. La llave ANTHROPIC_API_KEY vive solo aquí, en variables de entorno de Vercel.
   Orden: sesión → datos de la cuenta → reglas en código → límite diario → IA → validación → (un reintento) → respuesta. */
const Anthropic=require('@anthropic-ai/sdk'),{zodOutputFormat}=require('@anthropic-ai/sdk/helpers/zod'),{z}=require('zod');
const P=require('../lib/plan.js');
const MODELO=()=>(process.env.ANTHROPIC_MODEL||'').trim()||'claude-opus-5-6';
const Pedido=z.object({partes:z.array(z.enum(['entreno','dieta'])).min(1).max(2),pedido:z.string().max(500).default(''),previo:z.object({entreno:z.unknown(),dieta:z.unknown()}).partial().default({})});
const hoyCL=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'America/Santiago',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());

function supa(token){const url=process.env.SUPABASE_URL.trim().replace(/\/+$/,''),h={apikey:process.env.SUPABASE_ANON_KEY.trim(),Authorization:'Bearer '+token,'Content-Type':'application/json'};
 return async(path,body)=>{const r=await fetch(url+path,{method:body?'POST':'GET',headers:h,body:body&&JSON.stringify(body),signal:AbortSignal.timeout(15000)});
  if(!r.ok)throw Object.assign(new Error('supabase '+r.status),{supa:r.status});return r.json()}}

/* Una llamada a la IA. Devuelve {o} con lo leído o {err} con el motivo; siempre deja el costo en el log */
async function llamar(cli,parte,sys,msg,intento,signal){const modelo=MODELO(),t0=Date.now();
 const req={model:modelo,max_tokens:16000,output_config:{effort:'medium',format:zodOutputFormat(parte==='entreno'?P.Entreno:P.Dieta)},
  system:[{type:'text',text:sys,cache_control:{type:'ephemeral'}}],messages:[{role:'user',content:msg}]};
 /* si un filtro de seguridad rechaza por error, la API reintenta con otro modelo (Haiku no lo admite) */
 if(!/haiku/.test(modelo)){req.betas=['server-side-fallback-2026-07-01'];req.fallbacks='default'}
 const r=await cli.beta.messages.create(req,{signal}),u=r.usage||{},usd=P.costo(r.model,u);
 console.log(JSON.stringify({evento:'plan_ia',parte,intento,modelo:r.model,fin:r.stop_reason,entrada:u.input_tokens,cache_lee:u.cache_read_input_tokens||0,cache_escribe:u.cache_creation_input_tokens||0,salida:u.output_tokens,usd:usd==null?'modelo sin precio en lib/plan.js':+usd.toFixed(4),seg:Math.round((Date.now()-t0)/1000)}));
 if(r.stop_reason==='refusal')return {fatal:'rechazo'};
 const texto=r.content.filter(b=>b.type==='text').pop()?.text||'';
 if(r.stop_reason!=='end_turn')return {err:['la respuesta quedó incompleta o no siguió el formato'],texto:''};
 let j;try{j=JSON.parse(texto)}catch(e){return {err:['la respuesta no es JSON válido'],texto:''}}
 const v=(parte==='entreno'?P.Entreno:P.Dieta).safeParse(j);
 return v.success?{o:v.data,texto}:{err:v.error.issues.slice(0,10).map(i=>i.path.join('.')+': '+i.message),texto}}

async function generar(cli,parte,p,r,pedido,previo,signal,fin){const cat=parte==='entreno'?r.ejercicios:r.comida,sys=P.sistema[parte](cat);let falla=null;
 for(let n=1;n<=2;n++){if(n===2&&Date.now()>fin-60000)break;
  const a=await llamar(cli,parte,sys,P.mensaje(parte,p,r,pedido,previo,falla),n,signal);if(a.fatal)return {error:a.fatal};
  let err=a.err;
  if(a.o){if(a.o.estado==='consultar')return {error:'salud'};
   if(parte==='entreno'){const v=P.validarEntreno(a.o,cat,p,!!(pedido||p.les));
    if(!v.err.length)return {dias:a.o.dias,vol:v.vol,avisos:[...P.minimos(cat,Math.min(7,p.dias)).avisos,...v.lim.map(g=>`Por lo que pediste evitar, ${g} queda con menos de 10 series.`)]};err=v.err}
   else{const v=P.validarDieta(a.o,cat,r.meta,n===2);if(!v.err.length)return {comidas:v.comidas,tot:v.tot,avisos:v.avisos};err=v.err}}
  console.log(JSON.stringify({evento:'plan_invalido',parte,intento:n,motivos:err.slice(0,8)}));
  falla={respuesta:a.texto,err}}
 return {error:'invalido'}}

module.exports=async(req,res)=>{res.setHeader('Cache-Control','no-store');const no=(s,error,x)=>res.status(s).json({error,...x});
 if(req.method!=='POST')return no(405,'metodo');
 if(!process.env.ANTHROPIC_API_KEY||!process.env.SUPABASE_URL||!process.env.SUPABASE_ANON_KEY)return no(503,'sin_config');
 const token=/^Bearer ([\w-]+\.[\w-]+\.[\w-]+)$/.exec(req.headers.authorization||'')?.[1];if(!token)return no(401,'sesion');
 let b;try{b=Pedido.parse(req.body);if(JSON.stringify(b).length>40000)throw 0}catch(e){return no(400,'pedido')}
 const fin=Date.now()+280000,db=supa(token);
 try{
  /* Supabase verifica la firma y el vencimiento del JWT */
  try{const u=await db('/auth/v1/user');if(!u?.id)throw 0}catch(e){return no(e.supa===401||e.supa===403||!e.supa?401:502,e.supa>=500?'nube':'sesion')}
  /* con el token de la persona: RLS solo deja leer lo suyo */
  const [kv,ws]=await Promise.all([db('/rest/v1/kv?select=key,value&key=in.(perfil,set)'),db('/rest/v1/kv?select=key,value&key=like.w_*&value=not.is.null&order=key.desc&limit=30')]);
  const val=k=>kv.find(x=>x.key===k)?.value||undefined,p=val('perfil'),partes=[...new Set(b.partes)],pedido=b.pedido.trim();
  const r=P.revisar({perfil:p,set:val('set'),pesos:ws.filter(x=>/^w_\d{4}-/.test(x.key)).map(x=>x.value),hoy:hoyCL(),partes,pedido});
  if(r.error)return no(422,r.error,{minimo:r.minimo,palabras:r.palabras});
  /* el plan anterior vuelve del teléfono: solo pasa si tiene la forma esperada */
  const previo={entreno:P.Entreno.shape.dias.safeParse(b.previo.entreno).data,dieta:P.Previo.safeParse(b.previo.dieta).data};
  const restan=await db('/rest/v1/rpc/take_plan',{});if(restan===-3)return no(403,'permiso');if(restan<0)return no(429,restan===-1?'limite':'limite_app');
  const cli=new Anthropic({maxRetries:1,timeout:140000}),signal=AbortSignal.timeout(fin-Date.now());
  const out=await Promise.all(partes.map(k=>generar(cli,k,p,r,pedido,previo[k],signal,fin).catch(e=>{
   console.error(JSON.stringify({evento:'plan_error',parte:k,tipo:e?.name,estado:e?.status,id:e?.requestID}));/* sin datos de la persona */
   return {error:e instanceof Anthropic.RateLimitError||e?.status===529?'ocupada':e instanceof Anthropic.APIUserAbortError||e instanceof Anthropic.APIConnectionTimeoutError?'tiempo':'ia'}})));
  /* si una parte detecta un tema de salud, no se entrega ninguna */
  if(out.some(o=>o.error==='salud'))return no(422,'salud',{restan});
  res.status(200).json({restan,...Object.fromEntries(partes.map((k,i)=>[k,out[i]]))})}
 catch(e){console.error(JSON.stringify({evento:'plan_error',tipo:e?.name,supabase:e?.supa}));no(502,'nube')}};
