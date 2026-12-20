(function(){
const D=window.D, IMG=window.ADIMG||{}, B=window.BRAND||'FT', R=window.ROOT||'';
const MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const MESL=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const ml=k=>MES[+k.slice(5,7)-1], mL=k=>MESL[+k.slice(5,7)-1];
const ok=n=>n!=null&&!isNaN(n);
const f0=n=>ok(n)?Math.round(n).toLocaleString('en-US'):'—';
const f1=n=>ok(n)?(+n).toLocaleString('en-US',{minimumFractionDigits:1,maximumFractionDigits:1}):'—';
const f2=n=>ok(n)?(+n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}):'—';
const usd=n=>ok(n)?'$'+f2(n):'—', pct=n=>ok(n)?f1(n)+'%':'—';
const sum=(a,k)=>a.reduce((s,x)=>s+(+x[k]||0),0);
const avg=a=>a.length?a.reduce((s,x)=>s+x,0)/a.length:null;
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dl=(a,b)=>{if(!ok(a)||!ok(b)||!b) return '';const v=(a-b)/b*100;return `<span class="${v>=0?'up':'dn'}">${v>=0?'▲':'▼'} ${f1(Math.abs(v))}%</span> vs oct`;};
const maxBy=(a,f)=>a.reduce((m,x)=>f(x)>f(m)?x:m,a[0]);
const ma7=a=>a.map((_,i)=>{const s=a.slice(Math.max(0,i-6),i+1);return s.reduce((x,y)=>x+y,0)/s.length;});
// ---- paleta por marca (tomada de cada logo) ----
const PAL={FT:{p1:'#101d30',p2:'#24385a',p3:'#3e5f8f',p4:'#7f9cc4',p5:'#c9d6ea',hi:'#5b8fd6',hi2:'#101d30',grey:'#a9b6c8',ok:'#1f8a5b',net:{fb:'#101d30',ig:'#3e5f8f',li:'#7f9cc4'},g:['#101d30','#3e5f8f','#7f9cc4','#24385a','#c9d6ea','#5b8fd6']},
 MF:{p1:'#1b3762',p2:'#e50f19',p3:'#4f6f9f',p4:'#f26b71',p5:'#c7d3e6',hi:'#e50f19',hi2:'#1b3762',grey:'#a9b6c8',ok:'#1f8a5b',net:{fb:'#1b3762',ig:'#e50f19',li:'#4f6f9f'},g:['#1b3762','#e50f19','#4f6f9f','#f26b71','#c7d3e6','#8a1018']}};
const C=PAL[B], NETC=C.net, NETN={fb:'Facebook',ig:'Instagram',li:'LinkedIn'};
const NAME=B==='FT'?'FT Group':'Mundo Flete', LOGO=R+'assets/'+(B==='FT'?'logo_ft.jpg':'logo_mf.jpg');
Chart.defaults.font.family='Montserrat, system-ui, sans-serif';Chart.defaults.font.size=11.5;Chart.defaults.color='#4b5b70';
Chart.defaults.plugins.legend.labels.boxWidth=10;Chart.defaults.plugins.legend.labels.usePointStyle=true;Chart.defaults.maintainAspectRatio=false;
Chart.defaults.plugins.tooltip.backgroundColor=C.p1;Chart.defaults.plugins.tooltip.titleFont={weight:'700'};Chart.defaults.elements.bar.borderRadius=6;
const charts={};
Chart.defaults.interaction={mode:'index',intersect:false,axis:'x'};Chart.defaults.hover={mode:'index',intersect:false};
Chart.defaults.plugins.tooltip.padding=10;Chart.defaults.plugins.tooltip.boxPadding=4;Chart.defaults.plugins.tooltip.usePointStyle=true;
Chart.defaults.plugins.tooltip.callbacks.label=function(c){const v=c.parsed&&typeof c.parsed==='object'?(c.chart.options.indexAxis==='y'?c.parsed.x:(c.parsed.y??c.parsed.r??c.raw)):c.raw;const n=typeof v==='number'?v.toLocaleString('en-US',{maximumFractionDigits:Math.abs(v)<100&&v%1?2:0}):v;const l=c.dataset.label||c.label||'';return (l?l+': ':'')+(n??'—')+(/%/.test(l)?(/%$/.test(String(n))?'':'%'):'');};
function mk(id,cfg){cfg.options=cfg.options||{};const T=cfg.type,O=cfg.options;if(T==='doughnut'||T==='pie'||T==='bubble'||T==='scatter'){O.interaction={mode:'nearest',intersect:true,...(O.interaction||{})};O.hover={mode:'nearest',intersect:true};}else if(O.indexAxis==='y'){O.interaction={mode:'index',intersect:false,axis:'y',...(O.interaction||{})};O.hover={mode:'index',intersect:false,axis:'y'};}
 const sc=cfg.options&&cfg.options.scales;
  if(sc&&sc.y1){const ns={};if(sc.x)ns.x=sc.x;ns.y=sc.y||{};ns.y1={...sc.y1,position:'right',grid:{display:false}};cfg.options.scales=ns;cfg.data.datasets.forEach(d=>{if(!d.yAxisID)d.yAxisID='y'});}
  if(charts[id])charts[id].destroy(); charts[id]=new Chart($(id),cfg); return charts[id];}
const kpi=(l,v,s,c)=>`<div class="kpi" style="--c:${c||C.p1}"><small>${l}</small><b class="num">${v}</b><span>${s||''}</span></div>`;
const chips=(id,opts,on,alt)=>`<div class="chips${alt?' alt':''}" id="${id}" role="group">${opts.map(([k,l])=>`<button type="button" data-k="${k}" class="${k===on?'on':''}" aria-pressed="${k===on}">${l}</button>`).join('')}</div>`;
function bindChips(id,fn){const el=$(id);el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;el.querySelectorAll('button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});fn(b.dataset.k);});}
const card=(t,s,body,cls)=>`<div class="card ${cls||''}"><h4>${t}</h4>${s?`<p class="sub">${s}</p>`:''}${body}</div>`;
const cv=(id,cls)=>`<div class="ch ${cls||''}"><canvas id="${id}"></canvas></div>`;
const sh=(net,title,txt)=>`<div class="sh"><div class="k">${NAME}${net?` · <span class="plat">${net}</span>`:''}</div><h3>${title}</h3>${txt?`<p>${txt}</p>`:''}</div>`;
const find=(items,title)=>`<div class="find"><h4>${title||'Hallazgos y aprendizajes'}</h4><ul>${items.map(i=>`<li>${i}</li>`).join('')}</ul></div>`;
const find2=(auto,strat)=>`<div class="find"><h4>Hallazgos y aprendizajes</h4><div class="two"><div><h5>Lo que dicen los datos</h5><ul>${auto.map(i=>`<li>${i}</li>`).join('')}</ul></div><div><h5>Qué hacer para crecer</h5><ul>${strat.map(i=>`<li>${i}</li>`).join('')}</ul></div></div></div>`;

// ---------------- datos ----------------
const org=D.org[B], meta=D.meta, L=D.li[B], la=D.liAds, ga=D.ga;
const metaSpend=sum(meta.monthly,'spend'), metaLeads=sum(meta.monthly,'leads'), liaSpend=sum(la,'spend');
const gaLeads=sum(ga.daily,'l'), gaSes=sum(ga.daily,'s');
const gl=m=>ga.daily.filter(d=>d.d.startsWith(m)).reduce((s,d)=>s+d.l,0), gs=m=>ga.daily.filter(d=>d.d.startsWith(m)).reduce((s,d)=>s+d.s,0);
const novM=meta.monthly.find(m=>m.m==='2026-11'), octM=meta.monthly.find(m=>m.m==='2026-10');
const visOrg=sum(org.fb,'vo')+sum(org.ig,'vo'), intOrg=sum(org.fb,'int')+sum(org.ig,'int'), folAll=sum(org.fb,'fol')+sum(org.ig,'fol')+sum(L.monthly,'folTot');
(function(){try{const r=((window.DAILY||{}).org||{})[B]||{};const ds=[...(r.fb||[]),...(r.ig||[])].map(x=>x[0]).sort();const l=ds[ds.length-1];if(l){const MM=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];D.meta_updated=(+l.slice(8))+' de '+MM[+l.slice(5,7)-1]+' de '+l.slice(0,4);}}catch(e){}})();
$('corte').textContent=D.meta_updated;if($('corteCv'))$('corteCv').textContent=D.meta_updated;

// ---------------- índice ----------------
const SECS=B==='FT'?[
 {g:'General'},{id:'portada',t:'Portada'},{id:'cifras',t:'Cifras clave'},{id:'resumen',t:'Resumen ejecutivo'},{id:'kpis',t:'Marco de KPIs',i:'KPI'},{id:'redes',t:'Redes comparadas',i:'Comparar'},
 {g:'Orgánico'},{id:'fb',t:'Facebook',i:'FB'},{id:'ig',t:'Instagram',i:'IG'},{id:'li',t:'LinkedIn',i:'LI'},{id:'tiktok',t:'TikTok',i:'TT'},{id:'creativos',t:'Creativos orgánicos 2026',i:'Galería'},
 {g:'Pauta y sitio web'},{id:'meta',t:'Pauta Meta',i:'Ads'},{id:'galeria',t:'Galería de anuncios',i:'Ads'},{id:'liads',t:'Pauta LinkedIn',i:'Ads'},{id:'ga4',t:'Sitio web · GA4',i:'Web'},{id:'cierre',t:'Cierre pauta 2026 · 2027',i:'Ads'},
 {g:'Cierre'},{id:'aprendizajes',t:'Aprendizajes del mes',i:'Learn'},{id:'qa',t:'Respuestas clave',i:'Q&A'},{id:'plan',t:'Próximo mes'},{id:'notas',t:'Notas'}]:[
 {g:'General'},{id:'portada',t:'Portada'},{id:'cifras',t:'Cifras clave'},{id:'resumen',t:'Resumen ejecutivo'},{id:'kpis',t:'Marco de KPIs',i:'KPI'},{id:'redes',t:'Redes comparadas',i:'Comparar'},
 {g:'Orgánico'},{id:'fb',t:'Facebook',i:'FB'},{id:'ig',t:'Instagram',i:'IG'},{id:'li',t:'LinkedIn',i:'LI'},{id:'creativos',t:'Creativos orgánicos 2026',i:'Galería'},
 {g:'Cierre'},{id:'aprendizajes',t:'Aprendizajes del mes',i:'Learn'},{id:'qa',t:'Respuestas clave',i:'Q&A'},{id:'plan',t:'Próximo mes'},{id:'notas',t:'Notas'}];
(function(){let h='';SECS.forEach(s=>{if(s.g){h+=`<span class="side-h">${s.g}</span>`;return;}h+=`<a class="side-a" href="#${s.id}" data-t="${s.id}"><span class="side-dot"></span><span>${s.t}</span>${s.i?`<i>${s.i}</i>`:''}</a>`;});$('side-list').insertAdjacentHTML('beforeend',h);
 $('mnav').innerHTML=SECS.filter(s=>s.id).map(s=>`<a href="#${s.id}" data-t="${s.id}">${s.t}</a>`).join('')+`<a href="${R}${B==='FT'?'mf':'ft'}/index.html">${B==='FT'?'Mundo Flete':'FT Group'} →</a>`;})();

// ---------------- portada ----------------
const HS=B==='FT'?[
 ['Leads en el sitio (GA4)',f0(gaLeads),'jun–nov · '+f0(gl('2026-10')+gl('2026-11'))+' en oct–nov','#8fb0dc'],
 ['Inversión pagada',usd(metaSpend+liaSpend),'Meta '+usd(metaSpend)+' · LinkedIn '+usd(liaSpend),'#c9d6ea'],
 ['Costo por lead Meta · nov',usd(novM.cpl),'junio '+usd(meta.monthly[0].cpl),'#5b8fd6'],
 ['Seguidores nuevos 2026',f0(folAll),'Facebook, Instagram y LinkedIn','#ffffff']]:[
 ['Visualizaciones orgánicas',f0(visOrg),'Facebook + Instagram · 100% sin pauta','#ffffff'],
 ['ER Instagram · promedio 2026',pct(avg(org.ig.map(r=>r.er))),'noviembre: '+pct(org.ig.at(-1).er),'#f26b71'],
 ['Clics en LinkedIn 2026',f0(sum(L.monthly,'ct')),f0(sum(L.monthly,'io'))+' impresiones orgánicas','#c7d3e6'],
 ['Seguidores nuevos 2026',f0(folAll),'Facebook, Instagram y LinkedIn','#e50f19']];
$('heroStats').innerHTML=HS.map(x=>`<div class="hstat" style="--c:${x[3]}"><div><small>${x[0]}</small><span>${x[2]}</span></div><b class="num">${x[1]}</b></div>`).join('');
$('side-card').innerHTML=`<div class="side-row"><span>Corte de datos</span><b>${esc(D.meta_updated)}</b></div>`+(B==='FT'?`<div class="side-row"><span>Leads GA4 nov</span><b>${f0(gl('2026-11'))}</b></div><div class="side-row"><span>CPL Meta nov</span><b>${usd(novM.cpl)}</b></div>`:`<div class="side-row"><span>ER IG nov</span><b>${pct(org.ig.at(-1).er)}</b></div><div class="side-row"><span>Clics LinkedIn nov</span><b>${f0(L.monthly.at(-1).ct)}</b></div>`)+`<div class="side-row"><span>Seguidores 2026</span><b>${f0(folAll)}</b></div>`;

let H='';
// ---------------- resumen ----------------
if(B==='FT'){
 H+=`<section class="sec" id="resumen">${sh(null,'Resumen ejecutivo: lo que nos dice el año','Indicadores acumulados y los aprendizajes que deben orientar las decisiones de contenido e inversión.')}
 <div class="kpis">${[kpi('Visualizaciones orgánicas FB+IG',f0(visOrg),f0(intOrg)+' interacciones',C.p1),kpi('LinkedIn · impresiones orgánicas',f0(sum(L.monthly,'io')),f0(sum(L.monthly,'ct'))+' clics',C.p3),kpi('Meta Ads · leads',f0(metaLeads),usd(metaSpend)+' · '+f0(sum(meta.monthly,'conv'))+' conversaciones',C.p2),kpi('LinkedIn Ads · clics',f0(sum(la,'clk')),usd(liaSpend)+' · CTR '+pct(sum(la,'clk')/sum(la,'impr')*100),C.p4),kpi('GA4 · tasa de lead nov',pct(gl('2026-11')/gs('2026-11')*100),f0(gl('2026-11'))+' leads de '+f0(gs('2026-11'))+' sesiones',C.ok),kpi('Seguidores nuevos 2026',f0(folAll),'FB '+f0(sum(org.fb,'fol'))+' · IG '+f0(sum(org.ig,'fol'))+' · LI '+f0(sum(L.monthly,'folTot')),C.hi)].join('')}</div>
 <div class="grid g32">${card('Embudo de captación','Inversión pagada por plataforma frente a leads del sitio. Cambia la vista para ver el costo por lead.',chips('funK',[['inv','Inversión vs leads'],['cpl','Costo por lead del sitio']],'inv')+cv('cFun'))}
 ${find(['<b>La captación despegó cuando la pauta pasó a conversión.</b> Octubre y noviembre concentran '+f0(gl('2026-10')+gl('2026-11'))+' de los '+f0(gaLeads)+' leads del año. En Meta, el costo por lead bajó de '+usd(meta.monthly[0].cpl)+' en junio a '+usd(octM.cpl)+' en octubre y '+usd(novM.cpl)+' en noviembre.','<b>El rostro del liderazgo convierte.</b> El video de Laura generó los 26 leads de noviembre en Meta, a $17.17 cada uno, y fue el anuncio con mejor CTR en LinkedIn (2.37%).','<b>El alcance depende de la pauta.</b> En Facebook, '+pct(100-sum(org.fb,'vo')/sum(org.fb,'vt')*100)+' de las visualizaciones del año vino de anuncios.','<b>El video pierde a la audiencia en los primeros segundos.</b> Según el mes, solo entre 9% y 26% de las reproducciones llega al 25%.'],'Hallazgos estratégicos')}</div></section>`;
}else{
 H+=`<section class="sec" id="resumen">${sh(null,'Resumen ejecutivo: lo que nos dice el año','Mundo Flete no invierte en pauta: todo lo que se ve aquí lo construyó la comunidad orgánica.')}
 <div class="kpis">${[kpi('Visualizaciones orgánicas FB+IG',f0(visOrg),'Facebook '+f0(sum(org.fb,'vo'))+' · Instagram '+f0(sum(org.ig,'vo')),C.p1),kpi('Interacciones FB+IG',f0(intOrg),'ER promedio FB '+pct(avg(org.fb.map(r=>r.er)))+' · IG '+pct(avg(org.ig.map(r=>r.er))),C.p2),kpi('LinkedIn · impresiones',f0(sum(L.monthly,'io')),'interacción nov '+pct(L.monthly.at(-1).ero),C.p3),kpi('LinkedIn · clics',f0(sum(L.monthly,'ct')),'mejor mes: '+mL(maxBy(L.monthly,r=>r.ct).m),C.p1),kpi('Seguidores nuevos 2026',f0(folAll),'FB '+f0(sum(org.fb,'fol'))+' · IG '+f0(sum(org.ig,'fol'))+' · LI '+f0(sum(L.monthly,'folTot')),C.p2),kpi('% orgánico en Facebook',pct(sum(org.fb,'vo')/sum(org.fb,'vt')*100),'sin pauta pagada',C.ok)].join('')}</div>
 <div class="grid g32">${card('Visualizaciones orgánicas por red','Mensual 2026. Cambia la métrica para ver interacción y seguidores.',chips('funK',[['vis','Visualizaciones'],['int','Interacciones'],['fol','Seguidores']],'vis')+cv('cFun'))}
 ${find(['<b>Una comunidad genuina.</b> '+pct(sum(org.fb,'vo')/sum(org.fb,'vt')*100)+' de las visualizaciones de Facebook son orgánicas y el ER de Instagram promedia '+pct(avg(org.ig.map(r=>r.er)))+', muy por encima de la referencia B2B (3% a 5%).','<b>LinkedIn es la red que más conversa:</b> '+f0(sum(L.monthly,'ct'))+' clics en el año sobre '+f0(sum(L.monthly,'io'))+' impresiones orgánicas.','<b>Las personas y los hitos mueven la interacción:</b> aniversario de 26 años, Día del Progreso, team building y Expo Construir 2026.','<b>El reto es convertir.</b> En noviembre hubo apenas '+f0(org.msg.FB[0]+org.msg.IG[0])+((org.msg.FB[0]+org.msg.IG[0])===1?' contacto':' contactos')+' por mensaje: la interacción todavía no se traduce en solicitudes de servicio.'],'Hallazgos estratégicos')}</div></section>`;
}
// ---------------- redes comparadas ----------------
H+=`<section class="sec" id="kpis"></section>`;
H+=`<section class="sec" id="redes">${sh(null,'Facebook, Instagram y LinkedIn comparados','La misma métrica en las tres redes, mes a mes, para decidir dónde poner el esfuerzo.')}
<div class="grid g32">${card('Evolución mensual por red','',chips('cmpK',[['vis','Visualizaciones / impresiones'],['int','Interacciones'],['er','ER %'],['fol','Seguidores nuevos']],'vis',1)+cv('cCmp','l'))}
${card('Aporte de cada red en 2026','Participación de cada red en el total del año.',chips('cmpBK',[['vis','Visualizaciones'],['int','Interacciones'],['fol','Seguidores']],'vis')+cv('cCmpB','l'))}</div><div id="cmpFind"></div></section>`;

// ---------------- orgánico ----------------
const orgHTML=net=>{const id=net,other=net==='fb'?'ig':'fb';return `<section class="sec" id="${id}">${sh(NETN[net],`${NETN[net]} orgánico`,'Comunidad, alcance y conversación. ER = interacciones ÷ alcance × 100.')}
<div class="kpis" id="${id}-k"></div>
<div class="grid g2">${card('Evolución mensual 2026','Barra resaltada: el mejor mes. Línea punteada: promedio del año.',chips(id+'-mk',[['vo','Vis. orgánicas'],...(B==='FT'?[['va','Vis. de anuncios']]:[]),['int','Interacciones'],['er','ER %'],['reach','Alcance'],['fol','Seguidores'],['clk','Clics'],['vis','Visitas']],'vo')+`<div class="chips alt" id="${id}-cmp"><button type="button" data-k="1" aria-pressed="false">Comparar con ${NETN[other]}</button></div>`+cv(id+'-m'))}
${card('Noviembre día a día','Barras: valor diario. Línea: promedio móvil de 7 días.',chips(id+'-dk',[['1','Visualizaciones'],['2',net==='fb'?'Espectadores':'Alcance'],['3','Interacciones'],['4','Clics'],['5','Visitas'],['6','Seguidores']],'1')+cv(id+'-d'))}</div>
<div class="grid g2" style="margin-top:var(--gap)">${card('Publicaciones de noviembre','Ordena por la métrica que quieras validar.',`<div class="tools"><select id="${id}-ps" aria-label="Ordenar publicaciones"><option value="int">Interacciones</option><option value="views">Visualizaciones</option><option value="er">ER</option><option value="sh">Compartidos</option></select></div><div class="tw" style="margin-top:8px"><table class="t" id="${id}-pt"></table></div>`)}
${card('Formatos de noviembre','Visualizaciones promedio (barras) y ER promedio (puntos) por formato.',cv(id+'-f'))}</div>
<div class="grid g2" style="margin-top:var(--gap)">${card('Audiencia por edad y género','% de seguidores.',cv(id+'-a','s'))}${card('Ciudades principales','',`<div class="cities" id="${id}-c"></div><p class="note" id="${id}-g"></p>`)}</div>
<div id="${id}-h"></div></section>`;};
H+=orgHTML('fb')+orgHTML('ig');
H+=`<section class="sec" id="li">${sh('LinkedIn','LinkedIn orgánico: donde decide el comprador B2B','La tasa de interacción de LinkedIn incluye clics, reacciones, comentarios y reposts sobre impresiones.')}
<div class="kpis" id="li-k"></div>
<div class="grid g2">${card('Evolución mensual 2026','Barra resaltada: el mejor mes.',chips('li-mk',[['io','Impresiones orgánicas'],...(B==='FT'?[['is','Patrocinadas']]:[]),['ct','Clics'],['rt','Reacciones'],['folTot','Seguidores'],['pv','Visitas a la página'],['ero','Interacción %']],'io')+cv('li-m'))}
${card('Temas que conectan','Publicaciones de 2026 agrupadas por tema del copy.',chips('li-tk',[['er','Interacción mediana %'],['impr','Impresiones promedio'],['clk','Clics promedio'],['n','N.º de posts']],'er',1)+cv('li-t'))}</div>
<div class="grid g32" style="margin-top:var(--gap)">${card('Mejores copys del año','Publicaciones con 200+ impresiones.',`<div class="tools"><select id="li-ps" aria-label="Ordenar"><option value="er">Tasa de interacción</option><option value="impr">Impresiones</option><option value="clk">Clics</option></select><select id="li-pf" aria-label="Filtrar por tema"><option value="">Todos los temas</option></select></div><div class="tw" style="margin-top:8px"><table class="t" id="li-pt"></table></div>`)}
${card('Fortaleza de los llamados a la acción','Interacción mediana según el CTA del copy. Gris: sin CTA.',cv('li-cta','l'))}</div>
<div class="grid g2" style="margin-top:var(--gap)">${card('Quién nos sigue','Seguidores de la página.',chips('li-sk',[['func','Función'],['sen','Nivel'],['ind','Industria'],['size','Tamaño de empresa'],['loc','Ubicación']],'func')+cv('li-s'))}<div id="li-h" style="margin-top:calc(-1*var(--gap))"></div></div></section>`;

if(B==='FT')H+=`<section class="sec" id="tiktok"></section>`;
H+=`<section class="sec" id="creativos"></section>`;
if(B==='FT'){
 H+=`<section class="sec" id="meta">${sh('Meta Ads','Pauta en Meta: cada anuncio, cada mes','Inversión, resultados y costos de cada anuncio, mes a mes.')}
 <div class="kpis" id="metaK"></div>
 <div class="grid g2">${card('Evolución mensual de la pauta','Diciembre llega al 14, día en que cerró la pauta. Barras resaltadas: etapa de captación (oct–dic).',chips('metaMk',[['spend','Inversión'],['leads','Leads'],['cpl','Costo por lead'],['conv','Conversaciones'],['lpv','Visitas a landing'],['ctr','CTR %'],['cpc','CPC'],['cpm','CPM'],['reach','Alcance']],'spend')+cv('cMeta'))}
 ${card('Consumo de video','% de reproducciones que llega a cada punto del video.',chips('vidK',[['line','Tendencia'],['bar','Embudo del mes']],'line',1)+`<select id="vidM" aria-label="Mes del embudo" style="display:none;margin-bottom:8px"></select>`+cv('cVid'))}</div>
 <div class="grid g2" style="margin-top:var(--gap)">${card('Inversión vs. resultados por anuncio','Cada burbuja es un anuncio acumulado. Tamaño = clics.',chips('bubK',[['leads','Leads'],['conv','Conversaciones'],['lpv','Visitas a landing']],'leads')+cv('cBub','l'))}
 ${card('Retención del video','Anuncios con 1,000+ reproducciones: curva de abandono.',cv('cRet','l'))}</div>
 <div class="card" style="margin-top:var(--gap)"><div class="tools"><div><h4>Anuncios por mes</h4><p class="sub" id="valid"></p></div><select id="selMes" aria-label="Mes"></select></div><div class="tw"><table class="t" id="tAds"></table></div></div>
 ${find2(['<b>De alcance a captación.</b> Junio invirtió $569.84 en alcance con 1 lead; desde octubre la pauta optimiza a clientes potenciales: 49 leads en dos meses.','<b>Conversaciones sin calidad.</b> Agosto generó 414 conversaciones a $1.18, pero GA4 registró solo 5 leads ese mes.','<b>Concentración en un ganador.</b> En noviembre, Laura V1 recibió 64% del gasto y generó 100% de los leads; los videos de Jesse atrajeron 936 clics sin convertir.','<b>Gancho del video.</b> La retención al 25% bajó de 25.5% (agosto) a 12.2% (noviembre).'],['Escalar el video de Laura con 3 ganchos nuevos que muestren el problema del dueño en los primeros 3 segundos.','Medir cuántos leads llegan a reunión antes de reabrir campañas de conversación.','Reescribir el mensaje de Jesse con un beneficio concreto y autodiagnóstico ("Conocé tu etapa").','Probar un carrusel de prueba social (casos con resultados) como segundo formato.'])}</section>`;
 H+=`<section class="sec" id="galeria">${sh('Meta Ads','Galería de anuncios','Cada creativo con su resultado acumulado. Filtra por mes y formato, y ordena por la métrica que quieras comparar.')}
 <div class="card"><div class="tools">${chips('galF',[['all','Todos'],['video','Video'],['img','Imagen']],'all')}<div style="display:flex;gap:8px;flex-wrap:wrap"><select id="galM" aria-label="Mes"></select><select id="galS" aria-label="Ordenar"><option value="spend">Mayor inversión</option><option value="leads">Más leads</option><option value="cpl">Menor costo por lead</option><option value="ctr">Mayor CTR</option><option value="hook">Mejor retención al 25%</option></select></div></div><p class="note" id="galN" style="margin:6px 0 12px"></p><div class="gal" id="gal"></div></div><div id="galH"></div></section>`;
 H+=`<section class="sec" id="liads">${sh('LinkedIn Ads','Pauta en LinkedIn: precisión B2B a mayor costo','Rendimiento mensual de cada anuncio en LinkedIn.')}
 <div class="kpis" id="liaK"></div>
 <div class="grid g2">${card('Evolución mensual','',chips('liaMk',[['spend','Inversión'],['impr','Impresiones'],['clk','Clics'],['ctr','CTR %'],['cpc','CPC'],['eng','Interacciones'],['conv','Conversiones']],'spend')+cv('cLIA'))}
 ${card('Comparativo por anuncio','Acumulado de cada anuncio en el año.',chips('liaBk',[['ctr','CTR %'],['cpc','CPC'],['clk','Clics'],['spend','Inversión']],'ctr',1)+cv('cLIAb'))}</div>
 <div class="card" style="margin-top:var(--gap)"><div class="tools"><div><h4>Así se ven los anuncios</h4><p class="sub">Texto y titular reales de cada anuncio, con su resultado acumulado.</p></div><select id="liaS" aria-label="Ordenar anuncios"><option value="ctr">Mayor CTR</option><option value="spend">Mayor inversión</option><option value="clk">Más clics</option><option value="conv">Más conversiones</option></select></div><div class="gal" id="liaGal" style="margin-top:12px"></div></div>
 ${find2(['<b>CPC de '+usd(liaSpend/sum(la,'clk'))+' frente a '+usd(metaSpend/sum(meta.monthly,'clk'))+' en Meta.</b> LinkedIn es más caro por clic, pero llega a cargos y empresas que Meta no filtra.','<b>Pocas conversiones registradas:</b> '+f0(sum(la,'conv'))+' en el año con '+usd(liaSpend)+' invertidos.','<b>Los titulares de autodiagnóstico ganan.</b> "Conocé tu Etapa" (CTR 2.37%) superó a "Pasá a la acción" (1.32%).'],['Verificar el Insight Tag y el evento de conversión en la landing de EOS antes de escalar.','Probar Lead Gen Forms segmentados por cargo (dueño, CEO, director, gerente general) y empresas de 51 a 500 empleados.','Usar LinkedIn para posicionamiento ante decisores y Meta para volumen de leads.'])}</section>`;
 H+=`<section class="sec" id="ga4">${sh('GA4','El sitio web como punto de conversión','metodosft.com · datos desde el 16 de junio de 2026. Lead = evento generate_lead.')}
 <div class="kpis" id="gaK"></div>
 <div class="grid g2">${card('Actividad diaria','Barras: valor diario. Línea: promedio móvil de 7 días.',chips('gaDk',[['s','Sesiones'],['e','Sesiones con interacción'],['l','Leads']],'s')+cv('cGA'))}
 ${card('Canales por mes','',chips('gaCk',[['s','Sesiones'],['l','Leads'],['e','Con interacción']],'s',1)+cv('cGAch'))}</div>
 ${find2(['<b>Menos tráfico, más intención.</b> Noviembre tuvo menos de la mitad de sesiones que agosto ('+f0(gs('2026-11'))+' frente a '+f0(gs('2026-08'))+'), pero '+f0(gl('2026-11'))+' leads frente a '+f0(gl('2026-08'))+'.','<b>Paid Social sostiene el negocio:</b> aportó 69 de los 75 leads de noviembre.','<b>Picos con causa.</b> El 16, 17 y 18 de noviembre sumaron 43 leads, en línea con los mejores días del anuncio de Laura.'],['Diversificar la fuente de leads: Organic Search y Organic Social aportan menos del 5% de las sesiones.','Crear una página de autodiagnóstico EOS como destino de anuncios y orgánico.','Marcar con UTM todos los enlaces de redes orgánicas.'])}</section>`;
}
if(B==='FT')H+=`<section class="sec" id="cierre"></section>`;
H+=`<section class="sec" id="aprendizajes">${sh(null,'Aprendizajes del mes: hallazgos globales por plataforma','Cada tarjeta resume lo que aprendimos, la acción que proponemos y el impacto esperado.')}</section>`;
H+=`<section class="sec" id="qa">${sh(null,'Respuestas clave','Cada tarjeta responde una de las preguntas del equipo con evidencia de Facebook, Instagram y LinkedIn.')}<div class="qa" id="qaG"></div></section>`;
H+=`<section class="sec" id="plan">${sh(null,'Hacia dónde vamos: diciembre 2026 – enero 2027','Acciones concretas a partir de la evidencia del año, para mejorar y crecer.')}<div class="card"><div style="display:flex;align-items:center;gap:12px;margin-bottom:12px"><img src="${LOGO}" alt="" style="width:44px;height:44px;border-radius:10px"><h4>${NAME}: plan del próximo mes</h4></div><ol class="plan" id="planL" style="margin:0;padding-left:20px"></ol></div></section>`;
H+=`<section class="sec" id="notas">${sh(null,'Notas de las cifras','Metodología y fuentes.')}<div class="card"><ul class="plan" style="margin:0;padding-left:18px">
<li><b>Fuentes:</b> Meta Business Suite (Facebook e Instagram orgánico, publicaciones y audiencia), LinkedIn Page Analytics (orgánico)${B==='FT'?', TikTok Analytics (orgánico desde el 16 de diciembre de 2026), Administrador de anuncios de Meta (pauta jun–dic), LinkedIn Campaign Manager (pauta, segmentos y clics a la landing), Biblioteca de anuncios de Meta y LinkedIn (creativos) y Google Analytics 4 (sitio web: sesiones, usuarios, eventos y leads)':''}. Todo se consolida y valida a diario en la hoja "Data FT Group - MF".</li>
<li><b>ER orgánico</b> = interacciones ÷ alcance × 100.${B==='FT'?' Las interacciones mensuales de Facebook incluyen interacciones con publicaciones promocionadas, por eso agosto (9.0%) sale alto.':''}</li>
<li><b>LinkedIn:</b> interacción = (clics + reacciones + comentarios + reposts) ÷ impresiones; puede superar 100% cuando un post recibe muchos clics.</li>
<li><b>Visualizaciones diarias de Facebook</b> son totales, como las reporta Meta por día. Temas y CTA de LinkedIn se clasificaron por palabras clave del copy.</li>
<li>Información confidencial de ${NAME}. Uso interno.</li></ul></div></section>`;
$('content').innerHTML=H;

// ---------------- render: resumen ----------------
if(B==='FT'){const ms=['2026-06','2026-07','2026-08','2026-09','2026-10','2026-11'];
 const lam=m=>la.filter(a=>a.m===m).reduce((s,a)=>s+a.spend,0), mm=m=>(meta.monthly.find(x=>x.m===m)||{}).spend||0;
 const draw=k=>{ if(k==='inv') mk('cFun',{type:'bar',data:{labels:ms.map(ml),datasets:[{label:'Meta Ads $',data:ms.map(mm),backgroundColor:C.p1,stack:'s'},{label:'LinkedIn Ads $',data:ms.map(lam),backgroundColor:C.p4,stack:'s'},{label:'Leads GA4',type:'line',data:ms.map(gl),borderColor:C.hi,backgroundColor:C.hi,yAxisID:'y1',tension:.3,borderWidth:3}]},options:{scales:{x:{stacked:true},y:{stacked:true,title:{display:true,text:'USD'}},y1:{title:{display:true,text:'Leads'}}}}});
  else mk('cFun',{type:'bar',data:{labels:ms.map(ml),datasets:[{label:'Inversión total ÷ leads GA4',data:ms.map(m=>gl(m)?(mm(m)+lam(m))/gl(m):null),backgroundColor:ms.map(m=>m>='2026-10'?C.hi:C.p1)}]},options:{scales:{y:{type:'logarithmic',title:{display:true,text:'USD por lead (log)'}}},plugins:{tooltip:{callbacks:{label:c=>usd(c.raw)}}}}});};
 bindChips('funK',draw);draw('inv');
}else{const labs=org.fb.map(r=>ml(r.m));
 const get=(n,k)=>n==='li'?L.monthly.map(r=>k==='vis'?r.io:k==='int'?(r.co+r.ro+r.mo+r.po):r.folTot):org[n].map(r=>k==='vis'?r.vo:k==='int'?r.int:r.fol);
 const draw=k=>mk('cFun',{type:'bar',data:{labels:labs,datasets:['fb','ig','li'].map(n=>({label:NETN[n],data:get(n,k),backgroundColor:NETC[n],stack:'s'}))},options:{scales:{x:{stacked:true},y:{stacked:true}}}});
 bindChips('funK',draw);draw('vis');}

// ---------------- render: redes comparadas ----------------
(function(){const labs=org.fb.map(r=>ml(r.m));
 const get=(n,k)=>n==='li'?L.monthly.map(r=>k==='vis'?r.io:k==='int'?(r.co+r.ro+r.mo+r.po):k==='er'?r.ero:r.folTot):org[n].map(r=>k==='vis'?r.vo:k==='int'?r.int:k==='er'?r.er:r.fol);
 const lab={vis:'Visualizaciones / impresiones',int:'Interacciones',er:'ER',fol:'Seguidores nuevos'};
 const draw=k=>mk('cCmp',{type:'line',data:{labels:labs,datasets:['fb','ig','li'].map(n=>({label:NETN[n],data:get(n,k),borderColor:NETC[n],backgroundColor:NETC[n]+'22',fill:n==='fb',tension:.3,borderWidth:3,pointRadius:3}))},options:{scales:{y:{ticks:{callback:v=>k==='er'?v+'%':v.toLocaleString('en-US')}}},plugins:{tooltip:{callbacks:{label:c=>c.dataset.label+': '+(k==='er'?pct(c.raw):f0(c.raw))}}}}});
 bindChips('cmpK',draw);draw('vis');
 const drawB=k=>{const v=['fb','ig','li'].map(n=>get(n,k).reduce((s,x)=>s+(x||0),0));mk('cCmpB',{type:'doughnut',data:{labels:['Facebook','Instagram','LinkedIn'],datasets:[{data:v,backgroundColor:[NETC.fb,NETC.ig,NETC.li],borderColor:'#fff',borderWidth:3}]},options:{cutout:'62%',plugins:{legend:{position:'bottom'},tooltip:{callbacks:{label:c=>c.label+': '+f0(c.raw)+' ('+pct(c.raw/v.reduce((a,b)=>a+b,0)*100)+')'}}}}});};
 bindChips('cmpBK',drawB);drawB('vis');
 const tot=n=>get(n,'vis').reduce((s,x)=>s+(x||0),0), ti=n=>get(n,'int').reduce((s,x)=>s+(x||0),0), tf=n=>get(n,'fol').reduce((s,x)=>s+(x||0),0);
 const bestV=maxBy(['fb','ig','li'],tot), bestI=maxBy(['fb','ig','li'],ti), bestF=maxBy(['fb','ig','li'],tf);
 $('cmpFind').innerHTML=find2([`<b>${NETN[bestV]}</b> aporta el mayor volumen orgánico del año (${f0(tot(bestV))}).`,`<b>${NETN[bestI]}</b> concentra la mayor cantidad de interacciones (${f0(ti(bestI))}).`,`<b>${NETN[bestF]}</b> es la red que más seguidores sumó (${f0(tf(bestF))}).`,`ER de noviembre: Facebook ${pct(org.fb.at(-1).er)} · Instagram ${pct(org.ig.at(-1).er)} · LinkedIn ${pct(L.monthly.at(-1).ero)}.`],
  B==='FT'?['Repartir roles: LinkedIn para decisores y conversación B2B, Instagram para comunidad y marca personal de los líderes, Facebook como soporte de la pauta.','Reciclar el contenido ganador de LinkedIn en carruseles de Instagram con el mismo llamado a conversar.','Medir cada mes las tres redes con la misma vara: ER, seguidores y clics al sitio.']:['Mantener LinkedIn como red principal para el negocio B2B (agentes, importadores, empresas).','Usar Instagram para cultura y equipo, y Facebook para alcance local en Managua y Masaya.','Llevar a las tres redes el mismo CTA medible a WhatsApp para convertir interacción en solicitudes.']);})();

// ---------------- render: orgánico ----------------
const STRAT={FT:{fb:['Usar Facebook como vitrina de prueba social: casos de clientes con resultados y testimonios en video que respalden la pauta.','Publicar 2 Reels y 1 carrusel por semana con herramientas EOS que se guarden y compartan. Meta: ER orgánico mayor a 3%.','Responder mensajes en menos de una hora y llevar cada conversación a una reunión agendada.'],
 ig:['Serie de Reels de 30 segundos con el problema del dueño de empresa en los primeros 3 segundos.','Carruseles de autodiagnóstico ("5 señales de que tu empresa necesita tracción") para elevar guardados y compartidos.','Historias con encuestas y cajas de preguntas para conocer la etapa del negocio de la audiencia.']},
 MF:{fb:['Mantener la línea de personas detrás de la carga: cultura, aniversario y Día del Progreso son lo que más conversa.','Publicar el paso a paso de un despacho aduanero en video corto para mostrar el servicio.','Cerrar todo post de servicio con CTA a WhatsApp con enlace medible.'],
 ig:['Recuperar alcance con Reels de proceso: el Reel de septiembre logró 35,318 visualizaciones y 172 seguidores.','Serie de carruseles "Checklist de importación" a partir del post de mejor ER de noviembre.','Colaboraciones con clientes importadores y aliados para llegar a nuevas cuentas.']}};
function renderOrg(net){const id=net,o=org,M=o[net],Lm=M.at(-1),P=M.at(-2),other=net==='fb'?'ig':'fb',col=NETC[net];
 const HI=col.toLowerCase()===C.hi.toLowerCase()?C.p1:C.hi;const erAvg=avg(M.map(r=>r.er)), share=sum(M,'vo')/sum(M,'vt')*100;
 $(id+'-k').innerHTML=[kpi('Vis. orgánicas nov',f0(Lm.vo),dl(Lm.vo,P.vo),col),kpi('Interacciones nov',f0(Lm.int),dl(Lm.int,P.int),col),kpi('ER noviembre',pct(Lm.er),'promedio 2026: '+pct(erAvg),HI),kpi('Alcance nov',f0(Lm.reach),dl(Lm.reach,P.reach),col),kpi('Seguidores nuevos 2026',f0(sum(M,'fol')),'nov: '+f0(Lm.fol)+' · '+dl(Lm.fol,P.fol),col),kpi('% orgánico de vis. 2026',pct(share),f0(sum(M,'vo'))+' de '+f0(sum(M,'vt')),C.p3)].join('');
 let MK='vo',CMP=false;const lab={vo:'Vis. orgánicas',va:'Vis. de anuncios',int:'Interacciones',er:'ER %',reach:'Alcance',fol:'Seguidores',clk:'Clics',vis:'Visitas'};
 const drawM=()=>{const v=M.map(r=>r[MK]??null),mx=Math.max(...v.filter(ok)),a=avg(v.filter(ok));
  const ds=[{label:lab[MK]+' · '+NETN[net],data:v,backgroundColor:v.map(x=>x===mx?HI:col+'cc')},{label:'Promedio',type:'line',data:v.map(()=>a),borderColor:C.grey,borderDash:[6,5],pointRadius:0,borderWidth:2}];
  if(CMP) ds.push({label:lab[MK]+' · '+NETN[other],type:'line',data:o[other].map(r=>r[MK]??null),borderColor:NETC[other],backgroundColor:NETC[other],tension:.3,borderWidth:2.5});
  mk(id+'-m',{type:'bar',data:{labels:M.map(r=>ml(r.m)),datasets:ds},options:{scales:{y:{ticks:{callback:x=>MK==='er'?x+'%':x.toLocaleString('en-US')}}},plugins:{tooltip:{callbacks:{label:c=>c.dataset.label+': '+(MK==='er'?pct(c.raw):f0(c.raw))}}}}});};
 bindChips(id+'-mk',k=>{MK=k;drawM()});
 $(id+'-cmp').addEventListener('click',e=>{const bt=e.target.closest('button');if(!bt)return;CMP=!CMP;bt.classList.toggle('on',CMP);bt.setAttribute('aria-pressed',CMP);drawM();});drawM();
 const DL=o.dailyNov[net];
 const drawD=k=>{const v=DL.map(r=>r[+k]);mk(id+'-d',{type:'bar',data:{labels:DL.map(r=>+r[0].slice(8)),datasets:[{label:'Diario',data:v,backgroundColor:col+'aa',borderRadius:3},{label:'Promedio 7 días',type:'line',data:ma7(v),borderColor:HI,pointRadius:0,tension:.35,borderWidth:2.5}]},options:{scales:{x:{title:{display:true,text:'Noviembre'}}}}});};
 bindChips(id+'-dk',drawD);drawD('1');
 const posts=o.nov.filter(p=>p.net===net.toUpperCase());
 const drawT=k=>{const ps=[...posts].sort((a,c)=>(c[k]||0)-(a[k]||0));const mx=Math.max(1,...ps.map(p=>p[k]||0));
  $(id+'-pt').innerHTML='<tr><th>Fecha</th><th>Formato</th><th>Copy</th><th class="n">Vistas</th><th class="n">Alcance</th><th class="n">Interac.</th><th class="n">Compart.</th><th class="n">ER</th></tr>'+(ps.length?ps.map((p,i)=>`<tr><td class="num">${p.d.slice(8)}/${p.d.slice(5,7)}</td><td>${esc(p.fmt)}${i===0&&(p[k]||0)>0?' <span class="pill r">Top</span>':''}</td><td class="copy">${p.url?`<a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.copy)}</a>`:esc(p.copy)}<div class="bar"><i style="width:${(p[k]||0)/mx*100}%;background:${col}"></i></div></td><td class="n">${f0(p.views)}</td><td class="n">${f0(p.reach)}</td><td class="n">${f0(p.int)}</td><td class="n">${f0(p.sh)}</td><td class="n">${pct(p.er)}</td></tr>`).join(''):'<tr><td colspan="8">Sin publicaciones registradas.</td></tr>');};
 $(id+'-ps').onchange=e=>drawT(e.target.value);drawT('int');
 const fm={};posts.filter(p=>p.views).forEach(p=>(fm[p.fmt]=fm[p.fmt]||[]).push(p));const fk=Object.keys(fm);
 mk(id+'-f',{type:'bar',data:{labels:fk.map(k=>k+' ('+fm[k].length+')'),datasets:[{label:'Visualizaciones promedio',data:fk.map(k=>avg(fm[k].map(p=>p.views))),backgroundColor:col},{label:'ER promedio %',type:'line',data:fk.map(k=>avg(fm[k].map(p=>p.er||0))),borderColor:HI,backgroundColor:HI,yAxisID:'y1',showLine:false,pointRadius:8,pointStyle:'rectRounded'}]},options:{scales:{y1:{ticks:{callback:v=>v+'%'}}}}});
 const dm=o.demo[net];
 mk(id+'-a',{type:'bar',data:{labels:dm.age.map(x=>x[0]),datasets:[{label:'Hombres',data:dm.age.map(x=>x[1]),backgroundColor:C.p1},{label:'Mujeres',data:dm.age.map(x=>x[2]),backgroundColor:B==='FT'?C.p4:C.p2}]},options:{scales:{y:{ticks:{callback:v=>v+'%'}}}}});
 $(id+'-c').innerHTML=dm.city.slice(0,6).map(c=>`<div><span>${esc(c[0])}</span><div class="bar" style="height:8px;margin:0"><i style="width:${c[1]/dm.city[0][1]*100}%;background:${col}"></i></div><b class="num" style="text-align:right">${c[1]}%</b></div>`).join('');
 const msg=o.msg[net.toUpperCase()];
 $(id+'-g').innerHTML=`Género: ${dm.gender.map(g=>esc(g[0])+' '+g[1]+'%').join(' · ')}. Mensajes en noviembre: ${f0(msg[0])} contacto(s), ${f0(msg[1])} conversación(es) iniciada(s).`;
 const best=maxBy(M,r=>r.vo), topAge=dm.age.map(x=>[x[0],x[1]+x[2]]).sort((a,c)=>c[1]-a[1])[0];
 const auto=[`<b>Mejor mes en visualizaciones orgánicas:</b> ${mL(best.m)}, con ${f0(best.vo)}. Noviembre cerró con ${f0(Lm.vo)} (${dl(Lm.vo,P.vo).replace(' vs oct','')} frente a octubre).`,`<b>ER de noviembre: ${pct(Lm.er)}</b>, ${Lm.er>=erAvg?'por encima':'por debajo'} del promedio del año (${pct(erAvg)}).`];
 if(fk.length){const bv=maxBy(fk,k=>avg(fm[k].map(p=>p.views))),be=maxBy(fk,k=>avg(fm[k].map(p=>p.er||0)));auto.push(bv===be?`<b>${bv}</b> fue el formato ganador de noviembre en alcance y en ER.`:`<b>${bv}</b> trae más visualizaciones; <b>${be}</b> logra el mejor ER (${pct(avg(fm[be].map(p=>p.er||0)))}).`);}
 const bp=posts.length?maxBy(posts,p=>p.int||0):null; if(bp&&bp.int) auto.push(`<b>Mejor post del mes:</b> "${esc(bp.copy.slice(0,70))}" (${esc(bp.fmt)}, ${f0(bp.views)} vistas, ${f0(bp.int)} interacciones).`);
 auto.push(`<b>Audiencia núcleo:</b> ${topAge[0]} años (${f1(topAge[1])}%), concentrada en ${esc(dm.city[0][0])} (${dm.city[0][1]}%).`);
 if(B==='FT'&&net==='fb') auto.push(`<b>Dependencia de la pauta:</b> solo ${pct(share)} de las visualizaciones de Facebook son orgánicas.`);
 $(id+'-h').innerHTML=find2(auto,STRAT[B][net]);}
