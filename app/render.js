// Rendering the current tab, navigation and the URL hash.
function render(){
  document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===tab));
  const groups=TABS[tab].groups(),all=groups.flatMap(g=>g.items);
  if(!all.find(x=>x.id===sel[tab]))sel[tab]=all[0]&&all[0].id;
  document.getElementById('side').innerHTML=groups.map(g=>UI.sideGroup(g.g,g.items,sel[tab])).join('');
  // On mobile the sidebar is a horizontal row: keep the selected button in view
  {const sd=document.getElementById('side'),cb=sd.querySelector('[aria-current=true]');if(cb&&sd.scrollWidth>sd.clientWidth)sd.scrollLeft=Math.max(0,cb.offsetLeft-sd.offsetLeft-(sd.clientWidth-cb.offsetWidth)/2);}
  const c=document.getElementById('content'),id=sel[tab];
  if(!all.length&&tab==='respostas'){c.innerHTML=UI.empty('Respostas rápidas',[
    ['Em breve. As respostas rápidas vão aparecer aqui, agrupadas como no Airbnb, prontas para inserir nas conversas pelo botão de respostas rápidas.'],
    ['Todas são escritas em português. Quando fizer sentido, uma resposta também pode ter uma versão escrita direto em inglês (não traduzida), para quando o hóspede fala inglês. Ela aparece pelo botão 🇺🇸 EN no cartão.',true]]);return;}
  if(!all.length){c.innerHTML=UI.empty('Em breve',[['Esta parte ainda não tem textos.']]);return;}
  c.innerHTML=tab==='mensagens'?msgCard(find(id)):tab==='anuncio'?listCard(find(id)):qrCard(find(id));
}
function go(t,id){tab=t;if(id)sel[t]=id;render();try{history.replaceState(null,'','#'+t+(sel[t]?'-'+sel[t]:''))}catch(e){}}
function fromHash(){const h=location.hash.slice(1),m=/^(mensagens|respostas|anuncio)(?:-([a-z0-9]+))?$/.exec(h);if(m){tab=m[1];if(m[2])sel[tab]=m[2];}render();}
