"use strict";
/* ===== Entrenamiento Saber: módulo aparte, en español con inglés al pasar el cursor ===== */
agregarTrad(`Entrenamiento Saber|Saber training
Preguntas y simulacros|Questions & mock tests
Resultados del curso|Class results
Puntos Saber|Saber points
✎ {#} puntos|✎ {#} points
Modelo oficial vigente: definitivas trimestral|Current official model: term final grades
Usar puntos positivos|Use positive points
Incluye +{w} por puntos positivos|Includes +{w} from positive points
★ incluye puntos positivos|★ includes positive points
Verde: incluye puntos positivos.|Green: includes positive points.
4. Con los puntos positivos|4. With positive points
Convierte los puntos de la Zona de inglés y del Entrenamiento Saber en una bonificación. Tú decides en qué materia y corte, cuánto vale y a quién se le suma. Nunca baja una nota.|Turn the points from the English Zone and Saber training into a bonus. You decide which subject and period, how much it is worth and who gets it. It never lowers a grade.
Convierte los puntos positivos en una bonificación. Tú decides en qué materia y corte, cuánto vale y a quién se le suma. Nunca baja una nota.|Turn positive points into a bonus. You decide which subject and period, how much it is worth and who gets it. It never lowers a grade.
Qué puntos usar|Which points to use
Los dos sumados|Both added together
Prepárate para la prueba Saber 11|Get ready for the Saber 11 test
Practica las cinco áreas con preguntas originales y mira la explicación de cada respuesta. El texto está en español; pasa el cursor por encima para verlo en inglés. Es una práctica: no equivale al puntaje oficial del Icfes.|Practice the five areas with original questions and see an explanation for each answer. Hover over the text to see it in Spanish. It is practice: it does not equal the official Icfes score.
Ver todo en inglés|Show everything in English
Ver todo en español|Show everything in Spanish
Mis puntos Saber del trimestre {w}|My Saber points in term {w}
Simulacro general|General mock test
25 preguntas de las cinco áreas · 50 minutos · las respuestas se ven al final|25 questions from the five areas · 50 minutes · answers shown at the end
Empezar simulacro|Start mock test
Continuar|Continue
Entrenamiento {#}|Training {#}
Entrenar|Train
Repetir|Repeat
Sin empezar|Not started
Mejor resultado: {#} %|Best result: {#}%
{#} preguntas|{#} questions
Parte {#}|Part {#}
Parte {#}: {}|Part {#}: {}
Prueba de inglés completa|Full English test
45 preguntas · 60 minutos · las respuestas se ven al final|45 questions · 60 minutes · answers shown at the end
Examen {#}|Test {#}
Palabras y descripciones|Words and descriptions
Avisos|Notices
Conversaciones|Conversations
Texto para completar|Text to complete
Lectura|Reading
Lectura con inferencia|Reading with inference
Gramática y vocabulario|Grammar and vocabulary
Une cada descripción con la palabra correcta.|Match each description with the correct word.
¿Dónde puedes ver este aviso?|Where can you see this notice?
Elige la respuesta que completa la conversación.|Choose the answer that completes the conversation.
Elige la palabra correcta para el espacio señalado.|Choose the correct word for the marked space.
Lee el texto y responde.|Read the text and answer.
Lee el texto y responde. Piensa en la intención del autor.|Read the text and answer. Think about the author’s intention.
Pregunta {#} de {#}|Question {#} of {#}
← Volver al entrenamiento|← Back to training
Anterior|Previous
Entregar simulacro|Submit mock test
Te faltan {#} preguntas sin responder. Pulsa otra vez para entregar así.|You have {#} unanswered questions. Press again to submit anyway.
Te falta 1 pregunta sin responder. Pulsa otra vez para entregar así.|You have 1 unanswered question. Press again to submit anyway.
Respuesta correcta|Correct answer
Respuesta incorrecta|Incorrect answer
Por qué|Why
Ver resultado|View result
Resultado|Result
{#} de {#} respuestas correctas|{#} of {#} correct answers
Sumas {#} de 10 puntos Saber.|You earn {#} of 10 Saber points.
Tu mejor resultado sigue siendo {#} de 10.|Your best result is still {#} of 10.
Vista del profesor: este resultado no se guarda.|Teacher view: this result is not saved.
Se acabó el tiempo.|Time is up.
Área|Area
Correctas|Correct
Revisión de respuestas|Answer review
Tu respuesta: {}|Your answer: {}
Tu respuesta:|Your answer:
Sin responder|Not answered
Vista del profesor: puedes resolver todo para conocerlo. No suma puntos.|Teacher view: you can answer everything to get to know it. It does not add points.
Está pensado para 10.° y 11.°. Puedes abrirlo también para este curso.|It is designed for grades 10 and 11. You can also open it for this class.
Abrir el entrenamiento para el curso {}|Open the training for class {}
Entrenamiento abierto para el curso {}.|Training opened for class {}.
Entrenamiento cerrado para el curso {}.|Training closed for class {}.
Este curso no tiene abierto el entrenamiento. Ábrelo en «Preguntas y simulacros».|This class does not have the training open. Open it in “Questions & mock tests”.
Resultados Saber del curso {}|Saber results for class {}
Trimestre {w}. Cada área muestra el promedio de los mejores resultados del alumno.|Term {w}. Each area shows the average of the student’s best results.
Simulacros|Mock tests
Promedio del curso|Class average
Descargar Excel de resultados|Download results Excel`);
const H=(a,c="")=>a[0]===a[1]?`<span class="${c}">${esc(a[0])}</span>`:`<span class="bx ${c}"><span class="a" lang="es">${esc(a[0])}</span><span class="b" lang="en">${esc(a[1])}</span></span>`;
const iconA={l:"libro",m:"prog",s:"gente",n:"est",i:"info"},pctS=m=>{const p=puntaje(m);return p==null?null:p*10};
let S=null,enS=null;const verEn=()=>enS??L()==="en";
/* preguntas: del banco propio (bilingüe) y de la prueba de inglés */
const deIng=(s,n)=>SIMULACROS[s][n].map(q=>({a:"i",parte:n,T:q.lec?[q.lec,q.lec]:null,p:q.p?[q.p,q.p]:null,o:q.o.map(x=>[x,x]),r:q.r,fijo:n===1})),lista=q=>({...q,r:q.r??q.o[0][0],o:q.fijo?q.o:mezcla(q.o)});
function armar(id){if(id==="sx1"){const o=[];for(const a of"lmsn"){const b=[...BANCO[a+1],...BANCO[a+2]];let x=mezcla(b).slice(0,5);if(a==="l")x=b.filter(q=>x.includes(q));o.push(...x)}const s=Math.random()<.5?0:1;for(const n of[2,3,4,5,7])o.push(mezcla(deIng(s,n))[0]);return o.map(lista)}
  if(/^s[12]-/.test(id)){const s=id[1]-1;return(id[3]==="x"?[1,2,3,4,5,6,7]:[+id[3]]).flatMap(n=>deIng(s,n)).map(lista)}return BANCO[id.slice(1)].map(lista)}