renderOrg('fb');renderOrg('ig');

// ---------------- render: LinkedIn ----------------
(function(){const M=L.monthly,last=M.at(-1),prev=M.at(-2),posts=L.posts;const med=a=>{const s=[...a].sort((x,y)=>x-y);return s.length?s[Math.floor(s.length/2)]:null};
 $('li-k').innerHTML=[kpi('Impresiones orgánicas 2026',f0(sum(M,'io')),'nov: '+f0(last.io)+' · '+dl(last.io,prev.io),C.p3),kpi('Clics 2026',f0(sum(M,'ct')),'nov: '+f0(last.ct)+' · '+dl(last.ct,prev.ct),C.p1),kpi('Seguidores nuevos 2026',f0(sum(M,'folTot')),'nov: '+f0(last.folTot)+' · '+dl(last.folTot,prev.folTot),C.p1),kpi('Interacción orgánica nov',pct(last.ero),'oct: '+pct(prev.ero),C.hi),kpi('Interacción mediana por post',pct(med(posts.map(p=>(p.er||0)*100))),posts.length+' publicaciones',C.p3)].join('');
 const lab={io:'Impresiones orgánicas',is:'Patrocinadas',ct:'Clics',rt:'Reacciones',folTot:'Seguidores',pv:'Visitas a la página',ero:'Interacción %'};
 const drawM=k=>{const v=M.map(r=>r[k]||0),mx=Math.max(...v),a=avg(v);mk('li-m',{type:'bar',data:{labels:M.map(r=>ml(r.m)),datasets:[{label:lab[k],data:v,backgroundColor:v.map(x=>x===mx?C.hi:NETC.li+'dd')},{label:'Promedio',type:'line',data:v.map(()=>a),borderColor:C.grey,borderDash:[6,5],pointRadius:0}]},options:{scales:{y:{ticks:{callback:x=>k==='ero'?x+'%':x.toLocaleString('en-US')}}}}});};
 bindChips('li-mk',drawM);drawM('io');
 const tg=D.liTags[B];
 const drawT=k=>{const t=[...tg.th].sort((a,c)=>c[k]-a[k]);mk('li-t',{type:'bar',data:{labels:t.map(x=>x.k.length>26?x.k.slice(0,25)+'…':x.k),datasets:[{label:k,data:t.map(x=>x[k]),backgroundColor:t.map((x,i)=>i===0?C.hi:C.p1)}]},options:{indexAxis:'y',plugins:{legend:{display:false},tooltip:{callbacks:{title:c=>t[c[0].dataIndex].k,label:c=>(k==='er'?pct(c.raw):f0(c.raw))+' · '+t[c.dataIndex].n+' posts'}}}}});};
 bindChips('li-tk',drawT);drawT('er');
 const ctaL=k=>k==='Conversemos / agenda'?'Conversemos / escríbenos / agenda':k;const ct=[...tg.cta].map(c=>({...c,k:ctaL(c.k)})).sort((a,c)=>c.er-a.er);
 mk('li-cta',{type:'bar',data:{labels:ct.map(t=>t.k+' ('+t.n+')'),datasets:[{label:'Interacción mediana %',data:ct.map(t=>t.er),backgroundColor:ct.map(t=>t.k==='Sin CTA'?C.grey:t===ct[0]?C.hi:C.p1)}]},options:{indexAxis:'y',plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>pct(c.raw)+' · '+f0(ct[c.dataIndex].clk)+' clics promedio'}}},scales:{x:{ticks:{callback:v=>v+'%'}}}}});
 const sel=$('li-pf');sel.innerHTML+=tg.th.map(t=>`<option>${esc(t.k)}</option>`).join('');
 const drawP=()=>{const k=$('li-ps').value,f=sel.value;const ps=posts.filter(p=>p.impr>=200&&(!f||p.th.includes(f))).sort((a,c)=>(c[k]||0)-(a[k]||0)).slice(0,30);
  $('li-pt').innerHTML='<tr><th>Fecha</th><th>Copy</th><th>Tema · CTA</th><th class="n">Impr.</th><th class="n">Clics</th><th class="n">Interac.</th></tr>'+ps.map(p=>`<tr><td class="num">${String(p.d).slice(8,10)}/${String(p.d).slice(5,7)}</td><td class="copy"><a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.copy.slice(0,140))}${p.copy.length>140?'…':''}</a></td><td>${p.th.map(t=>`<span class="pill">${esc(t)}</span>`).join(' ')} ${p.cta.map(t=>`<span class="pill n">${esc(ctaL(t))}</span>`).join(' ')}</td><td class="n">${f0(p.impr)}</td><td class="n">${f0(p.clk)}</td><td class="n">${pct((p.er||0)*100)}</td></tr>`).join('');};
 $('li-ps').onchange=drawP;sel.onchange=drawP;drawP();
 const drawS=k=>{const a=(L.demo[k]||[]).slice(0,8);mk('li-s',{type:'bar',data:{labels:a.map(x=>x[0].length>24?x[0].slice(0,23)+'…':x[0]),datasets:[{label:'Seguidores',data:a.map(x=>x[1]),backgroundColor:a.map((x,i)=>i===0?C.hi:C.p1)}]},options:{indexAxis:'y',plugins:{legend:{display:false}}}});};
 bindChips('li-sk',drawS);drawS('func');
 const bm=maxBy(M,r=>r.io),bt=[...tg.th].filter(t=>t.k!=='Otros'&&t.n>=3).sort((a,c)=>c.er-a.er)[0],bc=ct.find(c=>c.k!=='Sin CTA'&&c.n>=5),sc=ct.find(c=>c.k==='Sin CTA'),f=L.demo.func[0],ind=L.demo.ind[0];
 const LIS={FT:['Mantener "Conversemos / agenda" en los posts de método: mediana de 5.5% frente a 3.1% sin CTA.','Escribir copys cortos (menos de 400 caracteres) con un beneficio concreto para el dueño en la primera línea.','Publicar casos de clientes y autodiagnósticos EOS para llegar al decisor (Directores son solo 166 seguidores).'],MF:['Cerrar todo post de servicio con "Escríbenos / +505": mediana de 42.7% frente a 3.6% sin CTA.','Publicar 2 piezas al mes en inglés para agentes y forwarders internacionales (Shenzhen, Miami, Costa Rica).','Mantener las historias de cultura e hitos, que superan con creces al contenido de servicio puro.']};
 $('li-h').innerHTML=find2([`<b>Mejor mes en impresiones:</b> ${mL(bm.m)} (${f0(bm.io)}). Noviembre: ${f0(last.io)}.`,`<b>Tema con más interacción:</b> ${esc(bt.k)} (mediana ${pct(bt.er)}, ${bt.n} posts).`,`<b>CTA más fuerte:</b> "${esc(bc.k)}" con ${pct(bc.er)} de interacción mediana${sc?`, frente a ${pct(sc.er)} sin CTA`:''}.`,`<b>Audiencia:</b> función principal ${esc(f[0])} (${f0(f[1])}); industria ${esc(ind[0])} (${f0(ind[1])}).`],LIS[B]);})();

