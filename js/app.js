/* Tablero PP Equidad de Género · Tenjo 2026 */
(function(){
'use strict';

/* ======================= DATOS ======================= */
const PAL={
  light:{verde:'#055B2A',verde2:'#0B7A3B',amarillo:'#E8BE07',azul:'#1F6FB2',morado:'#7A4FB5',teal:'#0E7C7B',tinta:'#15201A',gris:'#5B6670',claro:'#D5E2D9',axis:'#DDE5DF',grid:'#EEF2EF',track:'#EAF0EC',track2:'#F1F5F2',bd:'#FFFFFF',dim:'#D9E3DC',dim2:'#BFD0C4',bar:'#CFDDD3',amTxt:'#8F7200',sa:['#FAFCFB','#F2F7F4'],
    ej:[['#055B2A','#E3F0E7'],['#5E3A94','#EEE6F8'],['#8F7200','#FBF1C7'],['#17588F','#E1EDF8'],['#0B6563','#DDF2F1']]},
  dark:{verde:'#2E9E5B',verde2:'#3DB56F',amarillo:'#E8BE07',azul:'#4C95D6',morado:'#A784D9',teal:'#3FB8B5',tinta:'#E4EEE7',gris:'#A7B6AD',claro:'#2B4436',axis:'#2A3D32',grid:'#1F3027',track:'#1C2B23',track2:'#1C2B23',bd:'#121E17',dim:'#2B4436',dim2:'#3A5546',bar:'#34503F',amTxt:'#F2D35B',sa:['#121E17','#16251C'],
    ej:[['#7CD39B','#173A24'],['#C9B0F0','#2E2244'],['#F2D35B','#3A3210'],['#7DB6E8','#14304A'],['#7FD8D5','#103A39']]}};
let TEMA=document.documentElement.dataset.theme==='dark'?'dark':'light';
const C=Object.assign({},PAL[TEMA]);
const COLS=()=>[C.verde,C.morado,C.amarillo,C.azul,C.teal];
/* Pesos proporcionales al número de acciones de cada eje (la hoja de pesos de la matriz presenta errores) */
const EJES=[
  {id:1,nombre:'Salud con equidad',sub:'Derechos y deberes en salud',largo:'Garantía de derechos y cumplimiento de deberes en salud con equidad',icono:'fa-heart-pulse',lineas:11,acciones:13,peso:43.33},
  {id:2,nombre:'Autonomía y desarrollo',sub:'Educación, emprendimiento y empleo',largo:'Desarrollo intelectual y emocional pleno de las mujeres y su inclusión en espacios laborales',icono:'fa-briefcase',lineas:7,acciones:7,peso:23.33},
  {id:3,nombre:'Vida libre de violencias',sub:'Protección frente al maltrato',largo:'Protección de la mujer frente a todo tipo de maltrato y abuso en cualquier espacio social',icono:'fa-shield-heart',lineas:3,acciones:5,peso:16.67},
  {id:4,nombre:'Participación política',sub:'Espacios sociales y políticos',largo:'Plena participación de la mujer tenjana en los espacios sociales y políticos',icono:'fa-people-group',lineas:4,acciones:4,peso:13.33},
  {id:5,nombre:'Transformación cultural',sub:'Eliminación de estereotipos',largo:'Transformación cultural, eliminación de estereotipos y deconstrucción de sexismos',icono:'fa-scale-balanced',lineas:1,acciones:1,peso:3.33}
];
EJES.forEach((e,i)=>{e.c=COLS()[i];e.ct=C.ej[i][0];e.cbg=C.ej[i][1]});
const TOTAL_ACC=30;
const LN={
 '1.1':['Atención en salud de calidad','Garantizar la atención generalizada de calidad a la población y la cobertura municipal, reconociendo la diversidad y la diferencia, bajo esquemas de promoción, prevención y detección oportuna de enfermedades para una mejor calidad de vida de las mujeres.'],
 '1.2':['Enfermedades prevalentes de la mujer','Reducir los factores de riesgo de las enfermedades prevalentes de la población femenina según su ciclo vital y las principales causas de mortalidad (cáncer de seno, cáncer de cuello uterino, mortalidad materna).'],
 '1.3':['Salud de la mujer rural','Priorizar la promoción, prevención y atención oportuna de las mujeres de las zonas rurales para garantizar el acceso a los servicios de salud.'],
 '1.4':['Hábitos nutricionales','Promover hábitos nutricionales adecuados con enfoque diferencial según la etapa del ciclo vital y las condiciones de la mujer.'],
 '1.5':['Salud mental','Prevenir, diagnosticar y tratar oportunamente las enfermedades de tipo mental y promover la buena salud mental.'],
 '1.6':['Trastornos alimenticios','Prevenir, diagnosticar y tratar oportunamente desórdenes alimenticios como obesidad, anorexia y bulimia, en coordinación con las EPS y las autoridades competentes.'],
 '1.7':['Autocuidado y ciclo vital','Promocionar la salud, el autocuidado y los hábitos saludables en asuntos propios de la mujer como menstruación, embarazo, parto, posparto y menopausia.'],
 '1.8':['Derechos sexuales y reproductivos','Garantizar el ejercicio de los derechos sexuales y reproductivos con acceso a información oportuna, toma de decisiones responsables y construcción de proyectos de vida.'],
 '1.9':['Salud sexual de la población LGBTI','Garantizar el acceso a los servicios de salud sexual y reproductiva para la población LGBTI y la atención y prevención de infecciones de transmisión sexual.'],
 '1.10':['Seguimiento a población vulnerable','Garantizar el acceso a los servicios de salud sexual y reproductiva para la población LGBTI con seguimiento a la población vulnerable.'],
 '1.11':['Prevención del consumo de SPA','Prevenir el consumo de sustancias psicoactivas, reducir los riesgos y mitigar los daños asociados.'],
 '2.1':['Educación sin discriminación','Garantizar el acceso y la permanencia de la población femenina en la educación básica y media, fomentar su ingreso a la educación superior y combatir la discriminación en las instituciones educativas.'],
 '2.2':['Rol femenino y autoestima','Fomentar la importancia del rol femenino en la sociedad tenjana, la autoestima y la deconstrucción de estereotipos en el sistema educativo.'],
 '2.3':['Emprendimiento y tecnologías','Generar capacidades para el emprendimiento y el acceso a recursos para que las jóvenes y mujeres inicien proyectos productivos, y garantizar el acceso a las nuevas tecnologías.'],
 '2.4':['Inclusión laboral','Garantizar la inclusión de las mujeres en espacios laborales, en especial los tradicionalmente asignados a los hombres, con igualdad en la selección y sin desventaja salarial.'],
 '2.5':['Mujer rural','Promover la participación de la mujer rural en programas de formación, profesionalización, acceso a tierras y economía campesina.'],
 '2.6':['Recreación con equidad','Promover la participación con equidad de género en los programas de recreación y uso del tiempo libre.'],
 '2.7':['Espacios deportivos rurales','Fortalecer y adecuar los espacios de deporte, recreación y tiempo libre en las zonas rurales con enfoque diferencial y de equidad.'],
 '3.1':['Organizaciones y redes de mujeres','Empoderar las organizaciones de defensa de los derechos de la mujer y fomentar redes de mujeres capacitadas en derechos, liderazgo y control social.'],
 '3.2':['Prevención de violencias y acceso a la justicia','Prevenir todo tipo de violencia contra la mujer con ambientes sanos, resolución pacífica de conflictos y acceso a la justicia.'],
 '3.3':['Prevención articulada de violencias','Prevenir las violencias contra la mujer en coordinación con la Policía, la Comisaría de Familia, las instituciones educativas, la Personería, la Fiscalía y el ICBF.'],
 '4.1':['Participación ciudadana','Garantizar la participación efectiva y cualificada de la mujer en los espacios participativos, consultivos y decisorios del municipio.'],
 '4.2':['Liderazgo político','Fomentar el liderazgo político de la mujer, su autonomía y las organizaciones de mujeres para fortalecer la democracia.'],
 '4.3':['Cedulación y registro','Garantizar la cedulación y el registro de todas las mujeres del municipio, en especial en zonas de difícil acceso.'],
 '4.4':['Derechos políticos y voto','Fortalecer la autonomía del voto y el ejercicio de los derechos políticos de la mujer.'],
 '5.1':['Transformación de la cultura patriarcal','Transformar la cultura patriarcal en los hogares y las prácticas machistas, sexistas y generadoras de estereotipos en la sociedad tenjana.']
};
function aplicarPaleta(){Object.assign(C,PAL[TEMA]);EJES.forEach((e,i)=>{e.c=COLS()[i];e.ct=C.ej[i][0];e.cbg=C.ej[i][1]});
  if(typeof ESTADOS!=='undefined'){ESTADOS[0][1]=C.verde;ESTADOS[1][1]=C.amarillo}}
const VIS=a=>a.c>0;
const ACT=(window.ACTIVIDADES||[]).map((a,i)=>Object.assign({id:i,cod:a.a+'.'+a.n},a));

/* Agregados */
const ACC={};ACT.forEach(a=>{(ACC[a.a]=ACC[a.a]||{a:a.a,e:a.e,l:a.l,an:a.an,acts:[]}).acts.push(a)});
Object.values(ACC).forEach(x=>x.c=x.acts.reduce((s,a)=>s+a.c,0)/x.acts.length);
const LIN={};Object.values(ACC).forEach(x=>{(LIN[x.l]=LIN[x.l]||{l:x.l,e:x.e,acc:[]}).acc.push(x)});
Object.values(LIN).forEach(x=>{x.c=x.acc.reduce((s,a)=>s+a.c,0)/x.acc.length;x.nAct=x.acc.reduce((s,a)=>s+a.acts.filter(VIS).length,0);x.nom=LN[x.l][0];x.desc=LN[x.l][1]});
EJES.forEach(e=>{const ac=Object.values(ACC).filter(x=>x.e===e.id);e.gest=ac.length;e.cumpl=ac.length?ac.reduce((s,x)=>s+x.c,0)/ac.length:0;e.aporte=ac.reduce((s,x)=>s+x.c,0)/TOTAL_ACC;e.nAct=ACT.filter(a=>a.e===e.id).length});
const ALL_ACC=Object.values(ACC);
const G_CUMPL=ALL_ACC.reduce((s,x)=>s+x.c,0)/ALL_ACC.length;
const G_APORTE=ALL_ACC.reduce((s,x)=>s+x.c,0)/TOTAL_ACC;
const estado=c=>c>=100?'Cumplida':'En avance';
const ESTADOS=[['Cumplida',C.verde,'fa-circle-check'],['En avance',C.amarillo,'fa-circle-half-stroke']];

/* Participantes reportados en la matriz 2026: [programa, total, mujeres, hombres, LGBTIQA+, eje] */
const POB={hab:28000,mujPct:50,prog:[
 ['Campaña "Rompe el silencio, cambia la historia"',2272,1775,497,0,3],
 ['Estrategia "Desmontando etiquetas"',1230,713,517,0,2],
 ['Salud mental y bienestar emocional',1201,579,622,0,1],
 ['Prevención de SPA y violencias de género',820,420,400,0,1],
 ['Cuidado menstrual y educación sexual',672,499,173,0,1],
 ['Prevención del cáncer de seno',331,331,0,0,1],
 ['Atenciones psicológicas',128,113,15,0,1],
 ['Gastronomía y alimentación saludable',93,72,21,0,1],
 ['Conversatorio "Hablemos de Salud e Inclusión"',48,37,2,9,1],
 ['Consejo Consultivo de Mujeres',28,28,0,0,3],
 ['Escuela de Liderazgo (taller departamental)',19,19,0,0,3]]};
POB.tot=POB.prog.reduce((s,x)=>s+x[1],0);POB.muj=POB.prog.reduce((s,x)=>s+x[2],0);POB.hom=POB.prog.reduce((s,x)=>s+x[3],0);POB.lgbt=POB.prog.reduce((s,x)=>s+x[4],0);
POB.mujeres=Math.round(POB.hab*POB.mujPct/100);
const AT={per:POB.prog.map(x=>[x[0],x[1],x[5]])};
const CATS=[['Salud y bienestar','fa-heart-pulse'],['Prevención de violencias','fa-shield-heart'],['Autonomía económica','fa-briefcase'],['Liderazgo y participación','fa-people-group'],['Formación y cultura','fa-chalkboard-user'],['Diversidad e inclusión','fa-rainbow']];
/* [eje, línea, categoría, cifra, unidad, título, texto] */
const LOGROS=[
 [3,'3.3','Prevención de violencias','2.272','personas','Campaña "Rompe el silencio, cambia la historia"','Socialización de la oferta de servicios y de las rutas de prevención y atención de las violencias basadas en género, con 1.775 mujeres y 497 hombres.'],
 [2,'2.1','Formación y cultura','1.230','personas','Estrategia "Desmontando etiquetas, construyendo equidad"','40 talleres sobre equidad de género, liderazgo, redes de apoyo y prevención de violencias, con 713 mujeres y 517 hombres.'],
 [1,'1.5','Salud y bienestar','1.201','personas','Salud mental y bienestar emocional','44 talleres y acciones en salud mental, convivencia, sentido de vida y seguridad vial, con 579 mujeres y 622 hombres.'],
 [1,'1.1','Prevención de violencias','820','personas','Prevención de SPA y de violencias de género','23 talleres sobre factores de riesgo, convivencia, resolución pacífica de conflictos y buen trato, con 420 mujeres y 400 hombres.'],
 [1,'1.8','Salud y bienestar','672','personas','Cuidado menstrual y educación sexual','17 talleres sobre autocuidado menstrual, educación sexual responsable y prevención del sexting y del acoso sexual laboral, con 499 mujeres.'],
 [1,'1.2','Salud y bienestar','331','mujeres','Prevención del cáncer de seno','Sensibilización sobre detección temprana, factores de riesgo y prácticas de autocuidado.'],
 [3,'3.1','Liderazgo y participación','28','lideresas','Consejo Consultivo de Mujeres','Conformación actualizada por el Decreto 033 de 2026, con representantes de 17 sectores del municipio, y taller de la Escuela de Liderazgo departamental con 19 mujeres.'],
 [2,'2.3','Autonomía económica','21','vitrinas','Vitrinas para emprendimientos de mujeres','Espacio comercial con todas sus vitrinas ocupadas por emprendimientos, y creación del Fondo de Emprendimiento para la Mujer (FEM) por el Acuerdo Municipal 002 de 2026.'],
 [1,'1.6','Salud y bienestar','128','personas','Atenciones psicológicas','Acompañamiento para el bienestar emocional de 113 mujeres y 15 hombres, y campañas en redes sobre cuidado menstrual y cáncer de mama.'],
 [2,'2.4','Autonomía económica','47','empresas','Vinculación laboral de mujeres','Visitas a empresas y microempresas para identificar vacantes y difundirlas entre las mujeres del municipio.'],
 [1,'1.9','Diversidad e inclusión','48','personas','Conversatorio "Hablemos de Salud e Inclusión"','Participaron 9 personas LGBTIQA+, y en el Día del Orgullo se realizó una jornada de salud con toma de tensión, vacunación y pruebas rápidas de VIH.'],
 [1,'1.10','Diversidad e inclusión','4','mesas de trabajo','Participación de la población LGBTIQA+','Espacios de diálogo, escucha e inclusión con 9 personas participantes.'],
 [1,'1.4','Salud y bienestar','84','sesiones','Gastronomía y alimentación saludable','Capacitación en hábitos de vida saludable para 93 personas, 72 de ellas mujeres.'],
 [4,'4.1','Liderazgo y participación','8','mujeres líderes','Liderazgo en las Juntas de Acción Comunal','Participación de mujeres líderes en las JAC de las veredas del municipio.']
];
const PDT={metas:25,rec:'$3.827 M'};
const METAS=[['278','Casa de la Mujer Ana Sixta González','Funcionamiento garantizado · 16.718 beneficiarios'],['268','Salud mental con enfoque de género','Estrategia en ejecución · 6.230 beneficiarios'],['263','Esquema operativo para la equidad de género','Implementado · 3.694 beneficiarios'],['272','Talleres en saberes, artes y oficios','1.199 mujeres frente a la meta anual de 1.000'],['267','La Carrera de la Mujer','Evento realizado · 1.007 participantes'],['265','Educación sexual y menstrual','7 acciones integrales · 957 beneficiarios'],['275','Acompañamiento psicojurídico','Programa en ejecución · 674 beneficiarios'],['270','Consejo Consultivo de Mujeres','Acompañamiento al 100 % · 489 beneficiarios']];

aplicarPaleta();
/* ======================= UTILIDADES ======================= */
const $=s=>document.querySelector(s);
const fmt=(n,d=0)=>Number(n).toLocaleString('es-CO',{minimumFractionDigits:d,maximumFractionDigits:d});
const pct=(n,d=1)=>fmt(n,d)+' %';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ejeDe=id=>EJES[id-1];
const S={eje:0,linea:null,dep:null,at:'nna',ejeModo:'cumpl',logCat:'',logQ:'',actQ:'',actDep:'',actEst:'',sort:['cod',1],page:0};
let charts=[];
const chart=(el,opt)=>{const c=echarts.init(el,null,{renderer:'canvas'});c.setOption(Object.assign({textStyle:{fontFamily:"'Source Sans 3', system-ui, sans-serif"},animationDuration:900,animationEasing:'cubicOut'},opt));charts.push(c);return c};
const TT={backgroundColor:'#022E15',borderWidth:0,padding:[10,14],textStyle:{color:'#fff',fontSize:13},extraCssText:'border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.25)'};
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(()=>el.classList.remove('on'),1800)}
function contar(root){root.querySelectorAll('[data-n]').forEach(el=>{const fin=+el.dataset.n,dec=+(el.dataset.d||0),pre=el.dataset.pre||'',suf=el.dataset.suf||'';const t0=performance.now();
  (function p(t){const k=Math.min(1,(t-t0)/1000),e=1-Math.pow(1-k,3);el.textContent=pre+fmt(fin*e,dec)+suf;if(k<1)requestAnimationFrame(p)})(t0)});
  requestAnimationFrame(()=>root.querySelectorAll('[data-w]').forEach(s=>s.style.width=s.dataset.w+'%'))}
const filtAct=()=>ACT.filter(a=>VIS(a)&&(!S.eje||a.e===S.eje));
const filtLin=()=>Object.values(LIN).filter(l=>(!S.eje||l.e===S.eje)&&l.c>0).sort((a,b)=>a.l.localeCompare(b.l,undefined,{numeric:true}));
function estPill(c){const e=estado(c);return `<span class="pill ${e==='Cumplida'?'':'y'}">${e}</span>`}
function progHTML(c,col){return `<div class="prog"><span data-w="${Math.min(c,100)}" style="width:0;background:${col}"></span></div>`}

/* ======================= MARCO ======================= */
const RUTAS={informes:['Informes de avance en PDF',v=>window.vInformes(v)],inicio:['Resumen ejecutivo',vInicio],avance:['Avance por eje y línea estratégica',vAvance],logros:['Logros obtenidos',vLogros],poblacion:['Población beneficiada',vPoblacion],actividades:['Explorador de actividades',vActividades],dependencias:['Dependencias y Plan de Desarrollo',vDependencias]};
function ruta(){return (location.hash.replace('#/','').split('?')[0])||'inicio'}
function render(){
  const r=RUTAS[ruta()]?ruta():'inicio';
  charts.forEach(c=>c.dispose());charts=[];
  document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.r===r));
  $('#pageTitle').textContent=RUTAS[r][0];
  $('#crumb').textContent='Tablero de seguimiento · Vigencia 2026'+(S.eje?' · '+ejeDe(S.eje).nombre:'');
  const v=$('#view');v.style.animation='none';v.offsetHeight;v.style.animation='';
  v.innerHTML='';RUTAS[r][1](v);contar(v);
  $('#sb').classList.remove('open');$('#sbBack').classList.remove('open');
}
function filtroUI(){
  const f=$('#filtro');f.innerHTML='';
  [{id:0,nombre:'Todos',c:'#9AA5AE'},...EJES].forEach(e=>{const b=document.createElement('button');b.className=S.eje===e.id?'on':'';
    b.innerHTML=`<span class="pt" style="background:${e.c}"></span>${e.nombre}`;b.onclick=()=>setEje(e.id);f.appendChild(b)});
}
function setEje(id){S.eje=id;S.linea=null;S.page=0;filtroUI();render();if(id)toast('Filtro aplicado: '+ejeDe(id).nombre)}
function ir(r){location.hash='#/'+r}

