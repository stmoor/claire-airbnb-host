// Clicks: tabs, sidebar, EN toggle, copy buttons; hash changes.
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#mensagens-"],a[href^="#anuncio-"]');if(a){e.preventDefault();const m=/^#(\w+)-(\w+)$/.exec(a.getAttribute('href'));if(m){go(m[1],m[2]);window.scrollTo?.(0,0);}return;}
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.tab){go(b.dataset.tab);return;}
  if(b.dataset.sel){go(tab,b.dataset.sel);document.getElementById('content').scrollIntoView?.({block:'nearest'});return;}
  if(b.dataset.en){showEn[b.dataset.en]=!showEn[b.dataset.en];render();return;}
  if(b.dataset.copy){
    const x=find(b.dataset.id),txt=b.dataset.part!=null?x.parts[+b.dataset.part].text:(x.en&&showEn[x.id])?x.en:x.text,orig=b.innerHTML;
    (b.dataset.copy==='plain'?copyPlain(txt):copyRich(txt)).then(missing=>{
      if(b.classList.contains('icon'))b.innerHTML='✓';else b.textContent='Copiado ✓';b.classList.add('done');setTimeout(()=>{b.innerHTML=orig;b.classList.remove('done')},2500);
      toast(missing.length?`Copiado. ${missing.length} detalhe(s) foram como texto.`:'Copiado. Agora cole no Airbnb.');
    }).catch(()=>toast('O navegador não deixou copiar. Tente de novo no Chrome.'));
  }
});
window.addEventListener('hashchange',fromHash);
