// TikTok orgánico · solo FT Group. Datos en assets/tiktok_data.js (window.TT).
(function(){
const A=window.APP;if(!A||A.B!=='FT')return;
const {C,R,mk,f0,f1,esc,$}=A;const T=window.TT;const sec=$('tiktok');if(!sec||!T)return;
const MN=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const fd=d=>+d.slice(8)+' '+MN[+d.slice(5,7)-1];
const S=i=>T.global.reduce((a,r)=>a+(+r[i]||0),0);
const first=T.global.map(r=>r[0]).sort()[0];
const tile=(t,v,s)=>`<div class="mc"><small>${t}</small><b class="num">${v}</b><span><i>${s}</i></span></div>`;
const box=(id,t,s)=>`<div class="card v2"><div class="v2h"><h4>${t}</h4><p class="sub">${s}</p></div><div class="ch"><canvas id="${id}"></canvas></div></div>`;
const per=`desde el ${fd(first)}`;
const vids=T.videos.slice().sort((a,b)=>b.d.localeCompare(a.d));
sec.innerHTML=`<div class="sh"><div class="k">FT Group · <span class="plat">TikTok</span></div><h3>TikTok orgánico: primeros resultados</h3>
<p>Cuenta @ftgroup.metodos. La medición empieza el ${fd(first)} de 2026 con el primer video publicado; los datos se actualizan con la pestaña Data_TIKTOK_FT_ORG (corte ${esc(T.updated)}).</p></div>
<div class="mcs">${tile('Visualizaciones de video',f0(S(1)),per)}${tile('Visitas al perfil',f0(S(2)),per)}${tile('Me gusta',f0(S(3)),per)}${tile('Compartidos',f0(S(4)),per)}${tile('Seguidores nuevos',f0(S(5)),per)}</div>
<div class="grid g3"><div class="card"><h4>Videos publicados</h4><p class="sub">${vids.length} video${vids.length===1?'':'s'}. Toca la imagen o el enlace para ver el video en TikTok.</p>
<div class="gal">${vids.map(v=>`<article class="ad oc"><a class="im" href="${esc(v.url)}" target="_blank" rel="noopener" title="Ver el video en TikTok" style="display:block;position:relative">${v.img?`<img src="${R}${esc(v.img)}" alt="Video de TikTok del ${fd(v.d)}" loading="lazy">`:''}<div class="tag"><span class="pill">Video</span><span class="pill r">TikTok</span></div><span aria-hidden="true" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:58px;height:58px;border-radius:50%;background:rgba(10,20,40,.72);display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,.35)"><svg viewBox="0 0 24 24" width="26" height="26"><path d="M8 5v14l11-7z" fill="#fff"/></svg></span></a>
<div class="bd"><div class="nm">${fd(v.d)} · TikTok</div><div class="cp">${esc(v.copy)}</div>
<div class="mt"><div><small>Vistas</small><b>${f0(v.views)}</b></div><div><small>Me gusta</small><b>${f0(v.likes)}</b></div><div><small>Compart.</small><b>${f0(v.shares)}</b></div><div><small>Guard.</small><b>${f0(v.saves)}</b></div><div><small>Seguidores</small><b>${f0(v.fol)}</b></div><div><small>Completo</small><b>${f1(v.complete)}%</b></div></div>
<a class="lnk" href="${esc(v.url)}" target="_blank" rel="noopener">▶ Ver video en TikTok ↗</a></div></article>`).join('')}</div></div>
${box('tt-src','Fuente de tráfico','% de espectadores del video por origen.')}${box('tt-gen','Espectadores por género','% de espectadores.')}</div>
<div class="grid" style="margin-top:var(--gap)">${box('tt-age','Espectadores por edad','% de espectadores del video por rango de edad.')}</div>
<p class="note" style="margin-top:10px">Visualizaciones de video de la cuenta (${f0(S(1))}) y del video en su ficha (${f0(vids.reduce((a,v)=>a+v.views,0))}) vienen de dos pantallas distintas de TikTok Analytics y no tienen por qué coincidir. "Completo" = % de espectadores que vieron el video entero.</p>`;
const P=C.p1,ACC='#5b8fd6';
const tr=T.traffic.slice(),rest=Math.max(0,+(100-tr.reduce((a,r)=>a+r[1],0)).toFixed(1));if(rest>0)tr.push(['Otras fuentes',rest]);
mk('tt-src',{type:'doughnut',data:{labels:tr.map(r=>r[0]),datasets:[{data:tr.map(r=>r[1]),backgroundColor:[P,ACC,'#c9d6ea','#8fb0dc'],borderWidth:0}]},options:{cutout:'62%',plugins:{legend:{position:'bottom'},tooltip:{callbacks:{label:c=>' '+c.label+': '+f1(c.parsed)+'%'}}}}});
mk('tt-age',{type:'bar',data:{labels:T.age.map(r=>r[0]),datasets:[{label:'% espectadores',data:T.age.map(r=>r[1]),backgroundColor:T.age.map(r=>r[1]===Math.max(...T.age.map(x=>x[1]))?P:ACC),borderRadius:6,maxBarThickness:70}]},options:{plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>' '+f1(c.parsed.y)+'%'}}},scales:{y:{ticks:{callback:v=>v+'%'}}}}});
mk('tt-gen',{type:'doughnut',data:{labels:T.gender.map(r=>r[0]),datasets:[{data:T.gender.map(r=>r[1]),backgroundColor:[P,ACC],borderWidth:0}]},options:{cutout:'62%',plugins:{legend:{position:'bottom'},tooltip:{callbacks:{label:c=>' '+c.label+': '+f1(c.parsed)+'%'}}}}});
})();
