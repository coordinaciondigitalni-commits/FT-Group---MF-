// Marco de KPIs · MF: medición por plataforma · FT: North Star, frentes y embudo de negocio.
(function(){
const {D,B,C,NAME,mk,f0,f1,f2,usd,pct,ml,mL,esc,$,sum}=window.APP;
const X=window.EXT||{},DEC=X.dec||{},XG=X.ga||{};
const sec=$('kpis');if(!sec)return;
const MSET=['2026-06','2026-07','2026-08','2026-09','2026-10','2026-11','2026-12'];
let MS='2026-11';
const prev=m=>{const i=MSET.indexOf(m);return i>0?MSET[i-1]:null;};
const hasN=v=>v!=null&&!isNaN(v)&&isFinite(v);
const ACC=B==='FT'?'#f26a21':'#e50f19',NAVY=B==='FT'?'#16243a':'#2b4066';

// ---------- datos por mes ----------
const orgM=(net,m)=>{if(m==='2026-12')return ((DEC.org||{})[B]||{})[net]||null;return (D.org[B][net]||[]).find(r=>r.m===m)||null;};
const liM=m=>m==='2026-12'?((DEC.li||{})[B]||null):(D.li[B].monthly.find(r=>r.m===m)||null);
const posts=(net,m)=>(D.org[B].nov||[]).concat(D.org[B].top||[]).filter((p,i,a)=>p.net===net&&String(p.d).startsWith(m)&&a.findIndex(q=>q.url&&q.url===p.url&&q.d===p.d)===i);
const gaDaily=[...D.ga.daily,...(DEC.ga||[])];
const gaM=m=>{const r=gaDaily.filter(d=>d.d.startsWith(m));if(!r.length)return null;const s=sum(r,'s');return {s,e:sum(r,'e'),l:sum(r,'l'),er:s?sum(r,'e')/s*100:null};};
const evM=(m,name)=>{const r=((XG.events||{})[m]||[]).find(x=>x[0]===name);return r?r[1]:null;};
const metaM=m=>D.meta.monthly.find(r=>r.m===m)||null;
const liaM=m=>(X.liaMonth||{})[m]||null;
const chM=m=>D.ga.ch.filter(r=>r.m===m);

// ---------- piezas ----------
const dl=(c,p,inv)=>{if(MS==='2026-12')return '<i>mes en curso</i>';if(!hasN(c)||!hasN(p)||!p)return '';const v=(c-p)/p*100,good=inv?v<0:v>=0;return `<em class="${good?'gd':'bd'}">${v>=0?'↑':'↓'} ${f1(Math.abs(v))}%</em>`;};
const kt=(l,v,c,p,o={})=>o.pend?`<div class="kt pend"><small>${l}</small><b>—</b><span class="tagp">${o.pend}</span></div>`:
 `<div class="kt"><small>${l}</small><b class="num">${hasN(c)||v!=='—'?v:'—'}</b><span>${dl(c,p,o.inv)}${o.note?`<i>${o.note}</i>`:''}</span></div>`;
const msel=()=>`<label class="msel"><span>Mes</span><select class="mselect kselect" aria-label="Mes de los KPIs">${MSET.map(m=>`<option value="${m}"${m===MS?' selected':''}>${mL(m)} 2026${m==='2026-12'?' (parcial)':''}</option>`).join('')}</select></label>`;
const CRM='requiere CRM',NOAPI='sin fuente aún';

// ---------- MF ----------
function renderMF(){const m=MS,p=prev(m);
 const ig=orgM('ig',m),ig0=orgM('ig',p),fb=orgM('fb',m),fb0=orgM('fb',p),li=liM(m),li0=liM(p);
 const sc=(net,mm)=>{const ps=posts(net,mm);return ps.length?ps.reduce((a,x)=>a+(+x.sh||0)+(+x.sav||0),0):null;};
 const sh=(net,mm)=>{const ps=posts(net,mm);return ps.length?ps.reduce((a,x)=>a+(+x.sh||0),0):null;};
 const sen=(D.li[B].demo.sen||[])[0]||['—',0];const th=((D.liTags||{})[B]||{}).th||[];
 const card=(name,cls,band,tiles)=>`<article class="kc ${cls}"><h4>${name}</h4><div class="kts">${tiles.join('')}</div><div class="kband">${band}</div></article>`;
 const erRows=[['Instagram',ig&&ig.er,ig0&&ig0.er],['Facebook',fb&&fb.er,fb0&&fb0.er],['LinkedIn',li&&li.ero,li0&&li0.ero]];
 sec.querySelector('.kbody').innerHTML=`
 <div class="krector"><div><small>KPI rector</small><b>Engagement rate por territorio + plataforma</b><span>Qué pasó → qué funcionó → qué aprendimos → qué optimizamos</span></div>
  <div class="krt">${erRows.map(([n,c,pv])=>`<div><small>${n}</small><b>${hasN(c)?pct(c):'—'}</b><span>${dl(c,pv)}</span></div>`).join('')}<div class="pend"><small>TikTok</small><b>—</b><span class="tagp">${NOAPI}</span></div></div></div>
 <div class="kgrid">
 ${card('Instagram','r','Visibilidad + interés + intención',[kt('Alcance',f0(ig&&ig.reach),ig&&ig.reach,ig0&&ig0.reach),kt('Reproducciones',f0(ig&&ig.vt),ig&&ig.vt,ig0&&ig0.vt),kt('Engagement rate',pct(ig&&ig.er),ig&&ig.er,ig0&&ig0.er),kt('Visitas al perfil',f0(ig&&ig.vis),ig&&ig.vis,ig0&&ig0.vis),
   hasN(sc('IG',m))?kt('Guardados + compartidos',f0(sc('IG',m)),sc('IG',m),sc('IG',p),{note:'posts del mes'}):kt('Guardados + compartidos','',null,null,{pend:'solo con posts del mes'}),kt('Crecimiento',(ig&&ig.fol>=0?'+':'')+f0(ig&&ig.fol),ig&&ig.fol,ig0&&ig0.fol,{note:'seguidores'})])}
 ${card('Facebook','n','Distribución + interacción',[kt('Alcance',f0(fb&&fb.reach),fb&&fb.reach,fb0&&fb0.reach),kt('Clics',f0(fb&&fb.clk),fb&&fb.clk,fb0&&fb0.clk),kt('Engagement',f0(fb&&fb.int),fb&&fb.int,fb0&&fb0.int,{note:'interacciones'}),kt('Reproducciones',f0(fb&&fb.vt),fb&&fb.vt,fb0&&fb0.vt),
   hasN(sh('FB',m))?kt('Compartidos',f0(sh('FB',m)),sh('FB',m),sh('FB',p),{note:'posts del mes'}):kt('Compartidos','',null,null,{pend:'solo con posts del mes'}),kt('Crecimiento',(fb&&fb.fol>=0?'+':'')+f0(fb&&fb.fol),fb&&fb.fol,fb0&&fb0.fol,{note:'seguidores'})])}
 ${card('LinkedIn','n','Local B2B ≠ international',[kt('Impresiones',f0(li&&li.io),li&&li.io,li0&&li0.io),kt('Engagement rate',pct(li&&li.ero),li&&li.ero,li0&&li0.ero),kt('Clics',f0(li&&li.co),li&&li.co,li0&&li0.co),hasN(li&&li.pv)?kt('Visitas a la página',f0(li.pv),li.pv,li0&&li0.pv):kt('Visitas a la página','',null,null,{pend:'al cierre del mes'}),
   kt('Comentarios',f0(li&&li.mo),li&&li.mo,li0&&li0.mo),hasN(li&&li.folTot)?kt('Crecimiento',(li.folTot>=0?'+':'')+f0(li.folTot),li.folTot,li0&&li0.folTot,{note:'seguidores'}):kt('Crecimiento','',null,null,{pend:'al cierre del mes'}),
   kt('Perfiles relevantes',esc(sen[0]),null,null,{note:f0(sen[1])+' seguidores · seniority top'}),kt('Búsquedas','',null,null,{pend:NOAPI})])}
 ${card('TikTok','r','Retención por hook / temática',['Visualizaciones / alcance','Tiempo promedio de visualización','Tasa de finalización','Engagement / compartidos','Visitas al perfil','Crecimiento'].map(l=>kt(l,'',null,null,{pend:'cuenta no conectada'})))}
 </div>
 ${th.length?`<div class="card v2 kth"><div class="v2h"><h4>Engagement rate por territorio de contenido · LinkedIn</h4><p class="sub">Temas etiquetados en las publicaciones del año. Barra: ER promedio · etiqueta: número de posts.</p></div><div class="ch"><canvas id="kTh"></canvas></div></div>`:''}`;
 if(th.length){const a=[...th].filter(x=>x.n>=1).sort((x,y)=>y.er-x.er);mk('kTh',{type:'bar',data:{labels:a.map(x=>x.k+' ('+x.n+')'),datasets:[{label:'ER %',data:a.map(x=>x.er),backgroundColor:a.map((x,i)=>i===0?ACC:NAVY),borderRadius:6,barThickness:16}]},options:{indexAxis:'y',plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>'ER '+pct(c.raw)+' · '+a[c.dataIndex].n+' posts'}}},scales:{x:{grid:{color:'rgba(16,29,48,.06)'},ticks:{callback:v=>v+'%'}},y:{grid:{display:false}}}}});}
}

