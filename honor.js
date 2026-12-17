"use strict";
/* ===== Cuadro de honor: ranking por curso y diplomas en PDF ===== */
agregarTrad(`Cuadro de honor|Honor roll
Mejores de la clase|Top of the class
Periodo|Period
Todo el año {w}|Whole year {w}
Los 3 mejores del curso {}|Top 3 in class {}
Diplomas de los 3 mejores|Diplomas for the top 3
Descargar Excel del ranking|Download ranking Excel
Ver diploma|View diploma
Primer puesto|First place
Segundo puesto|Second place
Tercer puesto|Third place
{#} de 100|{#} out of 100
Incluye todas las materias del curso.|Includes every subject in the class.
Este ranking usa solo las notas de tus materias: {}. El ranking con todas las materias lo ve un directivo o el administrador.|This ranking uses only the grades from your subjects: {}. A principal or the administrator can see the ranking with every subject.
¿Cuánto pesa cada cosa?|How much does each item count?
Los cuatro valores deben sumar 100. Si el curso no tiene datos de alguno, ese peso se reparte entre los demás.|The four values must add up to 100. If the class has no data for one of them, its weight is shared among the others.
Notas %|Grades %
Asistencia %|Attendance %
Zona de inglés %|English Zone %
Entrenamiento Saber %|Saber training %
Aplicar|Apply
Volver a 50 / 30 / 10 / 10|Back to 50 / 30 / 10 / 10
Los valores suman {#}. Deben sumar 100.|The values add up to {#}. They must add up to 100.
Cada valor debe estar entre 0 y 100.|Each value must be between 0 and 100.
Pesos aplicados.|Weights applied.
Ranking del curso {}|Ranking for class {}
Puesto|Place
Puntaje|Score
Promedio de notas|Grade average
Sin datos suficientes|Not enough data
Todavía no hay notas ni asistencia en este periodo.|There are no grades or attendance in this period yet.
Cómo se calcula: cada dato se pasa a una escala de 0 a 100. Las notas van sin la bonificación, para no contar dos veces los puntos de inglés y Saber. Las incapacidades y las faltas justificadas no bajan la asistencia. En inglés y Saber, 80 puntos por trimestre equivalen a 100. Si hay empate, decide la nota y después la asistencia.|How it is calculated: each item is converted to a scale from 0 to 100. Grades are used without the bonus, so English and Saber points are not counted twice. Sick leave and excused absences do not lower attendance. In English and Saber, 80 points per term equal 100. Ties are broken by grades and then by attendance.
Solo lo ven profesores, directivos y el administrador. Los estudiantes no ven esta lista.|Only teachers, principals and the administrator can see this. Students cannot see this list.
Diploma|Diploma
Nombre de quien firma a la izquierda|Name of the person signing on the left
Nombre de quien firma a la derecha|Name of the person signing on the right
Cargo a la izquierda|Title on the left
Cargo a la derecha|Title on the right
Opcional|Optional
Mostrar promedio y asistencia en el diploma|Show grade average and attendance on the diploma
Descargar este diploma en PDF|Download this diploma as PDF
Descargar los 3 en PDF|Download all 3 as PDF
Cada diploma mide media hoja carta. El PDF de los 3 trae dos por hoja, con línea para cortar.|Each diploma is half a letter page. The PDF with all 3 has two per page, with a cutting line.
Preparando el diploma…|Preparing the diploma…
Diploma descargado.|Diploma downloaded.
Diplomas descargados.|Diplomas downloaded.
No se pudo crear el diploma en esta vista.|The diploma could not be created in this view.`);
const PESO=[50,30,10,10],pesos=()=>Array.isArray(ui.pes)&&ui.pes.length===4?ui.pes:PESO,META_P=80;
const PUE=["","Primer puesto","Segundo puesto","Tercer puesto"],anioE=()=>db.trim[3][0].slice(0,4),perR=()=>ui.per==="a"?"a":"t";
/* ranking del curso: notas sin bonificación, asistencia, y participación en inglés y Saber; todo de 0 a 100 */
function ranking(g=ui.g){const ts=perR()==="a"?[1,2,3].filter(x=>db.trim[x][0]<=hoy()):[ui.t],ms=matsG(g),sab=abreS(g),a=db.trim[ts[0]||1][0],z=db.trim[ts.at(-1)||1][1],n=Math.max(1,ts.length),bo=db.bono,pm=v=>v.length?v.reduce((x,y)=>x+y,0)/v.length:null;let fs;
  db.bono={};try{fs=alumnos(g).map(u=>{const no=pm(ts.map(tr=>pm(ms.map(m=>final(u.id,g,m.id,tr).prov).filter(x=>x!=null))).filter(x=>x!=null)),as=asisU(u.id,g,a,z),d=as.ef-as.I-as.J,p=o=>ts.reduce((s,tr)=>s+ptsU(u.id,tr,o),0);
    return{u,no,as:d>0?(as.A+as.R)/d*100:null,ing:p("i"),sab:p("s")}})}finally{db.bono=bo}
  const w=pesos(),hay=[fs.some(f=>f.no!=null),fs.some(f=>f.as!=null),fs.some(f=>f.ing),sab&&fs.some(f=>f.sab)],W=w.reduce((s,x,i)=>s+(hay[i]?x:0),0),c=p=>Math.min(100,p/(META_P*n)*100);
  for(const f of fs){f.v=[f.no==null?null:f.no/5*100,f.as,c(f.ing),c(f.sab)];f.ok=W>0&&(!hay[0]||!w[0]||f.no!=null)&&(!hay[1]||!w[1]||f.as!=null);f.pt=f.ok?Math.round(f.v.reduce((s,x,i)=>s+(hay[i]?w[i]*(x||0):0),0)/W*10)/10:null}
  const si=fs.filter(f=>f.ok&&(hay[0]||hay[1])),r3=x=>Math.round((x||0)*1e3),cmp=(x,y)=>y.pt-x.pt||r3(y.no)-r3(x.no)||r3(y.as)-r3(x.as);si.sort((x,y)=>cmp(x,y)||x.u.n.localeCompare(y.u.n,"es"));
  si.forEach((f,i)=>f.p=i&&!cmp(si[i-1],f)?si[i-1].p:i+1);return{si,no:fs.filter(f=>!si.includes(f)),hay,sab,ms}}
