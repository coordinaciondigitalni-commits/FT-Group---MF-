/* Informe digital v3 · FT Group y Mundo Flete
   Orgánico y pauta separados, histórico 2025–2026, hallazgos accionables junto a cada bloque. */
(function(){
'use strict';
const B=window.BRAND||'FT', R=window.ROOT||'../', D=window.D, E=window.EXT||{}, X=window.R3, ORGP=(window.ORG||{})[B]||[], DL=window.DAILY||{};
const FT=B==='FT', NAME=FT?'FT Group':'Mundo Flete', LOGO=R+'assets/logo_'+B.toLowerCase()+'.jpg';
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const nf=new Intl.NumberFormat('en-US');
const f0=v=>v==null||isNaN(v)?'–':nf.format(Math.round(v));
const f1=v=>v==null||isNaN(v)?'–':(Math.round(v*10)/10).toLocaleString('en-US',{minimumFractionDigits:1,maximumFractionDigits:1});
const f2=v=>v==null||isNaN(v)?'–':v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const usd=v=>v==null||isNaN(v)?'–':'$'+f2(v);
const sg=v=>v>0?'+':'';const pct=v=>v==null||isNaN(v)||!isFinite(v)?'–':f1(v)+' %';
const sum=a=>a.reduce((s,x)=>s+(+x||0),0);
const med=a=>{a=a.filter(x=>x!=null&&!isNaN(x)).sort((x,y)=>x-y);if(!a.length)return null;const m=a.length>>1;return a.length%2?a[m]:(a[m-1]+a[m])/2;};
const MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const MESL=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const mL=m=>MES[+m.slice(5,7)-1]+' '+m.slice(2,4);
const mLL=m=>MESL[+m.slice(5,7)-1]+' '+m.slice(0,4);
const dL=d=>(+d.slice(8,10))+' '+MES[+d.slice(5,7)-1];
const M25=[...Array(12)].map((_,i)=>'2025-'+String(i+1).padStart(2,'0'));
const M26=[...Array(12)].map((_,i)=>'2026-'+String(i+1).padStart(2,'0'));
const CUT=(()=>{const a=((DL.org||{})[B]||{}).fb||[];return a.length?a[a.length-1][0]:'2026-12-22';})();
const CUTM=CUT.slice(0,7);
const COL={fb:'#257de0',ig:'#f47230',li:'#00b894',tt:'#f2a600',ink:'#101d30',mut:'#5a6b84',grid:'rgba(16,29,48,.08)',brand:FT?'#3e5f8f':'#1b3762',acc:FT?'#24385a':'#e50f19',paid:'#9aa7ba'};
const B2B={fb:145,ig:138,li:202,liDoc:94,ctrFb:0.79,ctrIg:0.65,ctrLi:0.67,lpMeta:'1 %–3 %',lpPro:6.1,erFb:1.5,erIg:3.7,erReel:3.0,erLi:3.2,erLiDoc:7.0,erTt:0.9,ttB2B:2.4};
const NETN={fb:'Facebook',ig:'Instagram',li:'LinkedIn',tt:'TikTok'};
const ADIMG=window.ADIMG||{}, LIIMG=window.LIIMG||{};

/* ---------- datos base ---------- */
const metaSpend={};((D.meta||{}).monthly||[]).forEach(r=>metaSpend[r.m]=r.spend);
const camps25=FT?((X.h2025.FT||{}).metaAds2025||{}).camps||[]:[];
camps25.forEach(c=>{const m=c.ini.slice(0,7);metaSpend[m]=(metaSpend[m]||0)+c.spend;});
const liaM=E.liaMonth||{};
function metaRows(net){
  const out={},h=(X.h2025[B]||{})[net];
  if(h)M25.forEach((m,i)=>{out[m]={vt:h.views[i],vo:h.vo[i],va:h.va[i],int:h.int[i],reach:net==='ig'?h.reachDailySum[i]:null,reachSum:net==='ig',fol:h.fol[i],vis:h.vis[i],clk:h.clk[i],y:2025};});
  ((D.org[B]||{})[net]||[]).forEach(r=>out[r.m]=Object.assign({y:2026},r));
  const dec=(((E.dec||{}).org||{})[B]||{})[net]; if(dec)out[dec.m||'2026-12']=Object.assign({y:2026},dec);
  return out;
}
const MR={fb:metaRows('fb'),ig:metaRows('ig')};
const postsOf=(net,m)=>ORGP.filter(p=>p.net===net.toUpperCase()&&p.fmt!=='Historia'&&(m?p.d.slice(0,7)===m:String(p.d).startsWith('2026')));
function postAgg(net,m){const p=postsOf(net,m);return {n:p.length,views:sum(p.map(x=>x.views)),int:sum(p.map(x=>x.int)),reach:sum(p.map(x=>x.reach))};}
const LIM={};((D.li[B]||{}).monthly||[]).forEach(r=>LIM[r.m]=r);
const ldec=((E.dec||{}).li||{})[B]; if(ldec)LIM['2026-12']=Object.assign({},LIM['2026-12']||{},ldec);
const LIP=(X.li||{})[B]||[];

/* métricas del explorador orgánico */
const METRICS={
 meta:[
  ['reach','Espectadores / alcance','personas'],
  ['vo','Visualizaciones orgánicas','vistas'],
  ['int','Interacciones','interacciones'],
  ['er','ER (tasa de interacción)','%'],
  ['fol','Seguidores nuevos','seguidores'],
  ['vis','Visitas al perfil','visitas']].concat(FT?[['org','% orgánico de las vistas','%']]:[]),
 li:[
  ['uo','Alcance (impresiones únicas)','personas'],
  ['io','Impresiones orgánicas','impresiones'],
  ['int','Interacciones (reacciones, comentarios, reposts)','interacciones'],
  ['er','ER sin clics','%'],
  ['erli','ER oficial de LinkedIn (incluye clics)','%'],
  ['fol','Seguidores nuevos','seguidores'],
  ['co','Clics orgánicos','clics'],
  ['org','% orgánico de las impresiones','%']]
};
function val(net,metric,m){
  if(net==='li'){const r=LIM[m];if(!r)return {v:null};const it=(r.ro||0)+(r.mo||0)+(r.po||0);
    const v={uo:r.uo,io:r.io,int:it,er:r.io?it/r.io*100:null,erli:r.io?((r.co||0)+it)/r.io*100:null,fol:r.folOrg,co:r.co,org:(r.io+(r.is||0))?r.io/(r.io+(r.is||0))*100:null}[metric];
    return {v:v==null?null:v,paid:(r.is||0)>0};}
  const r=MR[net][m]; if(!r)return {v:null};
  const paid=FT&&(r.va||0)>0; let v=null, note='';
  if(metric==='reach')v=r.reach; else if(metric==='vo')v=r.vo; else if(metric==='fol')v=r.fol; else if(metric==='vis')v=r.vis;
  else if(metric==='org')v=r.vt?r.vo/r.vt*100:null;
  else if(metric==='int'){if(r.y===2026){const a=postAgg(net,m);v=a.n?a.int:r.int;note='posts';}else v=r.int;}
  else if(metric==='er'){if(r.y===2026){const a=postAgg(net,m);v=a.views?a.int/a.views*100:null;}else v=(r.int!=null&&r.vt)?r.int/r.vt*100:null;}
  if(r.y===2025&&net==='ig'&&(metric==='vo'||metric==='int'||metric==='er')&&m<'2025-08')v=null;
  return {v,paid,note};
}

/* ---------- justificación de alzas ---------- */
function topPost(net,m){
  if(net==='li'){const p=LIP.filter(x=>x.d.slice(0,7)===m).sort((a,b)=>b.impr-a.impr)[0];return p?`post más visto: «${esc(p.copy.length>60?p.copy.slice(0,60).replace(/\s+\S*$/,'')+'…':p.copy)}» (${p.fmt}, ${f0(p.impr)} impresiones)`:'';}
  const p=postsOf(net,m).sort((a,b)=>b.views-a.views)[0];
  return p?`post más visto: «${esc((p.copy||'').length>55?(p.copy||'').slice(0,55).replace(/\s+\S*$/,'')+'…':(p.copy||''))}» (${p.fmt}, ${f0(p.views)} vistas${p.collab?', colaboración':''})`:'';
}
function reason(net,metric,m){
  const parts=[],cut=s=>esc((s||'').length>55?(s||'').slice(0,55).replace(/\s+\S*$/,'')+'…':(s||''));
  if(net==='li'){const r=LIM[m]||{},ps=LIP.filter(x=>x.d.slice(0,7)===m),p=ps.slice().sort((a,b)=>b.impr-a.impr)[0],tot=sum(ps.map(x=>x.impr)),avgN=LIP.length/Math.max(1,new Set(LIP.map(x=>x.d.slice(0,7))).size);
    if(p)parts.push(`<b>Creatividad:</b> «${cut(p.copy)}» (${p.fmt}) sumó ${f0(p.impr)} impresiones${tot?', el '+f0(p.impr/tot*100)+' % del mes':''}`);
    if((r.is||0)>0){const c=Object.values(D.liAds||{}).filter(x=>x.m===m).sort((a,b)=>b.spend-a.spend)[0];parts.push(`<b>Pauta:</b> ${liaM[m]?usd(liaM[m].spend)+' en LinkedIn Ads':'LinkedIn Ads activo'}${c?' (campaña '+esc(c.camp)+')':''}; los anuncios dan visibilidad a la página y suben también sus impresiones orgánicas`);}
    if(ps.length)parts.push(`<b>Frecuencia:</b> ${ps.length} publicaciones, frente a ${f1(avgN)} en un mes promedio`);
    return parts.join('<br>');}
  const r=MR[net][m]||{},ps=postsOf(net,m),p=ps.slice().sort((a,b)=>b.views-a.views)[0],tot=sum(ps.map(x=>x.views||0));
  const yr=+m.slice(0,4),allM=(yr===2025?M25:M26).filter(x=>x<=CUTM),avgN=sum(allM.map(x=>postsOf(net,x).length))/Math.max(1,allM.length);
  if(p)parts.push(`<b>Creatividad:</b> «${cut(p.copy)}» (${p.fmt}${p.collab?', colaboración':''}) sumó ${f0(p.views)} vistas${tot?', el '+f0(p.views/tot*100)+' % de las vistas de los posts del mes':''}`);
  if(FT&&(r.va||0)>0){const sp=metaSpend[m],c=((D.meta||{}).camps||[]).filter(x=>x.m===m).sort((a,b)=>b.spend-a.spend)[0];
    parts.push(`<b>Pauta:</b> ${sp?usd(sp)+' en Meta':'anuncios activos'}${c?' · '+esc(c.camp.replace(/_2026$/,''))+'':''}`);}
  if(yr===2025&&FT){const c=camps25.filter(c=>c.ini.slice(0,7)===m||c.fin.slice(0,7)===m);if(c.length)parts.push('<b>Pauta 2025:</b> '+c.map(x=>`${esc(x.n)} (${x.tipo.toLowerCase()})`).join('; '));}
  if(ps.length)parts.push(`<b>Frecuencia:</b> ${ps.length} publicaciones, frente a ${f1(avgN)} en un mes promedio de ${yr}`);
  if(!parts.length)parts.push(yr===2025?'Meta no conserva el detalle por publicación de 2025: el alza viene del conjunto de publicaciones del mes':'alza por el conjunto de publicaciones del mes');
  return parts.join('<br>');
}
function spikes(vals){
  const nz=vals.filter(v=>v!=null&&v>0),md=med(nz);if(md==null||nz.length<3)return [];
  return vals.map((v,i)=>[i,v==null?0:v/md]).filter(x=>x[1]>=1.6).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>x[0]).sort((a,b)=>a-b);
}

/* ---------- gráficos ---------- */
const charts={};
function hatch(color){const c=document.createElement('canvas');c.width=c.height=8;const x=c.getContext('2d');x.fillStyle=color;x.globalAlpha=.35;x.fillRect(0,0,8,8);x.globalAlpha=1;x.strokeStyle=color;x.lineWidth=2;x.beginPath();x.moveTo(0,8);x.lineTo(8,0);x.stroke();return x.createPattern(c,'repeat');}
const markPlugin={id:'marks',afterDatasetsDraw(ch){const mk=ch.options.plugins.marks;if(!mk||!mk.idx||!mk.idx.length)return;const meta=ch.getDatasetMeta(mk.ds||0);const ctx=ch.ctx;
  mk.idx.forEach((i,k)=>{const el=meta.data[i];if(!el)return;const x=el.x,y=Math.min(el.y,ch.chartArea.bottom)-14;ctx.save();ctx.fillStyle=COL.acc;ctx.beginPath();ctx.arc(x,y,9,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.font='800 10px Montserrat,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(k+1),x,y+.5);ctx.restore();});}};
if(window.Chart){Chart.register(markPlugin);Chart.defaults.font.family='Montserrat,system-ui,sans-serif';Chart.defaults.color=COL.mut;Chart.defaults.font.size=11;}
function draw(id,cfg){if(!window.Chart||!$(id))return;if(charts[id])charts[id].destroy();charts[id]=new Chart($(id),cfg);}
function barCfg(labels,sets,o){o=o||{};return {type:o.type||'bar',data:{labels,datasets:sets},options:{responsive:true,maintainAspectRatio:false,layout:{padding:{top:26}},interaction:{mode:'index',intersect:false},
  plugins:{legend:{display:sets.length>1,position:'bottom',labels:{boxWidth:12,boxHeight:12,usePointStyle:true}},marks:o.marks||null,
   tooltip:{callbacks:{label:c=>`${c.dataset.label}: ${o.money?usd(c.raw):o.pct?pct(c.raw):f0(c.raw)}${o.tipX?o.tipX(c):''}`}}},
  scales:{x:{stacked:!!o.stack,grid:{display:false},ticks:{maxRotation:0,autoSkip:true,autoSkipPadding:6}},y:{stacked:!!o.stack,beginAtZero:true,grid:{color:COL.grid},border:{display:false},ticks:{callback:v=>o.money?'$'+nf.format(v):o.pct?v+' %':nf.format(v)}}}}};}
const bs=(label,data,color,extra)=>Object.assign({label,data,backgroundColor:color,borderRadius:4,borderSkipped:'bottom',maxBarThickness:34,categoryPercentage:.8,barPercentage:.9},extra||{});

/* ---------- piezas de HTML ---------- */
const sh=(k,title,txt)=>`<div class="sh"><div class="k">${NAME}${k?` · <span class="plat">${k}</span>`:''}</div><h3>${title}</h3>${txt?`<p>${txt}</p>`:''}</div>`;
const why=(items,title)=>`<div class="r3why"><h5>${title||'Por qué y para qué'}</h5><ul>${items.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
const kpi=(lab,v,sub,c,dl)=>`<div class="kpi" style="--c:${c||COL.brand}"><small>${lab}</small><b class="num">${v}</b>${dl||''}<span>${sub||''}</span></div>`;
const vs25=(a,b,inv,na)=>{if(b==null||!b||a==null)return `<em class="r3d na">${na||'2025: sin dato'}</em>`;const g=a/b-1,good=inv?g<=0:g>=0;return `<em class="r3d ${good?'up':'dn'}">${g>=0?'▲ +':'▼ '}${f1(g*100)} % vs 2025</em>`;};
const badge=(ok,txt)=>`<span class="r3b ${ok?'ok':'no'}">${ok?'✓':'✕'} ${txt}</span>`;

/* ---------- North Star y leads ---------- */
const GA=X.ga||{}, GG=GA.groups||{};
const gaM=['2026-06','2026-07','2026-08','2026-09','2026-10','2026-11','2026-12'];
const gsum=(keys,m,i)=>sum(keys.map(k=>((GG[k]||{})[m]||[0,0,0,0,0])[i]));
const PAIDMETA=['pMETA','pFB','pIG'], ALLREAL=Object.keys(GG).filter(k=>k!=='test');
const metaM=((D.meta||{}).monthly||[]);
const leadsMetaGA=m=>gsum(PAIDMETA,m,3), waMetaGA=m=>gsum(PAIDMETA,m,4);

/* ---------- desglose reutilizable ---------- */
function brk(id,cfg){const el=$(id);if(!el)return;let dk=cfg.dims[0].k,pk=cfg.periods[0].k;
 const fm={t:v=>v==null?'–':esc(String(v)),n:v=>f0(v),u:v=>usd(v),p:v=>pct(v),s:v=>v==null?'–':f0(v)+' s'};
 const chip=(g,v,t,on)=>`<button data-g="${g}" data-v="${v}" class="${on?'on':''}">${t}</button>`;
 el.innerHTML=`<div class="r3brkc"><div class="chips"><span class="r3lbl">Ver por</span>${cfg.dims.map(d=>chip('d',d.k,d.label,d.k===dk)).join('')}</div><div class="r3brkp"><span class="r3lbl">Periodo</span><select>${cfg.periods.map(p=>`<option value="${p.k}">${p.label}</option>`).join('')}</select></div></div><div class="tw" data-t></div>${cfg.note?`<p class="r3legend">${cfg.note}</p>`:''}`;
 const render=()=>{const d=cfg.dims.find(x=>x.k===dk);const r=d.rows(pk)||[];const tot=d.total?d.total(r,pk):null;
  el.querySelector('[data-t]').innerHTML=r.length?`<table class="t"><thead><tr>${d.cols.map(c=>`<th${c[1]!=='t'?' class="n"':''}>${c[0]}</th>`).join('')}</tr></thead><tbody>${r.map(x=>`<tr>${x.map((v,i)=>`<td${d.cols[i][1]!=='t'?' class="n"':''}>${fm[d.cols[i][1]](v)}</td>`).join('')}</tr>`).join('')}${tot?`<tr class="r3tot">${tot.map((v,i)=>`<td${d.cols[i][1]!=='t'?' class="n"':''}><b>${fm[d.cols[i][1]](v)}</b></td>`).join('')}</tr>`:''}</tbody></table>`:'<p class="r3legend">Sin datos para este periodo.</p>';};
 el.querySelector('.chips').onclick=e=>{const b=e.target.closest('button');if(!b)return;dk=b.dataset.v;[...el.querySelectorAll('.chips button')].forEach(x=>x.classList.toggle('on',x===b));render();};
 el.querySelector('select').onchange=e=>{pk=e.target.value;render();};render();}
const perOpts=(ms,yr)=>[{k:'all',label:(yr||'Año 2026')+' · total'}].concat(ms.slice().reverse().map(m=>({k:m,label:mLL(m).replace(/^./,c=>c.toUpperCase())})));
const inP=(m,pk)=>pk==='all'?String(m).startsWith('2026'):pk==='2025'?String(m).startsWith('2025'):m===pk;
const sumCols=(r,idx)=>idx.map(i=>sum(r.map(x=>x[i]||0)));

/* ---------- secciones ---------- */
const SECS=[];const H=[];
const add=(id,t,g,html,hide)=>{SECS.push({id,t,g,hide});H.push(`<section class="sec r3" id="${id}">${html}</section>`);};

/* 1 · Resumen 2026 */
function spark(vals,color,isP,start){start=start||1;const v=vals.map(x=>x==null?0:+x),mx=Math.max(...v,1),w=120,h=30,bw=w/v.length;const ini=['E','F','M','A','M','J','J','A','S','O','N','D'].slice(start-1);return `<div class="r3spw"><div class="r3spt">Evolución mensual 2026</div><svg class="r3sp" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-label="Evolución mensual 2026">${v.map((x,i)=>`<rect x="${(i*bw+1).toFixed(1)}" y="${(h-x/mx*h).toFixed(1)}" width="${(bw-2).toFixed(1)}" height="${(x/mx*h).toFixed(1)}" rx="1.5" fill="${color}"><title>${MESL[i+start-1]}: ${isP?f1(x)+' %':nf.format(Math.round(x))}</title></rect>`).join('')}</svg><div class="r3spl">${v.map((x,i)=>`<i>${ini[i]}</i>`).join('')}</div></div>`;}
(function(){
 const k26=M26.filter(m=>m<=CUTM);
 const mv=(net,k,m)=>(MR[net][m]||{})[k]||0;
 const liV=(f,m)=>LIM[m]?f(LIM[m]):0, liI=r=>(r.ro||0)+(r.mo||0)+(r.po||0);
 const postI=(m)=>postAgg('fb',m).int+postAgg('ig',m).int+liV(liI,m), postV=m=>postAgg('fb',m).views+postAgg('ig',m).views+liV(r=>r.io||0,m);
 const reachM=m=>mv('fb','reach',m)+mv('ig','reach',m)+liV(r=>r.uo||0,m);
 const voM=m=>mv('fb','vo',m)+mv('ig','vo',m)+liV(r=>r.io||0,m);
 const folM=m=>mv('fb','fol',m)+mv('ig','fol',m)+liV(r=>r.folOrg||0,m);
 const orgM=m=>{const vt=mv('fb','vt',m)+mv('ig','vt',m);return vt?(mv('fb','vo',m)+mv('ig','vo',m))/vt*100:null;};
 const vo26=sum(k26.map(m=>mv('fb','vo',m)+mv('ig','vo',m))),vo25=sum(M25.map(m=>mv('fb','vo',m)+mv('ig','vo',m)));
 const vt26=sum(k26.map(m=>mv('fb','vt',m)+mv('ig','vt',m))),vt25=sum(M25.map(m=>mv('fb','vt',m)+mv('ig','vt',m)));
 const fo26=sum(k26.map(m=>mv('fb','fol',m))),fo25=sum(M25.map(m=>mv('fb','fol',m)));
 const ints=sum(k26.map(postI)),views=sum(k26.map(postV));
 const dl=(a,b,pp)=>a==null||b==null||!b?'':`<em class="${(pp?a-b:a/b-1)>=0?'up':'dn'}">${(pp?a-b:a/b-1)>=0?'▲ +':'▼ '}${pp?f1(a-b)+' pp':f1((a/b-1)*100)+' %'} vs 2025</em>`;
 const T=(l,v,d,sub,sp)=>`<div class="r3t"><small>${l}</small><b class="num">${v}</b>${d||''}<span>${sub||''}</span>${sp||''}</div>`;
 const c1=FT?'#3e5f8f':'#1b3762';
 const rr=n=>{const o=((X.reach25||{})[B]||{})[n]||{},v=Object.values(o);return v.length?sum(v)/v.length:0;},a26=n=>{const v=k26.map(m=>(MR[n][m]||{}).reach).filter(x=>x>0);return v.length?sum(v)/v.length:0;};
 const PY=y=>ORGP.filter(p=>p.fmt!=='Historia'&&String(p.d).startsWith(y)&&(p.net==='FB'||p.net==='IG')),sI=a=>sum(a.map(p=>p.int||0)),sV=a=>sum(a.map(p=>p.views||0)),i26=sI(PY('2026')),i25=sI(PY('2025')),e26=sV(PY('2026'))?i26/sV(PY('2026'))*100:null,e25=sV(PY('2025'))?i25/sV(PY('2025'))*100:null;
 const rFI=m=>mv('fb','reach',m)+mv('ig','reach',m),vFI=m=>mv('fb','vo',m)+mv('ig','vo',m),fFI=m=>mv('fb','fol',m)+mv('ig','fol',m),pI=m=>postAgg('fb',m).int+postAgg('ig',m).int,pV=m=>postAgg('fb',m).views+postAgg('ig',m).views,fol26=sum(k26.map(fFI));
 const org=T('Espectadores promedio por mes',f0(a26('fb')+a26('ig')),dl(a26('fb')+a26('ig'),rr('fb')+rr('ig')),'Facebook + Instagram · 2025: '+f0(rr('fb')+rr('ig'))+' por mes',spark(k26.map(rFI),'#ffe27a'))
  +T('Visualizaciones orgánicas',f0(vo26),dl(vo26,vo25),'Facebook + Instagram · 2025: '+f0(vo25),spark(k26.map(vFI),'#ffe27a'))
  +T('Interacciones',f0(i26),dl(i26,i25),'Publicaciones de Facebook e Instagram · 2025: '+f0(i25),spark(k26.map(pI),'#ffe27a'))
  +T('ER orgánico',pct(e26),dl(e26,e25,1),'Interacciones ÷ vistas de cada post · 2025: '+pct(e25),spark(k26.map(m=>{const v=pV(m);return v?pI(m)/v*100:0;}),'#ffe27a',1))
  +T('Seguidores nuevos',f0(fol26),dl(fo26,fo25),'Facebook + Instagram · variación de Facebook (Meta no guarda seguidores de Instagram de 2025)',spark(k26.map(fFI),'#ffe27a'))
  +(T('Visitas al perfil',f0(sum(k26.map(m=>mv('fb','vis',m)+mv('ig','vis',m)))),dl(sum(k26.map(m=>mv('fb','vis',m)+mv('ig','vis',m))),sum(M25.map(m=>mv('fb','vis',m)+mv('ig','vis',m)))),'Facebook + Instagram',spark(k26.map(m=>mv('fb','vis',m)+mv('ig','vis',m)),'#ffe27a')));
 let paid,finds,pfinds=[],paidPans='',cplB='';
 if(FT){const sp=sum(metaM.map(r=>r.spend)),ml=sum(metaM.map(r=>r.leads)),liSp=X.liAds.total.spend,gl=sum(gaM.map(m=>gsum(Object.keys(GG),m,3))),wa=sum(gaM.map(m=>gsum(Object.keys(GG),m,4))),glMeta=sum(gaM.map(leadsMetaGA)),waMeta=sum(gaM.map(waMetaGA));
  const jun=metaM.find(r=>r.m==='2026-06')||{},conv=metaM.filter(r=>r.m>='2026-10'&&r.m<CUTM),cplC=sum(conv.map(r=>r.spend))/Math.max(1,sum(conv.map(r=>r.leads)));
  paid=T('Inversión en pauta',usd(sp+liSp),'','Meta '+usd(sp)+' · LinkedIn '+usd(liSp),spark(metaM.map(r=>r.spend+((liaM[r.m]||{}).spend||0)),'#ffe27a',0,6))
   +T('Costo por lead (Meta)',usd(sp/ml),'',usd(sp)+' ÷ '+f0(ml)+' leads · promedio mensual '+usd(sum(metaM.filter(r=>r.cpl).map(r=>r.cpl))/metaM.filter(r=>r.cpl).length)+' · mejor: '+(b=>mL(b.m)+' '+usd(b.cpl))(metaM.filter(r=>r.cpl).sort((x,y)=>x.cpl-y.cpl)[0]),spark(metaM.map(r=>r.cpl||0),'#ffe27a',0,6))
   +T('Costo real por generate_lead',usd(sp/glMeta),'',usd(sp)+' ÷ '+f0(glMeta)+' generate_lead de GA4 desde Meta',spark(metaM.map(r=>{const g=leadsMetaGA(r.m);return g?r.spend/g:0;}),'#ffe27a',0,6))
   +T('Eventos clave del sitio',f0(gl+wa),'',f0(gl)+' generate_lead · '+f0(wa)+' whatsapp_click',spark(gaM.map(m=>gsum(Object.keys(GG),m,3)+gsum(Object.keys(GG),m,4)),'#ffe27a',0,6))
   +T('Eventos desde Meta Ads',pct((glMeta+waMeta)/(gl+wa)*100),'',f0(glMeta+waMeta)+' de '+f0(gl+wa)+' eventos clave')
   +T('CTR de Meta Ads',pct(sum(metaM.map(r=>r.clk))/sum(metaM.map(r=>r.impr))*100),'',f0(sum(metaM.map(r=>r.clk)))+' clics ÷ '+f0(sum(metaM.map(r=>r.impr)))+' impresiones · B2B 0.79 %');
  pfinds=[`El costo por lead bajó de ${usd(jun.cpl)} a ${usd(cplC)} al pasar de campañas de alcance a conversión.`,`Meta Ads trae ${f0((glMeta+waMeta)/(gl+wa)*100)} % de los eventos clave (${f0(glMeta)} generate_lead · ${f0(waMeta)} whatsapp_click); LinkedIn, el ${f1(sum(gaM.map(m=>gsum(['pLI'],m,3)+gsum(['pLI'],m,4)))/(gl+wa)*100)} % (${f0(sum(gaM.map(m=>gsum(['pLI'],m,3))))} generate_lead · ${f0(sum(gaM.map(m=>gsum(['pLI'],m,4))))} whatsapp_click) con el ${f0(liSp/(sp+liSp)*100)} % de la inversión.`,`El costo por lead de Meta (${usd(sp/ml)}) está muy por debajo de la referencia B2B para Facebook ($145) e Instagram ($138); LinkedIn Ads, a ${usd(X.liAds.total.spend/Math.max(1,X.liAds.total.conv))} por conversión, supera la referencia B2B de $202.`];
  {const mC=sp/ml,lC=X.liAds.total.spend/Math.max(1,X.liAds.total.conv),rows_=[['Meta Ads · FT Group',mC,'#1f6feb',1],['Benchmark B2B · Facebook',145,'#9aa7b8'],['Benchmark B2B · Instagram',138,'#9aa7b8'],['LinkedIn Ads · FT Group (por conversión)',lC,'#0a66c2',1],['Benchmark B2B · LinkedIn',202,'#9aa7b8'],['Benchmark B2B · anuncios de documento LinkedIn',94,'#9aa7b8']],mx=Math.max(...rows_.map(r=>r[1]));
  cplB=`<div class="card r3mt r3cplb"><h4>Costo por lead frente al benchmark</h4><p class="sub">Costo por lead de 2026 en cada plataforma frente a la referencia B2B de cada red.</p>${rows_.map(r=>`<div class="r3cb${r[3]?' own':''}"><span>${r[0]}</span><div><i style="width:${(r[1]/mx*100).toFixed(1)}%;background:${r[2]}"></i></div><b>${usd(r[1])}</b></div>`).join('')}<p class="r3cbt">De acuerdo al benchmark, Meta Ads consigue cada lead a ${usd(mC)}: ${f0((1-mC/145)*100)} % menos que la referencia de Facebook y ${f0((1-mC/138)*100)} % menos que la de Instagram. <b>Está bien.</b> LinkedIn Ads paga ${usd(lC)} por conversión, ${f0((lC/202-1)*100)} % más que su referencia de $202: <b>está caro</b>, porque envía clics al sitio en lugar de usar formularios nativos, que en anuncios de documento cuestan alrededor de $94.</p><p class="r3cbs"><b>Fuente:</b> Facebook ($145), Instagram ($138) y LinkedIn ($202): <a href="https://metadata.io/b2b-advertising-benchmarks" target="_blank" rel="noopener">Metadata, 2026 B2B Paid Media Benchmark Report</a> (153 anunciantes B2B, US$57.6 millones de inversión en 2025). Anuncios de documento en LinkedIn ($94): <a href="https://firstpagesage.com/seo-blog/linkedin-ads-conversion-rate/" target="_blank" rel="noopener">First Page Sage, LinkedIn Ads Conversion Rate</a> (enero 2025 – agosto 2026). FT Group: Meta Ads Manager y LinkedIn Campaign Manager, al ${dL(CUT)} de 2026.</p></div>`;}
  {const h=X.h2025.FT.metaAds2025.total,n25=new Set(camps25.map(c=>c.ini.slice(0,7))).size,cv25=sum(camps25.map(c=>{const m=String(c.res||'').match(/([\d,.]+)\s*conversaci/i);return m?+m[1].replace(/[,.]/g,''):0;}));
   const M=metaM,sm=k=>sum(M.map(r=>r[k]||0)),rA=sum(M.map(r=>r.reach||0))/Math.max(1,M.filter(r=>r.reach).length),sk=(k,f)=>spark(M.map(r=>f?f(r):(r[k]||0)),'#ffe27a',0,6);
   const metaP=T('Espectadores promedio por mes',f0(rA),dl(rA,h.reach/Math.max(1,n25)),'alcance mensual · 2025: '+f0(h.reach/Math.max(1,n25)),sk('reach'))
    +T('Impresiones',f0(sm('impr')),dl(sm('impr'),h.impr),'2025: '+f0(h.impr),sk('impr'))
    +T('Inversión',usd(sm('spend')),dl(sm('spend'),h.spend),'2025: '+usd(h.spend),sk('spend'))
    +T('Clics en el enlace',f0(sm('clk')),'','CTR '+pct(sm('clk')/sm('impr')*100)+' · B2B 0.79 % · 2025 sin dato',sk('clk'))
    +T('Visitas a la landing',f0(sm('lpv')),dl(sm('lpv'),h.lpv),'2025: '+f0(h.lpv),sk('lpv'))
    +T('Conversaciones',f0(sm('conv')),dl(sm('conv'),cv25),'mensajes iniciados · 2025: '+f0(cv25),sk('conv'))
    +T('Leads (formularios de Meta)',f0(sm('leads')),'','2025: 0 (sin campañas de captación)',sk('leads'))
    +T('Costo por lead',usd(sm('spend')/sm('leads')),'','promedio del año · B2B Facebook $145 · Instagram $138',sk(null,r=>r.cpl||0))
    +T('CPM',usd(sm('spend')/sm('impr')*1000),dl(sm('spend')/sm('impr'),h.spend/h.impr),'costo por mil impresiones · 2025: '+usd(h.spend/h.impr*1000),sk(null,r=>r.impr?r.spend/r.impr*1000:0));
   const lm=Object.keys(liaM).sort(),L=k=>sum(lm.map(m=>liaM[m][k]||0)),lsk=k=>spark(lm.map(m=>liaM[m][k]||0),'#ffe27a',0,6),lrN=lm.filter(m=>liaM[m].reach).length,lf=sum(gaM.map(m=>gsum(['pLI'],m,3))),lw=sum(gaM.map(m=>gsum(['pLI'],m,4)));
   const liP=T('Alcance promedio por mes',f0(L('reach')/Math.max(1,lrN)),'','miembros distintos por mes · sin pauta en 2025',lsk('reach'))
    +T('Impresiones',f0(L('impr')),'','',lsk('impr'))
    +T('Inversión',usd(L('spend')),'','junio – '+dL(CUT),lsk('spend'))
    +T('Clics',f0(L('clk')),'','CTR '+pct(L('clk')/L('impr')*100)+' · B2B 0.67 %',lsk('clk'))
    +T('Visitas a la landing',f0(L('lp')),'','',lsk('lp'))
    +T('CPC',usd(L('spend')/L('clk')),'','costo por clic · B2B $9.39',spark(lm.map(m=>liaM[m].clk?liaM[m].spend/liaM[m].clk:0),'#ffe27a',0,6))
    +T('CPM',usd(L('spend')/L('impr')*1000),'','costo por mil impresiones',spark(lm.map(m=>liaM[m].impr?liaM[m].spend/liaM[m].impr*1000:0),'#ffe27a',0,6))
    +T('Conversiones (LinkedIn)',f0(X.liAds.total.conv),'',usd(X.liAds.total.cpConv)+' cada una · B2B $202')
    +T('Leads en el sitio desde LinkedIn',f0(lf+lw),'',f0(lf)+' generate_lead · '+f0(lw)+' whatsapp_click');
   paidPans=`<div class="r3pan" style="--pc:${COL.fb}"><div class="r3pan-h"><b>Meta Ads</b><span>Facebook e Instagram · junio – ${dL(CUT)} 2026</span></div><div class="r3pan-g">${metaP}</div></div><div class="r3pan" style="--pc:${COL.li}"><div class="r3pan-h"><b>LinkedIn Ads</b><span>junio – ${dL(CUT)} 2026 · primera pauta en la red</span></div><div class="r3pan-g">${liP}</div></div>`;}
  finds=[`El orgánico de Facebook e Instagram casi duplicó sus vistas frente a 2025 (${vo26>=vo25?'+':''}${pct((vo26/vo25-1)*100)}).`,`El ER orgánico de Facebook e Instagram pasó de ${pct(e25)} en 2025 a ${pct(e26)} en 2026: más personas responden a cada publicación.`,`Facebook e Instagram sumaron ${f0(fol26)} seguidores nuevos en 2026; en Facebook crecieron ${pct((fo26/Math.max(1,fo25)-1)*100)} frente a 2025.`];}
 else{const liI=sum(M26.map(m=>(LIM[m]||{}).io||0)),liC=sum(M26.map(m=>(LIM[m]||{}).co||0)),liR=sum(M26.map(m=>((LIM[m]||{}).ro||0)+((LIM[m]||{}).mo||0)+((LIM[m]||{}).po||0))),liF=sum(M26.map(m=>(LIM[m]||{}).folOrg||0));paid=T('Impresiones orgánicas',f0(liI),'','enero al '+dL(CUT)+' de 2026',spark(M26.filter(m=>m<=CUTM).map(m=>(LIM[m]||{}).io||0),'#ffe27a',0,0))+T('Clics orgánicos',f0(liC),'',f1(liC/Math.max(1,liI)*100)+' % de las impresiones',spark(M26.filter(m=>m<=CUTM).map(m=>(LIM[m]||{}).co||0),'#ffe27a',0,0))+T('ER de LinkedIn',pct(liR/Math.max(1,liI)*100),'','reacciones, comentarios y reposts ÷ impresiones · B2B 3.2 %')+T('Seguidores nuevos',f0(liF),'','enero al '+dL(CUT));
  finds=[`Las vistas orgánicas de Facebook e Instagram crecieron ${pct((vo26/vo25-1)*100)} frente a 2025.`,`LinkedIn es la red con más clics por publicación: los carruseles se recorren lámina por lámina.`,`El ER de LinkedIn (${pct(sum(M26.map(m=>((LIM[m]||{}).ro||0)+((LIM[m]||{}).mo||0)+((LIM[m]||{}).po||0)))/Math.max(1,sum(M26.map(m=>(LIM[m]||{}).io||0)))*100)}) se compara con 3.2 % de referencia para servicios profesionales; los clics, no las reacciones, son la señal fuerte.`];}
const EXEC=FT?`<h4 class="r3exh">Resultados de pauta 2026</h4><div class="r3pans r3sum">${paidPans}</div><div class="r3chips r3mt">${pfinds.map(x=>`<div><b>Hallazgo de pauta</b>${x}</div>`).join('')}</div>${cplB}`:'';
 add('resumen','Resumen ejecutivo','Inicio',sh(null,'Resumen ejecutivo 2026','')+
 `<div class="r3ns"><b>${FT?"North Star":"KPI rector"}</b><span>${esc(X.northStar[B])}</span></div>
 <div class="r3pans r3sum${FT?" r3one":""}"><div class="r3pan" style="--pc:${c1}"><div class="r3pan-h"><b>Orgánico</b><span>Facebook e Instagram · 2026</span></div><div class="r3pan-g" style="--cols:3">${org}</div></div>
 ${FT?'':`<div class="r3pan" style="--pc:#e50f19"><div class="r3pan-h"><b>LinkedIn</b><span>2026</span></div><div class="r3pan-g" style="--cols:2">${paid}</div></div>`}</div>
 <div class="r3chips">${finds.map(x=>`<div><b>Hallazgo</b>${x}</div>`).join('')}</div>${EXEC}`);
})();

/* 1b · North Star y objetivos de contenido */
if(FT)(function(){
 const avg=(a,f)=>a.length?sum(a.map(f))/a.length:null;
 const isV=p=>/reel|video/i.test(p.fmt);
 const ssr=a=>{const v=sum(a.map(x=>x.views||0));return v?sum(a.map(x=>(x.sh||0)+(x.sav||0)))/v*100:null;};
 const er=a=>{const v=sum(a.map(x=>x.views||0));return v?sum(a.map(x=>x.int||0))/v*100:null;};
 const MS26=M26.filter(m=>m<=CUTM);
 function build(pk,net){
  const MS=pk==='all'?MS26:[pk],MS25=pk==='all'?M25:[pk.replace('2026','2025')],inM=d=>MS.includes(String(d).slice(0,7)),in25=d=>MS25.includes(String(d).slice(0,7));
  const NETS=net==='fb'||net==='ig'?[net]:['fb','ig'],NU=NETS.map(n=>n.toUpperCase()),nl=NETS.map(n=>NETN[n]).join(' + ');
  const P=ORGP.filter(p=>p.fmt!=='Historia'&&inM(p.d)&&NU.includes(p.net)),P25=ORGP.filter(p=>p.fmt!=='Historia'&&in25(p.d)&&NU.includes(p.net)),Pall=ORGP.filter(p=>p.fmt!=='Historia'&&inM(p.d));
  const vo=(arr)=>sum(arr.map(m=>sum(NETS.map(n=>(MR[n][m]||{}).vo||0))));
  const LI=LIP.filter(p=>inM(p.d)),liI=sum(MS.map(m=>(LIM[m]||{}).io||0)),liR=sum(MS.map(m=>((LIM[m]||{}).ro||0)+((LIM[m]||{}).mo||0)+((LIM[m]||{}).po||0))),liC=sum(MS.map(m=>(LIM[m]||{}).co||0));
  const doc=LI.filter(p=>p.fmt==='Documento'),img=LI.filter(p=>p.fmt==='Imagen'),arts=LI.filter(p=>p.fmt==='Artículo');
  const per=pk==='all'?'2026':mLL(pk),per25=pk==='all'?'2025':mLL(MS25[0]);
  const O=[];
  {const R25=(X.reach25||{})[B]||{},rA=sum(MS.map(m=>sum(NETS.map(n=>(MR[n][m]||{}).reach||0))))/Math.max(1,MS.length),rB=(()=>{if(pk==='all')return sum(NETS.map(n=>{const v=Object.values(R25[n]||{});return v.length?sum(v)/v.length:0;}))||null;const m25=MS25[0];const v=NETS.map(n=>(R25[n]||{})[m25]);return v.every(x=>x==null)?null:sum(v.map(x=>x||0));})();
   const a=vo(MS),b=vo(MS25),g=b?a/b-1:null;const rv=avg(P.filter(isV),x=>x.views||0),ri=avg(P.filter(p=>!isV(p)),x=>x.views||0);
   O.push({k:'Descubrimiento',c:'#3e7bd6',obj:'Generar identificación y alcance relevante.',rows:[
    ['Espectadores promedio por mes ('+nl+')',f0(rA),per25+': '+(rB?f0(rB):'sin dato'),rB?rA>=rB:null,rB?`${rA>=rB?'Creció':'Cayó'} ${pct(Math.abs(rA/rB-1)*100)} frente a ${per25}. Espectadores = personas distintas que vieron el contenido (alcance).`:'Meta entrega espectadores de Facebook desde agosto de 2025.','fb ig'],
    ['Visualizaciones orgánicas ('+nl+')',f0(a),per25+': '+f0(b),g==null?null:g>0,g==null?'Sin base comparable.':`${g>=0?'Crecieron':'Cayeron'} ${pct(Math.abs(g)*100)} frente a ${per25}. Visualizaciones = veces que se vio el contenido, sin contar anuncios.`,'fb ig'],
    ['Visualizaciones por video',rv==null?'Sin videos':f0(rv)+' por video','Imagen o carrusel: '+(ri==null?'–':f0(ri)),rv==null||ri==null?null:rv>ri,rv==null||ri==null?'No hubo ambos formatos en el periodo.':`El video ${rv>ri?'supera':'no supera'} a las piezas estáticas en vistas promedio (${f1(rv/Math.max(1,ri))} veces).`,'fb ig'],
    ['Retención de video','Sin dato orgánico','Referencia: 45 % a 60 % de vistas completas en videos cortos',null,'Meta y LinkedIn no entregan la retención de videos orgánicos de página en la exportación.','fb ig li']]});}
  {const s26=ssr(P),s25=ssr(P25),eI=er(P.filter(p=>p.net==='IG')),eF=er(P.filter(p=>p.net==='FB'));const vis=arr=>sum(arr.map(m=>sum(NETS.map(n=>(MR[n][m]||{}).vis||0)))),v26=vis(MS),v25=vis(MS25);
   O.push({k:'Educación',c:'#f47230',obj:'Generar valor y consideración.',rows:[
    ['Guardados + compartidos',f0(sum(P.map(p=>(p.sh||0)+(p.sav||0))))+' ('+(s26==null?'–':f1(s26))+' por cada 100 vistas)',s25!=null?per25+': '+f1(s25)+' por cada 100 vistas':'Sin base comparable',s25!=null&&s26!=null?s26>=s25:null,s25!=null&&s26!=null?`La proporción de personas que guarda o comparte ${s26>=s25?'mejoró':'bajó'} frente a ${per25}.`:'No hay base comparable.','fb ig'],
    ['Engagement rate Instagram',pct(eI),'Servicios profesionales: 3.7 %',eI==null?null:eI>=3.7,'Interacciones ÷ vistas de cada post de Instagram.','ig'],
    ['Engagement rate Facebook',pct(eF),'Servicios profesionales: 1.5 %',eF==null?null:eF>=1.5,'Interacciones ÷ vistas de cada post de Facebook.','fb'],
    ['Visitas al perfil ('+nl+')',f0(v26),per25+': '+f0(v25),v25?v26>=v25:null,v25?`${v26>=v25?'Más':'Menos'} personas llegaron al perfil después de ver contenido.`:'Sin base comparable.','fb ig']]});}
  {const erLi=liI?liR/liI*100:null,dc=avg(doc,x=>x.clk),ic=avg(img,x=>x.clk),ar=avg(arts,x=>x.art||0),com=sum(P.map(p=>p.com||0)),cpp=P.length?com/P.length:null;
   O.push({k:'Autoridad',c:'#2e9e6e',obj:'Fortalecer expertise y posicionamiento.',rows:[
    ['Consumo de carruseles (LinkedIn)',dc==null?'Sin carruseles':f0(dc)+' clics por carrusel','Imagen: '+(ic==null?'–':f0(ic)+' clics por post'),dc==null||ic==null?null:dc>ic*2,'Cada clic en un carrusel es alguien que lo abre o pasa de lámina.','li'],
    ['Lecturas de artículos (LinkedIn)',ar==null?'Sin artículos':f0(ar)+' por artículo','Meta propia: 100 lecturas',ar==null?null:ar>=100,'Lecturas promedio de los artículos publicados.','li'],
    ['Engagement cualificado (comentarios)',f0(com)+' comentarios en '+f0(P.length)+' posts',cpp==null?'–':f1(cpp)+' por post · meta 0.5',cpp==null?null:cpp>=0.5,'Los comentarios son la señal de conversación con decisores.','fb ig'],
    ['ER de LinkedIn',pct(erLi),'Servicios profesionales: 3.2 % · carruseles 7 %',erLi==null?null:erLi>=3.2,'Reacciones, comentarios y reposts ÷ impresiones orgánicas.','li']]});}
  if(FT){const mm=metaM.filter(r=>MS.includes(r.m)),gm=gaM.filter(m=>MS.includes(m)),la=Object.values(D.liAds||{}).filter(x=>MS.includes(x.m)),ls=pk==='all'?X.liAds.total.spend:sum(MS.map(m=>(liaM[m]||{}).spend||0)),lc=pk==='all'?X.liAds.total.conv:sum(la.map(x=>x.conv||0));
   const sp=sum(mm.map(r=>r.spend)),ml=sum(mm.map(r=>r.leads)),im=sum(mm.map(r=>r.impr)),ctr=im?sum(mm.map(r=>r.clk))/im*100:null,ses=sum(gm.map(m=>(GA.sesTot[m]||[0,0])[0])),fl=sum(gm.map(m=>gsum(Object.keys(GG),m,3))),fw=sum(gm.map(m=>gsum(Object.keys(GG),m,4))),ev=sum(gm.map(m=>gsum(Object.keys(GG),m,3)+gsum(Object.keys(GG),m,4)));
   O.push({k:'Conversión',c:'#e5532b',obj:'Generar intención y acciones comerciales.',rows:[
    ['Diagnósticos y contactos del sitio',gm.length?f0(fl)+' generate_lead · '+f0(fw)+' whatsapp_click':'Sin medición',gm.length?'Sin meta numérica · guía: costo por lead B2B de $138 a $202':'GA4 mide desde el 16 de junio',null,'Es el North Star: sin meta numérica, se evalúa por eficiencia frente a B2B.','web'],
    ['CPL Meta Ads',ml?usd(sp/ml):sp?'Sin leads':'Sin pauta','B2B: Facebook $145 · Instagram $138',ml?sp/ml<=138:sp?false:null,sp?`Inversión ${usd(sp)} ÷ ${f0(ml)} leads reportados por Meta.`:'No hubo inversión en el periodo.','meta'],
    ['CPL LinkedIn Ads',lc?usd(ls/lc):ls?'Sin conversiones':'Sin pauta','B2B LinkedIn: $202',lc?ls/lc<=202:ls?false:null,ls?`${usd(ls)} ÷ ${f0(lc)} conversiones; nunca se usaron formularios nativos.`:'No hubo inversión en el periodo.','lia'],
    ['CVR del sitio',ses?pct(ev/ses*100):'–','Tráfico de Meta a landing B2B: 1 % a 3 %',ses?ev/ses*100>=1:null,ses?`${f0(ev)} eventos clave (${f0(fl)} generate_lead · ${f0(fw)} whatsapp_click) ÷ ${f0(ses)} sesiones.`:'Sin sesiones medidas.','web'],
    ['CTR Meta Ads',pct(ctr),'B2B Facebook: 0.79 %',ctr==null?null:ctr>=0.79,'Clics en el enlace ÷ impresiones.','meta']]});}
  else O.push({k:'Conversión',c:'#e5532b',obj:'Generar intención y acciones comerciales.',rows:[
    ['Leads y llamadas de descubrimiento','Sin medición','Se necesita formulario o WhatsApp con seguimiento',false,'El sitio y las redes no registran cuántas cotizaciones nacen del contenido; sin ese dato el objetivo no se puede dar por cumplido.','web'],
    ['Clics orgánicos LinkedIn',f0(liC),liI?f1(liC/liI*100)+' % de las impresiones':'–',null,'Es la señal de intención más fuerte disponible hoy.','li']]});
  if(FT){const ag={};(D.meta.ads||[]).filter(a=>MS.includes(a.m)).forEach(a=>{const t=/TESTIMONIAL|LEYSER|WILLIAM|CASO/i.test(a.ad)?'t':'o';ag[t]=ag[t]||{s:0,l:0,c:0,i:0};ag[t].s+=a.spend;ag[t].l+=a.leads;ag[t].c+=a.clk;ag[t].i+=a.impr;});const t=ag.t,o=ag.o;const cT=t&&t.l?t.s/t.l:null,cO=o&&o.l?o.s/o.l:null;const tp=P.filter(p=>/testimon|logró|caso|cliente|leyser|william|univetsa/i.test(p.copy||''));
   O.push({k:'Evidencia / remarketing',c:'#1f2d44',obj:'Reforzar confianza y consideración.',rows:[
    ['Conversiones con anuncios testimoniales',t?f0(t.l)+' leads'+(cT?' · '+usd(cT)+' c/u':''):'Sin anuncios testimoniales','Resto de anuncios: '+(cO?usd(cO)+' por lead':'–'),cT!=null&&cO!=null?cT<=cO:t?false:null,'Compara el costo por lead de los anuncios con clientes reales contra el resto.','meta'],
    ['CTR de anuncios testimoniales',t?pct(t.c/Math.max(1,t.i)*100):'–','Resto: '+(o?pct(o.c/Math.max(1,o.i)*100):'–'),t&&o?t.c/Math.max(1,t.i)>=o.c/Math.max(1,o.i):null,'Clics ÷ impresiones.','meta'],
    ['Piezas orgánicas de evidencia',f0(tp.length)+' posts con clientes o casos',tp.length?'ER '+pct(er(tp))+' vs '+pct(er(P))+' del total':'–',tp.length?er(tp)>=er(P):null,'Testimonios y casos frente al promedio orgánico.','fb ig']]});}
  else{const tp=P.filter(p=>/cliente|testimon|caso|gracias por/i.test(p.copy||''));const goal=pk==='all'?24:2;O.push({k:'Evidencia / remarketing',c:'#1f2d44',obj:'Reforzar confianza y consideración.',rows:[
    ['Piezas de evidencia (clientes y casos)',f0(tp.length)+' de '+f0(P.length)+' posts','Meta propia: 2 casos al mes ('+goal+' en el periodo)',tp.length>=goal,'Las piezas más vistas son de equipo y aniversario; casi no hay resultados de clientes.','fb ig'],
    ['ER de esas piezas',pct(er(tp)),'Promedio del periodo: '+pct(er(P)),tp.length?er(tp)>=er(P):null,'Interacciones ÷ vistas.','fb ig']]});}
  const show=r=>net==='all'||r[5].split(' ').includes(net);
  return O.map(o=>{const rows=o.rows.filter(show),r=rows.filter(x=>x[3]!=null);return {o,rows,met:r.filter(x=>x[3]).length,n:r.length};}).filter(x=>x.rows.length);
 }
 let nsLab,nsVals,ms;
 if(FT){ms=gaM;nsLab='Leads del sitio (generate_lead + whatsapp_click)';nsVals=ms.map(m=>gsum(Object.keys(GG),m,3)+gsum(Object.keys(GG),m,4));}
 else{ms=MS26;nsLab='Clics orgánicos en LinkedIn (intención comercial)';nsVals=ms.map(m=>(LIM[m]||{}).co||0);}
 const nsTot=sum(nsVals),nsBest=nsVals.indexOf(Math.max(...nsVals));
 const badge2=v=>v==null?'<span class="r3b na">Sin dato</span>':v?'<span class="r3b ok">✓ Cumplió</span>':'<span class="r3b no">✕ No cumplió</span>';
 const nets=[['all','Todas'],['fb','Facebook'],['ig','Instagram'],['li','LinkedIn']].concat(FT?[['meta','Meta Ads'],['lia','LinkedIn Ads'],['web','Sitio web']]:[]);
 add('northstar','North Star y objetivos','Inicio',sh(null,'North Star y objetivos de contenido','El indicador que guía todo el plan y el KPI principal de cada objetivo. Filtra por plataforma o por mes.')+
 `${FT?`<div class="card r3eos"><div class="r3eosh"><small>Regla rectora</small><b>EOS® como columna vertebral de comunicación</b><span>EOS guía la conversación. El diagnóstico guía la solución.</span></div><div class="r3eosc">${['Visión','Personas','Datos','Problemas','Procesos','Tracción'].map(x=>`<span>${x}</span>`).join('')}</div><div class="r3flow" id="nsFlow"></div><p class="r3legend">Cada etapa del recorrido tiene un objetivo de contenido y su KPI principal. El North Star es la etapa Discovery + Diagnóstico: generate_lead y whatsapp_click. Los valores cambian con los filtros de plataforma y periodo.</p></div>`:`<div class="r3nsb"><div class="r3nsv"><small>North Star</small><b>${esc(nsLab)}</b><span class="num" id="nsTot">${f0(nsTot)}</span><em id="nsSub"></em></div><div class="r3nsc"><canvas id="cNs"></canvas></div></div>`}
 <div class="card r3mt r3nsf"><div class="r3brkc"><div class="chips" id="nsN"><span class="r3lbl">Plataforma</span>${nets.map((n,i)=>`<button data-v="${n[0]}" class="${i?'':'on'}">${n[1]}</button>`).join('')}</div><div class="r3brkp"><span class="r3lbl">Periodo</span><select id="nsP"><option value="all">Año 2026 · total</option>${MS26.slice().reverse().map(m=>`<option value="${m}">${mLL(m).replace(/^./,c=>c.toUpperCase())}</option>`).join('')}</select></div></div></div>
 <div class="card r3mt"><div class="tw" id="nsO"></div><p class="r3legend">Guía de medición: no todas las piezas persiguen el mismo objetivo, así que cada una se lee con su KPI. Las metas numéricas se definirán después de revisar el baseline; mientras tanto, la referencia B2B o el mismo periodo de 2025 sirven solo como guía.</p></div>`);
 let pk='all',net='all';
 const render=()=>{const ok=build(pk,net);
  $('nsO').innerHTML=`<table class="t r3nsg"><thead><tr><th>Objetivo</th><th>KPI primario</th><th>KPI secundario</th><th>Guía</th></tr></thead><tbody>${ok.map(({o,rows})=>{const a=rows[0],b=rows[1];return `<tr><td><span class="r3dot" style="background:${o.c}"></span><b>${o.k}</b><small>${o.obj}</small></td><td><b>${a[1]}</b><small>${a[0]}</small></td><td>${b?`<b>${b[1]}</b><small>${b[0]}</small>`:'–'}</td><td><small>${a[2]}</small></td></tr>`;}).join('')}</tbody></table>`;
  if($('nsFlow')){const ST={Descubrimiento:['Territorios de conversación','Ordenar los retos empresariales'],'Educación':['Problemas / necesidades','Desarrollar la tensión real'],Autoridad:['Contenido + educación','Ayudar a entender el problema'],'Conversión':['Discovery + Diagnóstico','Profundizar e identificar brechas'],'Evidencia / remarketing':['Soluciones FT','Recomendar lo adecuado']};const all=build(pk,'all');
   $('nsFlow').innerHTML=all.map(({o})=>{const v=ok.find(x=>x.o.k===o.k),st=ST[o.k]||[o.k,''],ns=o.k==='Conversión',r=v?v.rows[0]:null;return `<div class="r3fl${ns?' ns':''}${v?'':' off'}" style="--oc:${o.c}">${ns?'<em>North Star</em>':''}<b>${st[0]}</b><small>${st[1]}</small><span class="r3flo">${o.k}</span>${r?`<strong>${r[1]}</strong><i>${r[0]}</i>`:'<i>No aplica a esta plataforma</i>'}</div>`;}).join('<span class="r3fla">→</span>');}
  if($('nsTot')&&pk!=='all'){const i=ms.indexOf(pk);$('nsTot').textContent=i<0?'–':f0(nsVals[i]);$('nsSub').textContent=i<0?'Sin medición en '+mLL(pk):mLL(pk);}else if($('nsTot')){$('nsTot').textContent=f0(nsTot);$('nsSub').textContent=(FT?'16 de junio al '+dL(CUT):'Enero al '+dL(CUT)+' de 2026')+' · mejor mes: '+mLL(ms[nsBest])+' ('+f0(nsVals[nsBest])+')';}
  if(charts.cNs){charts.cNs.data.datasets[0].backgroundColor=ms.map(m=>pk==='all'||m===pk?(FT?COL.li:COL.ig):'#c9d2df');charts.cNs.update();}};
 window.__nsDraw=()=>{if($('cNs'))draw('cNs',barCfg(ms.map(mL),[bs('North Star',nsVals,FT?COL.li:COL.ig)],{}));
  $('nsN').onclick=e=>{const b=e.target.closest('button');if(!b)return;net=b.dataset.v;[...$('nsN').querySelectorAll('button')].forEach(x=>x.classList.toggle('on',x===b));render();};
  $('nsP').onchange=e=>{pk=e.target.value;render();};render();};
})();


/* 1c · Mundo Flete: KPI rector y framework por plataforma */
if(!FT)(function(){
 const MS=M26.filter(m=>m<=CUTM);
 const TER=[['Talento y reclutamiento',/talento|vacante|reclut|únete|empleo|trabaja con/i],['Eventos, alianzas y formación',/evento|alianza|formaci|capacit|charla|foro|congreso|feria|reconoc|certific|iso ?9001|graduaci/i],['Cultura, aniversario e institucional',/aniversario|años|navidad|feliz|día de|día del|madre|padre|independencia|celebr|año nuevo|memoria|comunicado|feriado|horario|progreso|equipo|mujer|trabajador/i],['Servicio logístico y aduanero',/log[ií]st|aduan|carga|import|export|incoterm|flete|transport|almac|embarque|mar[ií]tim|a[ée]re|consolid|hub|courier|despacho|arancel|suministro|trazab|checklist|bodega|env[ií]o|ltl|ftl|puerto|portuari|contenedor|operaci/i],['Liderazgo y crecimiento empresarial',/lideraz|crecim|empresa|estrateg|negocio|socio|decisi|planific/i]];
 const ter=c=>{for(const t of TER)if(t[1].test(c||''))return t[0];return 'Otros';};
 const posts=pk=>{const ok=m=>pk==='all'?m.startsWith('2026'):pk==='2025'?m.startsWith('2025'):m===pk;
  const a=ORGP.filter(p=>p.fmt!=='Historia'&&ok(String(p.d).slice(0,7))).map(p=>({net:p.net.toLowerCase(),t:ter(p.copy),v:p.views||0,i:p.int||0}));
  LIP.filter(p=>ok(String(p.d).slice(0,7))).forEach(p=>a.push({net:'li',t:ter(p.copy),v:p.impr||0,i:(p.react||0)+(p.com||0)+(p.rep||0)}));return a;};
 const er=a=>{const v=sum(a.map(x=>x.v));return v?sum(a.map(x=>x.i))/v*100:null;};
 const erM=(net,m)=>er(posts(m).filter(x=>x.net===net));
 {const a=posts('all'),T=TER.map(t=>t[0]),rs=[];T.forEach(t=>['fb','ig','li'].forEach(n=>{const r=a.filter(x=>x.t===t&&x.net===n);if(r.length>=3)rs.push([t,n,er(r),r.length]);}));rs.sort((x,y)=>y[2]-x[2]);const big=T.map(t=>[t,a.filter(x=>x.t===t).length]).sort((x,y)=>y[1]-x[1])[0];window.__mfTop={tot:er(a),n:a.length,best:rs[0],worst:rs[rs.length-1],big:big,bigEr:er(a.filter(x=>x.t===big[0]))};}
 add('northstar','KPI rector (North Star)','Inicio',sh(null,'KPI rector: engagement rate por territorio y plataforma','Qué pasó, qué funcionó, qué aprendimos y qué optimizamos. ER = interacciones ÷ vistas (impresiones en LinkedIn) de cada publicación orgánica.')+
 `<div class="r3nsb"><div class="r3nsv"><small>KPI rector</small><b>Engagement rate orgánico</b><span class="num" id="nsTot"></span><em id="nsSub"></em></div><div class="r3nsc"><canvas id="cNs"></canvas></div></div>
 <div class="card r3mt"><div class="r3brkc"><div class="chips"><span class="r3lbl">Territorio × plataforma</span></div><div class="r3brkp"><span class="r3lbl">Periodo</span><select id="nsP"><option value="all">Año 2026 · total</option><option value="2025">Año 2025 · total</option>${MS.slice().reverse().map(m=>`<option value="${m}">${mLL(m).replace(/^./,c=>c.toUpperCase())}</option>`).join('')}</select></div></div><div class="tw" id="nsO"></div><p class="r3legend">Territorio = tema de la publicación según su texto. Cada celda: ER y número de publicaciones. LinkedIn guarda 12 meses, así que 2025 solo tiene Facebook e Instagram.</p></div><div class="r3find" id="nsFind"></div>`);
 const render=pk=>{const a=posts(pk),nets=['fb','ig','li'],T=TER.map(t=>t[0]).concat(['Otros']);
  const cell=arr=>arr.length?`<b>${pct(er(arr))}</b><small>${f0(arr.length)} posts</small>`:'–';
  $('nsO').innerHTML=`<table class="t r3ter"><thead><tr><th>Territorio</th>${nets.map(n=>`<th>${NETN[n]}</th>`).join('')}<th>Todas</th></tr></thead><tbody>${T.map(t=>{const r=a.filter(x=>x.t===t);return r.length?`<tr><td><b>${t}</b></td>${nets.map(n=>`<td>${cell(r.filter(x=>x.net===n))}</td>`).join('')}<td>${cell(r)}</td></tr>`:'';}).join('')}<tr class="r3tot"><td><b>Total</b></td>${nets.map(n=>`<td>${cell(a.filter(x=>x.net===n))}</td>`).join('')}<td>${cell(a)}</td></tr></tbody></table>`;
  const tot=er(a);$('nsTot').textContent=pct(tot);
  const a25=pk==='all'?posts('2025'):pk==='2025'?[]:posts(pk.replace('2026','2025'));const fbig=x=>x.net!=='li',t25=er(a25.filter(fbig)),t26=er(a.filter(fbig));
  $('nsSub').innerHTML=(pk==='all'?'2026':pk==='2025'?'2025':mLL(pk))+(t25!=null&&t26!=null&&pk!=='2025'?` · Facebook + Instagram ${pct(t26)} vs ${pct(t25)} en ${pk==='all'?'2025':mLL(pk.replace('2026','2025'))}`:'');
  const rows=[];T.forEach(t=>nets.forEach(n=>{const r=a.filter(x=>x.t===t&&x.net===n);if(r.length>=3)rows.push([t,n,er(r),r.length]);}));rows.sort((x,y)=>y[2]-x[2]);
  const big=T.map(t=>[t,a.filter(x=>x.t===t).length]).sort((x,y)=>y[1]-x[1])[0];const bigEr=er(a.filter(x=>x.t===big[0]));
  const f=[];if(rows.length){const b=rows[0],w=rows[rows.length-1];
   f.push(`<b>Qué pasó:</b> el ER orgánico fue ${pct(tot)} con ${f0(a.length)} publicaciones; ${esc(big[0])} concentra ${f0(big[1])} posts (${pct(big[1]/Math.max(1,a.length)*100)}) con ${pct(bigEr)} de ER.`);
   f.push(`<b>Qué funcionó:</b> ${esc(b[0])} en ${NETN[b[1]]} (${pct(b[2])}, ${f0(b[3])} posts).`);
   f.push(`<b>Qué aprendimos:</b> ${esc(w[0])} en ${NETN[w[1]]} es lo que menos respuesta genera (${pct(w[2])}, ${f0(w[3])} posts).`);
   f.push(`<b>Qué optimizamos:</b> dar más espacio al territorio que funciona en cada red y convertir el servicio logístico en casos y datos útiles, que es donde está el volumen de publicaciones.`);}
  $('nsFind').innerHTML=f.length?`<div class="r3chips r3mt">${f.map(x=>`<div>${x.replace(/^<b>(.*?):<\/b>\s*/,(m,t)=>`<b>${t}</b>`).replace(/^./,c=>c)}</div>`).join('')}</div><p class="r3note">Solo se comparan combinaciones con 3 publicaciones o más.</p>`:'';
  if(charts.cNs){charts.cNs.data.datasets.forEach(d=>d.borderWidth=2);charts.cNs.update();}};
 window.__nsDraw=()=>{draw('cNs',barCfg(MS.map(mL),['fb','ig','li'].map(n=>({label:NETN[n],data:MS.map(m=>{const v=erM(n,m);return v==null?null:+v.toFixed(2);}),borderColor:COL[n],backgroundColor:COL[n],borderWidth:2,pointRadius:4,tension:.3,spanGaps:true})),{type:'line',pct:true}));$('nsP').onchange=e=>render(e.target.value);render('all');};

 /* framework por plataforma */
 const R25=n=>{const v=Object.values(((X.reach25||{})[B]||{})[n]||{});return v.length?sum(v)/v.length:null;};
 const P26=n=>ORGP.filter(p=>p.fmt!=='Historia'&&p.net===n&&String(p.d).startsWith('2026')),P25=n=>ORGP.filter(p=>p.fmt!=='Historia'&&p.net===n&&String(p.d).startsWith('2025'));
 const mr=(n,k,ms)=>sum(ms.map(m=>(MR[n][m]||{})[k]||0)),erp=a=>{const v=sum(a.map(x=>x.views||0));return v?sum(a.map(x=>x.int||0))/v*100:null;};
 const ssum=(a,k)=>sum(a.map(x=>x[k]||0));
 const ppd=(a,b)=>a==null||b==null?`<em class="r3d na">2025: sin dato</em>`:`<em class="r3d ${a>=b?'up':'dn'}">${a>=b?'▲ +':'▼ '}${f1(a-b)} pp vs 2025</em>`;
 const sec=(id,name,tag,color,tiles,note)=>add(id,name,'Por plataforma',sh(name,name+': '+(/B2B/.test(tag)?tag:tag.toLowerCase()),note)+`<div class="r3fw" style="--fc:${color}"><div class="kpis r3k3">${tiles}</div><div class="r3fwtag">${tag}</div></div>`);
 {const a=P26('IG'),b=P25('IG'),ra=mr('ig','reach',MS)/Math.max(1,MS.length);
  sec('pig','Instagram','Visibilidad + interés + intención',COL.ig,
   kpi('Alcance promedio mensual',f0(ra),'personas distintas por mes · 2025: '+f0(R25('ig')),COL.ig,vs25(ra,R25('ig')))+kpi('Engagement rate',pct(erp(a)),'interacciones ÷ vistas de cada post',COL.ig,ppd(erp(a),erp(b)))+kpi('Guardados + compartidos',f0(ssum(a,'sav')+ssum(a,'sh')),f0(ssum(a,'sav'))+' guardados · '+f0(ssum(a,'sh'))+' compartidos',COL.ig,vs25(ssum(a,'sav')+ssum(a,'sh'),ssum(b,'sav')+ssum(b,'sh')))
   +kpi('Reproducciones',f0(mr('ig','vo',MS)),'vistas orgánicas · 2025 desde agosto',COL.ig,vs25(mr('ig','vo',MS),mr('ig','vo',M25)))+kpi('Visitas al perfil',f0(mr('ig','vis',MS)),'2025: '+f0(mr('ig','vis',M25)),COL.ig,vs25(mr('ig','vis',MS),mr('ig','vis',M25)))+kpi('Crecimiento',f0(mr('ig','fol',MS)),'seguidores nuevos',COL.ig,vs25(mr('ig','fol',MS),mr('ig','fol',M25))),
   'Instagram mide si el contenido se ve, interesa y lleva al perfil. Datos orgánicos 2026 frente a 2025.');}
 {const a=P26('FB'),b=P25('FB'),ra=mr('fb','reach',MS)/Math.max(1,MS.length);
  sec('pfb','Facebook','Distribución + interacción','#1b3762',
   kpi('Alcance promedio mensual',f0(ra),'espectadores por mes · 2025: '+f0(R25('fb'))+' (ago – dic)',COL.fb,vs25(ra,R25('fb')))+kpi('Engagement',f0(ssum(a,'int')),'ER '+pct(erp(a))+' · 2025: '+pct(erp(b)),COL.fb,vs25(ssum(a,'int'),ssum(b,'int')))+kpi('Compartidos',f0(ssum(a,'sh')),'2025: '+f0(ssum(b,'sh')),COL.fb,vs25(ssum(a,'sh'),ssum(b,'sh')))
   +kpi('Clics',f0(mr('fb','clk',MS)),'clics en la página · 2025: '+f0(mr('fb','clk',M25)),COL.fb,vs25(mr('fb','clk',MS),mr('fb','clk',M25)))+kpi('Reproducciones',f0(mr('fb','vo',MS)),'vistas orgánicas',COL.fb,vs25(mr('fb','vo',MS),mr('fb','vo',M25)))+kpi('Crecimiento',f0(mr('fb','fol',MS)),'seguidores nuevos',COL.fb,vs25(mr('fb','fol',MS),mr('fb','fol',M25))),
   'Facebook mide cuánto se distribuye el contenido y cuánta conversación genera.');}
 {const li=k=>sum(MS.map(m=>(LIM[m]||{})[k]||0)),L=LIP.filter(p=>String(p.d).startsWith('2026')),io=li('io'),it=li('ro')+li('mo')+li('po'),ar=L.filter(p=>p.fmt==='Artículo');
  sec('pli','LinkedIn','Local B2B ≠ International','#0a66c2',
   kpi('Impresiones',f0(io),'ER '+pct(io?it/io*100:null)+' (reacciones, comentarios y reposts)',COL.li,vs25(null,null,0,'2025: LinkedIn guarda 12 meses'))+kpi('Clics',f0(li('co')),pct(io?li('co')/io*100:null)+' de las impresiones',COL.li)+kpi('Visitas de página',f0(li('pv')),f0(li('uv'))+' visitantes únicos',COL.li)
   +kpi('Crecimiento',f0(li('folOrg')),'seguidores nuevos',COL.li)+kpi('Comentarios',f0(ssum(L,'com')),'en '+f0(L.length)+' publicaciones',COL.li)+kpi('Artículos',f0(ar.length),ar.length?f0(sum(ar.map(x=>x.art||0)))+' lecturas':'no se publicaron artículos',COL.li),
   'LinkedIn separa la conversación local B2B de la de agentes internacionales. Perfiles relevantes, búsquedas y la división local vs agentes no vienen en la exportación de página: se medirán con LinkedIn Premium o etiquetas propias.');}
 sec('ptt','TikTok','Retención por hook / temática','#111',`<div class="card r3fwna"><b>Sin datos de TikTok en 2026</b><p>El framework de TikTok mide visualizaciones y alcance, tiempo promedio de visualización, tasa de finalización, engagement y compartidos, visitas al perfil y crecimiento. Se reportará cuando la cuenta tenga publicaciones.</p></div>`,'');
})();

/* 2 · Orgánico unificado */
(function(){
 const nets=FT?['fb','ig','li']:['fb','ig','li'];
 add('organico','Orgánico por red','Orgánico',sh('Orgánico','Orgánico de Facebook, Instagram y LinkedIn en un solo lugar','Primero las cifras principales de 2026 frente a 2025; debajo, el detalle por red, métrica y periodo.'+(FT?' Las barras con trama son meses con pauta activa: Meta no separa espectadores ni seguidores orgánicos de los pagados a nivel de página.':''))+
 `<div class="r3pans" id="oPan"></div><div class="card r3mt"><div class="r3ctl">
   <label>Red<select id="oNet">${nets.map(n=>`<option value="${n}">${NETN[n]}</option>`).join('')}</select></label>
   <label>Métrica<select id="oMet"></select></label>
   <label>Periodo<select id="oPer"><optgroup label="Año completo"><option value="cmp">Año 2026 vs 2025 (mes a mes)</option><option value="2026">Año 2026</option><option value="2025">Año 2025</option></optgroup><optgroup label="Por mes">${M26.concat(M25).filter(m=>m<=CUTM).sort().reverse().map(m=>`<option value="m:${m}">${mLL(m).replace(/^./,c=>c.toUpperCase())}</option>`).join('')}</optgroup></select></label>
   <label id="oMonW" hidden>Mes<select id="oMon"></select></label>
  </div>
  <div class="ch l"><canvas id="cOrg"></canvas></div><div class="r3an r3anb"><h5>Por qué se movió en los meses marcados</h5><ol class="r3marks" id="oMarks"></ol><p class="r3legend" id="oWhy"></p></div><div class="tw r3mt" id="oTbl"></div>
  <div class="r3find" id="oFind"></div>
  <details class="r3det" id="oDet"><summary>Ver visualizaciones, espectadores e interacciones juntas</summary><div class="r3sm"><div><h5>Visualizaciones</h5><div class="ch s"><canvas id="cS1"></canvas></div></div><div><h5 id="cS2h">Espectadores</h5><div class="ch s"><canvas id="cS2"></canvas></div></div><div><h5>Interacciones</h5><div class="ch s"><canvas id="cS3"></canvas></div></div></div><p class="r3note" id="oDetN"></p></details>
 </div><div class="card r3mt"><h4>Desglose del orgánico</h4><p class="sub">Por red, mes o año, 2025 y 2026.</p><div id="oB"></div></div><div class="card r3mt"><h4>Desglose de LinkedIn orgánico</h4><p class="sub">Por mes o formato de publicación.</p><div id="liB"></div></div>`);
})();

/* 3 · ER */
add('er','ER: qué mide y si funciona','Orgánico',sh('Orgánico','La tasa de interacción (ER) separada por red','El ER responde una sola pregunta: de cada 100 personas que vieron un post, ¿cuántas reaccionaron? '+(FT?'Se calcula por publicación orgánica para no mezclarlo con anuncios.':'Se calcula por publicación orgánica.'))+
 `<div class="grid r3g2"><div class="card"><h4>ER mensual por red (publicaciones orgánicas 2026)</h4><p class="sub">Facebook e Instagram: interacciones ÷ visualizaciones del post. LinkedIn: reacciones + comentarios + reposts ÷ impresiones (sin clics).</p><div class="ch"><canvas id="cEr"></canvas></div></div><div class="card" id="erTbl"></div></div><div class="r3find" id="erFind"></div>`,1);

/* 4 · Formatos */
add('formatos','Qué formato funciona','Orgánico',sh('Orgánico','Qué formato gana en cada red','Elige la red y la métrica: el ganador, cuánto rinde frente al resto y si estamos produciendo lo que funciona. Promedios por publicación orgánica de 2026.')+
 `<div class="card r3fx"><div class="r3fx-top"><div class="chips" id="fxN"></div><div class="chips alt" id="fxM"></div></div><div class="r3fx-g"><div id="fxBars"></div><div id="fxSide"></div></div></div><div class="r3find" id="fmtFind"></div>`,1);

/* 4b · Mejores horas y días */
add('horas','Mejores horas para publicar','Orgánico',sh('Orgánico','Mejores días y horas para publicar','Promedio de visualizaciones por publicación según el día y la franja horaria en que se publicó, en Facebook e Instagram.')+
 `<div class="grid r3g2"><div class="card"><h4>Por franja horaria</h4><p class="sub">Visualizaciones promedio por publicación · entre paréntesis, cuántos posts</p><div class="ch"><canvas id="cHr"></canvas></div></div><div class="card"><h4>Por día de la semana</h4><p class="sub">Visualizaciones promedio por publicación</p><div class="ch"><canvas id="cWd"></canvas></div></div></div><div class="r3find" id="hrFind"></div>`,1);

/* 5 · Creatividades orgánicas */
add('creativos','Creatividades orgánicas','Orgánico',sh('Orgánico','Creatividades orgánicas','Las 10 publicaciones más fuertes de 2026 con sus datos. Filtra por red o año y abre el resto con «Ver más».')+
 `<div class="card"><div class="chips" id="crF"></div><p class="r3cnt" id="crC"></p><div class="gal r3gal" id="crG"></div><div class="r3more" id="crM"></div></div>`);

/* 6 · Alertas */
/* alertas: solo por notificación diaria, no en el informe */

/* 7 · TikTok */
if(FT)add('tiktok','TikTok','Orgánico',sh('TikTok','TikTok orgánico 2026 frente a 2025 y al benchmark','54 videos desde junio de 2025. Vistas, interacción y los videos que mejor funcionaron.')+`<div id="ttG"></div>`);

/* 8 · Community Management */
add('cm','Community Management','Orgánico',sh('Community Management','¿Quién responde a la comunidad?','Mensajes y comentarios de 2026 en Facebook e Instagram, con la evidencia tomada de Meta Business Suite.')+`<div id="cmG"></div>`);

/* 9 · Pauta Meta */
if(FT){
 add('meta','Meta Ads','Pauta por plataforma',sh('Meta Ads','Meta Ads 2026: alcance, visitas, conversaciones y leads','Facebook e Instagram, junio al '+dL(CUT)+' de 2026. Inversión, resultados y costo por resultado de cada campaña.')+
 `<div class="kpis r3k4" id="mK"></div>
 <div class="grid r3g2 r3mt"><div class="card"><h4>Alcance e impresiones por mes</h4><p class="sub">Barras: impresiones. Línea: alcance (personas distintas que vieron un anuncio en el mes).</p><div class="ch"><canvas id="cMr"></canvas></div></div>
 <div class="card"><h4>Costo por resultado por campaña</h4><p class="sub">CPC (costo por clic en el enlace) y CPM (costo por mil impresiones) de las 8 campañas con más inversión.</p><div class="ch"><canvas id="cMc"></canvas></div></div></div>
 <div class="grid r3g2 r3mt"><div class="card"><h4>Visitas a la landing vs conversaciones, por semana</h4><p class="sub">Visitas a la página de destino y conversaciones por mensaje iniciadas desde los anuncios.</p><div class="ch"><canvas id="cMv"></canvas></div></div>
 <div class="card"><h4>Costo por lead por mes</h4><p class="sub">Meta (plataforma) y real (generate_lead de GA4 que vinieron de Meta). Escala logarítmica para que junio no aplaste el resto.</p><div class="ch"><canvas id="cCpl"></canvas></div><ol class="r3marks" id="cplMarks"></ol>${bmButton('bmB')}</div></div>${bmPanel('bmB')}
 <div class="card r3mt"><h4>Desglose de Meta Ads</h4><p class="sub">Por mes, campaña, anuncio o año. CTR = clics en el enlace ÷ impresiones. CPL = inversión ÷ leads.</p><div id="mB"></div></div><div class="r3find" id="mFind"></div>`);
 add('liads','LinkedIn Ads','Pauta por plataforma',sh('LinkedIn Ads','LinkedIn Ads 2026: a quién llegamos y qué tráfico trajo','Primera campaña en junio de 2026. Inversión, alcance, visitas al sitio y segmentos de la audiencia.')+
 `<div class="kpis r3k3" id="lK"></div>
 <div class="grid r3g2 r3mt"><div class="card"><h4>Alcance e impresiones por mes</h4><p class="sub">Barras: impresiones. Línea: alcance (miembros distintos alcanzados en el mes).</p><div class="ch"><canvas id="cLr"></canvas></div></div>
 <div class="card"><h4>Visitas a la landing por mes</h4><p class="sub">Clics que llegaron a la página de destino del sitio.</p><div class="ch"><canvas id="cLl"></canvas></div></div></div>
 <div class="grid r3g3 r3mt"><div class="card"><h4>Segmento por empresa</h4><p class="sub">Impresiones de las empresas que más vieron los anuncios.</p><div class="ch s"><canvas id="cLco"></canvas></div></div><div class="card"><h4>Segmento por industria</h4><p class="sub">Impresiones por industria del público.</p><div class="ch s"><canvas id="cLin"></canvas></div></div><div class="card"><h4>Segmento por tamaño de empresa</h4><p class="sub">Impresiones por número de empleados.</p><div class="tw" id="lSz"></div></div></div>
 <div class="grid r3g2 r3mt"><div class="card"><h4>Costo por resultado por mes</h4><p class="sub">CPC (costo por clic) y CPM (costo por mil impresiones).</p><div class="ch"><canvas id="cLc"></canvas></div></div><div class="card"><h4>Mejores anuncios</h4><p class="sub">Por clics; CTR = clics ÷ impresiones.</p><div class="tw" id="lTop"></div></div></div>
 <div class="card r3mt"><h4>Desglose de LinkedIn Ads</h4><p class="sub">Por mes, campaña, anuncio o segmento de la audiencia.</p><div id="lB"></div></div><div class="r3find" id="lFind"></div>`);
 add('ganadores','Creativos de pauta','Pauta por plataforma',sh('Pauta','Creativos de pauta','Los 10 anuncios más eficientes de Meta y LinkedIn con sus resultados. Filtra por plataforma o año y abre el resto con «Ver más».')+`<div class="card"><div class="chips" id="wF"></div><p class="r3cnt" id="wC"></p><div class="gal r3gal" id="wG"></div><div class="r3more" id="wM"></div></div>`);
}
/* MF: sin sección de pauta */

/* 10 · Sitio web */
if(FT)add('web','Sitio web (GA4)','Sitio web',sh('GA4','Sitio web: rendimiento y comportamiento','GA4 empezó a medir el 16 de junio de 2026. Datos al '+dL(CUT)+'.')+
 `<div class="kpis r3k3" id="gK"></div>
 <div class="grid r3g2 r3mt"><div class="card"><h4>Leads por mes: generate_lead y whatsapp_click</h4><p class="sub">Eventos clave de GA4: generate_lead, whatsapp_click y, en gris, pruebas internas del sitio.</p><div class="ch"><canvas id="cEl"></canvas></div></div><div class="card"><h4>De dónde vienen los leads</h4><p class="sub">generate_lead + whatsapp_click por canal de GA4 (Default Channel Group), sin pruebas internas.</p><div class="ch"><canvas id="cEc"></canvas></div></div></div>
 <div class="card r3mt"><h4>Resultados por plataforma</h4><p class="sub">Orgánico y pauta de 2026 en una sola tabla. Interacciones = las de las publicaciones orgánicas. Leads = generate_lead + whatsapp_click que GA4 atribuye a cada origen (sitio medido desde el 16 de junio).</p><div class="tw" id="eSrc"></div></div>
 <div class="grid r3g2 r3mt"><div class="card"><h4>Sesiones por canal</h4><p class="sub">Grupo de canales predeterminado de GA4, 16 jun – ${dL(CUT)}.</p><div class="ch"><canvas id="cGch"></canvas></div></div><div class="card"><h4>Usuarios por día</h4><p class="sub">Usuarios activos de cada día.</p><div class="ch"><canvas id="cGud"></canvas></div></div></div>
 <div class="grid r3g2 r3mt"><div class="card"><h4>Páginas de entrada principales</h4><p class="sub">Sesiones y eventos clave (generate_lead + whatsapp_click) por página de entrada.</p><div class="tw" id="gLp"></div></div><div class="card"><h4>Eventos principales</h4><p class="sub">Número de eventos registrados en el sitio.</p><div class="tw" id="gEv"></div></div></div>
 <div class="grid r3g2 r3mt"><div class="card"><h4>Vistas de página por mes</h4><p class="sub">Evento page_view.</p><div class="ch"><canvas id="cGpv"></canvas></div></div><div class="card"><h4>Tiempo de interacción por mes</h4><p class="sub">Segundos de interacción por usuario activo.</p><div class="ch"><canvas id="cEng"></canvas></div></div></div>
 <div class="card r3mt"><h4>Desglose del sitio</h4><p class="sub">Por mes, canal, fuente o plataforma, página de entrada o evento.</p><div id="gB"></div></div><div class="r3find" id="gFind"></div>`);

/* 12 · Recomendaciones */
add('reco','Próximos pasos','Plan',sh(null,'Próximos pasos 2027','Insight, acción e impacto esperado de cada decisión.')+`<div id="rG"></div>`);

/* 13 · Notas */
add('notas','Notas y fuentes','Plan',sh(null,'Notas y fuentes','Definiciones, cortes y origen de cada cifra.')+`<div class="card" id="nG"></div>`);

/* ---------- montar ---------- */
$('content').innerHTML=H.join('');
(function(){let h='',g='';SECS.filter(s=>!s.hide).forEach(s=>{if(s.g!==g){g=s.g;h+=`<span class="side-h">${g}</span>`;}h+=`<a class="side-a" href="#${s.id}" data-t="${s.id}"><span class="side-dot"></span><span>${s.t}</span></a>`;});
 $('side-list').insertAdjacentHTML('beforeend',h);
 $('mnav').innerHTML=SECS.filter(s=>!s.hide).map(s=>`<a href="#${s.id}" data-t="${s.id}">${s.t}</a>`).join('');})();
$('corte').textContent=dL(CUT)+' de 2026';
if(window.__nsDraw)window.__nsDraw();

/* hero */
(function(){
 const hs=[];
 if(FT){const sp=sum(metaM.map(r=>r.spend))+sum(Object.values(liaM).map(r=>r.spend));
  const gl=sum(gaM.map(m=>gsum(Object.keys(GG),m,3))),wa=sum(gaM.map(m=>gsum(Object.keys(GG),m,4)));
  const cm_=metaM.filter(r=>r.cpl),best_=cm_.slice().sort((x,y)=>x.cpl-y.cpl)[0];const worst_=cm_.slice().sort((x,y)=>y.cpl-x.cpl)[0];hs.push(['Costo por lead promedio del año',usd(sum(metaM.map(r=>r.spend))/sum(metaM.map(r=>r.leads))),'Mes más bajo: '+usd(best_.cpl)+' en '+mLL(best_.m)+'<br>Mes más alto: '+usd(worst_.cpl)+' en '+mLL(worst_.m),COL.fb],['Eventos clave del sitio',f0(gl+wa),f0(gl)+' generate_lead · '+f0(wa)+' whatsapp_click',COL.li],['Inversión en pauta 2026',usd(sp),'Meta '+usd(sum(metaM.map(r=>r.spend)))+' + LinkedIn '+usd(sum(Object.values(liaM).map(r=>r.spend))),COL.ig]);}
 else{hs.push(['Vistas orgánicas FB 2026',f0(sum(M26.map(m=>(MR.fb[m]||{}).vo))),'vs '+f0(sum(M25.map(m=>(MR.fb[m]||{}).vo)))+' en 2025',COL.fb],['Impresiones LinkedIn',f0(sum(M26.map(m=>(LIM[m]||{}).io))),'orgánicas 2026',COL.li],['Contactos por mensaje',f0(X.cm.MF.fb.contacts+X.cm.MF.ig.contacts),'Messenger + Instagram',COL.ig]);}
 const fol=sum(M26.map(m=>(MR.fb[m]||{}).fol))+sum(M26.map(m=>(MR.ig[m]||{}).fol))+sum(M26.map(m=>(LIM[m]||{}).folOrg));
 hs.push(['Seguidores nuevos 2026',f0(fol),'FB '+f0(sum(M26.map(m=>(MR.fb[m]||{}).fol)))+' + IG '+f0(sum(M26.map(m=>(MR.ig[m]||{}).fol)))+' + LinkedIn '+f0(sum(M26.map(m=>(LIM[m]||{}).folOrg))),COL.tt]);
 $('heroStats').innerHTML=hs.map(x=>`<div class="hstat" style="--c:${x[3]}"><div><small>${x[0]}</small><span>${x[2]}</span></div><b class="num">${x[1]}</b></div>`).join('');
 const hh=document.querySelector('.hero h1'),hp=document.querySelector('.hero p'),hk=document.querySelector('.hero .kick'),tg=document.querySelector('.hero .tags');
 if(hk)hk.textContent=(FT?'Consultoría empresarial · método EOS':'Logística y agencia aduanera')+' · informe anual 2026';

 const cp=document.querySelector('.cover p');if(cp)cp.textContent=FT?'Orgánico y pauta en Facebook, Instagram, LinkedIn y TikTok, Meta Ads, LinkedIn Ads y sitio web con GA4. Informe anual 2026.':'Orgánico de Facebook, Instagram y LinkedIn y atención a la comunidad. Informe anual 2026.';const cs=document.querySelector('.cover small');if(cs)cs.textContent='Informe de desempeño digital 2026';
 if(hp)hp.textContent=(FT?'Orgánico y pauta':'Orgánico de Facebook, Instagram y LinkedIn')+': resultados de 2026, comparados con 2025 donde hay dato, y una acción concreta junto a cada gráfico.';
 if(tg)tg.innerHTML=`<span class="r">2026</span><span>Facebook</span><span>Instagram</span><span>LinkedIn</span>${FT?'<span>TikTok</span><span>Meta Ads</span><span>LinkedIn Ads</span><span>GA4</span>':''}`;
})();

/* ---------- explorador orgánico ---------- */
function fillMet(){const net=$('oNet').value,list=net==='li'?METRICS.li:METRICS.meta;const cur=$('oMet').value;$('oMet').innerHTML=list.map(x=>`<option value="${x[0]}">${x[1]}</option>`).join('');if(list.some(x=>x[0]===cur))$('oMet').value=cur;
 const mons=net==='li'?M26.filter(m=>m<=CUTM):[...new Set((((DL.org||{})[B]||{})[net]||[]).map(r=>r[0].slice(0,7)))];
 const cm=$('oMon').value;$('oMon').innerHTML=mons.slice().reverse().map(m=>`<option value="${m}">${mLL(m)}</option>`).join('');if(mons.includes(cm))$('oMon').value=cm;}
function daily(net,metric,m){
 if(net==='li'){const rows=((D.li[B]||{}).daily||[]).filter(r=>r.d.slice(0,7)===m);
  const f={uo:r=>r.uo,io:r=>r.io,int:r=>r.ro+r.mo+r.po,er:r=>r.io?(r.ro+r.mo+r.po)/r.io*100:null,erli:r=>r.io?(r.co+r.ro+r.mo+r.po)/r.io*100:null,fol:r=>null,co:r=>r.co,org:r=>(r.io+r.is)?r.io/(r.io+r.is)*100:null}[metric];
  return rows.map(r=>({d:r.d,v:f(r),paid:r.is>0}));}
 const rows=(((DL.org||{})[B]||{})[net]||[]).filter(r=>r[0].slice(0,7)===m);const pd={};((DL.meta||[])).forEach(r=>{if(r[1]>0)pd[r[0]]=1;});
 const f={reach:r=>r[2],vo:r=>r[1],int:r=>r[3],er:r=>r[1]?r[3]/r[1]*100:null,fol:r=>r[6],org:r=>null,vis:r=>r[5]}[metric];
 return rows.map(r=>({d:r[0],v:f(r),paid:FT&&!!pd[r[0]]}));
}
function dayReason(net,d){
 if(net==='li'){const p=LIP.filter(x=>x.d===d).sort((a,b)=>b.impr-a.impr)[0];return p?`ese día se publicó «${esc(p.copy.slice(0,60))}…» (${p.fmt})`:'efecto de publicaciones de los días previos';}
 const ps=ORGP.filter(p=>p.net===net.toUpperCase()&&(p.d===d||p.d===prevDay(d))).sort((a,b)=>b.views-a.views)[0];
 const sp=FT?((DL.meta||[]).find(r=>r[0]===d)||[])[1]:0;
 const parts=[];if(sp>0)parts.push(`pauta activa (${usd(sp)} ese día)`);if(ps)parts.push(`${ps.d===d?'publicación del día':'publicación del día anterior'}: «${esc((ps.copy||'').slice(0,55))}» (${ps.fmt}, ${f0(ps.views)} vistas)`);
 return parts.join(' · ')||'sin publicación nueva: alcance acumulado de posts anteriores';
}
function prevDay(d){const t=new Date(d+'T12:00:00Z');t.setUTCDate(t.getUTCDate()-1);return t.toISOString().slice(0,10);}
const ACT={
 reach:'Para crecer espectadores sin pauta: 3 Reels por semana con gancho en los primeros 3 segundos y colaboraciones con clientes (cada colaboración duplica el alcance del post).',
 vo:'Publicar con constancia (mínimo 3 por semana) y reciclar los temas que ya funcionaron en formato Reel o carrusel.',
 int:'Cerrar cada post con una pregunta concreta para empresarios y responder cada comentario en menos de 1 hora: los comentarios respondidos multiplican la distribución.',
 er:'Un ER alto con pocas vistas significa que el contenido gusta pero no se distribuye: impulsar con presupuesto pequeño los posts con mejor ER.',
 fol:(FT?'Los seguidores llegan con pauta y con colaboraciones.':'Los seguidores llegan con colaboraciones, eventos y contenido del equipo.')+' Agregar un llamado a seguir en los Reels de testimonio y en los eventos.',
 org:'El % orgánico baja cuando hay pauta: no es una caída del orgánico, es que los anuncios suman muchas más vistas. Leerlo junto a las visualizaciones orgánicas.',
 vis:'Las visitas al perfil indican interés real: mantener destacadas con servicios, casos y un enlace directo a WhatsApp o al diagnóstico.',
 uo:'Para ampliar el alcance en LinkedIn: publicar desde el perfil del fundador y compartir desde la página (los perfiles personales llegan 5 a 8 veces más lejos).',
 io:'Mantener 3 publicaciones semanales y priorizar carruseles, que concentran los clics.',
 erli:'El ER oficial de LinkedIn incluye clics: sirve para ver lectura, no conversación. Leerlo junto al ER sin clics.',
 co:'Los clics vienen sobre todo de carruseles e imágenes que se abren: más carruseles con datos útiles.'
};
function renderOrg(){
 const net=$('oNet').value,met=$('oMet').value;let per=$('oPer').value,selM=null;$('oMonW').hidden=true;
 if(per.startsWith('m:')){selM=per.slice(2);const dm=net==='li'?selM>='2026-01':(((DL.org||{})[B]||{})[net]||[]).some(r=>r[0].slice(0,7)===selM);if(dm){if(![...$('oMon').options].some(o=>o.value===selM))$('oMon').insertAdjacentHTML('beforeend',`<option value="${selM}">${selM}</option>`);$('oMon').value=selM;per='d';}else per='mon';}
 const list=net==='li'?METRICS.li:METRICS.meta,mdef=list.find(x=>x[0]===met),isP=mdef[2]==='%';
 const c=COL[net];let labels,vals,paid,keys;
 let v25=null;
 if(per==='cmp'){keys=M26;labels=MES.map(x=>x[0].toUpperCase()+x.slice(1));const a=M26.map(m=>m<=CUTM?val(net,met,m):{v:null});vals=a.map(x=>x.v==null?null:+(+x.v).toFixed(2));paid=a.map(x=>x.paid);v25=M25.map(m=>{const v=val(net,met,m).v;return v==null?null:+(+v).toFixed(2);});}
 else if(per==='mon'){const pm=(m=>{const y=+m.slice(0,4),mo=+m.slice(5,7);return mo===1?(y-1)+'-12':y+'-'+String(mo-1).padStart(2,'0');})(selM),ya=(+selM.slice(0,4)-1)+selM.slice(4);keys=[ya,pm,selM];labels=[mLL(ya)+' (año anterior)',mLL(pm)+' (mes anterior)',mLL(selM)];const a=keys.map(m=>val(net,met,m));vals=a.map(x=>x.v==null?null:+(+x.v).toFixed(2));paid=a.map(x=>x.paid);}
 else if(per==='d'){const m=$('oMon').value;const rows=daily(net,met,m);labels=rows.map(r=>dL(r.d));vals=rows.map(r=>r.v==null?null:+(+r.v).toFixed(2));paid=rows.map(r=>r.paid);keys=rows.map(r=>r.d);}
 else{keys=per==='both'?M25.concat(M26):per==='2025'?M25:M26;keys=keys.filter(m=>m<=CUTM);
  if(net==='li'&&per!=='2025')keys=keys.filter(m=>m>='2026-01');
  let vv=keys.map(m=>val(net,met,m));const f1st=vv.findIndex(x=>x.v!=null);if(f1st>0){keys=keys.slice(f1st);vv=vv.slice(f1st);}labels=keys.map(mL);vals=vv.map(x=>x.v==null?null:+(+x.v).toFixed(2));paid=vv.map(x=>x.paid);}
 const sp=per==='mon'?[]:spikes(vals);
 const bg=vals.map((v,i)=>paid[i]?hatch(c):c);
 const prevM=m=>{const y=+m.slice(0,4),mo=+m.slice(5,7);return mo===1?(y-1)+'-12':y+'-'+String(mo-1).padStart(2,'0');}, yAgo=m=>(+m.slice(0,4)-1)+m.slice(4);
 const dlt=(a,b)=>a==null||b==null||!b?null:(isP?a-b:(a/b-1)*100);
 const dtx=(d,lab)=>d==null?'':` · ${d>=0?'▲ +':'▼ '}${isP?f1(d)+' pp':f1(d)+' %'} ${lab}`;
 const tip=x=>{const i=x.dataIndex;if(per==='d')return paid[i]?' (con pauta activa)':'';const m=keys[i];if(x.datasetIndex===0&&per==='cmp')return '';const cur=val(net,met,m).v;return (paid[i]?' (con pauta)':'')+dtx(dlt(cur,val(net,met,prevM(m)).v),'vs mes anterior')+dtx(dlt(cur,val(net,met,yAgo(m)).v),'vs mismo mes del año anterior');};
 const sets=per==='cmp'?[bs('2025',v25,c+'66'),bs('2026',vals,bg)]:[bs(mdef[1],vals,bg)];
 draw('cOrg',barCfg(labels,sets,{pct:isP,marks:{idx:sp,ds:per==='cmp'?1:0},tipX:tip}));
 if(per==='d'){$('oTbl').innerHTML='';}else{const ks=per==='cmp'?M26.filter(m=>m<=CUTM):per==='mon'?[selM]:keys;
  $('oTbl').innerHTML=`<table class="t r3ct"><thead><tr><th>Mes</th>${per==='cmp'||per==='both'?'<th class="n">2025</th>':''}<th class="n">${per==='2025'?'2025':'2026'}</th><th class="n">vs mes anterior</th><th class="n">vs mismo mes año anterior</th></tr></thead><tbody>${ks.filter(m=>per==='both'?m>='2026':true).map(m=>{const cur=val(net,met,m).v,pv=val(net,met,prevM(m)).v,ya=val(net,met,yAgo(m)).v;const ch=d=>d==null?'–':`<span class="${d>=0?'r3up':'r3dn'}">${d>=0?'▲ +':'▼ '}${isP?f1(d)+' pp':f1(d)+' %'}</span>`;const fv=v=>v==null?'n/d':isP?pct(v):f0(v);return `<tr><td>${mLL(m)}${m===CUTM?' *':''}</td>${per==='cmp'||per==='both'?`<td class="n">${fv(ya)}</td>`:''}<td class="n"><b>${fv(cur)}</b></td><td class="n">${ch(dlt(cur,pv))}</td><td class="n">${ch(dlt(cur,ya))}</td></tr>`;}).join('')}</tbody></table><p class="r3legend"><b>*</b> ${mLL(CUTM).replace(/^./,c=>c.toUpperCase())} va del 1 al ${+CUT.slice(8,10)}: el mes todavía no termina, por eso su cifra es menor. <b>n/d</b> = la plataforma no entrega ese dato para ese mes.</p>`;}
 {const w=$('oWhy');if(w)w.innerHTML=FT&&net!=='li'?'<b>Cómo leerlo:</b> la creatividad es la publicación que más aportó; la pauta indica la inversión en Meta del mes (quien ve un anuncio entra a la página y también ve publicaciones orgánicas, por eso las vistas orgánicas suben cuando hay pauta); la frecuencia compara cuántas publicaciones hubo frente a un mes normal.':'<b>Cómo leerlo:</b> la creatividad es la publicación que más aportó y la frecuencia compara cuántas publicaciones hubo frente a un mes normal.';}
 $('oMarks').innerHTML=sp.map((i,k)=>`<li><b class="r3mk">${k+1} · ${labels[i]}</b>${per==='d'?dayReason(net,keys[i]):reason(net,met,keys[i])}.</li>`).join('')||(per==='mon'?'':'<li>Sin alzas atípicas en este periodo: el comportamiento es estable.</li>');
 // hallazgo
 const nz=vals.map((v,i)=>[v,keys[i]]).filter(x=>x[0]!=null);
 let txt=[];
 if(net==='li'&&per!=='2026'&&per!=='d')txt.push(esc(X.li.historyNote));
 if(per==='mon'){const [ya,pm,cm]=vals;const d=(x,y)=>x==null||y==null||!y?null:(isP?x-y:(x/y-1)*100);const f=v=>v==null?'n/d':isP?pct(v):f0(v);const dd=v=>v==null?'sin comparación':`${v>=0?'+':''}${isP?f1(v)+' pp':f1(v)+' %'}`;txt.push(`<b>${mLL(selM).replace(/^./,c=>c.toUpperCase())}:</b> ${f(cm)} (${dd(d(cm,pm))} vs mes anterior; ${dd(d(cm,ya))} vs el mismo mes del año anterior).`);txt.push(`<b>Por qué:</b> ${reason(net,met,selM)}.`);}
 if(net==='li'&&per==='2025'){}
 else if(nz.length){
  const best=nz.slice().sort((a,b)=>b[0]-a[0])[0],last=nz[nz.length-1];
  if(per==='mon'){}else if(per!=='d'){const kk=per==='cmp'?M25.concat(M26.filter(m=>m<=CUTM)):keys;const y25=kk.filter(m=>m<'2026').map(m=>val(net,met,m).v).filter(v=>v!=null),y26=kk.filter(m=>m>='2026').map(m=>val(net,met,m).v).filter(v=>v!=null);
   if((per==='both'||per==='cmp')&&y25.length&&y26.length){const a=isP?y25.reduce((s,x)=>s+x,0)/y25.length:sum(y25),b=isP?y26.reduce((s,x)=>s+x,0)/y26.length:sum(y26);
    {const dd=isP?b-a:(a?(b/a-1)*100:null);const u=mdef[2]==='%'?'':' '+mdef[2];txt.push(isP?`<b>Comparación anual:</b> En 2026 ${NETN[net]} promedió ${pct(b)} de ${mdef[1].toLowerCase()}, frente a ${pct(a)} en 2025 (${dd>=0?'+':''}${f1(dd)} puntos).`:`<b>Comparación anual:</b> En 2026 ${NETN[net]} sumó ${f0(b)}${u}, ${dd==null?'':dd>=0?`un ${f1(dd)} % más`:`un ${f1(-dd)} % menos`} que en 2025 (${f0(a)}${u}).`);}}
   txt.push(`<b>Mejor mes:</b> ${mLL(best[1]).replace(/^./,c=>c.toUpperCase())}, con ${isP?pct(best[0]):f0(best[0])}. <b>Último mes:</b> ${mLL(last[1]).replace(/^./,c=>c.toUpperCase())}, con ${isP?pct(last[0]):f0(last[0])}${CUTM===last[1]?` (mes en curso, datos al ${dL(CUT)})`:''}.`);}
  else txt.push(`<b>Mejor día:</b> ${dL(best[1])} con ${isP?pct(best[0]):f0(best[0])}.`);
 }
 if(net==='ig'&&per!=='2026'&&['vo','int','er'].includes(met))txt.push('Instagram 2025: Meta solo conserva vistas e interacciones desde agosto de 2025.');
 if(net==='fb'&&met==='reach'&&per!=='2026')txt.push('Facebook 2025: Meta no entrega espectadores para 2025; solo visualizaciones, interacciones, visitas y seguidores.');
 if(net==='ig'&&met==='reach'&&per!=='2026')txt.push('Instagram 2025: el alcance es la suma de los alcances diarios (no personas únicas).');
 $('oFind').innerHTML=`<div class="find"><h4>Hallazgo y qué hacer</h4><ul>${txt.map(x=>`<li>${x}</li>`).join('')}<li><b>Qué hacer:</b> ${ACT[met]||''}</li></ul></div>`;
 // small multiples
 const sm=[['vo','io'],['reach','uo'],['int','int']].map(p=>net==='li'?p[1]:p[0]);
 const ks=per==='cmp'?M26.filter(m=>m<=CUTM):keys;const lb2=per==='cmp'||per==='mon'?ks.map(mL):labels;
 sm.forEach((mm,j)=>{let v;if(per==='d')v=daily(net,mm,$('oMon').value).map(r=>r.v);else v=ks.map(m=>val(net,mm,m).v);draw('cS'+(j+1),barCfg(lb2,[bs(mm,v,c)],{}));});
 $('cS2h').textContent=net==='li'?'Alcance (únicas)':net==='fb'?'Espectadores':'Alcance';
 $('oDetN').textContent=net==='li'?'LinkedIn: impresiones orgánicas, alcance único e interacciones (sin clics).':'Visualizaciones orgánicas; espectadores o alcance de la página (incluye anuncios en meses con pauta); interacciones de publicaciones orgánicas en 2026 y de la página en 2025.';
}
$('oNet').onchange=()=>{fillMet();renderOrg();};$('oMet').onchange=renderOrg;$('oPer').onchange=renderOrg;
fillMet();$('oMet').value='vo';renderOrg();
/* paneles principales del orgánico */
(function(){
 const has=m=>m<=CUTM, k26=M26.filter(has);
 const s=(net,k,ms)=>sum(ms.map(m=>(MR[net][m]||{})[k]||0));
 const avg=a=>{a=a.filter(x=>x!=null&&x>0);return a.length?sum(a)/a.length:null;};
 const ch=(a,b,pp)=>a==null||b==null||!b?'':`<em class="${(pp?a-b:a/b-1)>=0?'up':'dn'}">${(pp?a-b:a/b-1)>=0?'▲ +':'▼ '}${pp?f1(a-b)+' pp':f1((a/b-1)*100)+' %'} vs 2025</em>`;
 const tile=(l,v,sub,dl)=>`<div class="r3t"><small>${l}</small><b class="num">${v}</b>${dl||''}<span>${sub||''}</span></div>`;
 const pan=(net,title,sub,tiles)=>`<div class="r3pan" style="--pc:${COL[net]}"><div class="r3pan-h"><b>${title}</b><span>${sub}</span></div><div class="r3pan-g">${tiles}</div></div>`;
 const r25=net=>{const o=((X.reach25||{})[B]||{})[net]||{};const v=Object.values(o);return v.length?sum(v)/v.length:null;},r25n=net=>Object.keys((((X.reach25||{})[B]||{})[net])||{}).length;
 const meta=net=>{const vo26=s(net,'vo',k26),vo25=s(net,'vo',M25),vt26=s(net,'vt',k26),vt25=s(net,'vt',M25);const pa=postAgg(net);const er=pa.views?pa.int/pa.views*100:null;const P5=ORGP.filter(p=>p.net===net.toUpperCase()&&p.fmt!=='Historia'&&String(p.d).startsWith('2025')),i25=sum(P5.map(p=>p.int||0)),v25=sum(P5.map(p=>p.views||0)),er25=v25?i25/v25*100:null;
  const ig=net==='ig',rch=avg(k26.map(m=>(MR[net][m]||{}).reach));return tile(ig?'Espectadores promedio por mes (alcance)':'Espectadores promedio por mes',f0(rch),'2025: '+f0(r25(net))+' por mes'+(ig?'':' (ago – dic)')+(FT?' · incluye anuncios en meses con pauta':''),ch(rch,r25(net)))+tile('Visualizaciones orgánicas',f0(vo26),ig?'2025 solo desde agosto':'enero – diciembre',ch(vo26,vo25))+tile('Interacciones',f0(pa.int),'en publicaciones orgánicas · 2025: '+f0(i25),ch(pa.int,i25))+tile('ER por publicación',pct(er),'interacciones ÷ vistas · 2025: '+pct(er25),ch(er,er25,1))+tile('Seguidores nuevos',f0(s(net,'fol',k26)),ig?'sin comparativo: Meta solo guarda seguidores de Instagram desde el 19 dic 2025':'',ig?'':ch(s(net,'fol',k26),s(net,'fol',M25)))+(FT?tile('% orgánico de las vistas',pct(vt26?vo26/vt26*100:null),'el resto viene de anuncios',ch(vt26?vo26/vt26*100:null,vt25?vo25/vt25*100:null,1)):'')+tile('Visitas al perfil',f0(s(net,'vis',k26)),'',ch(s(net,'vis',k26),s(net,'vis',M25)));};
 const H1=k26.filter(m=>m<='2026-06'),H2=k26.filter(m=>m>'2026-06');const ls=(f,ms)=>sum(ms.map(m=>LIM[m]?f(LIM[m]):0));const h=(a,b)=>!b?'':`<em class="${a>=b?'up':'dn'}">${a>=b?'▲ +':'▼ '}${f1((a/b-1)*100)} % 2.º sem.</em>`;
 const it=r=>(r.ro||0)+(r.mo||0)+(r.po||0);const io=ls(r=>r.io||0,k26),inn=ls(it,k26);
 const li=tile('Alcance promedio por mes',f0(avg(k26.map(m=>(LIM[m]||{}).uo))),'impresiones únicas (personas distintas)')+tile('Impresiones orgánicas',f0(io),'veces que se mostró el contenido')+tile('Interacciones',f0(inn),'reacciones, comentarios y reposts')+tile('ER sin clics',pct(io?inn/io*100:null),'benchmark B2B: 3.2 %')+tile('Seguidores nuevos',f0(ls(r=>r.folOrg||0,k26)),'orgánicos')+tile('Clics orgánicos',f0(ls(r=>r.co||0,k26)),'carruseles, imágenes y enlaces');
 $('oPan').innerHTML=pan('fb','Facebook','Orgánico 2026',meta('fb'))+pan('ig','Instagram','Orgánico 2026',meta('ig'))+pan('li','LinkedIn','Orgánico 2026 · sin comparativo: LinkedIn guarda solo 12 meses',li);
})();

/* ---------- ER ---------- */
(function(){
 const ms=M26.filter(m=>m<=CUTM);
 const erFor=net=>ms.map(m=>{const v=val(net,'er',m).v;return v==null?null:+v.toFixed(2);});
 const sets=['fb','ig','li'].map(n=>({label:NETN[n],data:erFor(n),borderColor:COL[n],backgroundColor:COL[n],borderWidth:2,pointRadius:4,pointHoverRadius:6,tension:.25,spanGaps:true}));
 draw('cEr',Object.assign(barCfg(ms.map(mL),sets,{pct:true,type:'line'})));
 {const it=[],marks=[];['ig','fb','li'].forEach((n,di)=>{const d=erFor(n),nz=d.filter(v=>v!=null),md=med(nz)||0;d.forEach((v,i)=>{if(v!=null&&md&&v>=md*1.4&&v===Math.max(...nz))marks.push([i,n,v,md]);});});
  marks.sort((a,b)=>a[0]-b[0]).forEach(([i,n,v,md])=>{const m=ms[i];let t;if(n==='li'){const p=LIP.filter(x=>x.d.slice(0,7)===m&&x.impr>=50).sort((a,b)=>(b.react+b.com+b.rep)/b.impr-(a.react+a.com+a.rep)/a.impr)[0],cnt=LIP.filter(x=>x.d.slice(0,7)===m).length;t=p?`la publicación «${esc((p.copy||'').slice(0,60).replace(/\s+\S*$/,''))}…» (${p.fmt==='Documento'?'Carrusel':p.fmt}) logró ${pct((p.react+p.com+p.rep)/p.impr*100)} con ${f0(p.impr)} impresiones; hubo ${cnt} publicaciones`:'';}
   else{const ps=postsOf(n,m),p=ps.filter(x=>(x.views||0)>=50).sort((a,b)=>(b.int/b.views)-(a.int/a.views))[0],vw=sum(ps.map(x=>x.views||0));t=p?`«${esc((p.copy||'').replace(/…$/,'').slice(0,60))}…» (${p.fmt}) logró ${pct(p.int/p.views*100)} de interacción con ${f0(p.views)} vistas; además el mes tuvo ${ps.length} publicaciones y ${f0(vw)} vistas orgánicas${vw<sum(ms.map(x=>sum(postsOf(n,x).map(y=>y.views||0))))/ms.length?', menos que un mes promedio: con menos vistas, cada interacción pesa más en la tasa':''}`:'';}
   it.push(`<b>${NETN[n]} en ${mLL(m)}: ${pct(v)}</b>, su mes más alto del año. ${t||'La exportación de LinkedIn todavía no trae el detalle por publicación de este mes; el alza viene de las interacciones de página registradas en el mes'}.`);});
  charts.cEr&&(charts.__erMarks=marks);
  explain('cEr',[],it,`la tasa de interacción sube cuando una publicación conecta mucho con poca audiencia o cuando el mes tiene menos vistas. Los picos se explican por la pieza que más respondió ese mes.`);}
 const avg=n=>{const p=n==='li'?LIP.filter(x=>x.d>='2026'):postsOf(n);const int=n==='li'?sum(p.map(x=>x.react+x.com+x.rep)):sum(p.map(x=>x.int)),v=n==='li'?sum(p.map(x=>x.impr)):sum(p.map(x=>x.views));return v?int/v*100:null;};
 const liOff=(()=>{const p=LIP;const v=sum(p.map(x=>x.impr));return v?sum(p.map(x=>x.clk+x.react+x.com+x.rep))/v*100:null;})();
 const bm={fb:B2B.erFb,ig:B2B.erIg,li:B2B.erLi};
 {const yr=y=>{const P=n=>ORGP.filter(p=>p.net===n.toUpperCase()&&p.fmt!=='Historia'&&String(p.d).startsWith(y)&&(p.views||0)>0),e=a=>{const v=sum(a.map(x=>x.views||0));return v?sum(a.map(x=>x.int||0))/v*100:null;};const L=LIP.filter(x=>String(x.d).startsWith(y)),lv=sum(L.map(x=>x.impr));const TA=((window.TT||{}).all||[]).filter(v=>v.d.startsWith(y)),tv=sum(TA.map(v=>v.views));
   return [['Facebook',e(P('fb')),B2B.erFb,COL.fb],['Instagram',e(P('ig')),B2B.erIg,COL.ig],['LinkedIn',lv?sum(L.map(x=>x.react+x.com+x.rep))/lv*100:null,B2B.erLi,COL.li]].concat(FT&&TA.length?[['TikTok',tv?sum(TA.map(v=>v.likes+v.com+v.shares+v.saves))/tv*100:null,B2B.ttB2B,COL.tt]]:[]);};
  const draw_=y=>{const R=yr(y),mx=Math.max(4,...R.map(r=>Math.max(r[1]||0,r[2]||0)))*1.15;
   $('erB').innerHTML=R.map(r=>`<div class="r3bm2"><b>${r[0]}</b><div class="r3bm2t"><i style="width:${r[1]==null?0:(r[1]/mx*100).toFixed(1)}%;background:${r[3]}"></i><u style="left:${(r[2]/mx*100).toFixed(1)}%" title="Benchmark ${pct(r[2])}"></u></div><span>${r[1]==null?'sin dato':pct(r[1])}</span><em>benchmark ${pct(r[2])}</em></div>`).join('');
   const ok=R.filter(r=>r[1]!=null&&r[1]>=r[2]).map(r=>r[0]),lo=R.filter(r=>r[1]!=null&&r[1]<r[2]);
   $('erBt').innerHTML=`De acuerdo al benchmark, en ${y} ${ok.length?`${ok.join(' y ')} ${ok.length>1?'superan':'supera'} la tasa de interacción de su red`:'ninguna red supera la tasa de interacción de referencia'}${lo.length?`; ${lo.map(r=>`${r[0]} está a ${f1(r[2]-r[1])} puntos`).join(', ')} de alcanzarla`:''}.`;};
  $('erTbl').innerHTML=`<h4>Tasa de interacción frente al benchmark</h4><div class="chips" id="erY">${['2026','2025'].map((y,k)=>`<button data-v="${y}" class="${k?'':'on'}">${y}</button>`).join('')}</div><div id="erB" class="r3mt"></div><p class="r3cnt" id="erBt"></p><p class="r3note">Barra: tasa de interacción por publicación orgánica. Línea vertical: benchmark de servicios profesionales (Hootsuite 2026: Facebook 1.5 %, Instagram 3.7 %, LinkedIn 3.2 %) y de videos de marcas B2B en TikTok (Dash Hudson: 2.4 %). LinkedIn no tiene 2025: la plataforma guarda 12 meses.</p><div id="erReg" class="r3mt"></div>`;
  $('erY').onclick=e=>{const b=e.target.closest('button');if(!b)return;[...$('erY').querySelectorAll('button')].forEach(x=>x.classList.toggle('on',x===b));draw_(b.dataset.v);};draw_('2026');}
 {const P=(n,y)=>ORGP.filter(p=>p.net===n.toUpperCase()&&p.fmt!=='Historia'&&String(p.d).startsWith(y)&&(p.views||0)>0),e=a=>{const v=sum(a.map(x=>x.views||0));return v?sum(a.map(x=>x.int||0))/v*100:null;};
  const TA=(window.TT||{}).all||[],te=y=>{const a=TA.filter(v=>v.d.startsWith(y)),vv=sum(a.map(v=>v.views));return vv?sum(a.map(v=>v.likes+v.com+v.shares+v.saves))/vv*100:null;};
  const R=[['Facebook',e(P('fb','2025')),e(P('fb','2026')),0.5,'0.5 %–0.9 %','estable a la baja (−21.5 % en el año)'],['Instagram',e(P('ig','2025')),e(P('ig','2026')),2.4,'2.4 %','al alza (de 1.5 % en ago 2025 a 2.4 %)']];
  if(FT&&TA.length)R.push(['TikTok',te('2025'),te('2026'),null,'sin dato por vistas','a la baja (−33.9 % en el año)']);
  const st=(y5,y6,rg)=>{const up=y5!=null&&y6!=null?y6>=y5:null,ab=rg!=null&&y6!=null?y6>=rg:null;const t1=ab==null?'':ab?'en o por encima de la región':'por debajo de la región',t2=up==null?'':ab==null?(up?'creciendo':'bajando, en línea con la región'):(up?'y creciendo':'y bajando');const good=(ab!==false)&&(up!==false);return `<span class="r3b ${good?'ok':ab===false&&up===false?'no':'na'}">${(t1+' '+t2).trim().replace(/^./,c=>c.toUpperCase())||'Sin comparación'}</span>`;};
  $('erReg').innerHTML=`<h4>¿Cómo estamos frente a la región?</h4><p class="sub">ER orgánico por publicación (interacciones ÷ vistas) de 2025 y 2026, frente a la mediana de marcas en Latinoamérica.</p><div class="tw"><table class="t"><thead><tr><th>Red</th><th>2025</th><th>2026</th><th>Cambio</th><th>Región 2026</th><th>Tendencia de la región</th><th>Estado</th></tr></thead><tbody>${R.map(r=>`<tr><td><b>${r[0]}</b></td><td>${pct(r[1])}</td><td><b>${pct(r[2])}</b></td><td>${r[1]!=null&&r[2]!=null?`<span class="${r[2]>=r[1]?'r3up':'r3dn'}">${r[2]>=r[1]?'▲ +':'▼ '}${f1(r[2]-r[1])} pp</span>`:'–'}</td><td>${r[4]}</td><td>${r[5]}</td><td>${st(r[1],r[2],r[3])}</td></tr>`).join('')}<tr><td><b>LinkedIn</b></td><td>–</td><td><b>${pct(avg('li'))}</b></td><td>–</td><td>sin referencia regional</td><td>–</td><td><span class="r3b na">Solo referencia B2B (3.2 %)</span></td></tr></tbody></table></div>
  <p class="r3note">Región: medianas de marcas en Latinoamérica medidas por impresiones, Emplifi, informes del tercer trimestre de 2026 (Instagram hasta 2.4 %, Facebook entre 0.5 % y 0.9 %). Tendencias: Socialinsider, Latinoamérica nov 2025 – nov 2026 (Facebook −21.5 %, TikTok −33.9 %, Instagram estable) y Emplifi (Instagram al alza). LinkedIn no tiene referencia regional publicada; TikTok regional se mide por seguidores y no es comparable en nivel.</p>`;
  const fb=R[0],ig=R[1];window.__erReg=`<li><b>Frente a la región:</b> Facebook ${pct(fb[2])} ${fb[2]>=0.5?'está dentro':'está por debajo'} del rango regional (0.5 %–0.9 %) e Instagram ${pct(ig[2])} ${ig[2]>=2.4?'supera':'queda por debajo de'} la mediana de 2.4 %. ${ig[1]!=null&&ig[2]<ig[1]?'Instagram baja mientras la región sube: es la red que más atención necesita.':ig[1]!=null?'Instagram crece al mismo ritmo que la región.':''}</li>`;}
 const a={fb:avg('fb'),ig:avg('ig'),li:avg('li')};const best=Object.entries(a).sort((x,y)=>(y[1]||0)-(x[1]||0))[0];
 $('erFind').innerHTML=`<div class="find"><h4>¿Funciona el ER? Por qué y para qué</h4><ul>${window.__erReg||''}
  <li><b>Sí funciona, medido por publicación.</b> ${FT?'El ER mensual de página mezcla interacciones de anuncios con vistas orgánicas y llega a valores imposibles (más de 100 %). Por eso aquí se calcula por post orgánico.':'Se calcula con las interacciones y vistas de cada post, que es la forma comparable entre redes.'}</li>
  <li><b>${NETN[best[0]]} tiene el ER más alto (${pct(best[1])}):</b> es la red donde el contenido genera más respuesta por cada persona que lo ve.</li>
  <li><b>ER alto no es crecimiento:</b> un post con 6 % de ER y 150 vistas aporta menos que uno con 2 % y 3,000 vistas. El ER dice qué contenido repetir; las vistas dicen cuánto se distribuyó.</li>
  <li><b>Para qué usarlo:</b> elegir cada mes los 2 posts con mejor ER y ${FT?'convertirlos en anuncio o en Reel':'repetir su tema y formato'}; dejar de producir los formatos que quedan bajo la referencia dos meses seguidos.</li></ul></div>`;
})();

/* ---------- Formatos ---------- */
(function(){
 const norm=f=>/reel/i.test(f)?'Reel':/carrusel|multimedia/i.test(f)?'Carrusel':/video/i.test(f)?'Video':'Imagen';
 const LN={Documento:'Carrusel',Artículo:'Artículo enlazado',Video:'Video',Imagen:'Imagen'};
 const DATA={};
 ['fb','ig'].forEach(n=>{const g={};postsOf(n).forEach(p=>{const k=norm(p.fmt);(g[k]=g[k]||[]).push(p);});
  const tot=sum(postsOf(n).map(x=>x.views)),np=postsOf(n).length;
  DATA[n]=Object.entries(g).filter(([k,a])=>a.length>=3).map(([k,a])=>({k,n:a.length,share:a.length/np*100,vshare:sum(a.map(x=>x.views))/Math.max(1,tot)*100,v:sum(a.map(x=>x.views))/a.length,er:sum(a.map(x=>x.int))/Math.max(1,sum(a.map(x=>x.views)))*100,ss:sum(a.map(x=>(x.sh||0)+(x.sav||0)))/a.length}));});
 {const g={};LIP.filter(p=>LN[p.fmt]).forEach(p=>{(g[p.fmt]=g[p.fmt]||[]).push(p);});const tc=sum(LIP.map(x=>x.clk)),np=LIP.length;
  DATA.li=Object.entries(g).filter(([k,a])=>a.length>=2).map(([k,a])=>({k:LN[k],raw:k,n:a.length,share:a.length/np*100,vshare:sum(a.map(x=>x.clk))/Math.max(1,tc)*100,c:sum(a.map(x=>x.clk))/a.length,i:sum(a.map(x=>x.impr))/a.length,er:sum(a.map(x=>x.react+x.com+x.rep))/Math.max(1,sum(a.map(x=>x.impr)))*100,art:a.some(x=>x.art!=null)?sum(a.map(x=>x.art||0))/a.length:null,vid:a.some(x=>x.vid!=null)?sum(a.map(x=>x.vid||0))/a.length:null}));}
 const MET={meta:[['v','Vistas por post',f0],['er','ER',pct],['ss','Compartidos + guardados',f1]],li:[['c','Clics por post',f0],['i','Impresiones por post',f0],['er','ER sin clics',pct]]};
 const EXPL={v:'visualizaciones promedio que logra cada publicación de ese formato',er:'interacciones ÷ visualizaciones (impresiones en LinkedIn)',ss:'veces que se compartió o guardó, promedio por post: la señal de que el contenido sirve',c:'clics promedio por post: en un carrusel, cada clic es alguien que lo abre o pasa de lámina',i:'impresiones promedio por post'};
 let fn='fb',fm='v';
 const chip=(g,v,t,on)=>`<button data-g="${g}" data-v="${v}" class="${on?'on':''}">${t}</button>`;
 const nets=['fb','ig','li'];
 $('fxN').innerHTML=nets.map(n=>chip('n',n,NETN[n],n===fn)).join('');
 const col={fb:COL.fb,ig:COL.ig,li:COL.li};
 function render(){
  const rows=DATA[fn]||[];const ms=MET[fn==='li'?'li':'meta'];if(!ms.some(m=>m[0]===fm))fm=ms[0][0];
  $('fxM').innerHTML=ms.map(m=>chip('m',m[0],m[1],m[0]===fm)).join('');
  const fmtv=ms.find(m=>m[0]===fm)[2];
  const sr=rows.slice().sort((a,b)=>b[fm]-a[fm]);const max=Math.max(...sr.map(r=>r[fm]),1e-9);const w=sr[0],l=sr[sr.length-1];
  $('fxBars').innerHTML=`<p class="sub">${ms.find(m=>m[0]===fm)[1]}: ${EXPL[fm]}.</p>`+sr.map((r,i)=>`<div class="r3fxr${i===0?' win':''}"><div class="r3fxl"><b>${r.k}</b><span>${r.n} posts</span></div><div class="r3fxb"><i style="width:${Math.max(4,r[fm]/max*100)}%;--c:${col[fn]}"></i></div><div class="r3fxv">${fmtv(r[fm])}</div></div>`).join('');
  $('fxBars').innerHTML+=`<div class="tw r3mt"><table class="t r3fxt"><thead><tr><th>Formato</th><th>Posts</th>${ms.map(m=>`<th>${m[1]}</th>`).join('')}<th>% de ${fn==='li'?'los clics':'las vistas'}</th></tr></thead><tbody>${sr.map(r=>`<tr${r===sr[0]?' class="r3w"':''}><td><b>${r.k}</b></td><td>${f0(r.n)}</td>${ms.map(m=>`<td${m[0]===fm?' class="r3sel"':''}>${m[2](r[m[0]])}</td>`).join('')}<td>${f0(r.vshare)} %</td></tr>`).join('')}</tbody></table></div><p class="r3legend">Todas las métricas por formato en ${NETN[fn]}, 2026. La columna resaltada es la métrica elegida arriba.</p>`;
  const x=l&&l[fm]>0?w[fm]/l[fm]:null;
  const mix=`<div class="r3mix"><small>¿Producimos lo que funciona?</small>${sr.map(r=>`<div class="r3mixr"><span>${r.k}</span><div class="r3mixb"><i class="a" style="width:${r.share}%"></i></div><em>${f0(r.share)} % de los posts</em><div class="r3mixb"><i class="b" style="width:${r.vshare}%;--c:${col[fn]}"></i></div><em>${f0(r.vshare)} % de ${fn==='li'?'los clics':'las vistas'}</em></div>`).join('')}</div>`;
  $('fxSide').innerHTML=w?`<div class="r3win" style="--c:${col[fn]}"><small>Ganador en ${NETN[fn]}</small><b>${w.k}</b><span class="big">${fmtv(w[fm])}</span><span>${x&&x>=1.15?`${f1(x)} veces lo que logra ${l.k.toLowerCase()}`:'Diferencia pequeña entre formatos'}</span></div>${mix}`:'';
  // hallazgo dinámico
  const byV=rows.slice().sort((a,b)=>(b[fn==='li'?'c':'v'])-(a[fn==='li'?'c':'v']));const top=byV[0],low=byV[byV.length-1];const k=fn==='li'?'c':'v';
  const most=rows.slice().sort((a,b)=>b.n-a.n)[0];const li=[];
  if(fn==='li'){const doc=rows.find(r=>r.raw==='Documento'),art=rows.find(r=>r.raw==='Artículo'),vid=rows.find(r=>r.raw==='Video'),img=rows.find(r=>r.raw==='Imagen');
   if(doc&&img){const rr=doc.c/Math.max(1,img.c);li.push(`<b>${rr>=1.15?'El carrusel es el formato que se lee':'El carrusel y la imagen empatan en clics'}:</b> ${f0(doc.c)} clics por post frente a ${f0(img.c)} de una imagen${rr>=1.15?` (${f1(rr)} veces más)`:''}. En un carrusel cada clic es una persona que lo abre o pasa de lámina, así que es la mejor señal de lectura que da LinkedIn; la plataforma no informa descargas a las páginas de empresa.`);}
   if(doc)li.push(`<b>Pero se usa poco:</b> los carruseles son el ${f0(doc.share)} % de las publicaciones y generan el ${f0(doc.vshare)} % de todos los clics.`);
   if(art)li.push(`<b>El artículo enlazado casi no se abre:</b> ${f0(art.art)} lecturas por artículo en promedio (${art.n} publicados). Conviene convertir ese contenido en un carrusel de 6 a 8 láminas y dejar el enlace en el primer comentario.`);
   if(vid&&vid.vid)li.push(`<b>Video:</b> ${f0(vid.vid)} reproducciones por post. Sirve para testimonios de menos de 60 s con subtítulos.`);}
  else{li.push(`<b>${top.k} gana en ${NETN[fn]}:</b> ${f0(top.v)} vistas por post frente a ${f0(low.v)} de ${low.k.toLowerCase()} (${f1(top.v/Math.max(1,low.v))} veces más), con ER de ${pct(top.er)}.`);
   if(most&&most!==top)li.push(`<b>El formato que más publicamos no es el que más rinde:</b> ${most.k.toLowerCase()} es el ${f0(most.share)} % de los posts y aporta el ${f0(most.vshare)} % de las vistas; ${top.k.toLowerCase()} es el ${f0(top.share)} % de los posts y aporta el ${f0(top.vshare)} %.`);
   else li.push(`<b>La producción va en la dirección correcta:</b> ${top.k.toLowerCase()} es a la vez el formato más publicado (${f0(top.share)} % de los posts) y el que más vistas aporta (${f0(top.vshare)} %).`);
   const bs=rows.slice().sort((a,b)=>b.ss-a.ss)[0];if(bs)li.push(`<b>Lo que se guarda y se comparte:</b> ${bs.k.toLowerCase()} con ${f1(bs.ss)} por post. Guardar y compartir pesa más en el algoritmo que un "me gusta".`);}
  li.push(`<b>Qué hacer:</b> ${fn==='li'?'publicar al menos 2 carruseles al mes con contenido práctico (guías, checklists, casos) y medir clics por carrusel.':`subir ${top.k.toLowerCase()} a por lo menos el 50 % de la parrilla de ${NETN[fn]} y bajar ${low.k.toLowerCase()} a piezas de apoyo.`}`);
  $('fmtFind').innerHTML=`<div class="find"><h4>Hallazgo y qué hacer · ${NETN[fn]}</h4><ul>${li.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
 }
 const h=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.g==='n'){fn=b.dataset.v;[...$('fxN').children].forEach(x=>x.classList.toggle('on',x===b));}else fm=b.dataset.v;render();};
 $('fxN').onclick=h;$('fxM').onclick=h;render();
})();

/* ---------- Horas ---------- */
(function(){const H=(X.hours||{})[B];if(!H||!$('cHr'))return;
 const HB=['6–9','9–12','12–14','14–17','17–20','20–24'],WD=['lunes','martes','miércoles','jueves','viernes','sábado','domingo'];
 const av=(o,k)=>o&&o[k]&&o[k][0]?o[k][1]/o[k][0]:null, n=(o,k)=>o&&o[k]?o[k][0]:0;
 const hbs=HB.filter(k=>n(H.fb.h,k)+n(H.ig.h,k)>0);
 draw('cHr',barCfg(hbs.map(k=>k+' h ('+(n(H.fb.h,k)+n(H.ig.h,k))+')'),[bs('Facebook',hbs.map(k=>av(H.fb.h,k)),COL.fb),bs('Instagram',hbs.map(k=>av(H.ig.h,k)),COL.ig)],{}));
 const wds=WD.filter(k=>n(H.fb.wd,k)+n(H.ig.wd,k)>0);
 draw('cWd',barCfg(wds.map(k=>k[0].toUpperCase()+k.slice(1)),[bs('Facebook',wds.map(k=>av(H.fb.wd,k)),COL.fb),bs('Instagram',wds.map(k=>av(H.ig.wd,k)),COL.ig)],{}));
 const best=(o,list,min)=>list.filter(k=>n(o,k)>=min).sort((a,b)=>av(o,b)-av(o,a));
 const bh=best(H.fb.h,HB,5),bhI=best(H.ig.h,HB,5);
 const cap=x=>x[0].toUpperCase()+x.slice(1);
 const dayAll=WD.filter(k=>n(H.fb.wd,k)+n(H.ig.wd,k)>0).map(k=>({k,v:((H.fb.wd[k]||[0,0])[1]+(H.ig.wd[k]||[0,0])[1])/Math.max(1,n(H.fb.wd,k)+n(H.ig.wd,k)),n:n(H.fb.wd,k)+n(H.ig.wd,k)})).sort((a,b)=>b.v-a.v);
 const d1=dayAll[0],d2=dayAll.find(x=>x.n>=5&&x!==d1)||dayAll[1],dLow=dayAll[dayAll.length-1];
 const most=(o,list)=>list.slice().sort((a,b)=>n(o,b)-n(o,a))[0];
 const f=[];
 f.push(`<b>Mejor día de la semana:</b> ${cap(d1.k)}, con ${f0(d1.v)} vistas por publicación en Facebook e Instagram juntos${d1.n<5?`. Se publicó poco ese día (${d1.n} posts), así que el dato pide más pruebas en ${d1.k}`:''}. Le sigue ${d2.k} (${f0(d2.v)} vistas por post, ${d2.n} posts) y el más débil es ${dLow.k} (${f0(dLow.v)}).`);
 f.push(`<b>Mejor franja horaria:</b> Facebook rinde más entre las ${bh[0]} h (${f0(av(H.fb.h,bh[0]))} vistas por post) e Instagram entre las ${bhI[0]} h (${f0(av(H.ig.h,bhI[0]))}).`);
 f.push(`<b>Dónde publicamos hoy:</b> la mayoría de los posts sale entre las ${most(H.fb.h,HB)} h y los ${most(H.fb.wd,WD)}; ${most(H.fb.h,HB)===bh[0]?'coincide con la mejor franja':`la franja de ${bh[0]} h logra ${f1(av(H.fb.h,bh[0])/Math.max(1,av(H.fb.h,most(H.fb.h,HB))))} veces más vistas por post`}.`);
 f.push(`<b>Qué hacer:</b> Publicar las piezas principales en ${d1.k} y ${d2.k} entre las ${bh[0]} h durante 4 semanas y comparar las vistas por post contra el promedio actual. LinkedIn no informa la hora de publicación, por eso no se incluye.`);
 $('hrFind').innerHTML=`<div class="find"><h4>Hallazgo y qué hacer</h4><ul>${f.map(x=>`<li>${x}</li>`).join('')}</ul><p class="r3note">${esc(X.hoursNote||'')} Las franjas con menos de 5 publicaciones no se usan para elegir la mejor franja; en los días se indica cuántos posts hay detrás de cada promedio.</p></div>`;
})();

/* ---------- Creatividades orgánicas ---------- */
(function(){
 const tt=c=>{c=String(c||'').replace(/…$/,'').trim();if(c.length>80)return c.slice(0,80).replace(/\s+\S*$/,'')+'…';return c.length>=36?c.replace(/\s+\S*$/,'')+'…':c;};
 const all=[];
 ORGP.filter(p=>p.fmt!=='Historia').forEach(x=>all.push({net:x.net.toLowerCase(),y:String(x.d).slice(0,4),d:x.d,fmt:x.fmt,copy:x.copy,v:x.views||0,er:x.views?(x.int||0)/x.views*100:0,img:x.img,url:x.url,m:[['Vistas',x.views],['Alcance',x.reach],['Interac.',x.int],['Reacciones',x.react],['Comentarios',x.com],['Compartidos',x.sh],['Guardados',x.sav],['ER',x.views?pct((x.int||0)/x.views*100):null]]}));
 LIP.forEach(x=>{const id=(String(x.url).match(/(\d{19})/)||[])[1];all.push({net:'li',y:String(x.d).slice(0,4),d:x.d,fmt:x.fmt==='Documento'?'Carrusel':x.fmt,copy:x.copy,v:x.impr,er:x.impr?(x.react+x.com+x.rep)/x.impr*100:0,img:id?`assets/cre/lio/${B.toLowerCase()}/${id}.jpg`:null,url:x.url,m:[['Impresiones',x.impr],['Clics',x.clk],['CTR',x.impr?pct(x.clk/x.impr*100):null],['Reacciones',x.react],['Comentarios',x.com],['Reposts',x.rep],['Interac.',x.react+x.com+x.rep],['ER',x.impr?pct((x.react+x.com+x.rep)/x.impr*100):null]]});});
 const md={};all.forEach(x=>{const k=x.net+x.y;(md[k]=md[k]||{v:[],e:[]}).v.push(x.v);md[k].e.push(x.er);});Object.values(md).forEach(o=>{o.mv=med(o.v)||1;o.me=med(o.e)||0.01;});
 all.forEach(x=>{const o=md[x.net+x.y];x.sc=Math.sqrt((x.v/o.mv)*(Math.max(x.er,0.01)/o.me));});
 let fN='all',fY='2026',lim=10;
 const chip=(g,v,t,on)=>`<button data-g="${g}" data-v="${v}" class="${on?'on':''}">${t}</button>`;
 const yrs=[...new Set(all.map(x=>x.y))].sort();
 $('crF').innerHTML=[chip('n','all','Todas las redes',1),chip('n','fb','Facebook'),chip('n','ig','Instagram'),chip('n','li','LinkedIn')].join('')+'<span class="r3sep"></span>'+yrs.map(y=>chip('y',y,y,y==='2026')).join('')+chip('y','all',yrs.join(' – '));
 const mv=v=>v==null||v===''?'–':typeof v==='number'?f0(v):v;
 const render=()=>{const s=all.filter(x=>(fN==='all'||x.net===fN)&&(fY==='all'||x.y===fY)).sort((a,b)=>b.sc-a.sc);const show=s.slice(0,lim);
  $('crC').innerHTML=`Las <b>${f0(show.length)}</b> mejores de <b>${f0(s.length)}</b> publicaciones. El orden combina vistas (impresiones en LinkedIn) y ER de cada pieza frente a la mediana de su red y su año.${fY!=='2026'&&s.some(x=>x.y==='2025')?' En 2025 solo hay Facebook e Instagram: LinkedIn guarda 12 meses.':''}`;
  $('crG').innerHTML=show.map((x,i)=>`<article class="ad"><div class="im">${x.img?`<img src="${R}${esc(x.img)}" alt="" loading="lazy" onerror="this.onerror=null;this.src='${LOGO}';this.style.padding='30%'">`:`<div class="ph"><img src="${LOGO}" alt=""><b>${esc(x.fmt)}</b><span>${NETN[x.net]}</span></div>`}<div class="tag"><span class="pill r">#${i+1} · ${NETN[x.net]}</span></div></div><div class="bd"><div class="nm">${esc(tt(x.copy))}</div><div class="ms">${dL(x.d)} ${x.y} · ${esc(x.fmt)}</div><div class="mt">${x.m.map(([l,v])=>`<div><small>${l}</small><b>${mv(v)}</b></div>`).join('')}</div>${x.url?`<a class="lnk" href="${esc(x.url)}" target="_blank" rel="noopener">Ver publicación ↗</a>`:''}</div></article>`).join('')||'<p>Sin publicaciones para este filtro.</p>';
  $('crM').innerHTML=s.length>10?(lim<s.length?`<button data-m="more">Ver 10 más</button><button data-m="all">Ver todas (${f0(s.length)})</button>`:'')+(lim>10?`<button data-m="less">Ver solo las 10 mejores</button>`:''):'';};
 $('crF').onclick=e=>{const b=e.target.closest('button');if(!b)return;[...$('crF').querySelectorAll(`[data-g="${b.dataset.g}"]`)].forEach(x=>x.classList.toggle('on',x===b));if(b.dataset.g==='n')fN=b.dataset.v;else fY=b.dataset.v;lim=10;render();};
 $('crM').onclick=e=>{const b=e.target.closest('button');if(!b)return;lim=b.dataset.m==='more'?lim+10:b.dataset.m==='all'?1e6:10;render();if(b.dataset.m==='less')$('creativos').scrollIntoView();};
 render();
})();

/* ---------- Alertas (desactivado en el informe) ---------- */
if($('alG'))(function(){
 const cut=new Date(CUT+'T12:00:00Z');const age=d=>Math.round((cut-new Date(d+'T12:00:00Z'))/864e5);
 const list=[];
 ['fb','ig'].forEach(n=>{const p=postsOf(n);p.forEach(x=>{const a=age(x.d);if(a<2||a>10)return;const base=med(p.filter(y=>y.fmt===x.fmt&&age(y.d)>a&&age(y.d)<=60).map(y=>y.views))||med(p.map(y=>y.views));if(base&&x.views<base*.5)list.push({net:n,d:x.d,fmt:x.fmt,copy:x.copy,v:x.views,base,url:x.url,a});});});
 LIP.forEach(x=>{const a=age(x.d);if(a<2||a>10)return;const base=med(LIP.filter(y=>y.fmt===x.fmt&&age(y.d)>a&&age(y.d)<=60).map(y=>y.impr));if(base&&x.impr<base*.5)list.push({net:'li',d:x.d,fmt:x.fmt,copy:x.copy,v:x.impr,base,url:x.url,a});});
 const sug=(x)=>x.net==='li'?'Compartir desde el perfil del fundador y del equipo en las próximas 24 h; si no repunta, republicar el tema como carrusel.':x.fmt==='Reel'?'Cambiar portada y texto de los primeros 3 segundos; si sigue bajo, impulsar con $10–15 a una audiencia de empresarios o archivarlo.':x.fmt==='Carrusel'?'Mover la lámina más fuerte al inicio y volver a publicar como Reel con voz; no impulsar tal como está.':'Revisar el texto: pregunta concreta al empresario en la primera línea. Si es un aviso operativo, no requiere acción.';
 $('alG').innerHTML=list.length?`<div class="tw"><table class="t"><thead><tr><th>Red</th><th>Publicación</th><th class="n">Días</th><th class="n">Vistas</th><th class="n">Mediana</th><th>Sugerencia</th></tr></thead><tbody>${list.sort((a,b)=>a.v/a.base-b.v/b.base).map(x=>`<tr><td>${NETN[x.net]}</td><td>${x.url?`<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc((x.copy||'').slice(0,60))}</a>`:esc((x.copy||'').slice(0,60))}<br><small>${dL(x.d)} · ${esc(x.fmt)}</small></td><td class="n">${x.a}</td><td class="n">${f0(x.v)}</td><td class="n">${f0(x.base)}</td><td>${sug(x)}</td></tr>`).join('')}</tbody></table></div>`:`<p>${badge(1,'Sin alertas')} Ninguna publicación de los últimos 10 días está por debajo del 50 % de la mediana de su red y formato.</p>`;
 $('alG').insertAdjacentHTML('beforeend',`<p class="r3note">Corte ${dL(CUT)}. La notificación diaria revisa las mismas reglas con los datos del día y propone desactivar, modificar o impulsar.</p>`);
})();

/* ---------- Community Management ---------- */
(function(){const c=X.cm[B];const need=c.fb.rate<50;
 $('cmG').innerHTML=`<div class="kpis">${kpi('Contactos por Messenger',f0(c.fb.contacts),FT&&c.fb.paid!=null?f0(c.fb.org)+' orgánicos · '+f0(c.fb.paid)+' desde anuncios':'',COL.fb)}${kpi('Tasa de respuesta FB',pct(c.fb.rate),'tiempo: '+c.fb.time,c.fb.rate<50?'#c0392b':COL.li)}${kpi('Contactos por Instagram',f0(c.ig.contacts),'tasa de respuesta '+pct(c.ig.rate)+' · '+c.ig.time,COL.ig)}${kpi('Comentarios en posts',f0(c.comments.com),'en '+f0(c.comments.posts)+' publicaciones de FB e IG',COL.tt)}</div>${(()=>{const mn=t=>{if(!t)return null;const h=/(\d+)\s*h/.exec(t),m=/(\d+)\s*min/.exec(t),d=/(\d+)\s*d/.exec(t);return (d?+d[1]*1440:0)+(h?+h[1]*60:0)+(m?+m[1]:0);};
 const st=(ok,txt)=>`<span class="r3cmst ${ok==null?'na':ok?'ok':'no'}">${txt}</span>`;
 const fbM=mn(c.fb.time),igM=mn(c.ig.time);
 const rows=[
  ['Facebook Messenger','Menos de 15 min','90 % o más','Cada 30 min en horario hábil','Toda conversación con respuesta o traslado a ventas en menos de 24 h',c.fb.rate!=null?st(c.fb.rate>=90&&fbM!=null&&fbM<=15,pct(c.fb.rate)+' · '+c.fb.time):st(null,'sin dato')],
  ['Instagram Direct','Menos de 1 h','90 % o más','Cada hora en horario hábil','Toda conversación con respuesta o traslado a ventas en menos de 24 h',c.ig.rate!=null?st(c.ig.rate>=90&&igM!=null&&igM<=60,pct(c.ig.rate)+' · '+c.ig.time):st(null,'sin dato')],
  ['Comentarios en Facebook e Instagram','El mismo día, antes de 24 h','100 % de preguntas y quejas','2 veces al día (mañana y tarde)','Preguntas de servicio pasan a mensaje privado o WhatsApp el mismo día',st(null,f0(c.comments.com)+' comentarios en el año')],
  ['LinkedIn (mensajes y comentarios)','Antes de 24 h','100 % de mensajes de empresas','1 vez al día','Contactos de empresas al equipo comercial en menos de 48 h',st(null,'sin dato de la plataforma')],
  ['TikTok (comentarios)','Antes de 24 h','Preguntas y comentarios con intención','1 vez al día','Responder con video o fijar la respuesta cuando la pregunta se repite',st(null,'sin dato de la plataforma')]];
 return `<div class="card r3mt r3cmr"><h4>Rangos de referencia para el community manager</h4><p class="sub">Cuánto tiempo tener para responder, qué tasa de respuesta mantener y cada cuánto revisar y dar seguimiento en cada plataforma.</p><div class="tw"><table class="t"><thead><tr><th>Canal</th><th>Responder en</th><th>Tasa de respuesta</th><th>Revisar la bandeja</th><th>Seguimiento</th><th>${FT?'FT Group':'Mundo Flete'} hoy</th></tr></thead><tbody>${rows.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td>${r[5]}</td></tr>`).join('')}</tbody></table></div><p class="r3cbs"><b>Fuente:</b> Facebook Messenger, 90 % de respuesta en menos de 15 minutos: requisito de Meta para la insignia "Responde muy rápido". Instagram en menos de 1 hora y LinkedIn en menos de 24 horas: expectativa de los usuarios por plataforma según HubSpot y Brandwatch (el promedio de las marcas es de 1 h 56 min en Facebook, 3 a 5 h en Instagram y 24 a 48 h en LinkedIn). Comentarios antes de 24 horas: 76 % de los usuarios espera respuesta en ese plazo (Sprout Social Index). La frecuencia de revisión y el seguimiento son la práctica recomendada para cumplir esos tiempos.</p></div>`;})()}
 <div class="grid r3g2"><div class="card"><h4>Evidencia: capacidad de respuesta en Facebook</h4><p class="sub">Meta Business Suite · Insights › Mensajes · ${esc(X.cm.period)}</p><img class="r3ev" src="${R}${esc(c.img)}" alt="Captura de la tasa y el tiempo de respuesta en Meta Business Suite"><table class="t r3mt"><thead><tr><th>Canal</th><th class="n">Contactos</th><th class="n">Tasa de respuesta</th><th class="n">Tiempo</th></tr></thead><tbody><tr><td>Messenger (Facebook)</td><td class="n">${f0(c.fb.contacts)}</td><td class="n">${pct(c.fb.rate)}</td><td class="n">${c.fb.time}</td></tr><tr><td>Instagram Direct</td><td class="n">${f0(c.ig.contacts)}</td><td class="n">${pct(c.ig.rate)}</td><td class="n">${c.ig.time}</td></tr><tr><td>Referencia Meta "responde muy rápido"</td><td class="n">–</td><td class="n">90 %</td><td class="n">15 min</td></tr></tbody></table></div>
 <div class="card"><h4>¿Se requiere atención?</h4><p>${badge(!need,need?'Sí, requiere atención':'Atención moderada')}</p><ul class="r3ul">
  ${FT?`<li><b>¿Los porcentajes de Meta son buenos o malos?</b> Meta compara con el mismo periodo del año anterior. <b>+147.6 % en tasa de respuesta es positivo:</b> en 2025 se respondía cerca de 14 de cada 100 mensajes y en 2026, 34 de cada 100. Aun así está lejos del 90 % que pide Meta. <b>+5,272.5 % en tiempo de respuesta es negativo:</b> el tiempo subió de unos 5 minutos a ${c.fb.time}; en tiempo, que el número suba significa que se tarda más en contestar.</li>`:''}
  <li><b>Cómo lo hizo el CM:</b> ${FT?`responde 1 de cada 3 mensajes y tarda ${c.fb.time} en promedio. Los comentarios sí reciben respuesta en los posts con más actividad, pero no en todos.`:`no hay respuestas registradas en Messenger en 2026 (${c.fb.unread} mensajes sin leer al corte). Instagram responde 1 de cada 6 mensajes.`}</li>
  <li><b>Consultas:</b> ${f0(c.fb.contacts+c.ig.contacts)} personas escribieron en el año; ${FT?'la mayoría llegó desde anuncios: son prospectos que la pauta ya pagó':'casi todas orgánicas: son importadores y agentes que buscaron a Mundo Flete por su cuenta'}.</li>
  <li><b>¿Genera respuesta en redes?</b> El volumen de comentarios es bajo (${f0(c.comments.com)} en el año), por lo que no hace falta un equipo de tiempo completo.</li>
  <li><b>Recomendación:</b> asignar una persona responsable 1–2 horas diarias, con meta de respuesta en menos de 1 hora hábil, respuestas guardadas y mensaje automático fuera de horario. Meta otorga la insignia "Responde muy rápido" con 90 % de respuesta en menos de 15 minutos.</li></ul></div></div>`;})();

/* ---------- Benchmark CPL (oculto) ---------- */
function bmButton(id){return FT?`<button class="r3bm" data-bm="${id}" aria-expanded="false">Ver benchmark B2B de costo por lead ▾</button>`:'';}
function bmPanel(id){return FT?`<div class="card r3bmp" id="${id}" hidden><h4>Costo por lead de FT frente a la referencia B2B</h4><p class="sub">Referencia: Metadata, informe 2026 de pauta B2B (153 anunciantes B2B, 2025): Facebook $145, Instagram $138 y LinkedIn $202 por lead. Escala logarítmica para que junio no aplaste al resto.</p><div class="ch"><canvas id="c_${id}"></canvas></div><div class="find"><h4>¿Estamos bien o mal?</h4><ul id="f_${id}"></ul></div></div>`:'';}
document.addEventListener('click',e=>{const b=e.target.closest('.r3bm');if(!b)return;const id=b.dataset.bm,p=$(id);const open=p.hidden;p.hidden=!open;b.setAttribute('aria-expanded',open);b.textContent=(open?'Ocultar':'Ver')+' benchmark B2B de costo por lead '+(open?'▴':'▾');if(open&&!charts['c_'+id])renderBm(id);});
function renderBm(id){const ms=metaM.map(r=>r.m);const ft=metaM.map(r=>r.cpl||null);
 draw('c_'+id,barCfg(ms.map(mL),[
  {label:'FT Group (Meta)',data:ft,borderColor:COL.fb,backgroundColor:COL.fb,borderWidth:2,pointRadius:5,spanGaps:false},
  {label:'B2B Facebook $145',data:ms.map(()=>B2B.fb),borderColor:COL.ig,backgroundColor:COL.ig,borderWidth:2,pointRadius:0,borderDash:[5,4]},
  {label:'B2B LinkedIn $202',data:ms.map(()=>B2B.li),borderColor:COL.li,backgroundColor:COL.li,borderWidth:2,pointRadius:0,borderDash:[2,3]}],{type:'line',money:true}));
 charts['c_'+id].options.scales.y.type='logarithmic';charts['c_'+id].options.scales.y.ticks.callback=v=>[10,30,100,300,1000].includes(v)?'$'+v:'';charts['c_'+id].update();
 const tot=sum(metaM.map(r=>r.spend))/Math.max(1,sum(metaM.map(r=>r.leads))),la=X.liAds.total;const good=metaM.filter(r=>r.cpl&&r.cpl<=B2B.ig);
 $('f_'+id).innerHTML=`<li><b>Meta está por debajo de la referencia B2B:</b> ${usd(tot)} por lead en el periodo frente a $145 (Facebook) y $138 (Instagram). ${good.length} de ${metaM.filter(r=>r.cpl).length} meses con leads quedaron bajo la referencia.</li><li><b>Junio y agosto fueron la excepción:</b> ${usd((metaM.find(r=>r.m==='2026-06')||{}).cpl)} y ${usd((metaM.find(r=>r.m==='2026-08')||{}).cpl)} por lead, con campañas de alcance y 1 lead cada mes.</li><li><b>LinkedIn Ads queda sobre la referencia:</b> ${usd(la.spend/Math.max(1,la.conv))} por conversión frente a $202; con anuncios de documento y formulario nativo la referencia baja a $94 (First Page Sage 2026).</li>`;}

/* ---------- Pauta Meta ---------- */
if(FT){
 const ms=metaM.map(r=>r.m);
 const gl=ms.map(leadsMetaGA);
 const tot=sum(metaM.map(r=>r.spend)),tl=sum(metaM.map(r=>r.leads)),im=sum(metaM.map(r=>r.impr)),ck=sum(metaM.map(r=>r.clk)),lp=sum(metaM.map(r=>r.lpv)),cv=sum(metaM.map(r=>r.conv||0)),rc=sum(metaM.map(r=>r.reach||0));
 {const h=X.h2025.FT.metaAds2025.total,rcA=rc/Math.max(1,metaM.filter(r=>r.reach).length),n25=new Set(camps25.map(c=>c.ini.slice(0,7))).size,r25=h.reach/Math.max(1,n25),cv25=sum(camps25.map(c=>{const m=String(c.res||'').match(/([\d,.]+)\s*conversaci/i);return m?+m[1].replace(/[,.]/g,''):0;}));
 $('mK').innerHTML=kpi('Inversión',usd(tot),'jun – '+dL(CUT)+' · 2025: '+usd(h.spend),COL.fb,vs25(tot,h.spend))+kpi('Alcance promedio mensual',f0(rcA),'promedio de '+metaM.length+' meses · 2025: '+f0(r25)+' ('+n25+' meses con pauta)',COL.fb,vs25(rcA,r25))+kpi('Impresiones',f0(im),'CPM '+usd(tot/im*1000)+' · 2025: '+f0(h.impr),COL.fb,vs25(im,h.impr))+kpi('Visitas a la landing',f0(lp),usd(tot/lp)+' por visita · 2025: '+f0(h.lpv),COL.fb,vs25(lp,h.lpv))+kpi('Conversaciones',f0(cv),'mensajes iniciados · '+usd(tot/cv)+' c/u'+(cv25?' · 2025: '+f0(cv25):''),COL.ig,vs25(cv,cv25))+kpi('CPC',usd(tot/ck),f0(ck)+' clics en el enlace · CTR '+pct(ck/im*100),COL.ig,vs25(null,null,0,'2025: sin clics exportados'))+kpi('Leads',f0(tl),'formularios de Meta',COL.li,vs25(tl,0,0,'2025: 0 leads (sin captación)'))+kpi('Costo por lead',usd(tot/tl),'B2B: Facebook $145 · Instagram $138',COL.li,vs25(null,null,0,'2025: sin leads'));}
 {const c=barCfg(ms.map(mL),[bs('Impresiones',metaM.map(r=>r.impr),COL.fb,{order:2}),{label:'Alcance',data:metaM.map(r=>r.reach),type:'line',borderColor:COL.ig,backgroundColor:COL.ig,borderWidth:2,pointRadius:4,tension:.3,order:1}],{});draw('cMr',c);}
 {const cs={};((D.meta||{}).camps||[]).forEach(x=>{const o=cs[x.camp]=cs[x.camp]||{camp:x.camp,spend:0,impr:0,clk:0,lpv:0,conv:0,leads:0,ms:new Set()};['spend','impr','clk','lpv','conv','leads'].forEach(k=>o[k]+=x[k]||0);o.ms.add(x.m);});
  const L=Object.values(cs).sort((a,b)=>b.spend-a.spend);const t8=L.slice(0,8);const sn=s=>s.replace(/^FTG?_/,'').replace(/_2026$/,'').replace(/_/g,' ');
  const c=barCfg(t8.map(x=>sn(x.camp).slice(0,22)),[bs('CPC',t8.map(x=>x.clk?+(x.spend/x.clk).toFixed(2):null),COL.fb),bs('CPM',t8.map(x=>x.impr?+(x.spend/x.impr*1000).toFixed(2):null),COL.ig)],{money:true});c.options.scales.x.ticks={autoSkip:false,maxRotation:40,minRotation:30,font:{size:9}};draw('cMc',c);
  if($('mT'))$('mT').innerHTML=`<table class="t"><thead><tr><th>Campaña</th><th>Meses</th><th class="n">Inversión</th><th class="n">Impresiones</th><th class="n">Clics</th><th class="n">CTR</th><th class="n">Visitas landing</th><th class="n">Conversaciones</th><th class="n">Leads</th><th class="n">CPL</th></tr></thead><tbody>${L.map(x=>`<tr><td>${esc(x.camp)}</td><td>${[...x.ms].sort().map(mL).join(', ')}</td><td class="n">${usd(x.spend)}</td><td class="n">${f0(x.impr)}</td><td class="n">${f0(x.clk)}</td><td class="n">${pct(x.impr?x.clk/x.impr*100:null)}</td><td class="n">${f0(x.lpv)}</td><td class="n">${f0(x.conv)}</td><td class="n">${f0(x.leads)}</td><td class="n">${x.leads?usd(x.spend/x.leads):'–'}</td></tr>`).join('')}<tr><td><b>Total</b></td><td></td><td class="n"><b>${usd(tot)}</b></td><td class="n"><b>${f0(im)}</b></td><td class="n"><b>${f0(ck)}</b></td><td class="n">${pct(ck/im*100)}</td><td class="n"><b>${f0(lp)}</b></td><td class="n"><b>${f0(cv)}</b></td><td class="n"><b>${f0(tl)}</b></td><td class="n">${usd(tot/tl)}</td></tr></tbody></table>${sum(L.map(x=>x.spend))<tot-1?`<p class="r3legend">El desglose por campaña suma ${usd(sum(L.map(x=>x.spend)))}; la diferencia con el total de la cuenta corresponde a campañas sin desglose en la exportación.</p>`:''}`;}
 {const wk=d=>{const x=new Date(d+'T12:00:00');x.setDate(x.getDate()-((x.getDay()+6)%7));return x.toISOString().slice(0,10);};const W={};(DL.meta||[]).forEach(r=>{const k=wk(r[0]);W[k]=W[k]||[0,0];W[k][0]+=r[3];W[k][1]+=r[5];});const ks=Object.keys(W).sort();
  draw('cMv',barCfg(ks.map(k=>dL(k)),[{label:'Visitas a la landing',data:ks.map(k=>W[k][0]),borderColor:COL.fb,backgroundColor:COL.fb,borderWidth:2,pointRadius:2,tension:.3},{label:'Conversaciones',data:ks.map(k=>W[k][1]),borderColor:COL.ig,backgroundColor:COL.ig,borderWidth:2,pointRadius:2,tension:.3}],{type:'line'}));}
 const cplM=metaM.map(r=>r.cpl),cplG=metaM.map((r,i)=>gl[i]?+(r.spend/gl[i]).toFixed(2):null);
 draw('cCpl',barCfg(ms.map(mL),[bs('CPL Meta',cplM,COL.fb),bs('CPL real (GA4)',cplG,COL.li)],{money:true,marks:{idx:[0]}}));if(charts.cCpl){charts.cCpl.options.scales.y.type='logarithmic';charts.cCpl.options.scales.y.min=5;charts.cCpl.options.scales.y.max=1500;charts.cCpl.options.scales.y.ticks.callback=v=>[5,10,25,50,100,250,500,1000].includes(v)?'$'+v:'';charts.cCpl.update();}
 $('cplMarks').innerHTML=`<li><b>1 · jun 26:</b> campañas de alcance (RCH) con 1 lead: ${usd(metaM[0].spend)} invertidos para reconocimiento, no para captación. Desde octubre las campañas pasan a conversión con el diagnóstico como oferta y el costo baja a ${usd(cplM[4])}.</li>`;
 $('mFind').innerHTML=`<div class="find"><h4>Hallazgos de Meta Ads: por qué y para qué</h4><ul>
  <li><b>El alcance no es el objetivo, la visita sí:</b> junio concentró ${f0(metaM[0].impr)} impresiones (${f0(metaM[0].impr/im*100)} % del año) con 1 lead. Desde octubre hay menos impresiones, pero cada visita termina más veces en formulario.</li>
  <li><b>Meta subreporta los leads:</b> en noviembre Meta contó ${f0(metaM[5].leads)} y GA4 registró ${f0(gl[5])} generate_lead desde sus anuncios. Meta optimiza con lo que ve: si el píxel no marca el formulario del diagnóstico, el algoritmo aprende menos.</li>
  <li><b>Las conversaciones son un segundo canal de leads:</b> ${f0(cv)} conversaciones por mensaje a ${usd(tot/cv)} cada una. Hoy no se cuentan como lead; registrarlas permitiría ver el costo real por oportunidad.</li>
  <li><b>Qué hacer:</b> mantener un presupuesto base entre campañas para que el algoritmo no reinicie su aprendizaje y medir aparte la campaña de Guatemala.</li></ul></div>`;
}

/* ---------- LinkedIn Ads ---------- */
if(FT){const la=X.liAds,ms=Object.keys(liaM).sort(),T=k=>sum(ms.map(m=>liaM[m][k]||0));
 const sp=T('spend'),im=T('impr'),rc=T('reach'),rcN=ms.filter(m=>liaM[m].reach).length,rcA=rc/Math.max(1,rcN),ck=T('clk'),lp=T('lp');
 $('lK').innerHTML=kpi('Inversión',usd(sp),'jun – '+dL(CUT),COL.li,vs25(null,null,0,'2025: sin pauta en LinkedIn'))+kpi('Alcance promedio mensual',f0(rcA),'promedio de '+rcN+' meses con dato',COL.li)+kpi('Impresiones',f0(im),'CPM '+usd(sp/im*1000),COL.li)+kpi('Visitas a la landing',f0(lp),usd(sp/lp)+' por visita',COL.fb)+kpi('CPC promedio',usd(sp/ck),f0(ck)+' clics · CTR '+pct(ck/im*100)+' · B2B 0.67 %',COL.fb)+kpi('Conversiones',f0(la.total.conv),usd(la.total.cpConv)+' cada una · B2B $202',COL.fb);
 draw('cLr',barCfg(ms.map(mL),[bs('Impresiones',ms.map(m=>liaM[m].impr),COL.li,{order:2}),{label:'Alcance',data:ms.map(m=>liaM[m].reach),type:'line',borderColor:COL.fb,backgroundColor:COL.fb,borderWidth:2,pointRadius:4,tension:.3,order:1}],{}));
 draw('cLl',barCfg(ms.map(mL),[{label:'Visitas a la landing',data:ms.map(m=>liaM[m].lp),borderColor:COL.li,backgroundColor:'rgba(0,160,120,.15)',fill:true,borderWidth:2,pointRadius:4,tension:.3}],{type:'line'}));
 draw('cLc',barCfg(ms.map(mL),[bs('CPC',ms.map(m=>liaM[m].clk?+(liaM[m].spend/liaM[m].clk).toFixed(2):null),COL.fb),bs('CPM',ms.map(m=>liaM[m].impr?+(liaM[m].spend/liaM[m].impr*1000).toFixed(2):null),COL.li)],{money:true}));
 const agg=k=>{const o={};Object.values(E.liaSeg||{}).forEach(s=>(s[k]||[]).forEach(r=>{o[r[0]]=o[r[0]]||[0,0];o[r[0]][0]+=r[1]||0;o[r[0]][1]+=r[2]||0;}));return Object.entries(o).sort((a,b)=>b[1][0]-a[1][0]);};
 const PAL=['#0b6bcb','#2a86de','#4d9ee6','#73b4ec','#98c9f1','#b9dbf5','#d3e8f8','#e6f1fb'],PAL2=['#e8742a','#ee8b47','#f2a266','#f5b885','#f8cda5','#fadcbf','#fce8d6','#fdf2e8'];
 const donut=(id,rows,pal)=>draw(id,{type:'doughnut',data:{labels:rows.map(r=>r[0]),datasets:[{data:rows.map(r=>r[1][0]),backgroundColor:pal,borderColor:'#fff',borderWidth:2}]},options:{responsive:true,maintainAspectRatio:false,cutout:'55%',plugins:{legend:{position:'bottom',labels:{boxWidth:9,font:{size:9.5},padding:6}},tooltip:{callbacks:{label:c=>`${c.label}: ${f0(c.raw)} impresiones`}}}}});
 donut('cLco',agg('company').slice(0,8),PAL);donut('cLin',agg('industry').slice(0,8),PAL2);
 {const sz=agg('size'),mx=sz[0]?sz[0][1][0]:1;$('lSz').innerHTML=`<table class="t"><tbody>${sz.map(([k,v])=>`<tr><td>${esc(k)}</td><td style="width:45%"><div class="r3bar"><i style="width:${(v[0]/mx*100).toFixed(1)}%"></i></div></td><td class="n">${f0(v[0])}</td></tr>`).join('')}</tbody></table>`;}
 {const a={};(D.liAds?Object.values(D.liAds):[]).forEach(x=>{const o=a[x.ad]=a[x.ad]||{ad:x.ad,spend:0,impr:0,clk:0};o.spend+=x.spend;o.impr+=x.impr;o.clk+=x.clk;});
  $('lTop').innerHTML=`<table class="t"><thead><tr><th>Anuncio</th><th class="n">Impresiones</th><th class="n">Clics</th><th class="n">CTR</th><th class="n">Inversión</th></tr></thead><tbody>${Object.values(a).sort((x,y)=>y.clk-x.clk).slice(0,8).map(x=>`<tr><td>${esc(x.ad)}</td><td class="n">${f0(x.impr)}</td><td class="n">${f0(x.clk)}</td><td class="n">${pct(x.impr?x.clk/x.impr*100:null)}</td><td class="n">${usd(x.spend)}</td></tr>`).join('')}</tbody></table>`;}
 const co=agg('company'),ind=agg('industry'),indT=sum(ind.map(r=>r[1][0]));
 $('lFind').innerHTML=`<div class="find"><h4>Aprendizajes en LinkedIn Ads: por qué y para qué</h4><ul>
  <li><b>Llegamos al público correcto:</b> ${esc(ind[0][0])} es la industria con más impresiones (${pct(ind[0][1][0]/indT*100)} de las impresiones segmentadas) y entre las empresas aparecen ${co.slice(0,3).map(r=>esc(r[0])).join(', ')}.</li>
  <li><b>El tráfico llega, la conversión no:</b> ${f0(lp)} visitas a la landing y ${f0(la.total.conv)} conversiones (${usd(la.total.cpConv)} cada una), por encima de la referencia B2B de $202 por lead en LinkedIn.</li>
  <li><b>Nunca se usaron formularios nativos (Lead Gen Forms):</b> en B2B convierten 11.9 % frente a 3.0 % de una landing externa (First Page Sage 2026).</li>
  <li><b>Qué hacer:</b> una campaña Lead Gen con el diagnóstico como carrusel, dirigida a gerentes generales y dueños de empresas de 11–200 empleados; meta de costo por lead ≤ $94, la referencia de los anuncios de documento B2B.</li></ul></div>`;
}

/* ---------- Creativos de pauta ---------- */
if(FT){const ag={};(D.meta.ads||[]).forEach(a=>{const k=a.ad;const o=ag[k]=ag[k]||{ad:k,net:'meta',y:'2026',spend:0,leads:0,lpv:0,clk:0,impr:0,conv:0,ms:new Set()};o.spend+=a.spend;o.leads+=a.leads;o.lpv+=a.lpv;o.clk+=a.clk;o.impr+=a.impr;o.conv+=a.conv||0;o.ms.add(a.m);});
 const lia={};(D.liAds?Object.values(D.liAds):[]).forEach(a=>{const k=a.ad;const o=lia[k]=lia[k]||{ad:k,net:'li',y:'2026',spend:0,clk:0,impr:0,leads:0,react:0,ms:new Set()};o.spend+=a.spend;o.clk+=a.clk;o.impr+=a.impr;o.react+=a.react||0;o.ms.add(a.m);});
 const a25=((X.h2025.FT||{}).metaAds2025||{}).ads||[];
 const L=Object.values(ag).concat(Object.values(lia)).concat(a25.map(a=>({ad:a.n,net:'meta',y:'2025',spend:a.spend,impr:a.impr,clk:null,leads:0,res:a.res,ms:new Set([a.ini.slice(0,7)])})));
 L.forEach(a=>{a.ctr=a.impr&&a.clk!=null?a.clk/a.impr*100:null;a.cpl=a.leads?a.spend/a.leads:null;a.sc=(a.leads?1e6/(a.cpl||1):0)+(a.ctr||0);});
 let fN='all',fY='2026',lim=10;const chip=(g,v,t,on)=>`<button data-g="${g}" data-v="${v}" class="${on?'on':''}">${t}</button>`;
 $('wF').innerHTML=[chip('n','all','Meta y LinkedIn',1),chip('n','meta','Meta Ads'),chip('n','li','LinkedIn Ads')].join('')+'<span class="r3sep"></span>'+[chip('y','2026','2026',1),chip('y','2025','2025'),chip('y','all','2025 – 2026')].join('');
 const mv=v=>v==null?'–':v;
 const card=(a,i)=>{const img=a.net==='li'?LIIMG[String(a.ad).replace(/\s+/g,'')]:ADIMG[a.ad];
  const m=a.net==='li'?[['Inversión',usd(a.spend)],['Impresiones',f0(a.impr)],['Clics',f0(a.clk)],['CTR',pct(a.ctr)],['CPC',a.clk?usd(a.spend/a.clk):'–'],['CPM',a.impr?usd(a.spend/a.impr*1000):'–']]
   :a.y==='2025'?[['Inversión',usd(a.spend)],['Impresiones',f0(a.impr)],['CPM',a.impr?usd(a.spend/a.impr*1000):'–'],['Resultado',esc(a.res||'–')]]
   :[['Inversión',usd(a.spend)],['Impresiones',f0(a.impr)],['Clics',f0(a.clk)],['CTR',pct(a.ctr)],['Visitas landing',f0(a.lpv)],['Conversaciones',f0(a.conv)],['Leads',f0(a.leads)],['CPL',a.cpl?usd(a.cpl):'–']];
  return `<article class="ad"><div class="im">${img?`<img src="${R}${esc(img)}" alt="" loading="lazy">`:`<div class="ph"><img src="${LOGO}" alt=""><b>${esc(a.ad)}</b><span>${a.y==='2025'?'Campaña 2025 · sin vista previa disponible':''}</span></div>`}<div class="tag"><span class="pill r">#${i+1} · ${a.net==='li'?'LinkedIn Ads':'Meta Ads'}</span></div></div><div class="bd"><div class="nm">${esc(a.ad)}</div><div class="ms">${[...a.ms].sort().map(mL).join(', ')}</div><div class="mt">${m.map(([l,v])=>`<div><small>${l}</small><b>${mv(v)}</b></div>`).join('')}</div></div></article>`;};
 const render=()=>{const s=L.filter(a=>(fN==='all'||a.net===fN)&&(fY==='all'||a.y===fY)).sort((a,b)=>b.sc-a.sc);const show=s.slice(0,lim);
  $('wC').innerHTML=`Los <b>${f0(show.length)}</b> mejores de <b>${f0(s.length)}</b> anuncios: primero los que generaron leads, por menor costo por lead; luego el resto por CTR. Referencia B2B: CPL Facebook $145, Instagram $138, LinkedIn $202; CTR Facebook 0.79 %, LinkedIn 0.67 %.`;
  $('wG').innerHTML=show.map(card).join('');
  $('wM').innerHTML=s.length>10?(lim<s.length?`<button data-m="more">Ver 10 más</button><button data-m="all">Ver todos (${f0(s.length)})</button>`:'')+(lim>10?`<button data-m="less">Ver solo los 10 mejores</button>`:''):'';};
 $('wF').onclick=e=>{const b=e.target.closest('button');if(!b)return;[...$('wF').querySelectorAll(`[data-g="${b.dataset.g}"]`)].forEach(x=>x.classList.toggle('on',x===b));if(b.dataset.g==='n')fN=b.dataset.v;else fY=b.dataset.v;lim=10;render();};
 $('wM').onclick=e=>{const b=e.target.closest('button');if(!b)return;lim=b.dataset.m==='more'?lim+10:b.dataset.m==='all'?1e6:10;render();if(b.dataset.m==='less')$('ganadores').scrollIntoView();};
 render();}

/* ---------- MF pauta ---------- */
if(!FT&&$('cMfP')){const ks=M25.concat(M26).filter(m=>m<=CUTM);draw('cMfP',barCfg(ks.map(mL),[bs('Facebook',ks.map(m=>(MR.fb[m]||{}).va||0),COL.fb),bs('Instagram',ks.map(m=>(MR.ig[m]||{}).va||0),COL.ig)],{stack:true}));
 $('mfP').innerHTML=`<h4>Lectura</h4><ul class="r3ul"><li><b>Solo dos ventanas de pauta:</b> octubre–noviembre 2025 y septiembre–octubre 2026. El resto del tiempo todo el alcance es orgánico.</li><li><b>El efecto se ve en seguidores:</b> en septiembre 2026 Instagram sumó 159 seguidores, el mejor mes del año, con el Reel promocionado.</li><li><b>Qué hacer:</b> crear una cuenta publicitaria propia de Mundo Flete en su portafolio para medir costo por contacto y conservar el historial; pauta mínima siempre encendida dirigida a agentes internacionales y gerentes de compras.</li></ul>`;}

/* ---------- GA4 y resumen ejecutivo ---------- */
if(FT){
 const ALL=Object.keys(GG),gl=gaM.map(m=>gsum(ALL,m,3)),wa=gaM.map(m=>gsum(ALL,m,4)),ses=gaM.map(m=>(GA.sesTot[m]||[0,0])[0]),eng=gaM.map(m=>(GA.sesTot[m]||[0,0])[1]);
 const tgl=sum(gaM.map(m=>gsum(['test'],m,3))),twa=sum(gaM.map(m=>gsum(['test'],m,4)));
 const U=GA.usersTotal||sum(gaM.map(m=>GA.users[m]||0)),S=sum(ses),L=sum(gl),W=sum(wa);
 /* resumen ejecutivo */
 const real=Object.keys(GG).filter(k=>k!=='test'),lr=gaM.map(m=>gsum(real,m,3)+gsum(real,m,4)),LR=sum(lr);
 const spM=gaM.map(m=>((metaM.find(r=>r.m===m)||{}).spend||0)+((liaM[m]||{}).spend||0)),SP=sum(metaM.map(r=>r.spend))+sum(Object.values(liaM).map(r=>r.spend));
 if($('eK'))$('eK').innerHTML=kpi('Leads del sitio',f0(L+W),f0(L)+' generate_lead · '+f0(W)+' whatsapp_click · '+f0(LR)+' sin pruebas internas',COL.li)+kpi('Inversión en pauta',usd(SP),'Meta '+usd(sum(metaM.map(r=>r.spend)))+' + LinkedIn '+usd(sum(Object.values(liaM).map(r=>r.spend)))+' · 2025: '+usd(X.h2025.FT.metaAds2025.total.spend),COL.fb,vs25(SP,X.h2025.FT.metaAds2025.total.spend))+kpi('Costo por lead real',usd(SP/LR),usd(SP)+' ÷ '+f0(LR)+' leads sin pruebas',COL.fb)+kpi('Visitas al sitio',f0(S),'sesiones desde el 16 de junio',COL.ig)+kpi('Tasa de conversión',pct((L+W)/S*100),'leads ÷ sesiones',COL.ig);
 {const R=Object.keys(GG).filter(k=>k!=='test'),f=gaM.map(m=>gsum(R,m,3)),w=gaM.map(m=>gsum(R,m,4)),t=gaM.map(m=>gsum(['test'],m,3)+gsum(['test'],m,4));
  const c=barCfg(gaM.map(mL),[bs('generate_lead',f,COL.li),bs('whatsapp_click',w,COL.ig),bs('Pruebas internas',t,'#c9d2df')],{stack:true});c.options.plugins.tooltip.callbacks.footer=x=>'Total del mes: '+f0(sum(x.map(y=>y.raw||0)));draw('cEl',c);}
 const CH=[['Paid Social',['pMETA','pFB','pIG','pLI'],'#2a86de'],['Organic Social',['oFB','oIG','oLI','oWA'],'#00a078'],['Organic Search',['search'],'#e8742a'],['Direct',['direct'],'#6a4ce2'],['Referral',['ref'],'#9aa7ba'],['AI Assistant',['ai'],'#c9d2df']];
 const chv=CH.map(c=>sum(gaM.map(m=>gsum(c[1],m,3)+gsum(c[1],m,4))));
 draw('cEc',{type:'doughnut',data:{labels:CH.map(c=>c[0]),datasets:[{data:chv,backgroundColor:CH.map(c=>c[2]),borderColor:'#fff',borderWidth:2}]},options:{responsive:true,maintainAspectRatio:false,cutout:'55%',plugins:{legend:{position:'right',labels:{boxWidth:10,font:{size:11}}},tooltip:{callbacks:{label:c=>`${c.label}: ${f0(c.raw)} (${pct(c.raw/sum(chv)*100)})`}}}}});
 {const t=sum(chv);const host=$('cEc').closest('.ch');let d=host.parentNode.querySelector('.r3ecT');if(!d){d=document.createElement('div');d.className='tw r3mt r3ecT';host.after(d);}d.innerHTML=`<table class="t"><thead><tr><th>Canal</th><th>generate_lead</th><th>whatsapp_click</th><th>Total</th><th>%</th></tr></thead><tbody>${CH.map((c,k)=>{const f=sum(gaM.map(m=>gsum(c[1],m,3))),w=sum(gaM.map(m=>gsum(c[1],m,4)));return `<tr><td><span class="r3dot" style="background:${c[2]}"></span>${c[0]}</td><td>${f0(f)}</td><td>${f0(w)}</td><td><b>${f0(chv[k])}</b></td><td>${pct(chv[k]/t*100)}</td></tr>`;}).join('')}</tbody></table>`;}
 {const k26=M26.filter(m=>m<=CUTM),mo=(n,k)=>sum(k26.map(m=>(MR[n][m]||{})[k]||0)),li=k=>sum(k26.map(m=>(LIM[m]||{})[k]||0)),ld=keys=>sum(gaM.map(m=>gsum(keys,m,3)+gsum(keys,m,4))),lds=keys=>[sum(gaM.map(m=>gsum(keys,m,3))),sum(gaM.map(m=>gsum(keys,m,4)))];
  const T=window.TT||{all:[]},tv=(T.all||[]).filter(v=>v.d>='2026').map(v=>Object.assign({fol:0},v));
  const mS=sum(metaM.map(r=>r.spend)),lS=sum(Object.values(liaM).map(r=>r.spend)),mL_=ld(['pMETA','pFB','pIG']),lL=ld(['pLI']);
  const rows=[['Facebook orgánico',f0(mo('fb','vo'))+' vistas',f0(sum(k26.map(m=>postAgg('fb',m).int)))+' interacciones',f0(mo('fb','fol')),ld(['oFB']),null,lds(['oFB'])],
   ['Instagram orgánico',f0(mo('ig','vo'))+' vistas',f0(sum(k26.map(m=>postAgg('ig',m).int)))+' interacciones',f0(mo('ig','fol')),ld(['oIG']),null,lds(['oIG'])],
   ['LinkedIn orgánico',f0(li('io'))+' impresiones',f0(li('co'))+' clics',f0(li('folOrg')),ld(['oLI']),null,lds(['oLI'])],
   ['TikTok',f0(sum(tv.map(v=>v.views)))+' vistas',f0(sum(tv.map(v=>v.likes+v.com+v.shares+v.saves)))+' interacciones',null,null,null],
   ['Meta Ads',f0(sum(metaM.map(r=>r.impr)))+' impresiones',f0(sum(metaM.map(r=>r.clk)))+' clics',null,mL_,mS,lds(['pMETA','pFB','pIG'])],
   ['LinkedIn Ads',f0(sum(Object.values(liaM).map(r=>r.impr)))+' impresiones',f0(sum(Object.values(liaM).map(r=>r.clk)))+' clics',null,lL,lS,lds(['pLI'])],
   ['Organic Search, Direct y Referral',f0(sum(gaM.map(m=>gsum(['search','direct','ref','ai','oWA'],m,0))))+' sesiones','–',null,ld(['search','direct','ref','ai','oWA']),null,lds(['search','direct','ref','ai','oWA'])]];
  $('eSrc').innerHTML=`<table class="t"><thead><tr><th>Plataforma</th><th class="n">Alcance</th><th class="n">Respuesta</th><th class="n">Seguidores nuevos</th><th class="n">Leads del sitio</th><th class="n">Inversión</th><th class="n">Costo por lead</th></tr></thead><tbody>${rows.map(r=>`<tr><td><b>${r[0]}</b></td><td class="n">${r[1]}</td><td class="n">${r[2]}</td><td class="n">${r[3]==null?'–':r[3]}</td><td class="n">${r[4]==null?'–':f0(r[4])+(r[6]?`<small class="r3sm">${f0(r[6][0])} form. · ${f0(r[6][1])} WA</small>`:'')}</td><td class="n">${r[5]==null?'–':usd(r[5])}</td><td class="n">${r[5]&&r[4]?usd(r[5]/r[4]):'–'}</td></tr>`).join('')}<tr class="r3tot"><td><b>Total</b></td><td class="n">–</td><td class="n">–</td><td class="n"><b>${f0(mo('fb','fol')+mo('ig','fol')+li('folOrg')+sum(tv.map(v=>v.fol||0)))}</b></td><td class="n"><b>${f0(LR)}</b></td><td class="n"><b>${usd(SP)}</b></td><td class="n"><b>${usd(SP/LR)}</b></td></tr></tbody></table>`;}
 const lpA={};Object.values(E.ga.landing||{}).forEach(a=>a.forEach(r=>{lpA[r[0]]=lpA[r[0]]||[0,0];lpA[r[0]][0]+=r[1];lpA[r[0]][1]+=r[2];}));const LP=Object.entries(lpA).filter(x=>x[0]!=='(sin definir)');
 /* GA4 */
 $('gK').innerHTML=kpi('Total de usuarios',f0(U),'usuarios únicos, 1 jun – '+dL(CUT)+' (GA4)',COL.fb,vs25(null,null,0,'2025: GA4 sin medir'))+kpi('Sesiones',f0(S),f0(S/Math.max(1,U)*100)+' sesiones por cada 100 usuarios',COL.fb)+kpi('Leads',f0(L+W),f0(L)+' generate_lead · '+f0(W)+' whatsapp_click',COL.li)+kpi('Engagement rate',pct(sum(eng)/S*100),'sesiones con interacción ÷ sesiones · benchmark: 51 % (todos los sitios) y 20.2 % (tráfico Paid Social)',COL.ig)+kpi('Tiempo de interacción',f0(GA.engSessionAvg)+' s','promedio por sesión',COL.ig)+kpi('Vistas de página',f0(sum(Object.values(E.ga.events||{}).map(a=>(a.find(r=>r[0]==='page_view')||[0,0])[1]))),'evento page_view',COL.li);
 {const ch={};Object.values(GA.chan||{}).forEach(a=>a.forEach(r=>{ch[r[0]]=(ch[r[0]]||0)+r[1];}));const es={};const k=Object.keys(ch).sort((a,b)=>ch[b]-ch[a]);
  const c=barCfg(k.map(x=>es[x]||x),[bs('Sesiones',k.map(x=>ch[x]),COL.fb)],{});c.options.indexAxis='y';c.options.scales={x:{beginAtZero:true,grid:{color:COL.grid},border:{display:false}},y:{grid:{display:false}}};draw('cGch',c);}
 {const ud=(E.ga.usersDaily||[]);draw('cGud',barCfg(ud.map(r=>dL(r.d)),[{label:'Usuarios',data:ud.map(r=>r.u),borderColor:COL.fb,backgroundColor:'rgba(42,134,222,.14)',fill:true,borderWidth:1.6,pointRadius:0,tension:.3}],{type:'line'}));}
 $('gLp').innerHTML=`<table class="t"><thead><tr><th>Página de entrada</th><th class="n">Sesiones</th><th class="n">Leads (generate_lead + whatsapp_click)</th></tr></thead><tbody>${LP.sort((a,b)=>b[1][0]-a[1][0]).slice(0,7).map(([k,v])=>`<tr><td>${esc(k)}</td><td class="n">${f0(v[0])}</td><td class="n">${f0(v[1])}</td></tr>`).join('')}</tbody></table>`;
 {const ev={};Object.values(E.ga.events||{}).forEach(a=>a.forEach(r=>ev[r[0]]=(ev[r[0]]||0)+r[1]));const k=Object.keys(ev).sort((a,b)=>ev[b]-ev[a]),mx=ev[k[0]];
  $('gEv').innerHTML=`<table class="t"><thead><tr><th>Evento</th><th></th><th class="n">Eventos</th></tr></thead><tbody>${k.slice(0,8).map(x=>`<tr><td>${esc(x)}</td><td style="width:40%"><div class="r3bar"><i style="width:${(ev[x]/mx*100).toFixed(1)}%"></i></div></td><td class="n">${f0(ev[x])}</td></tr>`).join('')}</tbody></table>`;}
 draw('cGpv',barCfg(gaM.map(mL),[bs('Vistas de página',gaM.map(m=>((E.ga.events[m]||[]).find(r=>r[0]==='page_view')||[0,0])[1]),COL.li)],{}));
 draw('cEng',barCfg(gaM.map(mL),[bs('Segundos por usuario activo',gaM.map(m=>GA.engUser[m]),COL.fb)],{}));
 const dg=lpA['/diagnostico-etapa-crecimiento']||[0,0];
 {const ch={};Object.values(GA.chan||{}).forEach(a=>a.forEach(r=>{ch[r[0]]=ch[r[0]]||[0,0];ch[r[0]][0]+=r[1];ch[r[0]][1]+=r[2];}));const ps=ch['Paid Social']||[1,0],os=ch['Organic Search']||[1,0],paidS=sum(gaM.map(m=>gsum(['pMETA','pFB','pIG','pLI'],m,0)));
 const gc=[
  ['chart','La pauta trae el tráfico',pct(paidS/S*100)+' de las '+f0(S)+' sesiones vino de anuncios. Cuando las campañas se pausan, los usuarios diarios caen casi a cero.','Mantener una base de pauta siempre activa y crecer búsqueda orgánica y directo con contenido del método EOS.','Un sitio que no dependa solo de la inversión del mes: búsqueda orgánica y directo ≥ 10 % de las sesiones.'],
  ['funnel','El diagnóstico es la página que convierte',pct(dg[0]?dg[1]/dg[0]*100:0)+' de las sesiones del diagnóstico terminan en un evento clave, frente a '+pct((L+W)/S*100)+' del sitio completo. Sin pruebas, el año suma '+f0(L)+' generate_lead y '+f0(W)+' whatsapp_click.','Todo anuncio de captación aterriza en /diagnostico-etapa-crecimiento.','Más eventos clave con la misma inversión; conversión del sitio ≥ 4 % todos los meses.'],
  ['clock','Tiempo de interacción bajo: '+f0(GA.engSessionAvg)+' s por sesión','La mayoría entra desde un anuncio, ve la oferta y decide rápido. La página de inicio retiene poco.','Primer pantallazo del diagnóstico con la promesa del anuncio, botón visible y un video corto del fundador.','Tiempo por sesión ≥ 15 s y más formularios iniciados (form_start).'],
  ['target','Engagement rate: '+pct(sum(eng)/S*100)+' ¿está bien?','Está por debajo de la mediana de 51 % de todos los sitios, pero '+pct(ps[0]/S*100)+' de las visitas viene de anuncios en redes. De acuerdo al benchmark, el tráfico Paid Social interactúa 20.2 % y el de FT, '+pct(ps[1]/ps[0]*100)+': está bien para su canal. Organic Search logra '+pct(os[1]/Math.max(1,os[0])*100)+' (benchmark 63.4 %).','Comparar el engagement rate por canal, no el total del sitio; cuidar la calidad del público en pauta.','Paid Social ≥ 25 % de sesiones con interacción.'],
  ['funnel','Búsqueda orgánica: pocas visitas, las que más interactúan','Organic Search trajo '+f0(os[0])+' sesiones en el año, pero '+pct(os[1]/Math.max(1,os[0])*100)+' interactúa, frente a '+pct(ps[1]/ps[0]*100)+' de Paid Social: son personas que ya buscaban una solución.','Publicar en el sitio artículos del método EOS que respondan a los retos del empresario (Visión, Personas, Procesos, Tracción), con llamado al diagnóstico.','Tráfico que llega sin pagar por cada clic y con más intención; sesiones de búsqueda orgánica +50 % en 2027.'],
  ['people','Pruebas internas en los datos',f0(tgl)+' generate_lead y '+f0(twa)+' whatsapp_click fueron pruebas del sitio; las 11 de octubre llegaron desde vercel.com.','Excluir el tráfico interno en GA4 con un filtro de IP y de dominio de pruebas.','Un costo por lead real sin distorsión y leads que el equipo comercial pueda seguir.']];
 $('gFind').innerHTML=`<h4 class="r3exh">Resumen del sitio web</h4><div class="r3nx">${gc.map(r=>`<article class="r3nxc"><div class="r3nxh"><h5>${r[1]}</h5><svg viewBox="0 0 24 24" aria-hidden="true">${({chart:'<path d="M4 20h16M6 16l4-5 3 3 6-7"/><path d="M15 7h4v4"/>',funnel:'<path d="M4 5h16l-6 7v6l-4 2v-8z"/>',clock:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>',people:'<circle cx="9" cy="9" r="3"/><circle cx="16" cy="10" r="2.4"/><path d="M4 19c0-3 2.5-5 5-5s5 2 5 5M14 19c0-2 1-3.5 3-3.5s3 1.5 3 3.5"/>'})[r[0]]}</svg></div><small>Insight</small><p>${r[2]}</p><small>Acción</small><p>${r[3]}</p><small>Impacto esperado</small><p>${r[4]}</p></article>`).join('')}</div>`;}
}

/* ---------- desgloses por sección ---------- */
if(FT){
 /* Meta Ads */
 const MA=(D.meta.ads||[]),MC=(D.meta.camps||[]),ms=metaM.map(r=>r.m),c25=camps25;
 const mcols=[['',''],['Inversión','u'],['Impresiones','n'],['Clics','n'],['CTR','p'],['Visitas landing','n'],['Conversaciones','n'],['Leads','n'],['CPL','u']];
 const row=(k,o)=>[k,o.spend,o.impr,o.clk,o.impr?o.clk/o.impr*100:null,o.lpv,o.conv,o.leads,o.leads?o.spend/o.leads:null];
 const grp=(arr,key,pk)=>{const g={};arr.filter(x=>inP(x.m,pk)).forEach(x=>{const o=g[x[key]]=g[x[key]]||{spend:0,impr:0,clk:0,lpv:0,conv:0,leads:0};['spend','impr','clk','lpv','conv','leads'].forEach(k=>o[k]+=x[k]||0);});return Object.entries(g).sort((a,b)=>b[1].spend-a[1].spend).map(([k,o])=>row(k,o));};
 const tot=r=>{const s=sumCols(r,[1,2,3,5,6,7]);return ['Total',s[0],s[1],s[2],s[1]?s[2]/s[1]*100:null,s[3],s[4],s[5],s[5]?s[0]/s[5]:null];};
 const h25=X.h2025.FT.metaAds2025.total;
 brk('mB',{periods:[{k:'all',label:'Año 2026 · total'},{k:'2025',label:'Año 2025 · total'}].concat(ms.slice().reverse().map(m=>({k:m,label:mLL(m).replace(/^./,c=>c.toUpperCase())}))),
  dims:[{k:'m',label:'Mes',cols:[['Mes','t']].concat(mcols.slice(1)),rows:pk=>pk==='2025'?[...new Set(c25.map(c=>c.ini.slice(0,7)))].sort().map(m=>{const a=c25.filter(c=>c.ini.slice(0,7)===m);return [mLL(m),sum(a.map(c=>c.spend)),sum(a.map(c=>c.impr)),null,null,null,null,0,null];}):metaM.filter(r=>inP(r.m,pk)).map(r=>row(mLL(r.m),r)),total:tot},
   {k:'c',label:'Campaña',cols:[['Campaña','t']].concat(mcols.slice(1)),rows:pk=>pk==='2025'?c25.map(c=>[c.n,c.spend,c.impr,null,null,null,null,0,null]):grp(MC,'camp',pk),total:tot},
   {k:'a',label:'Anuncio',cols:[['Anuncio','t']].concat(mcols.slice(1)),rows:pk=>pk==='2025'?[]:grp(MA,'ad',pk),total:tot},{k:'y',label:'Año',cols:[['Año','t'],['Inversión','u'],['Impresiones','n'],['Alcance promedio mensual','n'],['Visitas landing','n'],['Leads','n'],['CPL','u']],rows:()=>[['2025',h25.spend,h25.impr,h25.reach/Math.max(1,new Set(c25.map(c=>c.ini.slice(0,7))).size),h25.lpv,h25.leads,null],['2026',sum(metaM.map(r=>r.spend)),sum(metaM.map(r=>r.impr)),sum(metaM.map(r=>r.reach))/metaM.length,sum(metaM.map(r=>r.lpv)),sum(metaM.map(r=>r.leads)),sum(metaM.map(r=>r.spend))/sum(metaM.map(r=>r.leads))]]}],
  note:'2025: campañas de reclutamiento y un evento, sin desglose por clics ni anuncio en la exportación. Diciembre 2026 va del 1 al '+(+CUT.slice(8,10))+'.'});
 /* LinkedIn Ads */
 const LA=Object.values(D.liAds||{}),lms=Object.keys(liaM).sort();
 const lcols=[['Inversión','u'],['Impresiones','n'],['Clics','n'],['CTR','p'],['CPC','u'],['Conversiones','n']];
 const lrow=(k,o)=>[k,o.spend,o.impr,o.clk,o.impr?o.clk/o.impr*100:null,o.clk?o.spend/o.clk:null,o.conv];
 const lgrp=(key,pk)=>{const g={};LA.filter(x=>inP(x.m,pk)).forEach(x=>{const o=g[x[key]]=g[x[key]]||{spend:0,impr:0,clk:0,conv:0};['spend','impr','clk','conv'].forEach(k=>o[k]+=x[k]||0);});return Object.entries(g).sort((a,b)=>b[1].spend-a[1].spend).map(([k,o])=>lrow(k,o));};
 const ltot=r=>{const s=sumCols(r,[1,2,3,6]);return ['Total',s[0],s[1],s[2],s[1]?s[2]/s[1]*100:null,s[2]?s[0]/s[2]:null,s[3]];};
 brk('lB',{periods:perOpts(lms),
  dims:[{k:'m',label:'Mes',cols:[['Mes','t'],['Inversión','u'],['Impresiones','n'],['Alcance','n'],['Clics','n'],['Visitas landing','n'],['CPC','u'],['CPM','u']],rows:pk=>lms.filter(m=>inP(m,pk)).map(m=>{const o=liaM[m];return [mLL(m),o.spend,o.impr,o.reach||null,o.clk,o.lp,o.clk?o.spend/o.clk:null,o.impr?o.spend/o.impr*1000:null];}),total:r=>{const s=sumCols(r,[1,2,3,4,5]),rn=r.filter(x=>x[3]).length;return ['Total (alcance: promedio)',s[0],s[1],rn?s[2]/rn:null,s[3],s[4],s[3]?s[0]/s[3]:null,s[1]?s[0]/s[1]*1000:null];}},
   {k:'c',label:'Campaña',cols:[['Campaña','t']].concat(lcols),rows:pk=>lgrp('camp',pk),total:ltot},
   {k:'a',label:'Anuncio',cols:[['Anuncio','t']].concat(lcols),rows:pk=>lgrp('ad',pk),total:ltot},
   {k:'s',label:'Segmento',cols:[['Segmento','t'],['Tipo','t'],['Impresiones','n'],['Clics','n'],['CTR','p']],rows:pk=>{const o={};Object.entries(E.liaSeg||{}).filter(([m])=>inP(m,pk)).forEach(([m,s])=>[['industry','Industria'],['size','Tamaño'],['company','Empresa']].forEach(([k,t])=>(s[k]||[]).forEach(r=>{const kk=t+'|'+r[0];o[kk]=o[kk]||[r[0],t,0,0];o[kk][2]+=r[1]||0;o[kk][3]+=r[2]||0;})));return Object.values(o).sort((a,b)=>a[1].localeCompare(b[1])||b[2]-a[2]).map(x=>[x[0],x[1],x[2],x[3],x[2]?x[3]/x[2]*100:null]);}}],
  note:'LinkedIn Ads empezó en junio de 2026: no hay histórico de 2025. Las conversiones por mes salen de la exportación de anuncios (hasta noviembre); el total de la cuenta es '+f0(X.liAds.total.conv)+'.'});
 /* GA4 */
 const ALLK=Object.keys(GG).filter(k=>k!=='test');
 const CHG=[['Pauta en redes',['pMETA','pFB','pIG','pLI']],['Redes orgánicas',['oFB','oIG','oLI','oWA']],['Búsqueda orgánica',['search']],['Directo',['direct']],['Otros sitios e IA',['ref','ai']],['Pruebas internas',['test']]];
 const gcols=[['Sesiones','n'],['Sesiones con interacción','n'],['Engagement rate','p'],['generate_lead','n'],['whatsapp_click','n'],['Conversión','p']];
 const grow=(k,keys,ms_)=>{const s=sum(ms_.map(m=>gsum(keys,m,0))),e=sum(ms_.map(m=>gsum(keys,m,1))),l=sum(ms_.map(m=>gsum(keys,m,3))),w=sum(ms_.map(m=>gsum(keys,m,4)));return [k,s,e,s?e/s*100:null,l,w,s?(l+w)/s*100:null];};
 const gtot=r=>{const s=sumCols(r,[1,2,4,5]);return ['Total',s[0],s[1],s[0]?s[1]/s[0]*100:null,s[2],s[3],s[0]?(s[2]+s[3])/s[0]*100:null];};
 const msOf=pk=>gaM.filter(m=>inP(m,pk));
 brk('gB',{periods:perOpts(gaM),
  dims:[{k:'m',label:'Mes',cols:[['Mes','t'],['Usuarios','n']].concat(gcols).concat([['Seg. por usuario','s']]),rows:pk=>msOf(pk).map(m=>{const t=GA.sesTot[m]||[0,0],l=gsum(Object.keys(GG),m,3),w=gsum(Object.keys(GG),m,4);return [mLL(m),GA.users[m],t[0],t[1],t[0]?t[1]/t[0]*100:null,l,w,t[0]?(l+w)/t[0]*100:null,GA.engUser[m]];}),total:(r,pk)=>{const s=sumCols(r,[2,3,5,6]);return ['Total',pk==='all'?GA.usersTotal:sum(r.map(x=>x[1]||0)),s[0],s[1],s[0]?s[1]/s[0]*100:null,s[2],s[3],s[0]?(s[2]+s[3])/s[0]*100:null,null];}},
   {k:'c',label:'Canal',cols:[['Canal (GA4)','t'],['Sesiones','n'],['Sesiones con interacción','n'],['Engagement rate','p'],['Eventos clave','n']],rows:pk=>{const o={};msOf(pk).forEach(m=>(GA.chan[m]||[]).forEach(r=>{o[r[0]]=o[r[0]]||[r[0],0,0,0];o[r[0]][1]+=r[1];o[r[0]][2]+=r[2];o[r[0]][3]+=r[3];}));return Object.values(o).sort((a,b)=>b[1]-a[1]).map(x=>[x[0],x[1],x[2],x[1]?x[2]/x[1]*100:null,x[3]]);},total:(r,pk)=>{const ms_=msOf(pk),se=sum(ms_.map(m=>GA.sesTot[m][0])),en=sum(ms_.map(m=>GA.sesTot[m][1])),ke=sum(ms_.map(m=>gsum(Object.keys(GG),m,3)+gsum(Object.keys(GG),m,4)));return ['Total GA4',se,en,se?en/se*100:null,ke];}},
   {k:'f',label:'Fuente / plataforma',cols:[['Fuente / medio','t']].concat(gcols),rows:pk=>Object.keys(GG).map(k=>grow(GA.labels[k]||k,[k],msOf(pk))).filter(r=>r[1]>0).sort((a,b)=>b[1]-a[1]),total:gtot},
   {k:'p',label:'Página de entrada',cols:[['Página','t'],['Sesiones','n'],['Eventos clave','n'],['Conversión','p']],rows:pk=>{const o={};Object.entries(E.ga.landing||{}).filter(([m])=>inP(m,pk)).forEach(([m,a])=>a.forEach(r=>{o[r[0]]=o[r[0]]||[r[0],0,0];o[r[0]][1]+=r[1];o[r[0]][2]+=r[2];}));return Object.values(o).sort((a,b)=>b[1]-a[1]).map(x=>[x[0],x[1],x[2],x[1]?x[2]/x[1]*100:null]);}},
   {k:'e',label:'Evento',cols:[['Evento','t'],['Número de eventos','n']],rows:pk=>{const o={};Object.entries(E.ga.events||{}).filter(([m])=>inP(m,pk)).forEach(([m,a])=>a.forEach(r=>o[r[0]]=(o[r[0]]||0)+r[1]));return Object.entries(o).sort((a,b)=>b[1]-a[1]);}}],
  note:'Validado en GA4 (Adquisición de tráfico y de usuarios) el 23 dic. GA4 empezó a medir el 16 de junio de 2026: no hay histórico de 2025. El total de usuarios del año son usuarios únicos (24,341), por eso no es la suma de los meses. GA4 estima los totales, así que las filas por canal pueden diferir unas decenas del total. Fuente / plataforma usa la fuente y el medio de la sesión; Páginas de entrada: las 7 principales de cada mes.'});
}
/* LinkedIn orgánico (FT y MF) */
{const lms=M26.filter(m=>m<=CUTM&&LIM[m]);
 const lr=(k,o)=>{const i=o.io||0,c=o.co||0,r=(o.ro||0)+(o.mo||0)+(o.po||0);return [k,i,o.uo||0,c,i?c/i*100:null,r,i?r/i*100:null,o.folOrg||0];};
 brk('liB',{periods:perOpts(lms),
  dims:[{k:'m',label:'Mes',cols:[['Mes','t'],['Impresiones','n'],['Únicas','n'],['Clics','n'],['CTR','p'],['Interacciones','n'],['ER','p'],['Seguidores nuevos','n']],rows:pk=>lms.filter(m=>inP(m,pk)).map(m=>lr(mLL(m),LIM[m])),total:r=>{const s=sumCols(r,[1,2,3,5,7]);return ['Total',s[0],s[1],s[2],s[0]?s[2]/s[0]*100:null,s[3],s[0]?s[3]/s[0]*100:null,s[4]];}},
   {k:'f',label:'Formato',cols:[['Formato','t'],['Posts','n'],['Impresiones','n'],['Clics','n'],['Clics por post','n'],['ER','p']],rows:pk=>{const o={};LIP.filter(p=>inP(String(p.d).slice(0,7),pk)).forEach(p=>{const f=p.fmt==='Documento'?'Carrusel':p.fmt;o[f]=o[f]||[f,0,0,0,0,0];o[f][1]++;o[f][2]+=p.impr;o[f][3]+=p.clk;o[f][5]+=p.react+p.com+p.rep;});return Object.values(o).sort((a,b)=>b[2]-a[2]).map(x=>[x[0],x[1],x[2],x[3],x[1]?x[3]/x[1]:null,x[2]?x[5]/x[2]*100:null]);}}],
  note:'LinkedIn solo conserva 12 meses de datos de página: no hay histórico de 2025. Únicas = impresiones únicas orgánicas.'});}
/* Orgánico FB + IG + LinkedIn */
{const mAll=M25.concat(M26).filter(m=>m<=CUTM).sort();
 const v=(n,m)=>{if(n==='li'){const o=LIM[m]||{};return {vo:o.io||0,reach:o.uo||0,int:(o.ro||0)+(o.mo||0)+(o.po||0),fol:o.folOrg||0,vis:null,has:!!LIM[m]};}const o=MR[n][m]||{};return {vo:o.vo||0,reach:o.reach||0,int:o.int||0,fol:o.fol||0,vis:o.vis||0,has:!!MR[n][m]};};
 const agg=(n,ms_)=>{const a=ms_.map(m=>v(n,m)).filter(x=>x.has);if(!a.length)return null;const s=k=>sum(a.map(x=>x[k]||0));return {vo:s('vo'),reach:s('reach')/a.length,int:s('int'),fol:s('fol'),vis:n==='li'?null:s('vis')};};
 const cols=[['Vistas / impresiones','n'],['Alcance promedio mensual','n'],['Interacciones','n'],['ER','p'],['Seguidores nuevos','n'],['Visitas al perfil','n']];
 const rr=(k,o)=>o?[k,o.vo,o.reach,o.int,o.vo?o.int/o.vo*100:null,o.fol,o.vis]:null;
 const tt=r=>{const s=sumCols(r,[1,2,3,5,6]),rn=r.filter(x=>x[2]).length;return ['Total (alcance: promedio mensual)',s[0],rn?s[1]/rn:null,s[2],s[0]?s[2]/s[0]*100:null,s[3],s[4]];};
 const ttN=r=>{const s=sumCols(r,[1,2,3,5,6]);return ['Total (alcance: suma de las redes por mes)',s[0],s[1],s[2],s[0]?s[2]/s[0]*100:null,s[3],s[4]];};
 const msOf=pk=>mAll.filter(m=>inP(m,pk));
 brk('oB',{periods:[{k:'all',label:'Año 2026 · total'},{k:'2025',label:'Año 2025 · total'}].concat(mAll.slice().reverse().map(m=>({k:m,label:mLL(m).replace(/^./,c=>c.toUpperCase())}))),
  dims:[{k:'n',label:'Red',cols:[['Red','t']].concat(cols),rows:pk=>['fb','ig','li'].map(n=>rr(NETN[n],agg(n,msOf(pk)))).filter(Boolean),total:ttN},
   {k:'y',label:'Año',cols:[['Año y red','t']].concat(cols),rows:()=>['2025','2026'].flatMap(y=>['fb','ig','li'].map(n=>rr(y+' · '+NETN[n],agg(n,mAll.filter(m=>m.startsWith(y))))).filter(Boolean))},
   {k:'m',label:'Mes',cols:[['Mes','t']].concat(cols),rows:pk=>msOf(pk).map(m=>{const a=['fb','ig','li'].map(n=>v(n,m)).filter(x=>x.has);const s=k=>sum(a.map(x=>x[k]||0));return [mLL(m),s('vo'),s('reach'),s('int'),s('vo')?s('int')/s('vo')*100:null,s('fol'),s('vis')];}),total:tt}],
  note:'Vistas orgánicas de Facebook e Instagram e impresiones orgánicas de LinkedIn. LinkedIn conserva solo 12 meses: en 2025 hay datos de Facebook e Instagram. El alcance no se suma: es el promedio mensual del periodo.'});}

/* ---------- lectura junto a cada gráfico ---------- */
function explain(id,idx,items,read,ds){const c=charts[id];if(c&&idx&&idx.length){c.options.plugins.marks={idx,ds:ds||0};c.update();}
 const cv=$(id);if(!cv)return;let host=cv.closest('.ch')||cv.closest('.r3nsc');if(!host)return;if(host.classList.contains('r3nsc'))host=host.parentNode;let a=host.parentNode.querySelector('.r3an2[data-for="'+id+'"]');if(!a){a=document.createElement('div');a.className='r3an2';a.dataset.for=id;host.after(a);}
 a.innerHTML=(read?`<p><b>Lectura:</b> ${read}</p>`:'')+(items&&items.length?`<ol>${items.map((t,k)=>`<li><b class="r3mk">${k+1}</b><span>${t}</span></li>`).join('')}</ol>`:'');}
const topIdx=(vals,n)=>vals.map((v,i)=>[v||0,i]).sort((a,b)=>b[0]-a[0]).slice(0,n).filter(x=>x[0]>0).map(x=>x[1]).sort((a,b)=>a-b);
const cName=s=>esc(String(s||'').replace(/^C\d_/,'').replace(/_2026$/,'').replace(/_/g,' '));
const cObj=s=>/RCH/i.test(s)?'alcance':/CONV|CAPTACION/i.test(s)?'conversión':/TRAF/i.test(s)?'tráfico':'campaña';
if(FT){
 const camps=(D.meta||{}).camps||[],topC=(m,k)=>camps.filter(x=>x.m===m).sort((a,b)=>(b[k]||0)-(a[k]||0))[0];
 const lpTop=m=>((E.ga.landing||{})[m]||[]).slice().sort((a,b)=>b[2]-a[2])[0];
 const real=Object.keys(GG).filter(k=>k!=='test'),lr=gaM.map(m=>gsum(real,m,3)+gsum(real,m,4));
 const leadWhy=m=>{const c=topC(m,'leads'),lp=lpTop(m),tst=gsum(['test'],m,3)+gsum(['test'],m,4);return `<b>${mLL(m)}: ${f0(lr[gaM.indexOf(m)])} leads reales.</b> ${c&&c.leads?`Pauta: la campaña ${cName(c.camp)} (${cObj(c.camp)}) generó ${f0(c.leads)} leads en Meta con ${usd(c.spend)}.`:'Sin leads atribuidos a una campaña de Meta.'}${lp&&lp[2]?` La página de entrada que más leads trajo fue ${esc(lp[0])}.`:''}${tst?` Además hubo ${f0(tst)} pruebas internas del sitio.`:''}`;};
 {const ix=topIdx(lr,3);const sp=gaM.map(m=>((metaM.find(r=>r.m===m)||{}).spend||0)+((liaM[m]||{}).spend||0));const c0=lr[0]?sp[0]/lr[0]:null,cl=lr[gaM.length-2]?sp[gaM.length-2]/lr[gaM.length-2]:null;
  const dgE=ms_=>sum(ms_.map(m=>((E.ga.landing||{})[m]||[]).filter(r=>/diagnostico/.test(r[0])).reduce((a,r)=>a+r[2],0))),dg1=dgE(['2026-06','2026-07','2026-08','2026-09']),dg2=dgE(['2026-10','2026-11','2026-12']),R2=Object.keys(GG).filter(k=>k!=='test'),fF=sum(gaM.map(m=>gsum(R2,m,3))),fW=sum(gaM.map(m=>gsum(R2,m,4))),wJS=sum(['2026-07','2026-08','2026-09'].map(m=>gsum(R2,m,4))),fJS=sum(['2026-07','2026-08','2026-09'].map(m=>gsum(R2,m,3)));
  explain('cEl',ix,ix.map(i=>leadWhy(gaM[i])),`sin pruebas, el sitio sumó ${f0(fF)} generate_lead y ${f0(fW)} whatsapp_click. De julio a septiembre ganó whatsapp_click (${f0(wJS)} contra ${f0(fJS)} generate_lead). Desde octubre gana generate_lead: es cuando la página del diagnóstico empieza a recibir el tráfico de las campañas de conversión (${f0(dg2)} leads entraron por ella de octubre a diciembre, entre generate_lead y whatsapp_click, frente a ${f0(dg1)} antes). Pruebas internas (gris): ${f0(sum(gaM.map(m=>gsum(['test'],m,3)+gsum(['test'],m,4))))} en el año; las ${f0(gsum(['test'],'2026-10',3)+gsum(['test'],'2026-10',4))} de octubre vienen de vercel.com, el entorno donde se probó el sitio (validado en GA4). En junio, el informe de eventos de GA4 muestra 25 generate_lead y 10 whatsapp_click; aquí van 20 y 5 porque algunos ocurrieron antes de que se marcaran como eventos clave.`,2);}
 {const v=gaM.map(m=>gsum(Object.keys(GG),m,3)+gsum(Object.keys(GG),m,4)),ix=topIdx(v,3);explain('cNs',ix,ix.map(i=>leadWhy(gaM[i])),'cada barra es un mes de leads del sitio; los números explican los meses más altos.');}
 {const tot=sum(metaM.map(r=>r.impr)),ix=topIdx(metaM.map(r=>r.impr),2);explain('cMr',ix,ix.map(i=>{const m=metaM[i].m,c=topC(m,'impr');return `<b>${mLL(m)}: ${f0(metaM[i].impr)} impresiones (${f0(metaM[i].impr/tot*100)} % del año).</b> ${c?`La campaña ${cName(c.camp)} (${cObj(c.camp)}) aportó ${f0(c.impr)}: las campañas de alcance compran impresiones baratas, no visitas.`:''}`;}),'más impresiones no es mejor resultado: desde octubre hay menos impresiones, pero las campañas de conversión llevan más gente al sitio y generan leads.');}
 {const wk=d=>{const x=new Date(d+'T12:00:00');x.setDate(x.getDate()-((x.getDay()+6)%7));return x.toISOString().slice(0,10);};const W={};(DL.meta||[]).forEach(r=>{const k=wk(r[0]);W[k]=W[k]||[0,0,0];W[k][0]+=r[3];W[k][1]+=r[5];W[k][2]+=r[1];});const ks=Object.keys(W).sort(),ix=topIdx(ks.map(k=>W[k][0]),2);
  explain('cMv',ix,ix.map(i=>{const k=ks[i],c=topC(k.slice(0,7),'lpv');return `<b>Semana del ${dL(k)}: ${f0(W[k][0])} visitas a la landing con ${usd(W[k][2])} invertidos.</b> ${c?`En ese mes la campaña que más visitas trajo fue ${cName(c.camp)} (${f0(c.lpv)} visitas).`:''}`;}),`las visitas siguen a la inversión semanal: cuando la pauta se pausa, las visitas caen casi a cero. Las conversaciones (${f0(sum(Object.values(W).map(x=>x[1])))}) son pocas frente a las visitas: el anuncio lleva al sitio, no al chat.`);}
 {const c=charts.cMc;if(c){const l=c.data.labels,cpc=c.data.datasets[0].data,cpm=c.data.datasets[1].data;const iM=cpm.indexOf(Math.max(...cpm.filter(x=>x!=null))),iC=cpc.indexOf(Math.min(...cpc.filter(x=>x!=null)));explain('cMc',[],[],`la campaña ${esc(l[iM])} tiene el CPM más alto (${usd(cpm[iM])}): paga más por llegar a un público más específico. ${esc(l[iC])} tiene el clic más barato (${usd(cpc[iC])}). Un CPC bajo sirve solo si ese clic termina en lead.`);}}
 {const ud=E.ga.usersDaily||[],ix=topIdx(ud.map(r=>r.u),3);const dm={};(DL.meta||[]).forEach(r=>dm[r[0]]=r);
  explain('cGud',ix,ix.map(i=>{const d=ud[i].d,r=dm[d],c=topC(d.slice(0,7),'lpv');return `<b>${dL(d)}: ${f0(ud[i].u)} usuarios.</b> ${r?`Ese día Meta llevó ${f0(r[3])} visitas a la landing con ${usd(r[1])}.`:'Sin pauta de Meta registrada ese día.'}${c?` Campaña principal del mes: ${cName(c.camp)}.`:''}`;}),'los usuarios del sitio dependen de la pauta: los picos coinciden con días de alta inversión y las caídas, con pausas de campaña.');}
 {const ch={};Object.values(GA.chan||{}).forEach(a=>a.forEach(r=>ch[r[0]]=(ch[r[0]]||0)+r[1]));const t=sum(Object.values(ch));explain('cGch',[],[],`Paid Social trae ${pct((ch['Paid Social']||0)/t*100)} de las sesiones. Búsqueda orgánica (${f0(ch['Organic Search']||0)}) y Directo (${f0(ch['Direct']||0)}) son pequeños, pero sus visitas interactúan más: son personas que ya buscan a FT.`);}
 {const pv=gaM.map(m=>((E.ga.events[m]||[]).find(r=>r[0]==='page_view')||[0,0])[1]),i=pv.indexOf(Math.max(...pv));explain('cGpv',[i],[`<b>${mLL(gaM[i])}: ${f0(pv[i])} vistas de página.</b> Es el mes con más sesiones de pauta (${f0((GA.chan[gaM[i]]||[]).find(r=>r[0]==='Paid Social')?.[1]||0)} desde Paid Social).`],'las vistas de página suben y bajan con la pauta, no con el contenido del sitio.');}
 {const e=gaM.map(m=>GA.engUser[m]),hi=e.indexOf(Math.max(...e)),lo=e.indexOf(Math.min(...e));explain('cEng',[],[],`${mLL(gaM[hi])} tuvo el mayor tiempo por usuario (${e[hi]} s) y ${mLL(gaM[lo])} el menor (${e[lo]} s). Con tráfico de anuncios el tiempo es corto: la gente ve la oferta y decide rápido; por eso la landing debe mostrar el diagnóstico arriba, sin desplazarse.`);}
 {const ms=Object.keys(liaM).sort(),li=Object.values(D.liAds||{}),topL=m=>li.filter(x=>x.m===m).sort((a,b)=>b.spend-a.spend)[0];
  const ix=topIdx(ms.map(m=>liaM[m].impr),1);explain('cLr',ix,ix.map(i=>{const m=ms[i],c=topL(m);return `<b>${mLL(m)}: ${f0(liaM[m].impr)} impresiones.</b> ${c?`La campaña ${esc(c.camp)} (${esc(c.obj)}) invirtió más ese mes; las campañas de reconocimiento muestran mucho el anuncio pero traen pocos clics.`:''}`;}),'las impresiones bajan después de junio porque las campañas pasan de reconocimiento a visitas al sitio: menos impresiones, más clics.');
  const ix2=topIdx(ms.map(m=>liaM[m].lp),1);explain('cLl',ix2,ix2.map(i=>{const m=ms[i],c=topL(m);return `<b>${mLL(m)}: ${f0(liaM[m].lp)} visitas.</b> ${c?`Campaña con más inversión: ${esc(c.camp)}, anuncio ${esc(c.ad)}.`:''}`;}),'LinkedIn sí lleva visitas al sitio, pero casi ninguna termina en generate_lead: el usuario de LinkedIn prefiere no salir de la plataforma.');
  explain('cLc',[],[],`el CPC de LinkedIn ronda ${usd(sum(ms.map(m=>liaM[m].spend))/sum(ms.map(m=>liaM[m].clk)))}, muy por debajo de la referencia B2B de $9.39: el clic es barato; lo caro es convertirlo, porque se envía a una página externa.`);}
}
if(!FT){const MS=M26.filter(m=>m<=CUTM),c=charts.cNs;if(c){const ig=c.data.datasets[1].data,ix=topIdx(ig,2);
 explain('cNs',ix,ix.map(i=>{const m=MS[i],p=postsOf('ig',m).filter(x=>x.views>=50).sort((a,b)=>(b.int/Math.max(1,b.views))-(a.int/Math.max(1,a.views)))[0];return `<b>${mLL(m)} en Instagram: ${pct(ig[i])}.</b> ${p?`La pieza que más respuesta tuvo fue «${esc((p.copy||'').replace(/…$/,''))}…» (${p.fmt}, ${f0(p.int)} interacciones en ${f0(p.views)} vistas).`:''}`;},),'Instagram tiene el ER más alto todo el año y Facebook el más bajo; LinkedIn se mantiene estable. Los números marcan los meses en que Instagram despega y la pieza que lo explica.',1);}}

/* ---------- TikTok ---------- */
if(FT&&$('ttG')){const T=window.TT||{all:[]},A=T.all||[],b=X.bench.tiktok||{};
 const yr=y=>A.filter(v=>v.d.startsWith(y)),it=v=>v.likes+v.com+v.shares+v.saves,erv=a=>{const s=sum(a.map(v=>v.views));return s?sum(a.map(it))/s*100:null;};
 const a6=yr('2026'),a5=yr('2025'),V6=sum(a6.map(v=>v.views)),V5=sum(a5.map(v=>v.views)),e6=erv(a6),e5=erv(a5),ss6=sum(a6.map(v=>v.shares+v.saves)),ss5=sum(a5.map(v=>v.shares+v.saves));
 const pp=(a,b_)=>`<em class="r3d ${a>=b_?'up':'dn'}">${a>=b_?'▲ +':'▼ '}${f1(a-b_)} pp vs 2025</em>`;
 const ms=[...Array(12)].map((_,i)=>String(i+1).padStart(2,'0')),vm=(y,m)=>sum(A.filter(v=>v.d.slice(0,7)===y+'-'+m).map(v=>v.views)),nm=(y,m)=>A.filter(v=>v.d.slice(0,7)===y+'-'+m).length;
 const dv=T.videos&&T.videos[0];
 $('ttG').innerHTML=`<div class="kpis r3k3">${kpi('Videos publicados',f0(a6.length),'2025: '+f0(a5.length)+' videos (jun – oct)',COL.tt,vs25(a6.length,a5.length))+kpi('Vistas',f0(V6),'2025: '+f0(V5),COL.tt,vs25(V6,V5))+kpi('Vistas promedio por video',f0(V6/a6.length),'2025: '+f0(V5/a5.length),COL.tt,vs25(V6/a6.length,V5/a5.length))+kpi('ER por vistas',pct(e6),'me gusta, comentarios, compartidos y guardados ÷ vistas · B2B 2.4 %',COL.tt,pp(e6,e5))+kpi('Compartidos + guardados',f0(ss6),'2025: '+f0(ss5),COL.tt,vs25(ss6,ss5))+kpi('Seguidores',f0(T.followers),f0(T.likesTotal)+' me gusta en el perfil',COL.tt)}</div>
 <div class="grid r3g2 r3mt"><div class="card"><h4>Vistas de TikTok por mes: 2026 vs 2025</h4><p class="sub">Suma de las vistas de los videos publicados cada mes.</p><div class="ch"><canvas id="cTt"></canvas></div></div>
 <div class="card"><h4>Benchmark: ER por vistas</h4><p class="sub">FT Group frente a referencias de TikTok para marcas B2B y servicios profesionales.</p><div class="ch"><canvas id="cTb"></canvas></div></div></div>
 <div class="card r3mt"><div class="chips" id="ttF"></div><p class="r3cnt" id="ttC"></p><div class="gal r3gal" id="ttV"></div><div class="r3more" id="ttM"></div></div>
 <div class="r3find" id="ttFind"></div>`;
 const v26=ms.map(m=>vm('2026',m)),v25=ms.map(m=>vm('2025',m));
 draw('cTt',barCfg(MESL.map(x=>x.slice(0,3)),[bs('2025',v25,'#c9d2df'),bs('2026',v26,COL.tt)],{}));
 const ix=topIdx(v26,3);explain('cTt',ix,ix.map(i=>{const m='2026-'+ms[i],top=A.filter(v=>v.d.slice(0,7)===m).sort((a,b_)=>b_.views-a.views)[0];return `<b>${mLL(m)}: ${f0(v26[i])} vistas en ${nm('2026',ms[i])} videos.</b> Creatividad: «${esc(top.copy.slice(0,70).replace(/\s+\S*$/,''))}…» sumó ${f0(top.views)} vistas (${f0(top.views/v26[i]*100)} % del mes)${/Leyser|William|Univetsa|Concreto|Distelsa|testimon/i.test(top.copy)?'; es un testimonio de cliente':''}${top.dur?', '+top.dur+' s de duración':''}.`;},1),`TikTok depende de pocos videos que despegan: cada mes alto lo explica un solo video. No hubo publicaciones de noviembre 2025 a marzo 2026 ni en noviembre 2026; la cuenta crece cuando publica con constancia.`,1);
 const gen=b.erViews||4.2,rows=[['FT Group 2026',e6,COL.tt],['FT Group 2025',e5,'#9aa7ba'],['Todas las marcas en TikTok',gen,'#c9d2df'],['Marcas B2B en TikTok',2.4,'#2a86de'],['Servicios profesionales',0.9,'#73b4ec']];
 {const c=barCfg(rows.map(r=>r[0]),[bs('ER por vistas',rows.map(r=>+r[1].toFixed(2)),rows.map(r=>r[2]))],{pct:true});c.options.indexAxis='y';c.options.plugins.legend={display:false};c.options.scales={x:{beginAtZero:true,grid:{color:COL.grid},border:{display:false},ticks:{callback:v=>v+' %'}},y:{grid:{display:false}}};draw('cTb',c);}
 explain('cTb',[],[],`para saber si TikTok funciona, comparamos la tasa de interacción de FT Group (de cada 100 personas que ven un video, cuántas le dan me gusta, comentan, comparten o guardan) con tres grupos de empresas. <b>Todas las marcas en TikTok (${pct(gen)}):</b> empresas de cualquier industria, incluidas entretenimiento, moda y consumo masivo, cuyo contenido está hecho para divertir y por eso genera más reacciones. <b>Marcas B2B (2.4 %):</b> empresas que venden sus servicios o productos a otras empresas, como FT Group. <b>Servicios profesionales (0.9 %):</b> consultoras y firmas de asesoría, legales y contables, el grupo más parecido a FT Group. <b>¿Estamos bien?</b> Sí: en 2026 FT Group logró ${pct(e6)}, por encima de las marcas B2B y ${f1(e6/0.9)} veces lo que logran las firmas de servicios profesionales. Frente a 2025 (${pct(e5)}) bajó porque los videos llegaron a más personas que todavía no siguen la cuenta, algo que también pasa en toda la región.${dv?` Lo que sí hay que mejorar es que vean el video completo: el del 16 de diciembre lo terminó ${pct(dv.complete)} de quienes lo vieron, cuando lo esperado en videos cortos es entre 45 % y 60 %; los primeros segundos deben enganchar más.`:''}`);
 /* galería */
 let fY='2026',lim=10;const chip=(v,t,on)=>`<button data-v="${v}" class="${on?'on':''}">${t}</button>`;
 $('ttF').innerHTML=chip('2026','2026',1)+chip('2025','2025')+chip('all','2025 – 2026');
 const render=()=>{const s=A.filter(v=>fY==='all'||v.d.startsWith(fY)).map(v=>Object.assign({er:v.views?it(v)/v.views*100:0},v));const mv=med(s.map(v=>v.views))||1,me=med(s.map(v=>v.er))||.01;s.forEach(v=>v.sc=Math.sqrt(v.views/mv*Math.max(v.er,.01)/me));s.sort((a,b_)=>b_.sc-a.sc);const show=s.slice(0,lim);
  $('ttC').innerHTML=`Los <b>${f0(show.length)}</b> mejores de <b>${f0(s.length)}</b> videos, por vistas y ER frente a la mediana del periodo.`;
  $('ttV').innerHTML=show.map((v,i)=>`<article class="ad"><div class="im"><img src="${R}${esc(v.img)}" alt="" loading="lazy" onerror="this.onerror=null;this.src='${LOGO}';this.style.padding='30%'"><div class="tag"><span class="pill r">#${i+1} · TikTok</span></div></div><div class="bd"><div class="nm">${esc(v.copy.length>80?v.copy.slice(0,80).replace(/\s+\S*$/,'')+'…':v.copy)}</div><div class="ms">${dL(v.d)} ${v.d.slice(0,4)} · ${v.dur} s</div><div class="mt">${[['Vistas',f0(v.views)],['Me gusta',f0(v.likes)],['Comentarios',f0(v.com)],['Compartidos',f0(v.shares)],['Guardados',f0(v.saves)],['ER',pct(v.er)]].map(([l,x])=>`<div><small>${l}</small><b>${x}</b></div>`).join('')}</div><a class="lnk" href="${esc(v.url)}" target="_blank" rel="noopener">Ver video ↗</a></div></article>`).join('');
  $('ttM').innerHTML=s.length>10?(lim<s.length?`<button data-m="more">Ver 10 más</button><button data-m="all">Ver todos (${f0(s.length)})</button>`:'')+(lim>10?`<button data-m="less">Ver solo los 10 mejores</button>`:''):'';};
 $('ttF').onclick=e=>{const x=e.target.closest('button');if(!x)return;fY=x.dataset.v;[...$('ttF').querySelectorAll('button')].forEach(y=>y.classList.toggle('on',y===x));lim=10;render();};
 $('ttM').onclick=e=>{const x=e.target.closest('button');if(!x)return;lim=x.dataset.m==='more'?lim+10:x.dataset.m==='all'?1e6:10;render();};render();
 const tst=a6.filter(v=>/Leyser|William|Univetsa|Concreto|Distelsa|testimon/i.test(v.copy)),erT=erv(tst),short=a6.filter(v=>v.dur<45),long=a6.filter(v=>v.dur>=60),av=a=>a.length?sum(a.map(v=>v.views))/a.length:0;
 $('ttFind').innerHTML=`<div class="find"><h4>Hallazgos de TikTok: por qué y para qué</h4><ul>
  <li><b>2026 creció en alcance:</b> ${f0(a6.length)} videos y ${f0(V6)} vistas, ${pct((V6/V5-1)*100)} más que 2025. El video más visto, sobre EOS (${f0(Math.max(...a6.map(v=>v.views)))} vistas), concentra ${pct(Math.max(...a6.map(v=>v.views))/V6*100)} de las vistas del año.</li>
  <li><b>Los testimonios funcionan:</b> ${f0(tst.length)} videos con clientes (Leyser, William, Univetsa) promedian ${f0(av(tst))} vistas y ${pct(erT)} de ER, frente a ${f0(V6/a6.length)} vistas del promedio.</li>
  <li><b>Duración:</b> los videos de 60 s o más promedian ${f0(av(long))} vistas y los de menos de 45 s, ${f0(av(short))}. La retención medida (${dv?pct(dv.complete):'–'} de vistas completas) indica que el gancho de los primeros segundos debe ser más fuerte.</li>
  <li><b>Qué hacer:</b> publicar sin pausas largas (hubo meses sin videos), un testimonio de cliente al mes y abrir cada video con la pregunta del empresario en pantalla.</li></ul></div>`;
}

/* ---------- Recomendaciones ---------- */
(function(){
 const HR=(X.hours||{})[B]||{};const av=(o,k)=>o&&o[k]&&o[k][0]?o[k][1]/o[k][0]:null;
 const hb=n=>{const h=(HR[n]||{}).h||{};const ks=Object.keys(h).filter(k=>h[k][0]>=5);const best=ks.sort((a,b)=>av(h,b)-av(h,a))[0];const most=Object.keys(h).sort((a,b)=>h[b][0]-h[a][0])[0];return {best,most,bv:av(h,best),mv:av(h,most),mn:h[most]?h[most][0]:0,n:(HR[n]||{}).n||0};};
 const norm=f=>/reel/i.test(f)?'Reel':/carrusel|multimedia/i.test(f)?'Carrusel':/video/i.test(f)?'Video':'Imagen';
 const fmtAvg=(n,k)=>{const a=postsOf(n).filter(p=>norm(p.fmt)===k);return {n:a.length,v:a.length?sum(a.map(x=>x.views))/a.length:0,share:a.length/Math.max(1,postsOf(n).length)*100};};
 const liF=k=>{const a=LIP.filter(p=>p.fmt===k);return {n:a.length,c:a.length?sum(a.map(x=>x.clk))/a.length:0,share:a.length/Math.max(1,LIP.length)*100};};
 const CM=(X.cm||{})[B]||{};
 const rows=[];
 if(FT){
  {const cps=(D.meta||{}).camps||[],eosL=sum(cps.filter(c=>/EOS/.test(c.camp)).map(c=>c.leads||0)),allL=sum(cps.map(c=>c.leads||0)),th=(((D.liTags||{}).FT||{}).th||[]),eosT=th.find(t=>/EOS/.test(t.k))||{n:0},nT=sum(th.map(t=>t.n));
  rows.push(['EOS® como columna vertebral de la comunicación','Las campañas con EOS en el mensaje generaron '+f0(eosL)+' de los '+f0(allL)+' leads de Meta Ads del año ('+pct(allL?eosL/allL*100:0)+'), y el diagnóstico EOS es la página que más convierte. Pero en orgánico solo '+f0(eosT.n)+' de '+f0(nT)+' publicaciones de LinkedIn hablaron del método: la pauta habla de EOS y el contenido diario no.','Una sola conversación en pauta y orgánico: cada pieza ordena un reto del empresario y lo lleva al diagnóstico, para que EOS guíe la conversación y el diagnóstico guíe la solución.','Parrilla 2027 organizada por las 5 etapas del recorrido EOS (Territorios de conversación → Problemas / necesidades → Contenido + educación → Discovery + Diagnóstico → Soluciones FT); cada publicación ligada a un componente (Visión, Personas, Datos, Problemas, Procesos, Tracción) y con llamado al diagnóstico. Meta: 100 % de las piezas etiquetadas por etapa y componente.','Las 5 etapas']);}
  const lp={};Object.values(E.ga.landing||{}).forEach(a=>a.forEach(r=>{lp[r[0]]=lp[r[0]]||[0,0];lp[r[0]][0]+=r[1];lp[r[0]][1]+=r[2];}));
  const dg=lp['/diagnostico-etapa-crecimiento']||[0,0],oth=['/contacto','/toolkit-liderazgo','/eos'].map(k=>lp[k]||[0,0]);const os=sum(oth.map(x=>x[0])),oe=sum(oth.map(x=>x[1]));const dr=dg[0]?dg[1]/dg[0]:0;
  rows.push(['Todo anuncio de captación aterriza en el diagnóstico','La página del diagnóstico convierte el '+pct(dr*100)+' de sus '+f0(dg[0])+' sesiones. /contacto, /toolkit-liderazgo y /eos recibieron '+f0(os)+' sesiones de anuncios y convirtieron solo el '+pct(os?oe/os*100:0)+' ('+f0(oe)+' eventos).','Si ese tráfico hubiera convertido como el diagnóstico, habría sumado unos '+f0(os*dr-oe)+' eventos clave más con la misma inversión (el año cerró con '+f0(sum(gaM.map(m=>gsum(Object.keys(GG),m,3)+gsum(Object.keys(GG),m,4))))+').','Conversión del sitio ≥ 4 % todos los meses; 0 anuncios de captación hacia páginas generales.']);
  const la=X.liAds.total,mS=sum(metaM.map(r=>r.spend)),mL_=sum(metaM.map(r=>r.leads)),doc=liF('Documento'),img=liF('Imagen');
  rows.push(['LinkedIn Ads deja de comprar clics y empieza a captar leads','LinkedIn Ads costó '+usd(la.spend)+' por '+f0(la.conv)+' conversiones ('+usd(la.spend/Math.max(1,la.conv))+' cada una), '+f1(la.spend/Math.max(1,la.conv)/(mS/Math.max(1,mL_)))+' veces el costo por lead de Meta ('+usd(mS/Math.max(1,mL_))+'). Nunca se activó un formulario nativo. En orgánico, un carrusel logra '+f0(doc.c)+' clics por post contra '+f0(img.c)+' de una imagen.','Convertir a los gerentes y dueños que ya alcanzamos en leads con nombre, cargo y empresa, sin que salgan de LinkedIn.','Campaña Lead Gen con el diagnóstico en carrusel; costo por lead nativo ≤ $94 (referencia B2B de anuncios de documento).']);
  const pre=metaM.filter(r=>r.m<'2026-10'),post=metaM.filter(r=>r.m>='2026-10');const cpl=a=>sum(a.map(r=>r.spend))/Math.max(1,sum(a.map(r=>r.leads)));
  rows.push(['Pauta de Meta encendida todo el año, con techo de costo por lead','De junio a septiembre el costo por lead fue de '+usd(cpl(pre))+' ('+f0(sum(pre.map(r=>r.leads)))+' leads). Desde octubre, con el diagnóstico como oferta, bajó a '+usd(cpl(post))+' ('+f0(sum(post.map(r=>r.leads)))+' leads). Octubre fue el mejor mes: '+usd((metaM.find(r=>r.m==='2026-10')||{}).cpl)+'.','Volumen de leads estable y un algoritmo que aprende sin reiniciarse cada vez que se pausa.','Presupuesto base diario; costo por lead mensual ≤ $30 y ≥ 25 leads al mes.']);
  const h=hb('fb');if(h.best&&h.most&&h.best!==h.most)rows.push(['Publicar en la mañana, no al final de la tarde',f0(h.mn)+' de '+f0(h.n)+' posts de Facebook se publicaron entre las '+h.most+' h y lograron '+f0(h.mv)+' vistas en promedio. Los publicados entre las '+h.best+' h lograron '+f0(h.bv)+' ('+f1(h.bv/Math.max(1,h.mv))+' veces más).','Más alcance orgánico sin producir una sola pieza adicional.','Mover el 60 % de la parrilla a '+h.best+' h; vistas por post +30 % en 8 semanas.']);
  const r=fmtAvg('ig','Reel'),im=fmtAvg('ig','Imagen');
  rows.push(['Más video con rostro: el fundador y los clientes','En Instagram un Reel logra '+f0(r.v)+' vistas por post contra '+f0(im.v)+' de una imagen ('+f1(r.v/Math.max(1,im.v))+' veces). Los anuncios con el fundador y los testimonios están entre los que generan leads.','Autoridad de marca y piezas que sirven también para pauta, LinkedIn y TikTok.','2 testimonios de clientes EOS y 1 videopodcast corto al mes; ER ≥ 3 %.']);
  {const A=(window.TT||{}).all||[],a6=A.filter(v=>v.d>='2026'),tst=a6.filter(v=>/Leyser|William|Univetsa|Concreto|Distelsa|testimon/i.test(v.copy)),av=a=>a.length?sum(a.map(v=>v.views))/a.length:0;
  rows.push(['TikTok: constancia y testimonios','En 2026 la cuenta publicó '+f0(a6.length)+' videos con '+f0(sum(a6.map(v=>v.views)))+' vistas, pero tuvo meses sin publicar. Los '+f0(tst.length)+' testimonios de clientes promedian '+f0(av(tst))+' vistas, frente a '+f0(av(a6))+' del promedio.','Un canal de alcance barato para llegar a dueños de empresa jóvenes, con piezas que también sirven para Reels y pauta.','1 video por semana sin pausas y 1 testimonio de cliente al mes; vistas promedio ≥ 2,500 por video.']);}
 } else {
  const liC=sum(M26.map(m=>(LIM[m]||{}).co||0)),mInt=sum(M26.map(m=>((MR.fb[m]||{}).int||0)+((MR.ig[m]||{}).int||0))),doc=liF('Documento'),img=liF('Imagen');
  const top=LIP.slice().sort((a,b)=>b.clk-a.clk)[0];
  {const t=window.__mfTop||{};if(t.best)rows.push(['KPI rector como columna vertebral: territorio × plataforma','En 2026 el ER orgánico fue '+pct(t.tot)+' en '+f0(t.n)+' publicaciones. '+t.big[0]+' concentra '+f0(t.big[1])+' posts ('+pct(t.big[1]/Math.max(1,t.n)*100)+') con '+pct(t.bigEr)+' de ER. Lo que más funcionó fue '+t.best[0]+' en '+NETN[t.best[1]]+' ('+pct(t.best[2])+', '+f0(t.best[3])+' posts) y lo que menos, '+t.worst[0]+' en '+NETN[t.worst[1]]+' ('+pct(t.worst[2])+').','Una parrilla que se decide con el KPI rector: cada publicación tiene territorio y plataforma, y cada mes se sabe qué combinación responde y cuál se ajusta.','Parrilla 2027 armada por territorio × plataforma, respetando el rol de cada red (Instagram: visibilidad, interés e intención; Facebook: distribución e interacción; LinkedIn: B2B local e internacional; TikTok: retención por hook). Revisión mensual del ER por combinación; más espacio a la que supere el promedio.','Todas las plataformas']);}
  rows.push(['LinkedIn es la red principal de Mundo Flete','LinkedIn sumó '+f0(liC)+' clics orgánicos en 2026, frente a '+f0(mInt)+' interacciones de Facebook e Instagram juntos. Los carruseles promedian '+f0(doc.c)+' clics por post'+(top?' y la publicación con más clics fue «'+esc(top.copy.slice(0,40).replace(/\s+\S*$/,''))+'…» ('+f0(top.clk)+')':'')+'.','Ser la referencia logística en Nicaragua para gerentes de compras y agentes de carga internacionales.','4 carruseles al mes (2 en inglés para agentes); clics por carrusel ≥ 400 y seguidores nuevos +20 %.']);
  const h=hb('fb');if(h.best&&h.most&&h.best!==h.most)rows.push(['Publicar entre las '+h.best+' h',f0(h.mn)+' de '+f0(h.n)+' posts de Facebook salen entre las '+h.most+' h y promedian '+f0(h.mv)+' vistas. Los de '+h.best+' h promedian '+f0(h.bv)+'. Un Reel viral de lunes infla esa franja, así que se confirma con 4 semanas de prueba.','Más alcance con la misma parrilla.','Prueba de 4 semanas: la mitad de los posts a '+h.best+' h; vistas por post +25 %.']);
  const r=fmtAvg('fb','Reel'),im=fmtAvg('fb','Imagen'),rI=fmtAvg('ig','Reel'),imI=fmtAvg('ig','Imagen');
  rows.push(['Del 6 % al 30 % de video en la parrilla','Solo '+f0(r.n+rI.n)+' de '+f0(postsOf('fb').length+postsOf('ig').length)+' publicaciones fueron Reels. En Instagram un Reel promedia '+f0(rI.v)+' vistas contra '+f0(imI.v)+' de una imagen.','Mostrar la operación real (bodega, despacho, aduana) genera confianza que una imagen no transmite.','4 Reels al mes con la operación y el equipo; vistas por Reel ≥ 2 veces la imagen promedio.']);
  {const pi=postsOf('ig'),pf=postsOf('fb'),e=a=>{const v=sum(a.map(x=>x.views||0));return v?sum(a.map(x=>x.int||0))/v*100:0;};const ei=e(pi),ef=e(pf),sh=a=>sum(a.map(x=>(x.sh||0)+(x.sav||0)));
   rows.push(['Instagram para conversación, Facebook para distribución','En 2026 Instagram logró '+pct(ei)+' de engagement rate y Facebook '+pct(ef)+' (Instagram responde '+f1(ei/Math.max(.01,ef))+' veces más). Facebook suma '+f0(sh(pf))+' compartidos y guardados frente a '+f0(sh(pi))+' de Instagram.','Que cada red cumpla su papel del framework: Instagram genera interés e intención, Facebook reparte el contenido.','En Instagram, preguntas y carruseles educativos con llamado a comentar; en Facebook, piezas para compartir (comunicados, alertas portuarias, checklists). ER de Instagram ≥ 2 % y compartidos de Facebook +20 %.']);}
  rows.push(['Medir las cotizaciones que nacen del contenido','Hoy ninguna red ni el sitio registra cuántas solicitudes de cotización llegan desde una publicación: el KPI rector mide interés, pero no negocio.','Saber qué territorio y qué red traen clientes, no solo interacciones, y decidir la parrilla con ese dato.','Enlace de WhatsApp con mensaje prellenado por red y formulario de cotización con origen; reporte mensual de cotizaciones por plataforma.']);
  rows.push(['Historias de clientes con resultados','Las publicaciones más vistas del año son celebraciones y eventos del equipo: generan cercanía, pero no muestran qué gana el cliente.','Convertir la cercanía en prueba de servicio: tiempos, ahorro y carga entregada.','2 casos de cliente al mes en LinkedIn y Facebook; mensajes recibidos por caso.']);
 }
 const STG=!FT?{'LinkedIn es la red':'LinkedIn · Local B2B ≠ International','Publicar entre':'Facebook · Distribución + interacción','Del 6 %':'Instagram · Visibilidad + interés + intención','Instagram para conversación':'Instagram + Facebook','Medir las cotizaciones':'KPI rector · todas las plataformas','Historias de clientes':'LinkedIn + Facebook'}:{'Todo anuncio':'Discovery + Diagnóstico','LinkedIn Ads':'Discovery + Diagnóstico','Pauta de Meta':'Discovery + Diagnóstico','Publicar en':'Territorios de conversación','Más video':'Contenido + educación','TikTok':'Problemas / necesidades'};
 const stg=r=>r[4]||Object.entries(STG).find(([k])=>r[0].startsWith(k))?.[1]||'';
 const IC={eos:'<path d="M12 3v18M5 7h14M7 7l-3 6h6zM17 7l-3 6h6z"/>',chart:'<path d="M4 20h16M6 16l4-5 3 3 6-7"/><path d="M15 7h4v4"/>',funnel:'<path d="M4 5h16l-6 7v6l-4 2v-8z"/>',li:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 11v5M8 8v.01M12 16v-5M12 13c0-1.5 1-2 2-2s2 .5 2 2v3"/>',img:'<rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M5 18l5-5 3 3 2-2 4 4"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>',video:'<rect x="4" y="6" width="12" height="12" rx="2"/><path d="M16 10l4-2v8l-4-2"/>',clock:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',people:'<circle cx="9" cy="9" r="3"/><circle cx="16" cy="10" r="2.4"/><path d="M4 19c0-3 2.5-5 5-5s5 2 5 5M14 19c0-2 1-3.5 3-3.5s3 1.5 3 3.5"/>'};
 const pick=t=>/^EOS/.test(t)?'eos':/^KPI rector/.test(t)?'target':/^Medir/.test(t)?'target':/LinkedIn/i.test(t)?'li':/diagn|landing|aterriza/i.test(t)?'funnel':/Meta|pauta/i.test(t)?'chart':/mañana|hora|Publicar/i.test(t)?'clock':/video|Reel|TikTok/i.test(t)?'video':/cliente|Historias/i.test(t)?'people':/medici|Medir|framework/i.test(t)?'target':'img';
 $('rG').innerHTML=`<p class="r3nsi">${FT?'EOS es la columna vertebral de la comunicación: cada acción indica la etapa del recorrido EOS que fortalece. ':'El KPI rector (engagement rate por territorio y plataforma) es la columna vertebral de la comunicación: cada acción indica la plataforma y el rol del framework que fortalece. '}Las acciones nacen del análisis del desempeño de 2026 y son las principales oportunidades para ${FT?'generar más leads calificados y mejorar la eficiencia de la inversión':'aumentar la autoridad y las oportunidades comerciales'} en 2027.</p><div class="r3nx">${rows.map(r=>`<article class="r3nxc${/^(EOS|KPI rector)/.test(r[0])?' r3nxw':''}"><div class="r3nxh"><h5>${r[0]}</h5><svg viewBox="0 0 24 24" aria-hidden="true">${IC[pick(r[0])]}</svg></div>${stg(r)?`<span class="r3stg">${FT?'Etapa EOS':'Framework'}: ${stg(r)}</span>`:''}<small>Insight</small><p>${r[1]}</p><small>Acción</small><p>${r[3]}</p><small>Impacto esperado</small><p>${r[2]}</p></article>`).join('')}</div>`;
})();


/* ---------- Notas ---------- */
$('nG').innerHTML=`<ul class="r3ul">
 <li><b>Corte:</b> Facebook, Instagram${FT?', Meta Ads y GA4':''} al 23 dic 2026 (23 dic parcial); LinkedIn al 21 dic 2026 (LinkedIn publica con dos días de retraso)${FT?'; LinkedIn Ads revalidado el 23/12/2026. Meta Ads retomó la pauta el 22 dic con C2_FTG_CONV_EOS_CAPTACION_DICIEMBRE_2026 (activa hasta el 31 dic): sus primeros dos días ya están en las cifras':''}.</li>
 ${FT?`<li><b>Orgánico vs pauta:</b> las visualizaciones orgánicas y de anuncios vienen del desglose de Meta Business Suite. Espectadores, visitas y seguidores de página no se pueden separar; los meses con pauta se marcan con trama.</li>`:''}
 <li><b>ER:</b> Facebook e Instagram = interacciones ÷ visualizaciones de cada publicación orgánica. Referencia de servicios profesionales (Hootsuite 2026): Facebook 1.5 %, Instagram 3.7 %, Reels 3.0 %, LinkedIn 3.2 %, TikTok 0.9 %; carruseles de LinkedIn 7 % (Socialinsider 2026). Las fuentes no siempre usan el mismo denominador, por eso se leen como referencia. LinkedIn sin clics = reacciones + comentarios + reposts ÷ impresiones; LinkedIn oficial suma clics.</li>
 ${FT?`<li><b>% orgánico de vistas:</b> visualizaciones orgánicas ÷ visualizaciones totales. Validado con el desglose orgánico/anuncios de Meta.</li>`:''}
 ${FT?`<li><b>GA4:</b> generate_lead = envío del diagnóstico del sitio; whatsapp_click = clic al botón de WhatsApp. Ambos son eventos clave de GA4. Se excluyen sesiones de tagassistant.google.com, vercel.com y sin fuente con leads (pruebas). Tiempo medio = tiempo de interacción por usuario activo.</li>
 <li><b>CPL:</b> Meta = inversión ÷ leads del píxel. Real = inversión ÷ generate_lead de GA4 atribuidos a Meta (fuente meta, fb o ig con medio pagado).</li>
 <li><b>ER frente a la región:</b> medianas de marcas en Latinoamérica medidas por impresiones (Emplifi, informes del tercer trimestre de 2026): Instagram hasta 2.4 %, Facebook entre 0.5 % y 0.9 %. Tendencia regional de Socialinsider (Latinoamérica, nov 2025 – nov 2026): Facebook −21.5 %, TikTok −33.9 %, Instagram estable.</li>
 <li><b>Espectadores y alcance 2025:</b> ${esc((X.reach25||{}).src||'')}</li>
 <li><b>Benchmarks B2B:</b> CPL y CTR de Metadata, informe 2026 de pauta B2B (153 anunciantes, $57.6 M invertidos en 2025): Facebook $145 y 0.79 %, Instagram $138 y 0.65 %, LinkedIn $202 y 0.67 %. Conversión de formularios de LinkedIn y anuncios de documento: First Page Sage 2026. Conversión de landing de servicios profesionales 6.1 % (Unbounce) y 1 %–3 % para tráfico de Meta (Sotros 2026).</li><li><b>Benchmarks de TikTok:</b> todas las marcas 4.2 % (Socialinsider 2026), marcas B2B 2.4 % (Dash Hudson), servicios profesionales 0.9 % (Hootsuite 2026); tendencia regional −33.9 % (Socialinsider Latinoamérica).</li>`:''}
 <li><b>2025:</b> Meta Business Suite${FT?' y Ads Manager':''} (consultados el 22/12/2026). LinkedIn solo conserva 12 meses de analítica.</li>
 <li><b>Vistas previas:</b> imágenes tomadas de cada publicación en Meta Business Suite y en la página de LinkedIn; en los carruseles se muestra la primera lámina. LinkedIn registra los carruseles como «documento».</li>
 <li><b>Community Management:</b> Meta Business Suite › Insights › Mensajes, 1 ene – 21 dic 2026.</li></ul>`;

/* ---------- navegación activa ---------- */
const links=[...document.querySelectorAll('.side-a')],ml=[...document.querySelectorAll('#mnav a')],fill=$('side-fill');
const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){const id=e.target.id;let past=true;links.forEach(a=>{const on=a.dataset.t===id;a.classList.toggle('on',on);if(on)past=false;a.classList.toggle('past',past&&!on);});ml.forEach(a=>a.classList.toggle('on',a.dataset.t===id));const a=links.find(x=>x.dataset.t===id);if(a&&fill)fill.style.height=(a.offsetTop+a.offsetHeight/2)+'px';}});},{rootMargin:'-30% 0px -60% 0px'});
SECS.forEach(s=>{const el=$(s.id);if(el)io.observe(el);});
})();
/* galerías sin huecos: elige el número de columnas que llena todas las filas */
(function(){
 function fit(){document.querySelectorAll('.r3gal').forEach(g=>{const it=[...g.children].filter(x=>x.tagName==='ARTICLE');it.forEach(x=>x.style.gridColumn='');const n=it.length;if(!n)return;
  const w=g.clientWidth,gap=14,max=Math.max(1,Math.floor((w+gap)/(200+gap)));let best=max,bg=1e9;
  for(let c=max;c>=Math.max(2,max-(n>16?1:3));c--){const r=n%c,e=r?c-r:0;if(e<bg){bg=e;best=c;}if(!e)break;}
  if(n<best)best=n;g.style.gridTemplateColumns=`repeat(${best},minmax(0,1fr))`;
  const r=n%best;if(r){it[n-1].style.gridColumn=`span ${best-r+1}`;}});}
 window.r3fit=fit;fit();let t;window.addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(fit,150);});
 const obs=new MutationObserver(()=>{clearTimeout(t);t=setTimeout(fit,50);});document.querySelectorAll('.r3gal').forEach(g=>obs.observe(g,{childList:true}));
})();
/* mayúscula inicial después de cada etiqueta en negrita (hallazgos, marcas y notas) */
(function(){
 const up=s=>s.replace(/^(\s*)([a-záéíóúñü])/,(m,a,b)=>a+b.toUpperCase());
 function cap(){document.querySelectorAll('#content li b, #content p b, #content .r3marks b, #content .r3chips b').forEach(b=>{let n=b.nextSibling;while(n&&n.nodeType===3&&!n.textContent.trim())n=n.nextSibling;if(n&&n.nodeType===3)n.textContent=up(n.textContent);});
  document.querySelectorAll('#content .r3t span, #content .sub').forEach(e=>{if(e.firstChild&&e.firstChild.nodeType===3)e.firstChild.textContent=up(e.firstChild.textContent);});}
 cap();let t;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(cap,30);}).observe(document.getElementById('content'),{childList:true,subtree:true});
})();
