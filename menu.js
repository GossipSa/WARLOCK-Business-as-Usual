'use strict';
const menu=$('main-menu');
const rules=[
'Следите за расписанием. Посещение совещаний и других мероприятий остаётся на ваше усмотрение.',
'Проверяйте корпоративную почту, рассматривайте документы и отвечайте на обращения сотрудников.',
'Исследуйте чёрный морозник. Соблюдение лабораторных протоколов приветствуется.',
'Контролируйте состояние башни и ворот закрытого сектора. Игнорирование предупреждений может иметь последствия.',
'Пользуйтесь телефоном и рабочим компьютером. Не вся информация компании находится там, где ей положено быть.',
'Следите за усталостью. Кофе и сон на совещаниях помогут вам пережить рабочий день.',
'В конце каждого дня необходимо заполнить и подписать отчёт. Достоверность предоставленной информации остаётся на вашей совести.'
];
function enterGame(){menu.hidden=true;$('game').inert=false;localStorage.setItem('warlock-started','1');if(events[s.hour]&&!s.finished)showReminder()}
function menuPage(page='home'){
 hideReminder();menu.hidden=false;$('game').inert=true;menu.replaceChildren();menu.className='menu-'+page;
 const content=el('div','');content.className='menu-content';menu.append(content);
 if(page==='home'){
 const picture=el('img','');picture.className='menu-cover';picture.alt='WARLOCK: Business as Usual';picture.src='assets/cover.webp';picture.onerror=()=>{picture.hidden=true;menu.classList.add('cover-missing')};menu.prepend(picture);
 let logo=el('div','');logo.className='menu-logo';logo.append(el('small','GOSSIP SAINTFOUR PRESENTS'),el('h1','WARLOCK'),el('h2','BUSINESS AS USUAL'),el('p','Ten working days. No excuses.'));content.append(logo);
 const actions=el('div','');actions.className='menu-actions';
 const hasSave=localStorage.getItem('warlock-started')==='1'||s.day>0||s.hour>9||s.logs.length>0;
 actions.append(btn('Новая игра',()=>{if(hasSave&&!confirm('Начать заново? Текущий прогресс будет удалён.'))return;localStorage.removeItem('warlock-v1');localStorage.setItem('warlock-started','1');sessionStorage.setItem('warlock-new-game','yes');location.reload()}),btn('Продолжить',enterGame,!hasSave),btn('Правила',()=>menuPage('rules')),btn('Настройки',()=>menuPage('settings')));content.append(actions);return}
 content.append(btn('← Главное меню',()=>menuPage()));
 if(page==='rules'){
 content.append(el('h1','WARLOCK: BUSINESS AS USUAL'),el('h2','Добро пожаловать в WARLOCK, мистер Говард.'),el('p','Вам предстоит пережить десять рабочих дней в должности руководителя компании. В вашем распоряжении сотрудники, лаборатория, секретная документация и закрытый сектор. К сожалению, вместе с полномочиями вам достались и обязанности.'),el('h3','Правила рабочего распорядка'));
 let list=el('ol','');rules.forEach(r=>list.append(el('li',r)));content.append(list,el('p','Игровое время зависит от ваших действий. Вы можете спокойно изучать документы, читать переписки и принимать решения.'),el('p','Помните: ваши действия, бездействие и принятые решения могут повлиять на дальнейшие события.'),el('strong','WARLOCK благодарит вас за сотрудничество.'),el('p','Желаем продуктивной рабочей недели. По возможности — двух.'))
 }else{content.append(el('h1','Настройки'),btn('Звуки уведомлений: '+(pc.sound?'вкл':'выкл'),()=>{pc.sound=!pc.sound;save();menuPage('settings')}),btn('Проверить сигнал',ping))}
}
$('menu-button').onclick=()=>{if(!busy){save();menuPage()}};
if(sessionStorage.getItem('warlock-new-game')==='yes'){sessionStorage.removeItem('warlock-new-game');enterGame()}else menuPage();
