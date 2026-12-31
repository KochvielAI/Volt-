/* La política, la CSP de vercel.json y el código deben nombrar los mismos servicios externos. node --test tests/legal.test.js */
const test=require('node:test'),assert=require('assert'),fs=require('fs'),path=require('path'),ROOT=path.join(__dirname,'..'),L=require('../legal.js'),read=f=>fs.readFileSync(path.join(ROOT,f),'utf8');
const csp=Object.fromEntries(require('../vercel.json').headers.find(h=>h.source==='/(.*)').headers.find(h=>h.key==='Content-Security-Policy').value.split(';').map(x=>{const [k,...v]=x.trim().split(' ');return [k,v]}));
const hosts=[...new Set(L.SERVICIOS.flatMap(s=>s.hosts))].sort(),externos=[...new Set(Object.values(csp).flat().filter(x=>/^(https?|wss?):|\*/.test(x)).map(x=>x.replace('https://','')))].sort();
test('la CSP permite solo lo que declara la política',()=>{assert.deepEqual(externos,hosts);assert.deepEqual(csp['default-src'],["'self'"]);assert(!Object.values(csp).flat().some(x=>x==='*'||x==='https:'||x==="'unsafe-eval'"))});
test('el código no nombra otros servicios',()=>{const ok=h=>hosts.some(x=>x.startsWith('*.')?h.endsWith(x.slice(1)):h===x);
 for(const f of ['index.html','sw.js','calorias.js','legal.js','api/plan.js','api/config.js','lib/plan.js'])for(const [,h] of read(f).matchAll(/(?:https?:)?\/\/([a-z0-9-]+(?:\.[a-z0-9-]+)+)/gi))assert(ok(h),f+': '+h);
 assert(!/google-analytics|gtag\(|googletagmanager|fbq\(|sendBeacon|mixpanel|posthog|sentry|hotjar|va\.vercel/i.test(read('index.html')+read('sw.js')))});
test('política y términos: aviso, contenido y pendientes a la vista',()=>{const p=JSON.stringify(L.POLITICA),t=JSON.stringify(L.TERMINOS);assert.equal(L.AVISO,'VOLT es información general y no reemplaza a un médico ni a un nutricionista.');assert(t.includes(L.AVISO));
 for(const s of L.SERVICIOS)assert(p.includes(s.n),s.n);for(const x of ['Responsable','Domicilio','acceso, rectificación, supresión, oposición','portabilidad','retirar tu permiso','Agencia de Protección','fuera de Chile','21.719','19.628'])assert(p.includes(x),x);
 if(Object.entries(L.RESPONSABLE).some(([k,v])=>!v&&k!=='representante'))assert(L.BORRADOR&&p.includes('[Pendiente'),'con datos vacíos sigue siendo borrador')});
