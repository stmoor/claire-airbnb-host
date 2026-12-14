// FILL: the listing. AIRBNB_LINKS is built from it; leave it unless the host asks for another link.
// short: the label in the phone dock.
// ===== FILL: the listing =====
const LISTING={
  name:'FILL: nome que a equipe usa',            // title, "Anúncios" row
  place:'FILL: cidade, UF',                       // subtitle
  url:'FILL: link do anúncio (o /h/ personalizado ou https://www.airbnb.com/rooms/<id>)',
  id:'FILL: número do anúncio (o <id> de /rooms/<id>)',
  photo:''                                        // main photo URL or uploaded asset path; empty = initials
};
const AIRBNB_LINKS=[
  {label:'Anúncio',short:'Anúncio',title:'Ver anúncio no Airbnb',href:LISTING.url,icon:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="2"/>'},
  {label:'Respostas rápidas',short:'Respostas',title:'Gerenciar respostas rápidas e mensagens programadas no Airbnb',href:'https://www.airbnb.com/hosting/messages/settings/quick-replies',icon:'<path d="M4 5h16v11H9l-5 4V5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 9h8M8 12h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'},
  {label:'Editor de anúncio',short:'Editor',title:'Abrir no editor de anúncios do Airbnb',href:'https://www.airbnb.com/hosting/listings/editor/'+LISTING.id,icon:'<path d="M4 20h4L19 9l-4-4L4 16v4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M14 6l4 4" fill="none" stroke="currentColor" stroke-width="2"/>'}
];
