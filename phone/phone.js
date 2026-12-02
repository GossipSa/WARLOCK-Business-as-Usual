'use strict';
(()=>{
const root=document.documentElement;
for(const name of ['gesturestart','gesturechange','gestureend'])document.addEventListener(name,e=>e.preventDefault(),{passive:false});
document.addEventListener('touchstart',e=>{if(e.touches.length>1)e.preventDefault()},{passive:false});
const bar=el('nav','');bar.id='phone-nav';bar.setAttribute('aria-label','Разделы');
const tabs=[['rooms','Локации'],['actions','Действия'],['tasks','Задачи'],['status','Статус']];
const taskList=el('section','');taskList.id='phone-tasks';$('right-sidebar').prepend(taskList);
function refreshTasks(){
 const tasks=dailyTasks();taskList.replaceChildren(el('h2','План рабочего дня'),el('p',tasks.filter(x=>x[1]).length+' из '+tasks.length+' задач выполнено'));
 for(const [label,done] of tasks){let row=el('div','');row.className='phone-task-row';row.append(el('span',done?'✓':'○'),el('strong',label),el('small',done?'Выполнено':'Ожидает выполнения'));row.dataset.done=String(done);taskList.append(row)}
 taskList.append(el('p',canLeave()?'Можно оформить отчёт.':'Выполните основные задачи или дождитесь 22:00.'),btn('Расписание дня',()=>schedule()));
}
const originalRender=render;render=function(){originalRender();refreshTasks()};
function choose(id){root.dataset.phoneTab=id;if(id==='tasks')refreshTasks();for(const b of bar.children)b.setAttribute('aria-pressed',String(b.dataset.tab===id));$('left-sidebar').scrollTop=0;$('right-sidebar').scrollTop=0}
for(const [id,label] of tabs){const b=btn(label,()=>choose(id));b.dataset.tab=id;bar.append(b)}
$('game').append(bar);choose('actions');
$('rooms').addEventListener('click',e=>{if(e.target.closest('button'))choose('actions')});
const update=()=>{const p=$('panel'),c=$('computer'),b=$('book-overlay');root.classList.toggle('phone-modal',!c.hidden||!p.hidden&&!p.classList.contains('conference-docked')||!!b&&!b.hidden);root.classList.toggle('phone-meeting',!p.hidden&&p.classList.contains('conference-docked'))};
const observer=new MutationObserver(update);for(const n of [$('panel'),$('computer'),$('book-overlay')])if(n)observer.observe(n,{attributes:true,attributeFilter:['hidden','class']});update();
})();
