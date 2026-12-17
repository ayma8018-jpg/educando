"use strict";
/* ===== English Zone: juegos, puntos positivos y bonificación en notas ===== */
agregarTrad(`No se guardaron tus puntos|Your points were not saved
Intentar de nuevo|Try again
Zona de inglés|English Zone
★ {#} puntos|★ {#} points
Elige el significado.|Choose the meaning.
El archivo no es un Excel .xlsx válido.|The file is not a valid .xlsx Excel file.
El archivo no es un Excel .xlsx válido. Si es .xls, ábrelo en Excel y guárdalo como .xlsx.|The file is not a valid .xlsx Excel file. If it is .xls, open it in Excel and save it as .xlsx.
Puntos de inglés|English points
Juegos y palabras de inglés|English games & words
Reto del día|Daily challenge
5 preguntas mezcladas, una vez al día. Suma hasta 5 puntos.|5 mixed questions, once a day. Earn up to 5 points.
Jugar el reto|Play the challenge
Reto hecho hoy: {#} de 5|Done today: {#} of 5
Palabra del día|Word of the day
Escuchar|Listen
Mis puntos del trimestre {w}|My points in term {w}
{#} puntos|{#} points
Nivel {}|Level: {}
Explorador|Explorer
Aventurero|Adventurer
Campeón|Champion
Maestro|Master
Te faltan {#} puntos para {}|{#} more points to reach {}
¡Llegaste al nivel más alto!|You reached the top level!
Meta de todo el curso|Whole-class goal
Llevan {#} de {#} puntos entre todos|{#} of {#} points together
Retos diarios hechos|Daily challenges done
Misiones completadas|Missions completed
Unidad {w}|Unit {w}
Recomendada para este trimestre|Recommended for this term
Escucha y elige|Listen and choose
Encuentra las parejas|Find the pairs
Escribe la palabra|Write the word
Ordena la frase|Put the sentence in order
Lee y completa|Read and complete
Ver las palabras de la unidad|See the words in this unit
Cada misión da hasta 10 puntos. Puedes repetirla cuantas veces quieras: solo cuenta tu mejor resultado, así que practicar nunca te baja puntos.|Each mission gives up to 10 points. Repeat it as many times as you like: only your best result counts, so practicing never lowers your points.
Vista del profesor: puedes jugar todas las misiones para conocerlas. No suma puntos.|Teacher view: you can play every mission to get to know it. It does not add points.
Grado de los juegos|Grade level of the games
Principiante|Beginner
Básico 1|Elementary 1
Básico 2|Elementary 2
Preintermedio 1|Pre-intermediate 1
Preintermedio 2|Pre-intermediate 2
Escucha y elige la respuesta.|Listen and choose the answer.
Escuchar otra vez|Listen again
No puedo oír: mostrar la palabra|I can’t listen: show the word
Escribe la palabra en inglés.|Write the word in English.
Toca las letras en orden.|Tap the letters in order.
Toca las palabras en orden.|Tap the words in order.
Encuentra cada palabra con su dibujo.|Match each word with its picture.
Completa la frase.|Complete the sentence.
Lee y responde.|Read and answer.
¿Cómo se dice en inglés?|How do you say it in English?
Comprobar|Check
Siguiente|Next
Ver mi resultado|See my result
¡Muy bien!|Well done!
Casi. La respuesta es:|Almost! The answer is:
{#} de {#}|{#} of {#}
Intentos: {#}|Tries: {#}
Carta cerrada|Hidden card
Borrar la última|Undo last
¡Misión perfecta!|Perfect mission!
¡Misión cumplida!|Mission accomplished!
¡Sigue practicando!|Keep practicing!
Ganaste {#} de {#} puntos|You earned {#} of {#} points
Tu mejor resultado en esta misión sigue siendo {#}.|Your best result in this mission is still {#}.
Jugar otra vez|Play again
Volver a las misiones|Back to the missions
Siguiente misión|Next mission
Vista previa: este resultado no se guarda.|Preview: this result is not saved.
Guardando puntos…|Saving points…
Puntos de inglés del curso {}|English points for class {}
Trimestre {w}. Los puntos salen de las misiones y los retos diarios de la Zona de inglés.|Term {w}. Points come from the missions and daily challenges in the English Zone.
Puntos|Points
Nivel|Level
Misiones|Missions
Retos diarios|Daily challenges
Minutos|Minutes
Última vez|Last time
Todavía no juega|Has not played yet
Usar los puntos en una nota|Use the points in a grade
Usar puntos de inglés|Use English points
4. Con los puntos de inglés|4. With English points
Convierte los puntos positivos de la Zona de inglés en una bonificación. Tú decides en qué materia y corte, cuánto vale y a quién se le suma. Nunca baja una nota.|Turn the positive points from the English Zone into a bonus. You decide which subject and period, how much it is worth and who gets it. It never lowers a grade.
Se suma a|Add it to
Puntos para la bonificación completa|Points for the full bonus
Bonificación máxima (hasta 1,0)|Maximum bonus (up to 1.0)
Nota hoy|Grade now
Bonificación|Bonus
Queda en|Result
La bonificación se suma al promedio del corte sin pasar de 5,0. Puedes cambiar la de cada alumno, o escribir 0 para quitarla. A quien no tenga nota, o tenga 0, se le suma cuando reciba una.|The bonus is added to the period average, up to 5.0. You can change it for each student, or type 0 to remove it. Students with no grade, or with 0, get it once they receive one.
Calcular de nuevo|Recalculate
Guardar bonificación|Save bonus
Bonificación guardada para {#} alumnos.|Bonus saved for {#} students.
La bonificación de {} debe estar entre 0 y 1.|The bonus for {} must be between 0 and 1.
Escribe un número de puntos mayor que 0.|Type a number of points greater than 0.
Incluye +{w} por puntos de inglés|Includes +{w} from English points
★ incluye puntos de inglés|★ includes English points
Descargar Excel de puntos|Download points Excel
Espera unos segundos antes de guardar otra misión.|Wait a few seconds before saving another mission.
Practicar en la Zona de inglés|Practice in the English Zone
Verde: incluye puntos de inglés.|Green: includes English points.
Este grado no tiene juegos todavía.|This grade has no games yet.`);
const NIV=[[0,"🌱","Explorador"],[40,"🚀","Aventurero"],[90,"🏆","Campeón"],[140,"👑","Maestro"]],nivel=p=>NIV.filter(n=>p>=n[0]).at(-1);
const MCER=g=>g<4?["A1","Principiante"]:g<6?["A2.1","Básico 1"]:g<8?["A2.2","Básico 2"]:g<10?["B1.1","Preintermedio 1"]:["B1.2","Preintermedio 2"];
const triHoy=()=>[1,2,3].find(n=>hoy()<=db.trim[n][1])||3;
const jueg=(u,tr)=>db.juegos.filter(x=>x.u===u&&x.t===tr),ptsU=(u,tr=ui.t)=>jueg(u,tr).reduce((s,x)=>s+x.p,0);
const gradoZ=()=>est()?grupo(ui.g)?.grado:ui.gz||ui.grado,unisZ=()=>UNI.filter(u=>u.g===gradoZ());
const unisM=()=>UMAT.filter(u=>u.b===banda(gradoZ())),EMO=new Map([...UNI,...UMAT].flatMap(u=>u.w.map(w=>[norm(w.en),w.e]))),uniPro=m=>({id:m.id,pro:1,en:m.ti,es:"",w:m.w.map(w=>({...w,s:w.s||"",e:EMO.get(norm(w.en))||""})),q:[],rq:[],r:""}),misPro=()=>db.mispro.filter(m=>est()?m.g.includes(ui.g):m.g.some(g=>puede("",g))),uniDe=id=>UNI.find(u=>u.id===id)||UMAT.find(u=>u.id===id)||(m=>m&&uniPro(m))(db.mispro.find(m=>m.id===id)),misDe=u=>u.pro?MISIONES.slice(0,u.w.filter(w=>w.s).length>2?4:3):MISIONES;
const puntaje=(m,tr=triHoy())=>est()?db.juegos.find(x=>x.u===ui.uid&&x.t===tr&&x.m===m)?.p:undefined;
const retoHoy=()=>"d"+hoy(),estrellas=p=>p==null?"☆☆☆":p>=10?"★★★":p>=7?"★★☆":p>=3?"★☆☆":"☆☆☆";
const mezcla=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* guardar una misión: en la demostración aquí mismo, en la versión pública lo decide el servidor */
let jugarR=async(m,p,s)=>{const u=ui.uid,tr=triHoy(),k=m==="d"?retoHoy():m,id=[u,tr,k].join("|"),x=db.juegos.find(x=>x.id===id),o={id,u,t:tr,m:k,p:Math.max(p,x?.p||0),n:(x?.n||0)+1,s:(x?.s||0)+s,f:new Date().toISOString()};ponJuego(o);guardar();return o};
const ponJuego=o=>{db.juegos=db.juegos.filter(x=>x.id!==o.id);db.juegos.push(o)};
const clasePts=()=>{const tr=triHoy(),al=alumnos();return db.clase||{p:al.reduce((s,u)=>s+ptsU(u.id,tr),0),n:al.length}};
/* ---------- voz ---------- */
const hayVoz="speechSynthesis"in window&&"SpeechSynthesisUtterance"in window;
const decir=s=>{if(!hayVoz)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(s),v=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));u.lang="en-US";u.rate=gradoZ()<4?.75:.9;u.voice=v.find(x=>/en.US/i.test(x.lang))||v[0]||null;speechSynthesis.speak(u)}catch{}};
const bVoz=(s,g)=>hayVoz?`<button type="button" class="voz${g?" g":""}" data-a="zDecir" data-id="${esc(s)}" aria-label="Escuchar">🔊</button>`:"";
/* ---------- palabra del día ---------- */
const palabraDia=()=>{const w=[...unisZ(),...unisM()].flatMap(u=>u.w);return w.length?w[Math.floor(new Date(hoy()+"T12:00")/864e5)%w.length]:null};
const tarjPalabra=()=>{const w=palabraDia();if(!w)return"";const r=puntaje(retoHoy());return`<section class="pdia"><div class="em" aria-hidden="true">${w.e}</div><div><span class="eye">${t("Palabra del día")}</span><h3 translate="no" lang="en">${esc(w.en)} ${bVoz(w.en)}</h3><p><span translate="no">${esc(w.es)} · <i lang="en">${esc(w.s)}.</i></span></p></div><div class="ac0"><b>★ ${ptsU(ui.uid,triHoy())} puntos</b><button type="button" class="btn" ${r==null?'data-a="zJugar" data-id="d"':'data-ir="zona"'}>${r==null?"Jugar el reto":"Practicar en la Zona de inglés"}</button></div></section>`};
const inicioZ=V.inicio;V.inicio=()=>est()?inicioZ().replace('<div class="cols">',()=>tarjPalabra()+'<div class="cols">'):inicioZ();
/* ---------- mapa de misiones ---------- */
const MVOZ=["p","🎤","Say it","Pronuncia y compárate"];
const bMis=(u,[k,e,n,d],no)=>{const x=puntaje(u.id+"-"+k),v=k==="p"&&x!=null?x*2:x;return`<button type="button" ${no?'data-a="zPermiso"':`data-a="zJugar" data-id="${u.id}-${k}"`}${no?' class="cer"':""}><span class="em" aria-hidden="true">${no?"🔒":e}</span><b translate="no" lang="en">${n}</b><small>${no?"Necesita permiso de tus padres":d}</small><span class="st" translate="no" aria-label="${x??0} / ${k==="p"?5:10}">${estrellas(v)}</span></button>`};
const tarjUni=(u,ojo,tag="",voz)=>`<section class="card uni"><div class="row"><div><span class="eye">${ojo}</span><h2 translate="no"><span lang="en">${esc(u.en)}</span> <small>${esc(u.es)}</small></h2></div>${tag}</div><div class="mis5${voz?" seis":""}">${misDe(u).map(k=>bMis(u,k)).join("")}${voz?bMis(u,MVOZ,est()&&!yo().voz):""}</div><details id="wd_${u.id}"><summary>Ver las palabras de la unidad</summary><div class="gls">${u.w.map(w=>`<div translate="no"><span class="em" aria-hidden="true">${w.e||"🔹"}</span><span><b lang="en">${esc(w.en)}</b><small>${esc(w.es)}</small></span>${bVoz(w.s?w.en+". "+w.s:w.en)}</div>`).join("")}</div></details></section>`;
V.zona=()=>{const e=est(),g=gradoZ(),us=unisZ(),tr=triHoy(),p=e?ptsU(ui.uid,tr):0,nv=nivel(p),sg=NIV.find(n=>n[0]>p),c=e&&clasePts(),r=puntaje(retoHoy()),mi=e?jueg(ui.uid,tr):[],lv=MCER(g),sel=e?"":`<div class="card row"><p style="margin:0;flex:1;min-width:220px">Vista del profesor: puedes jugar todas las misiones para conocerlas. No suma puntos.</p><label class="f">Grado de los juegos<select id="fgz">${[1,2,3,4,5,6,7,8,9,10,11].map(n=>opt(n,`${tx("Grado")} ${n}°`,g)).join("")}</select></label></div>`;
  if(!us.length)return sel+vacio("Este grado no tiene juegos todavía.");
  const mp=misPro(),tabs=[["g","Mi grado"],["m","En mis materias"],["p","De mi profesor"],...(g>9?[["s","Práctica Saber 11"]]:[])],tb=tabs.some(x=>x[0]===ui.zt)?ui.zt:"g";
  return sel+(e?`<section class="zh"><div><span class="eye">Mis puntos del trimestre ${tr}</span><div class="zp"><b>${p}</b><span>${nv[1]} <b>${t(nv[2])}</b></span></div><div class="bar" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="${sg?sg[0]:p||1}" aria-label="Puntos de inglés"><i style="width:${sg?Math.round((p-nv[0])/(sg[0]-nv[0])*100):100}%"></i></div><small>${sg?`Te faltan ${sg[0]-p} puntos para ${sg[2]}`:"¡Llegaste al nivel más alto!"}</small></div><dl><div><dt>Misiones completadas</dt><dd>${mi.filter(x=>x.m[0]!=="d").length}</dd></div><div><dt>Retos diarios hechos</dt><dd>${mi.filter(x=>x.m[0]==="d").length}</dd></div><div><dt>Meta de todo el curso</dt><dd>${Math.min(100,Math.round(c.p/Math.max(1,c.n*60)*100))} %</dd><dd class="s">Llevan ${c.p} de ${c.n*60} puntos entre todos</dd></div></dl></section>`:"")+
  `<section class="reto"><span class="em" aria-hidden="true">⚡</span><div><h2>Reto del día</h2><p>5 preguntas mezcladas, una vez al día. Suma hasta 5 puntos.</p></div>${r==null?`<button type="button" class="btn" data-a="zJugar" data-id="d">Jugar el reto</button>`:`<span class="tag k">Reto hecho hoy: ${r} de 5</span>`}</section>
  <p class="zl"><span class="tag d">${t("Grado")} ${g}°</span> <span class="tag">${lv[0]} · ${lv[1]}</span></p>
  <div class="seg" role="tablist">${tabs.map(x=>`<button type="button" role="tab" aria-selected="${tb===x[0]}" data-a="zTab" data-id="${x[0]}">${x[1]}</button>`).join("")}</div>
  ${tb==="g"?us.map(u=>tarjUni(u,`Unidad ${u.n}`,u.n===tr?'<span class="tag k">Recomendada para este trimestre</span>':"",1)).join(""):tb==="m"?unisM().map(u=>tarjUni(u,`${AREA[u.mt][0]} <span>${AREA[u.mt][1]}</span>`)).join(""):tb==="p"?mp.map(m=>tarjUni(uniPro(m),`<span translate="no">${esc(usu(m.u)?.n||"")}</span>`)).join("")||vacio(e?"Tu profesor todavía no ha creado misiones.":"Todavía no hay misiones para tus cursos. Créalas en «Crear misiones»."):vistaSaber()}
  <p><small>Cada misión da hasta 10 puntos. Puedes repetirla cuantas veces quieras: solo cuenta tu mejor resultado, así que practicar nunca te baja puntos.</small></p>`};