const topR=r=>r.si.filter(f=>f.p<=3&&f.pt>0),n100=x=>x==null?"—":Math.round(x)+" %",perTx=()=>perR()==="a"?`Todo el año ${anioE()}`:`Trimestre ${ui.t}`;
V.ranking=()=>{const r=ranking(),top=topR(r),w=pesos(),g=ui.g,med=["","🥇","🥈","🥉"];
  return`<div class="card"><div class="row"><label class="f">Periodo<select id="fper">${opt("t",`Trimestre ${ui.t}`,perR())}${opt("a",`Todo el año ${anioE()}`,perR())}</select></label>${top.length?`<div class="row"><button type="button" class="btn s" style="min-height:40px" data-a="xlsRank">Descargar Excel del ranking</button><button type="button" class="btn" data-a="dip3">Diplomas de los 3 mejores</button></div>`:""}</div>
  <p class="m" style="margin:14px 0 0">${jefe()?"Incluye todas las materias del curso.":`Este ranking usa solo las notas de tus materias: ${r.ms.map(m=>esc(m.es)).join(", ")}. El ranking con todas las materias lo ve un directivo o el administrador.`}</p></div>
  ${top.length?`<h2 class="sep">Los 3 mejores del curso ${esc(g)}</h2><div class="pod">${top.map(f=>`<section class="card p${f.p}"><span class="em" aria-hidden="true">${med[f.p]}</span><span class="eye">${PUE[f.p]}</span><h3 translate="no">${esc(nomD(f.u.n))}</h3><p><b>${f.pt} de 100</b></p><button type="button" class="btn s" data-a="dip" data-id="${f.u.id}">Ver diploma</button></section>`).join("")}</div>`:vacio("Todavía no hay notas ni asistencia en este periodo.")}
  <form class="card" data-f="pesos"><h2 style="margin-bottom:8px">¿Cuánto pesa cada cosa?</h2><p class="m">Los cuatro valores deben sumar 100. Si el curso no tiene datos de alguno, ese peso se reparte entre los demás.</p><div class="dm p4">${["Notas %","Asistencia %","Zona de inglés %","Entrenamiento Saber %"].map((n,i)=>`<label class="f">${n}<input type="number" name="p${i}" min="0" max="100" step="5" required value="${w[i]}"></label>`).join("")}</div>${ERR}<div class="ac"><button type="button" class="btn s" style="min-height:40px" data-a="pesoR">Volver a 50 / 30 / 10 / 10</button><button class="btn">Aplicar</button></div></form>
  ${r.si.length||r.no.length?`<div class="card"><h2 style="margin-bottom:14px">Ranking del curso ${esc(g)}</h2>${tabla(["Puesto","Alumno","Puntaje","Promedio de notas","Asistencia","Puntos de inglés",...(r.sab?["Puntos Saber"]:[])],[...r.si,...r.no].map(f=>[f.p?`<b>${f.p}</b>`:"—",`<span class="alu" translate="no">${esc(f.u.n)}</span>`,f.p?`<b>${f.pt.toFixed(1)}</b>`:'<span class="tag off">Sin datos suficientes</span>',`<span class="${bajo(f.no)}">${f.no==null?"—":f.no.toFixed(2)}</span>`,n100(f.as),`★ ${f.ing}`,...(r.sab?[`✎ ${f.sab}`]:[])]))}<p style="margin:14px 0 0"><small>Cómo se calcula: cada dato se pasa a una escala de 0 a 100. Las notas van sin la bonificación, para no contar dos veces los puntos de inglés y Saber. Las incapacidades y las faltas justificadas no bajan la asistencia. En inglés y Saber, 80 puntos por trimestre equivalen a 100. Si hay empate, decide la nota y después la asistencia.</small></p><p style="margin:6px 0 0"><small>Solo lo ven profesores, directivos y el administrador. Los estudiantes no ven esta lista.</small></p></div>`:""}`};
