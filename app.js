"use strict";
const KEY="educando-aula-v2",$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const leer=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
let db=SERVIDOR?{v:V_DATOS,...VACIO()}:leer(KEY);if(!db||db.v!==V_DATOS){if(db)try{localStorage.setItem(KEY+"-antes",JSON.stringify(db))}catch{}db=semilla()}
let ui=Object.assign({uid:"u1",vista:"inicio",grado:5,g:"502",t:3,mat:null,fecha:null,mes:null,salon:"",s:"",tabs:[],mod:"apr",fav:[],lat:true,corte:"0",fa:"",mesA:""},leer(KEY+"-ui"));
let guardar=()=>{try{localStorage.setItem(KEY,JSON.stringify(db));localStorage.setItem(KEY+"-ui",JSON.stringify(ui))}catch{}};
let desf=0;const reloj=()=>Date.now()+desf;
const uid=()=>"x"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const yo=()=>db.usuarios.find(u=>u.id===ui.uid)||db.usuarios[0];
const idiomaE=()=>{try{return localStorage.getItem("educando-idioma")}catch{return null}};
const L=()=>yo()?.lang||idiomaE()||"es";
db.bono??={};if(!SERVIDOR&&!db.m5){db.grupos.forEach(g=>g.modo==="ciclo"&&(g.modo="fijo"));db.m5=1}db.mispro??=SERVIDOR?[]:demoMis(db);db.juegos??=SERVIDOR?[]:semJuegos(db);
/* t: texto bilingüe en HTML · tx: texto plano */
const par=(es,en)=>!en||en===es||L()==="es"?esc(es):L()==="en"?esc(en):`<span class="bi"><span class="a">${esc(es)}</span><span class="b">${esc(en)}</span></span>`;
const t=es=>par(es,EN[es]),tx=es=>L()==="en"&&EN[es]||es;
const mat=id=>db.materias.find(m=>m.id===id),rec=id=>db.recursos.find(r=>r.id===id),grupo=id=>db.grupos.find(g=>g.id===id);
const nomMat=m=>m?par(m.es,m.en):"—",docente=(m,g=ui.g)=>{const a=m&&db.asig.find(a=>a.s===m.id&&a.g===g),u=a&&db.usuarios.find(u=>u.id===a.u);return u?esc(u.n):"Sin docente"};
const fecha=s=>{const d=new Date(s.length>10?s:s+"T12:00");const m=d.toLocaleDateString(L()==="en"?"en":"es",{month:"short"}).replace(".","");return L()==="en"?`${d.getDate()} ${m}`:`${d.getDate()} de ${m}`};
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const IC={casa:'<path d="M4 10.5 12 4l8 6.5V20h-5v-6H9v6H4z"/>',libro:'<path d="M12 6c-2-1.3-5-1.5-9-1.5V18c4 0 7 .2 9 1.5 2-1.3 5-1.5 9-1.5V4.500c-4 0-7 .2-9 1.500zM12 6v13.500"/>',tarea:'<rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9 5V3h6v2M9 13l2 2 4-4"/>',cal:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4M8 14h.01M12 14h.01M16 14h.01"/>',prog:'<path d="M4 4v16h16M9 16v-5M13 16V8M17 16v-7"/>',mas:'<path d="M12 5v14M5 12h14"/>',reloj:'<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3 2"/>',gente:'<circle cx="9" cy="8" r="3.500"/><path d="M3 20c0-4 2.500-6 6-6s6 2 6 6M16 5a3.500 3.500 0 0 1 0 6.500M18 14.500c2 .8 3 2.700 3 5.500"/>',conf:'<path d="M4 8h9M17 8h3M4 16h3M11 16h9"/><circle cx="15" cy="8" r="2"/><circle cx="9" cy="16" r="2"/>',info:'<circle cx="12" cy="12" r="8.500"/><path d="M12 11v5M12 8h.01"/>',est:'<path d="m12 4 2.500 5.200 5.500.8-4 4 1 5.700-5-2.700-5 2.700 1-5.700-4-4 5.500-.8z"/>',video:'<rect x="3.500" y="5" width="17" height="14" rx="2.500"/><path d="m10.500 9.500 4 2.500-4 2.500z"/>',fle:'<path d="M4 12h15M13 6l6 6-6 6"/>'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;

/* ---------- cálculos ---------- */
const jefe=()=>["admin","directivo"].includes(yo().rol),est=()=>yo().rol==="student";
const puede=(s,g)=>jefe()||(est()?yo().g.includes(g):db.asig.some(a=>a.u===yo().id&&a.g===g&&(!s||a.s===s)));
const misGrupos=()=>db.grupos.filter(g=>puede("",g.id));
const matsG=(g=ui.g)=>db.materias.filter(m=>m.g.includes(g)&&(est()||puede(m.id,g)));
const recsG=(g=ui.g,tr=ui.t)=>db.recursos.filter(r=>r.t===tr&&r.g.includes(g)&&puede(r.s,g));
const alumnos=(g=ui.g)=>db.usuarios.filter(u=>u.rol==="student"&&u.on&&u.g.includes(g)).sort((a,b)=>a.n.localeCompare(b.n,"es"));
const alumno=()=>est()?yo():null;
const entrega=(u,r)=>u&&db.entregas.find(e=>e.u===u.id&&e.r===r.id);
const pend=()=>recsG().filter(r=>abierto(r)&&!entrega(alumno(),r));
const prom=()=>{const a=recsG().map(r=>entrega(alumno(),r)).filter(e=>e&&e.nota!=null);return a.length?(a.reduce((s,e)=>s+e.nota,0)/a.length).toFixed(1):"—"};
const pct=rs=>rs.length?Math.round(rs.filter(r=>entrega(alumno(),r)).length/rs.length*100):0;
const SINC=["festivo","vacaciones","jornada"],lectivo=(d,g=ui.g)=>{if(d.getDay()%6===0||db.cal.no.includes(iso(d)))return false;const a=db.asis[g+"|"+iso(d)];return!(a&&!a.ef&&SINC.includes(a.tipo))};
/* día que le toca a cada día de la semana en un curso con días fijos: lunes = Día 1 … viernes = Día 5, salvo que el profesor lo cambie */
const diaSem=(g,w)=>((g?.dm?.[w-1]||w)-1)%CICLO()+1;
const CICLO=()=>db.cal.n||5,nDias=(g=ui.g)=>Array.from({length:grupo(g)?.modo==="semana"?5:CICLO()},(_,i)=>i+1);
function diaDe(s){ // día del ciclo (o de la semana) para el grupo actual
  const d=new Date(s+"T12:00");if(!lectivo(d))return 0;
  const G=grupo(ui.g);if(G?.modo==="semana")return d.getDay();if(G?.ex?.[s])return Math.min(G.ex[s],CICLO());const an=Object.keys(G?.anc||{}).filter(f=>f<=s).sort().at(-1);
  if(an){let n=0;for(const x=new Date(an+"T12:00");iso(x)<s;){x.setDate(x.getDate()+1);if(lectivo(x))n++}return(G.anc[an]-1+n)%CICLO()+1}
  if(G?.modo==="fijo")return diaSem(G,d.getDay());
  const r=new Date(db.cal.ref+"T12:00"),p=d>=r?1:-1;let n=0;
  for(const x=new Date(r);iso(x)!==s;){x.setDate(x.getDate()+p);if(lectivo(x))n+=p}
  const N=CICLO();return((db.cal.dia-1+n)%N+N)%N+1}
const SEM=["","Lunes","Martes","Miércoles","Jueves","Viernes"];
const nomDia=(d,corto)=>grupo(ui.g)?.modo==="semana"?par(corto?SEM[d].slice(0,3):SEM[d],corto?EN[SEM[d]].slice(0,3):EN[SEM[d]]):par("Día "+d,"Day "+d);
const clases=d=>db.bloques.filter(b=>b.g===ui.g&&b.t===ui.t&&b.d===d).sort((a,b)=>a.a.localeCompare(b.a));
const bit=m=>{db.bitacora.unshift({f:new Date().toISOString(),rol:yo().rol,m});db.bitacora.length=Math.min(db.bitacora.length,200)};

const opt=(v,l,s)=>`<option value="${esc(v)}"${String(v)===String(s)?" selected":""}>${esc(l)}</option>`;
/* ---------- piezas ---------- */
const vacio=m=>`<div class="empty">${t(m)}</div>`;
const tipoTag=r=>r.tipo==="abierta"?t("Actividad"):r.tipo==="quiz"?"Quiz":"Video";
const stats=()=>`<div class="stats">${[["libro",matsG().length,"Materias para explorar","#eff3e6;color:#24583f"],["tarea",pend().length,"Actividades pendientes","#fff0cd;color:#80601a"],["est",prom(),"Promedio / 5,0","#e8f1fb;color:#4a78a6"],["prog",pct(recsG())+"%","Actividades completadas","#f2e7f7;color:#82589a"]].map(s=>`<div><span class="ic" style="background:${s[3]}">${ic(s[0])}</span><div><b>${s[1]}</b><small>${t(s[2])}</small></div></div>`).join("")}</div>`;
const tarjeta=m=>{const rs=recsG().filter(r=>r.s===m.id),p=pct(rs);return`<article class="sub" data-n="${esc((m.es+" "+m.en).toLowerCase())}"><div class="band" style="background:${esc(m.c)}">${esc(m.ic||m.es.slice(0,2))}<em>${t("Trimestre")} ${ui.t}</em></div><div><h3>${nomMat(m)}</h3><div class="t"><small>${docente(m)}</small></div>${est()?`<div class="row"><small>${t("Mi avance")}</small><small>${p}%</small></div><div class="bar" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(m.es)}"><i style="width:${p}%"></i></div>`:""}<div class="row f"><small>${rs.length} ${t("recursos")}</small><button type="button" class="lnk" data-a="materia" data-id="${m.id}">${t("Entrar →")}</button></div></div></article>`};
const listaClases=d=>listaBl(d?clases(d):[]);
const listaBl=c=>{return c.length?c.map(b=>{const m=mat(b.s);return`<div class="cl"><time>${b.a}<br>${b.z}</time><i style="background:${esc(m?.c||"#ddd")}"></i><div><b>${nomMat(m)}</b><small>${t("Grupo")} ${esc(b.g)}</small></div></div>`}).join(""):`<p><small>${t("No hay clases este día.")}</small></p>`};
const tabla=(h,f)=>`<div class="tw"><table><thead><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr></thead><tbody>${f.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const hoyRef=()=>db.cal.ref;

/* ---------- vistas ---------- */
const V={};Object.assign(V,{
inicio(){const p=pend(),px=proxDia();
  return`<section class="hero"><div><span class="eye">${t("Aprende · Explora · Diviértete")}</span><h2><span class="l">${t("Grandes aventuras,")}</span><span class="l">${t("pequeños descubridores.")}</span></h2><p>${t("Soy Educando, tu amiguito Ofelista. Juntos vamos a ampliar nuestros conocimientos jugando.")}</p><button type="button" class="btn" data-ir="materias">${t("¡Vamos a aprender!")}${ic("fle")}</button></div>
  <div class="pic"><span class="bub u">${t("✦ La curiosidad nos une")}</span><img src="${CONFIG.mascota}" alt="Educando, un libro sonriente verde y dorado que saluda"><span class="bub d">${t("¡Tú puedes! ✨")}</span></div></section>${stats()}
  <div class="cols"><div><div class="row h"><h2>${t("Mis materias")}</h2><button type="button" class="lnk" data-ir="materias">${t("Ver todas ↗")}</button></div>${matsG().length?`<div class="subs">${matsG().slice(0,2).map(tarjeta).join("")}</div>`:vacio("Aún no hay materias en este grupo.")}
  <div class="row h" style="margin-top:28px"><h2>${t("Tu próxima misión")}</h2><small>${p.length} ${t("pendientes")}</small></div>${p.length?`<div class="mis">${p.slice(0,4).map(r=>`<div><span class="ic">${ic(r.tipo==="video"?"video":"tarea")}</span><div class="g"><b>${par(r.es,r.en)}</b><small>${esc(L()==="en"?mat(r.s)?.en:mat(r.s)?.es)} · ${fh(r.cierra)}</small></div><span class="tag a">${tipoTag(r)}</span><button type="button" class="btn s" data-a="abrir" data-id="${r.id}">${t("Comenzar")}</button></div>`).join("")}</div>`:vacio("¡Todo al día! No tienes pendientes aquí.")}</div>
  <div><div class="card"><div class="row"><h3>${t("Mi próximo día")}</h3>${px?`<span class="tag d">${nomDia(px.d)}</span>`:""}</div>${px?`<small>${cuando(px.f)}</small>${listaBl(px.b)}`:`<p><small>${t("Estamos en vacaciones.")}</small></p>${listaBl(blDe(ui.g,triHoy(),1))}`}<button type="button" class="lnk" data-ir="horario">${t("Ver mi calendario →")}</button></div>
  <div class="cons"><small>${t("UN CONSEJO DE EDUCANDO")}</small><h3>${t("¡Sigue tu propio ritmo!")}</h3><p>${t("Mira, pregunta y vuelve a intentarlo. Cada intento te enseña algo nuevo.")}</p><img src="${CONFIG.mascota}" alt=""></div></div></div>`},
materias(){const m=ui.mat&&matsG().find(m=>m.id===ui.mat);
  if(m){const rs=recsG().filter(r=>r.s===m.id);return`<button type="button" class="lnk" data-ir="materias">${t("← Todas las materias")}</button><div class="ban" style="background:${esc(m.c)}"><span class="eye">${esc(m.en)}</span><h2>${nomMat(m)}</h2><p>${docente(m)} · ${t("Trimestre")} ${ui.t} · ${t("Curso")} ${esc(ui.g)}</p></div>${rs.map(r=>tarjetaRec(r)).join("")||vacio("Aún no hay recursos en este trimestre.")}`}
  return`<input class="search" id="buscar" type="search" aria-label="Buscar materia" placeholder="${esc(tx("Buscar una materia…"))}">${matsG().length?`<div class="subs all">${matsG().map(tarjeta).join("")}</div>`:vacio("Aún no hay materias en este grupo.")}`},
horario(){const sel=ui.fecha||db.cal.ref,ms=ui.mes||sel.slice(0,7),[y,mo]=ms.split("-").map(Number),p=new Date(y,mo-1,1),n=new Date(y,mo,0).getDate(),d=diaDe(sel);let c="";
  ["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"].forEach(x=>c+=`<span>${t(x)}</span>`);c+="<i></i>".repeat((p.getDay()+6)%7);
  for(let i=1;i<=n;i++){const s=`${ms}-${String(i).padStart(2,"0")}`,k=diaDe(s);c+=`<button type="button" id="d${s}" data-a="dia" data-id="${s}" class="${k?"":"no"}${s===sel?" on":""}" aria-label="${s}, ${k?"Día "+k:"No lectivo"}">${i}<small>${k?nomDia(k,1):"—"}</small></button>`}
  const nm=p.toLocaleDateString(L()==="en"?"en":"es",{month:"long",year:"numeric"});
  return`<div class="note">${L()==="en"?`Timetable for class ${esc(ui.g)} · Term ${ui.t}`:`Horario del grupo ${esc(ui.g)} · Trimestre ${ui.t} · ${grupo(ui.g)?.modo==="semana"?"Lunes a viernes":`Días del ciclo 1 a ${CICLO()}`}`}</div><div class="cal"><div class="card"><div class="row"><button type="button" class="btn s" id="mant" data-a="mes" data-id="-1" aria-label="Mes anterior">←</button><h3>${nm[0].toUpperCase()+nm.slice(1)}</h3><button type="button" class="btn s" id="msig" data-a="mes" data-id="1" aria-label="Mes siguiente">→</button></div><div class="grid7">${c}</div></div>
  <div class="card"><span class="eye">${t("Tu horario")}</span><div class="row" style="margin-top:8px"><h2>${fecha(sel)}</h2>${d?`<span class="tag d">${nomDia(d)}</span>`:""}</div>${listaClases(d)}</div></div>`},
organizar(){const g=grupo(ui.g);if(!g)return`<div class="empty">Este grado aún no tiene grupos. Créalos en Usuarios y materias.</div>`;
  return`${formDias()}${formHor()}<div class="card"><div class="row"><div><span class="eye">Grado ${g.grado}° · Grupo ${esc(g.id)} · Trimestre ${ui.t}</span><h2 style="margin-top:8px">Ver y ajustar bloques</h2></div><button type="button" class="btn" data-a="editBlo">${ic("mas")}Agregar bloque</button></div><div class="row" style="justify-content:flex-start;align-items:flex-end"><label class="f">Modalidad del grupo<select id="modo">${opt("fijo","Días fijos: el profesor decide qué día es el lunes, el martes…",g.modo)}${opt("ciclo",`Rotativo, según el calendario: Día 1 a Día ${CICLO()}`,g.modo)}${opt("semana","Días de la semana: lunes a viernes",g.modo)}</select></label><button type="button" class="btn s" data-a="modo">Guardar modalidad</button></div><p class="m">Puedes pasar de días fijos a rotativo cuando quieras. Para usar lunes a viernes sin número de día, retira primero los bloques.</p></div>
  <div class="days">${nDias().map(d=>`<div><h3>${nomDia(d)}</h3>${clases(d).map(b=>`<div class="blk"><small>${b.a} – ${b.z}</small><b>${esc(mat(b.s)?.es)}</b><small>${docente(mat(b.s))}</small><button type="button" class="lnk" data-a="editBlo" data-id="${b.id}">Editar</button><button type="button" class="lnk" data-a="delBlo" data-id="${b.id}">Retirar</button></div>`).join("")||"<p><small>Sin bloques</small></p>"}</div>`).join("")}</div>`},
config(){const c=db.cal;return`<form class="card" data-f="cal"><h2 style="margin-bottom:14px">Calendario y días del ciclo</h2><p class="m">El número de días vale para todos los cursos. La fecha de referencia solo se usa en los cursos con modalidad rotativa; en los demás, cada profesor decide los días en Organizar horarios.</p><div class="fg"><label class="f">Fecha de referencia<input type="date" name="ref" required value="${c.ref}"></label><label class="f">Día de referencia<select name="dia">${[1,2,3,4,5,6].map(n=>opt(n,n,c.dia)).join("")}</select></label><label class="f">¿Cuántos días tiene el ciclo?<select name="n">${[2,3,4,5,6].map(n=>opt(n,`Día 1 a Día ${n}`,CICLO())).join("")}</select></label><label class="f w">Fechas no lectivas, separadas por comas (AAAA-MM-DD)<textarea name="no">${esc(c.no.join(","))}</textarea></label></div><p class="m" style="margin-top:14px">Los horarios se gestionan por grupo y trimestre desde Organizar horarios.</p><p class="err" role="alert"></p><div class="ac"><button class="btn">Guardar calendario demo</button></div></form>
  <div class="card"><h3 style="margin-bottom:12px">Datos de la demostración</h3><p class="m">Puedes descargar una copia y restaurar los ejemplos originales. La descarga no incluye cuentas reales.</p><button type="button" class="btn s" style="min-height:42px;margin-right:8px" data-a="json">Descargar copia JSON</button><button type="button" class="btn r" data-a="reset">Restablecer ejemplos</button></div>`},
proyecto(){const c=CONFIG;return`<div class="card pro"><div><span class="eye">Una idea que nos invita a descubrir</span><h2>Aprender jugando.<br>Crecer compartiendo.</h2><p><b>${esc(c.frase)}</b></p><p>Educando acompaña a los estudiantes en un aula virtual con materias, videos, retos y actividades. Un espacio pensado para explorar con curiosidad, practicar español e inglés y reconocer cada nuevo aprendizaje.</p><h3>Creadora del proyecto</h3><p><b>${esc(c.autora)}</b><br>${esc(c.perfilAutora)}</p><p class="m" style="color:var(--mut)">Proyecto para la comunidad del ${esc(c.colegioTexto)} Esta versión es una propuesta en desarrollo y no se presenta como plataforma oficial del colegio.</p><a href="${esc(c.colegioWeb)}" target="_blank" rel="noopener">Conoce la página institucional ↗</a></div><div><div class="esc"><img src="${c.escudo}" alt="Escudo original del colegio">Escudo original · Fuente: Red Académica</div><img src="${c.mascota}" alt="Educando saluda"></div></div>
  <div class="card dos"><h2 style="margin-bottom:12px">Qué puedes probar hoy</h2><p>Navegación adaptable; grados 1° a 11°; filtros por curso y trimestre; videos de YouTube; creación de cuestionarios de respuesta única, varias respuestas y respuesta corta; actividades abiertas con revisión docente; progreso, exportación CSV, historial y calendario rotativo. Los botones y las materias del horario cambian del español al inglés al pasar el cursor o usar el foco del teclado. En pantallas táctiles, ES / EN permite cambiar el idioma. Los botones ES / EN traducen la navegación, las materias y los mensajes principales; el contenido publicado conserva el idioma de su autor.</p><div class="note">Demostración local en el navegador: los perfiles no son cuentas seguras, las respuestas y claves de los cuestionarios no están protegidas y no hay sincronización entre dispositivos. Usa únicamente datos ficticios.</div><h3>Para habilitar el colegio en producción</h3><ul><li>Conectar autenticación escolar independiente y una base compartida con permisos por estudiante, docente y administrador.</li><li>Guardar y calificar los cuestionarios en el servidor; restringir las notas a cada estudiante y a sus docentes autorizados.</li><li>Cargar la matrícula, los horarios, las fechas de cada trimestre y la escala de evaluación oficial.</li><li>Configurar recuperación de acceso, copias de seguridad y publicación controlada de recursos.</li></ul><h3>Identidad visual</h3><p>El escudo original se conserva completo. La siguiente es una propuesta de acabado 3D para revisión, sin reemplazar la identidad oficial.</p><img src="${c.escudo3d}" width="200" alt="Propuesta de restauración del escudo en 3D"></div>`}
});
const tarjGrupos=f=>`<div class="gs">${misGrupos().map(g=>`<div><span class="eye">Grado ${g.grado}°</span><h3>${esc(g.id)}</h3><small>${f(g)}</small></div>`).join("")}</div>`;
/* ---------- ventanas ---------- */
const dlg=$("#dlg");
function abrir(tit,html){dlg.innerHTML=`<div class="dh"><h2 id="dlgt">${tit}</h2><button type="button" data-a="cerrar" aria-label="${tx("Cerrar")}">×</button></div><div class="db">${html}</div>`;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
const cerrar=()=>dlg.open&&dlg.close();
let tt;const toast=m=>{const e=$("#toast");e.textContent=tx(m);e.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>e.classList.remove("on"),3600)};
const ERR='<p class="err" role="alert"></p>',pie=(b)=>`${ERR}<div class="ac"><button class="btn">${b}</button></div>`;
const cf=(l,h,w)=>`<label class="f${w?" w":""}">${l}${h}</label>`;
const chk=(gs,sel)=>`<div class="ops">${gs.map(g=>`<label class="op"><input type="checkbox" name="g" value="${esc(g.id)}"${sel.includes(g.id)?" checked":""}>Grado ${g.grado}° · Grupo ${esc(g.id)}</label>`).join("")}</div>`;
let siConfirma=null;const confirmar=(tit,msg,b,fn)=>{siConfirma=fn;abrir(tit,`<p>${msg}</p><div class="ac"><button type="button" class="btn s" data-a="cerrar" style="min-height:40px">Cancelar</button><button type="button" class="btn r" data-a="si">${b}</button></div>`)};
const yt=u=>{const m=String(u||"").match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/);return m&&"https://www.youtube.com/watch?v="+m[1]};
const norm=s=>s.trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/\s+/g," ");
const lineas=s=>s.split("\n").map(x=>x.trim()).filter(Boolean);
const A={
menu(){$("#app").classList.toggle("menu")},cerrar,
si(){const f=siConfirma;cerrar();f&&f()},
materia(id){ui.vista="materias";ui.mat=id;pintar(1)},
abrir(id){return verRec(rec(id))},
dia(id){ui.fecha=id;pintar()},
mes(n){const[y,m]=(ui.mes||(ui.fecha||db.cal.ref).slice(0,7)).split("-").map(Number);ui.mes=iso(new Date(y,m-1+ +n,1)).slice(0,7);pintar()},
idioma(){const u=yo();abrir("Mi idioma / My language",`<p>Esta preferencia corresponde solo a <b>${esc(u.n)}</b>. No cambia el idioma de otros perfiles.</p><form data-f="idioma"><fieldset><legend>Idioma de mi interfaz / My interface language</legend>${[["es","Español"],["en","English"],["bi","Español con inglés al pasar el cursor / Spanish with English on hover"]].map(o=>`<label class="op"><input type="radio" name="l" value="${o[0]}"${u.lang===o[0]?" checked":""}>${o[1]}</label>`).join("")}</fieldset><p style="color:var(--mut)">En modo bilingüe puedes pasar el cursor o enfocar con el teclado los textos de la interfaz. En pantallas táctiles puedes elegir English aquí. Los recursos del docente conservan su idioma original; sus traducciones se muestran cuando el docente las agrega.</p><button class="btn">Guardar mi preferencia</button></form>`)},
editBlo(id){const b=db.bloques.find(b=>b.id===id)||{d:1,a:"07:00",z:"08:00"};if(!matsG().length)return toast("Primero asigna materias a este grupo.");
  abrir(id?"Editar bloque de horario":"Agregar bloque de horario",`<form data-f="blo" data-id="${id||""}"><p>Grupo <b>${esc(ui.g)}</b> · Trimestre <b>${ui.t}</b></p><div class="fg">${cf("Materia",`<select name="s">${matsG().map(m=>opt(m.id,m.es,b.s)).join("")}</select>`)}${cf("Día",`<select name="d">${nDias().map(n=>opt(n,grupo(ui.g).modo==="semana"?SEM[n]:"Día "+n,b.d)).join("")}</select>`)}${cf("Hora de inicio",`<input type="time" name="a" required value="${b.a}">`)}${cf("Hora de finalización",`<input type="time" name="z" required value="${b.z}">`)}</div>${pie("Guardar bloque")}</form>`)},
delBlo(id){const b=db.bloques.find(b=>b.id===id);confirmar("Retirar bloque",`Se retirará ${esc(mat(b.s)?.es)} (${b.a} – ${b.z}) del horario.`,"Retirar",()=>{db.bloques=db.bloques.filter(x=>x!==b);pintar();toast("Bloque retirado.")})},
modo(){const g=grupo(ui.g),v=$("#modo").value;if(v===g.modo)return toast("La modalidad ya está guardada.");if((v==="semana"||g.modo==="semana")&&db.bloques.some(b=>b.g===g.id))return toast("Retira primero los bloques de este grupo en los tres trimestres.");g.modo=v;pintar();toast("Modalidad guardada.")},
crearG(){abrir("Crear grupo",`<form data-f="gru"><div class="fg">${cf("Grado",`<select name="grado">${[1,2,3,4,5,6,7,8,9,10,11].map(n=>opt(n,n+"°",ui.grado)).join("")}</select>`)}${cf("Nombre del grupo",'<input name="id" required maxlength="12" placeholder="Ejemplo: 503">')}</div>${pie("Guardar grupo")}</form>`)},
reset(){confirmar("Restablecer ejemplos","Se borrarán todos los cambios guardados en este navegador y volverán los ejemplos originales. No se puede deshacer.","Restablecer ejemplos",()=>{db=semilla();ui={...ui,tabs:[],s:"",corte:"0",fa:"",mesA:"",uid:"u3",grado:5,g:"502",t:3,mat:null,fecha:null,mes:null,salon:"",s:"",tabs:[],mod:"apr",fav:[],lat:true,corte:"0",fa:"",mesA:""};pintar();toast("Ejemplos restablecidos.")})},
json(){bajar("educando-copia.json",JSON.stringify(db,null,2),"application/json")},
ayuda(){abrir(t("Educando te acompaña"),`<div class="hi"><img src="${CONFIG.mascota}" alt="Educando"><p>${t("Estoy contigo en todas las páginas. ¿Qué necesitas hacer?")}</p></div><div class="note">${t("Ayuda guiada disponible. La conversación libre con inteligencia artificial todavía no está conectada.")}</div><div class="hp">${[["pendientes","Ver mis pendientes"],["horario","Consultar mi horario"],["progreso","Ver mi progreso"]].map(b=>`<button type="button" class="btn s" style="min-height:42px" data-ir="${b[0]}">${t(b[1])}</button>`).join("")}</div><p>${t("Para preguntas sobre una actividad, consulta las instrucciones o pregunta a tu docente.")}</p>`)}
};
const csv=(n,f)=>bajar(n,"﻿"+f.map(r=>r.map(v=>{v=String(v??"");if(/^[=+\-@]/.test(v))v="'"+v;return`"${v.replace(/"/g,'""')}"`}).join(";")).join("\r\n"),"text/csv");
async function bajar(filename,txt,type){const data=new Blob([txt],{type});
  if(window.claude?.use){try{const d=await window.claude.use("downloads");if(!d)return toast("Las descargas no están disponibles en esta vista.");await d.save({filename,data})}catch{toast("No se completó la descarga.")}return}
  const a=document.createElement("a");a.href=URL.createObjectURL(data);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}

