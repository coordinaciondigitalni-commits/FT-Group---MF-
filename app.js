(function(){
const D = window.D;
const MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const ml = k => MES[+k.slice(5,7)-1];
const f0 = n => n==null||isNaN(n)?'—':Math.round(n).toLocaleString('en-US');
const f1 = n => n==null||isNaN(n)?'—':(+n).toLocaleString('en-US',{minimumFractionDigits:1,maximumFractionDigits:1});
const f2 = n => n==null||isNaN(n)?'—':(+n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const usd = n => n==null?'—':'$'+f2(n);
const pct = n => n==null?'—':f1(n)+'%';
const sum = (a,k) => a.reduce((s,x)=>s+(+x[k]||0),0);
const $ = id => document.getElementById(id);
const esc = s => String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const C={navy:'#0b2545',navy2:'#13315c',gold:'#c9a227',mf:'#c8102e',fb:'#1877f2',ig:'#d62976',li:'#0a66c2',ga:'#f9ab00',grey:'#9aa8ba',ok:'#1e8e5a',teal:'#1f6fb2'};
Chart.defaults.font.family='Inter, system-ui, sans-serif';Chart.defaults.font.size=11.5;Chart.defaults.color='#4b5b70';
Chart.defaults.plugins.legend.labels.boxWidth=10;Chart.defaults.plugins.legend.labels.usePointStyle=true;Chart.defaults.maintainAspectRatio=false;
const charts={};
function mk(id,cfg){ const sc=cfg.options&&cfg.options.scales; if(sc&&sc.y1&&!sc.y) sc.y={position:'left'}; if(sc&&sc.y1){ sc.y1.position='right'; cfg.data.datasets.forEach(d=>{ if(!d.yAxisID) d.yAxisID='y'; }); } if(charts[id]) charts[id].destroy(); charts[id]=new Chart($(id),cfg); return charts[id]; }
const kpi=(label,val,sub,color)=>`<div class="kpi" style="--c:${color||C.navy2}"><small>${label}</small><b class="num">${val}</b><span>${sub||''}</span></div>`;
$('corte').textContent=D.meta_updated;

// ---------- Totales ----------
const org=D.org, meta=D.meta, li=D.li, la=D.liAds, ga=D.ga;
const metaSpend=sum(meta.monthly,'spend'), metaLeads=sum(meta.monthly,'leads');
const liaSpend=sum(la,'spend'); const gaLeads=sum(ga.daily,'l'), gaSes=sum(ga.daily,'s');
const orgV=b=>sum(org[b].fb,'vo')+sum(org[b].ig,'vo'), orgI=b=>sum(org[b].fb,'int')+sum(org[b].ig,'int'), orgF=b=>sum(org[b].fb,'fol')+sum(org[b].ig,'fol');
const liImp=b=>sum(li[b].monthly,'io'), liFol=b=>sum(li[b].monthly,'folTot');
$('heroStats').innerHTML=[
 ['Leads en el sitio (GA4)',f0(gaLeads),'jun–nov 2026 · 80% en oct–nov',C.gold],
 ['Inversión pagada FT',usd(metaSpend+liaSpend),'Meta '+usd(metaSpend)+' · LinkedIn '+usd(liaSpend),'#4a90e2'],
 ['Impresiones orgánicas LinkedIn',f0(liImp('FT')+liImp('MF')),'FT '+f0(liImp('FT'))+' · MF '+f0(liImp('MF')),C.li],
 ['Costo por lead Meta · nov',usd(meta.monthly.find(m=>m.m==='2026-11').cpl),'desde '+usd(meta.monthly[0].cpl)+' en junio',C.mf]
].map(x=>`<div class="hstat" style="--c:${x[3]}"><div><small>${x[0]}</small><span>${x[2]}</span></div><b class="num">${x[1]}</b></div>`).join('');
$('kpis').innerHTML=[
 kpi('FT · visualizaciones orgánicas FB+IG',f0(orgV('FT')),f0(orgI('FT'))+' interacciones · '+f0(orgF('FT'))+' seguidores nuevos',C.navy2),
 kpi('MF · visualizaciones orgánicas FB+IG',f0(orgV('MF')),f0(orgI('MF'))+' interacciones · '+f0(orgF('MF'))+' seguidores nuevos',C.mf),
 kpi('LinkedIn · nuevos seguidores',f0(liFol('FT')+liFol('MF')),'FT '+f0(liFol('FT'))+' · MF '+f0(liFol('MF')),C.li),
 kpi('Meta Ads FT · clientes potenciales',f0(metaLeads),usd(metaSpend)+' invertidos · '+f0(sum(meta.monthly,'conv'))+' conversaciones',C.fb),
 kpi('Meta Ads FT · visitas a la landing',f0(sum(meta.monthly,'lpv')),f0(sum(meta.monthly,'clk'))+' clics en el enlace',C.fb),
 kpi('LinkedIn Ads FT · clics',f0(sum(la,'clk')),usd(liaSpend)+' · CTR '+pct(sum(la,'clk')/sum(la,'impr')*100),C.li),
 kpi('GA4 · sesiones',f0(gaSes),f0(sum(ga.daily,'e'))+' con interacción',C.ga),
 kpi('GA4 · tasa de lead nov',pct(75/3293*100),'0.07% en agosto',C.ok)
].join('');
// funnel
(function(){
 const ms=['2026-06','2026-07','2026-08','2026-09','2026-10','2026-11'];
 const lam=m=>la.filter(a=>a.m===m).reduce((s,a)=>s+a.spend,0);
 const gl=m=>ga.daily.filter(d=>d.d.startsWith(m)).reduce((s,d)=>s+d.l,0);
 mk('cFunnel',{type:'bar',data:{labels:ms.map(ml),datasets:[
  {label:'Meta Ads $',data:ms.map(m=>(meta.monthly.find(x=>x.m===m)||{}).spend||0),backgroundColor:C.fb,stack:'s',yAxisID:'y'},
  {label:'LinkedIn Ads $',data:ms.map(lam),backgroundColor:C.li+'99',stack:'s',yAxisID:'y'},
  {label:'Leads GA4',type:'line',data:ms.map(gl),borderColor:C.gold,backgroundColor:C.gold,yAxisID:'y1',tension:.3,borderWidth:3}]},
  options:{scales:{y:{stacked:true,title:{display:true,text:'USD'}},y1:{position:'right',grid:{display:false},title:{display:true,text:'Leads'}}}}});
})();

// ---------- Orgánico ----------
function renderOrg(b){
 const o=org[b], col=b==='FT'?C.navy2:C.mf; const fb=o.fb, ig=o.ig;
 const nov=m=>m[m.length-1], oct=m=>m[m.length-2];
 const d=(a,b2)=>{const v=(a-b2)/b2*100; return `<span class="delta ${v>=0?'up':'dn'}">${v>=0?'▲':'▼'} ${f1(Math.abs(v))}%</span> vs oct`;};
 $('orgKpis').innerHTML=[
  kpi('FB · visualizaciones orgánicas nov',f0(nov(fb).vo),d(nov(fb).vo,oct(fb).vo),C.fb),
  kpi('IG · visualizaciones orgánicas nov',f0(nov(ig).vo),d(nov(ig).vo,oct(ig).vo),C.ig),
  kpi('ER noviembre FB · IG',pct(nov(fb).er)+' · '+pct(nov(ig).er),'promedio anual '+pct(fb.reduce((s,r)=>s+r.er,0)/fb.length)+' · '+pct(ig.reduce((s,r)=>s+r.er,0)/ig.length),col),
  kpi('% orgánico de las visualizaciones (año)',pct(sum(fb,'vo')/sum(fb,'vt')*100)+' · '+pct(sum(ig,'vo')/sum(ig,'vt')*100),'Facebook · Instagram',col)].join('');
 const labs=fb.map(r=>ml(r.m));
 for(const [id,rows,cc] of [['cOrgFB',fb,C.fb],['cOrgIG',ig,C.ig]])
  mk(id,{type:'bar',data:{labels:labs,datasets:[{label:'Orgánicas',data:rows.map(r=>r.vo),backgroundColor:cc},{label:'De anuncios',data:rows.map(r=>r.va||null),backgroundColor:C.grey+'88'},
   {label:'Interacciones',type:'line',data:rows.map(r=>r.int),borderColor:C.gold,backgroundColor:C.gold,yAxisID:'y1',tension:.3}]},
   options:{scales:{y:{type:'logarithmic',title:{display:true,text:'Visualizaciones (log)'}},y1:{position:'right',grid:{display:false},title:{display:true,text:'Interacciones'}}}}});
 mk('cER',{type:'line',data:{labels:labs,datasets:[{label:'Facebook',data:fb.map(r=>r.er),borderColor:C.fb,backgroundColor:C.fb,tension:.3},{label:'Instagram',data:ig.map(r=>r.er),borderColor:C.ig,backgroundColor:C.ig,tension:.3}]},
  options:{scales:{y:{ticks:{callback:v=>v+'%'}}},plugins:{tooltip:{callbacks:{label:c=>c.dataset.label+': '+pct(c.raw)}}}}});
 const dfb=o.dailyNov.fb, dig=o.dailyNov.ig;
 mk('cDaily',{type:'bar',data:{labels:dfb.map(r=>+r[0].slice(8)),datasets:[{label:'Vis. FB',data:dfb.map(r=>r[1]),backgroundColor:C.fb+'cc'},{label:'Vis. IG',data:dig.map(r=>r[1]),backgroundColor:C.ig+'cc'},
  {label:'Interacciones FB+IG',type:'line',data:dfb.map((r,i)=>r[3]+dig[i][3]),borderColor:C.gold,backgroundColor:C.gold,yAxisID:'y1',tension:.3}]},
  options:{scales:{x:{title:{display:true,text:'Noviembre'}},y1:{position:'right',grid:{display:false}}}}});
 const posts=[...o.nov].sort((a,b2)=>(b2.int||0)-(a.int||0)||(b2.views-a.views));
 const maxI=Math.max(...posts.map(p=>p.int||0))||1;
 $('tNov').innerHTML='<tr><th>Fecha</th><th>Red</th><th>Formato</th><th>Copy / tema</th><th class="n">Vistas</th><th class="n">Alcance</th><th class="n">Interac.</th><th class="n">Compart.</th><th class="n">ER</th></tr>'+
  posts.map((p,i)=>`<tr><td class="num">${p.d.slice(8)}/${p.d.slice(5,7)}</td><td><span class="pill ${p.net.toLowerCase()}">${p.net}</span></td><td>${p.fmt}${i===0?' <span class="pill best">Mejor</span>':''}</td><td class="copy">${p.url?`<a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.copy)}</a>`:esc(p.copy)}</td><td class="n">${f0(p.views)}</td><td class="n">${f0(p.reach)}</td><td class="n">${f0(p.int)}<div class="bar"><i style="width:${(p.int||0)/maxI*100}%"></i></div></td><td class="n">${f0(p.sh)}</td><td class="n">${pct(p.er)}</td></tr>`).join('');
 const fm={}; o.nov.forEach(p=>{ if(!p.views) return; (fm[p.fmt]=fm[p.fmt]||[]).push(p); });
 const fk=Object.keys(fm);
 mk('cFmt',{type:'bar',data:{labels:fk,datasets:[{label:'Vistas promedio',data:fk.map(k=>fm[k].reduce((s,p)=>s+p.views,0)/fm[k].length),backgroundColor:col},
  {label:'ER promedio %',type:'line',data:fk.map(k=>fm[k].reduce((s,p)=>s+(p.er||0),0)/fm[k].length),borderColor:C.gold,backgroundColor:C.gold,yAxisID:'y1',showLine:false,pointRadius:7}]},
  options:{scales:{y1:{position:'right',grid:{display:false},ticks:{callback:v=>v+'%'}}}}});
 $('tTop').innerHTML='<tr><th>Fecha</th><th>Red</th><th>Formato</th><th class="n">Vistas</th><th class="n">Interac.</th><th class="n">Seguid.</th></tr>'+
  [...o.top].sort((a,b2)=>b2.views-a.views).map(t=>`<tr><td><a href="${esc(t.url)}" target="_blank" rel="noopener">${t.d.slice(8)}/${t.d.slice(5,7)}</a></td><td><span class="pill ${t.net.toLowerCase()}">${t.net}</span></td><td>${t.fmt}</td><td class="n">${f0(t.views)}</td><td class="n">${f0(t.int)}</td><td class="n">${f0(t.fol)}</td></tr>`).join('');
 for(const [id,net] of [['cAgeFB','fb'],['cAgeIG','ig']]){ const a=o.demo[net].age;
  mk(id,{type:'bar',data:{labels:a.map(x=>x[0]),datasets:[{label:'Hombres',data:a.map(x=>x[1]),backgroundColor:C.navy2},{label:'Mujeres',data:a.map(x=>x[2]),backgroundColor:C.gold}]},options:{scales:{y:{ticks:{callback:v=>v+'%'}}}}}); }
 const cityRow=(n,v,m)=>`<div style="display:grid;grid-template-columns:130px 1fr 46px;gap:8px;align-items:center;margin:5px 0;font-size:12.5px"><span>${n}</span><div class="bar"><i style="width:${v/m*100}%;background:${col}"></i></div><b class="num" style="text-align:right">${v}%</b></div>`;
 $('cities').innerHTML='<p class="sub">Facebook</p>'+o.demo.fb.city.slice(0,5).map(c=>cityRow(c[0],c[1],o.demo.fb.city[0][1])).join('')+'<p class="sub" style="margin-top:10px">Instagram</p>'+o.demo.ig.city.slice(0,5).map(c=>cityRow(c[0],c[1],o.demo.ig.city[0][1])).join('');
 $('msgs').innerHTML=`<b>Mensajes noviembre:</b> Facebook ${o.msg.FB[0]} contacto(s), ${o.msg.FB[1]} conversación(es) · Instagram ${o.msg.IG[0]} contacto(s), ${o.msg.IG[1]} conversación(es). Género FB: ${o.demo.fb.gender.map(g=>g[0]+' '+g[1]+'%').join(' · ')}.`;
}

// ---------- Preguntas ----------
const QA={FT:[
 ['Engagement rate (ER)','Promedio 2026: <b>Facebook 1.9%</b> e <b>Instagram 3.7%</b>. En noviembre, Facebook 1.4% (859 interacciones / 59,751 espectadores) e Instagram 2.3%. En LinkedIn la mediana por publicación es 4.2%. Referencia sana para B2B: 3% a 5%.'],
 ['¿Cuál fue el mejor post?','<b>Reel de Instagram "Crecer como empresa trae nuevas oportunidades" (13 nov)</b>: 4,402 vistas, 2,276 de alcance, 107 interacciones, 19 compartidos y 3 seguidores nuevos. Es el creativo con más vistas del año. En LinkedIn, el mejor de noviembre fue "Muchas empresas tienen claro hacia dónde quieren ir…" (16.2% de interacción, 36 clics).'],
 ['¿Qué comenzar a presentar (B2B)?','Los seguidores de LinkedIn son sobre todo de Operaciones (493) y Ventas (437), con nivel Entry (1,389) y Senior (1,181); Directores solo 166. Para llegar al decisor: <b>casos de clientes con resultados medibles, autodiagnósticos EOS, herramientas descargables y la voz de los fundadores</b>. El contenido de talento da impresiones (1,435 en promedio) pero no vende.'],
 ['Interacción que valida que funciona','Fuera de la pauta la conversación es baja: 9 contactos por mensaje en noviembre (6 FB, 3 IG) y casi cero interacciones orgánicas en Facebook. Las señales de calidad a seguir son <b>compartidos y guardados</b> (19 compartidos en el Reel de crecimiento), <b>clics en LinkedIn</b> y <b>leads en GA4</b> (75 en noviembre).'],
 ['Fortaleza de los llamados a la acción','En LinkedIn, los posts con <b>"Conversemos / agenda"</b> tienen una mediana de 5.5% de interacción, frente a 3.1% sin CTA. <b>"Lee / conoce más"</b> genera más clics (189 en promedio). En pauta, el titular de autodiagnóstico <b>"Conocé tu Etapa"</b> superó a "Pasá a la acción" (CTR 2.37% frente a 1.32%).'],
 ['Mejores copys y su interacción','Los copys cortos, de menos de 400 caracteres, tienen 4.6% de interacción frente a 3.9% de los largos. Los mejores enuncian un beneficio concreto para el dueño en una frase: <i>"Salir de la operación diaria permite ver con más claridad…"</i> (64.5%), <i>"Liberar tu agenda no significa alejarte del negocio…"</i> (54.3%).'],
 ['Formatos clave para el servicio','<b>Reels</b> para alcance (1,093 vistas promedio en noviembre), <b>carruseles y fotos</b> para interacción (ER 7.9% y 6.3%) y <b>video del líder</b> para convertir en pauta (26 leads). Las historias aportan poco (ER 1.9%).'],
 ['Servicio y complemento por red','<b>Facebook:</b> captación pagada del programa EOS. <b>Instagram:</b> comunidad con Reels de crecimiento y liderazgo. <b>LinkedIn:</b> método EOS, liderazgo y marca empleadora. <b>Complemento:</b> formación con la Universidad Thomas More como prueba de autoridad para 2027.'],
 ['Comentarios estratégicos a futuro','Para diciembre y enero: escalar el video de Laura con 3 ganchos nuevos, lanzar "Planificá 2027 con tracción" con una sesión gratuita de Rocas anuales, publicar un caso de cliente por mes y llevar el CTA de autodiagnóstico al contenido orgánico. Detalle en la sección 08.']],
MF:[
 ['Engagement rate (ER)','Promedio 2026: <b>Facebook 3.3%</b> e <b>Instagram 11.7%</b>, muy por encima de FT. En noviembre, Facebook 3.4% e Instagram 15.4%. En LinkedIn la mediana por publicación es 6.2%. Mundo Flete tiene la comunidad más comprometida de las dos marcas.'],
 ['¿Cuál fue el mejor post?','<b>"Celebramos el Día del Progreso" (28 nov)</b>: 4,171 vistas en Facebook con 6 compartidos, 9.3% de ER en Instagram y, en LinkedIn, 1,852 impresiones, 1,344 clics y 74.5% de interacción. Del año: el <b>Reel de Instagram del 21 de septiembre</b>, con 35,318 vistas, 291 interacciones y 172 seguidores nuevos.'],
 ['¿Qué comenzar a presentar (B2B)?','En LinkedIn, la industria principal de los seguidores es Transporte y logística (650) y la función, Operaciones (910). Hay seguidores en Shenzhen, Miami y Costa Rica: <b>agentes y forwarders</b>. Presentar procesos certificados, tiempos de liberación, casos de importación y el equipo que atiende cada carga.'],
 ['Interacción que valida que funciona','Los mensajes directos son mínimos: en noviembre hubo 1 contacto en Facebook y 1 conversación en Instagram. La interacción valiosa está en <b>LinkedIn (clics)</b> y en las <b>reacciones de Instagram</b>. Recomendación: medir WhatsApp con enlaces UTM o un número exclusivo para redes.'],
 ['Fortaleza de los llamados a la acción','Los posts con <b>"Escríbenos / +505 / contáctanos"</b> tienen una mediana de 42.7% de interacción en LinkedIn, frente a 3.6% de los 38 posts sin CTA. Las preguntas al lector también funcionan (32.6%). Todo post de servicio debe cerrar con un contacto directo.'],
 ['Mejores copys y su interacción','En Mundo Flete funciona la <b>narrativa larga</b>: los posts de 400 caracteres o más tienen 7.9% de interacción frente a 5.1% de los cortos. Los mejores son relatos de personas e hitos: 26 años de aniversario (125.7%), team building (103.6%) y Expo Construir 2026 (91%).'],
 ['Formatos clave para el servicio','<b>Carrusel y foto</b> para interacción en Instagram (ER 7.6% y 9.3% en noviembre), <b>contenido multimedia en Facebook</b> para alcance (1,390 vistas promedio) y <b>Reel de proceso</b> para crecer la comunidad (172 seguidores con un solo Reel).'],
 ['Servicio y complemento por red','<b>Facebook:</b> cultura e institucional (Día del Progreso). <b>Instagram:</b> servicio de importación con utilidad práctica (16.2% de ER). <b>LinkedIn:</b> servicio logístico y aduanero (83 posts, 958 impresiones en promedio) más eventos como Expo Construir (42.5% de interacción mediana).'],
 ['Comentarios estratégicos a futuro','Para diciembre y enero: una serie de checklist de importación en carrusel, 2 posts al mes en inglés para agentes internacionales, una pieza semanal con colaboradores reales, CTA de WhatsApp en todo post de servicio y una prueba de pauta mínima ($150–200 al mes). Detalle en la sección 08.']]};
function renderQA(b){ $('qa').innerHTML=QA[b].map(q=>`<div class="q" style="border-top-color:${b==='FT'?C.navy2:C.mf}"><div class="t">${q[0]}</div><p>${q[1]}</p></div>`).join(''); }

// ---------- LinkedIn ----------
function renderLI(b){
 const L=li[b], M=L.monthly, col=b==='FT'?C.navy2:C.mf; const last=M[M.length-1];
 const posts=L.posts; const med=a=>{const s=[...a].sort((x,y)=>x-y);return s.length?s[Math.floor(s.length/2)]:null};
 $('liKpis').innerHTML=[
  kpi('Impresiones orgánicas 2026',f0(sum(M,'io')),(sum(M,'is')?'patrocinadas '+f0(sum(M,'is')):'sin impresiones patrocinadas'),C.li),
  kpi('Clics totales 2026',f0(sum(M,'ct')),'reacciones '+f0(sum(M,'rt'))+' · comentarios '+f0(sum(M,'mt')),col),
  kpi('Nuevos seguidores 2026',f0(sum(M,'folTot')),'noviembre '+f0(last.folTot),col),
  kpi('Interacción mediana por post',pct(med(posts.map(p=>(p.er||0)*100))),posts.length+' publicaciones en 2026',C.li)].join('');
 const labs=M.map(r=>ml(r.m));
 mk('cLI',{type:'bar',data:{labels:labs,datasets:[{label:'Orgánicas',data:M.map(r=>r.io),backgroundColor:C.li,stack:'a'},{label:'Patrocinadas',data:M.map(r=>r.is||0),backgroundColor:C.grey+'99',stack:'a'},
  {label:'Interacción orgánica %',type:'line',data:M.map(r=>r.ero),borderColor:C.gold,backgroundColor:C.gold,yAxisID:'y1',tension:.3}]},
  options:{scales:{y:{stacked:true},y1:{position:'right',grid:{display:false},ticks:{callback:v=>v+'%'}}}}});
 mk('cLIfol',{type:'bar',data:{labels:labs,datasets:[{label:'Nuevos seguidores',data:M.map(r=>r.folTot||0),backgroundColor:col},{label:'Visitas a la página',type:'line',data:M.map(r=>r.pv||0),borderColor:C.li,backgroundColor:C.li,yAxisID:'y1',tension:.3}]},
  options:{scales:{y1:{position:'right',grid:{display:false}}}}});
 const tg=D.liTags[b];
 mk('cTh',{type:'bar',data:{labels:tg.th.map(t=>t.k+' ('+t.n+')'),datasets:[{label:'Impresiones promedio',data:tg.th.map(t=>t.impr),backgroundColor:col},{label:'Interacción mediana %',type:'line',data:tg.th.map(t=>t.er),borderColor:C.gold,backgroundColor:C.gold,yAxisID:'y1',showLine:false,pointRadius:7}]},
  options:{indexAxis:'x',scales:{x:{ticks:{autoSkip:false,maxRotation:35,minRotation:35,font:{size:10}}},y1:{position:'right',grid:{display:false},ticks:{callback:v=>v+'%'}}}}});
 const ct=[...tg.cta].sort((a,c)=>c.er-a.er);
 mk('cCta',{type:'bar',data:{labels:ct.map(t=>t.k+' ('+t.n+')'),datasets:[{label:'Interacción mediana %',data:ct.map(t=>t.er),backgroundColor:ct.map(t=>t.k==='Sin CTA'?C.grey:C.gold)}]},
  options:{indexAxis:'y',plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>pct(c.raw)+' · '+f0(ct[c.dataIndex].clk)+' clics promedio'}}},scales:{x:{ticks:{callback:v=>v+'%'}}}}});
 const best=posts.filter(p=>p.impr>=200).sort((a,c)=>(c.er||0)-(a.er||0)).slice(0,25);
 $('tLI').innerHTML='<tr><th>Fecha</th><th>Copy</th><th>Tema · CTA</th><th class="n">Impr.</th><th class="n">Clics</th><th class="n">Reacc.</th><th class="n">Interac.</th></tr>'+
  best.map(p=>`<tr><td class="num">${String(p.d).slice(8,10)}/${String(p.d).slice(5,7)}</td><td class="copy"><a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.copy.slice(0,150))}${p.copy.length>150?'…':''}</a></td><td>${p.th.map(t=>`<span class="pill">${t}</span>`).join(' ')}<br>${p.cta.map(t=>`<span class="pill li">${t}</span>`).join(' ')}</td><td class="n">${f0(p.impr)}</td><td class="n">${f0(p.clk)}</td><td class="n">${f0(p.likes)}</td><td class="n">${pct((p.er||0)*100)}</td></tr>`).join('');
 const dm=L.demo; const hb=(id,arr,c)=>mk(id,{type:'bar',data:{labels:arr.map(x=>x[0].length>28?x[0].slice(0,27)+'…':x[0]),datasets:[{data:arr.map(x=>x[1]),backgroundColor:c}]},options:{indexAxis:'y',plugins:{legend:{display:false}}}});
 hb('cFunc',(dm.func||[]).slice(0,6),col); hb('cSen',(dm.sen||[]).slice(0,6),C.gold); hb('cInd',(dm.ind||[]).slice(0,6),C.li);
}