/* ======================= MODALES ======================= */
function abrir(html){$('#modalBody').innerHTML=html;$('#modal').classList.add('on');$('#modal').setAttribute('aria-hidden','false');contar($('#modalBody'))}
function cerrar(){$('#modal').classList.remove('on');$('#modal').setAttribute('aria-hidden','true')}
function modalAct(a){const e=ejeDe(a.e);
  abrir(`<span class="pill" style="background:${e.cbg};color:${e.ct}">${e.nombre} · Línea ${a.l} ${esc(LN[a.l][0])}</span>
  <h2>${esc(a.d)}</h2>
  <div class="grid-kv"><div><b>${a.p==null?'—':fmt(a.p)}</b><small>Programado</small></div><div><b>${fmt(a.s1)}</b><small>Ejecución semestre 1</small></div><div><b>${fmt(a.s2)}</b><small>Ejecución semestre 2</small></div><div><b>${pct(a.c,0)}</b><small>Cumplimiento</small></div></div>
  ${progHTML(a.c,e.c)}
  <div class="blk"><h5>Estado</h5><p>${estPill(a.c)}</p></div>
  <div class="blk"><h5>Responsable</h5><p>${esc(a.r)}</p></div>
  <div class="blk"><h5>Acción ${a.a}</h5><p>${esc(a.an)}</p></div>
  ${a.ev?`<div class="blk"><h5>Evidencia</h5><p>${esc(a.ev)}</p></div>`:''}`)}
