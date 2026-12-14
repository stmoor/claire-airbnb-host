function qrCard(q){
  const en=!!(showEn[q.id]&&q.en),txt=en?q.en:q.text;
  return UI.card(
    UI.top(q.t,q.en?`<button class="en" data-en="${q.id}" aria-pressed="${en}">${en?'🇧🇷 PT':'🇺🇸 EN'}</button>`:''),
    UI.form(UI.row('Mensagem',UI.block(UI.copyBtn({kind:'rich',id:q.id,label:'Copiar resposta'})+UI.preview(preview(txt)))))
  );
}
