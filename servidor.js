"use strict";
/* ===== Versión pública: ingreso, sincronización y archivos en Supabase ===== */
if(SERVIDOR){
const U=SERVIDOR.url,KS="educando-sesion";let ses=null,foto=new Map,vs={},reloj2,enviando=null,uidA="";
const alm=()=>{for(const a of[sessionStorage,localStorage])try{const s=JSON.parse(a.getItem(KS));if(s)return[a,s]}catch{}return[sessionStorage,null]};
const ponSes=(s,a=alm()[0])=>{ses=s;for(const x of[sessionStorage,localStorage])x.removeItem(KS);if(s)a.setItem(KS,JSON.stringify(s))};
const correo=d=>`d${String(d).trim().toLowerCase()}@educando.invalid`;
const ERRS={invalid_credentials:"El documento o la contraseña no son correctos.",user_banned:"Tu usuario está desactivado.",weak_password:"La contraseña es muy fácil. Usa al menos 8 caracteres.",same_password:"La contraseña nueva debe ser distinta.",over_request_rate_limit:"Demasiados intentos. Espera un momento."};
async function pedir(ruta,o={},lib){if(!lib)await token();let r;try{r=await fetch(U+ruta,{...o,headers:{apikey:SERVIDOR.clave,...(lib?{}:{Authorization:"Bearer "+ses.t}),...(o.body&&!(o.body instanceof Blob)?{"Content-Type":"application/json"}:{}),...o.headers}})}catch{throw Error("No hay conexión con el servidor. Revisa tu internet.")}
  if(r.ok)return r;const e=await r.json().catch(()=>({}));if(r.status===401&&!lib){salir();throw Error("Tu sesión terminó. Ingresa de nuevo.")}throw Error(ERRS[e.error_code||e.code]||(e.code==="P0001"||e.propio?e.message:"")||"El servidor no pudo completar la acción. Inténtalo de nuevo.")}
const js=(m,b)=>({method:m,body:JSON.stringify(b)}),rpc=async(n,b={})=>{const r=await pedir("/rest/v1/rpc/"+n,js("POST",b)),t=await r.text();return t?JSON.parse(t):null};
const desdeR=(r,a)=>ponSes({t:r.access_token,r:r.refresh_token,v:Date.now()+r.expires_in*1e3,u:r.user.id},a);let ren=null;
async function token(){if(!ses)throw Error("Ingresa de nuevo.");if(ses.v-Date.now()>6e4)return;ren??=pedir("/auth/v1/token?grant_type=refresh_token",js("POST",{refresh_token:ses.r}),1).then(r=>r.json()).then(r=>desdeR(r)).catch(e=>{if(!/conexión/.test(e.message))salir();throw e}).finally(()=>ren=null);await ren}

/* ---------- diferencias entre lo que hay aquí y el servidor ---------- */
const CFG=["cal","trim","oficial"],LIS=["grupos","materias","usuarios","recursos","cols","bloques","avisos","entregas","accesos","juegos","mispro"];
function plano(){const m=new Map,p=(c,i,d)=>m.set(c+"\t"+i,JSON.stringify(d));for(const c of LIS)for(const x of db[c]){if(c==="accesos"&&!x.id)x.id=uid();const{acc,hay,...d}=x;p(c,x.id,d)}db.asig.forEach(a=>p("asig",a.s+"|"+a.g,a));for(const c of["manual","bono","asis"])for(const k in db[c])p(c,k,db[c][k]);CFG.forEach(k=>db[k]&&p("config",k,db[k]));return m}
const copiaV=()=>{const o={};for(const k in db.vals)o[k]={...db.vals[k]};return o};
const ORD=["config","grupos","materias","asig","usuarios","recursos","cols","vals"];
function cambiosP(){const n=plano(),o=[],cs=new Set(db.cols.map(c=>c.id));for(const[k,v]of n)if(foto.get(k)!==v){const[c,id]=k.split("\t");o.push({c,id,d:JSON.parse(v)})}
  for(const k in db.vals){if(!cs.has(k))continue;const a=vs[k]||{},b=db.vals[k],d={};let h=0;for(const u in b)if(a[u]!==b[u]){d[u]=b[u];h=1}for(const u in a)if(!(u in b)){d[u]=null;h=1}if(h)o.push({c:"vals",id:k,d})}
  const or=x=>(i=>i<0?99:i)(ORD.indexOf(x.c));o.sort((a,b)=>or(a)-or(b));const del=[];for(const k of foto.keys())if(!n.has(k)){const[c,id]=k.split("\t");if(c!=="accesos"&&c!=="usuarios")del.push({c,id,d:null})}
  return{ops:[...o,...del.sort((a,b)=>or(b)-or(a))],n,v:copiaV()}}
const nube=m=>{let e=$(".nube");if(!m)return e?.remove();if(!e){e=document.createElement("div");e.className="nube";document.body.append(e)}e.textContent=m};
async function enviar(){clearTimeout(reloj2);reloj2=0;if(enviando){await enviando;return enviar()}if(!ses||!uidA||est())return;const{ops,n,v}=cambiosP();if(!ops.length)return;
  enviando=(async()=>{nube("Guardando…");try{for(let i=0;i<ops.length;i+=400){if(ops.length>400)nube(`Guardando… ${Math.round(i/ops.length*100)} %`);await rpc("cambios",{ops:ops.slice(i,i+400)})}foto=n;vs=v;nube()}catch(e){nube();await traerTodo().catch(()=>{});pintar();previa("No se guardó el cambio",`<p>${esc(e.message)}</p><p>La página volvió a lo último que guardó el servidor.</p>`);throw e}})();try{await enviando}finally{enviando=null}}
guardar=()=>{try{localStorage.setItem(KEY+"-ui",JSON.stringify(ui))}catch{}if(uidA&&!est()){clearTimeout(reloj2);reloj2=setTimeout(()=>enviar().catch(()=>{}),600)}};
const pendiente=()=>reloj2||enviando;addEventListener("beforeunload",e=>{if(pendiente()&&cambiosP().ops.length)e.preventDefault()});
async function traerTodo(entra=false){const t0=Date.now(),o=await rpc("cargar",{entra}),{yo:y,ms,config={},...r}=o;desf=Math.round(ms-(t0+Date.now())/2);db={v:V_DATOS,...VACIO(),...r,...config};for(const c of LIS.concat("asig","intentos"))db[c]??=[];db.recursos.forEach(x=>{x.q?.forEach(q=>q.r??=[]);x.yt??=""});if(uidA!==y&&ui.uid!==y)ui={...ui,vista:"inicio",tabs:[],s:"",g:"",corte:"0"};uidA=ui.uid=y;db.usuarios.sort((a,b)=>a.n.localeCompare(b.n));foto=plano();vs=copiaV()}
setInterval(async()=>{if(!uidA||document.hidden||dlg.open||pendiente()||/INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName))return;try{await traerTodo();if(!dlg.open)pintar()}catch{}},12e4);