function modalLinea(l){const e=ejeDe(l.e);
  abrir(`<span class="pill" style="background:${e.cbg};color:${e.ct}">${e.nombre}</span><h2>Línea ${l.l} · ${esc(l.nom)}</h2><p style="color:var(--gris);margin:0">${esc(l.desc)}</p>
  <div class="grid-kv"><div><b>${pct(l.c)}</b><small>Cumplimiento</small></div><div><b>${l.acc.length}</b><small>Acciones gestionadas</small></div><div><b>${l.nAct}</b><small>Actividades con avance</small></div><div><b>${[...new Set(l.acc.flatMap(a=>a.acts.map(x=>x.r)))].length}</b><small>Dependencias</small></div></div>
  ${detalleLinea(l,false)}`)}
function modalLogro(L){const e=ejeDe(L[0]);const l=LIN[L[1]];
  abrir(`<span class="pill" style="background:${e.cbg};color:${e.ct}">${e.nombre} · ${esc(L[2])}</span><h2>${esc(L[5])}</h2>
  <div style="font:800 40px Montserrat;color:${e.ct}">${esc(L[3])} <small style="font:600 16px 'Source Sans 3';color:var(--gris)">${esc(L[4])}</small></div>
  <p style="font-size:16px">${esc(L[6])}</p>
  ${l?`<div class="blk"><h5>Línea ${l.l} · ${esc(l.nom)} · cumplimiento ${pct(l.c)}</h5></div>${detalleLinea(l,false)}`:''}`)}
function detalleLinea(l,click=true){const e=ejeDe(l.e);
  return l.acc.filter(a=>a.acts.some(VIS)).map(a=>`<div class="acc"><div class="ah"><b>Acción ${a.a}</b><span style="display:flex;gap:8px;align-items:center"><span class="mini-prog">${progHTML(a.c,e.c)}</span><b style="color:${e.ct}">${pct(a.c,0)}</b></span></div>
   ${a.acts.filter(VIS).map(x=>`<div class="act" ${click?`data-act="${x.id}" style="cursor:pointer"`:''}><span class="t">${esc(x.d)}<br><small style="color:var(--gris)">${esc(x.r)}</small></span>${estPill(x.c)}</div>`).join('')}</div>`).join('')}

