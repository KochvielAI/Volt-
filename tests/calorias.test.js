/* node --test tests/calorias.test.js · los valores esperados están calculados a mano */
const test=require('node:test'),eq=require('assert/strict').equal,C=require('../calorias.js');
const near=(a,b)=>eq(Math.abs(a-b)<1e-6,true,a+' ≠ '+b),HOY='2026-06-15';
const H={nac:'1996-01-10',sexo:'m',cm:180,act:'mod',obj:'baj'},M={nac:'2001-03-02',sexo:'f',cm:165,act:'lig',obj:'man'};

test('edad: antes, en y después del cumpleaños',()=>{eq(C.edad('2000-06-16',HOY),25);eq(C.edad('2000-06-15',HOY),26);eq(C.edad('2000-02-29','2018-02-28'),17);eq(C.edad('2000-02-29','2018-03-01'),18)});
test('Mifflin-St Jeor',()=>{
 near(C.mifflin({kg:80,cm:180,edad:30,sexo:'m'}),1780);      // 800 + 1125 − 150 + 5
 near(C.mifflin({kg:60,cm:165,edad:25,sexo:'f'}),1345.25)}); // 600 + 1031,25 − 125 − 161
test('Katch-McArdle, solo si hay % de grasa',()=>{
 near(C.masaMagra(80,20),64);near(C.katch({kg:80,grasa:20}),1752.4); // 370 + 21,6 × 64
 eq(C.basal({kg:80,cm:180,edad:30,sexo:'m',grasa:20}).formula,'katch');eq(C.basal({kg:80,cm:180,edad:30,sexo:'m',grasa:''}).formula,'mifflin')});
test('gasto total: los cinco factores',()=>{for(const [n,x] of [['sed',1200],['lig',1375],['mod',1550],['alt',1725],['muy',1900]])near(C.gastoTotal(1000,n),x)});
test('porcentaje por objetivo: defecto y límites',()=>{eq(C.porcentaje('baj'),-15);eq(C.porcentaje('baj',-40),-20);eq(C.porcentaje('baj',-2),-10);eq(C.porcentaje('man',9),0);eq(C.porcentaje('gan',''),8);eq(C.porcentaje('gan',30),10);eq(C.porcentaje('rec'),-5)});
test('caso completo: hombre, bajar grasa',()=>{const r=C.calcular(H,80,HOY); // 1780 × 1,55 = 2759; −15 % = 2345,15
 near(r.gasto,2759);eq(r.kcal,2345);eq(r.conPiso,false);eq(r.p,144);eq(r.f,64);eq(r.c,298)}); // (2345 − 576 − 576) / 4 = 298,25
test('caso completo: mujer, mantener',()=>{const r=C.calcular(M,60,HOY); // 1345,25 × 1,375 = 1849,72
 eq(r.kcal,1850);eq(r.p,96);eq(r.f,48);eq(r.c,259)}); // (1850 − 384 − 432) / 4 = 258,5
test('ganar músculo y recomposición',()=>{eq(C.calcular({...H,obj:'gan'},80,HOY).kcal,2980);eq(C.calcular({...H,obj:'gan'},80,HOY).p,128);eq(C.calcular({...H,obj:'rec'},80,HOY).kcal,2621);eq(C.calcular({...H,obj:'rec'},80,HOY).p,144)}); // 2979,72 · 2621,05
test('piso: el basal',()=>{const r=C.calcular({...H,act:'sed',pct:-20},80,HOY);eq(r.pedida,1709);eq(r.kcal,1780);eq(r.conPiso,true)}); // 2136 × 0,8 = 1708,8
test('piso: 1.200 mujeres y 1.500 hombres',()=>{
 let r=C.calcular({nac:'1981-01-01',sexo:'f',cm:150,act:'sed',obj:'baj'},50,HOY);near(r.basal,1051.5);eq(r.pedida,1073);eq(r.kcal,1200);eq(r.conPiso,true);
 r=C.calcular({nac:'1966-01-01',sexo:'m',cm:160,act:'sed',obj:'baj'},50,HOY);near(r.basal,1205);eq(r.pedida,1229);eq(r.kcal,1500)});
test('los ajustes aceptados se suman, pero no perforan el piso',()=>{eq(C.calcular({...H,extra:-150},80,HOY).kcal,2195);eq(C.calcular({...H,extra:-900},80,HOY).kcal,1780)});
test('nunca bajo el piso, en todo el rango',()=>{for(const sexo of ['m','f'])for(const obj of ['baj','man','gan','rec'])for(const act in C.FACTOR)for(let kg=35;kg<=250;kg+=15)for(let cm=130;cm<=220;cm+=15)for(const a of ['2008-01-01','1980-01-01','1940-01-01'])for(const grasa of ['',10,50]){
 const r=C.calcular({nac:a,sexo,obj,act,cm,grasa,pct:-20,extra:-300},kg,HOY);eq(r.kcal>=r.basal&&r.kcal>=C.MINIMO[sexo],true);eq(r.c>=0&&r.gg>=.6-1e-9&&r.gp>=1.6-1e-9,true);if(!r.excede)eq(Math.abs(4*r.p+9*r.f+4*r.c-r.kcal)<=9,true,JSON.stringify(r))}});
test('sin espacio para carbohidratos: baja grasa y después proteína',()=>{let r=C.macros({kg:150,kcal:2100,obj:'baj'});eq(r.recorte,true);near(r.gp,1.8);near(r.gg,1020/1350);eq(r.c<=1,true);
 r=C.macros({kg:150,kcal:1800,obj:'baj'});near(r.gg,.6);near(r.gp,1.65);eq(C.macros({kg:150,kcal:1500,obj:'baj'}).excede,true)});
test('menor de 18: sin calorías; el día que cumple 18, sí',()=>{const r=C.calcular({...H,nac:'2008-06-16'},80,HOY);eq(r.menor,true);eq(r.edad,17);eq('kcal' in r,false);eq(C.calcular({...H,nac:'2008-06-15'},80,HOY).kcal>0,true)});
test('datos incompletos o imposibles',()=>{for(const p of [null,{},{...H,sexo:''},{...H,cm:18},{...H,act:'x'},{...H,grasa:90}])eq(C.calcular(p,80,HOY).falta,true);eq(C.calcular(H,0,HOY).falta,true);eq(C.calcular(H,undefined,HOY).falta,true)});
