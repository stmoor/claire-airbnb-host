/* ===== Componentes compartilhados =====
   Cada pedaço visual da página existe uma vez só, aqui. Os cartões das abas
   (msgCard, listCard, qrCard) apenas montam estes pedaços. Mudou o estilo ou a
   marcação de um pedaço? Muda aqui e vale para todas as abas ao mesmo tempo. */
const UI={
  // Cartão: a caixa arredondada que envolve tudo de um item
  card:(...inner)=>`<article class="card">${inner.join('')}</article>`,
  // Cabeçalho do cartão: título, com "pai ›" acima e nota abaixo (opcionais)
  head:(t,{crumb,note}={})=>`${crumb?`<div class="crumb">${esc(crumb)} ›</div>`:''}<h2>${esc(t)}</h2>${note?`<p class="note">${esc(note)}</p>`:''}`,
  // Linha de topo com título e um botão à direita
  top:(t,right)=>`<div class="top"><h2>${esc(t)}</h2>${right||''}</div>`,
  // Título de seção dentro do cartão. sep=true põe a linha tracejada acima
  sec:(t,sep)=>`<h3 class="sec${sep?' sep':''}">${esc(t)}</h3>`,
  // Caixa tracejada de "em breve"
  empty:(t,paras)=>`<div class="empty"><h2>${esc(t)}</h2>${paras.map(([p,note])=>`<p${note?' class="note"':''}>${esc(p)}</p>`).join('')}</div>`,
  // Bloco "Como configurar" que abre e fecha
  howTo:(t,steps)=>`<details class="intro"><summary>${esc(t)}</summary><ol class="how">\n${steps.map(s=>`<li>${esc(s)}</li>`).join('\n')}</ol></details>`
};
