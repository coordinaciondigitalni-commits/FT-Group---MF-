// Ajustes finales de diseño: sin huecos en cuadrículas y galerías, y hallazgos con cifra destacada.
(function(){
const $$=(s,r)=>[...(r||document).querySelectorAll(s)];
const cols=g=>getComputedStyle(g).gridTemplateColumns.split(' ').filter(x=>x&&x!=='0px').length;
// 1) Última fila incompleta: las tarjetas que sobran se reparten todo el ancho (y pasan a formato horizontal)
function fill(g){const k=[...g.children].filter(x=>x.offsetParent!==null||getComputedStyle(x).display!=='none');
 k.forEach(x=>{if(x.dataset.fx){x.style.gridColumn='';x.classList.remove('wide');delete x.dataset.fx;}});
 const c=cols(g);if(c<2||!k.length)return;const r=k.length%c;if(!r)return;
 const last=k.slice(-r),base=Math.floor(c/r),extra=c%r;
 last.forEach((x,i)=>{const sp=base+(i<extra?1:0);x.style.gridColumn='span '+sp;x.dataset.fx=1;if(sp>1)x.classList.add('wide');});}
function run(){$$('.lgrid').forEach(fill);$$('.gal').forEach(fill);$$('.qa').forEach(fill);$$('.find').forEach(enFind);$$('.qa .q').forEach(enQA);}
// 2) Hallazgos: cada punto con su cifra clave destacada; las acciones como pasos numerados
const NUM=/(?:US)?\$\s?[\d.,]*\d|\d[\d.,]*\s?%|\b\d[\d.,]*(?:\s(?:mil|leads|clics|sesiones|posts|anuncios|seguidores|impresiones))?/gi;
const key=t=>{for(const m of t.matchAll(NUM)){const v=m[0].replace(/\s+/g,' ').trim();const w=v.replace(/[.,]+$/,'');if(/^20\d\d$/.test(w)||/^\d$/.test(w))continue;return w;}return '';};
function badge(li){if(li.dataset.en)return;li.dataset.en=1;const v=key(li.textContent);li.innerHTML=`<span class="fv${v?'':' e'}">${v||'•'}</span><span class="ft">${li.innerHTML}</span>`;li.classList.add('fi');}
function enFind(f){if(f.dataset.en)return;const uls=$$('ul',f);if(!uls.length)return;f.dataset.en=1;
 uls.forEach((ul,j)=>{const h=(ul.previousElementSibling||{}).textContent||'';const isAct=/hacer|acci|crecer/i.test(h)||(uls.length>1&&j===1);
  if(isAct){ul.classList.add('steps');$$('li',ul).forEach((li,i)=>{if(li.dataset.en)return;li.dataset.en=1;li.innerHTML=`<span class="sn">${i+1}</span><span class="ft">${li.innerHTML}</span>`;li.classList.add('fi');});}
  else{ul.classList.add('stats');$$('li',ul).forEach(badge);}});}
function enQA(q){if(q.dataset.en)return;q.dataset.en=1;const p=q.querySelector('p');if(!p)return;const v=key(p.textContent);if(!v)return;
 q.insertAdjacentHTML('afterbegin',`<span class="qv">${v}</span>`);}
let T;const sched=()=>{clearTimeout(T);T=setTimeout(run,120);};
window.addEventListener('load',()=>{run();setTimeout(run,1600);new MutationObserver(ms=>{if(ms.some(m=>m.addedNodes.length&&[...m.addedNodes].some(n=>n.nodeType===1&&!(n.classList&&(n.classList.contains('fv')||n.classList.contains('ft')||n.classList.contains('sn')||n.classList.contains('qv'))))))sched();}).observe(document.body,{childList:true,subtree:true});});
window.addEventListener('resize',sched);
})();