/* ---------- motor de juegos ---------- */
let J=null;
const opc=(r,o)=>mezcla([r,...o]),otras=(a,r,n)=>mezcla(a.filter(x=>x!==r)).slice(0,n);
const eti=w=>`${w.e||""} ${w.es}`.trim(),qOye=(u,w)=>({k:"op",tit:hayVoz?"Escucha y elige la respuesta.":"Elige el significado.",voz:w.en,ver:w.en,r:eti(w),o:opc(eti(w),otras(u.w.map(eti),eti(w),3))});
const qDice=(u,w)=>({k:"op",tit:"¿Cómo se dice en inglés?",gr:w.e,tex:w.es,di:w.en,en:1,r:w.en,o:opc(w.en,otras(u.w.map(x=>x.en),w.en,3))});
const qHueco=q=>({k:"op",tit:"Completa la frase.",tex:q.s.replace("___","_____"),ten:1,en:1,di:q.s.replace("___",q.o[0]),r:q.o[0],o:mezcla(q.o)});
const qLee=(u,q)=>({k:"op",tit:"Lee y responde.",lec:u.r,tex:q.s,ten:1,en:1,r:q.o[0],o:mezcla(q.o)});
function preguntas(m){if(m==="d"){const us=[...unisZ(),...unisM()],U=()=>us[Math.floor(Math.random()*us.length)],o=[],v=new Set;while(o.length<5){const u=U(),i=o.length,w=u.w[Math.floor(Math.random()*8)],q=u.q[Math.floor(Math.random()*5)],k=i<4?w.en:q.s;if(v.has(k))continue;v.add(k);o.push(i<2?qDice(u,w):i<4?qOye(u,w):qHueco(q))}return o}
  if(/^s\d-/.test(m))return qSaber(m);const[id,k]=m.split("-"),u=uniDe(id);if(k==="p")return mezcla(u.w).slice(0,5).map(w=>({k:"voz",w}));if(k==="a")return mezcla(u.w).slice(0,10).map((w,i)=>i%4===3?qDice(u,w):qOye(u,w));if(k==="c")return mezcla(u.w).slice(0,6).map(w=>({k:"let",w,r:w.en,let:mezcla(w.en.replaceAll(" ","").split("")),pon:[]}));
  if(k==="d")return mezcla(u.w.filter(w=>w.s)).slice(0,6).map(w=>{const p=w.s.split(" ");let o=mezcla(p);while(o.join(" ")===w.s)o=mezcla(p);return{k:"ord",w,r:w.s,let:o,pon:[]}});
  if(k==="e")return[...u.rq.map(q=>qLee(u,q)),...mezcla(u.q).map(qHueco)];return[]}
