const fs=require("fs"),path=require("path");global.window=global;
// Uso: node tools/generar_scorm.js   (requiere Node y Python 3 para armar los zips)
// Lee data/*.js y escribe moodle/scorm/: un paquete SCORM 1.2 por módulo (SCORM_Mxx.zip),
// con los capítulos del módulo y su examen de 5 preguntas (aprobación 80 %), más portada_general.html.
const root=path.resolve(__dirname,"..");
const files=["core","catalog",...Array.from({length:14},(_,i)=>"m"+String(i).padStart(2,"0")),...Array.from({length:13},(_,i)=>"ext/e"+String(i).padStart(2,"0")),"ext/bars","ext2/x00_catalogo","ext2/x01","ext2/x02","ext2/x03","ext2/x04","ext2/x05","ext2/x06","ext2/x07","ext2/x08","ext2/x09","ext2/x11","ext2/x12","ext/offshore","annex","ext/accidentes","exams"];
for(const f of files){const p=path.join(root,"data",f+".js");if(f==="ext/accidentes"&&!fs.existsSync(p))continue;(0,eval)(fs.readFileSync(p,"utf8"));}
COURSE.finalize();
const EX=COURSE.exams||{}, PASS=80, SITE="https://curso-dve-hems.vercel.app";
const out=path.join(root,"moodle","scorm");fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
const xml=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const css=fs.readFileSync(path.join(root,"styles.css"),"utf8")+`
.sc-top{position:sticky;top:0;z-index:20;display:flex;align-items:center;gap:12px;background:var(--blue);color:#fff;padding:8px 14px;border-bottom:4px solid var(--orange)}
.sc-top img{height:34px;background:#fff;border-radius:4px;padding:2px}.sc-top .t{font-weight:600;font-size:.95rem}
.sc-wrap{display:flex;min-height:calc(100vh - 56px)}.sc-nav{width:280px;flex:none;position:sticky;top:56px;height:calc(100vh - 56px);align-self:flex-start;background:#fff;border-right:1px solid var(--line);padding:10px;overflow-y:auto}
.sc-main{flex:1;width:100%;max-width:none;padding:20px 28px 60px;min-width:0}.sc-main img,.sc-main svg{max-width:100%;height:auto}
.sc-pager{display:flex;justify-content:space-between;gap:10px;margin-top:30px;border-top:1px solid var(--line);padding-top:14px}
.nav-item.done:before{content:"✓ ";color:var(--ok)}
.q label{display:block;padding:6px 8px;border-radius:6px;cursor:pointer}.q label:hover{background:#f0f4fb}
.result{padding:14px 18px;border-radius:10px;font-weight:600;margin:16px 0}
.sc-main{overflow-wrap:break-word}.sc-main pre,.sc-main .callout{overflow-x:auto;white-space:pre-wrap}.sc-main iframe,.sc-main video{max-width:100%}.kpi,.aud{flex-wrap:wrap}
.sc-sel{display:none}
@media(max-width:800px){.sc-sel{display:block;width:100%;padding:10px;font-size:1rem;border:1px solid var(--line);border-radius:8px;background:#fff}.sc-nav .nav-item{display:none}.sc-wrap{display:block}.sc-nav{width:auto;position:static;height:auto;border-right:0;border-bottom:1px solid var(--line)}.sc-main{padding:14px}}`;
// API SCORM 1.2 + navegación + examen (funciona también sin LMS, para vista previa)
const runtime=`
var API=(function(){var w=window,n=0;while(w&&n<12){if(w.API)return w.API;if(w.parent===w)break;w=w.parent;n++;}if(window.opener&&window.opener.API)return window.opener.API;return null;})();
var LMS={ok:false,init:function(){if(API){this.ok=String(API.LMSInitialize(""))=="true";}},
 get:function(k){return API?String(API.LMSGetValue(k)||""):""},set:function(k,v){if(API)API.LMSSetValue(k,String(v))},
 commit:function(){if(API)API.LMSCommit("")},finish:function(){if(API){API.LMSCommit("");API.LMSFinish("")}}};
var t0=Date.now(),cur=0,state={seen:[],best:null};
function fmtTime(ms){var s=Math.round(ms/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60);s=s%60;function p(x){return(x<10?"0":"")+x}return p(h)+":"+p(m)+":"+p(s)}
function save(){LMS.set("cmi.core.lesson_location",cur);LMS.set("cmi.suspend_data",JSON.stringify(state));LMS.commit()}
function nav(){var h='<select class="sc-sel" aria-label="Capítulos">';D.pages.forEach(function(p,i){h+='<option value="'+i+'"'+(i==cur?" selected":"")+'>'+(state.seen.indexOf(i)>=0?"✓ ":"")+p.t+'</option>'});h+='</select>';D.pages.forEach(function(p,i){h+='<button class="nav-item'+(i==cur?" active":"")+(state.seen.indexOf(i)>=0?" done":"")+'" data-i="'+i+'">'+p.t+'</button>'});document.getElementById("nav").innerHTML=h}
function show(i){cur=i;if(state.seen.indexOf(i)<0)state.seen.push(i);var p=D.pages[i],m=document.getElementById("main");
 m.innerHTML=(p.exam?exam():'<h1>'+p.t+'</h1>'+p.h)+'<div class="sc-pager">'+(i>0?'<button class="btn ghost" data-i="'+(i-1)+'">← Anterior</button>':'<span></span>')+(i<D.pages.length-1?'<button class="btn" data-i="'+(i+1)+'">Siguiente →</button>':'<span></span>')+'</div>';
 wrap(m);nav();window.scrollTo(0,0);document.querySelector(".sc-main").scrollTop=0;
 var st=LMS.get("cmi.core.lesson_status");if(!D.exam.length&&state.seen.length>=D.pages.length){if(st!="completed")LMS.set("cmi.core.lesson_status","completed")}else if(st!="passed"&&st!="failed"&&st!="completed")LMS.set("cmi.core.lesson_status","incomplete");save()}
function wrap(m){m.querySelectorAll("table").forEach(function(t){if(t.parentElement.classList.contains("tbl"))return;var w=document.createElement("div");w.className="tbl";t.parentNode.replaceChild(w,t);w.appendChild(t)});
 m.querySelectorAll("svg.fig").forEach(function(g){if(g.parentElement.classList.contains("figscroll"))return;var vb=(g.getAttribute("viewBox")||"").split(/[ ,]+/).map(Number);if(!(vb[2]/vb[3]>1.5))return;g.classList.add("wide");var w=document.createElement("div");w.className="figscroll";g.parentNode.replaceChild(w,g);w.appendChild(g)})}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
var order=[];
function exam(){order=shuffle(D.exam.map(function(_,i){return i}));
 var h='<h1>Examen del módulo</h1><p>'+D.exam.length+' preguntas. Para aprobar hace falta el '+D.pass+' %. La nota queda registrada en el campus.</p>';
 if(state.best!==null)h+='<div class="result '+(state.best>=D.pass?"pass":"fail")+'">Mejor resultado registrado: '+state.best+' %</div>';
 h+='<form id="ex">';order.forEach(function(qi,k){var q=D.exam[qi];h+='<div class="q" id="q'+k+'"><p><b>'+(k+1)+'.</b> '+q.q+'</p>';
  shuffle(q.o.map(function(_,j){return j})).forEach(function(oj){h+='<label><input type="radio" name="r'+k+'" value="'+oj+'"> '+q.o[oj]+'</label>'});h+='<div class="why" hidden></div></div>'});
 return h+'<button class="btn alt" type="button" id="send">Enviar respuestas</button></form><div id="res"></div>'}
function grade(){var ok=0,miss=0;order.forEach(function(qi,k){var q=D.exam[qi],sel=document.querySelector('input[name=r'+k+']:checked');if(!sel)miss++});
 if(miss&&!confirmMiss(miss))return;
 order.forEach(function(qi,k){var q=D.exam[qi],sel=document.querySelector('input[name=r'+k+']:checked'),box=document.getElementById("q"+k),r=sel&&+sel.value===q.a;if(r)ok++;
  box.className="q "+(r?"right":"wrong");var w=box.querySelector(".why");w.hidden=false;w.innerHTML=(r?"✔ Correcta. ":"✘ Respuesta correcta: <b>"+q.o[q.a]+"</b>. ")+(q.why||"");
  box.querySelectorAll("input").forEach(function(x){x.disabled=true});
  LMS.set("cmi.interactions."+k+".id",q.id);LMS.set("cmi.interactions."+k+".type","choice");LMS.set("cmi.interactions."+k+".result",r?"correct":"wrong")});
 var sc=Math.round(ok*100/D.exam.length),pass=sc>=D.pass;state.best=Math.max(state.best||0,sc);
 LMS.set("cmi.core.score.min",0);LMS.set("cmi.core.score.max",100);LMS.set("cmi.core.score.raw",state.best);LMS.set("cmi.core.lesson_status",state.best>=D.pass?"passed":"failed");save();
 document.getElementById("send").remove();
 document.getElementById("res").innerHTML='<div class="result '+(pass?"pass":"fail")+'">'+ok+' de '+D.exam.length+' correctas: '+sc+' %. '+(pass?"Módulo aprobado.":"No alcanzó el "+D.pass+" %: repasá los capítulos y volvé a intentarlo.")+'</div><button class="btn ghost" type="button" id="again">Nuevo intento</button>'}
var pend=0;function confirmMiss(n){if(pend===1){pend=0;return true}pend=1;document.getElementById("res").innerHTML='<div class="result fail">Faltan '+n+' respuesta(s). Las preguntas sin responder cuentan como incorrectas. Tocá «Enviar respuestas» otra vez para enviar igual.</div>';return false}
document.addEventListener("change",function(e){if(e.target.classList.contains("sc-sel"))show(+e.target.value)});
document.addEventListener("click",function(e){var b=e.target.closest("[data-i]");if(b){show(+b.getAttribute("data-i"));return}
 if(e.target.id=="send")grade();if(e.target.id=="again")show(cur)});
window.addEventListener("beforeunload",function(){LMS.set("cmi.core.session_time",fmtTime(Date.now()-t0));save();LMS.finish()});
LMS.init();try{var sd=LMS.get("cmi.suspend_data");if(sd)state=JSON.parse(sd)}catch(e){}
var loc=parseInt(LMS.get("cmi.core.lesson_location"),10);show(isNaN(loc)||loc>=D.pages.length?0:loc);`;
const manifest=(id,title,mastery=true)=>`<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="DVE_${id}" version="1.0" xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2" xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1p2 imscp_rootv1p1p2.xsd http://www.imsglobal.org/xsd/imsmd_rootv1p2p1 imsmd_rootv1p2p1.xsd http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd">
<metadata><schema>ADL SCORM</schema><schemaversion>1.2</schemaversion></metadata>
<organizations default="ORG_${id}"><organization identifier="ORG_${id}"><title>${xml(title)}</title>
<item identifier="ITEM_${id}" identifierref="RES_${id}"><title>${xml(title)}</title>${mastery?`<adlcp:masteryscore>${PASS}</adlcp:masteryscore>`:""}</item></organization></organizations>
<resources><resource identifier="RES_${id}" type="webcontent" adlcp:scormtype="sco" href="index.html"><file href="index.html"/><file href="logo.jpg"/></resource></resources>
</manifest>`;
const logo=fs.readFileSync(path.join(root,"img","logo_modena_air_service.jpg"));
const AUD="Curso dirigido a los pilotos de Modena Air Service, tanto de HEMS (sanitario) como de Offshore (plataformas, Base Magallanes).";
const resumen=[];
for(const m of COURSE.modules){
  const mm=String(m.n).padStart(2,"0"),title=`M${mm} — ${m.title}`,e=EX[m.id]||{};
  const exam=(e.exam||m.quiz.slice(0,5)).map((q,i)=>({id:`M${mm}-EX${i+1}`,q:q.q,o:q.o,a:q.a,why:q.why||""}));
  const obj=`<p>${m.subtitle||""}</p><div class="box info"><strong class="t">Objetivos del módulo (${m.hours} h estimadas)</strong><ul>${(m.objectives||[]).map(o=>`<li>${o}</li>`).join("")}</ul></div><p class="meta">${AUD}</p><p class="meta">Recorré los capítulos con el menú o con «Siguiente». Al final está el examen del módulo (${exam.length} preguntas, aprobación ${PASS} %).</p>`;
  const pages=[{t:"Objetivos",h:obj},...m.chapters.map((c,i)=>({t:`${m.n}.${i+1} ${c.title}`,h:c.html})),{t:"📝 Examen del módulo",exam:true}];
  const D={pages,exam,pass:PASS};
  const html=`<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${xml(title)}</title><style>${css}</style></head><body>
<header class="sc-top"><img src="logo.jpg" alt="Modena Air Service"><span class="t">Módulo ${m.n}: ${m.title}</span></header>
<div class="sc-wrap"><nav class="sc-nav" id="nav"></nav><main class="sc-main" id="main"></main></div>
<script>var D=${JSON.stringify(D).replace(/<\/script/gi,"<\\/script")};${runtime}</script></body></html>`;
  const d=path.join(out,"M"+mm);fs.mkdirSync(d,{recursive:true});
  fs.writeFileSync(path.join(d,"index.html"),html);fs.writeFileSync(path.join(d,"imsmanifest.xml"),manifest("M"+mm,title));fs.writeFileSync(path.join(d,"logo.jpg"),logo);
  resumen.push({mm,title,hours:m.hours,chapters:m.chapters.length,subtitle:m.subtitle||""});
}
// Anexos A–F en un paquete sin examen (se completa al recorrer todas las páginas)
{const title="Anexos — Vuelo HEMS en Entornos Visuales Degradados";
 const intro=`<p>Material de consulta del curso: ${COURSE.annexes.map(a=>a.title).join(" · ")}.</p><p class="meta">${AUD}</p><p class="meta">Recorré los anexos con el menú o con «Siguiente». No tienen examen. Para imprimir una tarjeta o checklist, usá la impresión del navegador.</p>`;
 const D={pages:[{t:"Presentación",h:intro},...COURSE.annexes.map(a=>({t:a.title,h:a.html}))],exam:[],pass:PASS};
 const html=`<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${xml(title)}</title><style>${css}</style></head><body>
<header class="sc-top"><img src="logo.jpg" alt="Modena Air Service"><span class="t">Anexos del curso</span></header>
<div class="sc-wrap"><nav class="sc-nav" id="nav"></nav><main class="sc-main" id="main"></main></div>
<script>var D=${JSON.stringify(D).replace(/<\/script/gi,"<\\/script")};${runtime}</script></body></html>`;
 const d=path.join(out,"ANEXOS");fs.mkdirSync(d,{recursive:true});
 fs.writeFileSync(path.join(d,"index.html"),html);fs.writeFileSync(path.join(d,"imsmanifest.xml"),manifest("ANEXOS",title,false));fs.writeFileSync(path.join(d,"logo.jpg"),logo);}
