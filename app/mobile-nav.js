// Phones (760px and below): accordion list grouped by event, sticky open header, sub-tabs for child items,
// swipe and edge arrows to the next or previous item while one is open. Wraps render().
const MQ=matchMedia('(max-width:760px)');
const navItems=()=>TABS[tab].groups().flatMap(g=>g.items);
const tbH=()=>document.querySelector('.tabbar').offsetHeight;
function stepItem(d){const a=navItems(),i=a.findIndex(x=>x.id===sel[tab]),j=i+d;if(i<0||j<0||j>=a.length)return false;go(tab,a[j].id);afterStep();return true;}
const _render=render;
render=function(){_render();if(MQ.matches)mob();else unmob();};
MQ.addEventListener?.('change',()=>render());
{let sx=0,sy=0,ok=false;const m=document.querySelector('main');
 m.addEventListener('touchstart',e=>{const t=e.touches[0];sx=t.clientX;sy=t.clientY;ok=MQ.matches&&canSwipe()&&!e.target.closest('.noswipe,textarea,input');},{passive:true});
 m.addEventListener('touchend',e=>{if(!ok)return;ok=false;const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;
  if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(dy)){if(!stepItem(dx<0?1:-1))toast(dx<0?'Este é o último.':'Este é o primeiro.');}},{passive:true});}
let accOpen=/^#\w+-\w+$/.test(location.hash)?true:false;
const CHEV='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const canSwipe=()=>accOpen;
function afterStep(){const h=document.querySelector('.ai.open');if(h)window.scrollTo(0,h.getBoundingClientRect().top+scrollY-tbH()-8);}
function unmob(){document.querySelectorAll('.swa').forEach(b=>b.hidden=true);}
function mob(){
  document.documentElement.style.setProperty('--tbh',tbH()+'px');
  const c=document.getElementById('content');if(!navItems().length)return;
  const card=c.innerHTML,cur=find(sel[tab]),top=cur&&cur.parent?cur.parent:sel[tab];
  const groups=TABS[tab].groups();
  let h='';
  for(const g of groups){
    const items=g.items.filter(x=>!x.parent);if(!items.length)continue;
    h+=`<h3 class="ag">${esc(g.g)}</h3>`;
    for(const x of items){
      const open=accOpen&&x.id===top;
      h+=`<section class="ai${open?' open':''}"><button class="ah" data-acc="${x.id}" aria-expanded="${open}"><span>${esc(label(x))}</span>${CHEV}</button>`;
      if(open){
        const kids=(x.kids||[]).map(find).filter(Boolean);
        const st=kids.length?`<div class="subtabs noswipe">${[x,...kids].map(k=>`<button data-sub="${k.id}" aria-current="${k.id===sel[tab]}">${k===x?'Visão geral':esc(label(k))}</button>`).join('')}</div>`:'';
        h+=`<div class="ab">${st}${card}<button class="fold" data-fold="1">Fechar e voltar à lista</button></div>`;
      }
      h+='</section>';
    }
  }
  c.innerHTML=`<div class="acc${accOpen?' has-open':''}">${h}</div>`;
  {const a=navItems(),i=a.findIndex(x=>x.id===sel[tab]);let L=document.getElementById('swl'),R=document.getElementById('swr');
   if(!L){document.body.insertAdjacentHTML('beforeend',`<button id="swl" class="swa l" data-sw="-1" aria-label="Item anterior">${CHEV}</button><button id="swr" class="swa r" data-sw="1" aria-label="Próximo item">${CHEV}</button>`);L=document.getElementById('swl');R=document.getElementById('swr');}
   L.hidden=!(accOpen&&i>0);R.hidden=!(accOpen&&i>=0&&i<a.length-1);}
  const sb=c.querySelector('.subtabs [aria-current=true]');if(sb){const r=sb.parentNode;r.scrollLeft=sb.offsetLeft-r.offsetLeft-12;}
}
document.addEventListener('click',e=>{
  const w=e.target.closest('[data-sw]');if(w){stepItem(+w.dataset.sw);return;}
  const b=e.target.closest('[data-acc],[data-sub],[data-fold]');if(!b)return;
  if(b.dataset.fold){const id=find(sel[tab]);accOpen=false;render();const el=document.querySelector(`[data-acc="${id&&id.parent||sel[tab]}"]`);el&&el.scrollIntoView({block:'center'});return;}
  if(b.dataset.sub){go(tab,b.dataset.sub);return;}
  const id=b.dataset.acc,cur=find(sel[tab]),top=cur&&cur.parent?cur.parent:sel[tab];
  if(accOpen&&id===top){accOpen=false;render();return;}
  accOpen=true;go(tab,id);afterStep();
});
document.addEventListener('click',e=>{if(e.target.closest('.tabs button[data-tab]'))accOpen=false;},true);
document.addEventListener('click',e=>{if(e.target.closest('a[href^="#mensagens-"],a[href^="#anuncio-"]'))accOpen=true;},true);