// ---------- Meta Ads ----------
(function(){
 const M=meta.monthly.filter(m=>m.m<'2026-12'), nov=M.find(m=>m.m==='2026-11');
 $('metaKpis').innerHTML=[
  kpi('Inversión jun–dic',usd(metaSpend),'nov '+usd(nov.spend),C.fb),
  kpi('Clientes potenciales',f0(metaLeads),'oct 23 · nov 26',C.ok),
  kpi('Costo por lead nov',usd(nov.cpl),'oct '+usd(M.find(m=>m.m==='2026-10').cpl),C.gold),
  kpi('Visitas a la landing',f0(sum(meta.monthly,'lpv')),'tasa clic → visita '+pct(sum(meta.monthly,'lpv')/sum(meta.monthly,'clk')*100),C.navy2),
  kpi('Reproducciones de video',f0(sum(meta.monthly,'v0')),'al 100%: '+pct(sum(meta.monthly,'v5')/sum(meta.monthly,'v0')*100),C.mf)].join('');
 const labs=meta.monthly.map(m=>ml(m.m)+(m.m==='2026-12'?' (1–2)':''));
 mk('cMeta',{type:'bar',data:{labels:labs,datasets:[{label:'Inversión $',data:meta.monthly.map(m=>m.spend),backgroundColor:C.fb},{label:'Leads',type:'line',data:meta.monthly.map(m=>m.leads),borderColor:C.ok,backgroundColor:C.ok,yAxisID:'y1',tension:.3},
  {label:'Costo por lead $',type:'line',data:meta.monthly.map(m=>m.cpl),borderColor:C.gold,backgroundColor:C.gold,yAxisID:'y2',borderDash:[5,4],tension:.3}]},
  options:{scales:{y1:{position:'right',grid:{display:false}},y2:{type:'logarithmic',display:false}}}});
 mk('cVid',{type:'line',data:{labels:labs,datasets:[['Al 25%','hook',C.navy2],['Al 50%','p50',C.li],['Al 75%','p75',C.gold],['Completo','comp',C.mf]].map(([l,k,c])=>({label:l,data:meta.monthly.map(m=>m[k]),borderColor:c,backgroundColor:c,tension:.3}))},
  options:{scales:{y:{ticks:{callback:v=>v+'%'}}},plugins:{tooltip:{callbacks:{label:c=>c.dataset.label+': '+pct(c.raw)}}}}});
 const months=[...new Set(meta.ads.map(a=>a.m))].sort().reverse(); const sel=$('selMes');
 sel.innerHTML=months.map(m=>`<option value="${m}">${ml(m)} ${m.slice(0,4)}</option>`).join('');
 function tab(){ const m=sel.value; const rows=meta.ads.filter(a=>a.m===m).sort((a,b)=>b.spend-a.spend);
  const cs=meta.camps.filter(c=>c.m===m); const cSp=sum(cs,'spend'), aSp=sum(rows,'spend');
  $('valid').innerHTML=`Gasto por anuncios ${usd(aSp)} vs. por campañas ${usd(cSp)} · ${Math.abs(cSp-aSp)<1?'<b style="color:var(--ok)">cuadra ✓</b>':'<b style="color:var(--warn)">faltan '+usd(cSp-aSp)+' sin detalle por anuncio</b>'}`;
  const bestL=Math.max(...rows.map(r=>r.leads));
  $('tAds').innerHTML='<tr><th>Campaña</th><th>Anuncio</th><th class="n">Gasto</th><th class="n">Impr.</th><th class="n">Clics</th><th class="n">CTR</th><th class="n">CPC</th><th class="n">Landing</th><th class="n">Conv.</th><th class="n">Leads</th><th class="n">CPL</th><th class="n">Video 25%</th><th class="n">Completo</th></tr>'+
  rows.map(a=>`<tr><td style="font-size:11.5px">${esc(a.camp)}</td><td><b>${esc(a.ad)}</b>${a.leads&&a.leads===bestL?' <span class="pill best">Top leads</span>':''}</td><td class="n">${usd(a.spend)}</td><td class="n">${f0(a.impr)}</td><td class="n">${f0(a.clk)}</td><td class="n">${pct(a.ctr)}</td><td class="n">${usd(a.cpc)}</td><td class="n">${f0(a.lpv)}</td><td class="n">${f0(a.conv)}</td><td class="n">${f0(a.leads)}</td><td class="n">${usd(a.cpl)}</td><td class="n">${pct(a.hook)}</td><td class="n">${pct(a.comp)}</td></tr>`).join('');}
 sel.onchange=tab; tab();
 const vids=meta.ads.filter(a=>a.v0>=1000).sort((a,b)=>b.v0-a.v0).slice(0,10);
 const pal=[C.navy2,C.mf,C.gold,C.li,C.ok,C.ig,C.teal,'#7c3aed','#0891b2','#a16207'];
 mk('cRet',{type:'line',data:{labels:['Reproducción','25%','50%','75%','95%','100%'],datasets:vids.map((a,i)=>({label:ml(a.m)+' · '+a.ad,data:[100,a.v1/a.v0*100,a.v2/a.v0*100,a.v3/a.v0*100,a.v4/a.v0*100,a.v5/a.v0*100],borderColor:pal[i],backgroundColor:pal[i],tension:.25}))},
  options:{scales:{y:{type:'logarithmic',min:0.5,max:100,ticks:{callback:v=>[100,50,25,10,5,2,1].includes(v)?v+'%':''}}},plugins:{legend:{position:'bottom',labels:{font:{size:10}}},tooltip:{callbacks:{label:c=>c.dataset.label+': '+pct(c.raw)}}}}});
})();