const nomE=id=>id==="sx1"?"Simulacro general":/^s[12]-x/.test(id)?`<span>Prueba de inglés completa</span> · <span>Examen ${id[1]}</span>`:/^s[12]-/.test(id)?`<span>${H(AREAS_S.i)}</span> · <span>Parte ${id[3]}: ${PARTES[id[3]][0]}</span>`:`<span translate="no">${H(AREAS_S[id[1]])}</span> · <span>Entrenamiento ${id[2]}</span>`;
const botE=()=>`<button type="button" class="btn s" data-a="sEn">${verEn()?"Ver todo en español":"Ver todo en inglés"}</button>`,marS=h=>`<div class="sbr${verEn()?" ens":""}">${h}</div>`;
const mmss=()=>{const s=Math.max(0,Math.ceil((S.lim-Date.now())/1e3));return`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`};
V.saber=()=>{const e=est(),g=ui.g;if(e&&!abreS(g))return vacio("Aún no hay recursos en este trimestre.");if(S&&S.ver)return marS(S.fin?finS():pregS());
  const fila=(id,n,tx)=>{const p=pctS(id),sg=S&&!S.fin&&S.id===id;return`<div class="sf"><div><b>${n}</b><small>${tx}</small></div><span class="tag ${p==null?"off":p>=70?"k":"a"}">${p==null?"Sin empezar":`Mejor resultado: ${p} %`}</span><button type="button" class="btn s" data-a="sIni" data-id="${id}">${sg?"Continuar":p==null?"Entrenar":"Repetir"}</button></div>`};
  const sg=S&&!S.fin&&S.id==="sx1";
  return marS(`${e?"":`<div class="card"><p style="margin:0">Vista del profesor: puedes resolver todo para conocerlo. No suma puntos.</p>${grupo(g)?.grado>9?"":`<p style="margin:12px 0 8px">Está pensado para 10.° y 11.°. Puedes abrirlo también para este curso.</p><label class="op" style="margin:0"><input type="checkbox" id="sabre"${grupo(g)?.saber?" checked":""}>Abrir el entrenamiento para el curso ${esc(g)}</label>`}</div>`}
  <section class="card"><div class="row"><h2>Prepárate para la prueba Saber 11</h2>${botE()}</div><p class="m">Practica las cinco áreas con preguntas originales y mira la explicación de cada respuesta. El texto está en español; pasa el cursor por encima para verlo en inglés. Es una práctica: no equivale al puntaje oficial del Icfes.</p>${e?`<p style="margin:0"><span>Mis puntos Saber del trimestre ${triHoy()}</span>: <b style="font-size:20px">${ptsU(ui.uid,triHoy(),"s")}</b></p>`:""}</section>
  <section class="card ssim"><div><h2>Simulacro general</h2><p>25 preguntas de las cinco áreas · 50 minutos · las respuestas se ven al final</p></div>${pctS("sx1")==null?"":`<span class="tag k">Mejor resultado: ${pctS("sx1")} %</span>`}<button type="button" class="btn" data-a="sIni" data-id="sx1">${sg?"Continuar":"Empezar simulacro"}</button></section>
  <div class="sar">${["l","m","s","n"].map(a=>`<section class="card"><div class="sh"><span class="ic">${ic(iconA[a])}</span><h3 translate="no">${H(AREAS_S[a])}</h3></div>${[1,2].map(n=>fila(`s${a}${n}`,`Entrenamiento ${n}`,"6 preguntas")).join("")}</section>`).join("")}</div>
  <section class="card"><div class="sh"><span class="ic">${ic(iconA.i)}</span><h3 translate="no">${H(AREAS_S.i)}</h3></div><div class="sar">${[1,2].map(s=>`<div><h4 class="eye" style="margin:12px 0 4px">Examen ${s}</h4>${[1,2,3,4,5,6,7].map(n=>fila(`s${s}-${n}`,`Parte ${n}`,PARTES[n][0])).join("")}${fila(`s${s}-x`,"Prueba de inglés completa","45 preguntas · 60 minutos · las respuestas se ven al final")}</div>`).join("")}</div></section>`)};
