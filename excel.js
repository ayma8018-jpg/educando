"use strict";
/* ===== Excel: leer, crear y formato oficial ===== */
const XL={};
const xe=s=>String(s??"").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
XL.col=n=>{let s="";for(;n>0;n=(n-1)/26|0)s=String.fromCharCode(65+(n-1)%26)+s;return s};
XL.num=c=>[...c].reduce((a,x)=>a*26+x.charCodeAt(0)-64,0);
XL.abrir=async blob=>{let z;try{z=await JSZip.loadAsync(blob)}catch{throw Error("El archivo no es un Excel .xlsx válido. Si es .xls, ábrelo en Excel y guárdalo como .xlsx.")}
  if(!z.file("xl/workbook.xml"))throw Error("El archivo no es un Excel .xlsx válido.");
  const X=s=>new DOMParser().parseFromString(s,"application/xml"),txt=async p=>z.file(p)?z.file(p).async("string"):"";
  const w=X(await txt("xl/workbook.xml")),rel=X(await txt("xl/_rels/workbook.xml.rels")),ss=X(await txt("xl/sharedStrings.xml")||"<sst/>");
  const S=[...ss.getElementsByTagName("si")].map(s=>[...s.getElementsByTagName("t")].filter(t=>t.parentNode.localName!=="rPh").map(t=>t.textContent).join("")),R={};
  for(const r of rel.getElementsByTagName("Relationship"))R[r.getAttribute("Id")]=r.getAttribute("Target");
  const hojas=[];
  for(const s of w.getElementsByTagName("sheet")){const p=(R[s.getAttribute("r:id")]||"").replace(/^\//,""),ruta=p.startsWith("xl/")?p:"xl/"+p,d=X(await txt(ruta)),c={};let mf=0;
    for(const e of d.getElementsByTagName("c")){const ref=e.getAttribute("r"),t=e.getAttribute("t"),v=[...e.childNodes].find(n=>n.localName==="v"),is=e.getElementsByTagName("t");let x;
      if(t==="inlineStr")x=[...is].map(n=>n.textContent).join("");else if(!v||v.textContent==="")continue;else x=t==="s"?S[+v.textContent]:t==="str"?v.textContent:t==="e"?null:+v.textContent;
      if(x!=null){c[ref]=x;mf=Math.max(mf,+ref.match(/\d+/)[0])}}
    hojas.push({n:s.getAttribute("name"),ruta,c,mf})}
  return{zip:z,hojas}};
XL.filas=h=>{const f=[];for(const k in h.c){const[,c,r]=k.match(/([A-Z]+)(\d+)/);(f[r-1]??=[])[XL.num(c)-1]=h.c[k]}return Array.from(f,r=>Array.from(r||[],x=>x??""))};
XL.csv=s=>{s=s.replace(/^﻿/,"");const l=s.split(/\r?\n/)[0],sep=[";","\t",","].sort((a,b)=>l.split(b).length-l.split(a).length)[0],F=[[]];let q=0,c="";
  for(let i=0;i<s.length;i++){const x=s[i];if(q){if(x==='"')s[i+1]==='"'?(c+='"',i++):q=0;else c+=x}else if(x==='"')q=1;else if(x===sep){F.at(-1).push(c);c=""}else if(x==="\n"){F.at(-1).push(c.replace(/\r$/,""));c="";F.push([])}else c+=x}
  F.at(-1).push(c);return F.filter(r=>r.some(x=>x.trim()))};
XL.leerTabla=async f=>/\.csv$|\.txt$/i.test(f.name)?XL.csv(await f.text()):XL.filas((await XL.abrir(f)).hojas[0]);

/* Estilos: 0 normal · 1 título · 2 encabezado · 3 celda · 4 nota · 5 porcentaje · 6 total · 7 suave · 8 rojo · 9 amarillo · 10 verde · 11 gris · 12 nota resaltada · 13 entero */
const EST=(()=>{const f=c=>`<fill><patternFill patternType="solid"><fgColor rgb="FF${c}"/></patternFill></fill>`,x=(n,fo,fi,bo,al)=>`<xf numFmtId="${n}" fontId="${fo}" fillId="${fi}" borderId="${bo}" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center"${al?` horizontal="center" wrapText="1"`:""}/></xf>`;
  return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="1"><numFmt numFmtId="170" formatCode="0.0"/></numFmts><fonts count="5"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="15"/><color rgb="FF164E3D"/><name val="Calibri"/></font><font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font><font><sz val="10"/><color rgb="FF697872"/><name val="Calibri"/></font></fonts><fills count="9"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>${["164E3D","E9EEDB","F8D7D7","FFF3D4","DFF0DF","E6E8E6","F6E5A9"].map(f).join("")}</fills><borders count="2"><border/><border>${["left","right","top","bottom"].map(b=>`<${b} style="thin"><color rgb="FFC9D3CB"/></${b}>`).join("")}</border></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="15">${[x(0,0,0,0),x(0,1,0,0),x(0,2,2,1,1),x(0,0,0,1),x(170,0,0,1,1),x(9,0,0,1,1),x(170,3,3,1,1),x(0,4,0,0),x(0,0,4,1,1),x(0,0,5,1,1),x(0,0,6,1,1),x(0,0,7,1,1),x(170,3,8,1,1),x(0,0,0,1,1),x(170,3,6,1,1)].join("")}</cellXfs></styleSheet>`})();
/* hojas: [{n, w:[anchos], f:[[celda]], fijo:"C6", unir:["A1:F1"], lista:[{r:"C2:C9",v:"A,B"}]}] · celda: valor | {v,s,f} */
XL.crear=async hojas=>{const z=new JSZip,us=new Set,H="http://schemas.openxmlformats.org/";
  const nom=hojas.map(h=>{let n=h.n.replace(/[\\/?*[\]:]/g," ").slice(0,31),b=n,i=2;while(us.has(n.toLowerCase()))n=b.slice(0,27)+" "+i++;us.add(n.toLowerCase());return n});
  z.file("[Content_Types].xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="${H}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${nom.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("")}</Types>`);
  z.file("_rels/.rels",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="${H}package/2006/relationships"><Relationship Id="rId1" Type="${H}officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`);
  z.file("xl/workbook.xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="${H}spreadsheetml/2006/main" xmlns:r="${H}officeDocument/2006/relationships"><sheets>${nom.map((n,i)=>`<sheet name="${xe(n)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join("")}</sheets><calcPr fullCalcOnLoad="1"/></workbook>`);
  z.file("xl/_rels/workbook.xml.rels",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="${H}package/2006/relationships">${nom.map((_,i)=>`<Relationship Id="rId${i+1}" Type="${H}officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join("")}<Relationship Id="rIdS" Type="${H}officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`);
  z.file("xl/styles.xml",EST);
  hojas.forEach((h,i)=>{const fs=h.f.map((r,y)=>`<row r="${y+1}"${h.alto?.[y+1]?` ht="${h.alto[y+1]}" customHeight="1"`:""}>${Array.from(r,(c,x)=>{if(c==null)return"";const o=typeof c==="object"?c:{v:c},a=`r="${XL.col(x+1)}${y+1}" s="${o.s??0}"`,v=o.v;
      if(o.f)return`<c ${a}${typeof v==="string"?' t="str"':""}><f>${xe(o.f)}</f><v>${xe(v??"")}</v></c>`;
      if(v==null||v==="")return`<c ${a}/>`;return typeof v==="number"?`<c ${a}><v>${v}</v></c>`:`<c ${a} t="inlineStr"><is><t xml:space="preserve">${xe(v)}</t></is></c>`}).join("")}</row>`).join("");
    const fj=h.fijo&&h.fijo.match(/([A-Z]+)(\d+)/),xs=fj?XL.num(fj[1])-1:0,ys=fj?fj[2]-1:0;
    z.file(`xl/worksheets/sheet${i+1}.xml`,`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="${H}spreadsheetml/2006/main"><sheetPr><tabColor rgb="FF${i%2?"F4C542":"164E3D"}"/><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView showGridLines="0" workbookViewId="0">${fj?`<pane${xs?` xSplit="${xs}"`:""}${ys?` ySplit="${ys}"`:""} topLeftCell="${h.fijo}" activePane="${xs&&ys?"bottomRight":xs?"topRight":"bottomLeft"}" state="frozen"/>`:""}</sheetView></sheetViews><sheetFormatPr defaultRowHeight="17"/>${h.w?`<cols>${h.w.map((w,k)=>`<col min="${k+1}" max="${k+1}" width="${w}" customWidth="1"/>`).join("")}</cols>`:""}<sheetData>${fs}</sheetData>${h.unir?.length?`<mergeCells count="${h.unir.length}">${h.unir.map(m=>`<mergeCell ref="${m}"/>`).join("")}</mergeCells>`:""}${h.lista?.length?`<dataValidations count="${h.lista.length}">${h.lista.map(l=>`<dataValidation type="list" allowBlank="1" showErrorMessage="1" sqref="${l.r}"><formula1>"${xe(l.v)}"</formula1></dataValidation>`).join("")}</dataValidations>`:""}<pageMargins left="0.4" right="0.4" top="0.5" bottom="0.5" header="0.3" footer="0.3"/><pageSetup orientation="landscape" fitToHeight="0"/></worksheet>`)});
  return z.generateAsync({type:"blob",compression:"DEFLATE"})};

/* ---------- formato oficial ---------- */
const OF={};const PER=["","PRIMERO","SEGUNDO","TERCERO","CUARTO"];
const sinT=s=>s.normalize("NFD").replace(/[̀-ͯ]/g,"").toUpperCase();
OF.abr=m=>{const p=sinT(m).trim().split(/\s+/);return p.length>1?p[0][0]+"_ "+p[1].slice(0,2).padEnd(2):p[0].slice(0,5)};
const r1=n=>Math.round(n*100)/100;
/* cambia solo el valor de una celda y conserva su formato y su fórmula */
const pon=(x,ref,v,t)=>{let ok=0;const s=x.replace(new RegExp(`<c r="${ref}"((?: [^>]*?)?)(?:/>|>([\\s\\S]*?)</c>)`),(_,a,d="")=>{ok=1;a=a.replace(/ t="\w+"/,"");const f=d.match(/<f[^>]*?\/>|<f[\s\S]*?<\/f>/)?.[0]||"";
  return v==null&&!f?`<c r="${ref}"${a}/>`:`<c r="${ref}"${a}${t?` t="${t}"`:""}>${f}<v>${v}</v></c>`});return[s,ok]};
/* a: {c:[4],h,i,j,nj} */
OF.notasFila=(x,r,a)=>{let falla=0;const P=(c,v,t)=>{const[s,ok]=pon(x,c+r,v,t);x=s;if(!ok&&v!=null)falla=1};
  ["C","D","E","F"].forEach((c,k)=>P(c,a.c[k]??null));P("H",a.h??null);P("I",a.i??null);if("j"in a){P("K",a.j||null);P("L",a.nj||null)}
  const n=a.c.filter(v=>v!=null);if(n.length){const g=n.reduce((s,v)=>s+v,0)/n.length*.7;P("G",g);P("J",g+(a.h||0)*.2+(a.i||0)*.1)}else{P("G","#DIV/0!","e");P("J","#DIV/0!","e")}
  return[x,falla]};
OF.generar=async hojas=>{const z=new JSZip,S=[],idx=new Map,ix=s=>{if(!idx.has(s)){idx.set(s,S.length);S.push(s)}return idx.get(s)};
  for(const p in PLANTILLA)if(!/worksheets\/|workbook\.xml|Content_Types|app\.xml/.test(p))z.file(p,PLANTILLA[p],p.endsWith(".jpg")?{base64:true}:{});
  const T=["Periodo","COLEGIO OFELIA URIBE DE ACOSTA I.E.D.","","No","E S T U D I A N T E S","Autonomia de docente","Pruebas y competencias","Autoevaluacion","Final","Fallas J","Fallas NJ","Def"],us=new Set,noms=[];
  hojas.forEach((h,k)=>{let x=PLANTILLA[`xl/worksheets/sheet${k?2:1}.xml`];const n=h.al.length,ex=Math.max(0,n-35);
    x=x.replace(/t="s"><v>(\d+)<\/v>/g,(_,i)=>`t="s"><v>${ix(i==="0"?"Periodo: "+PER[h.t]:i==="2"||i==="262"?`Profesor: ${sinT2(h.prof)}    Materia:  ${sinT(h.mat)}   Curso: ${h.curso}`:i==="82"?"www.syscolegios.com":T[i])}</v>`);
    if(ex){const f39=x.match(/<row r="39"[\s\S]*?<\/row>/)[0];x=x.replace(/r="((?:[A-Z]+)?)(40|42)"/g,(_,c,r)=>`r="${c}${+r+ex}"`).replace(/E42:H42/g,`E${42+ex}:H${42+ex}`).replace(/ref="E42"/g,`ref="E${42+ex}"`).replace(/([CFGIJHKL])39(?=["\s])(?!<)/g,(m,c)=>m).replace('ref="G5:G39"',`ref="G5:G${n+4}"`).replace('ref="J5:J39"',`ref="J5:J${n+4}"`).replace("H5:I39 C5:F39",`H5:I${n+4} C5:F${n+4}`).replace("K5:L39",`K5:L${n+4}`).replace("A1:AZ42",`A1:AZ${42+ex}`);
      let m="";for(let r=40;r<40+ex;r++)m+=f39.replace(/r="((?:[A-Z]+)?)39"/g,`r="$1${r}"`).replace(/(<c r="A\d+"[^>]*>)<v>35<\/v>/,`$1<v>${r-4}</v>`);x=x.replace(f39,()=>f39+m)}
    h.al.forEach((a,i)=>{const r=i+5;x=pon(x,"B"+r,ix(a.n),"s")[0];if(a.cod)x=pon(x,"AZ"+r,ix(a.cod),"s")[0];x=OF.notasFila(x,r,a)[0]});
    for(let r=n+5;r<=39;r++){for(const c of["A","G","J"])x=x.replace(new RegExp(`(<c r="${c}${r}"[^>]*?)(?: t="\\w+")?>[\\s\\S]*?</c>`),"$1/>")}
    if(!n)x=x.replace(/<c r="[GJ]5"[^>]*\/>/g,m=>m);
    let nm=(h.curso+OF.abr(h.mat)).slice(0,31),b=nm,i=1;while(us.has(nm))nm=b+" "+i++;us.add(nm);noms.push(nm);
    z.file(`xl/worksheets/sheet${k+1}.xml`,k?x.replace(/rgb="FF\w{6}"/,`rgb="FF${k%2?"0094FF":"66FF33"}"`).replace(/00000000-0001-0000-\w{4}/,`00000000-0001-0000-${k.toString(16).padStart(2,"0")}00`):x);
    z.file(`xl/worksheets/_rels/sheet${k+1}.xml.rels`,PLANTILLA[`xl/worksheets/_rels/sheet${k?2:1}.xml.rels`])});
  z.file("xl/sharedStrings.xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" uniqueCount="${S.length}">${S.map(s=>`<si><t xml:space="preserve">${xe(s)}</t></si>`).join("")}</sst>`);
  z.file("xl/workbook.xml",PLANTILLA["xl/workbook.xml"].replace("<sheets></sheets>",`<sheets>${noms.map((n,i)=>`<sheet name="${xe(n)}" sheetId="${i+1}" r:id="rId${100+i}"/>`).join("")}</sheets>`).replace(/<calcPr[^>]*\/>/,'<calcPr calcId="191029" concurrentCalc="0" fullCalcOnLoad="1"/>'));
  z.file("xl/_rels/workbook.xml.rels",PLANTILLA["xl/_rels/workbook.xml.rels"].replace("</Relationships>",noms.map((_,i)=>`<Relationship Id="rId${100+i}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join("")+"</Relationships>"));
  z.file("[Content_Types].xml",PLANTILLA["[Content_Types].xml"].replace("</Types>",noms.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("")+"</Types>"));
  z.file("docProps/app.xml",PLANTILLA["docProps/app.xml"]);
  return z.generateAsync({type:"blob",compression:"DEFLATE"})};
const sinT2=s=>s.toUpperCase();
/* lee el archivo que baja de SysColegios */
OF.leer=async blob=>{const l=await XL.abrir(blob),hs=[];
  for(const h of l.hojas){const m=String(h.c.C2||"").match(/Profesor:\s*(.*?)\s*Materia:\s*(.*?)\s*Curso:\s*(\S+)/i);if(!m)continue;
    const t=PER.findIndex(p=>p&&String(h.c.B1||"").toUpperCase().includes(p)),al=[];
    for(let r=5;r<=h.mf;r++){const n=h.c["B"+r];if(typeof n!=="string"||!n.trim())continue;const v=c=>typeof h.c[c+r]==="number"?h.c[c+r]:null,z=String(h.c["AZ"+r]||""),k=z.match(/^([^-]+)-(\d+)-(\d)-(.+)$/);
      al.push({r,n:n.trim().replace(/\s+/g," "),cod:k?.[1]||"",cm:k?.[2]||"",cc:k?.[4]||"",c:["C","D","E","F"].map(v),h:v("H"),i:v("I"),j:v("K"),nj:v("L")})}
    if(al.length)hs.push({n:h.n,ruta:h.ruta,prof:m[1],mat:m[2],curso:m[3],t:t<1?+(al[0].az?.[3]||1):t,al})}
  if(!hs.length)throw Error("No encontré el formato oficial en ese archivo. Debe ser el de definitivas que baja de SysColegios.");
  return{zip:l.zip,hojas:hs}};
/* llena las notas en el archivo original sin tocar nada más */
OF.llenar=async(blob,dar)=>{const l=await OF.leer(blob);let n=0,falta=[];
  for(const h of l.hojas){let x=await l.zip.file(h.ruta).async("string"),toca=0;for(const a of h.al){const v=dar(h,a);if(v===undefined)continue;if(!v){falta.push(a.n);continue}const[y,e]=OF.notasFila(x,a.r,v);x=y;if(e)falta.push(a.n+" (celda ausente)");n++;toca=1}if(toca)l.zip.file(h.ruta,x)}
  return{blob:await l.zip.generateAsync({type:"blob",compression:"DEFLATE"}),n,falta}};