/* ======================= VISTA: INICIO ======================= */
function vInicio(v){
  const e=S.eje?ejeDe(S.eje):null;
  const cum=e?e.cumpl:G_CUMPL,apo=e?e.aporte:G_APORTE,gest=e?e.gest:ALL_ACC.length,nl=filtLin().length;
  const ben=e?POB.prog.filter(x=>x[5]===e.id).reduce((s,x)=>s+x[2],0):POB.muj;
  const nAct=filtAct().length;
  v.innerHTML=`
  <div class="row c5">
    ${kpi('hero','fa-chart-line',cum,1,' %','Cumplimiento del plan de acción 2026',cum)}
    ${kpi('y','fa-layer-group',apo,1,' %',e?'Aporte del eje a la implementación total':'Aporte de 2026 a la implementación total',apo/(e?e.peso:100)*100)}
    ${kpi('','fa-list-check',gest,0,'',`Acciones gestionadas en ${nl} líneas estratégicas`,gest/(e?e.acciones:TOTAL_ACC)*100,'')}
    ${kpi('r','fa-person-dress',ben,0,'',e?`Participaciones de mujeres en ${e.nombre.toLowerCase()}`:'Participaciones de mujeres en 2026',ben/POB.muj*100)}
    ${kpi('','fa-clipboard-check',nAct,0,'','Actividades con avance reportado',100)}
  </div>
  <div class="row c111">
    <div class="card"><div class="ch"><div><h3>Cumplimiento del plan de acción</h3><p>${e?e.nombre:'Promedio de las '+ALL_ACC.length+' acciones gestionadas'}</p></div></div><div class="chart sm" id="gauge"></div>
      <div class="hint"><i class="fa-solid fa-circle-info"></i>Aporte a la implementación total: <b style="color:var(--verde)">${pct(apo)}</b></div></div>
    <div class="card"><div class="ch"><div><h3>Mapa de la política</h3><p>Ejes y líneas con gestión en 2026 · tamaño según actividades</p></div><span class="hint"><i class="fa-solid fa-hand-pointer"></i>Clic para ver detalle</span></div><div class="chart sm" id="sun"></div></div>
    <div class="card"><div class="ch"><div><h3>Estado de las actividades</h3><p>${nAct} actividades con avance</p></div><span class="hint"><i class="fa-solid fa-hand-pointer"></i>Clic para explorar</span></div><div class="chart sm" id="dona"></div></div>
  </div>
  <div class="row c21">
    <div class="card"><div class="ch"><div><h3>Ejecución por semestre</h3><p>Actividades con ejecución reportada en cada semestre, por eje</p></div></div><div class="chart" id="sem"></div></div>
    <div class="card"><div class="ch"><div><h3>Líneas con mejor desempeño</h3><p>Cumplimiento del plan de acción 2026</p></div></div><div class="rank" id="rank"></div></div>
  </div>
  <div class="row c4" id="logrosTop"></div>`;

  chart($('#gauge'),{series:[{type:'gauge',startAngle:205,endAngle:-25,min:0,max:100,radius:'100%',center:['50%','60%'],progress:{show:true,width:20,roundCap:true,itemStyle:{color:new echarts.graphic.LinearGradient(0,0,1,0,[{offset:0,color:C.amarillo},{offset:1,color:e?e.c:C.verde}])}},
    axisLine:{roundCap:true,lineStyle:{width:20,color:[[1,C.track]]}},axisTick:{show:false},splitLine:{show:false},axisLabel:{show:false},pointer:{show:false},anchor:{show:false},title:{show:false},
    detail:{valueAnimation:true,offsetCenter:[0,'5%'],fontSize:38,fontWeight:800,fontFamily:'Montserrat',color:C.verde,formatter:v=>fmt(v,1)+' %'},data:[{value:+cum.toFixed(1)}]}]});

  const sunData=EJES.filter(x=>!S.eje||x.id===S.eje).map(x=>({name:x.nombre,itemStyle:{color:x.c},ejeId:x.id,
    children:Object.values(LIN).filter(l=>l.e===x.id&&l.c>0).map(l=>({name:l.l+' '+l.nom,value:l.nAct,lin:l.l,cum:l.c,itemStyle:{color:x.c,opacity:.55+.45*l.c/100}}))}));
  const sun=chart($('#sun'),{tooltip:Object.assign({formatter:p=>p.data.lin?`<b>Línea ${p.data.name}</b><br>Cumplimiento: ${pct(p.data.cum)}<br>${p.value} actividades`:`<b>${p.name}</b>`},TT),
    series:[{type:'sunburst',data:sunData,radius:['18%','96%'],sort:null,itemStyle:{borderColor:C.bd,borderWidth:2,borderRadius:4},
      label:{rotate:'radial',fontSize:10.5,color:'#fff',fontWeight:600,minAngle:14,formatter:p=>p.data.lin?p.data.lin:''},
      levels:[{},{r0:'18%',r:'40%',label:{rotate:'tangential',fontSize:10,fontWeight:800,minAngle:30,formatter:p=>'Eje '+p.data.ejeId}},{r0:'40%',r:'96%'}],emphasis:{focus:'ancestor'}}]});
  sun.on('click',p=>{if(p.data&&p.data.lin){modalLinea(LIN[p.data.lin])}else if(p.data&&p.data.ejeId){setEje(p.data.ejeId)}});

  const fa=filtAct();const cnt=ESTADOS.map(([n])=>fa.filter(a=>estado(a.c)===n).length);
  const dona=chart($('#dona'),{tooltip:Object.assign({formatter:p=>`<b>${p.name}</b><br>${p.value} actividades (${fmt(p.percent,0)} %)`},TT),
    legend:{bottom:0,icon:'circle',itemWidth:9,textStyle:{color:C.gris}},
    series:[{type:'pie',radius:['52%','80%'],center:['50%','44%'],avoidLabelOverlap:true,itemStyle:{borderColor:C.bd,borderWidth:3,borderRadius:8},
      label:{show:true,position:'inside',formatter:'{c}',color:'#fff',fontWeight:800,fontFamily:'Montserrat',fontSize:14},
      data:ESTADOS.map(([n,c],i)=>({name:n,value:cnt[i],itemStyle:{color:c}}))}],
    graphic:[{type:'text',left:'center',top:'36%',style:{text:fmt(fa.length),fontSize:26,fontWeight:800,fontFamily:'Montserrat',fill:C.verde}},{type:'text',left:'center',top:'50%',style:{text:'actividades',fontSize:12,fill:C.gris}}]});
  dona.on('click',p=>{S.actEst=p.name;S.page=0;ir('actividades')});

  const ejesV=EJES.filter(x=>!S.eje||x.id===S.eje);
  chart($('#sem'),{tooltip:Object.assign({trigger:'axis',axisPointer:{type:'shadow'}},TT),legend:{top:0,right:0,icon:'roundRect',itemWidth:12,textStyle:{color:C.gris}},
    grid:{left:10,right:10,top:40,bottom:10,containLabel:true},
    xAxis:{type:'category',data:ejesV.map(x=>x.nombre),axisTick:{show:false},axisLine:{lineStyle:{color:C.axis}},axisLabel:{color:C.tinta,fontWeight:600,fontSize:12,interval:0,width:100,overflow:'break'}},
    yAxis:{type:'value',splitLine:{lineStyle:{color:C.grid}},axisLabel:{color:C.gris}},
    series:[{name:'Semestre 1',type:'bar',barMaxWidth:46,itemStyle:{borderRadius:[8,8,0,0],color:C.verde},label:{show:true,position:'top',fontWeight:800,color:C.tinta},data:ejesV.map(x=>ACT.filter(a=>a.e===x.id&&a.s1>0).length)},
            {name:'Semestre 2',type:'bar',barMaxWidth:46,itemStyle:{borderRadius:[8,8,0,0],color:C.amarillo},label:{show:true,position:'top',fontWeight:800,color:C.tinta},data:ejesV.map(x=>ACT.filter(a=>a.e===x.id&&a.s2>0).length)}]});

  const top=filtLin().sort((a,b)=>b.c-a.c||b.nAct-a.nAct).slice(0,6);
  $('#rank').innerHTML=top.map((l,i)=>{const x=ejeDe(l.e);return `<div class="it" data-lin="${l.l}"><span class="pos" style="background:${x.c}">${i+1}</span><span class="nm">${l.l} ${esc(l.nom)}<small>${x.nombre} · ${l.nAct} actividades</small></span><span class="v" style="color:${x.ct}">${pct(l.c,0)}</span></div>`}).join('');
  $('#rank').onclick=ev=>{const it=ev.target.closest('[data-lin]');if(it)modalLinea(LIN[it.dataset.lin])};

  const lt=LOGROS.filter(L=>!S.eje||L[0]===S.eje).slice(0,4);
  $('#logrosTop').innerHTML=lt.map((L,i)=>logroCard(L,LOGROS.indexOf(L))).join('');
  $('#logrosTop').onclick=ev=>{const c=ev.target.closest('[data-lg]');if(c)modalLogro(LOGROS[+c.dataset.lg])};
}
function kpi(cls,ic,n,d,suf,l,w,pre=''){return `<div class="card kpi ${cls}"><i class="fa-solid ${ic} deco"></i><div class="ki"><i class="fa-solid ${ic}"></i></div><div class="n" data-n="${n}" data-d="${d}" data-suf="${suf}" data-pre="${pre}">0</div><div class="l">${l}</div><div class="bar"><span data-w="${Math.min(100,w)}" style="width:0"></span></div></div>`}
function logroCard(L,i){const e=ejeDe(L[0]);const cat=CATS.find(c=>c[0]===L[2]);
  return `<article class="card hov lg" data-lg="${i}" style="--c:${e.c};--ct:${e.ct};--cbg:${e.cbg}"><div class="top2"><span class="ico"><i class="fa-solid ${cat?cat[1]:'fa-star'}"></i></span><span class="pill" style="background:${e.cbg};color:${e.ct}">${e.nombre}</span></div>
  <div class="n">${esc(L[3])}<small>${esc(L[4])}</small></div><h4>${esc(L[5])}</h4><p>${esc(L[6])}</p><span class="more">Ver detalle <i class="fa-solid fa-arrow-right"></i></span></article>`}

