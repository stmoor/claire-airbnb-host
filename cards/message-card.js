/* ===== Cartões das abas (só montam os componentes acima) ===== */
const HOW_MSG=['No Airbnb, abra uma mensagem programada nova e deixe o editor vazio.',
 'Em Mensagem, clique no ícone de copiar no canto do texto e cole no editor do Airbnb (Ctrl+V ou Cmd+V). Os detalhes aparecem como etiquetas.',
 'Logo abaixo do texto, adicione os Anexos pelo botão do Airbnb. Eles não vêm junto com o texto.',
 'Configure Evento, Quando enviar e Horário.'];
function msgCard(m){
  const {missing}=build(m.text);const att=m.att==='Nenhum'?[]:m.att.split(', ');
  return UI.howTo('Como configurar no Airbnb',HOW_MSG)+'\n'+UI.card(
    UI.head(m.t),
    UI.section('Editar o modelo',[
      UI.row('Nome',UI.val(label(m))),
      UI.row('Mensagem',UI.textField({kind:'rich',id:m.id,label:'Copiar mensagem',text:m.text,html:m.text&&preview(m.text),pend:'Mensagem ainda não escrita.',
        warn:missing.length&&`Ainda sem código, vai como texto: ${missing.join(', ')}. Troque pelo botão de inserir detalhe.`})),
      UI.attachments(att,ATT_LINK)
    ]),
    UI.section('Programar mensagem',[
      UI.row('Anúncios',UI.val(LISTING.name)),
      UI.row('Evento',UI.val(m.ev,{big:true}),{hi:true}),
      UI.row('Quando enviar',UI.val(m.when,{big:true}),{hi:true}),
      m.hr&&UI.row('Horário',UI.val(m.hr,{big:true}),{hi:true})
    ],{sep:true})
  );
}
