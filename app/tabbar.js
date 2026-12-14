// Fixed bar: shadow once stuck, hamburger menu open/close.
{const bar=document.querySelector('.tabbar'),hdr=document.querySelector('header'),bt=document.getElementById('burger'),mn=document.getElementById('menu');
 const setOpen=o=>{mn.hidden=!o;bt.setAttribute('aria-expanded',o);};
 if('IntersectionObserver' in window){const io=new IntersectionObserver(([e])=>{bar.classList.toggle('stuck',!e.isIntersecting);if(e.isIntersecting)setOpen(false);});io.observe(hdr);}
 bt.addEventListener('click',e=>{e.stopPropagation();setOpen(mn.hidden);});
 document.addEventListener('click',e=>{if(!mn.hidden&&!e.target.closest('#menuwrap'))setOpen(false);});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')setOpen(false);});}