// ---------- LinkedIn Ads ----------
(function(){
 const ms=[...new Set(la.map(a=>a.m))].sort();
 const agg=ms.map(m=>{const r=la.filter(a=>a.m===m);return{m,spend:sum(r,'spend'),impr:sum(r,'impr'),clk:sum(r,'clk'),eng:sum(r,'eng'),conv:sum(r,'conv')}});
 $('liaKpis').innerHTML=[kpi('Inversión 2026',usd(liaSpend),ms.length+' meses activos',C.li),kpi('Impresiones',f0(sum(la,'impr')),'CPM '+usd(liaSpend/sum(la,'impr')*1000),C.li),
  kpi('Clics',f0(sum(la,'clk')),'CPC '+usd(liaSpend/sum(la,'clk')),C.navy2),kpi('CTR',pct(sum(la,'clk')/sum(la,'impr')*100),'benchmark LinkedIn ≈ 0.4–0.6%',C.ok),kpi('Conversiones',f0(sum(la,'conv')),'interacciones '+f0(sum(la,'eng')),C.gold)].join('');
 mk('cLIA',{type:'bar',data:{labels:ms.map(ml),datasets:[{label:'Inversión $',data:agg.map(a=>a.spend),backgroundColor:C.li},{label:'Clics',data:agg.map(a=>a.clk),backgroundColor:C.gold},
  {label:'CTR %',type:'line',data:agg.map(a=>a.clk/a.impr*100),borderColor:C.mf,backgroundColor:C.mf,yAxisID:'y1',tension:.3}]},options:{scales:{y1:{position:'right',grid:{display:false},ticks:{callback:v=>v.toFixed(1)+'%'}}}}});
 const rows=[...la].filter(a=>a.impr>0).sort((a,b)=>b.m.localeCompare(a.m)||b.spend-a.spend);
 $('tLIA').innerHTML='<tr><th>Mes</th><th>Campaña</th><th>Anuncio · titular</th><th class="n">Gasto</th><th class="n">Impr.</th><th class="n">Clics</th><th class="n">CTR</th><th class="n">CPC</th><th class="n">Interac.</th><th class="n">Conv.</th></tr>'+
  rows.map(a=>`<tr><td>${ml(a.m)}</td><td style="font-size:11.5px">${esc(a.camp)}</td><td><b>${esc(a.ad)}</b><br><span class="note">${esc(a.head)}</span></td><td class="n">${usd(a.spend)}</td><td class="n">${f0(a.impr)}</td><td class="n">${f0(a.clk)}</td><td class="n">${pct(a.ctr)}</td><td class="n">${usd(a.cpc)}</td><td class="n">${f0(a.eng)}</td><td class="n">${f0(a.conv)}</td></tr>`).join('');
})();

