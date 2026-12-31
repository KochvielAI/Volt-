/* Registro, perfil y metas calculadas, en Chrome a 375×760. Desde la raíz:
     npm i --no-save --no-package-lock playwright-core
     node tests/perfil.test.js */
const {chromium}=require('playwright-core'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert');
const ROOT=path.join(__dirname,'..'),MIME={'.html':'text/html','.js':'text/javascript','.json':'application/json','.webp':'image/webp','.png':'image/png','.webmanifest':'application/manifest+json'};
const server=http.createServer((q,r)=>{if(q.url.startsWith('/api/config'))return r.writeHead(200,{'content-type':'application/json'}).end('{}');/* sin nube: modo local */
 const f=path.join(ROOT,decodeURIComponent(new URL(q.url,'http://x').pathname).replace(/\/$/,'/index.html'));
 if(!f.startsWith(ROOT))return r.writeHead(403).end();
 fs.readFile(f,(e,b)=>e?r.writeHead(404).end():r.writeHead(200,{'content-type':MIME[path.extname(f)]||'application/octet-stream'}).end(b))});
const errors=[];
async function open(browser){const c=await browser.newContext({viewport:{width:375,height:760},locale:'es-CL'}),p=await c.newPage();p.setDefaultTimeout(6000);
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});p.on('pageerror',e=>errors.push('pageerror: '+e.message));
 await p.goto(`http://localhost:${server.address().port}/`);await p.waitForSelector('nav button');
 p.tap=s=>p.locator(s).first().click();p.tab=k=>p.tap(`nav [data-k="${k}"]`);p.view=()=>p.locator('#layer').innerText();p.goals=()=>p.evaluate(()=>goals());
 p.nac=e=>p.evaluate(e=>{const d=new Date();return ymd(new Date(d.getFullYear()-e,d.getMonth(),d.getDate()-1,12))},e);
 p.go=async a=>{await p.tap('[data-a="onbnext"]');for(const x of a){assert(await p.evaluate(()=>document.querySelector('#layer').scrollWidth<=375),'sin desborde horizontal');
   if(x===null)await p.tap('[data-a="onbskip"]');else if(x[0]==='=')await p.tap(`[data-a="onbpick"][data-v="${x.slice(1)}"]`);else{await p.locator('#layer [data-in="pf"]').fill(x);await p.tap('[data-a="onbnext"]')}}};
 p.seed=(o={},kg=80)=>p.evaluate(([o,kg])=>{stack=[];const d=new Date();put('perfil',{nac:(d.getFullYear()-30)+'-01-01',sexo:'m',cm:180,grasa:'',act:'mod',obj:'baj',pct:'',extra:0,...o});put('w_'+hoy(),{d:hoy(),kg});render()},[o,kg]);
 return p}