const textoS=a=>{const f=s=>esc(s).replace(/\[\[(\d+)\]\]/g,"<mark>($1) ____</mark>");return a[0]===a[1]?`<p lang="en">${f(a[0])}</p>`:`<div class="bx" tabindex="0"><p class="a" lang="es">${f(a[0])}</p><p class="b" lang="en">${f(a[1])}</p></div>`};
function pregS(){const q=S.qs[S.i],n=S.qs.length,f=!S.x&&q.el!=null,ult=S.i+1===n;
  return`<button type="button" class="lnk" data-a="sSal">← Volver al entrenamiento</button><section class="card sq"><div class="row"><h2>${nomE(S.id)}</h2>${botE()}</div><div class="zb"><div class="bar"><i style="width:${S.qs.filter(x=>x.el!=null).length/n*100}%"></i></div><small>Pregunta ${S.i+1} de ${n}</small>${S.x?`<b id="srel" translate="no">${mmss()}</b>`:""}</div>
  ${S.id==="sx1"||S.x?`<p><span class="tag" translate="no">${AREAS_S[q.a][verEn()?1:0]}</span></p>`:""}${q.T?`<div class="lec" translate="no">${textoS(q.T)}</div>`:""}${q.parte?`<p class="m">${PARTES[q.parte][1]}</p>`:""}${q.p?`<h3 class="sp" translate="no"${q.p[0]===q.p[1]?' lang="en"':""}>${H(q.p)}</h3>`:""}
  <div class="so" translate="no">${q.o.map((o,i)=>`<button type="button" data-a="sOp" data-id="${i}" aria-pressed="${q.el===i}" class="${f?o[0]===q.r?"si":q.el===i?"no":"":q.el===i?"el":""}"${f?" disabled":""}><b>${"ABCDEFG"[i]}</b>${H(o)}</button>`).join("")}</div>
  ${f?`<div class="sx ${q.o[q.el][0]===q.r?"si":"no"}" role="status"><b>${q.o[q.el][0]===q.r?"Respuesta correcta":"Respuesta incorrecta"}</b>${q.e?`<div translate="no" tabindex="0">${H(q.e)}</div>`:""}</div>`:""}
  <div class="ac">${S.x?`<button type="button" class="btn s" style="min-height:42px" data-a="sIr" data-id="-1"${S.i?"":" disabled"}>Anterior</button>${ult?'<button type="button" class="btn" data-a="sFin">Entregar simulacro</button>':'<button type="button" class="btn" data-a="sIr" data-id="1">Siguiente</button>'}`:f?`<button type="button" class="btn" id="ssig" data-a="${ult?"sFin":"sIr"}" data-id="1">${ult?"Ver resultado":"Siguiente"}</button>`:""}</div></section>`}
