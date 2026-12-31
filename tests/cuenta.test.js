/* Cuentas y sincronización. Corre supabase/schema.sql real en un Postgres local (pglite), con RLS;
   el servicio de Auth y la API REST son una imitación mínima. Desde la raíz:
     npm i --no-save --no-package-lock playwright-core @electric-sql/pglite @anthropic-ai/sdk zod
     node tests/cuenta.test.js */
const {chromium}=require('playwright-core'),{PGlite}=require('@electric-sql/pglite'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert'),{randomUUID}=require('crypto');
const ROOT=path.join(__dirname,'..'),MIME={'.html':'text/html','.js':'text/javascript','.json':'application/json','.webp':'image/webp','.png':'image/png','.webmanifest':'application/manifest+json'};
const db=new PGlite(),USERS=new Map(),CODES=new Map(),REF=new Map();let port;
const b64=o=>Buffer.from(JSON.stringify(o)).toString('base64url');
async function as(uid,sql,args=[]){return db.transaction(async t=>{await t.query("select set_config('request.jwt.claim.sub',$1,true)",[uid||'']);await t.exec('set local role '+(uid?'authenticated':'anon'));return (await t.query(sql,args)).rows})}
const pubUser=u=>({id:u.id,aud:'authenticated',role:'authenticated',email:u.email,identities:[{}],app_metadata:{},user_metadata:{},created_at:new Date().toISOString()});
function session(u){const rt=randomUUID(),exp=Math.floor(Date.now()/1000)+3600;REF.set(rt,u.email);return {access_token:[b64({alg:'HS256',typ:'JWT'}),b64({sub:u.id,exp,role:'authenticated',aud:'authenticated'}),'x'].join('.'),token_type:'bearer',expires_in:3600,expires_at:exp,refresh_token:rt,user:pubUser(u)}}
const who=q=>{try{return JSON.parse(Buffer.from(q.headers.authorization.split('.')[1],'base64url')).sub}catch(e){return null}};
const LEGAL=require('../legal.js'),VJ=require('../vercel.json'),HEAD=Object.fromEntries(VJ.headers.find(h=>h.source==='/(.*)').headers.map(h=>[h.key,h.value]));
const permiso=(u,ks,ok=true)=>Promise.all(ks.map(k=>as(u.id,'select public.set_consent($1,$2,$3)',[k,LEGAL.VERSION,ok])));
async function addUser(email,pass,ok,ks=['terminos','salud']){const u={id:randomUUID(),email,pass,ok};USERS.set(email,u);await db.query('insert into auth.users(id,email) values($1,$2)',[u.id,email]);if(ok)await permiso(u,ks);return u}
async function api(q,url,body){const p=url.pathname,fail=(s,c)=>[s,{code:s,error_code:c,msg:c,message:c}];
 if(p==='/auth/v1/signup'){if(USERS.has(body.email))return [200,{...pubUser(USERS.get(body.email)),identities:[]}];const u=await addUser(body.email,body.password,false);CODES.set(u.email,'12345678');return [200,pubUser(u)]}
 if(p==='/auth/v1/otp'){if(!USERS.has(body.email))await addUser(body.email,null,false);CODES.set(body.email,'87654321');return [200,{}]}
 if(p==='/auth/v1/recover'){CODES.set(body.email,'11112222');return [200,{}]}
 if(p==='/auth/v1/verify'){if(CODES.get(body.email)!==body.token)return fail(403,'otp_expired');CODES.delete(body.email);const u=USERS.get(body.email);u.ok=true;return [200,session(u)]}
 if(p==='/auth/v1/token'){if(body.refresh_token){const u=USERS.get(REF.get(body.refresh_token));return u?[200,session(u)]:fail(400,'refresh_token_not_found')}
  const u=USERS.get(body.email);if(!u||u.pass!==body.password)return fail(400,'invalid_credentials');return u.ok?[200,session(u)]:fail(400,'email_not_confirmed')}
 const uid=who(q),me=[...USERS.values()].find(u=>u.id===uid);
 if(p==='/auth/v1/user'){if(!me)return fail(403,'user_not_found');if(q.method==='PUT'&&body.password)me.pass=body.password;return [200,pubUser(me)]}
 if(p==='/auth/v1/logout')return [204,null];
 try{
  if(p==='/rest/v1/rpc/delete_my_account'){await as(uid,'select public.delete_my_account()');USERS.delete(me.email);return [204,null]}
  if(p==='/rest/v1/rpc/set_consent'){await as(uid,'select public.set_consent($1,$2,$3)',[body.p_kind,body.p_version,body.p_ok]);return [204,null]}
  if(p==='/rest/v1/consents')return [200,await as(uid,'select version,granted from public.consents where kind=$1 order by id desc limit 1',[url.searchParams.get('kind').replace('eq.','')])];
  if(p==='/rest/v1/rpc/take_plan')return [200,(await as(uid,'select public.take_plan() n'))[0].n];
  if(p==='/rest/v1/kv'&&url.searchParams.has('key')){const k=url.searchParams.get('key');return [200,k.startsWith('in.')?await as(uid,'select key,value from public.kv where key=any($1)',[k.slice(4,-1).split(',')]):await as(uid,'select key,value from public.kv where key like $1 and value is not null order by key desc limit 30',[k.slice(5).replace('*','%')])]}
  if(p==='/rest/v1/kv'&&q.method==='GET')return [200,await as(uid,'select key,value,updated_at,seq from public.kv where seq>$1 order by seq limit $2',[url.searchParams.get('seq').replace('gt.',''),url.searchParams.get('limit')])];
  if(p==='/rest/v1/kv')return [201,await as(uid,`insert into public.kv(user_id,key,value,updated_at) select user_id,key,nullif(value,'null'::jsonb),updated_at from jsonb_to_recordset($1::jsonb) as x(user_id uuid,key text,value jsonb,updated_at timestamptz) on conflict(user_id,key) do update set value=excluded.value,updated_at=excluded.updated_at returning key,updated_at`,[JSON.stringify(body)])];
 }catch(e){return [e.code==='42501'?403:400,{code:e.code,message:e.message}]}
 return [404,{}]}
/* IA simulada: responde como la API de Claude. IA.modo decide qué devuelve; IA.req guarda lo que recibió */
const IA={modo:'ok',req:[],turno:Promise.resolve()},FOODID=n=>P.foodId(n),P=require('../lib/plan.js');
function iaResp(b){const sys=b.system[0].text,dieta=/Arma un día de comidas/.test(sys),n=IA.req.filter(x=>/Arma un día de comidas/.test(x.system[0].text)===dieta).length,E=(id,s=5)=>({id,series:s,min:8,max:12,rir:2,descanso:150});
 let o=dieta?{estado:'ok',comidas:[['desayuno','Avena con plátano',[['Avena en hojuelas',60],['Leche descremada (Colun/Soprole)',250],['Plátano',120]]],['almuerzo','Pollo con arroz <b>',[['Pechuga de pollo cocida sin piel',180],['Arroz blanco cocido',250],['Aceite de oliva',12],['Tomate',150]]],['cena','Huevos con papa',[['Huevo entero',120],['Papa cocida',250],['Palta',60]]]].map(([tipo,nombre,a])=>({tipo,nombre,recetas:[],alimentos:a.map(([x,g])=>({id:FOODID(x),g}))}))}
  :{estado:'ok',limitados:[],dias:[{nombre:'Cuerpo completo A',dia:1,ejercicios:['Barbell_Squat','Dumbbell_Bench_Press','Seated_Cable_Rows','Seated_Dumbbell_Press','Romanian_Deadlift'].map(x=>E(x))},{nombre:'Cuerpo completo B',dia:4,ejercicios:['Leg_Press','Incline_Dumbbell_Press','Wide-Grip_Lat_Pulldown','Side_Lateral_Raise','Lying_Leg_Curls'].map(x=>E(x))}]};
 if(IA.modo==='malo'||IA.modo==='malo1'&&n===1)dieta?o.comidas[0].alimentos[0].id='l_inventado':o.dias[0].ejercicios[0].id='Inventado';
 if(IA.modo==='consultar'&&!dieta)o={estado:'consultar',limitados:[],dias:[]};
 return {id:'msg_1',type:'message',role:'assistant',model:b.model,content:[{type:'text',text:JSON.stringify(o)}],stop_reason:IA.modo==='rechazo'?'refusal':'end_turn',usage:{input_tokens:1000,output_tokens:2000,cache_creation_input_tokens:8000,cache_read_input_tokens:0}}}
const planApi=require('../api/plan.js'),logs=[];{const l=console.log;console.log=(...a)=>/^\{"evento"/.test(a[0])?logs.push(JSON.parse(a[0])):l(...a);const e=console.error;console.error=(...a)=>/^\{"evento"/.test(a[0])?logs.push(JSON.parse(a[0])):e(...a)}
const cfg=require('../api/config.js');let noCloud=false;
const server=http.createServer(async(q,r)=>{const url=new URL(q.url,'http://x');
 if(url.pathname==='/v1/messages'){let t='';for await(const c of q)t+=c;const b=JSON.parse(t);IA.req.push(b);IA.head=q.headers;if(IA.espera)await new Promise(r=>setTimeout(r,IA.espera));if(IA.modo==='caida'){r.writeHead(400,{'content-type':'application/json'});return r.end('{"type":"error","error":{"type":"invalid_request_error","message":"x"}}')}r.writeHead(200,{'content-type':'application/json'});return r.end(JSON.stringify(iaResp(b)))}
 if(url.pathname==='/api/plan'){let t='';for await(const c of q)t+=c;r.status=c=>{r.statusCode=c;return r};r.json=o=>{r.setHeader('content-type','application/json');r.end(JSON.stringify(o))};try{q.body=JSON.parse(t)}catch(e){}return planApi(q,r)}
 if(/^\/(auth|rest)\//.test(url.pathname)){r.setHeader('access-control-allow-origin','*');r.setHeader('access-control-allow-headers','*, authorization, apikey, content-type, prefer, x-client-info, x-supabase-api-version, accept-profile, content-profile');r.setHeader('access-control-allow-methods','*');r.setHeader('access-control-expose-headers','*');if(q.method==='OPTIONS')return r.writeHead(204).end();
  let t='';for await(const c of q)t+=c;const [s,o]=await api(q,url,t?JSON.parse(t):{});r.writeHead(s,{'content-type':'application/json','x-supabase-api-version':'2024-01-01'});return r.end(o===null?undefined:JSON.stringify(o))}
 if(url.pathname==='/api/config'){r.status=c=>{r.statusCode=c;return r};r.json=o=>{r.setHeader('content-type','application/json');r.end(JSON.stringify(noCloud||q.headers.host.startsWith('127.')?{}:o))};return cfg(q,r)}
 const f=path.join(ROOT,decodeURIComponent(url.pathname).replace(/\/$/,'/index.html'));if(!f.startsWith(ROOT))return r.writeHead(403).end();
 fs.readFile(f,(e,b)=>e?r.writeHead(404).end():r.writeHead(200,{...HEAD,'content-type':MIME[path.extname(f)]||'application/octet-stream'}).end(b))});
const errors=[];let browser;
async function phone(host='localhost',hash='',onb=false){const c=await browser.newContext({viewport:{width:375,height:760},locale:'es-CL',serviceWorkers:'allow'}),p=await c.newPage();p.setDefaultTimeout(7000);if(!onb)await c.addInitScript(()=>localStorage.setItem('volt_onb','1'));
 p.on('console',m=>{if(m.type()==='error'&&!(/ERR_FAILED/.test(m.text())&&/\/rest\/v1\//.test(m.location().url))/* sin red, el service worker responde por la nube simulada: solo pasa aquí, por compartir origen */&&!/status of (40[013]|42[29])|ERR_INTERNET_DISCONNECTED/.test(m.text()))errors.push(m.text()+' '+m.location().url)});p.on('pageerror',e=>errors.push('pageerror: '+e.message));
 p.tap=s=>p.locator(s).first().click();p.choose=t=>p.locator('#dlg button',{hasText:t}).first().click();p.tab=k=>p.tap(`nav [data-k="${k}"]`);
 p.fill2=async o=>{for(const k in o)await p.locator(`[data-in="ac"][data-k="${k}"]`).fill(o[k])};
 p.synced=()=>p.waitForFunction(()=>signed()&&!syncing&&syncSt==='ok'&&!pending().length);p.sync=async()=>{await p.waitForFunction(()=>!syncing);await p.evaluate(()=>sync());await p.synced()};
 p.acct=async()=>{await p.waitForFunction(()=>!!sb);await p.tab('cfg');await p.tap('[data-a="acct"]')};
 p.login=async(email,pass)=>{await p.acct();await p.fill2({email,pass});await p.tap('[data-a="acgo"]')};
 p.perfilIA=async()=>{await p.evaluate(()=>{put('perfil',{nac:'1996-01-10',sexo:'m',cm:180,grasa:'',act:'mod',dias:2,obj:'baj',pct:'',exp:'int',equipo:'gim',les:'',dieta:'omn',alerg:'',noCome:'',pres:'nor',extra:0});put('set',{gk:2345,gp:144,gf:64,gc:298});put('w_'+hoy(),{d:hoy(),kg:80})});await p.synced()};
 p.get=k=>p.evaluate(k=>get(k),k);p.put=(k,v)=>p.evaluate(([k,v])=>put(k,v),[k,v]);
 await p.goto(`http://${host}:${port}/${hash}`);await p.waitForSelector('nav button');return p}
const rows=async email=>(await db.query('select k.key,k.value from public.kv k join auth.users u on u.id=k.user_id where u.email=$1',[email])).rows;

const tests={
 async 'SQL: RLS, el más reciente gana y borrar cuenta'(){
  const a=await addUser('sa@x.cl','x',true),b=await addUser('sb@x.cl','x',true),ins='insert into public.kv(user_id,key,value,updated_at) values($1,$2,$3,$4)',up=ins+' on conflict(user_id,key) do update set value=excluded.value,updated_at=excluded.updated_at',val=async()=>(await as(a.id,"select value,updated_at from public.kv where key='set'"))[0];
  const T=n=>new Date(Date.now()+n).toISOString(),no=async(u,s,x)=>assert.rejects(as(u,s,x),/permission|row-level|policy|denegad/i);
  await as(a.id,ins,[a.id,'set','{"n":1}',T(-5000)]);assert.equal((await as(b.id,'select * from public.kv')).length,0,'B no ve lo de A');
  await no(b.id,ins,[a.id,'x','{}',T(0)]);await no(b.id,up,[a.id,'set','{"n":9}',T(0)]);await as(b.id,"update public.kv set value='{}'");await as(b.id,'delete from public.kv');assert.deepEqual((await val()).value,{n:1});
  await no(a.id,'update public.kv set user_id=$1,updated_at=now()',[b.id]);
  await no(null,'select * from public.kv');await no(null,'select * from public.profiles');await no(null,'select public.delete_my_account()');
  await as(a.id,up,[a.id,'set','{"n":0}',T(-9000)]);assert.deepEqual((await val()).value,{n:1},'lo antiguo se ignora');
  await as(a.id,up,[a.id,'set','{"n":2}',T(864e5)]);const v=await val();assert.deepEqual(v.value,{n:2});assert(new Date(v.updated_at)<Date.now()+301000,'reloj adelantado se limita');
  assert.equal((await as(b.id,'select * from public.profiles')).length,1,'cada uno ve solo su perfil');await as(b.id,ins,[b.id,'set','{}',T(0)]);
  await as(a.id,'select public.delete_my_account()');assert.equal((await db.query('select count(*)::int n from public.kv where user_id=$1',[a.id])).rows[0].n,0);assert.equal((await db.query('select count(*)::int n from auth.users where id=$1',[a.id])).rows[0].n,0);assert.equal((await as(b.id,'select * from public.kv')).length,1,'B queda intacto')},

 async 'RLS: en ninguna tabla se puede leer ni cambiar lo de otra persona'(){
  const a=await addUser('ra@x.cl','x',true,['terminos','salud','ia']),b=await addUser('rb@x.cl','x',true,['terminos','salud','ia']);
  /* cómo crear una fila de A en cada tabla con datos de personas: una tabla nueva sin su línea aquí hace fallar la prueba */
  const seed={kv:"insert into public.kv(user_id,key,value,updated_at) values($1,'perfil','{\"les\":\"rodilla\"}',now())",profiles:null,consents:null,usage:'insert into public.usage(user_id,day,n) values($1,current_date,1)'},cerradas=['usage_total','usage_limits'];
  const T=(await db.query("select c.relname n,c.relkind k,c.relrowsecurity r,exists(select 1 from pg_attribute x where x.attrelid=c.oid and x.attname='user_id' and not x.attisdropped) u from pg_class c join pg_namespace s on s.oid=c.relnamespace where s.nspname='public' and c.relkind in ('r','p','v','m','f') order by 1")).rows;
  assert.deepEqual(T.map(t=>t.n),[...Object.keys(seed),...cerradas].sort(),'hay una tabla sin prueba de RLS');
  const niega=(u,s,x)=>assert.rejects(as(u,s,x),/permission|row-level/i,s);
  for(const t of T){assert.equal(t.k,'r',t.n+': las vistas no aplican RLS');assert(t.r,t.n+' sin RLS');const q='public.'+t.n;
   await niega(null,'select * from '+q);await niega(null,'delete from '+q);
   if(cerradas.includes(t.n)){assert(!t.u);await niega(b.id,'select * from '+q);continue}
   assert(t.u,t.n);if(seed[t.n])await db.query(seed[t.n],[a.id]);
   const foto=async()=>JSON.stringify((await db.query(`select * from ${q} where user_id=$1 order by 1,2`,[a.id])).rows),antes=await foto();assert(antes.length>5,t.n+' sin fila de A');
   assert.equal((await as(b.id,`select * from ${q} where user_id=$1`,[a.id])).length,0,t.n+': B lee lo de A');assert((await as(b.id,'select * from '+q)).every(r=>r.user_id===b.id));
   assert((await as(a.id,'select * from '+q)).length>0,t.n+': A sí ve lo suyo');
   for(const s of [`delete from ${q} where user_id=$1`,`update ${q} set user_id=user_id where user_id=$1`])await as(b.id,s,[a.id]).catch(e=>assert(/permission|row-level/i.test(e.message),e.message));
   const fila={...JSON.parse(antes)[0],key:'otra',day:'2020-01-01'},cols=Object.keys(JSON.parse(antes)[0]).filter(c=>c!=='id').join(',');await niega(b.id,`insert into ${q}(${cols}) select ${cols} from jsonb_populate_record(null::${q},$1::jsonb)`,[JSON.stringify(fila)]);
   assert.equal(await foto(),antes,t.n+': cambió lo de A')}
  const F=(await db.query("select p.proname n,has_function_privilege('anon',p.oid,'execute') an,has_function_privilege('authenticated',p.oid,'execute') au from pg_proc p join pg_namespace s on s.oid=p.pronamespace where s.nspname='public' order by 1")).rows;
  assert.deepEqual(F.filter(f=>f.an),[]);assert.deepEqual(F.filter(f=>f.au).map(f=>f.n),['delete_my_account','has_consent','set_consent','take_plan'],'función nueva: revisar qué deja hacer')},

 async 'permisos: sin ellos la base no guarda ni genera, y se pueden retirar'(){
  const a=await addUser('pa@x.cl','x',true,[]),ins="insert into public.kv(user_id,key,value,updated_at) values($1,$2,'{}',now())",no=()=>assert.rejects(as(a.id,ins,[a.id,'x']),/row-level/);
  await no();await permiso(a,['salud']);await no();await permiso(a,['terminos']);await as(a.id,ins,[a.id,'set']);assert.equal((await as(a.id,'select public.take_plan() n'))[0].n,-3);
  await permiso(a,['salud'],false);await no();await assert.rejects(as(a.id,"update public.kv set value='1',updated_at=now()+interval '1 minute'"),/row-level/);assert.equal((await as(a.id,'select * from public.kv')).length,1,'leer sigue permitido');await as(a.id,'delete from public.kv');assert.equal((await as(a.id,'select * from public.kv')).length,0,'borrar también');
  await assert.rejects(as(a.id,'update public.consents set granted=true'),/permission/);await assert.rejects(as(a.id,'delete from public.consents'),/permission/);await assert.rejects(as(a.id,"select public.set_consent('otro','1',true)"),/check/);await assert.rejects(as(null,"select public.set_consent('ia','1',true)"),/permission/);
  /* en la app: versión anterior del texto → vuelve a preguntar; retirar IA → la función la rechaza */
  const u=await addUser('pv@x.cl','clave-prueba-1',true,[]);for(const k of ['terminos','salud','ia'])await as(u.id,"select public.set_consent($1,'vieja',true)",[k]);
  const p=await phone();await p.login('pv@x.cl','clave-prueba-1');await p.getByText('Tus permisos').waitFor();assert(await p.evaluate(()=>document.querySelector('#layer').scrollWidth<=375));for(const k of ['cter','csal','cia'])await p.locator(`[data-k="${k}"]`).check();await p.tap('[data-a="consgo"]');await p.synced();await p.perfilIA();
  await p.evaluate(()=>{stack=[];render()});await p.tab('cfg');await p.tap('[data-a="priv"]');await p.tap('[data-a="consia"]');await p.getByText('Permiso retirado').waitFor();
  const r=await p.evaluate(async()=>{const t=(await sb.auth.getSession()).data.session.access_token,x=await fetch('api/plan',{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+t},body:'{"partes":["entreno"]}'});return [x.status,(await x.json()).error]});assert.deepEqual(r,[403,'permiso']);
  await p.tap('[data-a="consoff"]');await p.getByText('hay que borrar la cuenta').waitFor();
  /* retirado desde otro teléfono: este deja de subir */
  await p.tap('[data-a="dlgX"]');await permiso(u,['salud'],false);const n=(await rows('pv@x.cl')).length;await p.evaluate(()=>{put('w_2026-02-02',{d:'2026-02-02',kg:1});return sync()});await p.evaluate(()=>sync());assert.equal((await rows('pv@x.cl')).length,n);await p.waitForFunction(()=>syncSt==='cons'||syncSt==='err')},

 async 'registro con código, dos teléfonos, conflicto, borrado y sin conexión'(){
  const p=await phone();assert.deepEqual(await p.evaluate(()=>[goals(),spItems().length]),[{k:0,p:0,f:0,c:0},0],'parte sin metas ni suplementos');
  await p.acct();await p.tap('[data-m="up"]');await p.fill2({email:'Uno@x.cl',pass:'corta'});await p.tap('[data-a="acgo"]');await p.getByText('al menos 8').waitFor();
  await p.fill2({pass:'clave-prueba-1'});await p.tap('[data-a="acgo"]');await p.getByText('debes aceptar los Términos').waitFor();assert.equal(await p.locator('input:checked').count(),0,'nada viene marcado');await p.locator('[data-k="cter"]').check();await p.tap('[data-a="acgo"]');await p.getByText('Sin tu permiso no podemos').waitFor();assert(!USERS.has('uno@x.cl'));await p.tap('#layer [data-a="legal"][data-k="priv"]');await p.getByText('1. Quién responde por tus datos').waitFor();await p.tap('#layer [data-a="back"]');await p.locator('[data-k="csal"]').check();await p.tap('[data-a="acgo"]');await p.locator('[data-k="code"]').fill('00000000');await p.tap('[data-a="acgo"]');await p.getByText('El código no es correcto').waitFor();
  await p.locator('[data-k="code"]').fill('1234 5678');await p.tap('[data-a="acgo"]');await p.synced();
  await p.put('w_2026-01-02',{d:'2026-01-02',kg:70});await p.put('m_a',{id:'a',name:'Pan ñ',k:1});await p.synced();assert.equal((await rows('uno@x.cl')).length,2);
  const q=await phone();await q.login('uno@x.cl','mala-clave');await q.getByText('Correo o contraseña incorrectos').waitFor();await q.fill2({pass:'clave-prueba-1'});await q.tap('[data-a="acgo"]');await q.synced();
  assert.equal((await q.get('w_2026-01-02')).kg,70);assert.equal((await q.get('m_a')).name,'Pan ñ');
  /* conflicto: p edita sin red; q edita después; gana q */
  await p.context().setOffline(true);await p.put('w_2026-01-02',{d:'2026-01-02',kg:71});await p.put('w_2026-01-03',{d:'2026-01-03',kg:72});await p.waitForTimeout(30);
  await q.put('w_2026-01-02',{d:'2026-01-02',kg:73});await q.synced();await p.waitForTimeout(1400);await p.context().setOffline(false);await p.sync();assert.equal((await p.get('w_2026-01-02')).kg,73);
  await q.sync();assert.equal((await q.get('w_2026-01-03')).kg,72,'lo hecho sin red se sube');
  await q.evaluate(()=>del('m_a'));await q.synced();await p.sync();assert.equal(await p.get('m_a'),undefined,'el borrado llega');
  /* pendientes sobreviven al reinicio sin red */
  await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForFunction(()=>navigator.serviceWorker.controller);await p.context().setOffline(true);await p.put('w_2026-01-04',{d:'2026-01-04',kg:74});await p.reload();await p.waitForSelector('nav button');assert.equal((await p.get('w_2026-01-04')).kg,74);
  await p.waitForFunction(()=>signed());await p.context().setOffline(false);await p.sync();await q.sync();assert.equal((await q.get('w_2026-01-04')).kg,74)},

 async 'sesión de entrenamiento: empieza en un teléfono y termina en otro'(){
  await addUser('act@x.cl','clave-prueba-1',true);const p=await phone(),q=await phone();for(const x of [p,q]){await x.login('act@x.cl','clave-prueba-1');await x.synced()}
  await p.tab('train');await p.tap('[data-a="startR"]');await p.evaluate(()=>sync());await p.synced();await q.sync();assert(await q.evaluate(()=>!!act()));
  await q.evaluate(()=>{const a=act();a.exs[0].sets[0]={...a.exs[0].sets[0],k:'10',r:'5',d:true};saveAct();A.finish()});await q.choose('Terminar igual');await q.synced();await p.sync();
  assert.equal(await p.evaluate(()=>act()),null);assert.equal(await p.evaluate(()=>sessions().length+'/'+stack.length),'1/0')},

 async 'migración: respaldo viejo → cuenta, y datos locales al entrar'(){
  await addUser('mig@x.cl','clave-prueba-1',true);const p=await phone();const recs=[['set',{gk:2000,gp:100,gf:60,gc:200}],['s_v',{id:'v',name:'Vieja',rid:'',start:1.7e12,dur:60,exs:[]}],['f_2025-01-01',{d:'2025-01-01',m:{}}],...[...Array(230)].map((_,i)=>['m_z'+i,{id:'z'+i,name:'A'+i,k:1}])];
  await p.tab('cfg');await p.locator('[data-ch="import"]').setInputFiles({name:'r.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({app:'volt',version:1,records:recs}))});await p.choose('Reemplazar');
  await p.login('mig@x.cl','clave-prueba-1');await p.choose('Subirlos a mi cuenta');await p.synced();const got=await rows('mig@x.cl');assert.equal(got.length,233);assert.deepEqual(got.find(r=>r.key==='set').value,recs[0][1]);
  const q=await phone();await q.login('mig@x.cl','clave-prueba-1');await q.synced();assert.equal(await q.evaluate(()=>list('m_').length+'/'+goals().k),'230/2000')},

 async 'cerrar sesión no deja datos para la persona siguiente'(){
  await addUser('ana@x.cl','clave-prueba-1',true);await addUser('beto@x.cl','clave-prueba-1',true);const p=await phone();await p.login('ana@x.cl','clave-prueba-1');await p.synced();await p.put('notes',{x:{n:'privado de ana'}});await p.synced();
  await p.context().setOffline(true);await p.put('w_2026-01-01',{d:'2026-01-01',kg:60});await p.acct();await p.tap('[data-a="acout"]');await p.getByText('sin subir').waitFor();await p.tap('[data-a="dlgX"]');await p.context().setOffline(false);
  await p.tap('[data-a="acout"]');await p.getByText('Sesión cerrada').waitFor();const left=await p.evaluate(async()=>[rec.size,JSON.stringify(localStorage).includes('ana'),await idbOp('kv','readonly',s=>s.count())]);assert.deepEqual(left,[0,false,0]);
  await p.login('beto@x.cl','clave-prueba-1');await p.synced();assert.equal(await p.get('notes'),undefined);assert.equal((await rows('beto@x.cl')).length,0);assert.equal((await rows('ana@x.cl')).length,2,'lo pendiente se subió antes de salir')},

 async 'código sin contraseña, recuperar contraseña y enlace del correo'(){
  const p=await phone();await p.acct();await p.tap('[data-m="link"]');await p.fill2({email:'link@x.cl'});await p.tap('[data-a="acgo"]');await p.put('w_2026-01-05',{d:'2026-01-05',kg:70});await p.locator('[data-k="code"]').fill('87654321');await p.tap('[data-a="acgo"]');await p.choose('Subirlos a mi cuenta');await p.getByText('Tus permisos').waitFor();assert.equal((await rows('link@x.cl')).length,0,'sin permiso no sube nada');await p.tap('[data-a="consgo"]');await p.getByText('debes aceptar').waitFor();await p.locator('[data-k="cter"]').check();await p.locator('[data-k="csal"]').check();await p.tap('[data-a="consgo"]');await p.synced();assert.equal((await rows('link@x.cl')).length,1);
  const q=await phone();await q.acct();await q.tap('[data-m="rec"]');await q.fill2({email:'link@x.cl'});await q.tap('[data-a="acgo"]');await q.locator('[data-k="code"]').fill('11112222');await q.tap('[data-a="acgo"]');await q.getByText('Nueva contraseña').waitFor();await q.fill2({pass:'clave-nueva-9'});await q.tap('[data-a="acgo"]');await q.synced();assert.equal(USERS.get('link@x.cl').pass,'clave-nueva-9');
  const s=session(USERS.get('link@x.cl')),h=t=>`#access_token=${s.access_token}&expires_at=${s.expires_at}&expires_in=3600&refresh_token=${s.refresh_token}&token_type=bearer&type=${t}`;
  const m=await phone('localhost',h('magiclink'));await m.synced();const r=await phone('localhost',h('recovery'));await r.getByText('Nueva contraseña').waitFor();await r.fill2({pass:'clave-nueva-10'});await r.tap('[data-a="acgo"]');await r.synced();
  const e=await phone('localhost','#error=access_denied&error_code=otp_expired');await e.getByText('El enlace venció').waitFor()},

 async 'el perfil viaja con la cuenta y el registro inicial se cierra solo'(){
  await addUser('perf@x.cl','clave-prueba-1',true);const p=await phone();await p.login('perf@x.cl','clave-prueba-1');await p.synced();await p.put('perfil',{nac:'1990-01-01',sexo:'m',cm:180,grasa:'',act:'mod',obj:'baj',pct:'',extra:0});await p.synced();
  const q=await phone('localhost','',true);await q.getByText('Bienvenido a VOLT').waitFor();await q.tap('#layer [data-a="acct"]');await q.fill2({email:'perf@x.cl',pass:'clave-prueba-1'});await q.tap('[data-a="acgo"]');await q.synced();await q.waitForFunction(()=>!stack.length);assert.equal((await q.get('perfil')).cm,180);
  const n=await phone('localhost','',true);await addUser('nuevo@x.cl','clave-prueba-1',true);await n.tap('#layer [data-a="acct"]');await n.fill2({email:'nuevo@x.cl',pass:'clave-prueba-1'});await n.tap('[data-a="acgo"]');await n.synced();await n.getByText('Bienvenido a VOLT').waitFor()},

 async 'borrar mi cuenta elimina la nube y el teléfono'(){
  await addUser('chao@x.cl','clave-prueba-1',true);const p=await phone();await p.login('chao@x.cl','clave-prueba-1');await p.synced();await p.put('notes',{a:1});await p.synced();await p.acct();await p.tap('[data-a="acdel"]');await p.choose('Continuar');await p.choose('Sí, borrar todo');await p.getByText('se borraron').waitFor();
  assert.equal((await db.query("select count(*)::int n from auth.users where email='chao@x.cl'")).rows[0].n,0);assert.equal((await rows('chao@x.cl')).length,0);assert.equal(await p.evaluate(()=>rec.size),0)},

async 'plan con IA: permiso, vista previa, cambios y aceptar'(){IA.modo='ok';IA.req.length=0;
  await addUser('ia@x.cl','clave-prueba-1',true);const p=await phone();await p.login('ia@x.cl','clave-prueba-1');await p.synced();await p.perfilIA();
  await p.tab('train');await p.tap('[data-a="ia"]');await p.getByText('No enviamos tu nombre ni tu correo').waitFor();assert.equal(IA.req.length,0);await p.tap('[data-a="iaok"]');await p.tap('[data-a="iagen"]');await p.locator('[data-a="iaacc"]').waitFor();
  const t=await p.locator('#layer').innerText();for(const x of ['Cuerpo completo A','5 × 8–12 · RIR 2 · descanso 2:30','Pollo con arroz <b>','Series por semana'])assert(t.includes(x),x+'\n'+t);assert(await p.evaluate(()=>document.querySelector('#layer').scrollWidth<=375));
  assert.equal(await p.evaluate(()=>list('r_').length+list('sm_').length),0,'nada se guarda antes de aceptar');
  const env=JSON.stringify(IA.req);assert(!/ia@x\.cl|1996|nac"/.test(env),'sin correo ni fecha de nacimiento');assert(IA.req.every(b=>b.model==='claude-opus-5-6'&&b.output_config.format.type==='json_schema'));
  await p.tap('[data-a="iagen"]');await p.getByText('Escribe qué quieres cambiar').waitFor();await p.locator('[data-in="ia"]').fill('más barato');IA.req.length=0;await p.tap('[data-a="iagen"]');await p.waitForFunction(()=>!iaBusy&&!top_().draft.pedido);assert(IA.req.every(b=>/más barato/.test(b.messages[0].content)&&/plan_anterior/.test(b.messages[0].content)));
  await p.reload();await p.waitForSelector('nav button');await p.waitForFunction(()=>signed());await p.tab('train');await p.getByText('Tienes una propuesta por revisar').waitFor();await p.tap('[data-a="ia"]');await p.tap('[data-a="iaacc"]');await p.choose('Usar las nuevas esos días');await p.synced();
  const s=await p.evaluate(()=>({n:routines().length,lun:routines().filter(r=>+r.day===1).map(r=>r.name),it:routines().find(r=>r.name==='Cuerpo completo A').items[0],sm:list('sm_').length,k:list('sm_').reduce((a,m)=>a+mtot(m.items).k,0),g:goals().k}));
  assert.equal(s.n,7,'las 5 anteriores siguen');assert.deepEqual(s.lun,['Cuerpo completo A']);assert.deepEqual(s.it,{x:'Barbell_Squat',sets:5,min:8,max:12,w:0,rir:2,rest:150});assert.equal(s.sm,3);assert(Math.abs(s.k/s.g-1)<=.05);
  await p.evaluate(()=>A.startR({id:routines().find(r=>r.name==='Cuerpo completo A').id}));await p.getByText('RIR 2 · descanso 2:30').first().waitFor();
  const c=logs.filter(l=>l.evento==='plan_ia');assert(c.length>=4&&c.every(l=>l.usd===.084),JSON.stringify(c[0]));assert(!/ia@x|barato/.test(JSON.stringify(logs)),'el log no lleva datos de la persona')},

 async 'plan con IA: reintento, límite diario, salud, menores y sesión'(){
  const u=await addUser('lim@x.cl','clave-prueba-1',true,['terminos','salud','ia']),p=await phone();await p.login('lim@x.cl','clave-prueba-1');await p.synced();await p.perfilIA();
  const go=(b={},h)=>p.evaluate(async([b,h])=>{const t=(await sb.auth.getSession()).data.session.access_token,x=await fetch('api/plan',{method:'POST',headers:{'content-type':'application/json',authorization:h||'Bearer '+t},body:JSON.stringify({partes:['entreno'],...b})});return {s:x.status,...await x.json()}},[b,h]),used=async()=>(await db.query('select coalesce(sum(n),0)::int n from public.usage where user_id=$1',[u.id])).rows[0].n;
  assert.equal((await go({},'Bearer a.b.c')).s,401);assert.equal((await go({},'nada')).s,401);assert.equal((await go({partes:['x']})).s,400);assert.equal((await go({pedido:'x'.repeat(501)})).s,400);
  assert.equal((await go({pedido:'estoy embarazada'})).error,'salud');const pf=await p.get('perfil');await p.put('perfil',{...pf,nac:'2015-01-01'});await p.synced();assert.equal((await go()).error,'menor');await p.put('perfil',{...pf,alerg:'blorfo'});await p.synced();assert.deepEqual((await go({partes:['dieta']})).palabras,['blorfo']);await p.put('perfil',pf);await p.synced();
  await p.put('set',{gk:1500,gp:144,gf:40,gc:140});await p.synced();assert.equal((await go({partes:['dieta']})).error,'bajo_piso');assert.equal(await used(),0,'lo rechazado antes de la IA no gasta generaciones');
  IA.modo='malo1';IA.req.length=0;let r=await go();assert.equal(r.entreno.dias.length,2);assert.equal(IA.req.length,2);assert(/Inventado no está en el catálogo/.test(IA.req[1].messages[0].content));assert.equal(r.restan,2);
  IA.modo='malo';IA.req.length=0;r=await go();assert.equal(r.entreno.error,'invalido');assert.equal(IA.req.length,2,'un solo reintento');
  IA.modo='consultar';r=await go();assert.equal(r.error,'salud');IA.modo='ok';IA.req.length=0;r=await go();assert.equal(r.s,429);assert.equal(r.error,'limite');assert.equal(IA.req.length,0);
  await assert.rejects(as(u.id,'update public.usage set n=0'),/permission/);await assert.rejects(as(u.id,'delete from public.usage'),/permission/);await assert.rejects(as(u.id,'update public.usage_limits set per_user=99'),/permission/);await assert.rejects(as(null,'select public.take_plan()'),/permission/);
  const v=await addUser('tope@x.cl','x',true,['terminos','salud','ia']);await db.query('update public.usage_limits set per_app=0');assert.equal((await as(v.id,'select public.take_plan() n'))[0].n,-2);await db.query('update public.usage_limits set per_app=50');
  await p.tab('train');await p.tap('[data-a="ia"]');await p.tap('[data-a="iagen"]');await p.getByText('Tu meta está bajo tu mínimo seguro').waitFor();await p.tap('[data-a="iapart"][data-k="dieta"]');await p.tap('[data-a="iagen"]');await p.getByText('Ya usaste tus generaciones de hoy').waitFor();
  const w=await addUser('err@x.cl','clave-prueba-1',true,['terminos','salud','ia']),q=await phone();await q.login('err@x.cl','clave-prueba-1');await q.synced();await q.perfilIA();await q.tab('train');await q.tap('[data-a="ia"]');for(const [m,x] of [['rechazo','no pudo responder'],['caida','No se pudo generar']]){IA.modo=m;await q.tap('[data-a="iagen"]');await q.getByText(x).waitFor()}IA.modo='ok'},

 async 'sin Supabase configurado funciona en modo local; sin metas ni peso no hay valores raros'(){
  const p=await phone('127.0.0.1');await p.waitForTimeout(400);await p.tab('cfg');assert.equal(await p.locator('[data-a="acct"]').count(),0);
  for(const t of ['train','food','prog','cfg']){await p.tab(t);const x=await p.locator('#view').innerText();assert(!/NaN|Infinity|undefined|2\.350|recomposici/i.test(x),t+': '+x.slice(0,300))}
  await p.tab('food');await p.getByText('Calcular mis metas diarias').waitFor();await p.tab('train');await p.tap('[data-a="empty"]');await p.tap('[data-a="sppanel"]');const x=await p.locator('#layer').innerText();assert(/falta tu peso/.test(x)&&!/79|NaN/.test(x));
  await p.evaluate(()=>{stack=[{v:'sphome'}];sps.seg='rev';render()});assert(!/NaN|recomposici/i.test(await p.locator('#layer').innerText()));
  await p.evaluate(()=>{stack=[];render()});await p.tab('cfg');await p.locator('[data-ch="gk"]').fill('1800');await p.locator('[data-ch="gk"]').blur();await p.tab('food');assert.match(await p.locator('#view').innerText(),/de 1\.800 kcal/)},

 async 'api/config.js nunca entrega una llave de servidor'(){const run=k=>{const o={};const env={...process.env};process.env.SUPABASE_URL='u';process.env.SUPABASE_ANON_KEY=k;const ce=console.error;console.error=()=>{};cfg({},{setHeader(){},status(c){o.c=c;return this},json(b){o.b=b}});console.error=ce;process.env.SUPABASE_URL=env.SUPABASE_URL;process.env.SUPABASE_ANON_KEY=env.SUPABASE_ANON_KEY;return o};
  assert.equal(run('sb_secret_abc').c,500);assert.equal(run('a.'+b64({role:'service_role'})+'.c').c,500);assert.deepEqual(run('sb_publishable_abc').b,{url:'u',key:'sb_publishable_abc',ia:true})}
};
(async()=>{await db.exec(`create role anon;create role authenticated;create schema auth;grant usage on schema auth,public to anon,authenticated;create table auth.users(id uuid primary key,email text);create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;`);
 const sql=fs.readFileSync(path.join(ROOT,'supabase/schema.sql'),'utf8');await db.exec(sql);await db.exec(sql);
 await new Promise(r=>server.listen(0,r));port=server.address().port;process.env.SUPABASE_URL='http://localhost:'+port;process.env.SUPABASE_ANON_KEY='a.'+b64({role:'anon'})+'.c';process.env.ANTHROPIC_API_KEY='prueba';process.env.ANTHROPIC_BASE_URL='http://localhost:'+port;delete process.env.ANTHROPIC_MODEL;
 browser=await chromium.launch({channel:'chrome'});let bad=0;const q=Object.entries(tests).filter(([n])=>!process.argv[2]||n.includes(process.argv[2]));
 await Promise.all([0,1,2,3].map(async()=>{while(q.length){const [n,f]=q.shift();try{if(/plan con IA/.test(n)){const a=IA.turno;let libre;IA.turno=new Promise(r=>libre=r);await a;logs.length=0;try{await f()}finally{libre()}}else await f();console.log('OK    '+n)}catch(e){bad++;console.log('FALLA '+n+'\n'+e.stack.split('\n').slice(0,9).join('\n'))}}}));
 console.log('Errores de consola: '+errors.length);[...new Set(errors)].forEach(e=>console.log('  '+e));await browser.close();server.close();process.exit(bad||errors.length?1:0)})();
