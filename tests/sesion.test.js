/* Sesión completa de punta a punta, en Chrome a 375×760.
   Correr desde la raíz:
     npm i --no-save --no-package-lock playwright-core
     node tests/sesion.test.js */
const {chromium}=require('playwright-core'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert');
const ROOT=path.join(__dirname,'..'),MIME={'.html':'text/html','.js':'text/javascript','.json':'application/json','.webp':'image/webp','.png':'image/png','.webmanifest':'application/manifest+json'};
const server=http.createServer((q,r)=>{if(q.url.startsWith('/api/config'))return r.writeHead(200,{'content-type':'application/json'}).end('{}');/* sin nube: modo local */
 const f=path.join(ROOT,decodeURIComponent(new URL(q.url,'http://x').pathname).replace(/\/$/,'/index.html'));
 if(!f.startsWith(ROOT))return r.writeHead(403).end();
 fs.readFile(f,(e,b)=>e?r.writeHead(404).end():r.writeHead(200,{'content-type':MIME[path.extname(f)]||'application/octet-stream'}).end(b))});
const errors=[];

async function open(browser){
 const c=await browser.newContext({viewport:{width:375,height:760},locale:'es-CL',permissions:['notifications']});
 await c.addInitScript(()=>{localStorage.setItem('volt_onb','1');/* sin registro inicial. Wake Lock y sonido observables */
  window.__locks=[];window.__beeps=0;
  Object.defineProperty(navigator,'wakeLock',{value:{request:async()=>{const l={released:false,release:async()=>{l.released=true}};__locks.push(l);return l}}});
  const s=OscillatorNode.prototype.start;OscillatorNode.prototype.start=function(...a){__beeps++;return s.apply(this,a)}});
 const p=await c.newPage();p.setDefaultTimeout(6000);
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});p.on('pageerror',e=>errors.push('pageerror: '+e.message));
 await p.goto(`http://localhost:${server.address().port}/`);await p.waitForSelector('nav button');
 p.tap=s=>p.locator(s).first().click();p.choose=t=>p.locator('#dlg button',{hasText:t}).first().click();p.tab=k=>p.tap(`nav [data-k="${k}"]`);
 p.text=s=>p.locator(s).innerText();p.locks=()=>p.evaluate(()=>__locks.filter(l=>!l.released).length);
 p.set=async(i,j,k,r)=>{const at=`[data-i="${i}"][data-j="${j}"]`;await p.locator(`[data-in="k"]${at}`).fill(k);await p.locator(`[data-in="r"]${at}`).fill(r);await p.tap(`[data-a="check"]${at}`)};
 p.endRest=async()=>{while(await p.locator('#rest').isVisible())await p.locator('#rest [data-n="-15"]').click({timeout:800}).catch(()=>{})};
 return p}

