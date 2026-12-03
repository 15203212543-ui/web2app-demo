if (location.pathname.endsWith('/index.html')) {
  history.replaceState(history.state, '', './' + location.search + location.hash);
}
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#main-nav');
const setMenu=open=>{toggle?.setAttribute('aria-expanded',String(open));nav?.classList.toggle('is-open',open);};
toggle?.addEventListener('click',()=>setMenu(toggle.getAttribute('aria-expanded')!=='true'));
nav?.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle?.getAttribute('aria-expanded')==='true'){setMenu(false);toggle.focus();}});

const languageLink = document.querySelector('.language-toggle');
function matchSection() {
  if (languageLink) languageLink.hash = location.hash;
}
matchSection();
window.addEventListener('hashchange', matchSection);