// ---------------- render: pauta y GA4 (solo FT) ----------------
if(B==='FT'){
(function(){const M=meta.monthly,MM=M.filter(m=>m.m<'2026-12');const nm=s=>s.replace(/\s+/g,' ').trim();
 $('metaK').innerHTML=[kpi('Inversión jun–dic',usd(metaSpend),'nov: '+usd(novM.spend),C.p1),kpi('Clientes potenciales',f0(metaLeads),'oct '+octM.leads+' · nov '+novM.leads,C.ok),kpi('Costo por lead nov',usd(novM.cpl),'oct: '+usd(octM.cpl),C.hi),kpi('Visitas a la landing',f0(sum(M,'lpv')),'clic → visita: '+pct(sum(M,'lpv')/sum(M,'clk')*100),C.p3),kpi('Conversaciones',f0(sum(M,'conv')),'pico en agosto: '+f0((M.find(m=>m.m==='2026-08')||{}).conv),C.p2),kpi('Video al 100%',pct(sum(M,'v5')/sum(M,'v0')*100),f0(sum(M,'v0'))+' reproducciones',C.p4)].join('');
 const labs=M.map(m=>ml(m.m)+(m.m==='2026-12'?' (1–2)':''));
 const Lb={spend:'Inversión $',leads:'Leads',cpl:'Costo por lead $',conv:'Conversaciones',lpv:'Visitas a landing',ctr:'CTR %',cpc:'CPC $',cpm:'CPM $',reach:'Alcance'};const money=k=>['spend','cpl','cpc','cpm'].includes(k);
 const draw=k=>mk('cMeta',{type:'bar',data:{labels:labs,datasets:[{label:Lb[k],data:M.map(m=>m[k]??null),backgroundColor:M.map(m=>m.m>='2026-10'?C.hi:C.p1)},{label:'Leads',type:'line',data:M.map(m=>m.leads),borderColor:C.ok,backgroundColor:C.ok,yAxisID:'y1',tension:.3,hidden:k==='leads'}]},options:{plugins:{tooltip:{callbacks:{label:c=>c.dataset.label+': '+(c.datasetIndex===0?(money(k)?usd(c.raw):k==='ctr'?pct(c.raw):f0(c.raw)):f0(c.raw))}}},scales:{y:{type:['cpl','cpm'].includes(k)?'logarithmic':'linear'}}}});
 bindChips('metaMk',draw);draw('spend');
 const vm=$('vidM');vm.innerHTML=MM.map(m=>`<option value="${m.m}">${mL(m.m)}</option>`).join('');vm.value='2026-11';
 const drawV=k=>{vm.style.display=k==='bar'?'':'none';
  if(k==='line') mk('cVid',{type:'line',data:{labels:labs,datasets:[['Al 25%','hook',C.p1],['Al 50%','p50',C.p3],['Al 75%','p75',C.p4],['Completo','comp',C.hi]].map(([l,kk,c])=>({label:l,data:M.map(m=>m[kk]),borderColor:c,backgroundColor:c,tension:.3,borderWidth:2.5}))},options:{scales:{y:{ticks:{callback:v=>v+'%'}}},plugins:{tooltip:{callbacks:{label:c=>c.dataset.label+': '+pct(c.raw)}}}}});
  else{const m=M.find(x=>x.m===vm.value);mk('cVid',{type:'bar',data:{labels:['Reproducción','25%','50%','75%','95%','100%'],datasets:[{label:'Reproducciones · '+mL(m.m),data:[m.v0,m.v1,m.v2,m.v3,m.v4,m.v5],backgroundColor:[C.p1,C.p2,C.p3,C.p4,C.p5,C.hi]}]},options:{plugins:{tooltip:{callbacks:{label:c=>f0(c.raw)+' ('+pct(c.raw/m.v0*100)+')'}}}}});}};
 let VK='line';bindChips('vidK',k=>{VK=k;drawV(k)});vm.onchange=()=>drawV(VK);drawV('line');
 const F=['spend','impr','clk','lpv','conv','leads','v0','v1','v2','v3','v4','v5'];
 const aggr=rows=>Object.values(rows.reduce((o,a)=>{const k=nm(a.ad);const g=o[k]=o[k]||{ad:k,ms:new Set(),camps:new Set(),...Object.fromEntries(F.map(f=>[f,0]))};g.ms.add(a.m);g.camps.add(a.camp);F.forEach(f=>g[f]+=+a[f]||0);return o;},{})).map(g=>({...g,ctr:g.impr?g.clk/g.impr*100:null,cpl:g.leads?g.spend/g.leads:null,hook:g.v0?g.v1/g.v0*100:null,comp:g.v0?g.v5/g.v0*100:null,vid:g.v0>0,ms:[...g.ms].sort(),camps:[...g.camps]}));
 const ADS=aggr(meta.ads);
 let BK='leads';const drawB=()=>{const pts=ADS.filter(a=>a.spend>5),mxc=Math.max(...pts.map(a=>a.clk));mk('cBub',{type:'bubble',data:{datasets:[{label:'Anuncios',data:pts.map(a=>({x:a.spend,y:a[BK],r:4+Math.sqrt(a.clk/mxc)*18,n:a.ad})),backgroundColor:pts.map(a=>a[BK]>0?C.hi+'cc':C.p1+'88'),borderColor:'#fff'}]},options:{plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>[c.raw.n,'Inversión '+usd(c.raw.x)+' · '+f0(c.raw.y)]}}},scales:{x:{type:'logarithmic',title:{display:true,text:'Inversión acumulada $ (log)'}},y:{title:{display:true,text:{leads:'Leads',conv:'Conversaciones',lpv:'Visitas a landing'}[BK]}}}}});};
 bindChips('bubK',k=>{BK=k;drawB()});drawB();
 const vids=meta.ads.filter(a=>a.v0>=1000).sort((a,b)=>b.v0-a.v0).slice(0,8),pal=[C.p1,C.hi,C.p3,C.p4,C.ok,C.p2,'#9aa8ba','#0b1424'];
 mk('cRet',{type:'line',data:{labels:['Inicio','25%','50%','75%','95%','100%'],datasets:vids.map((a,i)=>({label:ml(a.m)+' · '+nm(a.ad).replace(/^PPV_|^VID_/,''),data:[100,a.v1/a.v0*100,a.v2/a.v0*100,a.v3/a.v0*100,a.v4/a.v0*100,a.v5/a.v0*100],borderColor:pal[i],backgroundColor:pal[i],tension:.25,borderWidth:2}))},options:{scales:{y:{type:'logarithmic',min:.5,max:100,ticks:{callback:v=>[100,50,25,10,5,2,1].includes(v)?v+'%':''}}},plugins:{legend:{position:'bottom',labels:{font:{size:10}}},tooltip:{callbacks:{label:c=>c.dataset.label+': '+pct(c.raw)}}}}});
 const months=[...new Set(meta.ads.map(a=>a.m))].sort().reverse(),sel=$('selMes');sel.innerHTML=months.map(m=>`<option value="${m}">${mL(m)} ${m.slice(0,4)}</option>`).join('');
 const tab=()=>{const m=sel.value,rows=meta.ads.filter(a=>a.m===m).sort((a,b)=>b.spend-a.spend),cSp=sum(meta.camps.filter(c=>c.m===m),'spend'),aSp=sum(rows,'spend'),bl=Math.max(...rows.map(r=>r.leads));
  $('valid').innerHTML=`Gasto por anuncios ${usd(aSp)} vs. por campañas ${usd(cSp)} · ${Math.abs(cSp-aSp)<1?'<b style="color:var(--ok)">cuadra ✓</b>':'<b style="color:#d1121b">'+usd(cSp-aSp)+' sin detalle por anuncio</b>'}`;
  $('tAds').innerHTML='<tr><th>Anuncio</th><th>Campaña</th><th class="n">Gasto</th><th class="n">Impr.</th><th class="n">Clics</th><th class="n">CTR</th><th class="n">CPC</th><th class="n">Landing</th><th class="n">Conv.</th><th class="n">Leads</th><th class="n">CPL</th><th class="n">Video 25%</th><th class="n">Completo</th></tr>'+rows.map(a=>`<tr><td><b>${esc(nm(a.ad))}</b>${a.leads&&a.leads===bl?' <span class="pill r">Top leads</span>':''}</td><td style="font-size:11px">${esc(a.camp)}</td><td class="n">${usd(a.spend)}</td><td class="n">${f0(a.impr)}</td><td class="n">${f0(a.clk)}</td><td class="n">${pct(a.ctr)}</td><td class="n">${usd(a.cpc)}</td><td class="n">${f0(a.lpv)}</td><td class="n">${f0(a.conv)}</td><td class="n">${f0(a.leads)}</td><td class="n">${usd(a.cpl)}</td><td class="n">${pct(a.hook)}</td><td class="n">${pct(a.comp)}</td></tr>`).join('');};
 sel.onchange=tab;tab();
 const gm=$('galM');gm.innerHTML='<option value="">Todo el periodo</option>'+months.map(m=>`<option value="${m}">${mL(m)} ${m.slice(0,4)}</option>`).join('');
 let GF='all';const nImg=Object.keys(IMG).length;
 const drawG=()=>{const m=gm.value,s=$('galS').value;let list=m?aggr(meta.ads.filter(a=>a.m===m)):ADS;list=list.filter(a=>GF==='all'||(GF==='video')===a.vid);
  list.sort((a,c)=>s==='cpl'?((a.cpl??1e9)-(c.cpl??1e9)):((c[s]??-1)-(a[s]??-1)));const bl=Math.max(0,...list.map(a=>a.leads));
  $('galN').textContent=`${list.length} anuncios${m?' activos en '+mL(m):' en el periodo'} · ${nImg?nImg+' con imagen':'cada tarjeta enlaza a la Biblioteca de anuncios de Meta'}.`;
  $('gal').innerHTML=list.map(a=>{const im=IMG[a.ad];const ret=a.vid?`<div class="ret"><i style="width:${a.comp||0}%;background:${C.hi}"></i><i style="width:${Math.max(0,(a.hook||0)-(a.comp||0))}%;background:${C.p3}"></i></div><span class="ms">Retención al 25%: <b>${pct(a.hook)}</b> · completo: <b>${pct(a.comp)}</b></span>`:'';
   return `<article class="ad"><div class="im">${im?`<img src="${R}${esc(im)}" alt="Creativo ${esc(a.ad)}" loading="lazy">`:`<div class="ph"><img src="${LOGO}" alt=""><b>${a.vid?'Video':'Imagen'}</b><span>${esc(a.ad.replace(/_/g,' '))}</span><a class="lnk" href="${esc((window.EXT||{}).metaLib||'#')}" target="_blank" rel="noopener">Ver en Biblioteca de anuncios ↗</a></div>`}<div class="tag"><span class="pill n">${a.vid?'Video':'Imagen'}</span>${a.leads&&a.leads===bl?'<span class="pill r">Top leads</span>':''}</div></div>
   <div class="bd"><div class="nm">${esc(a.ad)}</div><div class="mt"><div><small>Inversión</small><b>${usd(a.spend)}</b></div><div><small>Leads</small><b>${f0(a.leads)}</b></div><div><small>CPL</small><b>${a.cpl?usd(a.cpl):'—'}</b></div><div><small>CTR</small><b>${pct(a.ctr)}</b></div><div><small>Clics</small><b>${f0(a.clk)}</b></div><div><small>Landing</small><b>${f0(a.lpv)}</b></div></div>${ret}<span class="ms">Activo en: ${a.ms.map(mL).join(', ')} 2026 · ${esc(a.camps[0]||'')}</span></div></article>`;}).join('')||'<p class="note">Sin anuncios para este filtro.</p>';};
 bindChips('galF',k=>{GF=k;drawG()});gm.onchange=drawG;$('galS').onchange=drawG;drawG();
 const v=ADS.filter(a=>a.vid&&a.v0>=5000),bh=maxBy(v,a=>a.hook),wl=ADS.filter(a=>a.leads>0).sort((a,c)=>a.cpl-c.cpl)[0];
 $('galH').innerHTML=find2([`<b>Anuncio más eficiente:</b> ${esc(wl.ad)}, con ${f0(wl.leads)} leads a ${usd(wl.cpl)} cada uno.`,`<b>Mejor gancho de video:</b> ${esc(bh.ad)}: ${pct(bh.hook)} de las reproducciones llega al 25%.`,`<b>${ADS.filter(a=>a.leads===0&&a.spend>50).length} anuncios</b> invirtieron más de $50 sin generar leads (muchos eran de alcance o conversación).`],['Priorizar creativos con una persona hablando a cámara y un problema concreto.','Apagar a los 7 días los anuncios con menos de 1% de CTR o 15% de retención al 25%.','Rotar 2 creativos nuevos cada mes para evitar la fatiga del anuncio ganador.']);})();
