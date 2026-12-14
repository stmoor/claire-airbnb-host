// Detail chips: {Placeholder} -> Airbnb shortcode nodes (Slate fragment) and the chip preview.
let map={};
function loadMap(){map={};DETAILS.forEach(([n,id,l])=>map[n]={id,label:l});}

function parse(line){
  const out=[];const re=/\{([^{}]+)\}/g;let last=0,r;
  while((r=re.exec(line))){if(r.index>last)out.push(line.slice(last,r.index));out.push({name:r[1].trim(),raw:r[0]});last=re.lastIndex;}
  if(last<line.length)out.push(line.slice(last));return out;
}
function build(text){
  const frag=[],missing=new Set();
  for(const line of text.replace(/\r/g,'').split('\n')){
    const ch=[];let buf='';
    for(const p of parse(line)){
      const d=typeof p==='object'&&map[p.name];
      if(d&&d.id){ch.push({text:buf});buf='';ch.push({type:'shortcode',defaultVariable:d.label||p.name,variableId:d.id,children:[{text:''}]});}
      else{if(typeof p==='object')missing.add(p.name);buf+=typeof p==='string'?p:p.raw;}
    }
    ch.push({text:buf});frag.push({type:'paragraph',children:ch});
  }
  return {frag,missing:[...missing]};
}
function preview(text){
  return text.replace(/\r/g,'').split('\n').map(line=>parse(line).map(p=>{
    if(typeof p==='string')return esc(p);
    const d=map[p.name];return d&&d.id?`<span class="chip">${esc(p.name)}</span>`:`<span class="chip no">${esc(p.raw)}</span>`;
  }).join('')).join('\n');
}
