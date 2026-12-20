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
// nombres largos (PPV_AD2_EOS_...) pueden cortarse en los guiones bajos para que el texto justificado no deje huecos
function brk(){const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>/[A-Za-z0-9]_[A-Za-z0-9]/.test(n.nodeValue)&&n.parentElement&&n.parentElement.closest('p,li,.cp')&&!n.parentElement.closest('a,script,style')?1:3});const L=[];while(w.nextNode())L.push(w.currentNode);L.forEach(n=>n.nodeValue=n.nodeValue.replace(/_(?!\u200b)/g,'_\u200b'));}
// Galerías: si la última fila queda incompleta, las primeras tarjetas se destacan (2×2 o 2×1) para cerrar la cuadrícula
function fillGal(g){const k=[...g.children].filter(x=>getComputedStyle(x).display!=='none');
 k.forEach(x=>{if(x.dataset.fx){x.style.gridColumn='';x.style.gridRow='';x.classList.remove('wide','feat');delete x.dataset.fx;}});
 const c=cols(g);if(c<2||k.length<2)return;const r=k.length%c;if(!r)return;let e=c-r,i=0;
 while(e>=3&&i<k.length&&k.length>=4){const x=k[i++];x.style.gridColumn='span 2';x.style.gridRow='span 2';x.classList.add('feat');x.dataset.fx=1;e-=3;}
 while(e>=1&&i<k.length){const x=k[i++];x.style.gridColumn='span 2';x.classList.add('wide');x.dataset.fx=1;e-=1;}}
function run(){brk();$$('.lgrid').forEach(fill);$$('.gal').forEach(fillGal);$$('.qa').forEach(fill);$$('.find').forEach(enFind);}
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
