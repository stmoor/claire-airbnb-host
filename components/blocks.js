// Middle level: blocks that combine components, used by more than one card.
/* ===== Blocos (nível do meio): juntam peças em pedaços maiores, usados por mais de um tipo de cartão ===== */
Object.assign(UI,{
  // Seção: título + formulário. sep=true põe a linha tracejada acima. Seção sem linhas não aparece
  section:(t,rows,{sep}={})=>rows.some(Boolean)?UI.sec(t,sep)+UI.form(...rows):'',
  // Campo de texto completo: caixa com ícone de copiar, e embaixo o aviso e/ou as conferências.
  // Sem texto, mostra só o aviso de pendente
  textField:({kind,id,part,label,text,html,warn,checks,pend})=>UI.block(text
    ?UI.copyBox({kind,id,part,label,html})+(warn?UI.warn(warn):'')+(checks?UI.checks(checks):'')
    :`<div class="skel" aria-hidden="true"></div><div class="skelnote">${esc(pend||'Texto ainda não escrito.')}</div>`),
  // Linha de Anexos com as etiquetas 📎 (destacada)
  attachments:(names,links={})=>UI.row('Anexos',UI.inline(names.length?names.map(a=>UI.tag(a,links[a]&&'#anuncio-'+links[a])).join(''):UI.none('Nenhum anexo')),{hi:true})
});
