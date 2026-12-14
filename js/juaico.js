/* JUAICO · asistente conversacional del tablero de la PP de Equidad de Género · Tenjo
   Motor de comprensión de lenguaje basado en reglas: identifica la intención y las entidades
   (eje, línea, acción, dependencia, tema) y responde calculando sobre los datos del tablero. */
(function(){
'use strict';
const T=()=>window.TABLERO;
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[¿?¡!,;:()"“”]/g,' ').replace(/(\d)\.(?=\d)/g,'$1§').replace(/\./g,' ').replace(/§/g,'.').replace(/\s+/g,' ').trim();
const NOMBRE='JUAICO';

/* ======================= BIBLIOTECA DE PREGUNTAS ======================= */
const PREGUNTAS=[
 ['Avance general','fa-gauge-high',['¿Cómo va la política en 2026?','Dame el resumen de la política','¿Cuál es el aporte de 2026 a la implementación total?','¿Cuántas acciones se han gestionado?','¿Cuál es la fecha de corte?']],
 ['Ejes','fa-layer-group',['¿Cómo va el eje de salud con equidad?','¿Cómo va el eje 2?','¿Cómo va el eje de vida libre de violencias?','¿Cómo va el eje de participación política?','¿Qué eje tiene mayor cumplimiento?','¿Qué eje pesa más en la política?','¿Qué líneas tiene el eje 3?']],
 ['Líneas estratégicas','fa-diagram-project',['Dame el avance de la línea estratégica 1.5','¿Cómo va la línea de salud mental?','¿Cómo va la línea de emprendimiento?','¿Cómo va la línea 3.1 de organizaciones de mujeres?','¿Cómo va la línea de derechos sexuales y reproductivos?','¿Qué líneas están al 100 %?']],
 ['Acciones','fa-list-check',['¿Cuáles son las acciones con mejor desempeño?','Dame las 5 acciones con mejor desempeño','¿Cuántas acciones están al 100 %?','¿Qué acciones tienen mayor oportunidad de avance?','¿Cómo va la acción 1.6.1?','Dame la ficha de la acción 2.3.1','¿Qué evidencias soportan la acción 3.1.1?']],
 ['Actividades','fa-clipboard-check',['¿Cuántas actividades están cumplidas?','¿Qué actividades siguen en avance?','¿Cómo fue la ejecución por semestre?','¿Qué actividades del eje de salud están cumplidas?']],
 ['Temas','fa-magnifying-glass',['¿Qué se ha hecho en prevención de violencias?','¿Qué se hace en salud mental?','¿Qué se ha hecho en emprendimiento?','¿Qué acciones hay con la población LGBTIQA+?','¿Qué se ha hecho en educación menstrual?','¿Qué hace el Consejo Consultivo de Mujeres?','Busca actividades sobre cáncer de seno']],
 ['Población y cifras','fa-people-group',['¿Cuál es la población beneficiada?','¿Cuántas mujeres participaron en 2026?','¿Cuántos hombres participaron?','¿Cuántas personas LGBTIQA+ participaron?','¿Cuántas personas alcanzó la campaña Rompe el silencio?','¿Cuántas personas participaron en Desmontando etiquetas?','¿Cuántas mujeres participaron en prevención del cáncer de seno?','¿Cuántas atenciones psicológicas se hicieron?','¿Cuántas vitrinas de emprendimiento hay?','¿Cuántas empresas se visitaron?']],
 ['Dependencias y PDT','fa-sitemap',['¿Qué dependencia tiene más actividades?','¿Qué hace la Secretaría de la Mujer?','¿Qué metas del Plan de Desarrollo respaldan la política?','¿Cuál es la meta 278 del Plan de Desarrollo?','¿Cuántos recursos tiene asociados la política?']],
 ['Logros y comunicación','fa-trophy',['¿Cuáles son los principales logros?','Logros del eje de salud','Logros del eje de vida libre de violencias','¿Qué recomiendas priorizar?','Redacta un texto con los resultados de 2026','Dame un resumen para presentar al concejo','Genera el informe en PDF']],
 ['Sobre el tablero','fa-circle-question',['¿Qué es la política y cómo está organizada?','¿Cuántos ejes y acciones tiene la política?','¿Cómo se calcula el avance?','¿De dónde salen los datos?','¿Cómo se cuentan los participantes?','¿Qué puedes responder?']]
];
/* [palabras clave, cifra, descripción, contexto] */
const CIFRAS=[
 [['rompe el silencio','campana'],'2.272','personas alcanzadas por la campaña "Rompe el silencio, cambia la historia"','1.775 mujeres y 497 hombres conocieron la oferta de servicios y las rutas de prevención y atención de las violencias basadas en género.'],
 [['desmontando etiquetas'],'1.230','personas en la estrategia "Desmontando etiquetas, construyendo equidad"','40 talleres con 713 mujeres y 517 hombres sobre equidad de género, liderazgo, redes de apoyo y prevención de violencias.'],
 [['salud mental','bienestar emocional'],'1.201','personas en talleres de salud mental y bienestar emocional','44 talleres y acciones con 579 mujeres y 622 hombres.'],
 [['spa','sustancias'],'820','personas en talleres de prevención del consumo de SPA y de violencias de género','23 talleres con 420 mujeres y 400 hombres.'],
 [['menstrual','educacion sexual','sexting'],'672','personas en talleres de cuidado menstrual y educación sexual','17 talleres con 499 mujeres y 173 hombres, incluida la prevención del sexting y del acoso sexual laboral.'],
 [['cancer','seno','mama'],'331','mujeres en actividades de prevención del cáncer de seno','Sensibilización sobre detección temprana, factores de riesgo y autocuidado.'],
 [['psicolog'],'128','personas con atención psicológica','113 mujeres y 15 hombres en el Programa de Atenciones Psicológicas.'],
 [['gastronom','alimentacion','nutricion'],'84','sesiones de gastronomía y alimentación saludable','Con 93 personas, 72 de ellas mujeres.'],
 [['lgbt'],'9','personas LGBTIQA+ en el conversatorio "Hablemos de Salud e Inclusión"','Además, 4 mesas de trabajo con esta población y una jornada de salud en el Día del Orgullo con toma de tensión, vacunación y pruebas rápidas de VIH.'],
 [['consejo consultivo'],'28','lideresas en el Consejo Consultivo de Mujeres','Conformación actualizada por el Decreto 033 de 2026, con representantes de 17 sectores del municipio.'],
 [['vitrina','emprendimiento'],'21','vitrinas comerciales para emprendimientos de mujeres','Todas ocupadas. Además, el Fondo de Emprendimiento para la Mujer (FEM) fue creado por el Acuerdo Municipal 002 de 2026.'],
 [['empresa','vacante','empleo'],'47','empresas y microempresas visitadas para promover el empleo de mujeres','Se identificaron vacantes y se difundieron por WhatsApp y carteleras de la Secretaría.'],
 [['jac','juntas de accion comunal'],'8','mujeres líderes en las Juntas de Acción Comunal','De 20 personas participantes en las JAC de las veredas.'],
 [['liderazgo','escuela de liderazgo'],'19','mujeres en el taller de la Escuela de Liderazgo departamental','"¡Una mujer que descubre su voz, transforma su territorio!", con la Secretaría de la Mujer y Equidad de Género de Cundinamarca.']
];

/* ======================= ENTIDADES ======================= */
const TEMAS=[['violencia','violencia'],['rompe el silencio','rompe el silencio'],['ruta','ruta'],['salud mental','salud mental'],['emocional','emocional'],['psicolog','psicolog'],['emprend','emprend'],['vitrina','vitrina'],['fondo','fondo'],['empleo','empre'],['empresa','empresa'],['lgbt','lgbt'],['diversidad','inclusion'],['menstrua','menstrua'],['sexual','sexual'],['cancer','cancer'],['seno','seno'],['consejo consultivo','consejo consultivo'],['liderazgo','liderazgo'],['lideresa','lider'],['jac','jac'],['spa','spa'],['sustancias','sustancias'],['gastronom','gastronom'],['aliment','aliment'],['estereotip','etiquetas'],['etiquetas','etiquetas'],['equidad','equidad'],['universidad','universidad'],['los andes','andes'],['primera infancia','primera infancia'],['vih','vih']];
const DEPS=[['secretaria de la mujer','Secretaría de la Mujer'],['mujer','Secretaría de la Mujer'],['proteccion social','Secretaría de Protección Social']];
const EJEK=[[/salud con equidad|eje de salud/,1],[/autonomia|desarrollo intelectual|inclusion laboral|eje economico/,2],[/vida libre de violencias|violencias?\b.*eje|eje.*violencia|maltrato/,3],[/participacion politica|participacion social|eje de participacion/,4],[/transformacion cultural|estereotipos|patriarcal|sexismo/,5]];
const LINEAK=[[/salud mental/,['1.5']],[/sexual|reproductiv|menstrua/,['1.8']],[/lgbt/,['1.9','1.10']],[/nutric|aliment/,['1.4']],[/enfermedades|cancer/,['1.2']],[/trastornos|alimenticios/,['1.6']],[/consumo|spa/,['1.11']],[/emprend|tecnolog/,['2.3']],[/laboral|empleo/,['2.4']],[/educacion|discrimin/,['2.1']],[/rural/,['2.5','1.3']],[/organizaciones|redes de mujeres/,['3.1']],[/prevencion de violencias|justicia/,['3.2','3.3']],[/participacion ciudadana/,['4.1']],[/liderazgo politico/,['4.2']],[/cedulacion|registro/,['4.3']],[/voto|derechos politicos/,['4.4']],[/cultura patriarcal|patriarcal/,['5.1']]];
function entidades(q){
  const e={};
  let r=q.match(/\b([1-5])\.(\d{1,2})\.(\d{1,2})\b/);if(r&&T().ACC[r[0]])e.acc=r[0];else if(r)e.accNo=r[0];
  r=q.match(/\beje\s*(1|2|3|4|5|uno|dos|tres|cuatro|cinco)\b/);if(r)e.eje={uno:1,dos:2,tres:3,cuatro:4,cinco:5}[r[1]]||+r[1];
  if(!e.eje)for(const [re,id] of EJEK)if(re.test(q)){e.eje=id;break}
  r=q.match(/\b([1-5]\.\d{1,2})\b(?!\.\d)/);
  if(r&&T().LN[r[1]]){e.linea=r[1];e.eje=+r[1].split('.')[0]}
  else if(/linea/.test(q)){for(const [re,ls] of LINEAK)if(re.test(q)){const con=ls.filter(l=>T().LIN[l]);e.linea=con[0]||ls[0];e.lineasAlt=ls.filter(l=>l!==e.linea);e.eje=+e.linea.split('.')[0];break}}
  for(const [k,v] of DEPS)if(q.includes(k)&&/secretaria|dependencia|que hace/.test(q)){e.dep=v;break}
  r=q.match(/\b(top|primeras|principales)?\s*(\d{1,2})\s*(acciones|actividades|principales|primeras|mejores|logros)/)||q.match(/\btop\s*(\d{1,2})/);
  if(r){const n=+(r[2]||r[1]);if(n>0&&n<=20)e.n=n}
  r=q.match(/\bmeta\s*(\d{2,3})\b/);if(r)e.meta=r[1];
  e.cifra=CIFRAS.find(c=>c[0].some(k=>q.includes(k)));
  e.temas=TEMAS.filter(([k])=>q.includes(k)).map(t=>t[1]);
  if(/cuant/.test(q)){if(/hombres/.test(q))e.grupo='hom';else if(/lgbt/.test(q)&&!/mesa/.test(q))e.grupo='lgbt';else if(/mujeres/.test(q)&&!e.cifra)e.grupo='muj'}
  return e}

/* ======================= INTENCIONES ======================= */
const INT=[
 ['redactar',[['redacta',10],['redactar',10],['texto',6],['parrafo',8],['comunicado',8],['mensaje',6],['concejo',8],['para presentar',6],['discurso',8]]],
 ['fuente',[['de donde salen',10],['fuente',8],['que datos',6],['fecha de corte',10],['corte',5],['actualizad',6]]],
 ['estimacion',[['como se cuentan',12],['como se estima',12],['participaciones',3]]],
 ['cifra',[['cuantos',3],['cuantas',3],['cuanto',2],['numero de',3],['cantidad de',3]]],
 ['saludo',[['hola',3],['buenos dias',3],['buenas',3],['saludos',3],['gracias',3],['que tal',2]]],
 ['ayuda',[['ayuda',4],['que puedes',4],['que sabes',4],['que preguntas',4],['como funciona',3],['quien eres',4],['que puedes responder',6],['que eres',3]]],
 ['informe',[['informe',4],['pdf',6],['descargar',3],['imprimir',3]]],
 ['metodologia',[['como se calcula',6],['metodologia',6],['formula',5],['calculo',4],['como se mide',6],['peso',3],['pesos',3]]],
 ['estructura',[['que es la politica',6],['estructura',5],['organizada',5],['cuantos ejes',10],['componentes',4],['objetivo de la politica',5]]],
 ['oportunidad',[['oportunidad',9],['rezag',9],['menor avance',7],['menor cumplimiento',7],['mas bajo',6],['por mejorar',7],['atrasad',7],['en proceso',5]]],
 ['mejores',[['mejor desempeno',7],['mejores',6],['mayor avance',6],['mas avanzad',6],['destacadas',4],['mayor cumplimiento',6],['al 100',8],['cien por ciento',5]]],
 ['recomendacion',[['recomiend',7],['recomendacion',7],['priorizar',7],['prioridad',6],['que hacer',5],['sugier',5],['siguientes pasos',6],['proximos pasos',6]]],
 ['poblacion',[['poblacion',6],['beneficiad',6],['beneficiari',6],['personas',2],['participaron',4],['participantes',4],['participaciones',4],['mujeres',2],['hombres',2],['alcanz',3],['se benefician',5]]],
 ['pdt',[['plan de desarrollo',7],['pdt',7],['meta de producto',7],['metas',4],['recursos',6],['presupuesto',6],['inversion',6],['dinero',5]]],
 ['dependencia',[['dependencia',9],['cada dependencia',12],['secretaria',4],['responsable',5],['quien ejecuta',6],['que hace la',4]]],
 ['semestre',[['semestre',7],['primer semestre',8],['segundo semestre',8]]],
 ['logros',[['logro',8],['resultados',4],['hitos',6],['que se logro',7],['avances destacados',6]]],
 ['actividades',[['actividad',4],['actividades',4],['cumplidas',3],['en avance',4],['siguen',3],['cuantas actividades',6]]],
 ['accion',[['accion ',4],['acciones',2],['ficha',4],['evidencia',3]]],
 ['eje',[['pesa',5],['eje',4],['ejes',4],['linea estrategica',6],['linea',3],['lineas',3]]],
 ['resumen',[['aporte',6],['implementacion',4],['como le fue',6],['resumen',6],['como va',5],['avance general',7],['avance de la politica',7],['estado',3],['balance',5],['cumplimiento',3],['avance',2],['general',2],['panorama',5],['gestionad',4]]]
];
function intencion(q,e){
  const sc={};INT.forEach(([id,kw])=>{sc[id]=kw.reduce((s,[k,w])=>s+(q.includes(k)?w:0),0)});
  if(e.acc||e.accNo)sc.accion+=6;
  if((e.eje||e.linea)&&!e.acc)sc.eje+=3;
  if(e.eje&&!e.acc&&/como va|como le va|avance de|cumplimiento de/.test(q))sc.eje+=4;
  if(e.dep)sc.dependencia+=7;
  if(e.temas.length&&/que se ha hecho|que se hizo|en que va|que hay de|que se hace|que acciones hay/.test(q))sc.buscar=(sc.buscar||0)+9;
  if(e.temas.length&&!sc.poblacion)sc.buscar=(sc.buscar||0)+4;
  if(/(busca|buscar|sobre|relacionad|tema de)/.test(q)&&e.temas.length)sc.buscar=(sc.buscar||0)+5;
  if(/que eje/.test(q)&&/(mayor|mejor|mas)/.test(q)){sc.eje+=8;sc.mejores=0}
  if(/que lineas/.test(q)&&/100/.test(q)){sc.lineas100=20}
  if(e.cifra&&sc.cifra>0)sc.cifra+=7;else sc.cifra=0;
  if(e.grupo&&sc.poblacion)sc.poblacion+=8;
  if(e.meta)sc.pdt+=6;
  if(e.dep&&/que hace/.test(q)){sc.dependencia+=6;sc.buscar=0}
  if(/consejo consultivo/.test(q)&&/que hace/.test(q)){sc.buscar=(sc.buscar||0)+10;sc.dependencia=0}
  let best=null,mx=0;Object.entries(sc).forEach(([k,v])=>{if(v>mx){mx=v;best=k}});
  return mx>=2?best:null}

/* ======================= COMPONENTES DE RESPUESTA ======================= */
const pct=(v,d=1)=>T().pct(v,d), fmt=(v,d=0)=>T().fmt(v,d);
const ejeCol=id=>T().EJES[id-1].c;
const kpis=arr=>`<div class="ia-kpis">${arr.map(([v,l])=>`<div><b>${v}</b><small>${l}</small></div>`).join('')}</div>`;
const barras=rows=>`<div class="ia-bars">${rows.map(([l,v,c,extra])=>`<div class="ia-bar"><span class="ia-bl">${l}</span><span class="ia-bt"><i style="width:${Math.max(2,Math.min(100,v))}%;background:${c}"></i></span><b>${pct(v,v%1?1:0)}</b>${extra?`<small>${extra}</small>`:''}</div>`).join('')}</div>`;
const nota=t=>`<p class="ia-nota"><i class="fa-solid fa-circle-info"></i> ${t}</p>`;
const CTX='<span class="ia-ctx">Vigencia 2026 · corte diciembre</span>';
const accCorto=a=>{const t=(T().ACC[a]&&T().ACC[a].an)||'';const s=t.charAt(0).toUpperCase()+t.slice(1);return s.length>78?s.slice(0,76).replace(/\s+\S*$/,'')+'…':s};
const accNom=a=>`${a} ${esc(accCorto(a))}`;
const linNom=l=>`${l} ${esc(T().LN[l][0])}`;
const visAct=()=>T().ACT.filter(T().VIS);

/* ======================= RESPUESTAS ======================= */
const H={
 saludo(){return {html:`<p>¡Hola! Soy <b>${NOMBRE}</b>, el asistente del tablero de la Política Pública de Equidad de Género de Tenjo. Puedo contarte el avance por eje, línea o acción, la participación de mujeres, hombres y personas LGBTIQA+, los logros, las dependencias y las metas del Plan de Desarrollo.</p>`,chips:['¿Cómo va la política en 2026?','¿Cuáles son los principales logros?','¿Cuál es la población beneficiada?']}},
 ayuda(){return {html:`<p>Soy <b>${NOMBRE}</b>. Respondo preguntas sobre el contenido del tablero calculando directamente con los datos de la matriz de seguimiento de la vigencia 2026. Puedes preguntarme, por ejemplo:</p><ul class="ia-ul">${PREGUNTAS.map(c=>`<li><b>${c[0]}:</b> ${esc(c[2][0])}</li>`).join('')}</ul>`,chips:[],todas:true}},
 resumen(){const t=T(),v=visAct(),cumplidas=v.filter(a=>a.c>=100).length,al100=t.ALL_ACC.filter(a=>a.c>=100).length;
  const ord=t.EJES.filter(x=>x.gest).sort((a,b)=>b.cumpl-a.cumpl);
  return {html:`${CTX}<p>En <b>2026</b> el plan de acción de la política alcanza un cumplimiento de <b>${pct(t.G_CUMPL)}</b>, con <b>${t.ALL_ACC.length}</b> de ${t.TOTAL_ACC} acciones gestionadas (${al100} al 100 %) y <b>${v.length}</b> actividades con avance, <b>${cumplidas}</b> ya cumplidas.</p>
   ${kpis([[pct(t.G_CUMPL),'cumplimiento'],[pct(t.G_APORTE),'aporte a la implementación total'],[String(t.ALL_ACC.length),'acciones gestionadas'],[fmt(t.POB.muj),'participaciones de mujeres']])}
   ${barras(t.EJES.map(x=>[esc(x.nombre),x.cumpl,x.c,x.gest?`${x.gest} acciones`:'sin actividades en 2026']))}
   <p>El eje con mayor cumplimiento es <b>${esc(ord[0].nombre)}</b> (${pct(ord[0].cumpl)}).</p>${nota('Los resultados se calculan con lo registrado en la matriz; algunas actividades ejecutadas aún no tienen cantidades reportadas.')}`,
   chips:['¿Cómo va el eje de salud con equidad?','¿Cuáles son los principales logros?','¿Cuál es la población beneficiada?'],ir:{label:'Ver resumen en el tablero',ruta:'inicio'}}},
 eje(e){const t=T();
  if(e.linea){const L=t.LIN[e.linea];const x=t.ejeDe(+e.linea.split('.')[0]);const alt=(e.lineasAlt||[]).filter(l=>t.LIN[l]);
   const altTxt=alt.length?`<p class="ia-sub">Línea relacionada: ${alt.map(l=>`${linNom(l)} (${pct(t.LIN[l].c)})`).join(' · ')}.</p>`:'';
   if(!L)return {html:`${CTX}<p>La línea estratégica <b>${linNom(e.linea)}</b> (${esc(x.nombre)}) no registra actividades en la matriz de 2026.</p><p class="ia-sub">${esc(t.LN[e.linea][1])}</p>${altTxt}`,chips:[`¿Cómo va el eje ${x.id}?`]};
   return {html:`${CTX}<p><b>Línea ${linNom(e.linea)}</b> · eje ${x.id} ${esc(x.nombre)}: cumplimiento de <b>${pct(L.c)}</b>, con ${L.acc.length} acción(es) gestionada(s) y ${L.nAct} actividades con avance.</p><p class="ia-sub">${esc(L.desc)}</p>
    ${barras(L.acc.map(a=>[accNom(a.a),a.c,x.c]))}${altTxt}`,
    chips:[`¿Cómo va el eje ${x.id}?`,'¿Cuáles son los principales logros?'],linea:e.linea,ir:{label:'Ver línea en el tablero',eje:x.id,ruta:'avance'}}}
  const id=e.eje;
  if(!id){const ord=t.EJES.filter(x=>x.gest).sort((a,b)=>b.cumpl-a.cumpl);const pm=t.EJES.slice().sort((a,b)=>b.peso-a.peso)[0];
   return {html:`${CTX}<p>Así va cada eje en <b>2026</b>. El de mayor cumplimiento es <b>${esc(ord[0].nombre)}</b> con <b>${pct(ord[0].cumpl)}</b>.</p>
    <p>El eje con mayor peso en la política es <b>${esc(pm.nombre)}</b> (${pct(pm.peso,1)}), con ${pm.acciones} acciones.</p>
    <table class="ia-tbl"><tr><th>Eje</th><th>Peso</th><th>Acciones</th><th>Cumpl.</th></tr>${t.EJES.map(x=>`<tr><td><span class="ia-dot" style="background:${x.c}"></span>${x.id}. ${esc(x.nombre)}</td><td>${pct(x.peso,1)}</td><td>${x.gest}/${x.acciones}</td><td><b>${x.gest?pct(x.cumpl):'—'}</b></td></tr>`).join('')}</table>`,
    chips:['Dame el avance de la línea estratégica 1.5','¿Cómo va el eje de vida libre de violencias?','¿Qué líneas están al 100 %?']}}
  const x=t.ejeDe(id);const lins=Object.values(t.LIN).filter(L=>L.e===id).sort((a,b)=>a.l.localeCompare(b.l,undefined,{numeric:true}));
  const todas=Object.keys(t.LN).filter(k=>+k.split('.')[0]===id);
  if(!x.gest)return {html:`${CTX}<p>El eje <b>${id} · ${esc(x.largo)}</b> no registra actividades en la matriz de 2026.</p><p class="ia-sub">Líneas del eje: ${todas.map(k=>linNom(k)).join(', ')}.</p>${nota('En 2024 este eje reportó talleres de nuevas masculinidades y de equidad de género; registrarlos también en 2026 aumentaría el aporte a la política.')}`,chips:['¿Qué recomiendas priorizar?']};
  return {html:`${CTX}<p><b>Eje ${id} · ${esc(x.largo)}</b>: cumplimiento de <b>${pct(x.cumpl)}</b>, con ${x.gest} de ${x.acciones} acciones gestionadas y ${x.nAct} actividades. Peso en la política: ${pct(x.peso,1)}; aporte a la implementación total: ${pct(x.aporte)}.</p>
   <p class="ia-sub">Líneas estratégicas con actividades (${lins.length} de ${todas.length}):</p>${barras(lins.map(L=>['L'+L.l+' '+esc(L.nom),L.c,x.c,`${L.acc.length} acción(es)`]))}`,
   chips:[`Logros del eje ${id}`,'¿Qué eje tiene mayor cumplimiento?'],ir:{label:'Ver en el tablero',eje:id,ruta:'avance'}}},
 lineas100(){const t=T();const L=Object.values(t.LIN).filter(l=>l.c>=100).sort((a,b)=>a.l.localeCompare(b.l,undefined,{numeric:true}));
  return {html:`${CTX}<p><b>${L.length}</b> líneas estratégicas tienen todas sus acciones gestionadas al 100 %:</p><ul class="ia-ul">${L.map(l=>`<li><span class="ia-dot" style="background:${ejeCol(l.e)}"></span><b>${linNom(l.l)}</b> · eje ${l.e} · ${l.acc.length} acción(es)</li>`).join('')}</ul>`,chips:['Dame las 5 acciones con mejor desempeño','¿Cuáles son los principales logros?']}},
 accion(e){const t=T();
  if(e.accNo&&!e.acc)return {html:`${CTX}<p>La acción <b>${esc(e.accNo)}</b> no registra actividades en la matriz de 2026. Puedes preguntarme por otra acción, por ejemplo la 1.6.1.</p>`,chips:['Dame las 5 acciones con mejor desempeño']};
  if(!e.acc)return H.eje(e);
  const a=t.ACC[e.acc];const x=t.ejeDe(a.e);
  return {html:`${CTX}<p><b>Acción ${e.acc}</b> · eje ${x.id} ${esc(x.nombre)} · línea ${linNom(a.l)} · cumplimiento <b>${pct(a.c)}</b>.</p><p class="ia-sub">${esc(a.an)}</p>
   <p class="ia-sub">Responsable(s): <b>${esc([...new Set(a.acts.map(z=>z.r))].join(', '))}</b></p><ul class="ia-acts">${a.acts.filter(t.VIS).map(z=>`<li><span>${esc(z.d)}</span><small>${esc(z.r)} · ${fmt(z.s1+z.s2)} de ${z.p==null?'—':fmt(z.p)} · <b>${pct(z.c,0)}</b> · ${t.estado(z.c)}</small>${(/evidencia|soporte/.test(e.q)&&z.ev)?`<small><i class="fa-solid fa-paperclip"></i> Evidencia: ${esc(z.ev)}</small>`:''}</li>`).join('')}</ul>`,
   chips:['Dame las 5 acciones con mejor desempeño',`Dame el avance de la línea estratégica ${a.l}`],linea:a.l}},
 oportunidad(e){const t=T();const id=e.eje;const n=e.n||5;
  const L=t.ALL_ACC.filter(a=>(!id||a.e===id)&&a.c<100).sort((a,b)=>a.c-b.c).slice(0,n);
  if(!L.length)return {html:`${CTX}<p>¡Buenas noticias! ${id?'En el eje '+id+' t':'T'}odas las acciones gestionadas están al 100 %.</p>`,chips:['¿Cuáles son los principales logros?']};
  return {html:`${CTX}<p>Estas son las acciones con mayor oportunidad de avance para el cierre de 2026${id?' en el eje '+id:''}. Varias ya tienen actividades ejecutadas que aún no registran cantidades en la matriz:</p>
   ${barras(L.map(a=>[accNom(a.a),a.c,ejeCol(a.e),`${a.acts.length} actividad(es) registradas`]))}
   ${nota('Al registrar en la matriz las cantidades ejecutadas (por ejemplo, las 2.272 personas de la campaña "Rompe el silencio" o las 47 empresas visitadas), su cumplimiento se actualizará en el tablero.')}`,
   chips:['¿Qué recomiendas priorizar?','¿Cuáles son los principales logros?'],ir:{label:'Ver acciones en el tablero',eje:id||0,ruta:'avance'}}},
 mejores(e){const t=T();const id=e.eje;const n=e.n||5;
  const L=t.ALL_ACC.filter(a=>(!id||a.e===id)&&a.c>0).sort((a,b)=>b.c-a.c||b.acts.filter(t.VIS).length-a.acts.filter(t.VIS).length).slice(0,n);
  const al100=t.ALL_ACC.filter(a=>(!id||a.e===id)&&a.c>=100).length;
  return {html:`${CTX}<p>${L.length===1?'La acción con mejor desempeño':'Las <b>'+L.length+'</b> acciones con mejor desempeño'}${id?' en el eje '+id:''}. En total, <b>${al100}</b> acciones están al 100 %.</p>${barras(L.map(a=>[accNom(a.a),a.c,ejeCol(a.e),`${a.acts.filter(t.VIS).length} actividad(es)`]))}`,
   chips:['¿Qué líneas están al 100 %?','¿Cuáles son los principales logros?']}},
 recomendacion(){const t=T();const items=[];
  items.push('<b>Registrar en la matriz las cantidades ejecutadas</b> de actividades que ya se realizaron pero no tienen cifras en los semestres: la campaña "Rompe el silencio" (2.272 personas), las visitas a 47 empresas, el Fondo de Emprendimiento para la Mujer y la participación en las JAC. Así su avance se verá reflejado.');
  items.push('<b>Reportar el segundo semestre de 2026</b>, en especial los cursos con la Universidad de los Andes y la Semana de la Eliminación de la Violencia contra la Mujer, que estaban en preparación.');
  items.push('<b>Programar actividades del eje de transformación cultural</b>: en 2024 se realizaron talleres de nuevas masculinidades y de equidad de género que pueden continuar en 2026.');
  items.push('<b>Completar la descripción</b> de tres filas de la matriz que tienen cantidades pero no dicen qué actividad corresponden (acciones 1.1.1 y 1.1.2).');
  items.push('<b>Sostener los programas de mayor alcance</b>: salud mental, educación menstrual, prevención del cáncer de seno y la estrategia "Desmontando etiquetas".');
  return {html:`${CTX}<p>Con base en los datos de 2026, sugiero priorizar:</p><ol class="ia-ul">${items.map(i=>`<li>${i}</li>`).join('')}</ol>${nota('Son sugerencias automáticas a partir de los datos del tablero; deben validarse con el equipo de la política.')}`,
   chips:['¿Qué acciones tienen mayor oportunidad de avance?','¿Cuál es la población beneficiada?']}},
 poblacion(e){const P=T().POB;
  if(e.grupo==='hom')return {html:`<p>En 2026 se registran <b>${fmt(P.hom)}</b> participaciones de hombres en las actividades de la política, el ${pct(P.hom/P.tot*100,0)} del total.</p><p class="ia-sub">Sobre todo en salud mental (622), "Desmontando etiquetas" (517), la campaña "Rompe el silencio" (497) y prevención de SPA y violencias (400).</p>`,chips:['¿Cuántas mujeres participaron en 2026?','¿Cuál es la población beneficiada?']};
  if(e.grupo==='lgbt')return {html:`<p>Se registran <b>${fmt(P.lgbt)}</b> personas LGBTIQA+ en el conversatorio "Hablemos de Salud e Inclusión", además de 4 mesas de trabajo con 9 participantes y una jornada de salud en el Día del Orgullo.</p>`,chips:['¿Qué acciones hay con la población LGBTIQA+?']};
  if(e.grupo==='muj')return {html:`<p>En 2026 se registran <b>${fmt(P.muj)}</b> participaciones de mujeres, el <b>${pct(P.muj/P.tot*100,0)}</b> del total.</p>${kpis(P.prog.slice().sort((a,b)=>b[2]-a[2]).slice(0,4).map(x=>[fmt(x[2]),esc(x[0])]))}${nota('Una misma mujer puede participar en varios programas.')}`,chips:['¿Cuántos hombres participaron?','¿Cómo se cuentan los participantes?'],ir:{label:'Ver población en el tablero',ruta:'poblacion'}};
  return {html:`<p>En 2026 la política registra <b>${fmt(P.tot)} participaciones</b> en sus programas: <b>${fmt(P.muj)}</b> de mujeres (${pct(P.muj/P.tot*100,0)}), ${fmt(P.hom)} de hombres y ${fmt(P.lgbt)} de personas LGBTIQA+.</p>
   ${kpis([[fmt(P.muj),'mujeres'],[fmt(P.hom),'hombres'],[fmt(P.lgbt),'LGBTIQA+'],['≈ '+fmt(P.mujeres),'mujeres en Tenjo']])}
   <p class="ia-sub">Programas con mayor alcance: ${P.prog.slice(0,4).map(x=>`${esc(x[0])} (${fmt(x[1])})`).join(', ')}.</p>${nota('Son participaciones: una misma persona puede estar en varios programas. La población de mujeres se estima en el 50 % de los 28.000 habitantes.')}`,
   chips:['¿Cuántas mujeres participaron en 2026?','¿Cómo se cuentan los participantes?'],ir:{label:'Ver población en el tablero',ruta:'poblacion'}}},
 estimacion(){const P=T().POB;return {html:`<p>Así se cuentan las cifras de población:</p><ol class="ia-ul"><li>Se toman las personas que la Secretaría de la Mujer reporta en cada actividad de la matriz 2026, separadas por mujeres, hombres y personas LGBTIQA+.</li><li>Se suman como <b>participaciones</b> (${fmt(P.tot)} en total), porque una misma persona puede asistir a varios programas.</li><li>La población de mujeres del municipio se estima en el 50 % de los cerca de 28.000 habitantes (≈ ${fmt(P.mujeres)}).</li></ol>`,chips:['¿Cuál es la población beneficiada?'],ir:{label:'Ver población en el tablero',ruta:'poblacion'}}},
 dependencia(e){const t=T();const fe=e.dep?0:(e.eje||0);const V=visAct().filter(a=>!fe||a.e===fe);
  const deps=[...new Set(V.map(a=>a.r))].map(d=>{const xs=V.filter(a=>a.r===d);return {d,n:xs.length,c:xs.reduce((s,a)=>s+a.c,0)/xs.length,xs}}).sort((a,b)=>b.n-a.n);
  if(e.dep){const d=deps.find(x=>x.d===e.dep);if(!d)return {html:`${CTX}<p>${esc(e.dep)} no registra actividades con avance en 2026.</p>`};
   return {html:`${CTX}<p><b>${esc(d.d)}</b>: ${d.n} actividades con avance y un cumplimiento promedio de <b>${pct(d.c)}</b>.</p><ul class="ia-acts">${d.xs.slice(0,8).map(x=>`<li><span>${esc(x.d)}</span><small>${x.cod} · ${pct(x.c,0)} · ${t.estado(x.c)}</small></li>`).join('')}</ul>${d.xs.length>8?`<p class="ia-sub">Y ${d.xs.length-8} actividades más en el tablero.</p>`:''}`,chips:['¿Qué dependencia tiene más actividades?'],ir:{label:'Ver dependencias',ruta:'dependencias'}}}
  return {html:`${CTX}<p>En la política participan <b>${deps.length}</b> dependencias con actividades en 2026. La que tiene más actividades con avance es <b>${esc(deps[0].d)}</b> (${deps[0].n}).</p><table class="ia-tbl"><tr><th>Dependencia</th><th>Activ.</th><th>Cumpl.</th></tr>${deps.map(d=>`<tr><td>${esc(d.d)}</td><td>${d.n}</td><td><b>${pct(d.c)}</b></td></tr>`).join('')}</table>`,
   chips:['¿Qué hace la Secretaría de la Mujer?','¿Qué metas del Plan de Desarrollo respaldan la política?'],ir:{label:'Ver dependencias',ruta:'dependencias'}}},
 semestre(){const t=T();const V=visAct();
  const r=t.EJES.map(x=>[x,V.filter(a=>a.e===x.id&&a.s1>0).length,V.filter(a=>a.e===x.id&&a.s2>0).length]);
  const t1=r.reduce((s,x)=>s+x[1],0),t2=r.reduce((s,x)=>s+x[2],0);
  return {html:`${CTX}<p>En <b>2026</b>, <b>${t1}</b> actividades reportan ejecución en el primer semestre y <b>${t2}</b> en el segundo.</p><table class="ia-tbl"><tr><th>Eje</th><th>Sem. 1</th><th>Sem. 2</th></tr>${r.map(([x,a,b])=>`<tr><td><span class="ia-dot" style="background:${x.c}"></span>${esc(x.nombre)}</td><td>${a}</td><td>${b}</td></tr>`).join('')}</table>${nota('La mayoría de actividades aún no registra la ejecución del segundo semestre en la matriz.')}`,chips:['¿Qué recomiendas priorizar?']}},
 actividades(e){const t=T();const id=e.eje;const V=visAct().filter(a=>!id||a.e===id);
  const c=V.filter(a=>a.c>=100),p=V.filter(a=>a.c<100);
  const wantP=/avance|pendiente|ejecucion|faltan|curso|siguen/.test(e.q);
  const lista=(wantP?p:c).slice(0,8);
  return {html:`${CTX}<p>En <b>2026</b>${id?' (eje '+id+' · '+esc(t.ejeDe(id).nombre)+')':''} hay <b>${V.length}</b> actividades con avance: <b>${c.length}</b> cumplidas y <b>${p.length}</b> en avance.</p>
   ${kpis([[String(c.length),'cumplidas'],[String(p.length),'en avance'],[pct(V.length?c.length/V.length*100:0,0),'cumplidas del total']])}
   ${lista.length?`<p class="ia-sub">${wantP?'Actividades en avance':'Algunas actividades cumplidas'}:</p><ul class="ia-acts">${lista.map(x=>`<li><span>${esc(x.d)}</span><small>${x.cod} · ${esc(x.r)} · <b>${pct(x.c,0)}</b></small></li>`).join('')}</ul>`:''}`,
   chips:[wantP?'¿Cuántas actividades están cumplidas?':'¿Qué actividades siguen en avance?','¿Cómo fue la ejecución por semestre?'],ir:{label:'Abrir el explorador',eje:id||0,ruta:'actividades'}}},
 logros(e){const t=T();const id=e.eje;let L=t.LOGROS.filter(l=>!id||l[0]===id);if(!L.length)L=t.LOGROS;
  return {html:`${CTX}<p>Principales logros de <b>2026</b>${id?' en el eje '+id+' · '+esc(t.ejeDe(id).nombre):''}:</p><ul class="ia-logros">${L.slice(0,e.n||6).map(l=>`<li><b style="color:${ejeCol(l[0])}">${esc(l[3])}</b> <small>${esc(l[4])}</small><span><b>${esc(l[5])}.</b> ${esc(l[6])}</span></li>`).join('')}</ul>`,
   chips:['Logros del eje de salud','Logros del eje de vida libre de violencias','Logros del eje 2'].filter(c=>!id||!c.includes(String(id))),ir:{label:'Ver logros',eje:id||0,ruta:'logros'}}},
 pdt(e){const M=T().METAS;
  if(e&&e.meta){const m=M.find(x=>x[0]===e.meta);if(m)return {html:`<p><b>Meta ${m[0]} del Plan de Desarrollo · ${esc(m[1])}:</b> ${esc(m[2])}.</p>`,chips:['¿Qué metas del Plan de Desarrollo respaldan la política?','¿Cuántos recursos tiene asociados la política?']};
   return {html:`<p>La meta ${esc(e.meta)} no está entre las metas destacadas del tablero. Las metas destacadas son: ${M.map(m=>m[0]).join(', ')}.</p>`}}
  return {html:`<p>La política se articula con <b>25 metas de producto</b> del Plan de Desarrollo Territorial, 15 de ellas del programa "Mujeres avanzando y progresando", con recursos asociados por cerca de <b>$3.827 millones</b> en el último reporte consolidado.</p><p class="ia-sub">Metas destacadas:</p><ul class="ia-ul">${M.map(m=>`<li><b>Meta ${m[0]} · ${esc(m[1])}:</b> ${esc(m[2])}</li>`).join('')}</ul>`,chips:['¿Qué dependencia tiene más actividades?'],ir:{label:'Ver Dependencias y PDT',ruta:'dependencias'}}},
 metodologia(){const t=T();return {html:`<p>Así se calcula el avance en el tablero:</p><ol class="ia-ul"><li><b>Actividad:</b> ejecución del semestre 1 + semestre 2 sobre lo programado, con un máximo de 100 %. Si no hay cantidad programada, la actividad cuenta como cumplida cuando registra ejecución.</li><li><b>Acción:</b> promedio de sus actividades.</li><li><b>Cumplimiento del plan:</b> promedio de las acciones gestionadas en 2026 (${t.ALL_ACC.length}).</li><li><b>Aporte a la implementación total:</b> suma del cumplimiento de las acciones gestionadas sobre las ${t.TOTAL_ACC} acciones de la política. Peso de cada eje, proporcional a su número de acciones: ${t.EJES.map(x=>`${esc(x.nombre)} ${pct(x.peso,2)}`).join(', ')}.</li></ol>`,chips:['¿Cuál es el aporte de 2026 a la implementación total?']}},
 estructura(){const t=T();return {html:`<p>La <b>Política Pública de Equidad de Género</b> de Tenjo se organiza en <b>5 ejes</b>, <b>26 líneas estratégicas</b> y <b>${t.TOTAL_ACC} acciones</b>:</p><ul class="ia-ul">${t.EJES.map(x=>`<li><span class="ia-dot" style="background:${x.c}"></span><b>Eje ${x.id} · ${esc(x.largo)}</b> · ${x.lineas} líneas · ${x.acciones} acciones · peso ${pct(x.peso,1)}</li>`).join('')}</ul><p>El tablero hace seguimiento a la vigencia 2026.</p>`,chips:['Dame el avance de la línea estratégica 1.5','¿Cómo se calcula el avance?']}},
 informe(){return {html:`<p>Puedo llevarte a la página de <b>Informes PDF</b>, donde eliges el eje y las secciones y descargas el informe de avance de 2026 en tamaño carta.</p>`,chips:['Redacta un texto con los resultados de 2026'],ir:{label:'Ir a Informes PDF',ruta:'informes'}}},
 fuente(){return {html:`<p>Los datos del tablero provienen de la <b>matriz de seguimiento de la Política Pública de Equidad de Género</b> del municipio de Tenjo y de su relación con el <b>Plan de Desarrollo Territorial</b>.</p><ul class="ia-ul"><li><b>Vigencia:</b> 2026.</li><li><b>Fecha de corte:</b> diciembre de 2026, según la última actualización de la matriz.</li><li><b>Población:</b> participantes reportados por la Secretaría de la Mujer en cada actividad.</li></ul>`,chips:['¿Cómo se calcula el avance?','¿Cómo se cuentan los participantes?']}},
 cifra(e){const c=e.cifra;if(!c)return null;
  return {html:`<div class="ia-big"><b>${esc(c[1])}</b><span>${esc(c[2])}</span></div><p class="ia-sub">${esc(c[3])}</p>`,chips:['¿Cuál es la población beneficiada?','¿Cuáles son los principales logros?']}},
 redactar(){const t=T();const v=visAct();const cumplidas=v.filter(a=>a.c>=100).length;const P=t.POB;
  const ord=t.EJES.filter(x=>x.gest).sort((a,b)=>b.cumpl-a.cumpl);const L=t.LOGROS.slice(0,5);
  const txt=`La Política Pública de Equidad de Género del municipio de Tenjo registra en la vigencia 2026 un cumplimiento del ${pct(t.G_CUMPL)} en su plan de acción, con ${t.ALL_ACC.length} acciones gestionadas y ${v.length} actividades con avance, ${cumplidas} de ellas cumplidas al 100 %. El eje con mayor desempeño es ${ord[0].nombre}, con ${pct(ord[0].cumpl)}. Entre los principales resultados se destacan: ${L.map(l=>`${l[5]} (${l[3]} ${l[4]})`).join('; ')}. En total, los programas de la política registran ${fmt(P.tot)} participaciones, ${fmt(P.muj)} de ellas de mujeres.`;
  return {html:`<p>Este es un texto listo para usar en informes, presentaciones o comunicaciones:</p><div class="ia-texto">${esc(txt)}</div>`,copiar:txt,chips:['¿Cuáles son los principales logros?','¿Cuál es la población beneficiada?']}},
 buscar(e){const t=T();const terms=e.temas.length?e.temas:e.q.split(' ').filter(w=>w.length>4);
  const puntaje=(a,ts)=>{const s=norm(a.d+' '+a.r+' '+a.an);return ts.filter(k=>s.includes(k)).length};
  const elegir=ts=>{const sc=t.ACT.map(a=>[a,puntaje(a,ts)]).filter(x=>x[1]>0);const mx=Math.max(0,...sc.map(x=>x[1]));return sc.filter(x=>x[1]===mx).map(x=>x[0])};
  let L=elegir(terms);
  const lg=t.LOGROS.filter(l=>terms.some(k=>norm(l.join(' ')).includes(k)));
  if(!L.length&&!lg.length)return null;
  return {html:`${CTX}${L.length?`<p>Encontré <b>${L.length}</b> actividad(es) relacionadas:</p><ul class="ia-acts">${L.slice(0,6).map(x=>`<li><span>${esc(x.d)}</span><small>${x.cod} · ${esc(x.r)}${x.c>0?` · <b>${pct(x.c,0)}</b>`:''}</small></li>`).join('')}</ul>`:''}${lg.length?`<p class="ia-sub">Logros relacionados: ${lg.slice(0,3).map(l=>`<b>${esc(l[5])}</b>: ${esc(l[3])} ${esc(l[4])}`).join('; ')}.</p>`:''}`,
   chips:['¿Cuál es la población beneficiada?','¿Cuáles son los principales logros?']}}
};

/* ======================= MOTOR ======================= */
let ctx={};
function responder(texto){
  const q=norm(texto);if(!q)return null;
  if(/ver todas las preguntas|todas las preguntas|lista de preguntas/.test(q))return {html:'<p>Estas son las preguntas que puedes hacerme. Toca cualquiera para enviarla:</p>',todas:true};
  const e=entidades(q);e.q=q;
  let it=intencion(q,e);
  if(!it&&(e.eje||e.acc||e.linea)&&ctx.it&&!['saludo','ayuda'].includes(ctx.it)){it=ctx.it;if(!e.eje&&ctx.eje&&!e.acc)e.eje=ctx.eje;if(!e.acc&&ctx.acc&&it==='accion')e.acc=ctx.acc}
  if(it==='accion'&&!e.acc&&ctx.acc&&/(esa|esta|la misma)/.test(q))e.acc=ctx.acc;
  let r=null;
  if(it&&H[it])r=H[it](e);
  if(!r&&(e.temas.length||q.split(' ').length>1))r=H.buscar(e);
  if(!r)return {html:`<p>No estoy seguro de haber entendido. Puedo responder sobre el avance por eje, línea o acción, las acciones destacadas, la participación de mujeres y hombres, los logros, las dependencias y las metas del Plan de Desarrollo.</p>`,chips:['¿Cómo va la política en 2026?','¿Cuáles son los principales logros?','Ver todas las preguntas']};
  ctx={it,eje:e.eje||ctx.eje,acc:e.acc||ctx.acc};
  r._it=it;return r}
window.incluResponder=responder;window.juaicoPreguntas=PREGUNTAS;

/* ======================= INTERFAZ ======================= */
function montar(){
  const fab=document.createElement('button');fab.className='ia-fab';fab.id='iaFab';fab.setAttribute('aria-label','Abrir el asistente '+NOMBRE);
  fab.innerHTML=`<span class="ia-fab-av"><span class="ia-sombra"></span><img class="ia-pj" src="assets/juaico-mini.webp?v=4" alt=""><i class="ia-star s1"></i><i class="ia-star s2"></i><i class="ia-star s3"></i></span><span class="ia-fab-txt"><b>Pregúntale a ${NOMBRE}</b><small>Asistente del tablero</small></span><span class="ia-burbuja">¡Hola! Soy ${NOMBRE} 👋</span>`;
  const pnl=document.createElement('section');pnl.className='ia-pnl';pnl.id='iaPnl';pnl.setAttribute('aria-label','Asistente '+NOMBRE);
  pnl.innerHTML=`<header class="ia-h"><img class="ia-h-pj" src="assets/juaico-mini.webp?v=4" alt=""><div><b>${NOMBRE}</b><small><span class="ia-on"></span>Asistente de la PP de Equidad de Género</small></div>
     <button class="ia-hb" id="iaWel" title="Ver bienvenida"><i class="fa-solid fa-hand-sparkles"></i></button><button class="ia-hb" id="iaLib" title="Preguntas sugeridas"><i class="fa-solid fa-lightbulb"></i></button><button class="ia-hb" id="iaClr" title="Nueva conversación"><i class="fa-solid fa-rotate-left"></i></button><button class="ia-hb" id="iaX" title="Cerrar"><i class="fa-solid fa-xmark"></i></button></header>
   <div class="ia-msgs" id="iaMsgs" aria-live="polite"></div>
   <div class="ia-lib" id="iaLibBox" hidden></div>
   <form class="ia-in" id="iaForm"><input id="iaQ" autocomplete="off" placeholder="Pregúntale a ${NOMBRE}… ej. avance de la acción 1.6.1" aria-label="Escribe tu pregunta"><button aria-label="Enviar"><i class="fa-solid fa-paper-plane"></i></button></form>
   <div class="ia-foot">Responde con los datos del tablero · no envía información a servidores</div>`;
  document.body.append(fab,pnl);
  const msgs=$('#iaMsgs');
  const abrir=()=>{pnl.classList.add('on');fab.classList.add('off');const jv=$('#jwVideo');if(jv){jv.pause();jv.muted=true}if(!msgs.children.length)bienvenida();vozBanner();setTimeout(()=>$('#iaQ').focus(),200)};
  const cerrar=()=>{pnl.classList.remove('on');fab.classList.remove('off');msgs.querySelectorAll('.ia-bvideo').forEach(v=>{v.pause();v.muted=true;bsUI(v)})};
  function bsUI(v){const b=v&&v.parentNode.querySelector('.ia-bsonido');if(!b)return;b.innerHTML=`<i class="fa-solid ${v.muted?'fa-volume-xmark':'fa-volume-high'}"></i>`;b.title=v.muted?'Activar sonido':'Silenciar';b.setAttribute('aria-label',b.title);b.classList.toggle('on',!v.muted)}
  function reproducir(v,sonido){v.muted=!sonido;const pr=v.play();if(pr&&pr.catch)pr.catch(()=>{if(!v.muted){v.muted=true;v.play().catch(()=>{})}bsUI(v)});bsUI(v)}
  function vozBanner(){const vs=msgs.querySelectorAll('.ia-bvideo'),v=vs[vs.length-1];if(!v)return;vs.forEach(o=>{if(o!==v){o.pause();o.muted=true;bsUI(o)}});v.loop=false;try{v.currentTime=0}catch(e){}reproducir(v,true)}
  // Al terminar el saludo con voz, el video sigue en silencio y en bucle
  msgs.addEventListener('ended',e=>{const v=e.target;if(v.classList&&v.classList.contains('ia-bvideo')){v.loop=true;reproducir(v,false)}},true);
  msgs.addEventListener('click',e=>{const b=e.target.closest('.ia-bsonido');if(!b)return;const v=b.parentNode.querySelector('.ia-bvideo');if(v.muted){if(v.loop){v.loop=false;try{v.currentTime=0}catch(err){}}reproducir(v,true)}else{v.muted=true;bsUI(v)}});
  fab.onclick=abrir;$('#iaX').onclick=cerrar;
  $('#iaClr').onclick=()=>{msgs.innerHTML='';ctx={};bienvenida();vozBanner()};
  $('#iaLib').onclick=()=>{const b=$('#iaLibBox');b.hidden=!b.hidden;if(!b.hidden)b.innerHTML=libHTML()};
  $('#iaLibBox').onclick=ev=>{const c=ev.target.closest('[data-q]');if(c){$('#iaLibBox').hidden=true;enviar(c.dataset.q)}};
  $('#iaForm').onsubmit=ev=>{ev.preventDefault();const v=$('#iaQ').value.trim();if(v){$('#iaQ').value='';enviar(v)}};
  msgs.onclick=ev=>{const c=ev.target.closest('[data-q]');if(c)return enviar(c.dataset.q);const cp=ev.target.closest('[data-copy]');if(cp){const t=cp.dataset.copy;const ok=()=>T().toast('Texto copiado');const alt=()=>{const ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();ok()};if(navigator.clipboard)navigator.clipboard.writeText(t).then(ok,alt);else alt();return}const g=ev.target.closest('[data-go]');if(g)irA(JSON.parse(g.dataset.go));const l=ev.target.closest('[data-lin]');if(l){const x=T().LIN[l.dataset.lin];if(x)T().modalLinea(x)}};
  addEventListener('keydown',ev=>{if(ev.key==='Escape'&&pnl.classList.contains('on')&&!document.querySelector('.modal.on'))cerrar()});
  document.querySelectorAll('[data-ia-open]').forEach(a=>a.addEventListener('click',ev=>{ev.preventDefault();abrir()}));
  /* ---- Ventana de bienvenida ---- */
  const wel=document.createElement('div');wel.className='jw';wel.id='jw';wel.setAttribute('role','dialog');wel.setAttribute('aria-modal','true');wel.setAttribute('aria-label','Bienvenida de '+NOMBRE);
  const estrellas=Array.from({length:22},(_,i)=>`<i style="left:${(i*37)%100}%;top:${(i*53)%62}%;animation-delay:${(i%7)*.45}s;transform:scale(${.6+(i%4)*.25})"></i>`).join('');
  wel.innerHTML=`<div class="jw-card">
     <div class="jw-arte"><video class="jw-video" id="jwVideo" src="assets/juaico-video.mp4?v=10" poster="assets/juaico-poster.jpg?v=10" muted loop playsinline preload="metadata" aria-label="${NOMBRE} caminando y saludando en el parque principal de Tenjo"></video><span class="jw-velo"></span><button class="jw-sonido" id="jwSonido" aria-label="Activar sonido" title="Activar sonido"><i class="fa-solid fa-volume-xmark"></i></button><span class="jw-escucha" id="jwEscucha"><i class="fa-solid fa-volume-high"></i> Escucha a JUAICO</span><img class="jw-pj-mini" src="assets/juaico-mini.webp?v=4" alt=""><span class="jw-badge"><i class="fa-solid fa-wand-magic-sparkles"></i> Asistente del tablero</span></div>
     <div class="jw-txt">
       <button class="jw-x" aria-label="Cerrar bienvenida"><i class="fa-solid fa-xmark"></i></button>
       <span class="jw-kick">Alcaldía de Tenjo · PP de Equidad de Género</span>
       <h2>¡Hola! Soy <span>${NOMBRE}</span> 👋</h2>
       <p class="jw-type" id="jwType"></p>
       <ul class="jw-list">
         <li style="--d:.2s"><i class="fa-solid fa-chart-line"></i>Te cuento el avance de cada eje, línea y acción</li>
         <li style="--d:.35s"><i class="fa-solid fa-people-group"></i>Te muestro la participación de mujeres y los logros</li>
         <li style="--d:.5s"><i class="fa-solid fa-lightbulb"></i>Te sugiero prioridades y redacto textos de resultados</li>
         <li style="--d:.65s"><i class="fa-solid fa-file-pdf"></i>Te llevo a los informes en PDF y a cada página del tablero</li>
       </ul>
       <div class="jw-btns"><button class="jw-b1" id="jwChat"><i class="fa-solid fa-comments"></i> Conversar con ${NOMBRE}</button><button class="jw-b2" id="jwTab"><i class="fa-solid fa-gauge-high"></i> Explorar el tablero</button></div>
       <label class="jw-no"><input type="checkbox" id="jwNo"> No volver a mostrar esta bienvenida</label>
     </div></div>`;
  document.body.appendChild(wel);
  const SALUDO='Soy el asistente de la Política Pública de Equidad de Género de Tenjo. Estoy aquí para ayudarte a entender el tablero: pregúntame lo que quieras sobre su avance y sus resultados.';
  let tTimer=null;
  function escribir(){const el=$('#jwType');el.textContent='';el.classList.add('cur');let i=0;clearInterval(tTimer);
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){el.textContent=SALUDO;el.classList.remove('cur');return}
    tTimer=setInterval(()=>{el.textContent=SALUDO.slice(0,++i);if(i>=SALUDO.length){clearInterval(tTimer);setTimeout(()=>el.classList.remove('cur'),1200)}},18)}
  function verBienvenida(){wel.classList.add('on');document.body.classList.add('jw-abierta');const v=$('#jwVideo');if(v&&!matchMedia('(prefers-reduced-motion: reduce)').matches){try{v.currentTime=0}catch(e){}const pr=v.play();if(pr&&pr.catch)pr.catch(()=>{})}setTimeout(escribir,450);setTimeout(()=>$('#jwChat').focus(),500)}
  function cerrarBienvenida(){wel.classList.remove('on');document.body.classList.remove('jw-abierta');clearInterval(tTimer);const v=$('#jwVideo');if(v){v.pause();v.muted=true;sonidoUI()}
    try{sessionStorage.setItem('jwVisto-gen','1');if($('#jwNo').checked)localStorage.setItem('jwNo-gen','1')}catch(e){}
    setTimeout(()=>{fab.classList.add('hola');setTimeout(()=>fab.classList.remove('hola'),6000)},500)}
  $('#jwChat').onclick=()=>{cerrarBienvenida();setTimeout(abrir,250)};
  function sonidoUI(){const v=$('#jwVideo'),b=$('#jwSonido');if(!v||!b)return;b.innerHTML=`<i class="fa-solid ${v.muted?'fa-volume-xmark':'fa-volume-high'}"></i>`;b.title=v.muted?'Activar sonido':'Silenciar';b.setAttribute('aria-label',b.title);b.classList.toggle('on',!v.muted);const t=$('#jwEscucha');if(t)t.classList.toggle('off',!v.muted)}
  $('#jwEscucha').onclick=()=>$('#jwSonido').click();
  $('#jwSonido').onclick=()=>{const v=$('#jwVideo');v.muted=!v.muted;if(v.paused){const pr=v.play();if(pr&&pr.catch)pr.catch(()=>{})}sonidoUI()};
  $('#jwTab').onclick=cerrarBienvenida;wel.querySelector('.jw-x').onclick=cerrarBienvenida;
  wel.onclick=ev=>{if(ev.target===wel)cerrarBienvenida()};
  addEventListener('keydown',ev=>{if(ev.key==='Escape'&&wel.classList.contains('on'))cerrarBienvenida()});
  $('#iaWel').onclick=()=>{cerrar();setTimeout(verBienvenida,200)};
  window.juaicoBienvenida=verBienvenida;
  let mostrar=true;try{mostrar=!sessionStorage.getItem('jwVisto-gen')&&localStorage.getItem('jwNo-gen')!=='1'}catch(e){}
  if(mostrar)setTimeout(verBienvenida,900);
  else try{if(!sessionStorage.getItem('iaHola')){setTimeout(()=>fab.classList.add('hola'),1800);setTimeout(()=>fab.classList.remove('hola'),9000);sessionStorage.setItem('iaHola','1')}}catch(e){}
  function libHTML(){return PREGUNTAS.map(([c,ic,qs])=>`<div class="ia-cat"><h6><i class="fa-solid ${ic}"></i>${c}</h6>${qs.map(q=>`<button data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>`).join('')}
  function bienvenida(){bot({html:`<div class="ia-banner"><video class="ia-bvideo" src="assets/juaico-video.mp4?v=10" poster="assets/juaico-poster.jpg?v=10" muted playsinline preload="auto" aria-label="${NOMBRE} saludando en Tenjo"></video><button class="ia-bsonido" aria-label="Activar sonido" title="Activar sonido"><i class="fa-solid fa-volume-xmark"></i></button></div><p>¡Hola! Soy <b>${NOMBRE}</b> 👋, el asistente del tablero de la Política Pública de Equidad de Género de Tenjo.</p><p>Pregúntame por el avance de un eje, línea o acción, por la participación de mujeres, los logros o las dependencias.</p>`,chips:['¿Cómo va la política en 2026?','¿Cómo va el eje de vida libre de violencias?','¿Cuáles son los principales logros?','¿Cuál es la población beneficiada?','Ver todas las preguntas']},true)}
  function user(t){const d=document.createElement('div');d.className='ia-m u';d.innerHTML=`<div class="ia-b">${esc(t)}</div>`;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight}
  function bot(r,inst){const d=document.createElement('div');d.className='ia-m b';
    const tools=`${r.ir?`<button class="ia-go" data-go='${esc(JSON.stringify(r.ir))}'><i class="fa-solid fa-arrow-up-right-from-square"></i>${esc(r.ir.label)}</button>`:''}${r.copiar?`<button class="ia-go" data-copy="${esc(r.copiar)}"><i class="fa-solid fa-copy"></i>Copiar texto</button>`:''}${r.linea?`<button class="ia-go" data-lin="${esc(r.linea)}"><i class="fa-solid fa-magnifying-glass-chart"></i>Ver detalle de la línea</button>`:''}`;
    d.innerHTML=`<img class="ia-av" src="assets/juaico-mini.webp?v=4" alt=""><div class="ia-b">${r.html}${r.todas?`<div class="ia-libin">${libHTML()}</div>`:''}${tools?`<div class="ia-tools">${tools}</div>`:''}${r.chips&&r.chips.length?`<div class="ia-chips">${r.chips.map(c=>`<button data-q="${esc(c)}">${esc(c)}</button>`).join('')}</div>`:''}</div>`;
    if(inst){msgs.appendChild(d);return}
    const t=document.createElement('div');t.className='ia-m b';t.innerHTML='<img class="ia-av" src="assets/juaico-mini.webp?v=4" alt=""><div class="ia-b ia-typing"><i></i><i></i><i></i></div>';msgs.appendChild(t);msgs.scrollTop=msgs.scrollHeight;
    setTimeout(()=>{t.replaceWith(d);d.classList.add('in');msgs.scrollTop=msgs.scrollHeight-d.offsetHeight-20},450+Math.random()*350)}
  function enviar(t){user(t);let r;try{r=responder(t)}catch(err){console.error(err);r={html:'<p>Tuve un problema al calcular esa respuesta. Intenta formularla de otra manera.</p>'}}bot(r)}
  function irA(o){if(o.eje!=null&&o.eje!==T().S.eje)T().setEje(o.eje);location.hash='#/'+o.ruta;if(innerWidth<760)cerrar()}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',montar);else montar();
})();