// ---------- FT ----------
function renderFT(){const m=MS,p=prev(m);
 const fb=orgM('fb',m),fb0=orgM('fb',p),ig=orgM('ig',m),ig0=orgM('ig',p),li=liM(m),li0=liM(p),g=gaM(m),g0=gaM(p),me=metaM(m),me0=metaM(p),la=liaM(m),la0=liaM(p);
 const S=(...v)=>v.every(hasN)?v.reduce((a,b)=>a+b,0):null;
 const vid=x=>x?S(x.vt):null, comm=(a,b,c)=>S(a&&a.fol,b&&b.fol,c&&c.folTot);
 const spend=(a,b)=>S(a&&a.spend,b&&b.spend),reach=(a,b)=>S(a&&a.reach,b&&b.reach),impr=(a,b)=>S(a&&a.impr,b&&b.impr),clk=(a,b)=>S(a&&a.clk,b&&b.clk);
 const pl=(a,b)=>S(a&&a.leads,b&&b.conv!=null?b.conv:0); // leads de plataforma: Meta + LinkedIn
 const liConv=mm=>{const r=[...D.liAds,...(DEC.liAds||[])].filter(x=>x.m===mm);return r.length?sum(r,'conv'):0;};
 const plm=mm=>{const a=metaM(mm);return a?(+a.leads||0)+liConv(mm):null;};
 const sp=spend(me,la),sp0=spend(me0,la0),pL=plm(m),pL0=plm(p);
 const cpl=sp&&pL?sp/pL:null,cpl0=sp0&&pL0?sp0/pL0:null;
 const gl=g&&g.l,gl0=g0&&g0.l, diag=evM(m,'diagnostico_start'),diag0=evM(p,'diagnostico_start'), wa=evM(m,'whatsapp_click');
 const ch=chM(m),paid=ch.filter(r=>/Paid/.test(r.c)),paidS=paid.length?sum(paid,'s'):null,chS=ch.length?sum(ch,'s'):null;
 const lpTop=((XG.landing||{})[m]||[])[0];
 const msg=m==='2026-11'?D.org[B].msg:null,msgN=msg?(msg.FB[0]+msg.IG[0]):null;
 const camps=new Set([...D.meta.camps.filter(r=>r.m===m&&r.spend>0).map(r=>r.camp),...[...D.liAds,...(DEC.liAds||[])].filter(r=>r.m===m&&r.spend>0).map(r=>r.camp)]).size;
 const col=(t,s,cls,tiles)=>`<article class="kf ${cls}"><h4>${t}</h4><p>${s}</p><div class="kts one">${tiles.join('')}</div></article>`;
 sec.querySelector('.kbody').innerHTML=`
 <div class="kns"><small>North Star</small><b>Oportunidades comerciales calificadas provenientes de digital</b>
  <div class="knsv"><div class="pend"><small>Oportunidades del mes</small><b>—</b><span class="tagp">${CRM}</span></div><div><small>Señal más cercana hoy · leads del sitio</small><b class="num">${f0(gl)}</b><span>${dl(gl,gl0)} <i>GA4 · generate_lead</i></span></div><div><small>Diagnósticos iniciados</small><b class="num">${hasN(diag)?f0(diag):'—'}</b><span>${dl(diag,diag0)} <i>diagnostico_start</i></span></div></div></div>
 <div class="kfg">
 ${col('Contenido / orgánico','Construir relevancia, autoridad e interés.','b',[kt('Alcance FB + IG',f0(S(fb&&fb.reach,ig&&ig.reach)),S(fb&&fb.reach,ig&&ig.reach),S(fb0&&fb0.reach,ig0&&ig0.reach),{note:'incluye pauta'}),kt('ER orgánico LinkedIn',pct(li&&li.ero),li&&li.ero,li0&&li0.ero),kt('Video views FB + IG',f0(S(vid(fb),vid(ig))),S(vid(fb),vid(ig)),S(vid(fb0),vid(ig0))),
   hasN(comm(fb,ig,li))?kt('Crecimiento de comunidad',f0(comm(fb,ig,li)),comm(fb,ig,li),comm(fb0,ig0,li0),{note:'seguidores nuevos'}):kt('Crecimiento de comunidad','',null,null,{pend:'al cierre del mes'}),kt('Performance por territorio EOS','',null,null,{pend:'etiquetar contenidos'})])}
 ${col('Community management','Convertir interacción en conversaciones útiles.','o',[msgN!=null?kt('Consultas recibidas',f0(msgN),null,null,{note:'contactos FB + IG'}):kt('Consultas recibidas','',null,null,{pend:'solo noviembre'}),kt('WhatsApp desde el sitio',hasN(wa)?f0(wa):'—',wa,evM(p,'whatsapp_click'),{note:'whatsapp_click'}),kt('Response rate / tiempo','',null,null,{pend:NOAPI}),kt('Consultas calificadas → comercial','',null,null,{pend:CRM}),kt('Discovery calls desde CM','',null,null,{pend:CRM})])}
 ${col('Paid media','Generar y acelerar demanda con eficiencia.','k',[kt('Inversión Meta + LinkedIn',usd(sp),sp,sp0),kt('Reach',f0(reach(me,la)),reach(me,la),reach(me0,la0)),kt('Frecuencia Meta',hasN(me&&me.reach)?f2(me.impr/me.reach)+'x':'—',me&&me.reach?me.impr/me.reach:null,me0&&me0.reach?me0.impr/me0.reach:null,{inv:1}),
   kt('CPM combinado',impr(me,la)?usd(sp/impr(me,la)*1000):'—',impr(me,la)?sp/impr(me,la)*1000:null,impr(me0,la0)?sp0/impr(me0,la0)*1000:null,{inv:1}),kt('CTR combinado',impr(me,la)?pct(clk(me,la)/impr(me,la)*100):'—',impr(me,la)?clk(me,la)/impr(me,la):null,impr(me0,la0)?clk(me0,la0)/impr(me0,la0):null),
   kt('CPC combinado',clk(me,la)?usd(sp/clk(me,la)):'—',clk(me,la)?sp/clk(me,la):null,clk(me0,la0)?sp0/clk(me0,la0):null,{inv:1}),kt('Leads de plataforma',f0(pL),pL,pL0,{note:'Meta + LinkedIn'}),kt('CPL',cpl?usd(cpl):'—',cpl,cpl0,{inv:1}),kt('Costo por lead calificado','',null,null,{pend:CRM})])}
 ${col('Web / conversión','Convertir interés en acciones medibles.','b',[kt('Sesiones',f0(g&&g.s),g&&g.s,g0&&g0.s),kt('% sesiones de pauta',hasN(paidS)&&chS?pct(paidS/chS*100):'—',null,null,{note:'Paid Social + Paid Other'}),kt('Landing principal',lpTop?esc(lpTop[0]):'—',null,null,{note:lpTop?f0(lpTop[1])+' sesiones':(m==='2026-12'?'al cierre del mes':'')}),
   kt('Conversiones (formularios)',f0(gl),gl,gl0,{note:'generate_lead'}),kt('CVR web',g&&g.s?pct(gl/g.s*100):'—',g&&g.s?gl/g.s:null,g0&&g0.s?gl0/g0.s:null),kt('Diagnóstico iniciado',hasN(diag)?f0(diag):'—',diag,diag0)])}
 ${col('Resultado comercial','Medir calidad y avance hacia negocio.','o',['Leads calificados','Qualification rate','Oportunidades comerciales','Opportunity rate','Cost per opportunity','Propuesta / cliente'].map(l=>kt(l,'',null,null,{pend:CRM})))}
 </div>
 <div class="kchain">${['Relevancia','Intención','Conversión','Calidad','Oportunidad'].map(x=>`<span>${x}</span>`).join('<i>→</i>')}</div>
 <div class="card v2 kfun-w"><div class="v2h"><h4>Más allá del CPL: de la inversión a la calidad comercial</h4><p class="sub">${mL(m)} 2026${m==='2026-12'?' (parcial)':''}. Las etapas naranjas se completan cuando el CRM registre calificación, oportunidad y cliente.</p></div>
  <div class="kfun">${[['Spend','USD',usd(sp)],['Campaign','Campañas activas',f0(camps)],['Lead','Leads del sitio',f0(gl)],['Discovery','Asistencia',null],['Diagnóstico','Iniciados',hasN(diag)?f0(diag):'—'],['Qualified lead','Qualification rate',null,1],['Opportunity','Opportunity rate',null,1],['Client','Resultado',null,1]].map(([t,s,v,o])=>`<div class="kst${o?' o':''}${v==null?' pend':''}"><b>${t}</b><span>${s}</span><em>${v==null?(o?CRM:'sin registro'):v}</em></div>`).join('<i class="arr">→</i>')}</div>
  <div class="kbiz">${[['CPL','Costo por lead de plataforma (Meta + LinkedIn)',cpl?usd(cpl):null,'b'],['CPL sitio','Inversión ÷ leads GA4',sp&&gl?usd(sp/gl):null,'b'],['Qualification rate','% de leads calificados',null,'b'],['Opportunity rate','% de leads que llegan a oportunidad',null,'b'],['Cost per opportunity','Inversión ÷ oportunidades atribuibles a pauta',null,'o']].map(([t,s,v,c])=>`<div class="kb ${c}"><b>${t}</b><span>${s}</span><em${v==null?' class="pend"':''}>${v==null?CRM:v}</em></div>`).join('')}</div></div>`;
}

sec.innerHTML=`<div class="sh"><div class="k">${NAME} · <span class="plat">KPIs</span></div><h3>${B==='FT'?'Marco de KPIs: de contenido a negocio':'Marco de medición y KPIs'}</h3><p>${B==='FT'?'Cada frente tiene una función distinta, pero todos deben acercarnos a una misma North Star. Valores del mes elegido; el porcentaje compara con el mes anterior.':'El marco es común, pero cada plataforma aporta señales distintas sobre visibilidad, interés e intención. Valores del mes elegido frente al mes anterior.'}</p></div>
 <div class="v2bar"><div><b>${B==='FT'?'North Star · oportunidades comerciales calificadas':'KPI rector · engagement rate por territorio + plataforma'}</b><span>Los indicadores marcados "${CRM}" aparecen cuando exista lead tracking y atribución comercial.</span></div>${msel()}</div><div class="kbody"></div>`;
const render=()=>{B==='FT'?renderFT():renderMF();};
render();
document.addEventListener('change',e=>{if(e.target&&e.target.classList&&e.target.classList.contains('mselect')){MS=e.target.value;document.querySelectorAll('.mselect').forEach(s=>{if(s.value!==MS)s.value=MS;});render();}});
})();
