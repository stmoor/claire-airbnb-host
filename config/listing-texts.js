// ===== FILL: listing texts (Textos do anúncio). Empty text = grayed placeholder. =====
// The sidebar mirrors the Airbnb listing editor:
//   g      = top-level editor section, the sidebar group ('Seu espaço', 'Guia de chegada').
//   parent = the subsection the field belongs to (Descrição, Métodos de check-in, Regras da Casa).
//            The subsection itself is an overview entry with kids:[…] and parts:[] (no text of its own).
// Keep the order of the editor: a parent comes right before its kids.
// parts: one per field; onde: Airbnb path, ' > ' separated, last step = where the text goes.
// limite / semEmoji: field rules (references/airbnb-known-behaviour.md). anexos: numbers of the messages that attach it.
const LIST=[
{id:'ldesc',g:'Seu espaço',t:'Descrição',kids:['ld0','ld1','ld2','ld3','ld4'],intro:'A seção Descrição tem cinco campos de texto. Cada um tem o seu próprio botão de copiar.',parts:[]},
{id:'ld0',g:'Seu espaço',parent:'ldesc',t:'Descrição do anúncio',
 parts:[{onde:'Editor de anúncios > Seu espaço > Descrição > Descrição do anúncio',limite:500,text:``}]},
{id:'ld1',g:'Seu espaço',parent:'ldesc',t:'Sua propriedade',
 parts:[{onde:'Editor de anúncios > Seu espaço > Descrição > Sua propriedade',text:``}]},
{id:'ld2',g:'Seu espaço',parent:'ldesc',t:'Acesso dos hóspedes',
 parts:[{onde:'Editor de anúncios > Seu espaço > Descrição > Acesso dos hóspedes',text:``}]},
{id:'ld3',g:'Seu espaço',parent:'ldesc',t:'Interação com os hóspedes',
 parts:[{onde:'Editor de anúncios > Seu espaço > Descrição > Interação com os hóspedes',text:``}]},
{id:'ld4',g:'Seu espaço',parent:'ldesc',t:'Outras informações',
 parts:[{onde:'Editor de anúncios > Seu espaço > Descrição > Outras informações',text:``}]},
{id:'l1',g:'Guia de chegada',t:'Métodos de check-in',kids:['l1a','l1b'],anexos:[2],intro:'A aba Métodos de check-in tem duas partes para configurar. Quando ela é anexada a uma mensagem, vai a aba inteira: teclado numérico, instruções e fotos.',notas:['Na mensagem programada, o anexo se chama Métodos de check-in.','Campos do anúncio não usam detalhes entre chaves.'],parts:[]},
{id:'l1a',g:'Guia de chegada',t:'Teclado numérico',parent:'l1',
 parts:[{onde:'Editor de anúncios > Guia de chegada > Métodos de check-in > Escolha um método de check-in > Adicione informações sobre o teclado numérico',text:``}]},
{id:'l1b',g:'Guia de chegada',t:'Instruções de check-in',parent:'l1',
 parts:[{onde:'Editor de anúncios > Guia de chegada > Métodos de check-in > Instruções de check-in > Editar instruções',text:``}]},
{id:'lrc',g:'Guia de chegada',t:'Regras da Casa',kids:['l2','l3','l4'],anexos:[2,3],intro:'Os textos das Regras da Casa: uma regra padrão e as duas regras adicionais (Para a estadia e Antes do check-out).',parts:[]},
{id:'l2',g:'Guia de chegada',parent:'lrc',t:'Tranque as portas no check-out',anexos:[2,3],
 parts:[{onde:'Editor de anúncios > Guia de chegada > Regras da Casa > Regras da Casa Padrão > Tranque as portas no check-out',text:``}]},
{id:'l3',g:'Guia de chegada',parent:'lrc',t:'Para a estadia',anexos:[2,3],notas:['As regras padrão do Airbnb (animais, festas, fumar, silêncio) têm campo próprio e não se repetem aqui.'],
 parts:[{onde:'Editor de anúncios > Guia de chegada > Regras da Casa > Regras adicionais > Para a estadia',limite:600,semEmoji:true,text:``}]},
{id:'l4',g:'Guia de chegada',parent:'lrc',t:'Antes do check-out',anexos:[4],notas:['É este texto que vai no anexo Instruções de checkout.'],
 parts:[{onde:'Editor de anúncios > Guia de chegada > Regras da Casa > Regras adicionais > Antes do check-out',limite:400,semEmoji:true,text:``}]},
{id:'l5',g:'Guia de chegada',t:'Manual da casa',anexos:[2,3],
 parts:[{onde:'FILL: caminho confirmado pelo anfitrião',text:``,pend:'Caminho e texto ainda não confirmados.'}]}
];
// Which attachment tag opens which listing text
const ATT_LINK={'Métodos de check-in':'l1','Regras da casa':'lrc','Instruções de checkout':'l4','Manual da casa':'l5'};