const nomM=m=>{if(m==="d")return"Reto del día";if(/^s\d-/.test(m))return nomS(m);const[id,k]=m.split("-"),u=uniDe(id),x=k==="p"?MVOZ:MISIONES.find(x=>x[0]===k);return`<span translate="no" lang="en">${x[1]} ${x[2]} · ${esc(u.en)}</span>`};
const vent=h=>{abrir(nomM(J.m),h);dlg.classList.add("jg")};
function verJ(){const q=J.qs[J.i];if(J.mem)return verMem();if(J.ex)return verEx();if(q.k==="voz")return verVoz();const f=q.fin,cab=`<div class="zb"><div class="bar"><i style="width:${J.i/J.qs.length*100}%"></i></div><small>${J.i+1} de ${J.qs.length}</small></div>`;let x="";
  if(q.k==="op")x=`<p class="zt">${q.tit}</p>${q.lec?`<div class="lec" translate="no" lang="en">${q.ex?"":bVoz(q.lec)}<p>${textoL(q.lec)}</p></div>`:""}${q.voz?`<div class="zo">${hayVoz?`${bVoz(q.voz,1)}${q.ve||f?`<b translate="no" lang="en">${esc(q.ver)}</b>`:`<button type="button" class="lnk" data-a="zVer">No puedo oír: mostrar la palabra</button>`}`:`<b translate="no" lang="en">${esc(q.ver)}</b>`}</div>`:""}${q.gr?`<div class="zg" aria-hidden="true">${q.gr}</div>`:""}${q.tex?`<h3 class="zq" translate="no"${q.ten?' lang="en"':""}>${esc(q.tex)}</h3>`:""}<div class="zops">${q.o.map((o,i)=>`<button type="button" translate="no"${q.en?' lang="en"':""} data-a="zOp" data-id="${i}" class="${f?o===q.r?"si":q.el===i?"no":"":""}"${f?" disabled":""}>${esc(o)}</button>`).join("")}</div>`;
  else{const L1=q.k==="let",escr=L1&&gradoZ()>=6,uso=new Set(q.pon),sep=L1?"":" ";let k=0;const letra=c=>c===" "?" ":q.pon[k]!=null?q.let[q.pon[k++]]:(k++,"_");
    x=`<p class="zt">${L1?escr?"Escribe la palabra en inglés.":"Toca las letras en orden.":"Toca las palabras en orden."}</p><div class="zg" aria-hidden="true">${q.w.e}</div><h3 class="zq" translate="no">${esc(q.w.es)}</h3>`;
    if(escr)x+=`<form data-f="zEsc" class="zf"><input name="p" id="zp" translate="no" lang="en" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="Escribe la palabra en inglés." value="${esc(q.esc)}"${f?" disabled":""}>${f?"":'<button class="btn">Comprobar</button>'}</form>`;
    else x+=`<div class="zr${L1?" l":""}" translate="no" lang="en">${L1?[...q.r].map(letra).map(c=>`<span>${esc(c)}</span>`).join(""):q.pon.map(i=>`<span>${esc(q.let[i])}</span>`).join("")||"<span>…</span>"}</div>${f?"":`<div class="zls" translate="no" lang="en">${q.let.map((c,i)=>`<button type="button" data-a="zPon" data-id="${i}"${uso.has(i)?" disabled":""}>${esc(c)}</button>`).join("")}</div><button type="button" class="lnk" data-a="zAtras"${q.pon.length?"":" disabled"}>Borrar la última</button>`}`}
  vent(cab+x+(f?`<div class="zres ${q.ok?"si":"no"}" role="status"><span><b>${q.ok?"¡Muy bien!":"Casi. La respuesta es:"}</b>${q.ok?"":` <span translate="no">${esc(q.r)}</span>`}</span><button type="button" class="btn" id="zsig" data-a="zSig">${J.i+1<J.qs.length?"Siguiente":"Ver mi resultado"}</button></div>`:""));
  if(f)$("#zsig").focus();else if($("#zp"))$("#zp").focus()}
