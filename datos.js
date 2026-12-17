/* ===== AQUÍ SE CAMBIA LA IDENTIDAD Y EL CONTENIDO INICIAL ===== */
const VACIO=()=>({grupos:[],usuarios:[],asig:[],materias:[],recursos:[],bloques:[],cols:[],vals:{},manual:{},bono:{},juegos:[],mispro:[],asis:{},entregas:[],intentos:[],accesos:[],bitacora:[],avisos:[],trim:{1:["2026-01-26","2026-05-01"],2:["2026-05-04","2026-08-07"],3:["2026-08-10","2026-12-18"]},cal:{ref:"2026-10-26",dia:1,no:[]},oficial:null});
const CONFIG={
  nombre:"Educando", lema:"Nuestro amiguito Ofelista",
  colegio:"COLEGIO OFELIA URIBE\nDE ACOSTA I.E.D.",
  colegioTexto:"Colegio Ofelia Uribe de Acosta I.E.D.",
  colegioWeb:"https://www.redacademica.edu.co/colegios/colegio-ofelia-uribe-de-acosta-ied",
  frase:"Ampliando conocimientos jugando con “Educando”.. Nuestro amiguito Ofelista",
  autora:"Diana Milena Riaño",
  perfilAutora:"Licenciada en educación básica con énfasis en matemáticas, especialista en matemática aplicada y magister en educación.",
  mascota:"educando.webp", escudo:"escudo.webp", escudo3d:"escudo3d.webp"
};
const V_DATOS=3;
const semillaBase=()=>{
  const H=[["07:00","08:00"],["08:00","09:00"],["09:30","10:30"],["10:30","11:30"]],
  dias=[["mat","len","nat","ing"],["nat","mat","art","soc"],["len","ing","mat","tec"],["soc","nat","len","ing"],["mat","art","soc","tec"]],bloques=[];
  for(const t of[1,2,3])dias.forEach((d,i)=>d.forEach((s,j)=>bloques.push({id:`b${t}${i}${j}`,g:"502",t,s,d:i+1,a:H[j][0],z:H[j][1]})));
  const al=(id,n,g,k)=>({id,n,tdoc:"TI",doc:"900000"+k,u:"",rol:"student",g:[g],cod:"",on:true,lang:"es"});
  const usuarios=[
    {...al("u1","ESTUDIANTE DE EJEMPLO","502","01"),lang:"bi"},al("e2","ROJAS PRUEBA ANA SOFIA","502","02"),al("e3","LOPEZ FICTICIO JUAN DAVID","502","03"),al("e4","GOMEZ MUESTRA SARA LUCIA","502","04"),al("e5","TORRES DEMO MATEO","502","05"),al("e6","VARGAS EJEMPLO LAURA","502","06"),
    al("e7","CASTRO PRUEBA NICOLAS","501","07"),al("e8","MORENO DEMO VALERIA","501","08"),al("e9","DIAZ MUESTRA SAMUEL","503","09"),al("e10","RUIZ FICTICIA ISABELLA","503","10"),
    {id:"u2",n:CONFIG.autora,nof:"RIAÑO DIANA MILENA",tdoc:"CC",doc:"10000002",rol:"teacher",g:[],on:true,lang:"es"},{id:"u4",n:"Docente de ejemplo",tdoc:"CC",doc:"10000004",rol:"teacher",g:[],on:true,lang:"es"},
    {id:"u5",n:"Directivo de ejemplo",tdoc:"CC",doc:"10000005",rol:"directivo",g:[],on:true,lang:"es"},{id:"u3",n:"Administrador de ejemplo",tdoc:"CC",doc:"10000003",rol:"admin",g:[],on:true,lang:"es"}];
  const hoy=Date.now(),D=864e5,loc=ms=>{const d=new Date(ms);return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,16)},dd=ms=>loc(ms).slice(0,10);
  const asig=[["u2","nat","501"],["u2","nat","502"],["u2","soc","502"],["u2","mat","502"],["u2","tec","502"],["u2","nat","503"],["u4","ing","502"],["u4","len","502"],["u4","art","502"]].map(([u,s,g])=>({u,s,g}));
  const cols=[["c1","mat",1,"Taller tablas de frecuencia",50],["c2","mat",1,"Suma de decimales",50],["c3","mat",2,"División con decimales",50],["c4","mat","tri","Prueba trimestral",5],["c5","mat","auto","Autoevaluación",5],["c6","nat",1,"Quiz sistemas",50],["c7","nat",2,"Sellos",50]].map(([id,s,k,n,esc])=>({id,g:"502",s,t:3,k,n,esc,f:"2026-10-15"}));
  const V=[[40,25,38,3,4],[50,44,46,4.2,4.5],[30,28,35,2.6,4],[48,50,47,4.8,5],[20,10,33,2.4,3],[45,38,41,3.9,4.2]],vals={};
  cols.forEach((c,j)=>{vals[c.id]={};["u1","e2","e3","e4","e5","e6"].forEach((u,i)=>vals[c.id][u]=j<5?V[i][j]:V[i][j-5])});
  const asis={},mal={"e3":[3,9,17,24],"e5":[5,6,12,13,25],"u1":[8],"e6":[15]},inc={"e2":[10,11],"u1":[20]};let n=0;
  for(let d=new Date(2026,9,1);d<=new Date(2026,10,20);d.setDate(d.getDate()+1)){if(d.getDay()%6===0)continue;const f=dd(+d+432e5);
    const x=f>="2026-10-05"&&f<="2026-10-09"?["vacaciones","Semana de receso"]:["2026-10-12","2026-11-02","2026-11-16"].includes(f)?["festivo","Festivo"]:f==="2026-10-23"?["salida","Salida pedagógica al museo"]:f==="2026-11-06"?["profe","Incapacidad de la docente"]:f==="2026-11-13"?["reunion","Entrega de boletines"]:null;
    const r=asis["502|"+f]={tipo:x?x[0]:"clase",txt:x?x[1]:"",ef:!x,m:{}};if(!x){n++;for(const u of["u1","e2","e3","e4","e5","e6"])r.m[u]=mal[u]?.includes(n)?"N":inc[u]?.includes(n)?"I":"A"}}
  const R=(o)=>({dia:0,g:["502"],t:3,en:"",ien:"",adj:[],lim:0,rep:false,cal:"auto",k:3,pub:dd(hoy-2*D),u:"u2",...o});
  return{v:V_DATOS,
  grupos:[{id:"501",grado:5,modo:"ciclo",cc:""},{id:"502",grado:5,modo:"ciclo",cc:""},{id:"503",grado:5,modo:"ciclo",cc:""},{id:"601",grado:6,modo:"ciclo",cc:""}],usuarios,asig,
  materias:[
    {id:"mat",es:"Matemáticas",en:"Mathematics",ic:"÷ ×",c:"#efe7c1",cod:"0801",g:["502"]},
    {id:"nat",es:"Ciencias naturales",en:"Natural Sciences",ic:"⚛",c:"#dce8d6",cod:"0101",g:["501","502","503"]},
    {id:"ing",es:"Inglés",en:"English",ic:"Aa",c:"#dce8f1",cod:"",g:["502"]},
    {id:"len",es:"Lengua castellana",en:"Spanish",ic:"Abc",c:"#f1ddd5",cod:"",g:["502"]},
    {id:"soc",es:"Ciencias sociales",en:"Social Studies",ic:"◎",c:"#e4def0",cod:"0201",g:["502"]},
    {id:"art",es:"Educación artística",en:"Arts",ic:"✎",c:"#f5e6ca",cod:"",g:["502"]},
    {id:"tec",es:"Tecnología e informática",en:"Technology",ic:"⌘",c:"#d9ebe6",cod:"0901",g:["502"]}],
  recursos:[
    R({id:"r1",s:"mat",tipo:"quiz",abre:loc(hoy-2*D),cierra:loc(hoy+20*36e5),lim:15,es:"Dividamos y descubramos",ies:"Practica la división con divisor decimal. Lee con calma y comprueba tus respuestas.",
      q:[{p:"¿Cuál es el resultado de 120 ÷ 1,2?",k:"una",o:["10","100","1.000"],r:["100"],v:1},
         {p:"Selecciona todas las divisiones cuyo resultado es 100.",k:"varias",o:["160 ÷ 1,6","120 ÷ 1,2","120 ÷ 1,6"],r:["160 ÷ 1,6","120 ÷ 1,2"],v:1},
         {p:"Escribe el resultado de 1.200 ÷ 1,2 sin separador de miles.",k:"corta",o:[],r:["1000"],v:1}]}),
    R({id:"r2",s:"nat",tipo:"video",k:"",abre:loc(hoy-3*D),cierra:loc(hoy+4*D),es:"El átomo / The atom",ies:"Observa el video y reconoce protones, neutrones y electrones. Escribe sus nombres en español e inglés en tu cuaderno.",yt:"https://www.youtube.com/watch?v=D0V-N3TrAkY"}),
    R({id:"r3",s:"soc",tipo:"abierta",cal:"manual",abre:loc(hoy-D),cierra:loc(hoy+2*D),es:"Mi comunidad",ies:"Escribe cinco frases sobre tu barrio y sube una foto o un documento de tu trabajo. La revisa la profesora."}),
    R({id:"r4",s:"tec",tipo:"abierta",cal:"manual",abre:loc(hoy+2*D),cierra:loc(hoy+6*D),es:"Partes del computador",ies:"Dibuja un computador y nombra sus partes."})],
  bloques,cols:[...cols,{id:"cr1",g:"502",s:"mat",t:3,k:3,n:"Dividamos y descubramos",esc:5,f:dd(hoy),rec:"r1"},{id:"cr3",g:"502",s:"soc",t:3,k:3,n:"Mi comunidad",esc:5,f:dd(hoy),rec:"r3"},{id:"cr4",g:"502",s:"tec",t:3,k:3,n:"Partes del computador",esc:5,f:dd(hoy),rec:"r4"}],vals,manual:{},asis,
  entregas:[],intentos:[],accesos:[],bitacora:[],
  avisos:[{id:"a1",ti:"¡Bienvenidos a Educando!",tx:"Aquí encontrarás tus tareas, tus notas y tu asistencia. Revisa tus pendientes antes de que se cierren.",c:"#164e3d",ini:loc(hoy-D),fin:loc(hoy+10*D),para:"todos",g:[],img:"educando.webp",yt:"",u:"u3"},
    {id:"a2",ti:"Salida pedagógica",tx:"Recuerden traer firmada la autorización, agua y gorra.",c:"#b5571f",ini:loc(hoy-D),fin:loc(hoy+3*D),para:"cursos",g:["502"],img:"",yt:"",u:"u2"}],
  trim:{1:["2026-01-26","2026-05-01"],2:["2026-05-04","2026-08-07"],3:["2026-08-10","2026-12-18"]},
  cal:{ref:"2026-10-26",dia:1,no:["2026-11-02","2026-11-16"]}};
};
/* ===== Datos ficticios para pruebas: nadie de esta lista existe ===== */
const semilla=()=>{
  const b=semillaBase(),D=864e5,hoy=Date.now();let sd=20261215;const az=()=>{sd=(sd*1664525+1013904223)%4294967296;return sd/4294967296},de=a=>a[Math.floor(az()*a.length)],lim=(v,a,z)=>Math.min(z,Math.max(a,v));
  const loc=ms=>{const d=new Date(ms);return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,16)},dia=d=>loc(+d).slice(0,10);
  const AP="ACEVEDO ALFONSO AMADO ARIZA BARRAGAN BELLO BUITRAGO CAICEDO CARDENAS CEPEDA CIFUENTES CORREDOR CUBILLOS DUARTE ESCOBAR FAJARDO FORERO GALINDO GARZON GUEVARA HURTADO INFANTE JARA LEGUIZAMON LINARES MAHECHA MANRIQUE MELO MONROY NOVOA OSPINA PACHON PARDO PINZON QUIROGA RINCON ROA SAAVEDRA SEGURA SIERRA TELLEZ URREGO VANEGAS VELANDIA ZAMBRANO ZORRO".split(" "),
    NM="ADRIAN ALAN ALEJO BRUNO CRISTOBAL DIEGO EMILIO FABIAN GAEL HUGO IAN IGNACIO JOAQUIN LEO MARTIN OSCAR PABLO RAFAEL SIMON TOBIAS VICENTE".split(" "),NF="ABRIL ALMA AMELIA ANTONELLA AURORA BIANCA CAMILA CLARA DANNA ELENA GABRIELA HELENA IRENE JULIETA LUNA MANUELA NOA OLIVIA PALOMA RENATA VIOLETA".split(" ");
  const us=new Set,CU=[["501","105A",5],["502","105B",5],["503","105C",5],["601","106A",6]],al=[];let k=1;
  for(const[g,,gr]of CU)for(let i=0;i<30;i++){let n;if(g==="502"&&!i)n="ESTUDIANTE DE EJEMPLO";else do{const L=az()<.5?NM:NF;let a=de(L),c=de(L);while(c===a)c=de(L);n=`${de(AP)} ${de(AP)} ${a}${az()<.6?" "+c:""}`}while(us.has(n)||/^(\S+) \1 /.test(n));us.add(n);
    al.push({id:g==="502"&&!i?"u1":"f"+k,n,tdoc:"TI",doc:String(900000000+k),u:"",rol:"student",g:[g],cod:"c9"+String(k).padStart(4,"0"),on:true,lang:g==="502"&&!i?"bi":"es",_h:lim(3.7+(az()+az()-1)*1.5,1.8,4.9),_f:az()<.12?.16:az()*.06});k++}
  const prof=[["p1","PROFESORA FICTICIA ANDREA"],["p2","PROFESOR FICTICIO CARLOS"],["p3","PROFESORA FICTICIA MARTA"],["p4","PROFESOR FICTICIO RAUL"]].map(([id,n],i)=>({id,n,tdoc:"CC",doc:String(800000001+i),rol:"teacher",g:[],on:true,lang:"es"}));
  b.usuarios=[...al.map(({_h,_f,...u})=>u),...b.usuarios.filter(u=>u.rol!=="student"),...prof];
  b.grupos.forEach(g=>g.cc=CU.find(c=>c[0]===g.id)[1]);b.materias.forEach(m=>m.g=CU.map(c=>c[0]));
  b.asig=[];for(const[g]of CU)for(const m of b.materias){const di=m.id==="nat"&&g!=="601"||g==="502"&&["mat","soc","tec"].includes(m.id);b.asig.push({u:di?"u2":({mat:"p1",nat:"p1",soc:"p2",tec:"p2",ing:"u4",len:"p3",art:"p4"})[m.id],s:m.id,g})}
  const de502=b.bloques.filter(x=>x.g==="502");CU.forEach(([g],n)=>{if(g!=="502")de502.forEach(x=>b.bloques.push({...x,id:x.id+g,g,d:(x.d-1+n+1)%5+1}))});
  // notas: trimestres 1 y 2 completos; el 3 va en el corte 2
  b.cols=b.cols.filter(c=>c.rec);b.vals={};const AC={mat:["Taller de fracciones","Problemas en clase"],nat:["Laboratorio","Guía del cuerpo humano"],soc:["Mapa de Colombia","Línea de tiempo"],tec:["Partes del computador","Presentación digital"],ing:["Vocabulary","Reading"],len:["Comprensión lectora","Cuento corto"],art:["Dibujo","Collage"]};let c=1;
  for(const[g]of CU)for(const m of b.materias)for(const t of[1,2,3])for(const q of t<3?[1,2,3,4,"tri","auto"]:[1,2,"tri","auto"]){
    const e=typeof q==="number"?de([50,50,10,5]):5,id="k"+c++;b.cols.push({id,g,s:m.id,t,k:q,n:q==="tri"?"Prueba trimestral":q==="auto"?"Autoevaluación":`${AC[m.id][q%2]} ${q}`,esc:e,f:["","2026-03-12","2026-06-10","2026-09-17"][t]});b.vals[id]={};
    for(const u of al){if(u.g[0]!==g||az()<.025)continue;let v=lim(u._h+(az()+az()-1)*1.3+(q==="auto"?.5:0),1,5)*e/5;b.vals[id][u.id]=e===50?Math.round(lim(v,10,50)):Math.round(v*10)/10}}
  // asistencia de todo el año
  b.asis={};const FE=new Set("2026-03-23 2026-04-02 2026-04-03 2026-05-01 2026-05-18 2026-06-08 2026-07-20 2026-08-07 2026-08-17 2026-10-12 2026-11-02 2026-11-16 2026-12-08".split(" ")),EV={"2026-02-20":["reunion","Reunión de padres"],"2026-04-24":["salida","Salida al Jardín Botánico"],"2026-05-08":["reunion","Entrega de boletines"],"2026-07-31":["evento","Día de la familia"],"2026-08-28":["reunion","Entrega de boletines"],"2026-09-09":["jornada","Jornada pedagógica"],"2026-10-23":["salida","Salida pedagógica al museo"],"2026-11-06":["profe","Incapacidad de la docente"]};
  const VA=f=>f>="2026-03-30"&&f<="2026-04-01"?"Semana Santa":f>="2026-06-15"&&f<="2026-07-03"?"Vacaciones de mitad de año":f>="2026-10-05"&&f<="2026-10-09"?"Semana de receso":"",inc={};
  for(let d=new Date(2026,0,26,12);d<=new Date(2026,11,11,12);d.setDate(d.getDate()+1)){if(d.getDay()%6===0)continue;const f=dia(d),x=VA(f)?["vacaciones",VA(f)]:FE.has(f)?["festivo","Festivo"]:EV[f];
    for(const[g]of CU){const r=b.asis[g+"|"+f]={tipo:x?x[0]:"clase",txt:x?x[1]:"",ef:!x,m:{},u:g==="601"?"p1":"u2"};if(x)continue;for(const u of al){if(u.g[0]!==g)continue;if(inc[u.id]>0){inc[u.id]--;r.m[u.id]="I";continue}const z=az();r.m[u.id]=z<u._f?"N":z<u._f+.008?(inc[u.id]=2,"I"):z<u._f+.015?"J":z<u._f+.035?"R":"A"}}}
  // trabajos cerrados, entregas e ingresos
  const base={dia:0,t:3,en:"",ien:"",adj:[],rep:false,k:3,u:"u2"};
  b.recursos.push({...base,id:"r5",s:"nat",tipo:"quiz",g:["501","502","503"],lim:20,cal:"auto",pub:dia(hoy-9*D),abre:loc(hoy-9*D),cierra:loc(hoy-4*D),es:"El sistema solar",ies:"Responde las preguntas sobre los planetas.",q:[{p:"¿Cuál es el planeta más cercano al Sol?",k:"una",o:["Venus","Mercurio","Marte"],r:["Mercurio"],v:1},{p:"Marca los planetas rocosos.",k:"varias",o:["Tierra","Júpiter","Marte","Saturno"],r:["Tierra","Marte"],v:2},{p:"¿Cómo se llama nuestra galaxia?",k:"corta",o:[],r:["Vía Láctea"],v:1}]},
    {...base,id:"r6",s:"mat",tipo:"abierta",g:["502"],lim:0,cal:"manual",pub:dia(hoy-7*D),abre:loc(hoy-7*D),cierra:loc(hoy-2*D),es:"Problemas de la vida diaria",ies:"Inventa y resuelve tres problemas con decimales."});
  for(const[r,gs]of[["r5",["501","502","503"]],["r6",["502"]]]){const R=b.recursos.find(x=>x.id===r);for(const g of gs){b.cols.push({id:"c"+r+g,g,s:R.s,t:3,k:3,n:R.es,esc:5,f:R.pub,rec:r});b.vals["c"+r+g]={}}}
  const en=(r,u,ini,dur,x)=>{b.entregas.push({id:"en"+r+u.id,u:u.id,r,ini:new Date(ini).toISOString(),f:new Date(ini+dur*1e3).toISOString(),dur,n:1,nota:null,estado:"ok",...x});if(x.nota!=null)for(const c of b.cols)if(c.rec===r&&c.g===u.g[0])b.vals[c.id]??={},b.vals[c.id][u.id]=x.nota};
  for(const u of al){if(u.g[0]!=="601"&&az()<.86){const R=b.recursos.find(x=>x.id==="r5"),p=u._h/5,R1=["Mercurio"],det=R.q.map((q,i)=>{const ok=az()<p;return{p:q.p,x:ok?q.r:[["Venus"],["Tierra","Júpiter"],["Andrómeda"]][i],r:q.r,v:q.v,k:q.k,ok}}),nota=Math.round(Math.max(1,det.reduce((s,d)=>s+(d.ok?d.v:0),0)/4*5)*10)/10,du=Math.round(200+az()*990);en("r5",u,hoy-(4.3+az()*4)*D,du,{det,sug:nota,nota})}
    if(u.g[0]==="502"){if(az()<.8){const rv=az()<.3;en("r6",u,hoy-(2.2+az()*4)*D,Math.round(600+az()*2400),{txt:"1) Compré 3 jugos de 1,5 cada uno y pagué 4,5. 2) Una cinta de 2,4 metros se corta en 4 partes de 0,6. 3) Corrí 1,2 y luego 0,8 kilómetros: 2 en total.",adj:[],...(rv?{estado:"revisar"}:{nota:Math.round(lim(u._h+az()-.4,1,5)*10)/10,fb:de(["Muy buen trabajo.","Revisa la ubicación de la coma.","Explica mejor el procedimiento."])})})}
      if(u.id!=="u1"&&az()<.5){en("r2",u,hoy-(.1+az()*2.5)*D,Math.round(180+az()*400),{})}}
    for(let i=0;i<14;i++)if(az()<.35)b.accesos.push({u:u.id,f:new Date(hoy-i*D-az()*.4*D-36e5).toISOString()})}
  for(const u of[...prof.map(p=>p.id),"u2","u4","u5"])for(let i=0;i<14;i++)if(az()<.6)b.accesos.push({u,f:new Date(hoy-i*D-az()*.4*D-36e5).toISOString()});
  b.accesos.sort((x,y)=>x.f.localeCompare(y.f));b.v=V_DATOS;b.bono={};b.mispro=demoMis(b);b.juegos=semJuegos(b);return b};
