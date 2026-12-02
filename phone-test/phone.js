'use strict';
(()=>{
const root=document.documentElement;
const bar=el('nav','');bar.id='phone-nav';bar.setAttribute('aria-label','Разделы');
const tabs=[['rooms','Локации'],['actions','Действия'],['tasks','Задачи'],['status','Статус']];
function choose(id){root.dataset.phoneTab=id;for(const b of bar.children)b.setAttribute('aria-pressed',String(b.dataset.tab===id));$('left-sidebar').scrollTop=0;$('right-sidebar').scrollTop=0}
for(const [id,label] of tabs){const b=btn(label,()=>choose(id));b.dataset.tab=id;bar.append(b)}
$('game').append(bar);choose('actions');
$('rooms').addEventListener('click',e=>{if(e.target.closest('button'))choose('actions')});
const update=()=>{const p=$('panel'),c=$('computer'),b=$('book-overlay');root.classList.toggle('phone-modal',!c.hidden||!p.hidden&&!p.classList.contains('conference-docked')||!!b&&!b.hidden);root.classList.toggle('phone-meeting',!p.hidden&&p.classList.contains('conference-docked'))};
const observer=new MutationObserver(update);for(const n of [$('panel'),$('computer'),$('book-overlay')])if(n)observer.observe(n,{attributes:true,attributeFilter:['hidden','class']});update();
})();
