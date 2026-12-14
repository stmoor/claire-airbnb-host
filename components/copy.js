// Copy box with the copy icon, coral copy button, chip preview, warning.
const COPY_ICON='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
Object.assign(UI,{
  // Caixa de texto com o ícone de copiar no canto. kind: 'rich' (com etiquetas) ou 'plain'
  copyBox:({kind,id,part,label,html})=>`<div class="codebox"><button class="icon" data-copy="${kind}" data-id="${id}"${part!=null?` data-part="${part}"`:''} aria-label="${esc(label)}" title="${esc(label)}">${COPY_ICON}</button>${UI.preview(html)}</div>`,
  // Botão coral de copiar (cartões de resposta rápida)
  copyBtn:({kind,id,label})=>`<button class="copy" data-copy="${kind}" data-id="${id}">${esc(label)}</button>`,
  preview:html=>`<div class="prev">${html}</div>`,
  // Aviso amarelo
  warn:s=>`<div class="warn">${esc(s)}</div>`
});
