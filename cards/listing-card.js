const hasEmoji=t=>/\p{Extended_Pictographic}/u.test(t);
function partChecks(p){
  const n=[...p.text].length,over=p.limite&&n>p.limite,emo=hasEmoji(p.text);
  return [
    p.limite?{s:over?'bad':'ok',t:`${n} de ${p.limite} caracteres`}:{s:'info',t:`${n} caracteres (limite não informado)`},
    p.semEmoji?(emo?{s:'bad',t:'Tem emoji: este campo não aceita emojis'}:{s:'ok',t:'Sem emojis (este campo não aceita)'}):{s:'info',t:`${emo?'Com emojis':'Sem emojis'} (regra não informada)`}
  ];
}
function listCard(l){
  const par=l.parent&&find(l.parent),kids=(l.kids||[]).map(find);
  const an=(l.anexos||[]).slice().sort((a,b)=>a-b),nt=l.notas||[];
  return UI.card(
    UI.head(l.t,{crumb:par&&par.t,note:l.intro}),
    kids.length?UI.sec('Partes para configurar')+UI.kids(kids):'',
    ...l.parts.map((p,k)=>UI.section('Configurar no anúncio',[
      UI.row('Onde',UI.path(p.onde),{hi:true}),
      UI.row('Texto',UI.textField({kind:'plain',id:l.id,part:k,label:'Copiar texto',text:p.text,html:p.text&&esc(p.text),checks:p.text&&partChecks(p),pend:p.pend}))
    ],{sep:k>0})),
    UI.section('Informações adicionais',[
      an.length&&UI.row('Anexado à mensagem',UI.msgLinks(an)),
      nt.length&&UI.row('Observações',UI.bullets(nt))
    ],{sep:true})
  );
}
