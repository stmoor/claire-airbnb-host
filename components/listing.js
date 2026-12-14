// Listing-text pieces: attachment tags, "Onde" path, checks, bullets, message links, child parts.
const CHECK_MARK={ok:'✓',bad:'✗',info:'•'};
Object.assign(UI,{
  // Etiqueta de anexo 📎. Com href vira link para o texto do anúncio
  tag:(name,href)=>href?`<a class="tag" href="${href}" title="Abrir o texto em Textos do anúncio">📎 ${esc(name)}</a>`:`<span class="tag">📎 ${esc(name)}</span>`,
  // Passos numerados de "Onde": "A > B > C" vira 1, 2, 3, com "← o texto vai aqui" no último
  path:onde=>{const a=onde.split(' > '),z=a.length-1;return `<ol class="v path">${a.map((x,i)=>`<li${i===z?' class="last"':''}><span class="st">${esc(x)}${i===z?' <span class="here">← o texto vai aqui</span>':''}</span></li>`).join('')}</ol>`;},
  // Linha de conferências embaixo do texto: [{s:'ok'|'bad'|'info', t:'...'}]
  checks:items=>`<ul class="checks">${items.map(({s,t})=>`<li class="${s}">${CHECK_MARK[s]} ${esc(t)}</li>`).join('')}</ul>`,
  // Lista com marcadores (observações)
  bullets:items=>`<ul class="v list">${items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`,
  // Links numerados para mensagens programadas
  msgLinks:ns=>`<ul class="v msgs">${ns.map(n=>{const m=MSGS.find(x=>x.id==='m'+n);return `<li><a href="#mensagens-m${n}"><span class="num">${n}</span><span class="nm">${esc(m?label(m):'')}</span></a></li>`;}).join('')}</ul>`,
  // Botões para as partes filhas de um item
  kids:ks=>`<ul class="kids">${ks.map(k=>`<li><button data-sel="${k.id}">${esc(k.t)} ›</button></li>`).join('')}</ul>`
});