const cierraQ=ok=>{const q=J.qs[J.i];if(q.fin)return;q.fin=1;q.ok=ok;if(ok)J.ok++;const d=q.di||q.voz||(q.k!=="op"&&q.r);if(d)decir(d);verJ()};
function verMem(){const M=J.mem;vent(`<div class="zb"><div class="bar"><i style="width:${M.ok.size/M.c.length*100}%"></i></div><small>Intentos: ${M.n}</small></div><p class="zt">Encuentra cada palabra con su dibujo.</p><div class="mem">${M.c.map((c,i)=>{const v=M.ok.has(i)||M.ab.includes(i);return`<button type="button" data-a="zCarta" data-id="${i}" class="${M.ok.has(i)?"si":v?"v":""}"${v?' translate="no" disabled':' aria-label="Carta cerrada"'}>${v?c.x:"?"}</button>`}).join("")}</div>`)}
async function finJ(){const m=J.m,n=J.qs.length,mx=m==="d"||m.endsWith("-p")?5:10,p=J.mem?Math.max(4,Math.min(10,10-Math.max(0,J.mem.n-Math.round(J.mem.c.length*.75)))):Math.round(J.ok/n*mx),s=Math.min(3600,Math.round((Date.now()-J.t0)/1000)),e=est(),an=puntaje(m==="d"?retoHoy():m);let o;
  if(e){vent('<p class="zt">Guardando puntos…</p>');try{o=await jugarR(m,p,s)}catch(er){J.fin=0;J.pd=1;return vent(`<div class="sc"><h2>No se guardaron tus puntos</h2><p>${esc(er.message)}</p></div><div class="ac"><button type="button" class="btn" data-a="zOtra">Intentar de nuevo</button></div>`)}pintar()}
  J.fin=1;if(J.ex)return verFinEx(p,e);const us=m==="d"?unisZ().flatMap(u=>MISIONES.map(k=>u.id+"-"+k[0])):/^s\d-/.test(m)?[1,2,3,4,5,6,7].map(n=>m.slice(0,3)+n):m.endsWith("-p")?[]:misDe(uniDe(m.split("-")[0])).map(k=>m.split("-")[0]+"-"+k[0]),sg=us[us.indexOf(m)+1];
  vent(`<div class="sc"><div class="zg" aria-hidden="true">${p>=mx?"🏆":p>=mx*.6?"🎉":"💪"}</div><h2>${p>=mx?"¡Misión perfecta!":p>=mx*.6?"¡Misión cumplida!":"¡Sigue practicando!"}</h2><p class="st g" translate="no">${estrellas(p*10/mx)}</p><p><b>Ganaste ${p} de ${mx} puntos</b></p>${e?an!=null&&an>p?`<p>Tu mejor resultado en esta misión sigue siendo ${an}.</p>`:"":"<p>Vista previa: este resultado no se guarda.</p>"}</div><div class="ac">${m==="d"&&e?"":`<button type="button" class="btn s" style="min-height:40px" data-a="zJugar" data-id="${m}">Jugar otra vez</button>`}${sg?`<button type="button" class="btn" data-a="zJugar" data-id="${sg}">Siguiente misión</button>`:""}<button type="button" class="btn${sg?" s":""}" style="min-height:40px" data-ir="zona">Volver a las misiones</button></div>`)}