(function(){const ms=[...new Set(la.map(a=>a.m))].sort();const nm=s=>s.replace(/\s+/g,' ').trim();
 const agg=ms.map(m=>{const r=la.filter(a=>a.m===m);const o={m,spend:sum(r,'spend'),impr:sum(r,'impr'),clk:sum(r,'clk'),eng:sum(r,'eng'),conv:sum(r,'conv')};o.ctr=o.impr?o.clk/o.impr*100:null;o.cpc=o.clk?o.spend/o.clk:null;return o;});
 $('liaK').innerHTML=[kpi('Inversión 2026',usd(liaSpend),ms.length+' meses activos',C.p3),kpi('Impresiones',f0(sum(la,'impr')),'CPM '+usd(liaSpend/sum(la,'impr')*1000),C.p3),kpi('Clics',f0(sum(la,'clk')),'CPC '+usd(liaSpend/sum(la,'clk')),C.p1),kpi('CTR',pct(sum(la,'clk')/sum(la,'impr')*100),'referencia LinkedIn ≈ 0.4–0.6%',C.ok),kpi('Conversiones',f0(sum(la,'conv')),f0(sum(la,'eng'))+' interacciones',C.hi)].join('');
 const Lb={spend:'Inversión $',impr:'Impresiones',clk:'Clics',ctr:'CTR %',cpc:'CPC $',eng:'Interacciones',conv:'Conversiones'};const fmt=(k,v)=>['spend','cpc'].includes(k)?usd(v):k==='ctr'?pct(v):f0(v);
 const draw=k=>{const v=agg.map(a=>a[k]),mx=Math.max(...v);mk('cLIA',{type:'bar',data:{labels:ms.map(ml),datasets:[{label:Lb[k],data:v,backgroundColor:v.map(x=>x===mx?C.hi:C.p3)}]},options:{plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>Lb[k]+': '+fmt(k,c.raw)}}}}});};
 bindChips('liaMk',draw);draw('spend');
 const AG={};la.forEach(a=>{const k=nm(a.ad);const g=AG[k]=AG[k]||{ad:k,ms:[],spend:0,impr:0,clk:0,eng:0,conv:0,intro:a.intro,head:a.head,obj:a.obj};g.ms.push(a.m);['spend','impr','clk','eng','conv'].forEach(f=>g[f]+=+a[f]||0);g.intro=a.intro||g.intro;g.head=a.head||g.head;g.obj=a.obj;});
 const ADS=Object.values(AG).filter(a=>a.impr>0).map(a=>({...a,ctr:a.clk/a.impr*100,cpc:a.clk?a.spend/a.clk:null,ms:[...new Set(a.ms)].sort()}));
 const drawB=k=>{const s=ADS.filter(a=>a.spend>=20).sort((a,c)=>(c[k]??0)-(a[k]??0));mk('cLIAb',{type:'bar',data:{labels:s.map(a=>a.ad.replace(/^PP[LV]_/,'').slice(0,26)),datasets:[{label:Lb[k],data:s.map(a=>a[k]),backgroundColor:s.map((a,i)=>i===0?C.hi:C.p1)}]},options:{indexAxis:'y',plugins:{legend:{display:false},tooltip:{callbacks:{title:c=>s[c[0].dataIndex].ad,label:c=>Lb[k]+': '+fmt(k,c.raw)}}}}});};
 bindChips('liaBk',drawB);drawB('ctr');
 const drawG=()=>{const k=$('liaS').value,s=[...ADS].sort((a,c)=>(c[k]??0)-(a[k]??0));
  $('liaGal').innerHTML=s.map((a,i)=>`<article class="lim"><div class="hd"><img src="${LOGO}" alt=""><div><b>FT Group</b><span>Promocionado · ${a.ms.map(mL).join(', ')}</span></div></div><div class="tx">${esc(a.intro||'(sin texto)')}</div>${(window.LIIMG||{})[String(a.ad).replace(/\s+/g,'')]?`<div class="lvi"><img src="${R}${esc((window.LIIMG||{})[String(a.ad).replace(/\s+/g,'')])}" alt="Creativo ${esc(a.ad)}" loading="lazy"></div>`:''}<div class="vis"><div>${esc(a.head||a.ad)}</div><span>${/visits|conversions/i.test(a.obj)?'Más información':'Seguir'}</span></div><div class="ft"><div><b>${usd(a.spend)}</b>inversión</div><div><b>${f0(a.clk)}</b>clics</div><div><b>${pct(a.ctr)}</b>CTR</div><div><b>${f0(a.conv)}</b>conv.</div></div><div class="ft" style="grid-template-columns:1fr;padding-top:0;border:0"><span>${esc(a.ad)}${i===0?' · <span class="pill r">Top</span>':''}</span>${(((window.EXT||{}).liaAdIds||{})[String(a.ad).replace(/\s+/g,' ').trim()]||[]).length?`<a class="lnk" href="https://www.linkedin.com/ad-library/detail/${((window.EXT||{}).liaAdIds||{})[String(a.ad).replace(/\s+/g,' ').trim()][0]}" target="_blank" rel="noopener">Ver anuncio en LinkedIn ↗</a>`:''}</div></article>`).join('');};
 $('liaS').onchange=drawG;drawG();})();