// ---------- GA4 ----------
(function(){
 const dly=ga.daily; const ms=[...new Set(ga.ch.map(x=>x.m))].sort();
 $('gaKpis').innerHTML=[kpi('Sesiones',f0(gaSes),'desde 16 jun',C.ga),kpi('Sesiones con interacción',f0(sum(dly,'e')),pct(sum(dly,'e')/gaSes*100)+' del total',C.navy2),
  kpi('Leads (generate_lead)',f0(gaLeads),'oct 69 · nov 75',C.ok),kpi('Tasa de lead',pct(gaLeads/gaSes*100),'nov '+pct(75/3293*100),C.gold)].join('');
 mk('cGA',{type:'bar',data:{labels:dly.map(d=>d.d.slice(8)+'/'+d.d.slice(5,7)),datasets:[{label:'Sesiones',data:dly.map(d=>d.s),backgroundColor:C.ga+'aa'},{label:'Leads',type:'line',data:dly.map(d=>d.l),borderColor:C.ok,backgroundColor:C.ok,yAxisID:'y1',pointRadius:0,tension:.2}]},
  options:{scales:{x:{ticks:{maxTicksLimit:12}},y1:{position:'right',grid:{display:false}}}}});
 const chs=['Paid Social','Paid Other','Direct','Organic Search','Organic Social','Referral'];const cc=[C.fb,C.li,C.navy2,C.ok,C.ig,C.gold];
 mk('cGAch',{type:'bar',data:{labels:ms.map(ml),datasets:[...chs.map((c,i)=>({label:c,data:ms.map(m=>(ga.ch.find(x=>x.m===m&&x.c===c)||{}).s||0),backgroundColor:cc[i],stack:'s'})),
  {label:'Leads',type:'line',data:ms.map(m=>ga.ch.filter(x=>x.m===m).reduce((s,x)=>s+x.l,0)),borderColor:C.mf,backgroundColor:C.mf,yAxisID:'y1',tension:.3}]},
  options:{scales:{y:{stacked:true},x:{stacked:true},y1:{position:'right',grid:{display:false}}}}});
})();

// ---------- switches ----------
function seg(id,fn){ const el=$(id); el.addEventListener('click',e=>{const b=e.target.closest('button'); if(!b) return; el.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b)); el.classList.toggle('mf',b.dataset.b==='MF'); fn(b.dataset.b);}); fn('FT'); }
seg('segOrg',renderOrg); seg('segQA',renderQA); seg('segLI',renderLI);
// nav activo
const links=[...document.querySelectorAll('nav.top a')]; const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id));}}),{rootMargin:'-40% 0px -55% 0px'});
document.querySelectorAll('section.sec').forEach(s=>obs.observe(s));
})();
