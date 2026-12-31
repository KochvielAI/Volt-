/* Cálculo de calorías y macros: funciones puras, sin pantalla ni datos guardados.
   Se prueba con: node --test tests/calorias.test.js */
const CAL=(()=>{
const FACTOR={sed:1.2,lig:1.375,mod:1.55,alt:1.725,muy:1.9};
/* % sobre el gasto total. rec: opción simple, −5 % todos los días */
const AJUSTE={baj:{def:-15,min:-20,max:-10},man:{def:0,min:0,max:0},gan:{def:8,min:5,max:10},rec:{def:-5,min:-5,max:-5}};
const MINIMO={m:1500,f:1200};
const PROT={baj:1.8,rec:1.8,man:1.6,gan:1.6},PROT_MIN=1.6,GRASA=.8,GRASA_MIN=.6;
const RANGO={cm:[120,230],kg:[30,300],grasa:[3,65],edad:[10,100]};

/* fechas 'AAAA-MM-DD' */
function edad(nac,hoy){const [a,m,d]=nac.split('-').map(Number),[A,M,D]=hoy.split('-').map(Number);return A-a-(M<m||(M===m&&D<d)?1:0)}
/* Mifflin et al., 1990 */
const mifflin=({kg,cm,edad,sexo})=>10*kg+6.25*cm-5*edad+(sexo==='m'?5:-161);
const masaMagra=(kg,grasa)=>kg*(1-grasa/100);
/* Katch-McArdle */
const katch=({kg,grasa})=>370+21.6*masaMagra(kg,grasa);
const basal=p=>p.grasa?{kcal:katch(p),formula:'katch'}:{kcal:mifflin(p),formula:'mifflin'};
const gastoTotal=(basalKcal,nivel)=>basalKcal*FACTOR[nivel];
/* respeta el rango del objetivo; sin porcentaje elegido usa el valor por defecto */
function porcentaje(obj,pct){const a=AJUSTE[obj];return pct===''||pct==null||!isFinite(pct)?a.def:Math.min(a.max,Math.max(a.min,+pct))}
/* nunca menos que el basal ni que el mínimo por sexo */
const piso=(basalKcal,sexo)=>Math.ceil(Math.max(basalKcal,MINIMO[sexo]));
/* extra: ajustes semanales que la persona ya aceptó */
function metaKcal({gasto,pct,extra=0,minimo}){const pedida=Math.round(gasto*(1+pct/100)+extra);return {pedida,kcal:Math.max(pedida,minimo),conPiso:pedida<minimo}}
/* si no alcanzan las calorías: baja la grasa a 0,6 g/kg y después la proteína a 1,6 g/kg */
function macros({kg,kcal,obj}){let gp=PROT[obj],gg=GRASA;const resto=()=>kcal-4*gp*kg-9*gg*kg;let recorte=false;
 if(resto()<0){recorte=true;gg=Math.max(GRASA_MIN,(kcal-4*gp*kg)/(9*kg));if(resto()<0)gp=Math.max(PROT_MIN,(kcal-9*gg*kg)/(4*kg))}
 const p=Math.round(gp*kg),f=Math.round(gg*kg);return {p,f,c:Math.max(0,Math.round((kcal-4*p-9*f)/4)),gp,gg,recorte,excede:resto()<-1}}
const enRango=(k,v)=>isFinite(v)&&+v>=RANGO[k][0]&&+v<=RANGO[k][1];

/* todo junto. p: {nac,sexo,cm,grasa,act,obj,pct,extra}; devuelve {falta}, {menor} o el cálculo completo */
function calcular(p,kg,hoy){
 if(!p||!/^\d{4}-\d\d-\d\d$/.test(p.nac||''))return {falta:true};
 const e=edad(p.nac,hoy);if(e<18)return {menor:true,edad:e};
 if(!MINIMO[p.sexo]||!FACTOR[p.act]||!AJUSTE[p.obj]||!enRango('cm',p.cm)||!enRango('kg',kg)||!enRango('edad',e)||(p.grasa&&!enRango('grasa',p.grasa)))return {falta:true};
 const b=basal({kg,cm:p.cm,edad:e,sexo:p.sexo,grasa:p.grasa}),gasto=gastoTotal(b.kcal,p.act),pct=porcentaje(p.obj,p.pct),minimo=piso(b.kcal,p.sexo),m=metaKcal({gasto,pct,extra:p.extra||0,minimo});
 return {edad:e,kg,basal:b.kcal,formula:b.formula,magra:p.grasa?masaMagra(kg,p.grasa):null,factor:FACTOR[p.act],gasto,pct,extra:p.extra||0,minimo,...m,...macros({kg,kcal:m.kcal,obj:p.obj})}}
return {FACTOR,AJUSTE,MINIMO,RANGO,edad,mifflin,masaMagra,katch,basal,gastoTotal,porcentaje,piso,metaKcal,macros,enRango,calcular}})();
if(typeof module!=='undefined')module.exports=CAL;
