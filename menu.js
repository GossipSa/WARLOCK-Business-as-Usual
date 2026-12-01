'use strict';
const menu=$('main-menu');
const rules=[
'Следите за расписанием. Посещение совещаний и других мероприятий остаётся на ваше усмотрение.',
'Проверяйте корпоративную почту, рассматривайте документы и отвечайте на обращения сотрудников.',
'Исследуйте чёрный морозник. Соблюдение лабораторных протоколов приветствуется.',
'Контролируйте состояние башни и ворот закрытого сектора. Игнорирование предупреждений может иметь последствия.',
'Пользуйтесь телефоном и рабочим компьютером. Не вся информация компании находится там, где ей положено быть.',
'Следите за усталостью. Кофе и сон на совещаниях помогут вам пережить рабочий день.',
'Рабочий день заканчивается в 22:00. Если основные дела выполнены, можно подписать отчёт и уйти раньше. Достоверность предоставленной информации остаётся на вашей совести.'
];

const tutorialPages=[
 ['Правила игры · 1/2','office2','Добро пожаловать в WARLOCK, мистер Говард.\n\nВам предстоит пережить десять рабочих дней в должности руководителя компании. В вашем распоряжении сотрудники, лаборатория, секретная документация и закрытый сектор. К сожалению, вместе с полномочиями вам достались и обязанности.\n\n'+rules.slice(0,4).map((r,i)=>(i+1)+'. '+r).join('\n\n')],
 ['Правила игры · 2/2','lab',rules.slice(4).map((r,i)=>(i+5)+'. '+r).join('\n\n')+'\n\nИгровое время зависит от ваших действий. Вы можете спокойно изучать документы, читать переписки и принимать решения.\n\nПомните: ваши действия, бездействие и принятые решения могут повлиять на дальнейшие события.\n\nWARLOCK благодарит вас за сотрудничество.\nЖелаем продуктивной рабочей недели. По возможности — двух.']
];
let tutorialIndex=0,starting=false;
function enterGame(){menu.hidden=true;$('game').inert=false;localStorage.setItem('warlock-started','1');if(events[s.hour]&&!s.finished)showReminder()}
function resetAndEnter(){localStorage.removeItem('warlock-v1');localStorage.setItem('warlock-started','1');sessionStorage.setItem('warlock-new-game','yes');location.reload()}
function menuPage(page='home'){
 hideReminder();menu.hidden=false;$('game').inert=true;menu.replaceChildren();menu.className='menu-'+page;
 const frame=el('section','');frame.className='menu-frame';menu.append(frame);
 const content=el('div','');content.className='menu-content';frame.append(content);
 if(page==='home'){
 const picture=el('img','');picture.className='menu-cover';picture.alt='WARLOCK: Business as Usual';picture.src='assets/cover.webp?v=8';picture.onerror=()=>{picture.hidden=true;menu.classList.add('cover-missing')};frame.prepend(picture);
 let logo=el('div','');logo.className='menu-logo';logo.append(el('small','GOSSIP SAINTFOUR PRESENTS'),el('h1','WARLOCK'),el('h2','BUSINESS AS USUAL'),el('p','Ten working days. No excuses.'));content.append(logo);
 const actions=el('div','');actions.className='menu-actions';
 const hasSave=localStorage.getItem('warlock-started')==='1'||s.day>0||s.hour>9||s.logs.length>0;
 actions.append(btn('Новая игра',()=>{starting=true;tutorialIndex=0;menuPage('rules')}),btn('Продолжить',enterGame,!hasSave),btn('Правила',()=>{starting=false;tutorialIndex=0;menuPage('rules')}),btn('Настройки',()=>menuPage('settings')));content.append(actions);return}
 if(page==='rules'){
 const [title,bg,copy]=tutorialPages[tutorialIndex];frame.style.backgroundImage='url(assets/'+bg+'.png)';
 let top=el('div','');top.className='tutorial-top';top.append(el('small','WARLOCK / ПРАВИЛА ИГРЫ'),btn('× В меню',()=>menuPage()));content.append(top);
 let card=el('div','');card.className='tutorial-card';card.append(el('h1',title),el('p',copy));content.append(card);
 let nav=el('div','');nav.className='tutorial-nav';nav.append(btn('Назад',()=>{tutorialIndex--;menuPage('rules')},tutorialIndex===0),el('span',(tutorialIndex+1)+' / '+tutorialPages.length),btn(tutorialIndex===tutorialPages.length-1?(starting?'Начать игру':'Готово'):'Далее',()=>{if(tutorialIndex<tutorialPages.length-1){tutorialIndex++;menuPage('rules')}else if(starting){if(s.day>0||s.hour>9||s.logs.length>0){menuPage('confirm')}else resetAndEnter()}else menuPage()}));content.append(nav);return
 }
 if(page==='confirm'){content.append(el('h1','Начать новую игру?'),el('p','Текущий прогресс будет удалён.'),btn('Начать заново',resetAndEnter),btn('Отмена',()=>menuPage('rules')));return}
 content.append(btn('← Главное меню',()=>menuPage()),el('h1','Настройки'),btn('Звуки уведомлений: '+(pc.sound?'вкл':'выкл'),()=>{pc.sound=!pc.sound;save();menuPage('settings')}),btn('Проверить сигнал',ping));if(window.renderAudioSettings)renderAudioSettings(content);
}
$('menu-button').onclick=()=>{if(!busy){save();menuPage()}};
if(sessionStorage.getItem('warlock-new-game')==='yes'){sessionStorage.removeItem('warlock-new-game');enterGame()}else menuPage();
