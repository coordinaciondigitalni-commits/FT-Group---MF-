// Cierre de la pauta 2026 (Meta y LinkedIn) · hallazgos y recomendaciones 2027 · solo FT Group.
(function(){
const A=window.APP;if(!A||A.B!=='FT')return;
const {D,C,mk,f0,usd,pct,esc,$}=A;
const sec=$('cierre');if(!sec)return;
const X=window.EXT||{},LIA=X.liaMonth||{};
const MS=['2026-06','2026-07','2026-08','2026-09','2026-10','2026-11','2026-12'];
const LAB={'2026-06':'jun','2026-07':'jul','2026-08':'ago','2026-09':'sep','2026-10':'oct','2026-11':'nov','2026-12':'dic*'};
const mm=m=>D.meta.monthly.find(r=>r.m===m)||{};
const S=(rows,k)=>rows.reduce((a,r)=>a+(+r[k]||0),0);
const M=MS.map(mm),L=MS.map(m=>LIA[m]||{});
const mSp=S(M,'spend'),mLd=S(M,'leads'),mLpv=S(M,'lpv'),mImp=S(M,'impr');
const A1=M.slice(0,4),A2=M.slice(4);
const a1Sp=S(A1,'spend'),a1Ld=S(A1,'leads'),a2Sp=S(A2,'spend'),a2Ld=S(A2,'leads');
const lSp=S(L,'spend'),lLp=S(L,'lp'),lImp=S(L,'impr');
const liConv=(D.liAds||[]).reduce((a,r)=>a+(+r.conv||0),0);
const camps=D.meta.camps.filter(c=>c.m==='2026-12');
const ni=camps.find(c=>!/GT_/.test(c.camp))||{},gt=camps.find(c=>/GT_/.test(c.camp))||{};
const nov=mm('2026-11'),dic=mm('2026-12');
const ads=D.meta.ads;
const win=ads.find(a=>a.m==='2026-11'&&/CRECIMIENTO_LAURA_V1/.test(a.ad))||{};
const jes=ads.filter(a=>a.m==='2026-11'&&/JESSE/.test(a.ad));
const jesSp=S(jes,'spend'),jesLd=S(jes,'leads');
const tile=(t,v,s)=>`<div class="mc"><small>${t}</small><b class="num">${v}</b><span><i>${s}</i></span></div>`;
const MINI=[];const ACC='#5b8fd6',SOFT='#c9d6ea';
const card=(t,ic,ins,acc,imp,plat,mt)=>{let top='';if(mt){const id='cim'+MINI.length;MINI.push({id,...mt});
 const dl=mt.delta!=null?`<em class="${mt.good?'gd':'bd'}">${mt.delta>=0?'↑':'↓'} ${Math.abs(mt.delta).toFixed(0)}%</em> `:'';
 top=`<div class="lm${mt.type==='hbar'?' bar':''}"><div class="lmv"><small>${mt.label}</small><b class="num">${mt.val}</b><span>${dl}<i>${mt.sub||''}</i></span></div><div class="lms"><canvas id="${id}"></canvas></div></div>`;}
 return `<article class="lc"><header><div><span class="lp">${plat}</span><h5>${t}</h5></div></header>${top}<div class="lbs"><div class="lb"><h6>Hallazgo</h6><p>${ins}</p></div><div class="lb"><h6>Recomendación 2027</h6><p>${acc}</p></div><div class="lb"><h6>Meta para 2027</h6><p>${imp}</p></div></div></article>`;};
const drawMini=()=>MINI.forEach(m=>{const h=m.type==='hbar',fm=m.fmt||f0,n=m.data.length;
 mk(m.id,{type:h||m.type==='bar'?'bar':'line',data:{labels:m.labels,datasets:[{data:m.data,borderColor:ACC,borderWidth:2,tension:.35,spanGaps:true,fill:false,
  pointRadius:m.data.map((x,i)=>m.type==='line'&&i===n-1?3.5:0),pointBackgroundColor:ACC,
  backgroundColor:m.data.map((x,i)=>(m.hl?m.hl(i):(h&&i===0))?C.p1:(h?SOFT:ACC)),borderRadius:4,maxBarThickness:h?14:18}]},
  options:{indexAxis:h?'y':'x',plugins:{legend:{display:false},tooltip:{displayColors:false,callbacks:{label:c=>fm(c.raw)}}},
  scales:{x:{display:!h,grid:{display:false},border:{display:false},ticks:{font:{size:9},color:'#6b7b92',maxRotation:0,autoSkip:true,maxTicksLimit:4}},y:{display:h,beginAtZero:true,grid:{display:false},border:{display:false},ticks:{font:{size:9.5},color:'#6b7b92'}}},layout:{padding:{top:4,right:6}}}});});
const box=(id,t,s)=>`<div class="card v2"><div class="v2h"><h4>${t}</h4><p class="sub">${s}</p></div><div class="ch"><canvas id="${id}"></canvas></div></div>`;

sec.innerHTML=`<div class="sh"><div class="k">FT Group · <span class="plat">Pauta Meta y LinkedIn</span></div><h3>Cierre de pauta 2026 · hallazgos y recomendaciones para 2027</h3>
<p>La pauta de Meta (Nicaragua y Guatemala) y de LinkedIn Ads cerró el 14 de diciembre de 2026. Periodo analizado: junio a diciembre de 2026 (diciembre hasta el 14).</p></div>
<div class="mcs">${[
 tile('Inversión total en pauta',usd(mSp+lSp),'Meta '+usd(mSp)+' · LinkedIn '+usd(lSp)),
 tile('Meta · clientes potenciales',f0(mLd),'CPL del año '+usd(mSp/mLd)),
 tile('Meta · CPL etapa conversión',usd(a2Sp/a2Ld),'oct–dic: '+f0(a2Ld)+' leads con '+usd(a2Sp)),
 tile('Meta · CPL etapa alcance',usd(a1Sp/Math.max(a1Ld,1)),'jun–sep: '+f0(a1Ld)+' leads con '+usd(a1Sp)),
 tile('LinkedIn · clics a la landing',f0(lLp),usd(lSp/lLp)+' por clic · '+f0(liConv)+' conversiones registradas'),
 tile('CPM diciembre',usd(dic.cpm)+' / '+usd(LIA['2026-12'].spend/LIA['2026-12'].impr*1000),'Meta / LinkedIn')
].join('')}</div>
<div class="grid g2">${box('ciSp','Inversión mensual y CPL de Meta','Barras: inversión por plataforma. Línea: costo por cliente potencial en Meta (eje derecho).')}${box('ciCost','Costo por visita a la landing','Meta: costo por visita a la página de destino. LinkedIn: costo por clic a la landing.')}</div>
<h4 style="margin:22px 0 10px">Hallazgos y recomendaciones</h4>
<div class="lgrid">${[
 card('Lo que funcionó: objetivo de conversión al diagnóstico','target',
  `De junio a septiembre se invirtieron ${usd(a1Sp)} en campañas de alcance, tráfico y mensajes: clics muy baratos, pero solo ${f0(a1Ld)} clientes potenciales. Desde octubre, con la inversión concentrada en campañas de conversión hacia /diagnostico-etapa-crecimiento, ${usd(a2Sp)} generaron ${f0(a2Ld)} (CPL ${usd(a2Sp/a2Ld)}).`,
  'Arrancar 2027 con una campaña de conversión siempre activa hacia el diagnóstico, más una de remarketing a quienes visitaron la landing sin enviar el formulario. No volver a repartir el presupuesto en campañas pequeñas de alcance o mensajes.',
  'CPL igual o menor a US$25 en Meta y al menos 30 clientes potenciales al mes.','Meta',{label:'CPL oct–dic',val:usd(a2Sp/a2Ld),delta:(a2Sp/a2Ld-a1Sp/Math.max(a1Ld,1))/(a1Sp/Math.max(a1Ld,1))*100,good:true,sub:'vs jun–sep · leads por mes',type:'bar',labels:MS.map(m=>LAB[m]),data:M.map(r=>r.leads||0),hl:i=>i>=4}),
 card('El ángulo "crecimiento / diagnóstico" gana','people',
  `En noviembre, PPV_AD2_EOS_CRECIMIENTO_LAURA_V1 consiguió ${f0(win.leads)} clientes potenciales a ${usd(win.cpl)} cada uno. Los anuncios de "tracción" (Jesse) gastaron ${usd(jesSp)} y lograron ${f0(jesLd)}.`,
  'Producir 3–4 variantes del ángulo ganador (vocera, pregunta sobre la etapa de la empresa, llamado a "conocé tu etapa") y renovarlas cada 3–4 semanas. Regla de corte: pausar un anuncio que gaste el doble del CPL objetivo sin generar leads.',
  'Mantener el CPL del anuncio principal por debajo de US$20.','Meta',{label:'Leads nov · Crecimiento',val:f0(win.leads),sub:'frente a '+f0(jesLd)+' de Tracción',type:'hbar',labels:['Crecimiento','Tracción'],data:[win.leads||0,jesLd]}),
 card('El CPL subió en diciembre','chart',
  `El CPL pasó de ${usd(nov.cpl)} en noviembre a ${usd(dic.cpl)} en diciembre, el CPM de ${usd(nov.cpm)} a ${usd(dic.cpm)} y el CPC de ${usd(nov.cpc)} a ${usd(dic.cpc)}: misma pieza creativa durante semanas, menos volumen y temporada de fin de año.`,
  'Planificar renovaciones de creativo antes de que el CPL suba más de 30% sobre el del mes anterior y reducir la inversión en las dos últimas semanas de diciembre.',
  'Alerta automática cuando el CPL semanal supere en 30% al promedio del mes.','Meta',{label:'CPL diciembre',val:usd(dic.cpl),delta:(dic.cpl-nov.cpl)/nov.cpl*100,good:false,sub:'vs nov · CPL por mes',type:'line',labels:MS.map(m=>LAB[m]),data:M.map(r=>r.cpl&&r.cpl<120?r.cpl:null),fmt:usd}),
 card('Guatemala todavía no es eficiente','target',
  `La prueba en Guatemala (desde el 4 de diciembre) costó ${usd(gt.spend)} por ${f0(gt.leads)} clientes potenciales (CPL ${usd(gt.cpl)}, CPC ${usd(gt.cpc)}), frente a Nicaragua con ${usd(ni.cpl)} de CPL y ${usd(ni.cpc)} de CPC en el mismo mes.`,
  'Retomarla solo con presupuesto propio, textos y landing adaptados a Guatemala y una prueba de 4 semanas con tope de CPL.',
  'CPL en Guatemala igual o menor a US$35; si no se alcanza en 4 semanas, pausar.','Meta',{label:'CPL Guatemala',val:usd(gt.cpl),sub:'Nicaragua: '+usd(ni.cpl),type:'hbar',labels:['Guatemala','Nicaragua'],data:[gt.cpl||0,ni.cpl||0],fmt:usd}),
 card('LinkedIn genera tráfico calificado, pero no se mide la conversión','people',
  `Con ${usd(lSp)} LinkedIn llevó ${f0(lLp)} clics a la landing (${usd(lSp/lLp)} cada uno, ${f0(lImp)} impresiones), con CTR de 2–3%; sin embargo Campaign Manager solo registra ${f0(liConv)} conversiones en el año y su CPM de diciembre (${usd(LIA['2026-12'].spend/LIA['2026-12'].impr*1000)}) es unas cuatro veces el de Meta.`,
  'Activar la conversión "diagnóstico enviado" con el Insight Tag o usar formularios Lead Gen de LinkedIn; usarlo para audiencias de empresas de 200+ empleados y las industrias que más interactúan, con un tope de costo por lead. Asignarle 25–30% del presupuesto hasta que demuestre leads.',
  'Conversiones medidas en LinkedIn desde enero y costo por lead definido antes de subir la inversión.','LinkedIn',{label:'Costo por clic a la landing',val:usd(lSp/lLp),sub:f0(lLp)+' clics · clics a la landing por mes',type:'bar',labels:MS.map(m=>LAB[m]),data:L.map(r=>r.lp||0),hl:i=>i===6}),
 card('Un lead no es una persona: hay que medir calidad','chart',
  `Los ${f0(dic.leads)} clientes potenciales de Meta en diciembre y los eventos generate_lead de GA4 cuentan envíos, no personas: al 9 de diciembre, los 42 eventos generate_lead del mes venían de solo 8 usuarios. Todos los anuncios ya llevan UTM, pero hoy no se sabe cuántos leads se convirtieron en reuniones o clientes.`,
  'Guardar los UTM de cada anuncio junto con el lead en el formulario y el CRM, deduplicar leads por correo y registrar su avance (lead calificado, reunión, propuesta, cliente) para comparar campañas y anuncios "Más allá del CPL".',
  'Reportar en 2027 costo por lead calificado y por cliente, no solo CPL.','Meta y LinkedIn',{label:'Envíos por persona',val:'5.3',sub:'42 eventos de 8 usuarios (al 9 dic)',type:'hbar',labels:['Eventos','Usuarios'],data:[42,8]}),
 card('Antes de reactivar: presupuesto y calendario','target',
  'La pauta de Meta y LinkedIn cerró el 14 de diciembre; la última quincena del año tuvo el CPL más alto desde octubre.',
  'Definir presupuesto mensual 2027 (sugerido: 70% Meta / 30% LinkedIn), y reactivar en la segunda semana de enero con creativos nuevos y el seguimiento de leads del punto anterior listo.',
  'Pauta activa desde el 11 de enero de 2027 con medición completa.','Meta y LinkedIn',{label:'Inversión 2026',val:usd(mSp+lSp),sub:'Meta '+f0(mSp/(mSp+lSp)*100)+'% · LinkedIn '+f0(lSp/(mSp+lSp)*100)+'% · sugerido 70/30',type:'hbar',labels:['Meta','LinkedIn'],data:[mSp,lSp],fmt:usd})
].join('')}</div>
<p class="note" style="margin-top:12px">* Diciembre hasta el 14. CPL de Meta = inversión ÷ clientes potenciales reportados por Meta (evento Lead). Fuentes: Administrador de anuncios de Meta, LinkedIn Campaign Manager y GA4, validados contra la Google Sheet "Data FT Group - MF".</p>`;

drawMini();
const labels=MS.map(m=>LAB[m]);
mk('ciSp',{type:'bar',data:{labels,datasets:[
 {label:'Meta',data:M.map(r=>r.spend||0),backgroundColor:C.p1,borderRadius:4,yAxisID:'y'},
 {label:'LinkedIn',data:L.map(r=>r.spend||0),backgroundColor:C.li||C.p3,borderRadius:4,yAxisID:'y'},
 {type:'line',label:'CPL Meta',data:M.map(r=>r.cpl&&r.cpl<120?r.cpl:null),borderColor:C.hi||'#f26a21',backgroundColor:C.hi||'#f26a21',tension:.3,spanGaps:true,yAxisID:'y1'}]},
 options:{plugins:{legend:{position:'bottom'},tooltip:{callbacks:{label:c=>c.dataset.label+': '+usd(c.parsed.y)}}},scales:{y:{beginAtZero:true,ticks:{callback:v=>'$'+v}},y1:{position:'right',beginAtZero:true,grid:{display:false},ticks:{callback:v=>'$'+v}}}}});
mk('ciCost',{type:'line',data:{labels,datasets:[
 {label:'Meta · costo por visita a la landing',data:M.map(r=>r.lpv?r.spend/r.lpv:null),borderColor:C.p1,backgroundColor:C.p1,tension:.3},
 {label:'LinkedIn · costo por clic a la landing',data:L.map(r=>r.lp?r.spend/r.lp:null),borderColor:C.li||C.p3,backgroundColor:C.li||C.p3,tension:.3}]},
 options:{plugins:{legend:{position:'bottom'},tooltip:{callbacks:{label:c=>c.dataset.label+': '+usd(c.parsed.y)}}},scales:{y:{beginAtZero:true,ticks:{callback:v=>'$'+v.toFixed(2)}}}}});
})();