(function(){const dly=ga.daily,ms=[...new Set(ga.ch.map(x=>x.m))].sort();
 $('gaK').innerHTML=[kpi('Sesiones',f0(gaSes),'nov: '+f0(gs('2026-11'))+' · '+dl(gs('2026-11'),gs('2026-10')),C.p1),kpi('Con interacción',f0(sum(dly,'e')),pct(sum(dly,'e')/gaSes*100)+' del total',C.p3),kpi('Leads (generate_lead)',f0(gaLeads),'nov: '+f0(gl('2026-11'))+' · '+dl(gl('2026-11'),gl('2026-10')),C.ok),kpi('Tasa de lead nov',pct(gl('2026-11')/gs('2026-11')*100),'agosto: '+pct(gl('2026-08')/gs('2026-08')*100),C.hi)].join('');
 const Lb={s:'Sesiones',e:'Sesiones con interacción',l:'Leads'};
 const draw=k=>{const v=dly.map(d=>d[k]);mk('cGA',{type:'bar',data:{labels:dly.map(d=>d.d.slice(8)+'/'+d.d.slice(5,7)),datasets:[{label:Lb[k],data:v,backgroundColor:(k==='l'?C.hi:C.p1)+'99',borderRadius:0},{label:'Promedio 7 días',type:'line',data:ma7(v),borderColor:k==='l'?C.p1:C.hi,pointRadius:0,tension:.3,borderWidth:2.5}]},options:{scales:{x:{ticks:{maxTicksLimit:12}}}}});};
 bindChips('gaDk',draw);draw('s');
 const chs=['Paid Social','Paid Other','Direct','Organic Search','Organic Social','Referral'];
 const drawC=k=>mk('cGAch',{type:'bar',data:{labels:ms.map(ml),datasets:chs.map((c,i)=>({label:c,data:ms.map(m=>(ga.ch.find(x=>x.m===m&&x.c===c)||{})[k]||0),backgroundColor:C.g[i],stack:'s',borderRadius:0}))},options:{scales:{x:{stacked:true},y:{stacked:true}}}});
 bindChips('gaCk',drawC);drawC('s');})();
}