const REST=['=3','=baj','=int','=gim','Hombro derecho <b>','=omn',null,'Hígado','=nor'];
const tests={
 async 'registro completo → aceptar metas → quedan guardadas'(p){
  await p.getByText('Bienvenido a VOLT').waitFor();await p.go([await p.nac(30),'=m']);
  await p.locator('[data-in="pf"]').fill('18');await p.tap('[data-a="onbnext"]');await p.getByText('entre 120 y 230').waitFor();
  await p.locator('[data-in="pf"]').fill('180');await p.tap('[data-a="onbnext"]');await p.locator('[data-in="pf"]').fill('80,0');await p.tap('[data-a="onbnext"]');await p.tap('[data-a="onbskip"]');
  await p.tap('[data-a="onbprev"]');await p.tap('[data-a="onbskip"]');await p.tap('[data-v="mod"]');for(const x of REST){if(x===null)await p.tap('[data-a="onbskip"]');else if(x[0]==='=')await p.tap(`[data-a="onbpick"][data-v="${x.slice(1)}"]`);else{await p.locator('[data-in="pf"]').fill(x);await p.tap('[data-a="onbnext"]')}}
  const t=await p.view();for(const x of ['10 × 80 kg + 6,25 × 180 cm − 5 × 30 años + 5 = 1.780','1.780 × 1,55','2.759 × 0,85 = 2.345,15','Mifflin MD et al., 1990, Am J Clin Nutr','error de ±10 %. Se ajusta sola con tu peso real.','uente por verificar'])assert(t.includes(x),x+'\n'+t);
  assert.equal((await p.goals()).k,0,'nada se aplica antes de aceptar');await p.tap('[data-a="calcacc"]');assert.deepEqual(await p.goals(),{k:2345,p:144,f:64,c:298});
  await p.waitForTimeout(100);await p.reload();await p.waitForSelector('nav button');assert.equal(await p.evaluate(()=>stack.length),0);await p.tab('food');assert.match(await p.locator('#view').innerText(),/de 2\.345 kcal/);
  assert.equal(await p.evaluate(()=>wList()[0].kg),80);assert.equal(await p.evaluate(()=>recalc()),null)},

 async 'rechazar no insiste; editar el perfil propone de nuevo; Katch-McArdle con % de grasa'(p){
  await p.seed();await p.tab('prog');await p.tap('[data-a="calcrej"]');assert.equal((await p.goals()).k,0);assert.equal(await p.evaluate(()=>recalc()),null);
  await p.tab('cfg');await p.tap('[data-a="pfedit"]');await p.locator('[data-k="grasa"]').fill('20');await p.locator('[data-k="les"]').fill('<img src=x onerror=alert(1)>');for(const [k,v] of [['dias','3'],['exp','int'],['equipo','gim'],['dieta','omn'],['pres','nor']])await p.locator(`select[data-k="${k}"]`).selectOption(v);
  await p.locator('select[data-k="pct"]').selectOption('-20');await p.tap('[data-a="pfsave"]');const t=await p.view();assert(t.includes('370 + 21,6 × 64 = 1.752,4')&&t.includes('−20 %')&&t.includes('Katch y McArdle; año y edición: fuente por verificar'),t);
  assert.equal((await p.goals()).k,0);await p.tap('[data-a="calcacc"]');assert.equal((await p.goals()).k,2173);await p.tap('[data-a="pfedit"]');assert.equal(await p.locator('[data-k="les"]').inputValue(),'<img src=x onerror=alert(1)>')},

 async 'menor de 18: aviso, sin cálculo ni sugerencias; metas a mano sí'(p){
  await p.tap('[data-a="onbnext"]');await p.locator('[data-in="pf"]').fill(await p.nac(16));await p.tap('[data-a="onbnext"]');await p.getByText('VOLT no calcula calorías para menores').waitFor();await p.tap('[data-a="onbnext"]');
  const L=[];for(const x of ['=m','170','60','=mod','=3','=pri','=gim',null,'=omn',null,null,'=nor']){L.push(await p.locator('#layer h1').innerText());if(x===null)await p.tap('[data-a="onbskip"]');else if(x[0]==='=')await p.tap(`[data-v="${x.slice(1)}"]`);else{await p.locator('[data-in="pf"]').fill(x);await p.tap('[data-a="onbnext"]')}}
  assert(!L.some(x=>/Objetivo|grasa/.test(x)));assert.equal(await p.evaluate(()=>stack.length),0);assert.equal((await p.goals()).k,0);assert.equal(await p.evaluate(()=>recalc()),null);
  await p.evaluate(()=>{const wk=monday(hoy());for(let i=1;i<28;i++){const d=addDays(wk,-i);put('w_'+d,{d,kg:60})}put('set',{...settings(),gk:2200})});assert.equal(await p.evaluate(()=>suggest().type),undefined);
  await p.tab('cfg');assert((await p.locator('#view').innerText()).includes('menores de 18'));assert.equal(await p.locator('[data-a="pfcalc"]').count(),0);assert.equal((await p.goals()).k,2200)},

 async 'peso: propone con más de 2 kg, no antes, y conserva ajustes aceptados'(p){
  await p.seed();await p.evaluate(()=>{A.pfcalc();A.calcacc()});const set=(a,b)=>p.evaluate(([a,b])=>{put('w_'+hoy(),{d:hoy(),kg:a});put('w_'+addDays(hoy(),-1),{d:addDays(hoy(),-1),kg:b});render();return recalc()?.why||null},[a,b]);
  assert.equal(await set(78,78),null,'2 kg justos no');assert.match(await set(77.5,77.5),/cambió de 80 a 77,5 kg/);assert.equal((await p.goals()).k,2345);
  await p.evaluate(()=>{put('perfil',{...perfil(),extra:-150});render()});await p.tab('prog');await p.tap('#view [data-a="pfcalc"]');assert((await p.view()).includes('Ajustes semanales que aceptaste'));await p.tap('[data-a="calcacc"]');
  assert.equal((await p.goals()).k,2162)},// (1755 × 1,55 × 0,85) − 150 = 2162,2

 async 'revisión semanal: −150 kcal al aceptar, y nunca bajo el piso'(p){
  await p.seed();await p.evaluate(()=>{A.pfcalc();A.calcacc();for(const [k] of [...rec])if(k.startsWith('w_'))del(k);const wk=monday(hoy());for(let i=1;i<=21;i++){const d=addDays(wk,-i);put('w_'+d,{d,kg:80})}put('adj',{});render()});
  await p.tab('prog');await p.getByText('Llevas 2 semanas sin bajar').waitFor();assert.equal((await p.goals()).k,2345);await p.tap('[data-a="sgacc"]');assert.equal((await p.goals()).k,2195);assert.equal((await p.goals()).c,260);assert.equal(await p.evaluate(()=>perfil().extra),-150);assert.equal(await p.evaluate(()=>recalc()),null);
  const at=k=>p.evaluate(k=>{put('set',{...settings(),gk:k});put('adj',{});const s=suggest();return s.k1||s.info},k);assert.equal(await at(1850),1780);assert.match(await at(1780),/mínimo seguro/);
  assert.match(await p.evaluate(()=>{const q={...perfil(),obj:'gan'};put('perfil',{...q,calc:{sig:pfSig(q),kg:80}});put('set',{...settings(),gk:2800});return suggest().info}),/no es bajar/)},

 async 'piso con aviso, app con datos previos y respaldo'(p){
  await p.tap('[data-a="onbx"]');await p.reload();await p.waitForSelector('nav button');assert.equal(await p.evaluate(()=>stack.length),0,'«Ahora no» se recuerda');
  await p.seed({sexo:'f',cm:150,act:'sed'},50);await p.evaluate(()=>A.pfcalc());assert.match(await p.view(),/Tu objetivo pedía [\d.]+ kcal, menos que tu mínimo seguro/);assert.match(await p.view(),/1\.200\s*kcal/);assert(await p.evaluate(()=>document.querySelector('#layer').scrollWidth<=375));
  const imp=async r=>{await p.evaluate(r=>{stack=[];render();return importFile(new File([JSON.stringify({app:'volt',version:1,records:r})],'a.json'))},r);await p.tap('#dlg .pri')};
  const R=await p.evaluate(()=>[...rec].filter(([,r])=>!r.d).map(([k,r])=>[k,r.v]));await imp([['w_2025-01-01',{d:'2025-01-01',kg:70}]]);assert.equal(await p.evaluate(()=>perfil()),undefined);await imp(R);assert.equal(await p.evaluate(()=>perfil().sexo),'f');
  await p.evaluate(()=>{del('perfil');localStorage.removeItem('volt_onb')});await p.waitForTimeout(100);await p.reload();await p.waitForSelector('nav button');assert.equal(await p.evaluate(()=>stack.length),0,'con datos no interrumpe');await p.getByText('Completa tu perfil').waitFor()}
};
(async()=>{await new Promise(r=>server.listen(0,r));const b=await chromium.launch({channel:'chrome'});let bad=0;
 await Promise.all(Object.entries(tests).map(async([n,f])=>{try{const p=await open(b);await f(p);console.log('OK    '+n)}catch(e){bad++;console.log('FALLA '+n+'\n'+e.stack.split('\n').slice(0,8).join('\n'))}}));
 console.log('Errores de consola: '+errors.length);errors.forEach(e=>console.log('  '+e));
 await b.close();server.close();process.exit(bad||errors.length?1:0)})();
