const fs=require('fs');const h=fs.readFileSync(__dirname+"/index.html",'utf8');
const code=h.split('/*CALC*/')[1].split('/*ENDCALC*/')[0];
eval(code+';global.F={cuotaFrancesa,amortizacion,indexado,alquilarOComprar,gastosCompra,capacidad,rentabilidad}');
const {cuotaFrancesa:c,amortizacion:a,indexado:x,alquilarOComprar:r,gastosCompra:g,capacidad:cap,rentabilidad:ren}=F;let ok=0,bad=0;
const t=(n,got,exp,tol=0.01)=>{const p=Math.abs(got-exp)<=tol;p?ok++:bad++;console.log((p?'OK ':'FALLA ')+n+': '+got.toFixed(4)+' (esperado '+exp+')');};
t('100k 5% 20a',c(100000,5,240),659.96,0.005);
t('200k 3% 30a',c(200000,3,360),843.21,0.005);
t('tasa 0',c(120000,0,240),500);
t('800/mes 30a 3% -> ~190k (Fotocasa)',800/c(1,3,360),189750,300);
t('800/mes 30a 4% -> ~168k (Fotocasa)',800/c(1,4,360),167568,500);
const A=a(100000,5,240);
t('suma capital = prestamo',A.filas.reduce((s,f)=>s+f.capital,0),100000,1e-6);
t('saldo final 0',A.filas.at(-1).saldo,0,1e-6);
t('total pagado = cuota*n',A.totalPagado,659.9557*240,0.05);
t('interes mes1',A.filas[0].interes,416.6667,0.001);
const X=x(100000,5,240,0,1);
t('indexado inflacion 0 = frances',X.cuota,659.96,0.005);
const X2=x(100000,4.5,240,12,1);
t('indexado: cuota mes 13 = cuota1*1.12',X2.filas[12].cuota/X2.filas[0].cuota,1.12,1e-9);
t('indexado: cuota en unidades',X2.cuotaUnidades,c(100000,4.5,240),1e-9);
const X3=x(100000,4.5,240,0,1000);t('unidades = P/valor',X3.unidades,100,1e-9);
// alquilar o comprar: todo en cero -> comprador tiene la casa sin deuda tras pagar, inquilino 0 extra
let R=r({precio:100000,alquiler:0,entradaPct:100,gastosCompraPct:0,tasa:0,plazo:10,subaAlquiler:0,subaVivienda:0,gastosPropPct:0,rendimiento:0,anios:5});
t('compra contado sin costos: neto comprar',R.netoComprar,100000);t('neto alquilar',R.netoAlquilar,100000);
R=r({precio:100000,alquiler:500,entradaPct:0,gastosCompraPct:0,tasa:0,plazo:10,subaAlquiler:0,subaVivienda:0,gastosPropPct:0,rendimiento:0,anios:10});
t('tasa0, 10a: neto comprar = casa',R.netoComprar,100000+ (0));
t('inquilino invierte (833.33-500)*120',R.netoAlquilar,(100000/120-500)*120,0.01);
R=r({precio:150000,alquiler:650,entradaPct:20,gastosCompraPct:7,tasa:5,plazo:25,subaAlquiler:3,subaVivienda:3,gastosPropPct:1.5,rendimiento:4,anios:10});
const R0=r({precio:150000,alquiler:650,entradaPct:20,gastosCompraPct:7,tasa:5,plazo:25,subaAlquiler:3,subaVivienda:0,gastosPropPct:1.5,rendimiento:0,anios:10});
t('rend 0: lo invertido = diferencia de pagos',R0.invA-R0.invC,R0.pagadoComprar-R0.pagadoAlquilar,1e-6);
let okc=0,badc=0;
// gastos de compra
let G=g({precio:100000,entradaPct:20,impuestosPct:2,escribanoPct:3.5,comisionPct:3,otrosPct:0,impPrestamoPct:0});
t('gastos: total 8,5% de 100k',G.total,8500);t('gastos: ahorro = entrada + gastos',G.ahorroNecesario,28500);t('gastos: prestamo',G.prestamo,80000);t('gastos: % del precio',G.pctTotal,8.5,1e-9);
G=g({precio:100000,entradaPct:20,impuestosPct:0,escribanoPct:1,comisionPct:0,otrosPct:0,impPrestamoPct:0.8});
t('gastos: impuesto sobre prestamo (0,8% de 80k)',G.impPrestamo,640);t('gastos: total con imp. prestamo',G.total,1640);
G=g({precio:0,entradaPct:20,impuestosPct:5,escribanoPct:0,comisionPct:0,otrosPct:0,impPrestamoPct:0});t('gastos: precio 0 sin NaN',G.pctTotal,0);
// capacidad
let C=cap({ingreso:2000,deudas:0,esfuerzoPct:30,tasa:3,plazo:30,financiaPct:80,gastosPct:10});
t('capacidad: 30% de 2000 = 600 (Onda Vasca)',C.cuotaMax,600);
t('capacidad: cuota del prestamo = cuota max',c(C.prestamo,3,360),600,1e-6);
t('capacidad: prestamo = 80% del precio',C.prestamo/C.precio,0.8,1e-12);
t('capacidad: ahorro = entrada + 10% gastos',C.ahorro,C.precio*0.2+C.precio*0.1,1e-6);
t('capacidad: 35% de 3000 = 1050 (Consumer)',cap({ingreso:3000,deudas:0,esfuerzoPct:35,tasa:3,plazo:30,financiaPct:80,gastosPct:0}).cuotaMax,1050);
t('capacidad: deudas restan',cap({ingreso:2000,deudas:100,esfuerzoPct:30,tasa:3,plazo:30,financiaPct:80,gastosPct:0}).cuotaMax,500);
t('capacidad: deudas mayores -> 0',cap({ingreso:2000,deudas:900,esfuerzoPct:30,tasa:3,plazo:30,financiaPct:80,gastosPct:0}).prestamo,0);
t('capacidad: tasa 0 -> cuota x meses',cap({ingreso:1000,deudas:0,esfuerzoPct:50,tasa:0,plazo:10,financiaPct:100,gastosPct:0}).prestamo,60000);
// rentabilidad
let Y=ren({precio:100000,gastosCompraPct:0,alquilerMensual:500,ocupacionPct:100,comisionPct:0,gastosAnuales:0});
t('rentab: bruta 6%',Y.rentBruta,6,1e-9);t('rentab: neta 6%',Y.rentNeta,6,1e-9);t('rentab: anios 16,67',Y.anios,100000/6000,1e-9);
Y=ren({precio:100000,gastosCompraPct:10,alquilerMensual:500,ocupacionPct:100,comisionPct:10,gastosAnuales:1000});
t('rentab: neto anual 6000-600-1000',Y.neto,4400);t('rentab: neta sobre 110k = 4%',Y.rentNeta,4,1e-9);
Y=ren({precio:100000,gastosCompraPct:0,alquilerMensual:50*365/12,ocupacionPct:50,comisionPct:0,gastosAnuales:0});
t('rentab: por noches 50 x 182,5 noches',Y.bruto,50*365*0.5,1e-6);
Y=ren({precio:100000,gastosCompraPct:0,alquilerMensual:100,ocupacionPct:100,comisionPct:0,gastosAnuales:5000});
t('rentab: neto negativo -> nunca recupera',isFinite(Y.anios)?1:0,0);
// chat de Timo
const chat=h.split('/*CHAT*/')[1].split('/*ENDCHAT*/')[0];
eval(chat+';global.T={TIMO_QA,responder,normalizar}');
const ids=new Set(T.TIMO_QA.map(e=>e.id));
t('chat: al menos 60 entradas',T.TIMO_QA.length>=60?1:0,1);
t('chat: ids unicos',ids.size,T.TIMO_QA.length);
const anclas=new Set([...h.matchAll(/id="([^"]+)"/g)].map(m=>m[1]));
const rotos=T.TIMO_QA.flatMap(e=>(e.l||[]).filter(l=>l[1].startsWith('#')&&!anclas.has(l[1].slice(1))).map(l=>e.id+'->'+l[1]));
if(rotos.length)console.log('Links rotos:',rotos.join(', '));
t('chat: todos los links internos existen',rotos.length,0);
t('chat: sin emojis',/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(JSON.stringify(T.TIMO_QA))?1:0,0);
const casos=[["¿Qué es una hipoteca?","hipoteca"],["cuanto cuesta escriturar en Uruguay","gastos-uy"],["Gastos de compra en Uruguay","gastos-uy"],["gastos de compra","gastos"],
 ["que es la UVA","uva"],["QUÉ ES LA UVA??","uva"],["que es la ui","ui"],["¿Qué piden para alquilar en España?","alq-es"],["requisitos para arrendar en colombia","alq-co"],
 ["me piden deposito en bogota","alq-co"],["Cuánto me pueden prestar?","capacidad"],["cuanto me prestan con mi sueldo","capacidad"],["Rentabilidad de un Airbnb","airbnb"],
 ["cuanto rinde comprar para alquilar","rentabilidad"],["¿Conviene alquilar o comprar?","alquilar-comprar"],["Checklist para visitar","visita"],["euribor","euribor"],
 ["hipotecario","hipoteca"],["ipoteca","hipoteca"],["cuanto cobra el escribano","escribano"],["gastos de escrituracion en mexico","gastos-mx"],["timbres chile","gastos-cl"],
 ["fideicomiso en pozo","fideicomiso"],["hola","hola"],["glosario","glosario"],["que es el sistema frances","frances"],["como contacto a timo","contacto"],
 ["alquilar en argentina","alq-ar"],["seguro de caucion","garantia"],["tasa fija o variable","fija-variable"]];
for(const [q,id] of casos){const e=T.responder(q);const ok=e&&e.id===id;ok?okc++:badc++;console.log((ok?'OK ':'FALLA ')+'chat "'+q+'" -> '+(e?e.id:'null')+(ok?'':' (esperado '+id+')'));}
for(const q of ["asdfgh qwerty","","¿?"]){const e=T.responder(q);const ok=!e;ok?okc++:badc++;console.log((ok?'OK ':'FALLA ')+'chat sin respuesta "'+q+'" -> '+(e?e.id:'null'));}
ok+=okc;bad+=badc;

console.log('caso por defecto',JSON.stringify(R,(k,v)=>typeof v==='number'?Math.round(v):v));
console.log(ok+' OK, '+bad+' FALLAS');