Object.assign(A,{
zDecir(s){decir(s)},
zJugar(m){if(m==="d"&&puntaje(retoHoy())!=null)return ir("zona");if(J?.ex&&J.m===m&&!J.fin&&Date.now()<J.lim)return verEx();J={m,i:0,ok:0,t0:Date.now(),qs:preguntas(m)};if(m.endsWith("-b")){const u=uniDe(m.split("-")[0]),w=mezcla(u.w).slice(0,6);J.mem={n:0,ab:[],ok:new Set,c:mezcla(w.flatMap(x=>[{k:x.en,x:`<b lang="en">${esc(x.en)}</b>`,d:x.en},{k:x.en,x:x.e?`<span class="em">${x.e}</span><small>${esc(x.es)}</small>`:`<b>${esc(x.es)}</b>`}]))}}if(/^s\d-x$/.test(m))Object.assign(J,{ex:1,lim:Date.now()+36e5});verJ();const q=J.qs[0];if(q?.voz)decir(q.voz)},
zOtra(){return finJ()},
zVer(){J.qs[J.i].ve=1;verJ()},
zOp(i){const q=J.qs[J.i];q.el=+i;cierraQ(q.o[i]===q.r)},
zPon(i){const q=J.qs[J.i];if(q.fin||q.pon.includes(+i))return;q.pon.push(+i);if(q.pon.length===q.let.length){const s=q.pon.map(x=>q.let[x]).join(q.k==="let"?"":" ");return cierraQ(s===(q.k==="let"?q.r.replaceAll(" ",""):q.r))}verJ()},
zAtras(){J.qs[J.i].pon.pop();verJ()},
zSig(){if(++J.i<J.qs.length){verJ();const q=J.qs[J.i];if(q.voz)decir(q.voz)}else return finJ()},
zCarta(i){const M=J.mem;i=+i;if(M.ab.length>1||M.ab.includes(i)||M.ok.has(i))return;M.ab.push(i);if(M.c[i].d)decir(M.c[i].d);verMem();if(M.ab.length<2)return;M.n++;const[a,b]=M.ab,yo_=J;
  if(M.c[a].k===M.c[b].k){M.ok.add(a).add(b);M.ab=[];if(M.ok.size===M.c.length)return finJ();return verMem()}setTimeout(()=>{M.ab=[];if(J===yo_&&dlg.open&&dlg.classList.contains("jg"))verMem()},1100)},
bonif(){if(!matSel())return toast("Primero asigna materias a este curso.");const ks=CORTES.slice(0,4),k=ks.some(c=>String(c[0])===ui.corte)?ui.corte:String(ks.filter(c=>alumnos().some(u=>corteB(u.id,ui.g,ui.s,ui.t,c[0])!=null)).at(-1)?.[0]||1);
  abrir("Usar los puntos en una nota",`<form data-f="bonif"><p>Convierte los puntos positivos de la Zona de inglés en una bonificación. Tú decides en qué materia y corte, cuánto vale y a quién se le suma. Nunca baja una nota.</p><div class="fg">${cf("Materia",`<select name="s">${matsG().map(m=>opt(m.id,m.es,ui.s)).join("")}</select>`)}${cf("Se suma a",`<select name="k">${ks.map(c=>opt(c[0],c[1],k)).join("")}</select>`)}${cf("Puntos para la bonificación completa",'<input name="meta" type="number" min="1" max="500" value="80" required>')}${cf("Bonificación máxima (hasta 1,0)",'<input name="max" type="number" min="0.1" max="1" step="0.1" value="0.5" required>')}</div><div class="tw" id="btab" style="margin-top:16px"></div><p><small>La bonificación se suma al promedio del corte sin pasar de 5,0. Puedes cambiar la de cada alumno, o escribir 0 para quitarla. A quien no tenga nota, o tenga 0, se le suma cuando reciba una.</small></p>${ERR}<div class="ac"><button type="button" class="btn s" style="min-height:40px" data-a="bCalc">Calcular de nuevo</button><button class="btn">Guardar bonificación</button></div></form>`);dlg.classList.add("gr");tablaB(1)},
bCalc(){tablaB(0)},
async xlsPts(){const S=v=>({v,s:2}),c=v=>({v:v??"",s:3});await archivo(`Puntos de ingles ${ui.g} trimestre ${ui.t}.xlsx`,await XL.crear([{n:"Puntos",w:[6,40,10,16,12,14,12,22],fijo:"C4",f:[[{v:`Puntos de inglés · Curso ${ui.g} · Trimestre ${ui.t}`,s:1}],[],["N.º","Alumno","Puntos","Nivel","Misiones","Retos diarios","Minutos","Última vez"].map(S),...filasP().map((r,i)=>[c(i+1),c(r.u.n),{v:r.p,s:13},c(r.p?nivel(r.p)[2]:"Sin jugar"),{v:r.m,s:13},{v:r.d,s:13},{v:r.min,s:13},c(r.f&&fh(r.f))])]}]))}
});
F.zEsc=f=>{const q=J.qs[J.i];if(q.fin)return;q.esc=f.p.value.trim();if(!q.esc)return;cierraQ(norm(q.esc)===norm(q.r))};
/* ---------- profesor: puntos y bonificación ---------- */
const filasP=()=>alumnos().map(u=>{const x=jueg(u.id,ui.t);return{u,p:x.reduce((s,a)=>s+a.p,0),m:x.filter(a=>a.m[0]!=="d").length,d:x.filter(a=>a.m[0]==="d").length,min:Math.round(x.reduce((s,a)=>s+a.s,0)/60),f:x.map(a=>a.f).sort().at(-1)}});
V.puntos=()=>{const fs=filasP().sort((a,b)=>b.p-a.p);return`<div class="card"><div class="row"><h2>Puntos de inglés del curso ${esc(ui.g)}</h2><div class="row"><button type="button" class="btn s" style="min-height:40px" data-a="xlsPts">Descargar Excel de puntos</button><button type="button" class="btn" data-a="bonif">Usar los puntos en una nota</button></div></div><p class="m">Trimestre ${ui.t}. Los puntos salen de las misiones y los retos diarios de la Zona de inglés.</p>${fs.length?tabla(["Alumno","Puntos","Nivel","Misiones","Retos diarios","Minutos","Última vez"],fs.map(r=>[`<span translate="no">${esc(r.u.n)}</span>`,`<b>★ ${r.p}</b>`,r.p?`${nivel(r.p)[1]} ${t(nivel(r.p)[2])}`:"—",r.m,r.d,r.min,r.f?fh(r.f):"Todavía no juega"])):"<p>Este curso no tiene alumnos.</p>"}</div>`};
function tablaB(ini){const f=$("form[data-f=bonif]",dlg),s=f.s.value,k=f.k.value,M=+f.meta.value,x=+f.max.value;if(!(M>0)||!(x>0&&x<=1)){$(".err",f).textContent=M>0?"La bonificación de todos debe estar entre 0 y 1.":"Escribe un número de puntos mayor que 0.";return}$(".err",f).textContent="";
  const al=alumnos(),hay=ini&&al.some(u=>db.bono[lm(ui.g,s,ui.t,u.id,k)]);
  $("#btab",f).innerHTML=`<table><thead><tr>${["Alumno","Puntos","Nota hoy","Bonificación","Queda en"].map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${al.map(u=>{const p=ptsU(u.id),b=corteB(u.id,ui.g,s,ui.t,k),v=hay?db.bono[lm(ui.g,s,ui.t,u.id,k)]?.b||0:red(Math.min(1,p/M)*x);return`<tr data-b="${b??""}"><td translate="no">${esc(u.n)}</td><td>★ ${p}</td><td>${n1(b)}</td><td><input name="b_${u.id}" data-bo inputmode="decimal" value="${v}" aria-label="Bonificación, ${esc(u.n)}"></td><td><b>${n1(conBono(b,v))}</b></td></tr>`}).join("")}</tbody></table>`}
