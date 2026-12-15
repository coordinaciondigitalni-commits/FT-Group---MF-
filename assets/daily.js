// Vista "Día a día": serie diaria por plataforma con selector de mes, métricas y resumen.
(function(){
const A=window.APP,DY=window.DAILY;if(!A||!DY)return;
const {B,C,mk,f0,usd,esc,$}=A;const NC=C.net||{};
const MN=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const mName=m=>MN[+m.slice(5,7)-1]+' '+m.slice(0,4);
const ma7=v=>v.map((_,i)=>{const s=v.slice(Math.max(0,i-6),i+1).filter(x=>x!=null);return s.length?s.reduce((a,b)=>a+b,0)/s.length:null;});
let N=0;
// cfg: {title, sub, rows:[[fecha,...]], metrics:[[idx,label,'usd'|'n']], color, note}
function widget(cfg){
 const id='dd'+(++N);
 const months=[...new Set(cfg.rows.map(r=>r[0].slice(0,7)))].filter(m=>cfg.rows.some(r=>r[0].startsWith(m)&&cfg.metrics.some(([i])=>(+r[i]||0)>0))).sort();
 if(!months.length)return null;
 const html=`<div class="card dd" id="${id}"><div class="ddh"><div><h4>${esc(cfg.title)}</h4><p class="sub">${esc(cfg.sub||'Barras: valor de cada día. Línea: promedio móvil de 7 días. Toca una barra para ver el detalle.')}</p></div>
  <select id="${id}-m" aria-label="Mes">${months.map(m=>`<option value="${m}">${mName(m)}</option>`).join('')}</select></div>
  ${A.chips(id+'-k',cfg.metrics.map(([i,l])=>[String(i),l]),String(cfg.metrics[0][0]))}
  <div class="ddsum" id="${id}-s"></div><div class="ch l"><canvas id="${id}-c"></canvas></div>${cfg.note?`<p class="note" style="margin-top:8px">${cfg.note}</p>`:''}</div>`;
 const init=()=>{const sel=$(id+'-m');sel.value=months[months.length-1];let K=String(cfg.metrics[0][0]);
  const draw=()=>{const m=sel.value,[i,lab,fmt]=cfg.metrics.find(x=>String(x[0])===K);
   const dim=new Date(+m.slice(0,4),+m.slice(5,7),0).getDate(),map={};cfg.rows.filter(r=>r[0].startsWith(m)).forEach(r=>map[r[0]]=r[i]);const lastD=Math.max(...cfg.rows.filter(r=>r[0].startsWith(m)).map(r=>+r[0].slice(8))),days=m===months[months.length-1]?lastD:dim;
   const ds=[...Array(days)].map((_,k)=>m+'-'+String(k+1).padStart(2,'0')),vals=ds.map(d=>map[d]===undefined||map[d]===null?null:+map[d]);
   const got=vals.filter(v=>v!=null),tot=got.reduce((a,b)=>a+b,0),best=got.length?Math.max(...got):0,bi=vals.indexOf(best),F=v=>fmt==='usd'?usd(v):f0(v);
   $(id+'-s').innerHTML=`<div><small>Suma de los días</small><b>${F(tot)}</b></div><div><small>Promedio diario</small><b>${F(got.length?tot/got.length:0)}</b></div><div><small>Mejor día</small><b>${got.length?F(best):'—'}</b><span>${bi>=0?(bi+1)+' de '+MN[+m.slice(5,7)-1]:''}</span></div><div><small>Días con datos</small><b>${got.length}</b><span>de ${dim}${days<dim?' · datos al '+days+' de '+MN[+m.slice(5,7)-1]:''}</span></div>`;
   mk(id+'-c',{type:'bar',data:{labels:ds.map(d=>+d.slice(8)),datasets:[{label:lab,data:vals,backgroundColor:vals.map(v=>v===best&&v>0?C.hi:(cfg.color||C.p1)),borderRadius:4},{label:'Promedio 7 días',type:'line',data:ma7(vals),borderColor:C.hi,backgroundColor:C.hi,pointRadius:0,tension:.35,borderWidth:2.2,spanGaps:true}]},
    options:{scales:{x:{grid:{display:false},title:{display:true,text:MN[+m.slice(5,7)-1]}},y:{beginAtZero:true,ticks:{callback:v=>fmt==='usd'?'$'+v:v.toLocaleString('en-US')}}},plugins:{tooltip:{callbacks:{title:c=>c[0].label+' de '+MN[+m.slice(5,7)-1],label:c=>c.dataset.label+': '+(c.raw==null?'sin dato':F(c.raw))}}}}});};
  sel.onchange=draw;A.bindChips(id+'-k',k=>{K=k;draw();});draw();};
 return {html,init};
}
const place=(w,el,mode)=>{if(!w||!el)return;el.insertAdjacentHTML(mode,w.html);w.init();};
const cardOf=id=>{const c=$(id);return c&&c.closest('.card');};
const gridOf=id=>{const c=$(id);return c&&(c.closest('.grid')||c.closest('.card'));};
// Facebook e Instagram: reemplaza la tarjeta de "Noviembre día a día"
const O=(DY.org||{})[B]||{};
[['fb','Facebook','Espectadores'],['ig','Instagram','Alcance']].forEach(([n,nm,rk])=>{const old=cardOf(n+'-d');if(!old||!O[n])return;const grid=old.closest('.grid');
 const w=widget({title:nm+' · día a día',rows:O[n],color:NC[n]||C.p1,metrics:[[1,'Visualizaciones'],[2,rk],[3,'Interacciones'],[4,'Clics en el enlace'],[5,'Visitas al perfil'],[6,'Seguidores nuevos']],
  note:'Meta Business Suite entrega el detalle diario de noviembre y diciembre (diciembre al 14). Los meses anteriores están en la evolución mensual.'+(n==='ig'?' En Instagram las visualizaciones diarias pueden no sumar exactamente el total del mes que reporta Meta.':'')});
 if(!w)return;old.remove();(grid||document.body).insertAdjacentHTML('afterend',w.html);w.init();});
// LinkedIn orgánico (y patrocinado en FT)
const L=(DY.li||{})[B];
if(L){const mets=[[1,'Impresiones orgánicas'],[3,'Impresiones únicas'],[4,'Clics orgánicos'],[6,'Interacciones orgánicas']];if(B==='FT')mets.splice(1,0,[2,'Impresiones patrocinadas']),mets.push([5,'Clics patrocinados']);
 place(widget({title:'LinkedIn · día a día',rows:L,color:NC.li||C.p3,metrics:mets,note:'Fuente: LinkedIn Page Analytics (Metrics). LinkedIn publica sus datos con hasta 2 días de retraso: diciembre llega al día 12.'}),gridOf('li-m'),'afterend');}
if(B==='FT'){
 place(widget({title:'Meta Ads · día a día',rows:DY.meta||[],color:C.p1,metrics:[[1,'Inversión','usd'],[6,'Clientes potenciales'],[3,'Visitas a la landing'],[4,'Clics en el enlace'],[2,'Impresiones'],[5,'Conversaciones']],note:'Suma de todas las campañas por día, según el Administrador de anuncios (junio a diciembre; la pauta cerró el 14 de diciembre). Los días sin barra no tuvieron campañas activas.'}),gridOf('cMeta'),'afterend');
 const mp={};(L||[]).forEach(r=>{if(r[2]||r[5])mp[r[0]]=[r[0],r[2],r[5],null]});(DY.liads||[]).forEach(r=>{mp[r[0]]=[r[0],r[2],r[3],r[1]]});
 place(widget({title:'LinkedIn Ads · día a día',rows:Object.values(mp).sort((a,b)=>a[0].localeCompare(b[0])),color:NC.li||C.p3,metrics:[[1,'Impresiones'],[2,'Clics'],[3,'Inversión','usd']],note:'Impresiones y clics patrocinados diarios de LinkedIn Page Analytics (todo el año). La inversión diaria está disponible para diciembre (Campaign Manager); en los demás meses la inversión se muestra mensual.'}),gridOf('cLIA'),'afterend');
}
// Ajuste de cuadrícula: la última tarjeta de una fila incompleta ocupa el ancho restante
window.__fixGrid=()=>document.querySelectorAll('.grid').forEach(g=>{const k=[...g.children].filter(x=>getComputedStyle(x).display!=='none'&&!x.hasAttribute('data-span-fixed'));const cols=getComputedStyle(g).gridTemplateColumns.split(' ').filter(Boolean).length;if(cols<2||!k.length)return;
 [...g.children].forEach(x=>{if(x.dataset.autospan){x.style.gridColumn='';delete x.dataset.autospan;}});
 const rem=k.length%cols;if(rem){const last=k[k.length-1];last.style.gridColumn=rem===1?'1 / -1':'span '+(cols-rem+1);last.dataset.autospan=1;}
 // si una tarjeta queda más baja que su fila, su gráfico crece para ocuparla (sin huecos en blanco)
 requestAnimationFrame(()=>k.forEach(c=>{const chs=[...c.querySelectorAll('.ch')].filter(x=>x.offsetHeight>0);if(!chs.length)return;const ch=chs[chs.length-1];if(ch.dataset.h0)ch.style.height=ch.dataset.h0+'px';else ch.dataset.h0=ch.offsetHeight;
  const b=c.getBoundingClientRect();let used=0;[...c.children].forEach(x=>{const r=x.getBoundingClientRect();if(r.height)used=Math.max(used,r.bottom-b.top)});const pad=parseFloat(getComputedStyle(c).paddingBottom)||0;const gap=b.height-used-pad;
  if(gap>24){ch.style.height=Math.min(ch.offsetHeight+gap,620)+'px';ch.style.flex='none';}}));});
window.addEventListener('load',()=>{__fixGrid();setTimeout(__fixGrid,1500);});window.addEventListener('resize',()=>{clearTimeout(window.__fgT);window.__fgT=setTimeout(__fixGrid,200);});
})();