/* ======================= VISTA: AVANCE ======================= */
function vAvance(v){
  const lins=filtLin();
  if(!S.linea||!lins.find(l=>l.l===S.linea))S.linea=lins.length?lins[0].l:null;
  v.innerHTML=`
  <div class="row c5e" id="ejesBox"></div>
  <div class="row c32">
    <div class="card"><div class="ch"><div><h3>Cumplimiento por línea estratégica</h3><p>Selecciona una barra para ver sus acciones y actividades</p></div><span class="hint"><i class="fa-solid fa-hand-pointer"></i>Interactivo</span></div><div class="chart" id="lin" style="height:${Math.max(260,lins.length*34+20)}px"></div></div>
    <div class="card det"><div id="detL"></div></div>
  </div>
  <div class="row c2">
    <div class="card"><div class="ch"><div><h3>Resultado por eje</h3><p id="subE"></p></div><div class="seg" id="segE"><button data-v="cumpl">Cumplimiento</button><button data-v="aporte">Aporte</button><button data-v="peso">Peso</button></div></div><div class="chart" id="ejeBar"></div></div>
    <div class="card"><div class="ch"><div><h3>Perfil de las líneas</h3><p>Cumplimiento por línea ${S.eje?'del eje '+ejeDe(S.eje).nombre:'de los cinco ejes'}</p></div></div><div class="chart" id="radar"></div></div>
  </div>`;
  $('#ejesBox').innerHTML=EJES.map(e=>`<div class="card hov eje ${S.eje===e.id?'sel':''}" data-e="${e.id}" style="--c:${e.c};--ct:${e.ct};--cbg:${e.cbg}">
    <div class="eh"><i class="fa-solid ${e.icono}"></i><div><b>${e.nombre}</b><small>${e.sub} · ${e.lineas} líneas · ${e.acciones} acciones</small></div></div>
    <div class="big"><span style="color:var(--gris);font-size:13.5px">Cumplimiento plan 2026</span>${e.gest?`<span class="n" data-n="${e.cumpl}" data-d="1" data-suf=" %">0</span>`:`<span class="n" style="font-size:15px;color:var(--gris)">Sin actividades 2026</span>`}</div>
    <div class="prog"><span data-w="${e.cumpl}" style="width:0"></span></div>
    <div class="kv"><div><b>${e.gest}</b><small>acciones gestionadas</small></div><div><b>${pct(e.aporte)}</b><small>aporte a la política</small></div><div><b>${pct(e.peso,2)}</b><small>peso del eje</small></div></div></div>`).join('');
  $('#ejesBox').onclick=ev=>{const c=ev.target.closest('[data-e]');if(c)setEje(S.eje===+c.dataset.e?0:+c.dataset.e)};

  const linC=chart($('#lin'),{tooltip:Object.assign({formatter:p=>{const l=LIN[p.data.lin];return `<b>Línea ${l.l} · ${esc(l.nom)}</b><br>Cumplimiento: ${pct(l.c)}<br>${l.acc.length} acciones · ${l.nAct} actividades`}},TT),
    grid:{left:6,right:56,top:6,bottom:6,containLabel:true},xAxis:{type:'value',max:100,show:false},
    yAxis:{type:'category',inverse:true,data:lins.map(l=>l.l+'  '+l.nom),axisTick:{show:false},axisLine:{show:false},axisLabel:{color:C.tinta,fontWeight:600,fontSize:12.5}},
    series:[{type:'bar',barMaxWidth:24,showBackground:true,backgroundStyle:{color:C.track2,borderRadius:8},
      label:{show:true,position:'right',fontWeight:800,color:C.tinta,formatter:p=>fmt(p.value,p.value%1?1:0)+' %'},
      data:lins.map(l=>({value:+l.c.toFixed(1),lin:l.l,itemStyle:{borderRadius:8,color:ejeDe(l.e).c,opacity:l.l===S.linea?1:.55,borderColor:l.l===S.linea?C.tinta:'transparent',borderWidth:l.l===S.linea?2:0}}))}]});
  linC.on('click',p=>{S.linea=p.data.lin;pintarDet();linC.setOption({series:[{data:lins.map(l=>({value:+l.c.toFixed(1),lin:l.l,itemStyle:{borderRadius:8,color:ejeDe(l.e).c,opacity:l.l===S.linea?1:.55,borderColor:l.l===S.linea?C.tinta:'transparent',borderWidth:l.l===S.linea?2:0}}))}]})});
  function pintarDet(){const l=LIN[S.linea];if(!l){$('#detL').innerHTML='';return}const e=ejeDe(l.e);
    $('#detL').innerHTML=`<span class="pill" style="background:${e.cbg};color:${e.ct}">${e.nombre} · Línea ${l.l}</span><h4 style="margin-top:8px">${esc(l.nom)}</h4><p class="desc">${esc(l.desc)}</p>
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px"><div style="font:800 34px Montserrat;color:${e.ct}">${pct(l.c)}</div><div style="flex:1">${progHTML(l.c,e.c)}<small style="color:var(--gris)">${l.acc.length} acciones · ${l.nAct} actividades</small></div></div>
      <div class="scroll">${detalleLinea(l)}</div>`;contar($('#detL'))}
  pintarDet();
  $('#detL').onclick=ev=>{const a=ev.target.closest('[data-act]');if(a)modalAct(ACT[+a.dataset.act])};

  const ejeBar=chart($('#ejeBar'),{});
  function pintarEje(){const m=S.ejeModo;document.querySelectorAll('#segE button').forEach(b=>b.classList.toggle('on',b.dataset.v===m));
    const val=e=>m==='cumpl'?e.cumpl:m==='aporte'?e.aporte:e.peso;const tot=m==='cumpl'?G_CUMPL:m==='aporte'?G_APORTE:100;
    $('#subE').textContent={cumpl:'Cumplimiento del plan de acción 2026 (%)',aporte:'Aporte a la implementación total de la política (%)',peso:'Peso de cada eje en la política (%)'}[m];
    ejeBar.setOption({tooltip:Object.assign({trigger:'axis',axisPointer:{type:'shadow'},valueFormatter:v=>pct(v)},TT),grid:{left:10,right:10,top:30,bottom:10,containLabel:true},
      xAxis:{type:'category',data:EJES.map(e=>e.nombre).concat('Total'),axisTick:{show:false},axisLine:{lineStyle:{color:C.axis}},axisLabel:{color:C.tinta,fontWeight:600,interval:0,width:90,overflow:'break',fontSize:11.5}},
      yAxis:{type:'value',show:false,max:m==='cumpl'?115:m==='aporte'?50:110},
      series:[{type:'bar',barMaxWidth:70,label:{show:true,position:'top',fontWeight:800,fontFamily:'Montserrat',fontSize:14,color:C.tinta,formatter:p=>pct(p.value)},
        data:EJES.map(e=>({value:+val(e).toFixed(2),itemStyle:{color:e.c,borderRadius:[10,10,0,0],opacity:!S.eje||S.eje===e.id?1:.3}})).concat({value:+tot.toFixed(2),itemStyle:{color:C.tinta,borderRadius:[10,10,0,0]}})}]},true)}
  document.querySelectorAll('#segE button').forEach(b=>b.onclick=()=>{S.ejeModo=b.dataset.v;pintarEje()});pintarEje();

  const rl=lins.length>=3?lins:Object.values(LIN).filter(l=>l.c>0);
  chart($('#radar'),{tooltip:Object.assign({},TT),radar:{indicator:rl.map(l=>({name:l.l,max:100})),radius:'70%',splitNumber:4,axisName:{color:C.gris,fontWeight:700},
    splitArea:{areaStyle:{color:C.sa}},splitLine:{lineStyle:{color:C.grid}},axisLine:{lineStyle:{color:'#E1E8E3'}}},
    series:[{type:'radar',symbolSize:7,data:[{value:rl.map(l=>+l.c.toFixed(1)),name:'Cumplimiento (%)',areaStyle:{color:'rgba(5,91,42,.22)'},lineStyle:{color:S.eje?ejeDe(S.eje).c:C.verde,width:2.5},itemStyle:{color:S.eje?ejeDe(S.eje).c:C.verde}}]}]});
}