/* ---------- alumno ---------- */
jugarR=async(m,p,s)=>{const o=await rpc("jugar",{mis:m,pts:p,seg:s});if(db.clase&&!esSab(o.m))db.clase.p+=o.p-(db.juegos.find(x=>x.id===o.id)?.p||0);ponJuego(o);return o};
const poneE=e=>{db.entregas=db.entregas.filter(x=>!(x.r===e.r&&x.u===e.u));db.entregas.push(e);db.intentos=db.intentos.filter(x=>!(x.r===e.r&&x.u===e.u));const r=rec(e.r);if(r)ponNota(r,e.u,e.nota)};
abrirR=async r=>{const i=await rpc("abrir_trabajo",{rec:r.id});db.intentos.push(i);return i};
entregarR=async(r,d,resp)=>{clearTimeout(tb);const e=await rpc("entregar",{rec:r.id,resp:resp||{},txt:d.txt||"",adj:d.adj||[]});poneE(e);return e};
let tb;borradorR=i=>{clearTimeout(tb);tb=setTimeout(()=>rpc("borrador",{rec:i.r,resp:i.bor}).catch(()=>{}),1500)};

/* ---------- archivos ---------- */
Object.assign(Arch,{async guardar(f){if(f.size>15*1048576)throw Error(`«${f.name}» pesa más de 15 MB.`);await token();const id=ses.u+"/"+uid();await pedir("/storage/v1/object/archivos/"+id,{method:"POST",body:f,headers:{"Content-Type":f.type||"application/octet-stream"}});this.mem.set(id,f);return{id,n:f.name,tam:f.size,tipo:f.type}},
  async leer(id){if(this.mem.has(id))return this.mem.get(id);try{const b=await(await pedir("/storage/v1/object/authenticated/archivos/"+id)).blob();this.mem.set(id,b);return b}catch{return null}},
  async borrar(id){this.mem.delete(id);await pedir("/storage/v1/object/archivos",js("DELETE",{prefixes:[id]}))}});