/* Traducciones de la interfaz */
const EN=Object.fromEntries(`Versión de demostración · Datos de ejemplo · Los cambios se guardan solo en este navegador. No ingreses datos reales de estudiantes.|Demonstration version · Sample data · Changes are saved only in this browser. Do not enter real student data.
Mi espacio de aprendizaje|My learning space
Gestión docente|Teaching tools
Mi inicio|My home
Mis materias|My subjects
Mis pendientes|My tasks
Horario y calendario|Schedule & calendar
Mi progreso|My progress
Publicar contenido|Publish content
Historial académico|Academic records
Materias y grupos|Subjects & classes
Organizar horarios|Organize schedules
Mis alumnos|My students
Usuarios y materias|Users & subjects
Usuarios y asignaciones|Users & assignments
Configuración|Settings
Nuestro proyecto|Our project
Aprender también es jugar.|Learning is also playing.
Un pequeño paso cada día te lleva muy lejos. ✦|A small step every day takes you a long way. ✦
Mi aula virtual|My virtual classroom
Materias|Subjects
Pendientes|Tasks
Progreso y calificaciones|Progress & grades
Tu aventura de aprender|Your learning adventure
¡Qué bueno verte por aquí!|So good to see you!
Cada día es una nueva oportunidad para descubrir.|Every day is a new opportunity to discover.
Un espacio para aprender, compartir y crecer.|A place to learn, share and grow.
Aprende · Explora · Diviértete|Learn · Explore · Have fun
Grandes aventuras,|Big adventures,
pequeños descubridores.|little explorers.
Soy Educando, tu amiguito Ofelista. Juntos vamos a ampliar nuestros conocimientos jugando.|I’m Educando, your Ofelista friend. Let’s discover and learn through play.
¡Vamos a aprender!|Let’s learn!
✦ La curiosidad nos une|✦ Curiosity brings us together
¡Tú puedes! ✨|You can do it! ✨
Materias para explorar|Subjects to explore
Actividades pendientes|Pending activities
Promedio / 5,0|Average / 5.0
Actividades completadas|Completed activities
Ver todas ↗|View all ↗
Mi avance|My progress
Docente de ejemplo|Example teacher
recursos|resources
Entrar →|Open →
Tu próxima misión|Your next mission
pendientes|pending
Comenzar|Start
Abrir →|Open →
Actividad|Activity
Mi próximo día|My next school day
Grupo|Class
Ver mi calendario →|View my calendar →
UN CONSEJO DE EDUCANDO|A TIP FROM EDUCANDO
¡Sigue tu propio ritmo!|Go at your own pace!
Mira, pregunta y vuelve a intentarlo. Cada intento te enseña algo nuevo.|Watch, ask and try again. Every attempt teaches you something new.
Proyecto de|Project by
Conoce el proyecto y su creadora ↗|Meet the project and its creator ↗
¿Te ayudo?|Need help?
← Todas las materias|← All subjects
Completado|Completed
Publicado|Published
Entrega|Due
Trimestre|Term
Grado|Grade
Curso|Class
Día|Day
Cada pregunta vale lo mismo. En varias respuestas debes marcar todas las correctas y ninguna incorrecta. La respuesta corta se compara con la clave, ignorando mayúsculas y tildes. Un nuevo intento sustituye al anterior en esta demo.|Each question has the same weight. For multiple answers, select all correct options and no incorrect ones. Short answers are checked against the key, ignoring capitalization and accents. A new attempt replaces the previous one in this demo.
Marca una respuesta.|Select one answer.
Marca todas las respuestas correctas.|Select all correct answers.
Tu respuesta|Your answer
Terminar quiz|Finish quiz
¡Misión completada!|Mission completed!
¡Cada intento cuenta!|Every attempt counts!
Ver mi progreso|View my progress
Correcta|Correct
Sigue practicando|Keep practicing
Clave|Key
Este video se abre en YouTube.|This video opens on YouTube.
Ver video ↗|Watch video ↗
Marcar como revisado|Mark as reviewed
Mi respuesta|My answer
Entregar al docente|Submit to teacher
Actividad entregada. Queda pendiente de revisión docente.|Activity submitted. It is awaiting teacher review.
Mi recorrido de aprendizaje|My learning journey
Descargar CSV|Download CSV
Fecha|Date
Estado|Status
Nota / 5,0|Grade / 5.0
Calificado|Graded
Por revisar|To review
Escala de demostración: 0,0 a 5,0. Las actividades abiertas se muestran pendientes de revisión; no se incluyen en el promedio hasta que el docente las califique. Se muestra el último intento de cada actividad.|Demo grading scale: 0.0 to 5.0. Open responses await teacher review and are excluded from the average until graded. The latest attempt is shown for each activity.
Tu horario|Your timetable
Se muestran los pendientes del grado, curso y trimestre seleccionados. Cambia los filtros para explorar otros grupos.|Your pending tasks for the selected class and term appear here.
Lun|Mon
Mar|Tue
Mié|Wed
Jue|Thu
Vie|Fri
Sáb|Sat
Dom|Sun
Lunes|Monday
Martes|Tuesday
Miércoles|Wednesday
Jueves|Thursday
Viernes|Friday
No hay clases este día.|No classes on this day.
¡Todo al día! No tienes pendientes aquí.|All caught up! Nothing pending here.
Aún no hay recursos en este trimestre.|No resources this term yet.
Aún no hay materias en este grupo.|No subjects in this class yet.
Aún no hay entregas en este trimestre.|No submissions this term yet.
Buscar una materia…|Search for a subject…
Educando te acompaña|Educando is here for you
Estoy contigo en todas las páginas. ¿Qué necesitas hacer?|I’m with you on every page. What do you need to do?
Ayuda guiada disponible. La conversación libre con inteligencia artificial todavía no está conectada.|Guided help is available. Free conversation with artificial intelligence is not connected yet.
Ver mis pendientes|View my tasks
Consultar mi horario|Check my timetable
Para preguntas sobre una actividad, consulta las instrucciones o pregunta a tu docente.|For questions about an activity, check the instructions or ask your teacher.
Retroalimentación|Feedback
Cerrar|Close
Estudiante · demo|Student · demo
Docente · demo|Teacher · demo
Administrador · demo|Administrator · demo
Mis notas|My grades
Mi asistencia|My attendance
Aprendizaje|Learning
Asistencia|Attendance
Comunidad|Community
Muro de noticias|News wall
Directivo · demo|Principal · demo
Cerrado|Closed
Próximamente|Coming soon
Inicio|Home`.split("\n").map(l=>l.split("|")));