/* ======================= VISTA: LOGROS ======================= */
function vLogros(v){
  v.innerHTML=`<div class="tools"><label class="search"><i class="fa-solid fa-magnifying-glass" style="color:var(--gris)"></i><input id="q" type="search" placeholder="Buscar: violencias, emprendimiento, salud mental, liderazgo…" value="${esc(S.logQ)}"></label>
    <div class="chipset" id="cats"></div></div>
    <div class="row c4" id="lgGrid"></div>
    <div class="row c2"><div class="card"><div class="ch"><div><h3>Logros por categoría</h3><p>Número de logros destacados</p></div></div><div class="chart" id="catChart"></div></div>
    <div class="card"><div class="ch"><div><h3>Cifras clave de participación</h3><p>Personas participantes en los programas con mayor alcance</p></div></div><div class="chart" id="cifras"></div></div></div>`;
  const cats=$('#cats');
  cats.innerHTML=[['','fa-border-all']].concat(CATS).map(([n,ic])=>`<button class="chip ${S.logCat===n?'on':''}" data-c="${esc(n)}"><i class="fa-solid ${ic}"></i>${n||'Todas'}</button>`).join('');
  cats.onclick=ev=>{const b=ev.target.closest('[data-c]');if(!b)return;S.logCat=b.dataset.c;cats.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===b));pintar()};
  $('#q').oninput=ev=>{S.logQ=ev.target.value;pintar()};
  function pintar(){const q=S.logQ.trim().toLowerCase();
    const L=LOGROS.map((x,i)=>[x,i]).filter(([x])=>(!S.eje||x[0]===S.eje)&&(!S.logCat||x[2]===S.logCat)&&(!q||x.join(' ').toLowerCase().includes(q)));
    $('#lgGrid').innerHTML=L.length?L.map(([x,i])=>logroCard(x,i)).join(''):'<div class="card" style="grid-column:1/-1;text-align:center;color:var(--gris)">No hay logros que coincidan con la búsqueda.</div>'}
  pintar();
  $('#lgGrid').onclick=ev=>{const c=ev.target.closest('[data-lg]');if(c)modalLogro(LOGROS[+c.dataset.lg])};
  const base=LOGROS.filter(x=>!S.eje||x[0]===S.eje);
  const cc=chart($('#catChart'),{tooltip:Object.assign({},TT),grid:{left:6,right:40,top:6,bottom:6,containLabel:true},xAxis:{type:'value',show:false},
    yAxis:{type:'category',inverse:true,data:CATS.map(c=>c[0]),axisTick:{show:false},axisLine:{show:false},axisLabel:{color:C.tinta,fontWeight:600}},
    series:[{type:'bar',barMaxWidth:22,label:{show:true,position:'right',fontWeight:800},data:CATS.map((c,i)=>({value:base.filter(x=>x[2]===c[0]).length,itemStyle:{borderRadius:8,color:[C.verde,C.azul,C.amarillo,C.verde2,'#0F4C81','#7A8F00'][i]}}))}]});
  cc.on('click',p=>{S.logCat=p.name;render()});
  let ci=AT.per.filter(x=>!S.eje||x[2]===S.eje);if(!ci.length)ci=AT.per;ci=ci.slice(0,7);
  chart($('#cifras'),{tooltip:Object.assign({valueFormatter:v=>fmt(v)+' participantes'},TT),series:[{type:'treemap',roam:false,nodeClick:false,breadcrumb:{show:false},width:'100%',height:'100%',
    label:{fontWeight:700,fontSize:13,formatter:p=>`${p.name}\n${fmt(p.value)}`},itemStyle:{borderColor:C.bd,borderWidth:3,gapWidth:3,borderRadius:8},
    data:ci.map((x,i)=>({name:x[0],value:x[1],itemStyle:{color:[C.verde,C.verde2,'#2E8B57',C.amarillo,'#C9A100',C.azul,'#0F4C81'][i%7]}}))}]});
}

