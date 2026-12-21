const fs=require("fs"),path=require("path");global.window=global;
// Uso: node tools/generar_moodle.js   (desde cualquier carpeta; requiere Node y Python 3 para armar los zips)
// Lee data/*.js y escribe moodle/: banco GIFT, HTML por capítulo y Libro_Mxx.zip
const root=path.resolve(__dirname,"..");
const files=["core","catalog",...Array.from({length:14},(_,i)=>"m"+String(i).padStart(2,"0")),...Array.from({length:13},(_,i)=>"ext/e"+String(i).padStart(2,"0")),"ext/bars","ext2/x00_catalogo","ext2/x01","ext2/x02","ext2/x03","ext2/x04","ext2/x05","ext2/x06","ext2/x07","ext2/x08","ext2/x09","ext2/x11","ext2/x12","ext/offshore","annex"];
for(const f of files)(0,eval)(fs.readFileSync(path.join(root,"data",f+".js"),"utf8"));
COURSE.finalize();
fs.mkdirSync(path.join(root,"moodle"),{recursive:true});

const esc=s=>String(s).replace(/([~=#{}:\\])/g,"\\$1");
const strip=s=>s.replace(/<[^>]+>/g,"");
let g="// Banco de preguntas GIFT — Curso Vuelo HEMS en DVE (Modena CEAC)\n// Importar en: Banco de preguntas > Importar > formato GIFT (codificación UTF-8)\n\n";
for(const m of COURSE.modules){
  g+=`$CATEGORY: $course$/DVE HEMS/M${String(m.n).padStart(2,"0")} ${m.title.replace(/:/g," -")}\n\n`;
  m.quiz.forEach((q,i)=>{
    const id=`M${String(m.n).padStart(2,"0")}-Q${String(i+1).padStart(2,"0")}`;
    g+=`::${id}::${esc(q.q)} {\n`;
    q.o.forEach((o,k)=>g+=`  ${k===q.a?"=":"~"}${esc(strip(o))}\n`);
    if(q.why) g+=`  ####${esc(q.why)}\n`;
    g+="}\n\n";
  });
}
fs.writeFileSync(path.join(root,"moodle","Moodle_BancoPreguntas_DVE_HEMS.gift"),"\ufeff"+g,"utf8");
// HTML por capitulo para importar en Libro
const css="body{font-family:Arial,sans-serif;line-height:1.55}table{border-collapse:collapse;width:100%}th,td{border:1px solid #ccc;padding:6px;text-align:left}th{background:#003087;color:#fff}.box{padding:10px 14px;margin:12px 0;border-left:5px solid #003087;background:#eef3fb}.box.warn{border-color:#ff6600;background:#fff4e5}.box.danger{border-color:#c62828;background:#fdeaea}.box.key{border-color:#1b8a4b;background:#e7f6ec}.callout{font-family:Consolas,monospace;background:#101a33;color:#d6e4ff;padding:10px;white-space:pre-wrap}.kpi{display:flex;gap:10px;flex-wrap:wrap}.kpi div{border:1px solid #ccc;padding:8px;min-width:140px;text-align:center}.kpi b{display:block;font-size:1.4em;color:#ff6600}";
const page=(t,b)=>`<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>${t}</title><style>${css}</style></head><body><h1>${t}</h1>${b}</body></html>`;
const out=path.join(root,"moodle","libros");fs.rmSync(out,{recursive:true,force:true});
for(const m of COURSE.modules){
  const d=path.join(out,"M"+String(m.n).padStart(2,"0"));fs.mkdirSync(d,{recursive:true});
  const obj=`<div class="box"><strong>Objetivos del módulo (${m.hours} h):</strong><ul>${(m.objectives||[]).map(o=>`<li>${o}</li>`).join("")}</ul></div>`;
  fs.writeFileSync(path.join(d,"00_objetivos.html"),page(`Módulo ${m.n}: ${m.title} — Objetivos`,`<p>${m.subtitle}</p>${obj}`));
  m.chapters.forEach((c,i)=>fs.writeFileSync(path.join(d,`${String(i+1).padStart(2,"0")}_capitulo.html`),page(`${m.n}.${i+1} ${c.title}`,c.html)));
}
COURSE.annexes.forEach((a,i)=>{const d=path.join(out,"ANEXOS");fs.mkdirSync(d,{recursive:true});fs.writeFileSync(path.join(d,`${String(i+1).padStart(2,"0")}_anexo.html`),page(a.title,a.html));});
const zipPy="import zipfile,os,sys\nbase=sys.argv[1]\nfor d in sorted(os.listdir(os.path.join(base,'libros'))):\n    p=os.path.join(base,'libros',d)\n    if os.path.isdir(p):\n        with zipfile.ZipFile(os.path.join(base,'Libro_'+d+'.zip'),'w',zipfile.ZIP_DEFLATED) as z:\n            for f in sorted(os.listdir(p)): z.write(os.path.join(p,f),f)\n";
const {spawnSync}=require("child_process");
const r=spawnSync(process.platform==="win32"?"python":"python3",["-c",zipPy,path.join(root,"moodle")],{stdio:"inherit"});
if(r.status!==0)console.log("AVISO: no se pudieron crear los zips (¿Python instalado?). Los HTML están en moodle/libros/.");
console.log("ok: preguntas =",COURSE.modules.reduce((a,m)=>a+m.quiz.length,0));
