const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#main-nav');
const setMenu=open=>{toggle?.setAttribute('aria-expanded',String(open));nav?.classList.toggle('is-open',open);};
toggle?.addEventListener('click',()=>setMenu(toggle.getAttribute('aria-expanded')!=='true'));
nav?.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle?.getAttribute('aria-expanded')==='true'){setMenu(false);toggle.focus();}});

const status=document.getElementById('connection-status');if(status)status.textContent='App 入门问卷快照 · '+"期权学习偏好 · 10/11题"+' · 答案仅保存在此浏览器';