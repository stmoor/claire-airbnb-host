// Sidebar group.
Object.assign(UI,{
  // Grupo da barra lateral
  sideGroup:(g,items,cur)=>`<div class="grp"><h3>${esc(g)}</h3>${items.map(x=>`<button data-sel="${x.id}" class="${x.parent?'child':''}" aria-current="${x.id===cur}">${esc(label(x))}</button>`).join('')}</div>`
});
