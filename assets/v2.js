// v2 · Tarjetas del mes con comparativo, gráficos por plataforma y aprendizajes.
// Usa las constantes globales de app.js (D, C, B, mk, f0, usd, pct, ml, mL, esc, $...).
(function(){
const {D,B,R,C,NAME,mk,f0,f1,f2,usd,pct,ml,mL,esc,$,sum,chips,bindChips}=window.APP;
const X=window.EXT||{liaLP:[],liaReach:{},liaSeg:{},ga:{}};const XG=X.ga||{};
const LM='2026-11';
const MSET=['2026-06','2026-07','2026-08','2026-09','2026-10','2026-11'];
const prevM=m=>{const i=MSET.indexOf(m);return i>0?MSET[i-1]:null;};
const ACC=B==='FT'?'#5b8fd6':'#e50f19', NAVY=C.p1, SOFT=B==='FT'?'#c9d6ea':'#c7d3e6';
const hasN=v=>v!=null&&!isNaN(v);

// ---------- piezas de UI ----------
const delta=(cur,prev,inv)=>{if(!hasN(cur)||!hasN(prev)||!prev)return `<em class="dz">sin comparativo</em>`;
 const v=(cur-prev)/prev*100,up=v>=0,good=inv?!up:up;return `<em class="${good?'gd':'bd'}">${up?'↑':'↓'} ${f1(Math.abs(v))}%</em><i>vs ${ml(prevM(MS)||'2026-10')}</i>`;};
let MS=LM;
const mcard=(l,v,cur,prev,o={})=>`<div class="mc${o.pend?' pend':''}"><small>${l}</small><b class="num">${o.pend?'—':v}</b><span>${o.pend?`<em class="dz">${o.pend}</em>`:delta(cur,prev,o.inv)}</span></div>`;
const msel=()=>`<label class="msel"><span>Mes</span><select class="mselect" aria-label="Mes del análisis">${MSET.map(m=>`<option value="${m}"${m===MS?' selected':''}>${mL(m)} 2026</option>`).join('')}</select></label>`;
const box=(id,t,s,body,cls)=>`<div class="card v2 ${cls||''}"><div class="v2h"><h4>${t}</h4>${s?`<p class="sub">${s}</p>`:''}</div>${body||`<div class="ch"><canvas id="${id}"></canvas></div>`}</div>`;
const pend=(src,what)=>`<div class="pendbox"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg><b>Pendiente de extraer de ${src}</b><span>${what}</span></div>`;
const ICO={
 trend:'<svg viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8" /><path d="M15 7h6v6"/></svg>',
 funnel:'<svg viewBox="0 0 24 24"><path d="M3 4h18l-7 8v6l-4 2v-8z"/></svg>',
 target:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>',
 people:'<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 14.2c3 .2 5.5 2.6 5.5 5.8"/></svg>',
 image:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 17l-5-5-9 8"/></svg>',
 loop:'<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 14-5.3L20 9"/><path d="M20 4v5h-5"/><path d="M20 12a8 8 0 0 1-14 5.3L4 15"/><path d="M4 20v-5h5"/></svg>',
 web:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/></svg>',
 chat:'<svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg>'};
const lcard=(t,ic,ins,acc,imp,plat)=>`<article class="lc"><header><div><span class="lp">${plat||''}</span><h5>${t}</h5></div><i class="ico">${ICO[ic]||ICO.target}</i></header>
 <div class="lb"><h6>Aprendizaje</h6><p>${ins}</p></div><div class="lb"><h6>Acción</h6><p>${acc}</p></div><div class="lb"><h6>Impacto esperado</h6><p>${imp}</p></div></article>`;
const lgrid=(title,cards)=>`<div class="lgrid-w"><div class="lgrid-t">${title}</div><div class="lgrid">${cards.join('')}</div></div>`;

// ---------- estilo de gráficos ----------
const grad=(ctx,col)=>{const a=ctx.chart.chartArea;if(!a)return col+'33';const g=ctx.chart.ctx.createLinearGradient(0,a.top,0,a.bottom);g.addColorStop(0,col+'55');g.addColorStop(1,col+'05');return g;};
const gx={grid:{display:false},border:{display:false},ticks:{color:'#6b7b92'}};
const gy=(cb)=>({grid:{color:'rgba(16,29,48,.06)'},border:{display:false},ticks:{color:'#6b7b92',callback:cb||(v=>Number(v).toLocaleString('en-US'))},beginAtZero:true});
const hl=(arr,base,hi)=>arr.map(m=>m===MS?hi:base);
const mlab=MSET.map(ml);
const fmtT=s=>{if(!hasN(s))return '—';s=Math.round(s);const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return [h,m,x].map(v=>String(v).padStart(2,'0')).join(':');};

// ---------- datos agregados ----------
const meta=D.meta, la=D.liAds, ga=D.ga, L=D.li[B];
const metaM=m=>{const r=meta.monthly.find(x=>x.m===m);if(!r)return null;return {...r,cpcl:r.clk?r.spend/r.clk:null,cpmc:r.impr?r.spend/r.impr*1000:null,freq:r.reach?r.impr/r.reach:null};};
const nm=s=>String(s||'').replace(/\s+/g,' ').trim();
const liaM=m=>{const r=la.filter(a=>a.m===m);if(!r.length)return null;const o={m,spend:sum(r,'spend'),impr:sum(r,'impr'),clk:sum(r,'clk'),conv:sum(r,'conv')};
 const lp=(X.liaLP||[]).filter(a=>a.m===m);o.lp=lp.length?sum(lp,'lp'):null;o.reach=(X.liaReach||{})[m]??null;o.cpc=o.clk?o.spend/o.clk:null;o.cpm=o.impr?o.spend/o.impr*1000:null;return o;};
const gaM=m=>{const r=ga.daily.filter(d=>d.d.startsWith(m));if(!r.length)return null;const s=sum(r,'s'),e=sum(r,'e');return {s,e,ev:sum(r,'ev'),l:sum(r,'l'),er:s?e/s*100:null,u:(XG.users||{})[m]??null,t:(XG.engTime||{})[m]??null};};
const liM=m=>L.monthly.find(r=>r.m===m)||null;

// ---------- secciones ----------
function blockGA(){const sec=$('ga4');if(!sec)return;sec.querySelector('.sh').insertAdjacentHTML('afterend',`<div class="v2top"><div class="v2bar"><div><b>Website Performance · GA4</b><span>Rendimiento y comportamiento del sitio web</span></div>${msel()}</div><div class="mcs" id="v2gaK"></div>
 <div class="grid g2">${box('v2gaU','Usuarios por día','Usuarios activos de cada día del mes.','<div id="v2gaUw"></div>')}${box('v2gaV','Visitas por día','Sesiones de cada día del mes frente al mes anterior.')}</div>
 <div class="grid g2" style="margin-top:var(--gap)">${box('v2gaLP','Top landing pages','Páginas de entrada con más sesiones en el mes.','<div id="v2gaLPw"></div>')}${box('v2gaEV','Top events','Eventos con más disparos en el mes.','<div id="v2gaEVw"></div>')}</div></div>`);}
function rGA(){const c=gaM(MS),p=gaM(prevM(MS));if(!c)return;
 $('v2gaK').innerHTML=[mcard('Total de usuarios',f0(c.u),c.u,p&&p.u,{pend:hasN(c.u)?null:'pendiente GA4'}),mcard('Sesiones',f0(c.s),c.s,p&&p.s),mcard('Leads',f0(c.l),c.l,p&&p.l),mcard('Engagement rate',pct(c.er),c.er,p&&p.er),mcard('Tiempo de interacción',fmtT(c.t),c.t,p&&p.t,{pend:hasN(c.t)?null:'pendiente GA4'})].join('');
 const ud=(XG.usersDaily||[]).filter(d=>d.d.startsWith(MS));
 if(ud.length){$('v2gaUw').innerHTML='<div class="ch"><canvas id="v2gaU"></canvas></div>';mk('v2gaU',{type:'line',data:{labels:ud.map(d=>d.d.slice(8)),datasets:[{label:'Usuarios',data:ud.map(d=>d.u),borderColor:NAVY,backgroundColor:c=>grad(c,NAVY),fill:true,tension:.35,pointRadius:0,borderWidth:2.4}]},options:{plugins:{legend:{display:false}},scales:{x:gx,y:gy()}}});}
 else $('v2gaUw').innerHTML=pend('Google Analytics','Informe de usuarios activos por día. Se completa al iniciar sesión en GA4.');
 const cd=ga.daily.filter(d=>d.d.startsWith(MS)),pd=ga.daily.filter(d=>d.d.startsWith(prevM(MS)||'x'));
 mk('v2gaV',{type:'line',data:{labels:cd.map(d=>d.d.slice(8)),datasets:[{label:'Sesiones '+mL(MS),data:cd.map(d=>d.s),borderColor:ACC,backgroundColor:c=>grad(c,ACC),fill:true,tension:.35,pointRadius:0,borderWidth:2.6},{label:'Sesiones '+(prevM(MS)?mL(prevM(MS)):''),data:pd.slice(0,cd.length).map(d=>d.s),borderColor:'#9aa8ba',borderDash:[5,5],pointRadius:0,tension:.35,borderWidth:1.6}]},options:{interaction:{mode:'index',intersect:false},scales:{x:gx,y:gy()}}});
 const bars=(wid,cid,list,src,what,lab)=>{if(list&&list.length){$(wid).innerHTML=`<div class="ch"><canvas id="${cid}"></canvas></div>`;const a=list.slice(0,8);mk(cid,{type:'bar',data:{labels:a.map(x=>x[0].length>34?x[0].slice(0,33)+'…':x[0]),datasets:[{label:lab,data:a.map(x=>x[1]),backgroundColor:a.map((x,i)=>i===0?ACC:NAVY),borderRadius:6,barThickness:16}]},options:{indexAxis:'y',plugins:{legend:{display:false},tooltip:{callbacks:{title:t=>a[t[0].dataIndex][0]}}},scales:{x:gy(),y:{grid:{display:false},border:{display:false}}}}});}else $(wid).innerHTML=pend(src,what);};
 bars('v2gaLPw','v2gaLP',(XG.landing||{})[MS],'Google Analytics','Informe de páginas de destino (sesiones por landing page).','Sesiones');
 bars('v2gaEVw','v2gaEV',(XG.events||{})[MS],'Google Analytics','Informe de eventos (recuento por nombre de evento).','Eventos');}

function blockMeta(){const sec=$('meta');if(!sec)return;sec.querySelector('.sh').insertAdjacentHTML('afterend',`<div class="v2top"><div class="v2bar"><div><b>Pauta Meta · FT Group</b><span>Inversión, alcance y resultado del mes</span></div>${msel()}</div><div class="mcs" id="v2mK"></div>
 <div class="grid g3">${box('v2mRI','Reach vs impresiones','Personas alcanzadas frente a veces que se mostró el anuncio. Línea: frecuencia.')}${box('v2mCC','Costo por clic en el enlace vs CPM','Cuánto cuesta cada clic al sitio y cada mil impresiones.')}${box('v2mVC','Visitas vs conversaciones','Visitas a la landing frente a conversaciones y clientes potenciales.')}</div>
 <div class="card v2" style="margin-top:var(--gap)"><div class="v2h"><h4>Top creativos del mes</h4><p class="sub" id="v2mTs"></p></div><div class="tops" id="v2mT"></div></div></div>`);}
function rMeta(){const c=metaM(MS),p=metaM(prevM(MS));if(!c)return;
 $('v2mK').innerHTML=[mcard('Inversión',usd(c.spend),c.spend,p&&p.spend),mcard('Alcance',f0(c.reach),c.reach,p&&p.reach,{pend:hasN(c.reach)?null:'sin dato en la exportación'}),mcard('Impresiones',f0(c.impr),c.impr,p&&p.impr),mcard('Landing visits',f0(c.lpv),c.lpv,p&&p.lpv),mcard('Conversiones (leads)',f0(c.leads),c.leads,p&&p.leads),mcard('CPC enlace',usd(c.cpcl),c.cpcl,p&&p.cpcl,{inv:1})].join('');
 const M=MSET.map(metaM);
 mk('v2mRI',{type:'bar',data:{labels:mlab,datasets:[{label:'Impresiones',data:M.map(r=>r&&r.impr),backgroundColor:hl(MSET,SOFT,NAVY),borderRadius:6},{label:'Alcance',data:M.map(r=>r&&r.reach),backgroundColor:hl(MSET,ACC+'88',ACC),borderRadius:6},{label:'Frecuencia',type:'line',data:M.map(r=>r&&r.freq),borderColor:'#1f8a5b',backgroundColor:'#1f8a5b',yAxisID:'y1',tension:.3,pointRadius:3}]},options:{scales:{x:gx,y:gy(v=>v>=1e6?(v/1e6)+'M':v>=1e3?(v/1e3)+'k':v),y1:{grid:{display:false},border:{display:false},ticks:{callback:v=>v.toFixed(1)+'x'}}},plugins:{tooltip:{callbacks:{label:t=>t.dataset.label+': '+(t.datasetIndex===2?f2(t.raw)+'x':f0(t.raw))}}}}});
 mk('v2mCC',{type:'line',data:{labels:mlab,datasets:[{label:'CPC enlace',data:M.map(r=>r&&r.cpcl),borderColor:ACC,backgroundColor:c=>grad(c,ACC),fill:true,tension:.35,pointRadius:M.map((r,i)=>MSET[i]===MS?6:3),borderWidth:2.6},{label:'CPM',data:M.map(r=>r&&r.cpmc),borderColor:NAVY,backgroundColor:NAVY,yAxisID:'y1',tension:.35,pointRadius:M.map((r,i)=>MSET[i]===MS?6:3),borderWidth:2.2}]},options:{interaction:{mode:'index',intersect:false},scales:{x:gx,y:gy(v=>'$'+f2(v)),y1:{grid:{display:false},border:{display:false},ticks:{callback:v=>'$'+f2(v)}}},plugins:{tooltip:{callbacks:{label:t=>t.dataset.label+': '+usd(t.raw)}}}}});
 mk('v2mVC',{type:'bar',data:{labels:mlab,datasets:[{label:'Landing visits',data:M.map(r=>r&&r.lpv),backgroundColor:hl(MSET,SOFT,NAVY),borderRadius:6},{label:'Conversaciones',type:'line',data:M.map(r=>r&&r.conv),borderColor:ACC,backgroundColor:ACC,yAxisID:'y1',tension:.3,pointRadius:3,borderWidth:2.4},{label:'Clientes potenciales',type:'line',data:M.map(r=>r&&r.leads),borderColor:'#1f8a5b',backgroundColor:'#1f8a5b',yAxisID:'y1',tension:.3,pointRadius:3,borderWidth:2.4}]},options:{interaction:{mode:'index',intersect:false},scales:{x:gx,y:gy(),y1:{grid:{display:false},border:{display:false},beginAtZero:true}}}});
 const F=['spend','impr','clk','lpv','conv','leads'];const g={};meta.ads.filter(a=>a.m===MS).forEach(a=>{const k=nm(a.ad);const o=g[k]=g[k]||{ad:k,camp:a.camp,...Object.fromEntries(F.map(f=>[f,0]))};F.forEach(f=>o[f]+=+a[f]||0);});
 const ads=Object.values(g).sort((a,b)=>(b.leads-a.leads)||(b.lpv-a.lpv)).slice(0,6);const IMGS=window.ADIMG||{};
 $('v2mTs').textContent=`Ordenados por clientes potenciales y visitas a la landing · ${mL(MS)}. ${Object.keys(IMGS).length?'':'Sin acceso a las imágenes de Meta: se muestra el nombre del anuncio.'}`;
 $('v2mT').innerHTML=ads.map((a,i)=>topCard(i,a.ad,a.camp,IMGS[a.ad],[['Inversión',usd(a.spend)],['Leads',f0(a.leads)],['CPL',a.leads?usd(a.spend/a.leads):'—'],['Landing',f0(a.lpv)],['CTR',pct(a.impr?a.clk/a.impr*100:null)],['Conv.',f0(a.conv)]])).join('')||'<p class="note">Sin anuncios activos este mes.</p>';}
const topCard=(i,name,sub,img,mets)=>`<article class="tc"><div class="tci">${img?`<img src="${R}${esc(img)}" alt="Creativo ${esc(name)}" loading="lazy">`:`<div class="tcn"><span>#${i+1}</span><b>${esc(name.replace(/_/g,' '))}</b></div>`}</div><div class="tcb"><div class="tct"><b>${esc(name)}</b>${i===0?'<span class="pill r">Top</span>':''}</div><small>${esc(sub||'')}</small><div class="tcm">${mets.map(([k,v])=>`<div><small>${k}</small><b>${v}</b></div>`).join('')}</div></div></article>`;

function blockLIA(){const sec=$('liads');if(!sec)return;sec.querySelector('.sh').insertAdjacentHTML('afterend',`<div class="v2top"><div class="v2bar"><div><b>LinkedIn Ads · FT Group</b><span>Pauta B2B: inversión, alcance y clics al sitio</span></div>${msel()}</div><div class="mcs" id="v2aK"></div>
 <div class="grid g3">${box('v2aRI','Reach vs impresiones','Impresiones por mes y alcance de miembros únicos.')}${box('v2aLP','Clics a la landing page','Clics totales frente a clics que llegaron al sitio.')}${box('v2aCC','Average CPC vs average CPM','Costo medio por clic y por mil impresiones.')}</div>
 <div class="grid g2" style="margin-top:var(--gap)">${box('v2aSG','Segmentos de la audiencia pagada','Empresa, industria y tamaño de empresa de quienes vieron los anuncios.',chips('v2aSk',[['company','Empresa'],['industry','Industria'],['size','Tamaño']],'company')+'<div id="v2aSw"></div>')}
 <div class="card v2"><div class="v2h"><h4>Top creativos del mes</h4><p class="sub">Ordenados por clics. Sin acceso a las imágenes de Campaign Manager: se muestra el nombre del anuncio.</p></div><div class="tops one" id="v2aT"></div></div></div></div>`);
 bindChips('v2aSk',k=>{SG=k;rSeg();});}
let SG='company';
function rSeg(){const a=((X.liaSeg||{})[SG]||[]).slice(0,10);const lab={company:'Empresa',industry:'Industria',size:'Tamaño de empresa'}[SG];
 if(!a.length){$('v2aSw').innerHTML=pend('LinkedIn Campaign Manager','Informe demográfico de '+lab.toLowerCase()+' (impresiones y clics por segmento).');return;}
 $('v2aSw').innerHTML='<div class="ch l"><canvas id="v2aSG"></canvas></div>';mk('v2aSG',{type:'bar',data:{labels:a.map(x=>x[0].length>30?x[0].slice(0,29)+'…':x[0]),datasets:[{label:'Impresiones',data:a.map(x=>x[1]),backgroundColor:a.map((x,i)=>i===0?ACC:NAVY),borderRadius:6,barThickness:14},...(a[0].length>2?[{label:'Clics',data:a.map(x=>x[2]),backgroundColor:SOFT,borderRadius:6,barThickness:14}]:[])]},options:{indexAxis:'y',scales:{x:gy(),y:{grid:{display:false},border:{display:false}}}}});}
function rLIA(){const LMS=MSET.filter(m=>la.some(a=>a.m===m));const c=liaM(MS),p=liaM(prevM(MS));
 $('v2aK').innerHTML=c?[mcard('Spent',usd(c.spend),c.spend,p&&p.spend),mcard('Reach',f0(c.reach),c.reach,p&&p.reach,{pend:hasN(c.reach)?null:'pendiente Campaign Manager'}),mcard('Impresiones',f0(c.impr),c.impr,p&&p.impr),mcard('Landing visits',f0(c.lp),c.lp,p&&p.lp,{pend:hasN(c.lp)?null:'n/d: exportación desalineada'}),mcard('Average CPC',usd(c.cpc),c.cpc,p&&p.cpc,{inv:1})].join(''):`<p class="note">Sin pauta en LinkedIn en ${mL(MS)}.</p>`;
 const M=LMS.map(liaM),lb=LMS.map(ml);
 mk('v2aRI',{type:'bar',data:{labels:lb,datasets:[{label:'Impresiones',data:M.map(r=>r.impr),backgroundColor:hl(LMS,SOFT,NAVY),borderRadius:6},{label:'Reach',type:'line',data:M.map(r=>r.reach),borderColor:ACC,backgroundColor:ACC,tension:.3,pointRadius:3,spanGaps:true}]},options:{scales:{x:gx,y:gy()}}});
 mk('v2aLP',{type:'bar',data:{labels:lb,datasets:[{label:'Clics',data:M.map(r=>r.clk),backgroundColor:hl(LMS,SOFT,NAVY),borderRadius:6},{label:'Clics a la landing',data:M.map(r=>r.lp),backgroundColor:hl(LMS,ACC+'88',ACC),borderRadius:6}]},options:{scales:{x:gx,y:gy()}}});
 mk('v2aCC',{type:'line',data:{labels:lb,datasets:[{label:'Average CPC',data:M.map(r=>r.cpc),borderColor:ACC,backgroundColor:c=>grad(c,ACC),fill:true,tension:.35,pointRadius:3,borderWidth:2.6},{label:'Average CPM',data:M.map(r=>r.cpm),borderColor:NAVY,backgroundColor:NAVY,yAxisID:'y1',tension:.35,pointRadius:3,borderWidth:2.2}]},options:{interaction:{mode:'index',intersect:false},scales:{x:gx,y:gy(v=>'$'+f2(v)),y1:{grid:{display:false},border:{display:false},ticks:{callback:v=>'$'+f0(v)}}},plugins:{tooltip:{callbacks:{label:t=>t.dataset.label+': '+usd(t.raw)}}}}});
 rSeg();
 const g={};la.filter(a=>a.m===MS).forEach(a=>{const k=nm(a.ad);const o=g[k]=g[k]||{ad:k,head:a.head,camp:a.camp,spend:0,impr:0,clk:0,conv:0};['spend','impr','clk','conv'].forEach(f=>o[f]+=+a[f]||0);});
 const lpBy={};(X.liaLP||[]).filter(a=>a.m===MS).forEach(a=>lpBy[nm(a.ad)]=(lpBy[nm(a.ad)]||0)+a.lp);
 const ads=Object.values(g).filter(a=>a.impr>0).sort((a,b)=>b.clk-a.clk).slice(0,4);
 $('v2aT').innerHTML=ads.map((a,i)=>topCard(i,a.ad,a.head||a.camp,null,[['Spent',usd(a.spend)],['Impr.',f0(a.impr)],['Clics',f0(a.clk)],['CTR',pct(a.clk/a.impr*100)],['CPC',usd(a.clk?a.spend/a.clk:null)],['Landing',hasN(lpBy[a.ad])?f0(lpBy[a.ad]):'—']])).join('')||'<p class="note">Sin anuncios activos este mes.</p>';}

function blockLI(){const sec=$('li');if(!sec)return;sec.querySelector('.sh').insertAdjacentHTML('afterend',`<div class="v2top"><div class="v2bar"><div><b>LinkedIn orgánico · ${NAME}</b><span>Alcance, clics y audiencia de la página</span></div>${msel()}</div><div class="mcs" id="v2lK"></div>
 <div class="grid g3">${box('v2lRI','Reach vs impresiones','Impresiones orgánicas frente a miembros únicos alcanzados.')}${box('v2lCL','Clics orgánicos','Clics en publicaciones y CTR (clics ÷ impresiones).')}${box('v2lER','Interacción vs visitas a la página','En orgánico no hay CPC ni CPM: se compara interacción y tráfico a la página.')}</div>
 <div class="grid g2" style="margin-top:var(--gap)">${box('v2lSG','Segmentos de seguidores','Industria, tamaño de empresa y nivel de cargo de la comunidad.',chips('v2lSk',[['ind','Industria'],['size','Tamaño'],['sen','Seniority'],['func','Función']],'ind')+'<div class="ch l"><canvas id="v2lSG"></canvas></div>')}
 <div class="card v2"><div class="v2h"><h4>Top publicaciones del mes</h4><p class="sub">Ordenadas por clics. Sin imagen de la publicación: se muestra el texto y el enlace.</p></div><div class="tops one" id="v2lT"></div></div></div></div>`);
 bindChips('v2lSk',k=>{LSG=k;rLSeg();});}
let LSG='ind';
function rLSeg(){const a=(L.demo[LSG]||[]).slice(0,8);mk('v2lSG',{type:'bar',data:{labels:a.map(x=>x[0].length>30?x[0].slice(0,29)+'…':x[0]),datasets:[{label:'Seguidores',data:a.map(x=>x[1]),backgroundColor:a.map((x,i)=>i===0?ACC:NAVY),borderRadius:6,barThickness:14}]},options:{indexAxis:'y',plugins:{legend:{display:false}},scales:{x:gy(),y:{grid:{display:false},border:{display:false}}}}});}
function rLI(){const c=liM(MS),p=liM(prevM(MS));
 $('v2lK').innerHTML=[mcard('Impresiones',f0(c.io),c.io,p&&p.io),mcard('Reach',f0(c.uo),c.uo,p&&p.uo),mcard('Clics',f0(c.co),c.co,p&&p.co),mcard('Visitas a la página',f0(c.pv),c.pv,p&&p.pv),mcard('Seguidores nuevos',f0(c.folTot),c.folTot,p&&p.folTot),mcard('Interacción',pct(c.ero),c.ero,p&&p.ero)].join('');
 const M=MSET.map(liM);
 mk('v2lRI',{type:'bar',data:{labels:mlab,datasets:[{label:'Impresiones',data:M.map(r=>r&&r.io),backgroundColor:hl(MSET,SOFT,NAVY),borderRadius:6},{label:'Reach',data:M.map(r=>r&&r.uo),backgroundColor:hl(MSET,ACC+'88',ACC),borderRadius:6}]},options:{scales:{x:gx,y:gy()}}});
 mk('v2lCL',{type:'bar',data:{labels:mlab,datasets:[{label:'Clics',data:M.map(r=>r&&r.co),backgroundColor:hl(MSET,SOFT,NAVY),borderRadius:6},{label:'CTR %',type:'line',data:M.map(r=>r&&r.io?r.co/r.io*100:null),borderColor:ACC,backgroundColor:ACC,yAxisID:'y1',tension:.3,pointRadius:3}]},options:{scales:{x:gx,y:gy(),y1:{grid:{display:false},border:{display:false},ticks:{callback:v=>v+'%'}}}}});
 mk('v2lER',{type:'line',data:{labels:mlab,datasets:[{label:'Interacción %',data:M.map(r=>r&&r.ero),borderColor:ACC,backgroundColor:c=>grad(c,ACC),fill:true,tension:.35,pointRadius:3,borderWidth:2.6},{label:'Visitas a la página',data:M.map(r=>r&&r.pv),borderColor:NAVY,backgroundColor:NAVY,yAxisID:'y1',tension:.35,pointRadius:3,borderWidth:2.2}]},options:{interaction:{mode:'index',intersect:false},scales:{x:gx,y:gy(v=>v+'%'),y1:{grid:{display:false},border:{display:false},beginAtZero:true}}}});
 rLSeg();
 const ps=L.posts.filter(x=>String(x.d).startsWith(MS)&&x.impr>0).sort((a,b)=>(b.clk||0)-(a.clk||0)).slice(0,4);
 $('v2lT').innerHTML=ps.map((x,i)=>`<article class="tc"><div class="tcb"><div class="tct"><b>${String(x.d).slice(8,10)}/${String(x.d).slice(5,7)} · ${esc(x.type==='Organic'?'Orgánico':x.type||'')}</b>${i===0?'<span class="pill r">Top</span>':''}</div><small><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.copy.slice(0,150))}${x.copy.length>150?'…':''}</a></small><div class="tcm">${[['Impr.',f0(x.impr)],['Clics',f0(x.clk)],['CTR',pct((x.ctr||0)*100)],['Interac.',pct((x.er||0)*100)]].map(([k,v])=>`<div><small>${k}</small><b>${v}</b></div>`).join('')}</div></div></article>`).join('')||'<p class="note">Sin publicaciones registradas este mes.</p>';}

// ---------- aprendizajes por plataforma y globales (siempre sobre el último mes cerrado) ----------
function learnings(){
 const pc=(a,b)=>b?((a-b)/b*100):null, sg=v=>(v>=0?'+':'−')+f1(Math.abs(v))+'%';
 const L1=liM(LM),L0=liM('2026-10'),o=D.org[B],fb1=o.fb.find(r=>r.m===LM),fb0=o.fb.find(r=>r.m==='2026-10'),ig1=o.ig.find(r=>r.m===LM),ig0=o.ig.find(r=>r.m==='2026-10');
 const topInd=L.demo.ind[0],topSize=L.demo.size[0];
 const out={};
 out.li=[lcard('Alcance vs. conversación','people',`Noviembre cerró con ${f0(L1.io)} impresiones orgánicas (${sg(pc(L1.io,L0.io))} vs octubre) y ${f0(L1.uo)} miembros alcanzados; la interacción pasó de ${pct(L0.ero)} a ${pct(L1.ero)}.`,
   B==='FT'?'Publicar contenido de método con una pregunta al lector y cerrar con "Conversemos / agenda".':'Cerrar cada post de servicio con "Escríbenos / +505" y alternar con historias de equipo.',
   'Sostener la interacción por encima de 5% y convertir alcance en visitas a la página.','LinkedIn orgánico'),
  lcard('La audiencia ya es B2B','target',`La industria con más seguidores es ${esc(topInd[0])} (${f0(topInd[1])}) y el tamaño más frecuente, ${esc(topSize[0])} empleados (${f0(topSize[1])}).`,
   B==='FT'?'Usar esos segmentos como guía de temas: casos de empresas medianas y grandes con problemas de ejecución.':'Hablar a operaciones y compras de empresas grandes: tiempos, aduana y costos de importación.',
   'Más publicaciones relevantes para el decisor y más seguidores calificados.','LinkedIn orgánico')];
 out.fb=[lcard('Facebook orgánico','chat',`${f0(fb1.vo)} visualizaciones orgánicas en noviembre (${sg(pc(fb1.vo,fb0.vo))}) con ER de ${pct(fb1.er)}.`,B==='FT'?'Usar Facebook como prueba social: casos y testimonios en video.':'Publicar Reels cortos de operación real (carga, aduana, entrega).','Recuperar volumen orgánico sin depender de la pauta.','Facebook'),
  lcard('Instagram orgánico','image',`${f0(ig1.vo)} visualizaciones orgánicas (${sg(pc(ig1.vo,ig0.vo))}) y ER de ${pct(ig1.er)}; ${f0(ig1.fol)} seguidores nuevos.`,'Mantener el formato que más interacción logra y publicar con frecuencia fija.','Crecer comunidad con un ER sostenido por encima de 3%.','Instagram')];
 if(B==='FT'){const m1=metaM(LM),m0=metaM('2026-10'),g1=gaM(LM),g0=gaM('2026-10'),a1=liaM(LM),a0=liaM('2026-10');
  out.meta=[lcard('Optimizar a conversión cuesta más, pero filtra','funnel',`La inversión subió ${sg(pc(m1.spend,m0.spend))} y el alcance cayó ${sg(pc(m1.reach,m0.reach))}: el CPM pasó de ${usd(m0.cpmc)} a ${usd(m1.cpmc)}. Aun así, los clientes potenciales subieron de ${f0(m0.leads)} a ${f0(m1.leads)}.`,'Mantener la optimización al evento Lead FT Group y medir por costo por lead, no por CPM.','Aprendizaje del algoritmo con usuarios que convierten, no solo con clics.','Meta Ads'),
   lcard('Visitas con más intención','trend',`Las visitas a la landing bajaron de ${f0(m0.lpv)} a ${f0(m1.lpv)}, pero la tasa visita → lead subió de ${pct(m0.leads/m0.lpv*100)} a ${pct(m1.leads/m1.lpv*100)}.`,'Separar campañas por servicio y comparar CVR y CPL de cada landing.','Saber qué servicio y qué landing generan leads con más eficiencia.','Meta Ads'),
   lcard('Creativos orientados a conversión','image','Los creativos con una persona hablando a cámara y un problema concreto concentran los leads del periodo.','Producir variantes del creativo ganador: propuesta de valor + problema empresarial + CTA a la primera sesión.','Pasar de optimizar por CTR a identificar qué creativo genera intención.','Meta Ads')];
  out.lia=[lcard('Precisión B2B a mayor costo','people',`Noviembre: ${usd(a1.spend)} en LinkedIn, ${f0(a1.impr)} impresiones y CPC promedio de ${usd(a1.cpc)} (octubre ${usd(a0.cpc)}). CPM de ${usd(a1.cpm)} frente a ${usd(m1.cpmc)} en Meta.`,'Priorizar cargos, seniority, funciones, industrias y tamaños vinculados al decisor.','Más tráfico de decisores y mayor probabilidad de reunión.','LinkedIn Ads'),
   lcard('Clics que sí llegan al sitio','web',`De ${f0(a1.clk)} clics en noviembre, ${f0(a1.lp)} fueron clics a la landing (validado con el reporte por conjunto de anuncios): en las campañas de visitas al sitio, cada clic pagado lleva a la landing.`,'Corregir la importación del reporte por anuncio y medir la pauta por clics a la landing y conversiones.','Un costo real por visita al sitio para comparar con Meta.','LinkedIn Ads')];
  out.ga=[lcard('Menos tráfico, más leads','web',`Las sesiones bajaron ${sg(pc(g1.s,g0.s))} (${f0(g1.s)}), pero los leads subieron de ${f0(g0.l)} a ${f0(g1.l)}: la tasa de lead pasó de ${pct(g0.l/g0.s*100)} a ${pct(g1.l/g1.s*100)}.`,'Seguir midiendo el sitio por leads y tasa de lead, no por volumen de sesiones.','Una base de medición confiable para decidir inversión por CPL.','GA4'),
   lcard('Engagement por debajo del objetivo','loop',`El engagement rate fue ${pct(g1.er)} (octubre ${pct(g0.er)}). Paid Social trae la mayoría de las sesiones y de los leads.`,'Activar remarketing a visitantes de landings de servicios, excluyendo a quienes ya completaron Lead FT Group.','Recuperar usuarios con intención previa y mejorar la eficiencia del funnel.','GA4')];}
 return out;}
function placeLearn(){const Lr=learnings();const put=(id,arr,t)=>{const s=$(id);if(s&&arr)s.insertAdjacentHTML('beforeend',lgrid(t,arr));};
 put('li',Lr.li,'Aprendizajes · LinkedIn orgánico');put('fb',[Lr.fb[0]],'Aprendizajes · Facebook');put('ig',[Lr.fb[1]],'Aprendizajes · Instagram');
 if(B==='FT'){put('meta',Lr.meta,'Aprendizajes · Meta Ads');put('liads',Lr.lia,'Aprendizajes · LinkedIn Ads');put('ga4',Lr.ga,'Aprendizajes · GA4');}
 const s=$('aprendizajes');if(!s)return;
 const focus=B==='FT'?'Consolidar la transición de la pauta hacia generación de leads: optimizar audiencias, inversión y creativos hacia usuarios con mayor intención, y medir cada plataforma por clics a la landing, leads y CPL.':'Convertir la comunidad orgánica en conversaciones comerciales: más contenido de servicio con CTA directo, LinkedIn para empresas importadoras y una base para iniciar pauta.';
 const all=B==='FT'?[Lr.meta[0],Lr.meta[1],Lr.lia[0],Lr.lia[1],Lr.ga[0],Lr.ga[1],Lr.li[0],Lr.fb[0],Lr.fb[1]]:[Lr.li[0],Lr.li[1],Lr.fb[0],Lr.fb[1]];
 s.insertAdjacentHTML('beforeend',`<div class="focus"><div><small>Foco de diciembre</small><p>${focus}</p></div><i class="ico">${ICO.target}</i></div><p class="lintro">Estos aprendizajes salen del análisis de noviembre frente a octubre y marcan las principales oportunidades para generar más leads calificados y mejorar la eficiencia de la inversión el próximo mes.</p>${lgrid('Hallazgos globales · '+NAME+' por plataforma',all)}`);}

// ---------- montaje ----------
function renderAll(){if(B==='FT'){rGA();rMeta();rLIA();}rLI();}
if(B==='FT'){blockGA();blockMeta();blockLIA();}blockLI();
document.querySelectorAll('.mselect').forEach(s=>s.addEventListener('change',e=>{MS=e.target.value;document.querySelectorAll('.mselect').forEach(x=>x.value=MS);renderAll();}));
renderAll();placeLearn();
const nu=document.querySelector('#notas ul');if(nu)nu.insertAdjacentHTML('beforeend',`<li><b>Tarjetas del mes:</b> el porcentaje compara el mes elegido con el mes anterior. En costos (CPC), una flecha hacia abajo es buena noticia.</li>${B==='FT'?`<li><b>GA4:</b> engagement rate = sesiones con interacción ÷ sesiones. Usuarios, tiempo de interacción, landing pages y eventos quedan pendientes hasta extraerlos de GA4.</li><li><b>Meta Ads:</b> CPC = costo por clic en el enlace; conversiones = clientes potenciales (evento Lead FT Group). Septiembre no trae alcance en la exportación.</li><li><b>LinkedIn Ads:</b> landing visits = "Clicks to Landing Page". La exportación por anuncio de la hoja trae desalineadas las columnas a partir de Conversions (cada fila muestra el bloque de otro anuncio). Se reasignó cada bloque a su anuncio con el costo por vista, la tasa y el costo por conversión: octubre suma 750 y noviembre 535, igual que el reporte por conjunto de anuncios. De junio a septiembre los bloques no se pueden atribuir con certeza y se muestran como n/d; hay que corregir la importación de esa hoja. Reach y segmentos por empresa, industria y tamaño están pendientes</li>`:''}<li><b>LinkedIn orgánico:</b> no tiene inversión, CPC ni CPM; en su lugar se muestran alcance (impresiones únicas), clics, interacción y visitas a la página. Los segmentos son de seguidores.</li>`);
})();