const tests={
 async 'rutina → 3 series → descanso → terminar → historial → Progreso'(p){
  await p.tap('[data-a="startR"][data-id="d5"]');/* Pullups: 1 calentamiento + 3 series */
  assert.equal(await p.locks(),1,'pide Wake Lock');
  for(const [j,k,r] of [[1,'10','8'],[2,'12,5','7'],[3,'12,5','6']]){await p.set(0,j,k,r);assert(await p.locator('#rest').isVisible(),'parte el descanso');
   await p.evaluate(()=>{__beeps=0});await p.endRest();assert.equal(await p.evaluate(()=>__beeps),3,'suena al terminar')}
  await p.tap('[data-a="finish"]');await p.choose('Terminar igual');await p.getByText('¡Entrenamiento listo!').waitFor();
  assert.match(await p.text('#layer'),/242,5/);await p.tap('#layer [data-a="back"]');assert.equal(await p.locks(),0,'suelta Wake Lock');
  await p.tap('[data-a="seg"][data-k="his"]');assert.match(await p.text('[data-a="hist"]'),/Espalda \+ Hombros \+ Bíceps[\s\S]*3 series · 242,5 kg/);
  await p.tap('[data-a="hist"]');assert.match(await p.text('#layer'),/12,5 kg × 7|12\.5 kg × 7/);await p.tap('#layer [data-a="back"]');
  await p.tab('prog');const t=await p.text('#view');assert.match(t,/1\s*sesiones/);assert.match(t,/Espalda\s*3/);assert.match(t,/243\s*kg volumen/)},

 async 'cerrar la app a media sesión conserva series, cronómetro y descanso'(p){
  await p.tap('[data-a="startR"][data-id="d5"]');await p.set(0,1,'10','8');
  await p.evaluate(()=>{const a=act();a.start-=600000;saveAct()});await p.reload();await p.waitForSelector('#layer .set.done');
  assert.match(await p.text('#layer .clock'),/^10:/);assert(await p.locator('#rest').isVisible())},

 async 'superserie: descansa al completar la vuelta y se guarda en rutina e historial'(p){
  await p.tap('[data-a="rNew"]');await p.locator('[data-in="rname"]').fill('Con superserie');
  for(let n=0;n<3;n++){await p.tap('[data-a="itAdd"]');await p.locator('#layer [data-a="picked"]').nth(n).click()}
  await p.tap('[data-a="itMenu"][data-i="0"]');await p.choose('Superserie con el siguiente');assert.equal(await p.getByText('Superserie A').count(),2);
  await p.tap('[data-a="saveRout"]');await p.locator('.card',{hasText:'Con superserie'}).locator('[data-a="startR"]').click();
  assert.equal(await p.getByText('Superserie A').count(),2);
  const rest=()=>p.evaluate(()=>!!act().rest);
  await p.set(0,0,'50','10');assert.equal(await rest(),false,'sin descanso a media vuelta');assert.match(await p.text('#toast'),/sigue con/);
  await p.set(1,0,'30','10');assert.equal(await rest(),true,'descansa con la vuelta completa');
  await p.set(1,1,'30','10');assert.equal(await rest(),false,'también si parte por el segundo');await p.set(0,1,'50','10');assert.equal(await rest(),true);
  await p.set(2,0,'20','10');assert.equal(await rest(),true,'ejercicio suelto descansa siempre');
  /* unir los tres, y sacar el del medio deja todo suelto */
  await p.tap('[data-a="exMenu"][data-i="1"]');await p.choose('Superserie con el siguiente');assert.equal(await p.getByText('Superserie A').count(),3);
  await p.tap('[data-a="exMenu"][data-i="1"]');await p.choose('Sacar de la superserie');assert.equal(await p.getByText('Superserie A').count(),0);
  await p.tap('[data-a="exMenu"][data-i="0"]');await p.choose('Superserie con el siguiente');
  await p.tap('[data-a="finish"]');await p.choose('Terminar igual');await p.tap('#layer [data-a="back"]');await p.tap('[data-a="seg"][data-k="his"]');await p.tap('[data-a="hist"]');assert.equal(await p.getByText('Superserie A').count(),2)},

 async 'descartar suelta la pantalla, y RPE muestra su RIR'(p){
  await p.tap('[data-a="startR"][data-id="d5"]');assert.equal(await p.locks(),1);
  await p.tap('[data-a="rpe"]');await p.choose('RPE 8,5 · RIR 1,5');assert.equal(await p.evaluate(()=>act().exs[0].sets[0].e),'8.5','se guarda el RPE de siempre');
  await p.tap('[data-a="discard"]');await p.choose('Sí, descartar');assert.equal(await p.locks(),0)},

 async 'notificación de descanso: apagada por defecto y solo con la app oculta'(p){
  await p.evaluate(()=>navigator.serviceWorker.ready);
  await p.evaluate(()=>{window.__n=[];swReg.showNotification=async(t,o)=>{__n.push(t+' '+o.body)}});
  const rest=hidden=>p.evaluate(async h=>{Object.defineProperty(document,'hidden',{value:h,configurable:true});__n=[];const a=act();a.rest={end:Date.now()-10,total:60};saveAct();tick();return __n.length},hidden);
  await p.tap('[data-a="empty"]');assert.equal(await rest(true),0,'desactivada');
  await p.evaluate(()=>{Object.defineProperty(document,'hidden',{value:false,configurable:true})});await p.tap('#layer [data-a="back"]');await p.tab('cfg');
  await p.tap('[data-a="notif"]');await p.getByText('Notificación de descanso: activada').waitFor();
  assert.equal(await rest(false),0,'a la vista no molesta');assert.equal(await rest(true),1,'oculta avisa')}
};

(async()=>{await new Promise(r=>server.listen(0,r));const b=await chromium.launch({channel:'chrome'});let bad=0;
 await Promise.all(Object.entries(tests).map(async([n,f])=>{try{const p=await open(b);await f(p);console.log('OK    '+n)}catch(e){bad++;console.log('FALLA '+n+'\n'+e.stack.split('\n').slice(0,8).join('\n'))}}));
 console.log('Errores de consola: '+errors.length);errors.forEach(e=>console.log('  '+e));
 await b.close();server.close();process.exit(bad||errors.length?1:0)})();