/* ======================= VISTA: POBLACIÓN ======================= */
function vPoblacion(v){
  const P=POB;const progs=P.prog.filter(x=>!S.eje||x[5]===S.eje);const L=progs.length?progs:P.prog;
  const tot=L.reduce((s,x)=>s+x[1],0),muj=L.reduce((s,x)=>s+x[2],0),hom=L.reduce((s,x)=>s+x[3],0),lg=L.reduce((s,x)=>s+x[4],0);
  v.innerHTML=`
  <div class="row c4">${[['hero','fa-city',P.hab,'Habitantes del municipio',''],['','fa-person-dress',P.mujeres,'Mujeres en Tenjo (estimación del 50 %)','≈ '],['r','fa-hand-holding-heart',muj,'Participaciones de mujeres en 2026',''],['y','fa-people-roof',tot,`Participaciones totales: ${pct(muj/tot*100,0)} de mujeres`,'']]
    .map(([c,ic,n,l,pre])=>`<div class="card kpi ${c}"><i class="fa-solid ${ic} deco"></i><div class="ki"><i class="fa-solid ${ic}"></i></div><div class="n" data-n="${n}" data-pre="${pre}">0</div><div class="l">${l}</div></div>`).join('')}</div>
  <div class="row c21">
    <div class="card"><div class="ch"><div><h3>Participantes por programa</h3><p>Mujeres, hombres y personas LGBTIQA+ reportados en la matriz 2026</p></div></div><div class="chart" id="pp" style="height:${Math.max(300,L.length*38+40)}px"></div></div>
    <div class="card"><div class="ch"><div><h3>Composición de la participación</h3><p>${fmt(tot)} participaciones en ${L.length} programas</p></div></div><div class="chart md" id="comp"></div>
      <div class="hint"><i class="fa-solid fa-rainbow"></i>${fmt(P.lgbt)} personas LGBTIQA+ en el conversatorio de salud e inclusión y 4 mesas de trabajo con esta población.</div></div>
  </div>
  <div class="row c2">
    <div class="card"><div class="ch"><div><h3>Participación de mujeres por eje</h3><p>Participaciones de mujeres reportadas en cada eje</p></div></div><div class="chart" id="pe"></div></div>
    <div class="card"><div class="ch"><div><h3>Otros resultados con población</h3><p>Cifras de la matriz que no corresponden a talleres</p></div></div>
      <div class="rank">${[['fa-store','21 vitrinas comerciales','Emprendimientos liderados principalmente por mujeres'],['fa-building','47 empresas visitadas','Identificación de vacantes para mujeres'],['fa-users','28 lideresas','Consejo Consultivo de Mujeres de 17 sectores'],['fa-house-chimney-user','8 mujeres líderes','Juntas de Acción Comunal de las veredas'],['fa-coins','Fondo de Emprendimiento para la Mujer','Creado por el Acuerdo Municipal 002 de 2026']].map(([ic,t,d],i)=>`<div class="it"><span class="pos" style="background:${COLS()[i%5]}"><i class="fa-solid ${ic}" style="font-size:12px"></i></span><span class="nm">${t}<small>${d}</small></span></div>`).join('')}</div></div>
  </div>
  <div class="card" style="font-size:13.5px;color:var(--gris)"><i class="fa-solid fa-calculator" style="color:var(--verde)"></i> <b>Cómo leer estas cifras:</b> son participaciones reportadas por la Secretaría de la Mujer en la matriz 2026. Una misma persona puede participar en varios programas, por eso no se suman como personas distintas. La población de mujeres del municipio se estima en el 50 % de los cerca de 28.000 habitantes.</div>`;
  chart($('#pp'),{tooltip:Object.assign({trigger:'axis',axisPointer:{type:'shadow'},valueFormatter:v=>fmt(v)},TT),legend:{top:0,right:0,icon:'roundRect',itemWidth:12,textStyle:{color:C.gris}},
    grid:{left:6,right:40,top:34,bottom:6,containLabel:true},xAxis:{type:'value',show:false},
    yAxis:{type:'category',inverse:true,data:L.map(x=>x[0]),axisTick:{show:false},axisLine:{show:false},axisLabel:{color:C.tinta,fontWeight:600,width:230,overflow:'truncate'}},
    series:[{name:'Mujeres',type:'bar',stack:'t',barMaxWidth:22,itemStyle:{color:C.morado},data:L.map(x=>x[2])},
      {name:'Hombres',type:'bar',stack:'t',barMaxWidth:22,itemStyle:{color:C.azul},data:L.map(x=>x[3])},
      {name:'LGBTIQA+',type:'bar',stack:'t',barMaxWidth:22,itemStyle:{color:C.teal,borderRadius:[0,8,8,0]},label:{show:true,position:'right',fontWeight:800,color:C.tinta,formatter:p=>fmt(L[p.dataIndex][1])},data:L.map(x=>x[4])}]});
  chart($('#comp'),{tooltip:Object.assign({formatter:p=>`<b>${p.name}</b><br>${fmt(p.value)} (${fmt(p.percent,0)} %)`},TT),legend:{bottom:0,icon:'circle',itemWidth:9,textStyle:{color:C.gris}},
    series:[{type:'pie',radius:['50%','78%'],center:['50%','44%'],itemStyle:{borderColor:C.bd,borderWidth:3,borderRadius:8},label:{show:true,position:'inside',formatter:'{d}%',color:'#fff',fontWeight:800},
      data:[{name:'Mujeres',value:muj,itemStyle:{color:C.morado}},{name:'Hombres',value:hom,itemStyle:{color:C.azul}},{name:'LGBTIQA+',value:lg,itemStyle:{color:C.teal}}].filter(d=>d.value>0)}],
    graphic:[{type:'text',left:'center',top:'36%',style:{text:fmt(tot),fontSize:24,fontWeight:800,fontFamily:'Montserrat',fill:C.verde,textAlign:'center'}},{type:'text',left:'center',top:'49%',style:{text:'participaciones',fontSize:12,fill:C.gris,textAlign:'center'}}]});
  chart($('#pe'),{tooltip:Object.assign({trigger:'axis',axisPointer:{type:'shadow'},valueFormatter:v=>fmt(v)},TT),grid:{left:10,right:10,top:30,bottom:10,containLabel:true},
    xAxis:{type:'category',data:EJES.map(e=>e.nombre),axisTick:{show:false},axisLine:{lineStyle:{color:C.axis}},axisLabel:{color:C.tinta,fontWeight:600,interval:0,width:90,overflow:'break',fontSize:11.5}},yAxis:{type:'value',show:false},
    series:[{type:'bar',barMaxWidth:60,label:{show:true,position:'top',fontWeight:800,color:C.tinta,formatter:p=>fmt(p.value)},
      data:EJES.map(e=>({value:P.prog.filter(x=>x[5]===e.id).reduce((s,x)=>s+x[2],0),itemStyle:{color:e.c,borderRadius:[8,8,0,0],opacity:!S.eje||S.eje===e.id?1:.3}}))}]});
}

/* ======================= VISTA: ACTIVIDADES ======================= */
function vActividades(v){
  const deps=[...new Set(ACT.map(a=>a.r))].sort();
  v.innerHTML=`<div class="tools">
    <label class="search"><i class="fa-solid fa-magnifying-glass" style="color:var(--gris)"></i><input id="aq" type="search" placeholder="Buscar actividad, código o responsable" value="${esc(S.actQ)}"></label>
    <select class="sel" id="adep" aria-label="Dependencia"><option value="">Todas las dependencias</option>${deps.map(d=>`<option ${S.actDep===d?'selected':''}>${esc(d)}</option>`).join('')}</select>
    <div class="stat-pills" id="ests"></div></div>
    <div class="card" style="padding:0"><div class="tbl-wrap"><table class="tbl"><thead><tr>
      <th data-s="cod">Código<i class="fa-solid fa-sort"></i></th><th data-s="d">Actividad<i class="fa-solid fa-sort"></i></th><th data-s="r">Responsable<i class="fa-solid fa-sort"></i></th>
      <th data-s="p" class="num">Prog.<i class="fa-solid fa-sort"></i></th><th data-s="s1" class="num">Sem. 1<i class="fa-solid fa-sort"></i></th><th data-s="s2" class="num">Sem. 2<i class="fa-solid fa-sort"></i></th>
      <th data-s="c">Cumplimiento<i class="fa-solid fa-sort"></i></th><th data-s="est">Estado</th></tr></thead><tbody id="tb"></tbody></table></div></div>
    <div class="pager"><span id="pinfo"></span><div class="btns"><button id="prev"><i class="fa-solid fa-chevron-left"></i> Anterior</button><button id="next">Siguiente <i class="fa-solid fa-chevron-right"></i></button></div></div>`;
  const PS=14;
  function base(){const q=S.actQ.trim().toLowerCase();return filtAct().filter(a=>(!S.actDep||a.r===S.actDep)&&(!q||(a.cod+' '+a.d+' '+a.r+' '+LN[a.l][0]).toLowerCase().includes(q)))}
  function pintar(){
    const b=base();const cnt=ESTADOS.map(([n])=>b.filter(a=>estado(a.c)===n).length);
    $('#ests').innerHTML=`<button class="${!S.actEst?'on':''}" data-e=""><b>${b.length}</b><small>Todas</small></button>`+ESTADOS.map(([n,c],i)=>`<button class="${S.actEst===n?'on':''}" data-e="${n}"><b style="color:${c===C.amarillo?C.amTxt:c}">${cnt[i]}</b><small>${n}</small></button>`).join('');
    let rows=b.filter(a=>!S.actEst||estado(a.c)===S.actEst);
    const [k,dir]=S.sort;const key=a=>k==='est'?estado(a.c):a[k];
    rows.sort((x,y)=>{const A=key(x),B=key(y);if(typeof A==='number'||typeof B==='number')return((A??-1)-(B??-1))*dir;return String(A).localeCompare(String(B),'es',{numeric:true})*dir});
    const pages=Math.max(1,Math.ceil(rows.length/PS));S.page=Math.min(S.page,pages-1);
    const pr=rows.slice(S.page*PS,S.page*PS+PS);
    $('#tb').innerHTML=pr.length?pr.map(a=>{const e=ejeDe(a.e);return `<tr data-id="${a.id}"><td class="cod">${a.cod}</td><td>${esc(a.d)}<br><small style="color:var(--gris)">Línea ${a.l} · ${esc(LN[a.l][0])}</small></td><td>${esc(a.r)}</td>
      <td class="num">${a.p==null?'—':fmt(a.p)}</td><td class="num">${fmt(a.s1)}</td><td class="num">${fmt(a.s2)}</td>
      <td><div class="cbar">${progHTML(a.c,e.c)}<b>${pct(a.c,0)}</b></div></td><td>${estPill(a.c)}</td></tr>`}).join(''):'<tr><td colspan="8" style="text-align:center;color:var(--gris);padding:30px">No hay actividades con estos filtros.</td></tr>';
    $('#pinfo').textContent=`Mostrando ${rows.length?S.page*PS+1:0}–${S.page*PS+pr.length} de ${rows.length} actividades`;
    $('#prev').disabled=S.page===0;$('#next').disabled=S.page>=pages-1;
    document.querySelectorAll('.tbl th[data-s]').forEach(th=>{const i=th.querySelector('i');if(i)i.className='fa-solid '+(S.sort[0]===th.dataset.s?(S.sort[1]>0?'fa-sort-up':'fa-sort-down'):'fa-sort')});
    contar($('#tb'));
  }
  $('#aq').oninput=ev=>{S.actQ=ev.target.value;S.page=0;pintar()};
  $('#adep').onchange=ev=>{S.actDep=ev.target.value;S.page=0;pintar()};
  $('#ests').onclick=ev=>{const b=ev.target.closest('[data-e]');if(b){S.actEst=b.dataset.e;S.page=0;pintar()}};
  document.querySelectorAll('.tbl th[data-s]').forEach(th=>th.onclick=()=>{S.sort=[th.dataset.s,S.sort[0]===th.dataset.s?-S.sort[1]:1];pintar()});
  $('#prev').onclick=()=>{S.page--;pintar()};$('#next').onclick=()=>{S.page++;pintar()};
  $('#tb').onclick=ev=>{const tr=ev.target.closest('[data-id]');if(tr)modalAct(ACT[+tr.dataset.id])};
  pintar();
}