/* ---------- ingreso ---------- */
const marco=f=>{$("#aviso").textContent="Versión de prueba de un proyecto de investigación · Usa solo datos ficticios.";$("#ayuda").hidden=true;$("#app").className="";$("#app").innerHTML=`<div class="ent"><button type="button" class="btn s idi" data-a="idiomaE" translate="no">${L()==="en"?"Español":"English"}</button><div class="pz"><img src="${CONFIG.mascota}" alt="Educando saluda"><h1>${esc(CONFIG.nombre)}</h1><p>${esc(CONFIG.lema)}</p></div><div class="pf"><img class="esc3" src="${CONFIG.escudo3d}" alt="">${f}</div></div>`;scrollTo(0,0)};
const cl=(n,l,a)=>cf(l,`<input type="password" name="${n}" required minlength="8" autocomplete="${a}">`);
const vIngreso=()=>marco(`<form data-f="ingreso"><h2>Ingresa a tu aula</h2><p>Usa tu número de documento y tu contraseña.</p>${cf("Documento",'<input name="doc" required autocomplete="username" autocapitalize="none">')}${cf("Contraseña",'<input type="password" name="clave" required autocomplete="current-password">')}<label class="op" style="margin-top:14px"><input type="checkbox" name="rec">Mantener la sesión en este equipo</label>${ERR}<button class="btn">Ingresar</button><p style="margin-top:18px"><small>¿Olvidaste tu contraseña? Pídele una nueva a tu profesor o al directivo.</small></p></form>`);
const vInicio=()=>marco(`<form data-f="iniciar"><h2>Crear el administrador</h2><p>Este paso se hace una sola vez, con el código de activación.</p>${cf("Código de activación",'<input name="codigo" required autocomplete="off">')}${cf("Nombre completo",'<input name="n" required autocomplete="name">')}${cf("Número de documento",'<input name="doc" required pattern="[0-9A-Za-z\\-]{4,20}" autocomplete="username">')}${cl("clave","Contraseña (mínimo 8 caracteres)","new-password")}${cl("clave2","Repite la contraseña","new-password")}${ERR}<button class="btn">Crear administrador</button></form>`);
const vNueva=()=>marco(`<form data-f="nuevaClave"><h2>Crea tu contraseña</h2><p>La que te entregaron es temporal. Escribe una que solo sepas tú.</p>${cl("clave","Contraseña nueva (mínimo 8 caracteres)","new-password")}${cl("clave2","Repite la contraseña","new-password")}${ERR}<button class="btn">Guardar y entrar</button></form>`);
const salir=()=>{uidA="";clearTimeout(reloj2);reloj2=0;ponSes(null);db={v:V_DATOS,...VACIO()};foto=new Map;vs={};Arch.mem.clear();cerrar();vIngreso()};
async function comenzar(){await traerTodo(true);if(yo().temp)return vNueva();$("#ayuda").hidden=false;pintar(1);bienvenida()}
const entraCon=async(doc,clave,a)=>desdeR(await(await pedir("/auth/v1/token?grant_type=password",js("POST",{email:correo(doc),password:clave}),1)).json(),a);
const cuentas=async(b,lib)=>(await pedir("/functions/v1/cuentas",js("POST",b),lib)).json();
const dos=d=>d.get("clave")!==d.get("clave2")?"Las contraseñas no coinciden.":d.get("clave").length<8?"Usa al menos 8 caracteres.":"";
const cambiaC=async c=>{await pedir("/auth/v1/user",js("PUT",{password:c}));await rpc("clave_cambiada")};
Object.assign(F,{
async ingreso(f){const d=new FormData(f);await entraCon(d.get("doc"),d.get("clave"),d.has("rec")?localStorage:sessionStorage);try{await comenzar()}catch(e){ponSes(null);throw e}},
async iniciar(f){const d=new FormData(f),m=dos(d);if(m)return m;await cuentas({accion:"iniciar",codigo:d.get("codigo").trim(),n:d.get("n").trim(),doc:d.get("doc").trim(),tdoc:"CC",clave:d.get("clave")},1);history.replaceState(null,"",location.pathname);await entraCon(d.get("doc"),d.get("clave"),sessionStorage);await comenzar()},
async nuevaClave(f){const d=new FormData(f),m=dos(d);if(m)return m;await cambiaC(d.get("clave"));await comenzar()},
async miClave(f){const d=new FormData(f),m=dos(d);if(m)return m;await cambiaC(d.get("clave"));cerrar();toast("Contraseña cambiada.")},
async idioma(f){await rpc("idioma",{l:f.l.value});yo().lang=f.l.value;foto=plano();cerrar();pintar();toast("Preferencia guardada.")}
});
const tandas=async ids=>{const o=[];for(let i=0;i<ids.length;i+=15){nube(`Creando accesos… ${i} de ${ids.length}`);o.push(...(await cuentas({accion:"acceso",ids:ids.slice(i,i+15)})).accesos)}nube();o.forEach(a=>{const u=usu(a.id);if(u){u.acc=true;u.temp=true}});foto=plano();return o};
Object.assign(A,{
idiomaE(){try{localStorage.setItem("educando-idioma",L()==="en"?"es":"en")}catch{}location.reload()},
async salir(){await enviar().catch(()=>{});pedir("/auth/v1/logout?scope=local",{method:"POST"}).catch(()=>{});salir()},
miClave(){abrir("Cambiar mi contraseña",`<form data-f="miClave">${cl("clave","Contraseña nueva (mínimo 8 caracteres)","new-password")}${cl("clave2","Repite la contraseña","new-password")}${pie("Guardar contraseña")}</form>`)},
acceso(id){const u=usu(id);confirmar(u.acc?"Nueva contraseña":"Crear acceso",`Se creará una contraseña temporal para ${esc(u.n)}.${u.acc?" La que usa ahora dejará de servir.":""}`,"Crear contraseña",async()=>{try{await enviar();const a=(await tandas([id]))[0];if(!a)throw Error("No se pudo crear el acceso. Revisa su documento.");pintar();abrir("Acceso listo",`<p>${esc(u.n)} ingresa con:</p><p>Documento: <b>${esc(u.doc)}</b></p><p>Contraseña temporal:</p><p class="clave">${esc(a.clave)}</p><p>Entrégasela en privado. Solo se muestra esta vez, y al entrar deberá cambiarla.</p>`)}catch(e){nube();toast(e.message)}})},
accesosLista(){const ids=$$("#tus tbody tr:not([hidden]) [data-a=acceso]").map(b=>b.dataset.id).filter(i=>!usu(i).acc&&usu(i).on);if(!ids.length)return toast("Todos los de la lista con documento ya tienen acceso.");confirmar("Crear accesos",`Se crearán contraseñas temporales para ${ids.length} personas de la lista y se descargará un Excel con ellas. Guárdalo en un lugar seguro: no se puede volver a descargar.`,"Crear accesos",async()=>{try{await enviar();const o=await tandas(ids),S=v=>({v,s:2}),C=v=>({v,s:3});await bajar("accesos educando.xlsx",await XL.crear([{n:"Accesos",w:[40,14,12,18,20],fijo:"A4",f:[[{v:"Accesos a Educando",s:1}],[{v:"Contraseñas temporales: cada persona la cambia al entrar.",s:7}],["Nombre","Rol","Curso","Documento","Contraseña temporal"].map(S),...o.map(a=>{const u=usu(a.id);return[C(u.n),C(ROL[u.rol]),C((u.g||[]).join(", ")),C(u.doc),C(a.clave)]})]}]));pintar();toast(`${o.length} accesos creados.`)}catch(e){nube();toast(e.message)}})},
prueba(){confirmar("Cargar datos de prueba","Se agregarán 120 alumnos ficticios, profesores, notas, asistencia y trabajos. Después crea accesos para los que quieras usar. Tarda cerca de un minuto.","Cargar datos",async()=>{const s=semilla(),me=yo();s.avisos.forEach(a=>{if(a.u==="u3")a.u=me.id});db={...s,usuarios:[me,...s.usuarios.filter(u=>u.rol!=="admin")],intentos:[]};try{await enviar();ui.g="502";ui.grado=5;await traerTodo();pintar(1);toast("Datos de prueba cargados.")}catch{}})},
vaciar(){confirmar("Vaciar la plataforma","Se borrarán todos los usuarios que no sean administradores, con sus accesos, notas, asistencia, trabajos y noticias. <b>No se puede deshacer.</b>","Borrar todo",async()=>{try{await rpc("vaciar");ui={...ui,g:"",tabs:[]};await traerTodo();pintar(1);toast("Plataforma vacía.")}catch(e){toast(e.message)}})}
});
const conf0=V.config;V.config=()=>conf0().replace(/<div class="card"><h3[^>]*>Datos de la demostración[\s\S]*$/,"")+(yo().rol==="admin"?`<div class="card"><h3 style="margin-bottom:12px">Datos</h3><p class="m">Descarga una copia de todo, o carga alumnos ficticios para ensayar.</p><button type="button" class="btn s" style="min-height:42px" data-a="json">Descargar copia JSON</button> ${db.usuarios.length<3?'<button type="button" class="btn" data-a="prueba">Cargar datos de prueba</button>':'<button type="button" class="btn r" data-a="vaciar">Vaciar la plataforma</button>'}</div>`:"");
const proy0=V.proyecto;V.proyecto=()=>proy0().replace(/<div class="card dos">[\s\S]*$/,`<div class="card dos"><h2 style="margin-bottom:12px">Versión de prueba</h2><p>Cada persona entra con su documento y su contraseña, y ve solo lo que corresponde a su perfil. Los cuestionarios se califican en el servidor.</p><div class="note">Es un proyecto de investigación en etapa de ensayo. Usa únicamente datos ficticios.</div></div>`);
(async()=>{if(location.hash==="#inicio")return vInicio();const[,s]=alm();if(!s)return vIngreso();ses=s;try{await comenzar()}catch(e){if(ses)marco(`<h2>No pudimos abrir tu aula</h2><p>${esc(e.message)}</p><p><button type="button" class="btn" data-a="salir">Volver a ingresar</button></p>`)}})();
addEventListener("hashchange",()=>{if(location.hash==="#inicio"&&!ses)vInicio()});
}
