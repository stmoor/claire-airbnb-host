// Phones: listing pill and dock links, built from the config; sync text mirrored into the compact header;
// the dock shows only near the end of the page.
{
  const ini=LISTING.name.split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase();
  const lav=document.getElementById('mav');
  if(LISTING.photo){lav.style.backgroundImage=`url("${LISTING.photo.replace(/"/g,'%22')}")`;}else lav.textContent=ini;
  document.getElementById('mname').textContent=LISTING.name;
  document.getElementById('dock').innerHTML=AIRBNB_LINKS.map(l=>`<a href="${esc(l.href)}" target="_blank" rel="noopener" title="${esc(l.title)}"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">${l.icon}</svg><span>${esc(l.short||l.label)}</span></a>`).join('');
}
{const si=document.getElementById('syncInfo'),ms=document.getElementById('msync');
 new MutationObserver(()=>{ms.textContent=si.textContent;ms.title=si.title;}).observe(si,{childList:true,characterData:true,subtree:true,attributes:true});
 const dock=document.getElementById('dock');let lastY=scrollY;
 addEventListener('scroll',()=>{const y=scrollY,atEnd=innerHeight+y>=document.documentElement.scrollHeight-60;
  void lastY;dock.classList.toggle('show',atEnd);},{passive:true});
 const chk=()=>dock.classList.toggle('show',innerHeight+scrollY>=document.documentElement.scrollHeight-60);chk();new ResizeObserver(chk).observe(document.body);
 }