const okS=q=>q.el!=null&&q.o[q.el][0]===q.r;
function finS(){const n=S.qs.length,b=S.qs.filter(okS).length,ar=Object.keys(AREAS_S).map(a=>{const q=S.qs.filter(x=>x.a===a);return[a,q.filter(okS).length,q.length]}).filter(x=>x[2]),pa=/^s[12]-x$/.test(S.id)?[1,2,3,4,5,6,7].map(p=>{const q=S.qs.filter(x=>x.parte===p);return[p,q.filter(okS).length,q.length]}):null,fl=pa||(ar.length>1?ar:null);
  return`<button type="button" class="lnk" data-a="sSal">← Volver al entrenamiento</button><section class="card"><div class="row"><h2>${nomE(S.id)}</h2>${botE()}</div>${S.tarde?'<div class="note">Se acabó el tiempo.</div>':""}<div class="sres"><strong>${Math.round(b/n*100)} %</strong><div><p><b>${b} de ${n} respuestas correctas</b></p>${S.err?`<p class="err">${esc(S.err)}</p><button type="button" class="btn" data-a="sGuarda">Intentar de nuevo</button>`:est()?S.ya!=null&&S.ya>S.p?`<p>Tu mejor resultado sigue siendo ${S.ya} de 10.</p>`:`<p>Sumas ${S.p} de 10 puntos Saber.</p>`:"<p>Vista del profesor: este resultado no se guarda.</p>"}</div></div>
  ${fl?tabla(["Área","Correctas",""],fl.map(([a,x,y])=>[pa?`<b>Parte ${a}</b><small>${PARTES[a][0]}</small>`:`<b translate="no">${H(AREAS_S[a])}</b>`,`${x} / ${y}`,`<div class="bar" style="min-width:110px;margin:0;height:9px"><i style="width:${x/y*100}%"></i></div>`])):""}</section>
  <section class="card"><h2 style="margin-bottom:12px">Revisión de respuestas</h2>${S.qs.map((q,i)=>`<details class="srv"><summary><span class="${okS(q)?"si":"no"}" aria-hidden="true">${okS(q)?"✓":"✗"}</span> <b>${i+1}.</b> <span translate="no">${q.p?H(q.p):`(${i+1}) ____`}</span></summary>${q.T?`<div class="lec" translate="no">${textoS(q.T)}</div>`:""}${okS(q)?"":`<p><span>Tu respuesta:</span> ${q.el==null?"Sin responder":`<span translate="no">${H(q.o[q.el])}</span>`}</p>`}<p><b>Respuesta correcta</b>: <span translate="no">${H(q.o.find(o=>o[0]===q.r))}</span></p>${q.e?`<p><b>Por qué</b>: <span translate="no">${H(q.e)}</span></p>`:""}</details>`).join("")}</section>`}