/* ======================= VISTA: DEPENDENCIAS ======================= */
function vDependencias(v){
  const fa=filtAct();const deps=[...new Set(fa.map(a=>a.r))].map(d=>{const xs=fa.filter(a=>a.r===d);return {d,n:xs.length,c:xs.reduce((s,a)=>s+a.c,0)/xs.length,ejes:[...new Set(xs.map(a=>a.e))].sort(),acc:new Set(xs.map(a=>a.a)).size}}).sort((a,b)=>b.n-a.n);
  if(!S.dep||!deps.find(d=>d.d===S.dep))S.dep=deps[0]&&deps[0].d;
  v.innerHTML=`<div class="row c2">
    <div class="card"><div class="ch"><div><h3>Actividades por dependencia</h3><p>Selecciona una dependencia para ver su gestión</p></div><span class="hint"><i class="fa-solid fa-hand-pointer"></i>Interactivo</span></div><div class="chart lg" id="dep"></div></div>
    <div class="card"><div id="depDet"></div></div></div>
    <div class="row c12">
      <div class="card"><div class="ch"><div><h3>Plan de Desarrollo Territorial</h3><p>Último reporte consolidado (vigencia 2025)</p></div></div>
        <div class="tri"><div style="background:var(--verde)"><span class="n">25</span><small>metas articuladas con la política</small></div><div style="background:var(--azul)"><span class="n">15</span><small>metas del programa "Mujeres avanzando y progresando"</small></div><div style="background:var(--amarillo);color:var(--tinta)"><span class="n" style="font-size:18px;white-space:nowrap">$3.827 M</span><small>recursos asociados</small></div></div></div>
      <div class="card"><div class="ch"><div><h3>Metas destacadas</h3><p>Metas de producto del PDT que respaldan la política</p></div></div><div class="row c2" style="margin:0;gap:0 24px">${METAS.map(m=>`<div class="meta"><span class="cod">Meta ${m[0]}</span><div><b>${m[1]}</b><span>${m[2]}</span></div></div>`).join('')}</div></div>
    </div>`;
  const dc=chart($('#dep'),{});
  function pintarChart(){dc.setOption({tooltip:Object.assign({formatter:p=>{const d=deps[p.dataIndex];return `<b>${esc(d.d)}</b><br>${d.n} actividades · ${d.acc} acciones<br>Cumplimiento promedio: ${pct(d.c)}`}},TT),
    grid:{left:6,right:40,top:6,bottom:6,containLabel:true},xAxis:{type:'value',show:false},
    yAxis:{type:'category',inverse:true,data:deps.map(d=>d.d),axisTick:{show:false},axisLine:{show:false},axisLabel:{color:C.tinta,fontWeight:600}},
    series:[{type:'bar',barMaxWidth:22,label:{show:true,position:'right',fontWeight:800},
      data:deps.map((d,i)=>({value:d.n,itemStyle:{borderRadius:8,color:COLS()[i%5],opacity:d.d===S.dep?1:.45,borderColor:d.d===S.dep?C.tinta:'transparent',borderWidth:d.d===S.dep?2:0}}))}]},true)}
  pintarChart();
  dc.on('click',p=>{S.dep=deps[p.dataIndex].d;pintarChart();pintarDet()});
  function pintarDet(){const d=deps.find(x=>x.d===S.dep);if(!d)return;const xs=fa.filter(a=>a.r===d.d);
    $('#depDet').innerHTML=`<span class="pill">Dependencia corresponsable</span><h3 style="margin:8px 0 0;font:800 20px Montserrat;color:var(--verde)">${esc(d.d)}</h3>
      <div class="dep-kpis"><div><b data-n="${d.n}">0</b><small>actividades</small></div><div><b data-n="${d.c}" data-d="1" data-suf=" %">0</b><small>cumplimiento promedio</small></div><div><b>${d.ejes.map(e=>`<span title="${ejeDe(e).nombre}" style="display:inline-block;width:14px;height:14px;border-radius:50%;background:${ejeDe(e).c};margin-right:4px"></span>`).join('')}</b><small>ejes en los que participa</small></div></div>
      <div class="scroll" style="max-height:330px">${xs.map(a=>`<div class="act" data-act="${a.id}" style="cursor:pointer"><span class="cod" style="font:700 12px Montserrat;color:var(--verde);min-width:52px">${a.cod}</span><span class="t">${esc(a.d)}</span>${estPill(a.c)}</div>`).join('')}</div>`;
    contar($('#depDet'))}
  pintarDet();
  $('#depDet').onclick=ev=>{const a=ev.target.closest('[data-act]');if(a)modalAct(ACT[+a.dataset.act])};
}

window.TABLERO={ACT,ACC,LIN,LN,EJES,TOTAL_ACC,ALL_ACC,G_CUMPL,G_APORTE,LOGROS,POB,AT,METAS,S,VIS,fmt,pct,estado,ejeDe,toast,setEje,modalAct,modalLinea};

/* ======================= EVENTOS ======================= */
filtroUI();
function iconoTema(){const b=$('#tema');b.innerHTML=`<i class="fa-solid ${TEMA==='dark'?'fa-sun':'fa-moon'}"></i>`;b.title=TEMA==='dark'?'Cambiar a tema claro':'Cambiar a tema oscuro'}
iconoTema();
$('#tema').onclick=()=>{TEMA=TEMA==='dark'?'light':'dark';document.documentElement.dataset.theme=TEMA;try{localStorage.setItem('tema',TEMA)}catch(e){}
  aplicarPaleta();iconoTema();filtroUI();render();toast(TEMA==='dark'?'Tema oscuro activado':'Tema claro activado')};
addEventListener('hashchange',render);
addEventListener('resize',()=>charts.forEach(c=>c.resize()));
$('#cerrar').onclick=cerrar;$('#modal').onclick=ev=>{if(ev.target.id==='modal')cerrar()};
addEventListener('keydown',ev=>{if(ev.key==='Escape')cerrar()});
$('#modalBody').addEventListener('click',ev=>{const a=ev.target.closest('[data-act]');if(a)modalAct(ACT[+a.dataset.act])});
$('#burger').onclick=()=>{$('#sb').classList.add('open');$('#sbBack').classList.add('open')};
$('#sbBack').onclick=()=>{$('#sb').classList.remove('open');$('#sbBack').classList.remove('open')};
$('#fs').onclick=()=>{if(!document.fullscreenElement)document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();else document.exitFullscreen()};
if(!location.hash)history.replaceState(null,'','#/inicio');
render();
})();