// Portada para la sección General del curso en Moodle (estilos en línea: el editor de Moodle quita <style>)
const tot=COURSE.modules.reduce((a,m)=>a+m.hours,0);
const B="#003087",O="#ff6600";
const portada=`<div style="font-family:Arial,sans-serif;line-height:1.55">
<div style="background:${B};color:#fff;border-bottom:5px solid ${O};border-radius:10px;padding:22px 26px;margin-bottom:16px">
<p style="margin:0 0 10px"><img src="${SITE}/img/logo_modena_air_service.jpg" alt="Modena Air Service" style="height:60px;background:#fff;border-radius:6px;padding:4px"></p>
<p style="margin:0;color:#ffd2b3;font-size:.95em">Curso para pilotos de Modena Air Service · HEMS y Offshore</p>
<h2 style="margin:6px 0;color:#fff">${COURSE.title}</h2>
<p style="margin:0;color:#ffffff">Brownout, whiteout, niebla, nubes bajas, noche con y sin NVG y entrada inadvertida en IMC: cómo anticipar, evitar y gestionar la pérdida de referencias visuales.</p></div>
<p><strong>${COURSE.modules.length} módulos</strong> · <strong>${tot} h</strong> de estudio estimadas · examen de <strong>5 preguntas</strong> por módulo · examen final de <strong>30 preguntas</strong> · aprobación <strong>80 %</strong>.</p>
<p>${AUD}</p>
<p style="border-left:5px solid ${B};background:#eaf1ff;padding:10px 14px;border-radius:6px">📩 <strong>Cualquier observación, sugerencia o experiencia para compartir</strong>, enviala a <a href="mailto:eforgan@gruppomodena.com">eforgan@gruppomodena.com</a>.</p>
<h3 style="color:${B}">Fundamentos</h3>
<p>La pérdida de referencias visuales cerca del suelo es una de las causas más repetidas de accidentes de helicópteros. En la operación sanitaria (HEMS) se aterriza en sitios no preparados, de día y de noche, con suelo suelto, nieve o agua y con la presión de un paciente que espera. En la operación Offshore el desafío es el vuelo sobre el mar con horizonte pobre, bruma y nubes bajas, cubiertas pequeñas y aproximaciones nocturnas o con visibilidad reducida.</p>
<p>El eje del curso es el <strong>Boletín de Seguridad Operacional «Helicópteros: entornos visuales degradados» de la JST (Argentina, 2026)</strong>, ampliado con material de EASA/EHEST, FAA, NTSB, la Flight Safety Foundation (BARS) y la OACI, y adaptado a la flota y las bases de Modena, incluida la operación a plataformas desde la Base Magallanes.</p>
<p style="border-left:5px solid ${O};background:#fff4e5;padding:10px 14px;border-radius:6px"><strong>No existe emergencia médica que justifique crear una segunda emergencia aeronáutica.</strong> Por eso el curso prioriza evitar el DVE, después mitigarlo y, como última barrera, saber recuperarse.</p>
<h3 style="color:${B}">Objetivo general</h3>
<p>Que cada piloto de la empresa, de HEMS o de Offshore, sea capaz de <strong>anticipar, evitar y gestionar</strong> la pérdida de referencias visuales en todas sus formas, con decisiones tempranas, técnicas adecuadas y una cabina coordinada.</p>
<p>Cualquier observación, sugerencia o experiencia relacionada con el curso o con la operación en DVE se puede remitir a <a href="mailto:eforgan@gruppomodena.com">eforgan@gruppomodena.com</a>.</p>
<h3 style="color:${B}">Cómo se cursa</h3>
<ul><li>Cada sección tiene un módulo en formato SCORM: capítulos y, al final, el examen del módulo (5 preguntas, 80 % para aprobar).</li>
<li>Los módulos se habilitan en orden: para abrir el siguiente hay que aprobar el anterior.</li>
<li>Al aprobar los 14 módulos se habilita el examen final (30 preguntas, 45 minutos).</li>
<li>Es formación teórica complementaria: no reemplaza el simulador, el vuelo de entrenamiento ni el Manual de Operaciones y el RFM.</li></ul>
<h3 style="color:${B}">Programa</h3>
<table style="border-collapse:collapse;width:100%"><tr><th style="background:${B};color:#fff;padding:6px;text-align:left">Módulo</th><th style="background:${B};color:#fff;padding:6px;text-align:left">Horas</th></tr>
${resumen.map(r=>`<tr><td style="border:1px solid #d9dfeb;padding:6px">${r.title}</td><td style="border:1px solid #d9dfeb;padding:6px">${r.hours} h</td></tr>`).join("\n")}</table>
<p style="color:#5b6679;font-size:.9em">Versión web del curso: <a href="${SITE}" target="_blank" rel="noopener">${SITE.replace("https://","")}</a> · Modena CEAC — Gruppo Modena.</p></div>`;
fs.writeFileSync(path.join(out,"portada_general.html"),portada);
fs.writeFileSync(path.join(out,"resumen.json"),JSON.stringify(resumen,null,1));
const zipPy="import zipfile,os,sys\nbase=sys.argv[1]\nfor d in sorted(os.listdir(base)):\n    p=os.path.join(base,d)\n    if os.path.isdir(p):\n        with zipfile.ZipFile(os.path.join(base,'SCORM_'+d+'.zip'),'w',zipfile.ZIP_DEFLATED) as z:\n            for f in sorted(os.listdir(p)): z.write(os.path.join(p,f),f)\n";
const {spawnSync}=require("child_process");
const r=spawnSync(process.platform==="win32"?"python":"python3",["-c",zipPy,out],{stdio:"inherit"});
if(r.status!==0)console.log("AVISO: no se pudieron crear los zips (¿Python instalado?).");
console.log("ok:",resumen.length,"paquetes SCORM en moodle/scorm/");