const cierraS=async()=>{if(S.fin)return;const s=S;s.fin=1;s.p=Math.round(s.qs.filter(okS).length/s.qs.length*10);s.seg=Math.min(3600,Math.round((Date.now()-s.t0)/1e3));s.ya=puntaje(s.id);await guardaS(s)};
const guardaS=async s=>{s.err="";if(est())try{await jugarR(s.id,s.p,s.seg)}catch(e){s.err=e.message}if(ui.vista==="saber")pintar(1)};
Object.assign(A,{
sEn(){enS=!verEn();pintar()},
sIni(id){if(!(S&&!S.fin&&S.id===id)){const x=id==="sx1"||/-x$/.test(id);S={id,i:0,t0:Date.now(),x,lim:x?Date.now()+(id==="sx1"?50:60)*6e4:0,qs:armar(id),u:ui.uid}}S.ver=1;pintar(1)},
sSal(){S.ver=0;if(S.fin)S=null;pintar(1)},
sOp(i){const q=S.qs[S.i];if(!S.x&&q.el!=null)return;q.el=+i;S.av=0;pintar();if(!S.x)$("#ssig")?.focus({preventScroll:true})},
sIr(n){S.i=Math.max(0,Math.min(S.qs.length-1,S.i+ +n));pintar();$(".sq")?.scrollIntoView({block:"start"})},
sFin(){const n=S.qs.filter(q=>q.el==null).length;if(S.x&&n&&!S.av){S.av=1;return toast(n===1?"Te falta 1 pregunta sin responder. Pulsa otra vez para entregar así.":`Te faltan ${n} preguntas sin responder. Pulsa otra vez para entregar así.`)}return cierraS()},
sGuarda(){return guardaS(S)},
async xlsSab(){const Q=v=>({v,s:2}),fs=filasS();await archivo(`Resultados Saber ${ui.g} trimestre ${ui.t}.xlsx`,await XL.crear([{n:"Saber",w:[6,40,14,14,16,14,12,14,10,22],fijo:"C4",f:[[{v:`Entrenamiento Saber · Curso ${ui.g} · Trimestre ${ui.t}`,s:1}],[],["N.º","Alumno",...Object.values(AREAS_S).map(a=>a[0]),"Simulacro general","Puntos","Última vez"].map(Q),...fs.map((r,i)=>[{v:i+1,s:13},{v:r.u.n,s:3},...[...r.a,r.x].map(p=>p==null?{v:"",s:3}:{v:p/100,s:5}),{v:r.p,s:13},{v:r.f?fh(r.f):"",s:3}])]}]))}
});
setInterval(()=>{if(S&&S.u!==ui.uid)S=null;if(!S?.x||S.fin)return;if(Date.now()>=S.lim){S.tarde=1;cierraS()}else{const e=$("#srel");if(e)e.textContent=mmss()}},1000);
document.addEventListener("change",e=>{if(e.target.id!=="sabre")return;const g=grupo(ui.g);if(e.target.checked)g.saber=true;else delete g.saber;pintar();toast(`Entrenamiento ${g.saber?"abierto":"cerrado"} para el curso ${ui.g}.`)});
const filasS=()=>alumnos().map(u=>{const x=jueg(u.id,ui.t).filter(a=>esSab(a.m)),md=f=>{const y=x.filter(a=>f(a.m));return y.length?Math.round(y.reduce((s,a)=>s+a.p,0)/y.length*10):null};return{u,a:["l","m","s","n"].map(k=>md(m=>m[1]===k)).concat(md(m=>/^s[12]-/.test(m))),x:md(m=>m==="sx1"),p:x.reduce((s,a)=>s+a.p,0),f:x.map(a=>a.f).sort().at(-1)}});
V.psaber=()=>{const g=ui.g;if(!abreS(g))return vacio("Este curso no tiene abierto el entrenamiento. Ábrelo en «Preguntas y simulacros».");const fs=filasS(),c=p=>p==null?"—":`<b class="${p<60?"bajo":""}">${p} %</b>`,pr=k=>{const v=fs.map(r=>k<5?r.a[k]:r.x).filter(x=>x!=null);return v.length?Math.round(v.reduce((a,b)=>a+b,0)/v.length):null};
  return`<div class="card"><div class="row"><h2>Resultados Saber del curso ${esc(g)}</h2><div class="row"><button type="button" class="btn s" style="min-height:40px" data-a="xlsSab">Descargar Excel de resultados</button><button type="button" class="btn" data-a="bonif" data-id="s">Usar los puntos en una nota</button></div></div><p class="m">Trimestre ${ui.t}. Cada área muestra el promedio de los mejores resultados del alumno.</p>${tabla(["Alumno","Puntos",...Object.values(AREAS_S).map(a=>`<span translate="no">${a[L()==="en"?1:0]}</span>`),"Simulacro general","Última vez"],[[`<b class="alu">${t("Promedio del curso")}</b>`,"",...[0,1,2,3,4,5].map(k=>c(pr(k))),""],...fs.sort((a,b)=>b.p-a.p).map(r=>[`<span class="alu" translate="no">${esc(r.u.n)}</span>`,`<b style="white-space:nowrap">✎ ${r.p}</b>`,...r.a.map(c),c(r.x),r.f?fh(r.f):"—"])])}</div>`};
if(!SERVIDOR){pintar(1);entrar()}