F.pesos=f=>{const v=[0,1,2,3].map(i=>+f["p"+i].value),s=Math.round(v.reduce((a,b)=>a+b,0)*100)/100;if(v.some(x=>!(x>=0&&x<=100)))return"Cada valor debe estar entre 0 y 100.";if(s!==100)return`Los valores suman ${s}. Deben sumar 100.`;ui.pes=v;pintar();toast("Pesos aplicados.")};
document.addEventListener("change",e=>{if(e.target.id==="fper"){ui.per=e.target.value;pintar()}});
/* ---------- diploma: se dibuja y se guarda en un PDF de verdad ---------- */
const nomD=s=>s===s.toUpperCase()?s.toLowerCase().replace(/(^|[\s'-])\p{L}/gu,x=>x.toUpperCase()).replace(/ (De|Del|La|Las|Los|Y)(?= )/g,x=>x.toLowerCase()):s;
const carga=s=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=n;i.src=s});
let fir={an:"",a:"Director(a) de grupo",bn:"",b:"Rector(a)",d:false};
const METAL=["",["#a8741f","#f7e6a2","#d9a63a","#8a5d14"],["#7f878c","#f4f6f7","#b9c0c4","#656d72"],["#8a5529","#f0c9a0","#c08350","#6b3e1b"]];
async function dibuja(f,r){const E=3,c=document.createElement("canvas");c.width=850*E;c.height=550*E;const x=c.getContext("2d");x.scale(E,E);
  const nom=nomD(f.u.n),SE="Cinzel, Georgia, 'Times New Roman', serif",CA="'Great Vibes', 'Snell Roundhand', 'Segoe Script', cursive",D="'DM Sans', sans-serif",VE="#164c3b",TX="#22271f",MX=530;
  await Promise.all([["700 60px Cinzel","DIPLOMA"],["600 20px Cinzel","Ááñ 1"],["400 50px 'Great Vibes'",nom],["700 14px 'DM Sans'","Aá"],["400 14px 'DM Sans'","Aá"]].map(q=>document.fonts.load(...q).catch(()=>0)));const[es,ma]=await Promise.all([carga(CONFIG.escudo),carga(CONFIG.mascota)]);
  const oro=(a,b,k=0)=>{const g=x.createLinearGradient(a,k,b,k?k+60:0);[["0","#b27d27"],[".22","#f1d98a"],[".45","#c8952f"],[".7","#f3df98"],["1","#b27d27"]].forEach(q=>g.addColorStop(+q[0],q[1]));return g},im=(i,cx,y,h)=>{const w=i.width*h/i.height;x.drawImage(i,cx-w/2,y,w,h)};
  /* texto centrado, con espacio entre letras, que se reduce si no cabe */
  const tx=(s,cx,y,w,z,fa,k,m=520,sp=0)=>{let an;do{x.font=`${w} ${z}px ${fa}`;an=sp?[...s].reduce((a,l)=>a+x.measureText(l).width+sp,-sp):x.measureText(s).width}while(an>m&&(z-=.5)>8);x.fillStyle=k;if(!sp){x.textAlign="center";return x.fillText(s,cx,y)}x.textAlign="left";let p=cx-an/2;for(const l of s){x.fillText(l,p,y);p+=x.measureText(l).width+sp}};
  /* fondo y marco */
  x.fillStyle=oro(0,850);x.fillRect(0,0,850,550);x.fillStyle="#fffefa";x.fillRect(15,15,820,520);x.strokeStyle=oro(0,850);x.lineWidth=2;x.strokeRect(25,25,800,500);
  for(const[a,b]of[[825,25],[825,525]]){x.save();x.beginPath();x.rect(15,15,820,520);x.clip();x.fillStyle="#fffefa";x.beginPath();x.arc(a,b,18,0,7);x.fill();x.restore();x.save();x.beginPath();x.rect(212,25,613,500);x.clip();x.strokeStyle=oro(600,850);x.lineWidth=2;for(const R of[17,12]){x.beginPath();x.arc(a,b,R,0,7);x.stroke()}x.restore()}
  /* franja con el escudo y Educando */
  const gv=x.createRadialGradient(112,275,20,112,275,330);gv.addColorStop(0,"#1f7256");gv.addColorStop(1,"#0a3024");x.fillStyle=gv;x.fillRect(15,15,180,520);
  x.save();x.beginPath();x.rect(15,15,180,520);x.clip();x.strokeStyle="rgba(241,217,138,.2)";x.lineWidth=.8;for(let k=0;k<13;k++){x.beginPath();for(let y=15;y<=535;y+=4){const X=105+Math.sin(y/83+k*.2)*(16+k*8);y===15?x.moveTo(X,y):x.lineTo(X,y)}x.stroke()}x.restore();
  x.strokeStyle=oro(15,195);x.lineWidth=1.2;x.strokeRect(23,23,164,504);x.fillStyle=oro(190,200);x.fillRect(193,15,5,520);
  x.fillStyle="#fff";x.beginPath();x.arc(105,100,55,0,7);x.fill();x.strokeStyle=oro(50,160);x.lineWidth=4;x.stroke();x.lineWidth=1;x.beginPath();x.arc(105,100,48,0,7);x.stroke();x.save();x.globalCompositeOperation="multiply";im(es,105,63,76);x.restore();
  im(ma,105,392,112);
  /* medalla del puesto */
  const K=METAL[f.p],mx=196,my=268,lin=(a,b)=>{const g=x.createLinearGradient(a,0,b,0);K.forEach((q,n)=>g.addColorStop([0,.4,.7,1][n],q));return g};
  for(const s of[-1,1]){x.save();x.translate(mx,my);x.rotate(-s*.32);x.fillStyle=lin(-16,16);x.beginPath();x.moveTo(-14,30);x.lineTo(-14,92);x.lineTo(0,79);x.lineTo(14,92);x.lineTo(14,30);x.fill();x.restore()}
  x.save();x.shadowColor="rgba(0,0,0,.35)";x.shadowBlur=14;x.shadowOffsetY=6;x.fillStyle=lin(mx-52,mx+52);x.beginPath();for(let a=0;a<=360;a+=2){const R=49+3.4*Math.cos(a*Math.PI/180*20);x.lineTo(mx+R*Math.cos(a*Math.PI/180),my+R*Math.sin(a*Math.PI/180))}x.fill();x.restore();
  let cg;if(x.createConicGradient){cg=x.createConicGradient(.4,mx,my);for(let n=0;n<=12;n++)cg.addColorStop(n/12,n%2?K[2]:K[1])}else cg=lin(mx-38,mx+38);x.fillStyle=cg;x.beginPath();x.arc(mx,my,39,0,7);x.fill();x.strokeStyle=K[3];x.lineWidth=1.4;x.stroke();x.strokeStyle="#ffffffaa";x.lineWidth=1;x.beginPath();x.arc(mx,my,35,0,7);x.stroke();
  tx(String(f.p),mx,my+11,700,39,SE,"#33230a",60);tx("PUESTO",mx,my+25,700,8.5,D,"#33230a",60,1.2);
  /* contenido */
  tx(CONFIG.colegioTexto,MX,66,600,14.5,SE,VE);tx("DIPLOMA",MX,131,700,62,SE,TX,500,9);tx("DE HONOR",MX,168,700,30,SE,"#b9852a",500,8);
  tx("Otorgado a  ·  Awarded to",MX,196,400,13.5,D,"#596159");tx(nom,MX,246,400,52,CA,TX,500);x.fillStyle=oro(300,760);x.fillRect(290,262,480,2.2);
  tx(`${PUE[f.p]} · Curso ${f.u.g[0]}`,MX,294,600,20,SE,VE);
  const en=[r.hay[2]&&pesos()[2]?"la Zona de inglés":"",r.hay[3]&&pesos()[3]?"el Entrenamiento Saber":""].filter(Boolean).join(" y "),no=jefe()?"por sus notas":`por sus notas en ${r.ms.map(m=>m.es).join(", ").replace(/, ([^,]*)$/," y $1")}`;
  tx(en?`${no}, su asistencia y su participación`:`${no} y su asistencia`,MX,321,400,15,D,TX);tx(`${en?`en ${en}, `:""}${perR()==="a"?`durante el año ${anioE()}`:`en el trimestre ${ui.t} de ${anioE()}`}.`,MX,341,400,15,D,TX);
  if(fir.d)tx([f.no==null?"":`Promedio ${f.no.toFixed(1).replace(".",",")}`,f.as==null?"":`Asistencia ${Math.round(f.as)} %`].filter(Boolean).join("  ·  "),MX,364,700,13.5,D,VE);
  tx(new Date(hoy()+"T12:00").toLocaleDateString("es",{day:"numeric",month:"long",year:"numeric"}),MX,391,600,16,SE,"#a8761f");
  /* corona de laurel con el año */
  for(const s of[-1,1])for(let n=0;n<9;n++){const a=Math.PI/2+s*(.32+n*.29),X=MX+31*Math.cos(a),Y=449+31*Math.sin(a);for(const q of[-1,1]){x.save();x.translate(X,Y);x.rotate(a+s*Math.PI/2+q*.62);x.fillStyle=oro(490,570);x.beginPath();x.ellipse(6,0,6.2,2.3,0,0,7);x.fill();x.restore()}}
  tx(anioE(),MX,454,600,15,SE,VE,50);
  for(const[cx,n,k]of[[380,fir.an,fir.a],[680,fir.bn,fir.b]]){x.fillStyle=oro(cx-105,cx+105);x.fillRect(cx-100,458,200,1.8);if(n)tx(n,cx,476,600,14,SE,TX,200);tx(k,cx,n?491:476,400,13,D,"#454d45",200)}
  tx("Versión de prueba · Datos ficticios",MX,513,400,9.5,D,"#7c857f");
  return c}
/* PDF mínimo: cada página lleva imágenes JPEG colocadas en puntos */
function pdfDe(pgs){const en=s=>Uint8Array.from(s,c=>c.charCodeAt(0)&255),o=[],pos=[];let n=0;const pon=b=>{b=typeof b==="string"?en(b):b;o.push(b);n+=b.length},obj=(i,a,b)=>{pos[i]=n;pon(`${i} 0 obj\n${a}`);if(b){pon("\nstream\n");pon(b);pon("\nendstream")}pon("\nendobj\n")};
  pon("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n");let id=3;const ks=[];
  for(const p of pgs){const P=id++,C=id++,is=p.i.map(()=>id++);ks.push(P);obj(P,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${p.w} ${p.h}]/Contents ${C} 0 R/Resources<</XObject<<${is.map((x,k)=>`/I${k} ${x} 0 R`).join("")}>>>>>>`);const s=en(p.i.map((m,k)=>`q ${m.w} 0 0 ${m.h} ${m.x} ${m.y} cm /I${k} Do Q\n`).join("")+(p.c||""));obj(C,`<</Length ${s.length}>>`,s);p.i.forEach((m,k)=>obj(is[k],`<</Type/XObject/Subtype/Image/Width ${m.pw}/Height ${m.ph}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${m.b.length}>>`,m.b))}
  obj(1,"<</Type/Catalog/Pages 2 0 R>>");obj(2,`<</Type/Pages/Count ${ks.length}/Kids[${ks.map(k=>k+" 0 R").join(" ")}]>>`);const x=n;pon(`xref\n0 ${id}\n0000000000 65535 f \n`);for(let i=1;i<id;i++)pon(String(pos[i]).padStart(10,"0")+" 00000 n \n");pon(`trailer\n<</Size ${id}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);return new Blob(o,{type:"application/pdf"})}
const jpg=async c=>{const b=await new Promise(y=>c.toBlob(y,"image/jpeg",.93));return{b:new Uint8Array(await b.arrayBuffer()),pw:c.width,ph:c.height}};
const leeFir=()=>{const f=$("form[data-f=dipl]");if(f)fir={an:f.an.value.trim(),a:f.a.value.trim(),bn:f.bn.value.trim(),b:f.b.value.trim(),d:f.d.checked}};
const conDip=async fn=>{try{return await fn()}catch(e){console.error(e);throw Error("No se pudo crear el diploma en esta vista.")}};
let dipU="";const verDip=()=>conDip(async()=>{const id=dipU,r=ranking(),f=topR(r).find(f=>f.u.id===id),c=f&&await dibuja(f,r),b=$("#dipv");if(!c||!b||id!==dipU)return;c.style.cssText="width:100%;height:auto;display:block";c.setAttribute("role","img");c.setAttribute("aria-label",`Diploma, ${nomD(f.u.n)}`);b.replaceChildren(c)});
A.dip=async id=>{dipU=id;abrir("Diploma",`<div id="dipv" class="dipv"><p>Preparando el diploma…</p></div><form data-f="dipl"><div class="fg">${[["an","Nombre de quien firma a la izquierda"],["bn","Nombre de quien firma a la derecha"],["a","Cargo a la izquierda"],["b","Cargo a la derecha"]].map(([k,n])=>cf(n,`<input name="${k}" maxlength="60" value="${esc(fir[k])}"${k[1]?' placeholder="Opcional"':""}>`)).join("")}</div><label class="op" style="margin-top:12px"><input type="checkbox" name="d"${fir.d?" checked":""}>Mostrar promedio y asistencia en el diploma</label><p><small>Cada diploma mide media hoja carta. El PDF de los 3 trae dos por hoja, con línea para cortar.</small></p>${ERR}<div class="ac"><button type="button" class="btn s" style="min-height:40px" data-a="dip3">Descargar los 3 en PDF</button><button class="btn">Descargar este diploma en PDF</button></div></form>`);dlg.classList.add("gr");await verDip()};
document.addEventListener("change",e=>{if(e.target.form?.dataset.f==="dipl"){leeFir();verDip().catch(x=>toast(x.message))}});
F.dipl=f=>{leeFir();const r=ranking(),q=topR(r).find(x=>x.u.id===dipU);if(!q)return"Sin datos suficientes";conDip(async()=>{const j=await jpg(await dibuja(q,r));await archivo(`Diploma ${q.p} puesto ${q.u.g[0]} ${nomD(q.u.n)}.pdf`,pdfDe([{w:612,h:396,i:[{...j,x:0,y:0,w:612,h:396}]}]));toast("Diploma descargado.")}).catch(e=>toast(e.message))};
A.dip3=()=>conDip(async()=>{leeFir();const r=ranking(),js=[];for(const f of topR(r))js.push(await jpg(await dibuja(f,r)));if(!js.length)return;const pg=[];for(let i=0;i<js.length;i+=2)pg.push({w:612,h:792,i:js.slice(i,i+2).map((j,k)=>({...j,x:18,y:k?10:406,w:576,h:372.7})),c:"0.6 G 0.5 w [4 4] 0 d 0 396 m 612 396 l S\n"});await archivo(`Diplomas ${ui.g} ${perR()==="a"?"año "+anioE():"trimestre "+ui.t}.pdf`,pdfDe(pg));toast("Diplomas descargados.")});
A.pesoR=()=>{ui.pes=null;pintar()};
A.xlsRank=async()=>{const r=ranking(),Q=v=>({v,s:2}),c=v=>({v:v??"",s:3});await archivo(`Ranking ${ui.g} ${perR()==="a"?"año "+anioE():"trimestre "+ui.t}.xlsx`,await XL.crear([{n:"Ranking",w:[9,40,11,14,13,14,14],fijo:"C5",f:[[{v:`Cuadro de honor · Curso ${ui.g} · ${perTx()}`,s:1}],[c(`Pesos: notas ${pesos()[0]} %, asistencia ${pesos()[1]} %, inglés ${pesos()[2]} %, Saber ${pesos()[3]} %. ${jefe()?"Todas las materias.":"Solo: "+r.ms.map(m=>m.es).join(", ")+"."}`)],[],["Puesto","Alumno","Puntaje","Promedio","Asistencia","Puntos inglés","Puntos Saber"].map(Q),...[...r.si,...r.no].map(f=>[{v:f.p??"",s:13},c(f.u.n),c(f.pt),c(f.no==null?null:red(f.no)),{v:f.as==null?"":f.as/100,s:5},{v:f.ing,s:13},{v:f.sab,s:13}])]}]))};
if(!SERVIDOR){pintar(1);entrar()}
