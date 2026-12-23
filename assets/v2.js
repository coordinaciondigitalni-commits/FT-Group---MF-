// v2 · Tarjetas del mes con comparativo, gráficos por plataforma y aprendizajes.
// Usa las constantes globales de app.js (D, C, B, mk, f0, usd, pct, ml, mL, esc, $...).
(function(){
const {D,B,R,C,NAME,mk,f0,f1,f2,usd,pct,ml,mL,esc,$,sum,chips,bindChips}=window.APP;
const X=window.EXT||{liaLP:[],liaReach:{},liaSeg:{},ga:{}};const XG=X.ga||{};
const LM='2026-11';
const MSET=['2026-06','2026-07','2026-08','2026-09','2026-10','2026-11','2026-12'];
const DEC=X.dec||{};const isPart=m=>m==='2026-12';
const prevM=m=>{const i=MSET.indexOf(m);return i>0?MSET[i-1]:null;};
const ACC=B==='FT'?'#5b8fd6':'#e50f19', NAVY=C.p1, SOFT=B==='FT'?'#c9d6ea':'#c7d3e6';
const hasN=v=>v!=null&&!isNaN(v);

// ---------- piezas de UI ----------
const delta=(cur,prev,inv)=>{if(MS==='2026-12')return `<em class="dz">mes en curso · sin comparar</em>`;if(!hasN(cur)||!hasN(prev)||!prev)return `<em class="dz">sin comparativo</em>`;
 const v=(cur-prev)/prev*100,up=v>=0,good=inv?!up:up;return `<em class="${good?'gd':'bd'}">${up?'↑':'↓'} ${f1(Math.abs(v))}%</em><i>vs ${ml(prevM(MS)||'2026-10')}</i>`;};
let MS=LM;
const mcard=(l,v,cur,prev,o={})=>`<div class="mc${o.pend?' pend':''}"><small>${l}</small><b class="num">${o.pend?'—':v}</b><span>${o.pend?`<em class="dz">${o.pend}</em>`:delta(cur,prev,o.inv)}</span></div>`;
const msel=()=>`<label class="msel"><span>Mes</span><select class="mselect" aria-label="Mes del análisis">${MSET.map(m=>`<option value="${m}"${m===MS?' selected':''}>${mL(m)} 2026${isPart(m)?' (parcial)':''}</option>`).join('')}</select></label>`;
const box=(id,t,s,body,cls)=>`<div class="card v2 ${cls||''}"><div class="v2h"><h4>${t}</h4>${s?`<p class="sub">${s}</p>`:''}</div>${body||`<div class="ch"><canvas id="${id}"></canvas></div>`}</div>`;
const pend=(src,what)=>isPart(MS)?`<div class="pendbox"><b>Diciembre está en curso</b><span>Este detalle se agrega al cierre del mes. Elige noviembre u otro mes cerrado para verlo.</span></div>`:`<div class="pendbox"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg><b>Pendiente de extraer de ${src}</b><span>${what}</span></div>`;
const ICO={
 trend:'<svg viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8" /><path d="M15 7h6v6"/></svg>',
 funnel:'<svg viewBox="0 0 24 24"><path d="M3 4h18l-7 8v6l-4 2v-8z"/></svg>',
 target:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>',
 people:'<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 14.2c3 .2 5.5 2.6 5.5 5.8"/></svg>',
 image:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 17l-5-5-9 8"/></svg>',
 loop:'<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 14-5.3L20 9"/><path d="M20 4v5h-5"/><path d="M20 12a8 8 0 0 1-14 5.3L4 15"/><path d="M4 20v-5h5"/></svg>',
 web:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/></svg>',
 chat:'<svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg>'};
let SPK=[];
const lcard=(t,ic,ins,acc,imp,plat,mt)=>{let top='';if(mt){const id='spk'+SPK.length;SPK.push({id,...mt});
 top=`<div class="lm${mt.type==='bar'?' bar':''}"><div class="lmv"><small>${mt.label}</small><b class="num">${mt.val}</b>${hasN(mt.cur)&&hasN(mt.prev)?`<span>${delta(mt.cur,mt.prev,mt.inv).replace(/<i>.*<\/i>/,'')}<i> vs ${mt.vs||'oct'}</i></span>`:`<span><i>${mt.note||''}</i></span>`}</div><div class="lms"><canvas id="${id}"></canvas></div></div>`;}
 return `<article class="lc"><header><div><span class="lp">${plat||''}</span><h5>${t}</h5></div><i class="ico">${ICO[ic]||ICO.target}</i></header>${top}
 <div class="lbs"><div class="lb"><h6>Aprendizaje</h6><p>${ins}</p></div><div class="lb"><h6>Acción</h6><p>${acc}</p></div><div class="lb"><h6>Impacto esperado</h6><p>${imp}</p></div></div></article>`;};
function drawSpk(){SPK.forEach(s=>{const el=$(s.id);if(!el)return;const bar=s.type==='bar';const n=s.series.length;
 mk(s.id,{type:bar?'bar':'line',data:{labels:s.labels,datasets:[{data:s.series,borderColor:ACC,borderWidth:2,tension:.35,fill:!bar,pointRadius:s.series.map((x,i)=>!bar&&i===n-1?3.5:0),pointBackgroundColor:ACC,
  backgroundColor:bar?s.series.map((x,i)=>i===0?ACC:SOFT):(c=>grad(c,ACC)),borderRadius:bar?4:0,barThickness:bar?10:undefined}]},
  options:{indexAxis:bar?'y':'x',animation:{duration:600},plugins:{legend:{display:false},tooltip:{displayColors:false,callbacks:{label:c=>(s.fmt||f0)(c.raw)}}},scales:{x:{display:!!bar&&false,grid:{display:false}},y:{display:!!bar,grid:{display:false},border:{display:false},ticks:{font:{size:9.5},color:'#6b7b92'},beginAtZero:true}},layout:{padding:{top:4,right:4}}}});});SPK=[];}
const lgrid=(title,cards)=>`<div class="lgrid-w"><div class="lgrid-t">${title}</div><div class="lgrid n${cards.length}">${cards.join('')}</div></div>`;

// ---------- estilo de gráficos ----------
const grad=(ctx,col)=>{const a=ctx.chart.chartArea;if(!a)return col+'33';const g=ctx.chart.ctx.createLinearGradient(0,a.top,0,a.bottom);g.addColorStop(0,col+'55');g.addColorStop(1,col+'05');return g;};
const gx={grid:{display:false},border:{display:false},ticks:{color:'#6b7b92'}};
const gy=(cb)=>({grid:{color:'rgba(16,29,48,.06)'},border:{display:false},ticks:{color:'#6b7b92',callback:cb||(v=>Number(v).toLocaleString('en-US'))},beginAtZero:true});
const hl=(arr,base,hi)=>arr.map(m=>m===MS?hi:base);
const mlab=MSET.map(ml);
const fmtT=s=>{if(!hasN(s))return '—';s=Math.round(s);const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return [h,m,x].map(v=>String(v).padStart(2,'0')).join(':');};

// ---------- datos agregados ----------
const meta=D.meta, la=[...D.liAds,...(DEC.liAds||[])], ga={...D.ga,daily:[...D.ga.daily,...(DEC.ga||[])]}, L={...D.li[B],monthly:[...D.li[B].monthly,...((DEC.li&&DEC.li[B])?[DEC.li[B]]:[])]};
const metaM=m=>{const r=meta.monthly.find(x=>x.m===m);if(!r)return null;return {...r,cpcl:r.clk?r.spend/r.clk:null,cpmc:r.impr?r.spend/r.impr*1000:null,freq:r.reach?r.impr/r.reach:null};};
const nm=s=>String(s||'').replace(/\s+/g,' ').trim();
const liaM=m=>{const r=la.filter(a=>a.m===m);if(!r.length)return null;const o={m,spend:sum(r,'spend'),impr:sum(r,'impr'),clk:sum(r,'clk'),conv:sum(r,'conv')};
 const cm=(X.liaMonth||{})[m];if(cm){o.spend=cm.spend;o.impr=cm.impr;o.clk=cm.clk;}o.lp=cm?cm.lp:null;o.reach=(X.liaReach||{})[m]??null;o.cpc=o.clk?o.spend/o.clk:null;o.cpm=o.impr?o.spend/o.impr*1000:null;return o;};
const gaM=m=>{const r=ga.daily.filter(d=>d.d.startsWith(m));if(!r.length)return null;const s=sum(r,'s'),e=sum(r,'e');return {s,e,ev:sum(r,'ev'),l:sum(r,'l'),er:s?e/s*100:null,u:(XG.users||{})[m]??null,t:(XG.engTime||{})[m]??null};};
const liM=m=>L.monthly.find(r=>r.m===m)||null;

// ---------- secciones ----------
function blockGA(){const sec=$('ga4');if(!sec)return;sec.querySelector('.sh').insertAdjacentHTML('afterend',`<div class="v2top"><div class="v2bar"><div><b>Sitio web · GA4</b><span>Rendimiento y comportamiento del sitio web</span></div>${msel()}</div><div class="mcs" id="v2gaK"></div>
 <div class="grid g2">${box('v2gaU','Usuarios por día','Usuarios activos de cada día del mes.','<div id="v2gaUw"></div>')}${box('v2gaV','Visitas por día','Sesiones de cada día del mes frente al mes anterior.')}</div>
 <div class="grid g2" style="margin-top:var(--gap)">${box('v2gaLP','Top landing pages','Páginas de entrada con más sesiones en el mes.','<div id="v2gaLPw"></div>')}${box('v2gaEV','Top events','Eventos con más disparos en el mes.','<div id="v2gaEVw"></div>')}</div></div>`);}
function rGA(){const c=gaM(MS),p=gaM(prevM(MS));if(!c)return;
 $('v2gaK').innerHTML=[mcard('Total de usuarios',f0(c.u),c.u,p&&p.u,{pend:hasN(c.u)?null:(isPart(MS)?'al cierre del mes':'sin dato')}),mcard('Sesiones',f0(c.s),c.s,p&&p.s),mcard('Leads',f0(c.l),c.l,p&&p.l),mcard('Engagement rate',pct(c.er),c.er,p&&p.er),mcard('Tiempo de interacción',fmtT(c.t),c.t,p&&p.t,{pend:hasN(c.t)?null:(isPart(MS)?'al cierre del mes':'sin dato')})].join('');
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
 $('v2mTs').textContent=`Ordenados por clientes potenciales y visitas a la landing · ${mL(MS)}. ${Object.keys(IMGS).length?'':'Meta no permite descargar las imágenes de los anuncios: cada tarjeta trae su nombre, los meses en que estuvo activo y el enlace a la Biblioteca de anuncios.'}`;
 $('v2mT').innerHTML=ads.map((a,i)=>topCard(i,a.ad,a.camp,IMGS[a.ad],[['Inversión',usd(a.spend)],['Leads',f0(a.leads)],['CPL',a.leads?usd(a.spend/a.leads):'—'],['Landing',f0(a.lpv)],['CTR',pct(a.impr?a.clk/a.impr*100:null)],['Conv.',f0(a.conv)]],IMGS[a.ad]?null:[X.metaLib,'Buscar en la Biblioteca de anuncios de Meta'])).join('')||'<p class="note">Sin anuncios activos este mes.</p>';}
const topCard=(i,name,sub,img,mets,lk)=>`<article class="tc"><div class="tci">${img?`<img src="${R}${esc(img)}" alt="Creativo ${esc(name)}" loading="lazy">`:`<div class="tcn"><span>#${i+1}</span><b>${esc(name.replace(/_/g,' '))}</b></div>`}</div><div class="tcb"><div class="tct"><b>${esc(name)}</b>${i===0?'<span class="pill r">Top</span>':''}</div><small>${esc(sub||'')}</small><div class="tcm">${mets.map(([k,v])=>`<div><small>${k}</small><b>${v}</b></div>`).join('')}</div>${lk?`<a class="tcl" href="${esc(lk[0])}" target="_blank" rel="noopener">${lk[1]} ↗</a>`:''}</div></article>`;

function blockLIA(){const sec=$('liads');if(!sec)return;sec.querySelector('.sh').insertAdjacentHTML('afterend',`<div class="v2top"><div class="v2bar"><div><b>LinkedIn Ads · FT Group</b><span>Pauta B2B: inversión, alcance y clics al sitio</span></div>${msel()}</div><div class="mcs" id="v2aK"></div>
 <div class="grid g3">${box('v2aRI','Reach vs impresiones','Impresiones por mes y alcance de miembros únicos.')}${box('v2aLP','Clics a la landing page','Clics totales frente a clics que llegaron al sitio.')}${box('v2aCC','Average CPC vs average CPM','Costo medio por clic y por mil impresiones.')}</div>
 <div class="grid g2" style="margin-top:var(--gap)">${box('v2aSG','Segmentos de la audiencia pagada','Empresa, industria y tamaño de empresa de quienes vieron los anuncios en el mes elegido.',chips('v2aSk',[['company','Empresa'],['industry','Industria'],['size','Tamaño']],'company')+'<div id="v2aSw"></div>')}
 <div class="card v2"><div class="v2h"><h4>Top creativos del mes</h4><p class="sub">Ordenados por clics. Cada tarjeta abre el anuncio en la Biblioteca de anuncios de LinkedIn.</p></div><div class="tops one" id="v2aT"></div></div></div></div>`);
 bindChips('v2aSk',k=>{SG=k;rSeg();});}
let SG='company';
function rSeg(){const a=(((X.liaSeg||{})[MS]||{})[SG]||[]).slice(0,10);const lab={company:'Empresa',industry:'Industria',size:'Tamaño de empresa'}[SG];
 if(!a.length){$('v2aSw').innerHTML=pend('LinkedIn Campaign Manager','Informe demográfico de '+lab.toLowerCase()+' (impresiones y clics por segmento).');return;}
 $('v2aSw').innerHTML='<div class="ch l"><canvas id="v2aSG"></canvas></div>';mk('v2aSG',{type:'bar',data:{labels:a.map(x=>x[0].length>30?x[0].slice(0,29)+'…':x[0]),datasets:[{label:'Impresiones',data:a.map(x=>x[1]),backgroundColor:a.map((x,i)=>i===0?ACC:NAVY),borderRadius:6,barThickness:14},...(a[0].length>2?[{label:'Clics',data:a.map(x=>x[2]||0),backgroundColor:SOFT,borderRadius:6,barThickness:14}]:[])]},options:{indexAxis:'y',scales:{x:gy(),y:{grid:{display:false},border:{display:false}}}}});}
function rLIA(){const LMS=MSET.filter(m=>la.some(a=>a.m===m));const c=liaM(MS),p=liaM(prevM(MS));
 $('v2aK').innerHTML=c?[mcard('Spent',usd(c.spend),c.spend,p&&p.spend),mcard('Reach',f0(c.reach),c.reach,p&&p.reach,{pend:hasN(c.reach)?null:(isPart(MS)?'al cierre del mes':'sin dato')}),mcard('Impresiones',f0(c.impr),c.impr,p&&p.impr),mcard('Landing visits',f0(c.lp),c.lp,p&&p.lp,{pend:hasN(c.lp)?null:'sin dato del mes'}),mcard('Average CPC',usd(c.cpc),c.cpc,p&&p.cpc,{inv:1})].join(''):`<p class="note">Sin pauta en LinkedIn en ${mL(MS)}.</p>`;
 const M=LMS.map(liaM),lb=LMS.map(ml);
 mk('v2aRI',{type:'bar',data:{labels:lb,datasets:[{label:'Impresiones',data:M.map(r=>r.impr),backgroundColor:hl(LMS,SOFT,NAVY),borderRadius:6},{label:'Reach',type:'line',data:M.map(r=>r.reach),borderColor:ACC,backgroundColor:ACC,tension:.3,pointRadius:3,spanGaps:true}]},options:{scales:{x:gx,y:gy()}}});
 mk('v2aLP',{type:'bar',data:{labels:lb,datasets:[{label:'Clics',data:M.map(r=>r.clk),backgroundColor:hl(LMS,SOFT,NAVY),borderRadius:6},{label:'Clics a la landing',data:M.map(r=>r.lp),backgroundColor:hl(LMS,ACC+'88',ACC),borderRadius:6}]},options:{scales:{x:gx,y:gy()}}});
 mk('v2aCC',{type:'line',data:{labels:lb,datasets:[{label:'Average CPC',data:M.map(r=>r.cpc),borderColor:ACC,backgroundColor:c=>grad(c,ACC),fill:true,tension:.35,pointRadius:3,borderWidth:2.6},{label:'Average CPM',data:M.map(r=>r.cpm),borderColor:NAVY,backgroundColor:NAVY,yAxisID:'y1',tension:.35,pointRadius:3,borderWidth:2.2}]},options:{interaction:{mode:'index',intersect:false},scales:{x:gx,y:gy(v=>'$'+f2(v)),y1:{grid:{display:false},border:{display:false},ticks:{callback:v=>'$'+f0(v)}}},plugins:{tooltip:{callbacks:{label:t=>t.dataset.label+': '+usd(t.raw)}}}}});
 rSeg();
 const g={};la.filter(a=>a.m===MS).forEach(a=>{const k=nm(a.ad);const o=g[k]=g[k]||{ad:k,head:a.head,camp:a.camp,spend:0,impr:0,clk:0,conv:0};['spend','impr','clk','conv'].forEach(f=>o[f]+=+a[f]||0);});
 const lpBy={};(X.liaLP||[]).filter(a=>a.m===MS).forEach(a=>lpBy[nm(a.ad)]=(lpBy[nm(a.ad)]||0)+a.lp);
 const ads=Object.values(g).filter(a=>a.impr>0).sort((a,b)=>b.clk-a.clk).slice(0,4);const IDS=X.liaAdIds||{};
 $('v2aT').innerHTML=ads.map((a,i)=>topCard(i,a.ad,a.head||a.camp,(window.LIIMG||{})[String(a.ad).replace(/\s+/g,'')],[['Spent',usd(a.spend)],['Impr.',f0(a.impr)],['Clics',f0(a.clk)],['CTR',pct(a.clk/a.impr*100)],['CPC',usd(a.clk?a.spend/a.clk:null)],['Landing',hasN(lpBy[a.ad])?f0(lpBy[a.ad]):'—']],(IDS[a.ad]||[]).length?['https://www.linkedin.com/ad-library/detail/'+IDS[a.ad][0],'Ver anuncio en LinkedIn']:null)).join('')||'<p class="note">Sin anuncios activos este mes.</p>';}

function blockLI(){const sec=$('li');if(!sec)return;sec.querySelector('.sh').insertAdjacentHTML('afterend',`<div class="v2top"><div class="v2bar"><div><b>LinkedIn orgánico · ${NAME}</b><span>Alcance, clics y audiencia de la página</span></div>${msel()}</div><div class="mcs" id="v2lK"></div>
 <div class="grid g3">${box('v2lRI','Reach vs impresiones','Impresiones orgánicas frente a miembros únicos alcanzados.')}${box('v2lCL','Clics orgánicos','Clics en publicaciones y CTR (clics ÷ impresiones).')}${box('v2lER','Interacción vs visitas a la página','En orgánico no hay CPC ni CPM: se compara interacción y tráfico a la página.')}</div>
 <div class="grid g2" style="margin-top:var(--gap)">${box('v2lSG','Segmentos de seguidores','Industria, tamaño de empresa y nivel de cargo de la comunidad.',chips('v2lSk',[['ind','Industria'],['size','Tamaño'],['sen','Seniority'],['func','Función']],'ind')+'<div class="ch l"><canvas id="v2lSG"></canvas></div>')}
 <div class="card v2"><div class="v2h"><h4>Top publicaciones del mes</h4><p class="sub">Ordenadas por clics. Si el mes tiene pocas publicaciones, se completa con las más destacadas del año.</p></div><div class="tops one" id="v2lT"></div></div></div></div>`);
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
 const ps0=L.posts.filter(x=>String(x.d).startsWith(MS)&&x.impr>0).sort((a,b)=>(b.clk||0)-(a.clk||0)).slice(0,4);const ps=ps0.length>=4?ps0:ps0.concat(L.posts.filter(x=>!ps0.includes(x)&&x.impr>0).sort((a,b)=>(b.clk||0)-(a.clk||0)).slice(0,4-ps0.length).map(x=>({...x,_yr:1})));
 $('v2lT').innerHTML=ps.map((x,i)=>`<article class="tc"><div class="tcb"><div class="tct"><b>${String(x.d).slice(8,10)}/${String(x.d).slice(5,7)} · ${esc(x.type==='Organic'?'Orgánico':x.type||'')}</b>${x._yr?'<span class="pill">Destacada del año</span>':(i===0?'<span class="pill r">Top</span>':'')}</div><small><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.copy.slice(0,150))}${x.copy.length>150?'…':''}</a></small><div class="tcm">${[['Impr.',f0(x.impr)],['Clics',f0(x.clk)],['CTR',pct((x.ctr||0)*100)],['Interac.',pct((x.er||0)*100)]].map(([k,v])=>`<div><small>${k}</small><b>${v}</b></div>`).join('')}</div></div></article>`).join('')||'<p class="note">Sin publicaciones registradas este mes.</p>';}

// ---------- aprendizajes por plataforma y globales (siempre sobre el último mes cerrado) ----------
function learnings(){
 const pc=(a,b)=>b?((a-b)/b*100):null;
 const L1=liM(LM),L0=liM('2026-10'),o=D.org[B],fb1=o.fb.find(r=>r.m===LM),fb0=o.fb.find(r=>r.m==='2026-10'),ig1=o.ig.find(r=>r.m===LM),ig0=o.ig.find(r=>r.m==='2026-10');
 const S=(k,src,f)=>MSET.map(m=>{const r=src(m);return r?(f?f(r):r[k]):null;});
 const short=s=>s.length>22?s.slice(0,21)+'…':s;
 const pctF=x=>pct(x),usdF=x=>usd(x);
 const out={};
 out.li=[lcard('Alcance vs. conversación','people',`Más impresiones que en octubre, pero la interacción bajó de ${pct(L0.ero)} a ${pct(L1.ero)}.`,
   B==='FT'?'Posts de método con una pregunta al lector y cierre "Conversemos / agenda".':'Cerrar cada post de servicio con "Escríbenos / +505".',
   'Interacción sostenida por encima de 5%.','LinkedIn orgánico',
   {label:'Impresiones orgánicas · nov',val:f0(L1.io),cur:L1.io,prev:L0.io,series:S('io',liM),labels:mlab}),
  lcard('La audiencia ya es B2B','target',`${esc(L.demo.ind[0][0])} es la industria con más seguidores.`,
   B==='FT'?'Casos de empresas medianas y grandes con problemas de ejecución.':'Hablar a operaciones y compras: tiempos, aduana y costos.',
   'Más seguidores calificados y decisores.','LinkedIn orgánico',
   {label:'Seguidores por industria',val:f0(L.demo.ind[0][1]),note:'top: '+esc(short(L.demo.ind[0][0])),type:'bar',series:L.demo.ind.slice(0,5).map(x=>x[1]),labels:L.demo.ind.slice(0,5).map(x=>short(x[0]))})];
 out.fb=[lcard('Facebook orgánico','chat',`ER de ${pct(fb1.er)} en noviembre.`,B==='FT'?'Usar Facebook como prueba social: casos y testimonios en video.':'Reels cortos de operación real: carga, aduana y entrega.','Recuperar volumen orgánico sin depender de la pauta.','Facebook',
   {label:'Visualizaciones orgánicas · nov',val:f0(fb1.vo),cur:fb1.vo,prev:fb0.vo,series:o.fb.filter(r=>r.m>='2026-06').map(r=>r.vo),labels:mlab}),
  lcard('Instagram orgánico','image',`ER de ${pct(ig1.er)} y ${f0(ig1.fol)} seguidores nuevos en noviembre.`,'Repetir el formato con más interacción y publicar con frecuencia fija.','Crecer comunidad con ER sostenido mayor a 3%.','Instagram',
   {label:'Visualizaciones orgánicas · nov',val:f0(ig1.vo),cur:ig1.vo,prev:ig0.vo,series:o.ig.filter(r=>r.m>='2026-06').map(r=>r.vo),labels:mlab})];
 if(B==='FT'){const m1=metaM(LM),m0=metaM('2026-10'),g1=gaM(LM),g0=gaM('2026-10'),a1=liaM(LM),a0=liaM('2026-10');
  const ag={};meta.ads.filter(x=>x.m===LM).forEach(x=>{const k=nm(x.ad);ag[k]=(ag[k]||0)+(+x.leads||0);});const topAds=Object.entries(ag).sort((a,b)=>b[1]-a[1]).slice(0,5);
  const LMS=MSET.filter(m=>la.some(x=>x.m===m));
  out.meta=[lcard('Optimizar a conversión filtra','funnel',`Menos alcance y CPM más alto (${usd(m1.cpmc)}), pero más leads que en octubre.`,'Optimizar al evento Lead FT Group y medir por CPL, no por CPM.','El algoritmo aprende de quien convierte, no de quien solo hace clic.','Meta Ads',
    {label:'Clientes potenciales · nov',val:f0(m1.leads),cur:m1.leads,prev:m0.leads,series:S('leads',metaM),labels:mlab}),
   lcard('Visitas con más intención','trend',`Menos visitas a la landing, pero cada visita convierte más.`,'Separar campañas por servicio y comparar CVR y CPL por landing.','Saber qué servicio genera leads con más eficiencia.','Meta Ads',
    {label:'Visita → lead · nov',val:pct(m1.leads/m1.lpv*100),cur:m1.leads/m1.lpv,prev:m0.leads/m0.lpv,series:S(null,metaM,r=>r.lpv?+(r.leads/r.lpv*100).toFixed(2):null),labels:mlab,fmt:pctF}),
   lcard('Creativos que convierten','image','Los anuncios con una persona hablando a cámara concentran los leads.','Variantes del ganador: propuesta de valor + problema + CTA a la primera sesión.','Pasar de optimizar CTR a optimizar intención.','Meta Ads',
    {label:'Leads del mejor anuncio · nov',val:f0(topAds[0]?topAds[0][1]:0),note:topAds[0]?esc(short(topAds[0][0].replace(/^PP[VL]_/,''))):'',type:'bar',series:topAds.map(x=>x[1]),labels:topAds.map(x=>short(x[0].replace(/^PP[VL]_/,'')))})];
  out.lia=[lcard('Precisión B2B a mayor costo','people',`CPM de ${usd(a1.cpm)} frente a ${usd(m1.cpmc)} en Meta, a cambio de llegar al decisor.`,'Segmentar por cargo, seniority, industria y tamaño de empresa.','Más tráfico de decisores y más reuniones.','LinkedIn Ads',
    {label:'Average CPC · nov',val:usd(a1.cpc),cur:a1.cpc,prev:a0.cpc,inv:1,series:LMS.map(m=>{const r=liaM(m);return r&&r.cpc?+r.cpc.toFixed(2):null;}),labels:LMS.map(ml),fmt:usdF}),
   lcard('Clics que sí llegan al sitio','web','Desde agosto, cada clic pagado llega a la landing; en junio solo 43%.','Mantener objetivo de visitas o conversiones y medir por costo por visita a la landing.','Costo real por visita para comparar con Meta.','LinkedIn Ads',
    {label:'Clics a la landing · nov',val:f0(a1.lp),cur:a1.lp,prev:a0.lp,series:LMS.map(m=>{const r=liaM(m);return r?r.lp:null;}),labels:LMS.map(ml)})];
  out.ga=[lcard('Menos tráfico, más leads','web',`La mitad de sesiones que octubre, pero la tasa de lead subió de ${pct(g0.l/g0.s*100)} a ${pct(g1.l/g1.s*100)}.`,'Medir el sitio por leads y tasa de lead, no por volumen.','Base confiable para decidir inversión por CPL.','GA4',
    {label:'Leads del sitio · nov',val:f0(g1.l),cur:g1.l,prev:g0.l,series:S('l',gaM),labels:mlab}),
   lcard('Engagement bajo el objetivo','loop','Paid Social trae la mayoría de sesiones y leads, con baja interacción.','Remarketing a visitantes de landings de servicios, excluyendo leads.','Recuperar usuarios con intención previa.','GA4',
    {label:'Engagement rate · nov',val:pct(g1.er),cur:g1.er,prev:g0.er,series:S('er',gaM).map(x=>x==null?null:+x.toFixed(1)),labels:mlab,fmt:pctF})];}
 return out;}
function placeLearn(){const Lr=learnings();const put=(id,arr,t)=>{const s=$(id);if(s&&arr)s.insertAdjacentHTML('beforeend',lgrid(t,arr));};
 put('li',Lr.li,'Aprendizajes · LinkedIn orgánico');put('fb',[Lr.fb[0]],'Aprendizajes · Facebook');put('ig',[Lr.fb[1]],'Aprendizajes · Instagram');
 if(B==='FT'){put('meta',Lr.meta,'Aprendizajes · Meta Ads');put('liads',Lr.lia,'Aprendizajes · LinkedIn Ads');put('ga4',Lr.ga,'Aprendizajes · GA4');}
 const s=$('aprendizajes');if(!s){drawSpk();return;}
 const focus=B==='FT'?'Consolidar la transición de la pauta hacia generación de leads: optimizar audiencias, inversión y creativos hacia usuarios con mayor intención, y medir cada plataforma por clics a la landing, leads y CPL.':'Convertir la comunidad orgánica en conversaciones comerciales: más contenido de servicio con CTA directo, LinkedIn para empresas importadoras y una base para iniciar pauta.';
 const G=learnings();const all=B==='FT'?[G.meta[0],G.meta[1],G.lia[0],G.lia[1],G.ga[0],G.ga[1],G.li[0],G.fb[0],G.fb[1]]:[G.li[0],G.li[1],G.fb[0],G.fb[1]];
 s.insertAdjacentHTML('beforeend',`<div class="focus"><div><small>Foco de diciembre</small><p>${focus}</p></div><i class="ico">${ICO.target}</i></div><p class="lintro">Estos aprendizajes salen del análisis de noviembre frente a octubre y marcan las principales oportunidades para generar más leads calificados y mejorar la eficiencia de la inversión el próximo mes.</p>${lgrid('Hallazgos globales · '+NAME+' por plataforma',all)}`);drawSpk();}

// ---------- montaje ----------
function renderAll(){if(B==='FT'){rGA();rMeta();rLIA();}rLI();}
if(B==='FT'){blockGA();blockMeta();blockLIA();}blockLI();
document.addEventListener('change',e=>{if(e.target&&e.target.classList&&e.target.classList.contains('mselect')){MS=e.target.value;document.querySelectorAll('.mselect').forEach(x=>{if(x.value!==MS)x.value=MS;});renderAll();}});
renderAll();placeLearn();
const nu=document.querySelector('#notas ul');if(nu)nu.insertAdjacentHTML('beforeend',`<li><b>Corte de datos por fuente (diciembre en curso):</b> Facebook, Instagram, Meta Ads y GA4 al 23 de diciembre de 2026 (el 23 es parcial); LinkedIn Ads al 14 de diciembre; LinkedIn orgánico al 21 de diciembre, porque LinkedIn publica sus datos con dos días de retraso. Meta Ads reactivó la pauta el 22 de diciembre con la campaña C2_FTG_CONV_EOS_CAPTACION_DICIEMBRE_2026 (hasta el 31 de diciembre).</li><li><b>Tarjetas del mes:</b> el porcentaje compara el mes elegido con el mes anterior. En costos (CPC), una flecha hacia abajo es buena noticia.</li>${B==='FT'?`<li><b>GA4:</b> usuarios totales y por día, tiempo medio de interacción por usuario activo, páginas de destino y eventos extraídos de Google Analytics el 22 de diciembre de 2026 (junio empieza el 16, cuando se creó la propiedad). Engagement rate = sesiones con interacción ÷ sesiones. Un lead puede contar varias veces: noviembre tuvo 75 eventos generate_lead de 26 usuarios</li><li><b>Meta Ads:</b> CPC = costo por clic en el enlace; conversiones = clientes potenciales (evento Lead FT Group). Septiembre no trae alcance en la exportación.</li><li><b>LinkedIn Ads:</b> reach, clics a la landing y segmentos por empresa, industria y tamaño validados en Campaign Manager el 4 de diciembre de 2026, mes a mes (la inversión y las impresiones cuadran con la hoja). La exportación por anuncio de la hoja trae columnas desalineadas desde Conversions: conviene corregir esa importación</li>`:''}<li><b>LinkedIn orgánico:</b> no tiene inversión, CPC ni CPM; en su lugar se muestran alcance (impresiones únicas), clics, interacción y visitas a la página. Los segmentos son de seguidores.</li>`);
})();