document.addEventListener("input",e=>{if(!("bo"in(e.target.dataset||{})))return;const tr=e.target.closest("tr"),b=tr.dataset.b===""?null:+tr.dataset.b,v=+e.target.value.replace(",",".");$("b",tr.cells[4]).textContent=n1(conBono(b,v>=0&&v<=1?v:0))});
document.addEventListener("change",e=>{if(e.target.id==="fgz"){ui.gz=+e.target.value;pintar()}else if(e.target.form?.dataset.f==="bonif"&&!("bo"in e.target.dataset))tablaB(["s","k"].includes(e.target.name))});
F.bonif=f=>{const s=f.s.value,k=f.k.value,o=[];for(const u of alumnos()){const v=String(f["b_"+u.id].value).trim().replace(",","."),n=v===""?0:+v;if(!(n>=0&&n<=1))return`La bonificación de ${u.n} debe estar entre 0 y 1.`;o.push([u,red(n)])}
  let c=0;for(const[u,b]of o){const i=lm(ui.g,s,ui.t,u.id,k);if(b){db.bono[i]={b,p:ptsU(u.id)};c++}else delete db.bono[i]}bit("Guardó bonificación de inglés");ui.s=s;ui.corte="0";ir("sabana");toast(`Bonificación guardada para ${c} alumnos.`)};
const planoZ=V.plano;V.plano=()=>planoZ()+`<div class="card"><h2>4. Con los puntos de inglés</h2><p class="m" style="margin-top:8px">Convierte los puntos positivos de la Zona de inglés en una bonificación. Tú decides en qué materia y corte, cuánto vale y a quién se le suma. Nunca baja una nota.</p><button type="button" class="btn" data-a="bonif">Usar puntos de inglés</button></div>`;
dlg.addEventListener("close",()=>{dlg.classList.remove("jg");if(hayVoz)try{speechSynthesis.cancel()}catch{}});
