const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#main-nav');
const setMenu=open=>{toggle?.setAttribute('aria-expanded',String(open));nav?.classList.toggle('is-open',open);};
toggle?.addEventListener('click',()=>setMenu(toggle.getAttribute('aria-expanded')!=='true'));
nav?.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle?.getAttribute('aria-expanded')==='true'){setMenu(false);toggle.focus();}});

const status=document.getElementById('connection-status');if(status)status.textContent='问卷测评在 OptiMooc App 中完成';