/* ---------- formularios ---------- */
const F={
idioma(f){yo().lang=f.l.value;cerrar();pintar();toast("Preferencia guardada.")},
blo(f){const d=new FormData(f),id=f.dataset.id,b={s:d.get("s"),d:+d.get("d"),a:d.get("a"),z:d.get("z")};if(b.a>=b.z)return"La hora final debe ser posterior a la inicial.";const c=clases(b.d).find(x=>x.id!==id&&x.a<b.z&&b.a<x.z);if(c)return`Se cruza con ${mat(c.s)?.es} (${c.a} – ${c.z}).`;
  const o=db.bloques.find(x=>x.id===id);if(o)Object.assign(o,b);else db.bloques.push({id:uid(),g:ui.g,t:ui.t,...b});cerrar();pintar();toast("Bloque guardado.")},
gru(f){const id=f.elements.id.value.trim();if(!id)return"Escribe el nombre del grupo.";if(grupo(id))return"Ese grupo ya existe.";const g={id,grado:+f.grado.value,modo:"fijo"};db.grupos.push(g);db.grupos.sort((a,b)=>a.grado-b.grado||a.id.localeCompare(b.id));ui.grado=g.grado;ui.g=id;cerrar();pintar();toast("Grupo creado.")},
cal(f){const no=f.no.value.split(/[,\s]+/).filter(Boolean);const mal=no.find(x=>!/^\d{4}-\d\d-\d\d$/.test(x)||isNaN(new Date(x+"T12:00")));if(mal)return`Revisa la fecha «${mal}». Usa AAAA-MM-DD.`;const d=new Date(f.ref.value+"T12:00");if(d.getDay()%6===0||no.includes(f.ref.value))return"La fecha de referencia debe ser un día lectivo.";if(+f.dia.value>+f.n.value)return"El día de referencia no puede ser mayor que los días del ciclo.";db.cal={ref:f.ref.value,dia:+f.dia.value,n:+f.n.value,no};ui.fecha=ui.mes=null;pintar();toast("Calendario guardado.")}
};

/* ---------- eventos ---------- */
document.addEventListener("click",e=>{
  if(e.target===dlg)return cerrar();
  const b=e.target.closest("[data-ir],[data-a],#ayuda");
  if(!b){if($("#app").classList.contains("menu")&&!e.target.closest("aside"))$("#app").classList.remove("menu");return}
  if(b.id==="ayuda")return A.ayuda();
  if(b.dataset.ir){ir(b.dataset.ir);return}
  return Promise.resolve(A[b.dataset.a](b.dataset.id,b)).catch(er=>toast(er.message||"No se pudo completar."))});
document.addEventListener("submit",async e=>{const f=e.target;if(!f.dataset.f)return;e.preventDefault();const p=$(".err",f);let m;try{m=await F[f.dataset.f](f)}catch(er){m=er.message||"No se pudo guardar."}if(p){p.textContent=typeof m==="string"?m:"";if(p.textContent)p.scrollIntoView({block:"nearest"})}});
document.addEventListener("input",e=>{if(e.target.id==="buscar"){const q=norm(e.target.value);$$(".sub").forEach(s=>s.hidden=!norm(s.dataset.n).includes(q))}});
