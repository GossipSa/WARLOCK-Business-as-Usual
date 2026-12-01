'use strict';
const howardSpeech=el('aside','');howardSpeech.id='howard-speech';const howardPortrait=el('img','');howardPortrait.src='assets/howard-portrait.webp?v=17';howardPortrait.alt='Говард';const howardCopy=el('div','');const howardLine=el('div','');howardLine.setAttribute('aria-live','polite');howardCopy.append(el('b','НАТАНИЭЛЬ ГОВАРД'),howardLine);howardSpeech.append(howardPortrait,howardCopy);$('scene').after(howardSpeech);
const remarks={
office:['Посмотрим, что на этот раз требует моего вмешательства.','Надеюсь, сегодня обойдётся без объяснительных.','Так. Что у нас по расписанию?'],
meeting:['Постарайтесь уложиться в пять минут.','Надеюсь, у этого совещания есть цель.','Начнём.'],
lab:['Посмотрим на показатели.','Необходимо проверить образцы.','Никакой самодеятельности.'],
control:['Показания должны быть в пределах нормы.','Посмотрим, насколько хорошо они выполняют свою работу.'],
lobby:['Порядок доступа менять без моего согласия не следует.','Что здесь происходит?'],
coffee:['Наконец-то.','Хотя бы с этим они справились.','Кофе. Остальное подождёт.'],
glassesOff:['Замечательно. Теперь я даже не вижу, кто мне мешает.','Без очков здесь значительно спокойнее.'],
glassesOn:['Так гораздо лучше.','Вернёмся к работе.'],
phone:['Посмотрим, кому я понадобился.','Неужели опять Пенелопа?'],
poppi:['Пенелопа…','Удивительно, с какой настойчивостью она этим занимается.','Кто вообще позволил им зарегистрировать меня?'],
dex:['Мистер Хоук, следите за тоном.','И это он называет обслуживанием?'],
wilson:['Шерифу понадобится официальный ответ.','Уилсон не оставит этот вопрос без внимания.'],
nadine:['Нужно будет ответить ей позже.','Надин…'],
sleep:['На чём мы остановились?','Полагаю, ничего существенного я не пропустил.'],
report:['Подведём итоги.','Ещё один документ, требующий моей подписи.'],
research:['Любопытно.','Зафиксировать результат.','Эти показатели требуют внимания.'],
tower:['Теперь показатели в норме.','Следовало заняться этим раньше.'],
mail:['Сколько из этого действительно требует моего внимания?','Посмотрим.'],
documents:['Очередной документ.','Кто согласовывал эти расходы?'],
visitors:['Пусть войдут.','Надеюсь, это действительно важно.'],
newDay:['Приступим.','Очередной рабочий день.','Посмотрим, чем нас сегодня удивят.'],
tired:['Мне необходим кофе.','На сегодня с совещаниями достаточно.'],
end:['На сегодня достаточно.','Пора закончить с отчётами.']
};
let previousRemark={};function howardSay(key){let a=remarks[key];if(!a){howardLine.textContent=key;return}let choices=a.filter(x=>x!==previousRemark[key]);let t=choices[Math.floor(Math.random()*choices.length)]||a[0];previousRemark[key]=t;howardLine.textContent=t}
howardSay(s.room);
const originalLog=log;log=function(t){originalLog(t);if(t.includes('Выпил кофе'))howardSay('coffee');else if(t.startsWith('Уехал домой'))howardSay('На сегодня достаточно.');else if(t.includes('Уснул'))howardSay('sleep');else if(t.includes('Провёл исследование'))howardSay('research');else if(t.includes('Стабилизировал'))howardSay('tower');else if(t.startsWith('Совещание: '))howardSay(t.slice(11));else if(t.startsWith('Поппи:'))howardSay('poppi');else if(t.startsWith('Декс Хоук:'))howardSay('dex');else if(t.startsWith('Шериф Уилсон:'))howardSay('wilson');else if(t.startsWith('Надин:'))howardSay('nadine')};
let lastSpeechRoom=s.room,lastSpeechDay=s.day,lastSpeechHour=s.hour;const beforeSpeechRender=render;render=function(){beforeSpeechRender();if(s.day!==lastSpeechDay)howardSay('newDay');else if(s.room!==lastSpeechRoom)howardSay(s.room);else if(s.hour!==lastSpeechHour&&s.hour===WORK_END)howardSay('end');else if(s.hour!==lastSpeechHour&&s.fatigue>=75)howardSay('tired');lastSpeechRoom=s.room;lastSpeechDay=s.day;lastSpeechHour=s.hour};
const beforeSpeechGlasses=toggleGlasses;toggleGlasses=function(){if(busy)return;beforeSpeechGlasses();howardSay(s.flags.glassesOff?'glassesOff':'glassesOn')};
const beforeSpeechPhone=openPhone;openPhone=function(cb){beforeSpeechPhone(cb);howardSay('phone')};
const beforeSpeechPanel=panel;panel=function(title){let p=beforeSpeechPanel(title);if(title.startsWith('Ежедневный'))howardSay('report');else if(title.startsWith('Документы'))howardSay('documents');else if(title==='Приёмная')howardSay('visitors');return p};
const beforeSpeechComputer=openComputer;openComputer=function(app){beforeSpeechComputer(app);if(currentApp)howardSay('mail')};
