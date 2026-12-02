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
tutorialPages.push(
 ['Предыстория · Старый Сентфор','control','Старый Сентфор давно перестал быть обычным городом. После эвакуации территория оказалась в распоряжении семьи Говардов. За ограждениями Мёртвой зоны продолжают регистрировать явления, которым до сих пор нет исчерпывающего объяснения. Среди них — необычная активность чёрного морозника, отклонения магнитного поля и загадочная башня, фигурирующая в исследовательских материалах под названием Обскур.\n\nWARLOCK ведёт открытые медицинские исследования и закрытые научные программы. Их результаты далеко не всегда доступны общественности.'],
 ['Предыстория · Н. Говард','office2','Вам двадцать лет. Вы — Натаниэль Говард, руководитель WARLOCK. В вашем распоряжении научный персонал, инженеры, аналитики, служба безопасности и значительные финансовые ресурсы. Вы не новичок в собственной компании. Однако далеко не все документы, оставшиеся от прежних исследований, находятся в вашем распоряжении.\n\nВ течение следующих десяти рабочих дней предстоит обеспечить работу корпорации и установить связь между изменениями морозника и показаниями Обскура. Пока это обычная рабочая неделя. По крайней мере, так утверждают сотрудники.\n\nСобытия этой игры — авторская история по мотивам Теней Сентфора.'],
 ['Инструктаж · Рабочий день','office2','Начните с компьютера: прочитайте важные письма, откройте приложения и проверьте календарь. Оранжевым выделена важная корреспонденция. WARLOCK Connect содержит рабочие обсуждения подразделений, а папка «На согласование» — документы, требующие вашей резолюции.\n\nЧтение, переписки, ответы и перемещения не расходуют игровое время. Основные рабочие действия занимают 30 минут. Кнопка ожидания переводит часы к началу следующего часа. Совещания начинаются по расписанию; прийти можно в пределах назначенного часа.\n\nНеобработанные документы сохраняются на следующие дни. В 22:00 можно сдать отчёт даже при незавершённых делах, кроме неподписанного личного исследования. При выполнении плана можно уйти раньше.'],
 ['Инструктаж · Обскур','control','В закрытом секторе откройте пульт управления. Во вкладке «Документация» находится регламент № 04. Смотрите на три линии графика: нормальный диапазон 26–50 условных единиц. 0–25 — пониженная активность; 51–70 — повышенная; 71–85 — аномальная; 86–100 — критическая.\n\nОдна станция резко отличается от остальных — проверьте оборудование. Все три линии растут или падают вместе — зарегистрируйте общее изменение. При общем повышении ограничьте доступ. При понижении продолжайте наблюдение. Не спешите с выводом, пока график не отразит изменение.\n\nДля ежедневного контроля откройте «Управление», выполните контрольную сверку, сравните первоначальные и контрольные значения, откалибруйте станцию с расхождением и подпишите суточный отчёт. Это восстанавливает стабильность при верном заключении. Журнал сохраняет события.'],
 ['Инструктаж · Лаборатория','lab','Откройте каталог образцов. W-017 — контрольный материал. Новые образцы поступают по ходу кампании. Выберите микроскопию, динамику роста, резонанс, оценку токсичности или наблюдение в изоляции.\n\nЛичное исследование требует подписания протокола. Сравните результат с контрольным образцом и регламентом: 0–35 — контрольный диапазон, 36–70 — повышенный показатель, 71–100 — выраженное отклонение. Выберите интерпретацию и дальнейшее распоряжение.\n\nРаботу можно поручить лаборатории: результат будет готов на следующий рабочий день. Подпишите полученный протокол. Наблюдение в изоляции также занимает сутки. Резонанс активного образца может вызвать аномалию Обскура.'],
 ['Инструктаж · Ответственность','office2','Следите за усталостью, стабильностью башни, лояльностью и репутацией. Финансовый терминал показывает бюджет и обязательства. Не расходуйте средства без проверки резерва.\n\nАномальное воздействие на Говарда не всегда очевидно. В научном разделе компьютера доступны наблюдения медицинской службы. При необычных явлениях сверяйтесь с журналом и при необходимости прервите контакт с образцами.\n\nВажнее всего не количество подписей, а понимание происходящего. Сопоставляйте документы и наблюдения. При необходимости возвращайтесь к инструкции через главное меню или кнопку «Справка» в игре.\n\nУдачного рабочего дня, мистер Говард.']
);
let tutorialIndex=0,starting=false;
function enterGame(){menu.hidden=true;$('game').inert=false;slotStarted=!training;save();if(events[s.hour]&&!s.finished)showReminder()}
let selectedSlot=activeSlot,slotMode='continue';
function switchSlot(i,reset=false){if(!validSlot(i))return;save();sessionStorage.removeItem('warlock-training');sessionStorage.removeItem('warlock-training-slot');if(reset)localStorage.removeItem(slotKeys(i));localStorage.setItem('warlock-active-slot',String(i));sessionStorage.setItem('warlock-new-game','yes');location.reload()}
function resetAndEnter(){sessionStorage.setItem('warlock-training','yes');sessionStorage.setItem('warlock-training-slot',String(selectedSlot));sessionStorage.setItem('warlock-new-game','yes');location.reload()}
function menuPage(page='home'){
 hideReminder();menu.hidden=false;$('game').inert=true;menu.replaceChildren();menu.className='menu-'+page;
 const frame=el('section','');frame.className='menu-frame';menu.append(frame);
 const content=el('div','');content.className='menu-content';frame.append(content);
 if(page==='home'){
 const picture=el('img','');picture.className='menu-cover';picture.alt='WARLOCK: Business as Usual';picture.src='assets/cover.webp?v=8';picture.onerror=()=>{picture.hidden=true;menu.classList.add('cover-missing')};frame.prepend(picture);
 let logo=el('div','');logo.className='menu-logo';logo.append(el('small','GOSSIP SAINTFOUR PRESENTS'),el('h1','WARLOCK'),el('h2','BUSINESS AS USUAL'),el('p','Ten working days. No excuses.'));content.append(logo);
 const actions=el('div','');actions.className='menu-actions';
 const hasSave=[1,2,3].some(i=>!!readSlot(i));
 actions.append(btn('Новая игра',()=>{slotMode='new';menuPage('slots')}),btn('Продолжить',()=>{slotMode='continue';menuPage('slots')},!hasSave),btn('Правила и инструктаж',()=>{starting=false;tutorialIndex=0;menuPage('rules')}),btn('Настройки',()=>menuPage('settings')));content.append(actions);return}
 if(page==='slots'){
 content.append(btn('← Главное меню',()=>menuPage()),el('h1',slotMode==='new'?'Выберите слот для новой игры':'Выберите сохранение'));
 const list=el('div','');list.className='save-slots';content.append(list);
 for(let i=1;i<=3;i++){let saved=readSlot(i),d=saved?.data,card=el('section','');card.className='save-slot';
 card.append(el('small','СЛОТ 0'+i+(i===activeSlot&&d?' · ТЕКУЩИЙ':'')),el('h2',d?(d.finished?'Кампания завершена':'День '+(d.day+1)+' / 10 · '+d.hour+':'+String(d.minute||0).padStart(2,'0')):'Свободный слот'));
 if(d){card.append(el('p',(rooms[d.room]||'Кабинет')+' · Исследований: '+(d.research||0)),el('p','Сохранено: '+new Date(saved.updated).toLocaleString('ru-RU')));}
 card.append(btn(slotMode==='new'?(d?'Начать заново':'Новая игра'):'Загрузить',()=>{selectedSlot=i;if(slotMode==='continue'){if(i===activeSlot&&!training)enterGame();else switchSlot(i);return}starting=true;tutorialIndex=0;menuPage('rules')},slotMode==='continue'&&!d));list.append(card)}
 return
 }
 if(page==='rules'){
 const [title,bg,copy]=tutorialPages[tutorialIndex];frame.style.backgroundImage='url(assets/'+bg+'.png)';
 let top=el('div','');top.className='tutorial-top';top.append(el('small','WARLOCK / ВВОДНЫЙ ИНСТРУКТАЖ'),btn('× В меню',()=>menuPage()));content.append(top);
 let card=el('div','');card.className='tutorial-card';card.append(el('h1',title),el('p',copy));content.append(card);
 let nav=el('div','');nav.className='tutorial-nav';nav.append(btn('Назад',()=>{tutorialIndex--;menuPage('rules')},tutorialIndex===0),el('span',(tutorialIndex+1)+' / '+tutorialPages.length),btn(tutorialIndex===tutorialPages.length-1?(starting?'Начать игру':'Готово'):'Далее',()=>{if(tutorialIndex<tutorialPages.length-1){tutorialIndex++;menuPage('rules')}else if(starting){if(readSlot(selectedSlot)){menuPage('confirm')}else resetAndEnter()}else menuPage()}));content.append(nav);return
 }
 if(page==='confirm'){content.append(el('h1','Начать новую игру?'),el('p','Будет перезаписан только слот '+selectedSlot+'. Остальные сохранения останутся без изменений.'),btn('Начать заново',resetAndEnter),btn('Отмена',()=>menuPage('rules')));return}
 content.append(btn('← Главное меню',()=>menuPage()),el('h1','Настройки'),btn('Звуки уведомлений: '+(pc.sound?'вкл':'выкл'),()=>{pc.sound=!pc.sound;save();menuPage('settings')}),btn('Проверить сигнал',ping));if(window.renderAudioSettings)renderAudioSettings(content);
}
$('menu-button').onclick=()=>{if(!busy){save();menuPage()}};
if(sessionStorage.getItem('warlock-new-game')==='yes'){sessionStorage.removeItem('warlock-new-game');enterGame()}else menuPage();
