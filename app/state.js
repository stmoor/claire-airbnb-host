// Tabs, selection state and item lookup.
const TABS={
 mensagens:{groups:()=>[...EVENT_ORDER,...new Set(MSGS.map(m=>m.ev).filter(e=>!EVENT_ORDER.includes(e)))].map(g=>({g,items:MSGS.filter(m=>m.ev===g)})).filter(g=>g.items.length)},
 respostas:{groups:()=>groupBy(QR)},
 anuncio:{groups:()=>groupBy(LIST)}
};
function groupBy(arr){const o=[];arr.forEach(x=>{let g=o.find(y=>y.g===x.g);if(!g)o.push(g={g:x.g,items:[]});g.items.push(x);});return o;}
const label=x=>x.t.replace(/^\d+\.\s*/,'');
let tab='mensagens';const sel={};const showEn={};
function find(id){return [...MSGS,...LIST,...QR].find(x=>x.id===id);}
