'use strict';
const contacts={wilson:'Шериф Уилсон',dex:'Декс Хоук',poppi:'Поппи',nadine:'Надин'};
const conversations=[
['poppi',0,9,'Нейти, привет! К батлу готов? Нам нужно подтвердить твой трек и участие.',[['Не называйте меня Нейти.','Хорошо, MC NETTI 😌'],['Пенелопа, кто подал заявку?','Заявка пришла с корпоративного адреса. Больше ничего не скажу.','battleClue'],['Я не давал согласия.','Тогда у нас очень интересная ситуация.']]],
['dex',0,10,'Говард, твои халаты готовы. Кто-нибудь вообще собирается их забирать?',[['Курьер приедет сегодня.','Пусть не опаздывает.'],['Выставьте счёт.','Уже. Проверь почту.'],['Следите за тоном.','Следи за своими халатами.']]],
['wilson',0,11,'Мистер Говард, нужны сведения о работах WARLOCK на территории старого Сентфора. Отправил официальный запрос.',[['Передам запрос юристам.','Ожидаю ответ в письменном виде.'],['Что именно вас интересует?','Перемещения сотрудников и доступ к башне.'],['Уточните основания запроса.','Проводим проверку. Подробности в письме.']]],
['nadine',0,13,'Привет. Ты сегодня опять на работе?',[['Да. Что-то случилось?','Нет. Просто хотела узнать.'],['Напишу позже.','Хорошо.']]],
['dex',1,10,'Я нашёл в кармане халата пропуск WARLOCK. Вам его вернуть или выбросить?',[['Передайте курьеру.','Ладно. Только без очередных халатов.'],['Не трогайте его.','Да я и не собирался.']]],
['wilson',2,9,'Поступили сведения о посторонних в старом городе. Прошу проверить ваши журналы доступа.',[['Проверю журналы.','Благодарю. Жду ответ.'],['Это не территория вашей компетенции.','Это решать не вам, мистер Говард.']]],
['poppi',3,10,'Мистер Говард, сегодня батл. Вы помните, что выступаете против Декса?',[['К сожалению.','Отлично! До встречи.'],['Пенелопа…','Да, MC NETTI?'],['Не называйте меня так.','Попробую. Ничего не обещаю.']]],
['wilson',4,14,'Прошу сверить сведения о башне с журналом выездов в старый Сентфор.',[['Подготовьте официальный запрос.','Он уже направлен.'],['Передам информацию после проверки.','Буду ждать.']]],
['dex',5,9,'Кто оставил отзыв о моей прачечной с корпоративного компьютера?',[['Обратитесь в службу поддержки.','Очень смешно.'],['Ознакомьтесь с замечаниями.','Ознакомился. Не согласен.']]],
['poppi',6,11,'Кстати, а вы выяснили, кто вас зарегистрировал на батл?',[['Это внутреннее дело компании.','Как скажете.'],['У вас есть данные заявки?','Поищите в корпоративном архиве.','battleClue']]],
['wilson',7,10,'По старому Сентфору есть уточнения. Прошу сохранить имеющиеся журналы и записи камер.',[['Принято.','Ожидаю материалы.'],['Обратитесь в юридический отдел.','Направлю повторный запрос.']]],
['dex',8,12,'Следующая партия халатов только по предварительной договорённости. И не двести.',[['Условия приняты.','Наконец-то.'],['Количество определяет заказчик.','А цену определяю я.']]],
['wilson',9,9,'Ожидаю итоговый ответ WARLOCK по направленным запросам.',[['Ответ будет подготовлен.','Хорошо.'],['Все материалы у юристов.','Свяжусь с ними.']]]
];
s.phone??={answers:{},read:{},announced:{}};
let phoneBox=el('section',''),phoneReturn=null,phoneContact=null;
phoneBox.id='smartphone-overlay';phoneBox.hidden=true;$('scene').append(phoneBox);
function availableChats(){return conversations.map((c,i)=>({c,i})).filter(({c})=>c[1]<s.day||(c[1]===s.day&&c[2]<=s.hour))}
function refreshPhoneBadge(alert=false){let a=availableChats();let unread=a.filter(({i})=>!s.phone.read[i]);$('phone').textContent='Телефон'+(unread.length?' ('+unread.length+')':'');if(alert){let newer=a.filter(({i})=>!s.phone.announced[i]);if(newer.length){newer.forEach(({i})=>s.phone.announced[i]=true);save();ping();note('Новое сообщение: '+contacts[newer.at(-1).c[0]])}}}
function closePhone(){phoneBox.hidden=true;$('scene').classList.remove('phone-open');setPose('idle');let cb=phoneReturn;phoneReturn=null;if(cb)cb();refreshPhoneBadge()}
function openPhone(cb=null){if(busy)return;if(currentApp)closeComputer();if(!meetingOpen)$('panel').hidden=true;phoneReturn=cb;phoneContact=null;setPose('phone');phoneBox.hidden=false;$('scene').classList.add('phone-open');drawPhone()}
function drawPhone(){phoneBox.replaceChildren();let device=el('div','');device.className='smartphone';phoneBox.append(device);let bar=el('div','');bar.className='smartphone-status';bar.append(el('span',s.hour+':00'),el('span','●●●  ▰'));device.append(bar);let head=el('div','');head.className='smartphone-head';head.append(btn(phoneContact?'‹':'Сообщения',()=>{phoneContact=null;drawPhone()}),el('strong',phoneContact?contacts[phoneContact]:'Сообщения'),btn('×',closePhone));device.append(head);let body=el('div','');body.className='smartphone-body';device.append(body);
 if(!phoneContact){for(const [id,name] of Object.entries(contacts)){let rows=availableChats().filter(({c})=>c[0]===id);if(!rows.length)continue;let last=rows.at(-1),count=rows.filter(({i})=>!s.phone.read[i]).length;let b=btn('',()=>{phoneContact=id;drawPhone()});b.className='smartphone-contact';b.append(el('strong',name+(count?' · '+count:'')),el('small',s.phone.answers[last.i]?.reply||last.c[3]));body.append(b)}return}
 for(const {c,i} of availableChats().filter(({c})=>c[0]===phoneContact)){s.phone.read[i]=true;let stamp=el('small','День '+(c[1]+1)+' · '+c[2]+':00');stamp.className='smartphone-date';body.append(stamp);let incoming=el('p',c[3]);incoming.className='bubble incoming';body.append(incoming);let answer=s.phone.answers[i];if(answer){let out=el('p',answer.text);out.className='bubble outgoing';let reply=el('p',answer.reply);reply.className='bubble incoming';body.append(out,reply)}else{let opts=el('div','');opts.className='smartphone-options';for(const [text,reply,flag] of c[4])opts.append(btn(text,()=>{s.phone.answers[i]={text,reply};if(flag)s.flags[flag]=true;log(contacts[c[0]]+': '+text);drawPhone()}));body.append(opts)}}save();refreshPhoneBadge();body.scrollTop=body.scrollHeight
}
const originalHourChanged=window.hourChanged;window.hourChanged=()=>{originalHourChanged?.();refreshPhoneBadge(true)};
const originalRender=render;render=function(){originalRender();refreshPhoneBadge();if(!phoneBox.hidden&&!meetingOpen)closePhone()};
refreshPhoneBadge();
