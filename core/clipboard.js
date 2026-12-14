// Copying: rich (Slate fragment, chips survive the paste), plain text, and the toast.
function copyRich(text){
  const {frag,missing}=build(text);
  const enc=btoa(encodeURIComponent(JSON.stringify(frag)));
  const html=`<div data-slate-fragment="${enc}">${text.split('\n').map(l=>`<p>${esc(l)||'<br>'}</p>`).join('')}</div>`;
  let ok=false;
  const h=e=>{e.clipboardData.setData('text/plain',text);e.clipboardData.setData('text/html',html);e.clipboardData.setData('application/x-slate-fragment',enc);e.preventDefault();ok=true;};
  document.addEventListener('copy',h,true);
  try{const s=document.getElementById('sink');s.focus();s.select();document.execCommand('copy');}catch(e){}
  document.removeEventListener('copy',h,true);
  if(ok)return Promise.resolve(missing);
  return navigator.clipboard.write([new ClipboardItem({'text/html':new Blob([html],{type:'text/html'}),'text/plain':new Blob([text],{type:'text/plain'})})]).then(()=>missing);
}

function copyPlain(text){
  let ok=false;const h=e=>{e.clipboardData.setData('text/plain',text);e.preventDefault();ok=true;};
  document.addEventListener('copy',h,true);
  try{const s=document.getElementById('sink');s.focus();s.select();document.execCommand('copy');}catch(e){}
  document.removeEventListener('copy',h,true);
  if(ok)return Promise.resolve([]);try{return navigator.clipboard.writeText(text).then(()=>[]);}catch(e){return Promise.reject(e);}
}

let tt;function toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3200);}