// ---------------- Q&A y plan ----------------
const QA={FT:[['Engagement rate (ER)','Promedio 2026: <b>Facebook 1.9%</b> e <b>Instagram 3.7%</b>. En noviembre, Facebook 1.4% e Instagram 2.3%. En LinkedIn la mediana por publicación es 4.2%. Referencia sana para B2B: 3% a 5%.'],
 ['¿Cuál fue el mejor post?','<b>Reel de Instagram "Crecer como empresa trae nuevas oportunidades" (13 nov)</b>: 4,402 vistas, 2,276 de alcance, 107 interacciones y 19 compartidos. En LinkedIn, "Muchas empresas tienen claro hacia dónde quieren ir…" (16.2% de interacción, 36 clics).'],
 ['¿Qué comenzar a presentar (B2B)?','Los seguidores de LinkedIn son sobre todo de Operaciones y Ventas; los Directores son solo 166. Para llegar al decisor: <b>casos de clientes con resultados, autodiagnósticos EOS, herramientas descargables y la voz de los fundadores</b>.'],
 ['Interacción que valida que funciona','Fuera de la pauta la conversación es baja: 9 contactos por mensaje en noviembre. Las señales de calidad son <b>compartidos y guardados</b>, <b>clics en LinkedIn</b> y <b>leads en GA4</b> (75 en noviembre).'],
 ['Fortaleza de los llamados a la acción','En LinkedIn, <b>"Conversemos / agenda"</b> tiene 5.5% de interacción mediana frente a 3.1% sin CTA. En pauta, <b>"Conocé tu Etapa"</b> superó a "Pasá a la acción" (CTR 2.37% frente a 1.32%).'],
 ['Mejores copys y su interacción','Copys cortos (menos de 400 caracteres): 4.6% frente a 3.9% de los largos. Los mejores enuncian un beneficio concreto para el dueño en una frase.'],
 ['Formatos clave para el servicio','<b>Reels</b> para alcance, <b>carruseles y fotos</b> para interacción y <b>video del líder</b> para convertir en pauta (26 leads en noviembre). Las historias aportan poco.'],
 ['Servicio y complemento por red','<b>Facebook:</b> captación pagada del programa EOS. <b>Instagram:</b> comunidad con Reels de crecimiento y liderazgo. <b>LinkedIn:</b> método EOS, liderazgo y marca empleadora. <b>Complemento:</b> formación con la Universidad Thomas More.']],
MF:[['Engagement rate (ER)','Promedio 2026: <b>Facebook 3.3%</b> e <b>Instagram 11.7%</b>. En noviembre, Facebook 3.4% e Instagram 15.4%. En LinkedIn la mediana por publicación es 6.2%.'],
 ['¿Cuál fue el mejor post?','<b>"Celebramos el Día del Progreso" (28 nov)</b>: 4,171 vistas en Facebook y, en LinkedIn, 1,852 impresiones y 1,344 clics. Del año: el <b>Reel de Instagram del 21 de septiembre</b>, con 35,318 vistas y 172 seguidores nuevos.'],
 ['¿Qué comenzar a presentar (B2B)?','La industria principal de los seguidores de LinkedIn es Transporte y logística y la función, Operaciones. Hay <b>agentes y forwarders</b> en Shenzhen, Miami y Costa Rica: presentar procesos, tiempos de liberación y casos de importación.'],
 ['Interacción que valida que funciona','Los mensajes directos son mínimos (1 contacto en Facebook en noviembre). La interacción valiosa está en <b>clics de LinkedIn</b> y <b>reacciones de Instagram</b>. Medir WhatsApp con enlaces UTM.'],
 ['Fortaleza de los llamados a la acción','<b>"Escríbenos / +505 / contáctanos"</b>: 42.7% de interacción mediana en LinkedIn, frente a 3.6% sin CTA. Las preguntas al lector también funcionan (32.6%).'],
 ['Mejores copys y su interacción','En Mundo Flete funciona la <b>narrativa larga</b>: 7.9% frente a 5.1% de los copys cortos. Los mejores son relatos de personas e hitos: aniversario de 26 años, team building y Expo Construir 2026.'],
 ['Formatos clave para el servicio','<b>Carrusel y foto</b> para interacción en Instagram, <b>multimedia en Facebook</b> para alcance y <b>Reel de proceso</b> para crecer la comunidad.'],
 ['Servicio y complemento por red','<b>Facebook:</b> cultura e institucional. <b>Instagram:</b> importación con utilidad práctica. <b>LinkedIn:</b> servicio logístico y aduanero más eventos como Expo Construir.']]};
