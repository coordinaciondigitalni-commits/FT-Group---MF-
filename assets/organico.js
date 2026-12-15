// Creativos orgánicos 2026 (Facebook e Instagram, sin historias) y creativos de pauta sin datos en el periodo analizado.
(function(){
const A=window.APP;if(!A)return;
const {B,R,f0,usd,esc,$}=A;
const P=((window.ORG||{})[B]||[]);
const sec=$('creativos');
const MN=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const NET={'FB':'Facebook','IG':'Instagram','FB+IG':'Facebook + Instagram'};
const v=x=>x==null?'—':f0(x);
if(sec&&P.length){
 const months=[...new Set(P.map(p=>p.d.slice(0,7)))].sort().reverse();
 const tot=k=>P.reduce((a,p)=>a+(+p[k]||0),0);
 sec.innerHTML=`<div class="sh"><div class="k">${A.NAME} · <span class="plat">Facebook e Instagram</span></div><h3>Creativos orgánicos 2026</h3>
 <p>Todas las publicaciones del año en el feed de Facebook e Instagram, con su imagen y sus resultados según Meta Business Suite (al 15 de diciembre de 2026). No incluye historias. Las publicaciones cruzadas (publicadas a la vez en Facebook e Instagram) aparecen en dos tarjetas, una por red, con el resultado de cada plataforma por separado.</p></div>
 <div class="mcs">
  <div class="mc"><small>Publicaciones</small><b class="num">${f0(P.length)}</b><span><i>${P.filter(p=>p.fmt==='Reel'||p.fmt==='Video').length} reels o videos</i></span></div>
  <div class="mc"><small>Visualizaciones</small><b class="num">${f0(tot('views'))}</b><span><i>suma de todas las publicaciones</i></span></div>
  <div class="mc"><small>Interacciones</small><b class="num">${f0(tot('int'))}</b><span><i>${f0(tot('react'))} reacciones · ${f0(tot('sh'))} compartidos</i></span></div>
  <div class="mc"><small>Guardados</small><b class="num">${f0(tot('sav'))}</b><span><i>${f0(tot('com'))} comentarios</i></span></div>
 </div>
 <div class="card"><div class="tools"><div class="chips" id="ocN" role="group" aria-label="Red">
  <button type="button" class="on" data-k="all">Todas</button><button type="button" data-k="IG">Instagram</button><button type="button" data-k="FB">Facebook</button></div>
  <div style="display:flex;gap:8px;flex-wrap:wrap">
   <select id="ocM" aria-label="Mes"><option value="">Todo el año</option>${months.map(m=>`<option value="${m}">${MN[+m.slice(5)-1]} ${m.slice(0,4)}</option>`).join('')}</select>
   <select id="ocF" aria-label="Formato"><option value="">Todos los formatos</option><option>Reel</option><option>Video</option><option>Imagen</option><option>Carrusel</option></select>
   <select id="ocS" aria-label="Ordenar"><option value="d">Más recientes</option><option value="views">Más visualizaciones</option><option value="int">Más interacciones</option><option value="sh">Más compartidos</option></select>
  </div></div>
  <p class="note" id="ocNn" style="margin:8px 0 12px"></p>
  <div class="gal" id="ocG"></div>
  <div style="text-align:center;margin-top:14px"><div class="chips" style="justify-content:center"><button type="button" id="ocMore" style="display:none">Ver más publicaciones</button></div></div></div>`;
 let NF='all',LIM=24;
 const draw=()=>{const m=$('ocM').value,f=$('ocF').value,s=$('ocS').value;
  let L=P.filter(p=>(NF==='all'||p.net===NF)&&(!m||p.d.startsWith(m))&&(!f||p.fmt===f));
  L.sort((a,c)=>s==='d'?c.d.localeCompare(a.d):((c[s]||0)-(a[s]||0)));
  $('ocNn').textContent=`${L.length} publicaciones${m?' en '+MN[+m.slice(5)-1]:''}. Cada tarjeta abre la publicación en Instagram cuando tiene enlace.`;
  $('ocG').innerHTML=L.slice(0,LIM).map(p=>{const d=+p.d.slice(8)+' '+MN[+p.d.slice(5,7)-1];
   return `<article class="ad oc"><div class="im">${p.img?`<img src="${R}${esc(p.img)}" alt="Creativo del ${d}" loading="lazy">`:''}<div class="tag"><span class="pill">${esc(p.fmt)}</span><span class="pill r">${esc(p.net)}${p.collab?' · colab':''}${p.cross?' · cruzada':''}</span></div></div>
   <div class="bd"><div class="nm">${esc(d)} · ${esc(NET[p.net]||p.net)}</div><div class="cp">${esc(p.copy)}…</div>
   <div class="mt"><div><small>Vistas</small><b>${v(p.views)}</b></div><div><small>Alcance</small><b>${v(p.reach)}</b></div><div><small>Interac.</small><b>${v(p.int)}</b></div><div><small>Reacc.</small><b>${v(p.react)}</b></div><div><small>Compart.</small><b>${v(p.sh)}</b></div><div><small>Guard.</small><b>${v(p.sav)}</b></div></div>
   ${p.url?`<a class="lnk" href="${esc(p.url)}" target="_blank" rel="noopener">${p.net==='FB'?'Ver en Instagram (publicación cruzada) ↗':'Ver publicación ↗'}</a>`:`<span class="note" style="font-size:10.5px">${p.collab?'Publicación en colaboración':'Solo en Facebook'} · sin enlace público en el reporte</span>`}</div></article>`}).join('')||'<p class="note">Sin publicaciones con este filtro.</p>';
  $('ocMore').style.display=L.length>LIM?'inline-flex':'none';};
 $('ocN').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;NF=b.dataset.k;[...$('ocN').children].forEach(x=>x.classList.toggle('on',x===b));LIM=24;draw();});
 ['ocM','ocF','ocS'].forEach(id=>$(id).onchange=()=>{LIM=24;draw();});
 $('ocMore').onclick=()=>{LIM+=24;draw();};draw();
}
// Pauta Meta: anuncios de 2026 fuera del periodo analizado (enero a mayo y pruebas)
const X=window.ADEXTRA||[],gal=$('gal');
if(B==='FT'&&gal&&X.length){
 gal.closest('.card').insertAdjacentHTML('beforeend',`<h4 style="margin:22px 0 6px">Otros anuncios de 2026</h4><p class="note" style="margin:0 0 12px">Campañas de enero a mayo y pruebas cortas que no forman parte del periodo analizado (junio a diciembre). Inversión acumulada en 2026 según el Administrador de anuncios.</p>
 <div class="gal">${X.map(a=>`<article class="ad"><div class="im"><img src="${R}${esc(a.img)}" alt="Creativo ${esc(a.ad)}" loading="lazy"></div><div class="bd"><div class="nm">${esc(a.ad)}</div><div class="mt"><div><small>Inversión 2026</small><b>${usd(a.spend)}</b></div></div></div></article>`).join('')}</div>`);
}
})();
// Métricas: al pasar el cursor o tocar una tarjeta se ve su detalle completo
window.addEventListener('load',()=>setTimeout(()=>document.querySelectorAll('.kpi,.mc,.kt,.kb').forEach(e=>{if(!e.title)e.title=e.innerText.replace(/\s*\n\s*/g,' · ').trim();}),1500));
