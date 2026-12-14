// Header: title, subtitle, avatar (listing photo or initials), Airbnb links in the header and the hamburger menu
{
  document.getElementById('title').textContent=LISTING.name;
  document.getElementById('sub').textContent=`${LISTING.place} · Painel do anfitrião: mensagens e textos do anúncio, prontos para colar no Airbnb.`;
  const av=document.getElementById('avatar');
  if(LISTING.photo)av.style.backgroundImage=`url("${LISTING.photo.replace(/"/g,'%22')}")`;
  else av.textContent=LISTING.name.split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase();
  const link=(cls,role)=>l=>`<a class="${cls}"${role?` role="${role}"`:''} href="${esc(l.href)}" target="_blank" rel="noopener" title="${esc(l.title)}"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">${l.icon}</svg>${esc(l.label)} ↗</a>`;
  document.getElementById('links').innerHTML=AIRBNB_LINKS.map(link('lk')).join('');
  document.getElementById('menu').innerHTML=AIRBNB_LINKS.map(link('mi','menuitem')).join('');
}