$('qaG').innerHTML=QA[B].map(q=>`<div class="q"><div class="t">${q[0]}</div><p>${q[1]}</p></div>`).join('');
const PLAN={FT:['<b>Escalar el formato ganador:</b> video del líder en primera persona con un problema concreto del dueño en los primeros 3 segundos; 3 variantes de gancho con el mismo presupuesto.','<b>Contenido de prueba B2B:</b> casos de clientes con resultados (antes y después de EOS) y testimonios en video.','<b>Autodiagnóstico como CTA principal</b> también en orgánico: carrusel de 5 señales con enlace al diagnóstico.','<b>Reconstruir el orgánico en Facebook:</b> 2 Reels y 1 carrusel por semana; meta de ER orgánico mayor a 3%.','<b>LinkedIn para decisores:</b> mantener "Conversemos" y activar Lead Gen Forms segmentados por cargo.','<b>Cierre de año:</b> campaña "Planificá 2027 con tracción" con una sesión gratuita de Rocas anuales.'],
 MF:['<b>Personas detrás de la carga:</b> una pieza por semana con colaboradores reales.','<b>Servicio con utilidad:</b> serie de checklist de importación en carrusel.','<b>Agentes internacionales en inglés:</b> 2 piezas al mes para forwarders.','<b>CTA directo a WhatsApp</b> en todo post de servicio, con enlace medible.','<b>Reels de proceso:</b> el paso a paso de un despacho aduanero.','<b>Pauta mínima:</b> $150–200 al mes en Meta para captar importadores PYME en Managua y Masaya.']};
$('planL').innerHTML=PLAN[B].map(x=>`<li>${x}</li>`).join('');

// ---------------- índice activo ----------------
const links=[...document.querySelectorAll('.side-a')],mlinks=[...document.querySelectorAll('#mnav a')],fill=$('side-fill');
const ids=links.map(a=>a.dataset.t),secs=ids.map(i=>$(i)).filter(Boolean);
function onScroll(){let cur=ids[0];const y=window.scrollY+window.innerHeight*.3;secs.forEach(s=>{if(s.getBoundingClientRect().top+window.scrollY<=y)cur=s.id;});
 let past=true;links.forEach(a=>{const on=a.dataset.t===cur;a.classList.toggle('on',on);a.classList.toggle('past',past&&!on);if(on)past=false;});
 mlinks.forEach(a=>a.classList.toggle('on',a.dataset.t===cur));const act=links.find(a=>a.dataset.t===cur);if(act&&fill)fill.style.height=(act.offsetTop+act.offsetHeight/2-12)+'px';}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
window.APP={D,B,R,C,NAME,mk,f0,f1,f2,usd,pct,ml,mL,esc,$,sum,chips,bindChips};
})();
