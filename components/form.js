// Form rows in Airbnb's field order, and row values.
Object.assign(UI,{
  // Lista de campos, na ordem do formulário do Airbnb. Linhas vazias são ignoradas
  form:(...rows)=>`<ol class="form">\n${rows.filter(Boolean).join('\n')}\n</ol>`,
  // Uma linha do formulário: rótulo à esquerda, valor à direita. hi=true destaca em amarelo
  row:(k,v,{hi}={})=>`<li${hi?' class="hi"':''}><span class="k">${esc(k)}</span>${v}</li>`,
  // Valores de linha
  val:(s,{big}={})=>`<span class="v${big?' big':''}">${esc(s)}</span>`,
  inline:html=>`<span class="v">${html}</span>`,
  block:html=>`<div class="v">${html}</div>`,
  none:s=>`<span class="none">${esc(s)}</span>`
});
