'use strict';
// Each incident has an optional operational block, cost, department and measurable consequence.
const incidentCatalog=[
 ['analyzer','Технический отдел','Отказ анализатора','Прибор не отвечает на команды. Новые анализы приостановлены.','research',35000,'lab','reputation',3],
 ['gate','Охрана','Заклинило ворота','Привод закрытого сектора не отвечает. Управление воротами недоступно.','tower',28000,'gate','stability',4],
 ['camera','Охрана','Отказ камеры','Изображение закрытого сектора потеряно.','security',18000,'camera','reputation',2],
 ['power','Технический отдел','Сбой электропитания','Лабораторный блок переведён в режим ожидания.','facilities',42000,'lab','stability',4],
 ['server','IT-отдел','Сбой корпоративного сервера','Рабочий терминал временно недоступен.','admin',22000,'pc','reputation',2],
 ['coffee','Снабжение','Сломалась кофемашина','Аппарат не включается. Сотрудники требуют вмешательства руководства.','facilities',8000,'coffee','loyalty',2],
 ['door','Хозяйственный отдел','Заклинило дверь переговорной','Переговорная временно закрыта.','facilities',10000,'meeting','loyalty',2],
 ['lamp','Хозяйственный отдел','Перегорела лампа','В кабинете стало темнее.','facilities',3000,'lamp','fatigue',3],
 ['container','Лаборатория','Повреждение контейнера','Контейнер с морозником повреждён. Исследования остановлены до замены.','research',60000,'lab','stability',6],
 ['interference','Охрана','Помехи видеонаблюдения','Камера закрытого сектора передаёт нестабильный сигнал.','security',15000,'camera','stability',4],
 ['missing','Лаборатория','Пропавший образец','Один из контейнеров отсутствует в журнале фактической выдачи.','research',12000,'','reputation',4],
 ['tower','Закрытый сектор','Внеплановая активность башни','Показатели резко изменились. Требуется внеплановое обслуживание.','tower',45000,'','stability',12],
 ['cooler','Лаборатория','Сбой системы охлаждения','Температурный контроль образцов нарушен.','research',26000,'lab','stability',5],
 ['printer','IT-отдел','Принтер отказался печатать','В очереди на печать обнаружено 87 копий одного документа.','admin',5000,'','loyalty',2],
 ['network','IT-отдел','Потеря доступа к архиву','Служебная сеть временно отключена.','admin',14000,'pc','reputation',2],
 ['coffeeempty','Снабжение','Закончился кофе','Последнюю упаковку открыли в переговорной. Запасов больше нет.','facilities',2000,'coffee','loyalty',2],
 ['filter','Технический отдел','Засорён фильтр вентиляции','Система лаборатории требует замены фильтра.','research',16000,'lab','reputation',3],
 ['sensor','Закрытый сектор','Неисправность датчика','Необходимо проверить измерительный модуль башни.','tower',32000,'','stability',7],
 ['leak','Хозяйственный отдел','Протечка в лаборатории','Рабочий стол временно недоступен.','facilities',19000,'lab','reputation',3],
 ['schedule','Секретарь','Накладка в расписании','Два отдела получили приглашение на одно время.','admin',0,'','loyalty',3],
 ['sleep','Отдел кадров','Сон на совещании','Сотрудник уснул, не дождавшись своей очереди докладывать.','payroll',0,'','loyalty',2],
 ['conflict','Отдел кадров','Конфликт сотрудников','Два подразделения отказываются согласовывать общий документ.','payroll',0,'','loyalty',4],
 ['badge','Охрана','Утерян служебный пропуск','Сотрудник не может объяснить, где оставил пропуск.','security',6000,'','reputation',3],
 ['complaint','Отдел кадров','Письмо не тому адресату','Жалобу на руководство по ошибке отправили мистеру Говарду.','payroll',0,'','loyalty',3],
 ['refusal','Лаборатория','Отказ от работы с образцом','Лаборант просит сменить ответственного за морозник.','research',10000,'','loyalty',4],
 ['early','Отдел кадров','Коллективная просьба','Сотрудники просят закончить рабочий день раньше.','payroll',0,'','loyalty',3],
 ['poster','IT-отдел','Афиша MC NETTI','На принтере обнаружили афишу с именем руководителя.','admin',0,'','reputation',2],
 ['invoice','Бухгалтерия','Ошибка в счёте','Поставщик указал неверную сумму. Требуется сверка документов.','admin',30000,'','reputation',3],
 ['dex','Декс Хоук','Дополнительный счёт','Декс требует доплату за халаты с неизвестным содержимым карманов.','facilities',8000,'','reputation',2],
 ['purchase','Бухгалтерия','Несогласованная закупка','Сотрудник заказал оборудование без разрешения руководства.','admin',12000,'','reputation',3],
 ['delivery','Снабжение','Задержка поставки','Партия расходных материалов задерживается.','research',18000,'','reputation',3],
 ['report','Внутренний контроль','Несоответствие документов','В двух экземплярах отчёта указаны разные суммы.','admin',0,'','reputation',4],
 ['refund','Бухгалтерия','Возврат поставщика','Поставщик вернул средства за отменённую поставку.','admin',-25000,'','',0],
 ['investor','Бухгалтерия','Дополнительное финансирование','Инвестор подтвердил внеплановое перечисление средств.','research',-150000,'','',0],
 ['saving','Снабжение','Удачная закупка','Поставщик предоставил скидку по уже оплаченной заявке.','facilities',-12000,'','',0],
 ['premium','Лаборатория','Успешная проверка','Независимая комиссия положительно оценила работу отдела.','research',-40000,'','reputation',2],
 ['thanks','Отдел кадров','Положительный отзыв','Сотрудники отметили своевременное решение рабочих вопросов.','payroll',0,'','loyalty',2]
];
function incidents(){return s.incidents??={items:[],lastTick:'',serial:0}}
const incidentDef=i=>incidentCatalog.find(d=>d[0]===i.type);
const incidentActive=i=>i.status==='open'||i.status==='repair';
const incidentClock=()=>s.day*24+s.hour;
function incidentMetric(metric,delta){if(metric&&Number.isFinite(s[metric]))s[metric]=Math.max(0,Math.min(100,s[metric]+delta))}
function incidentPenalty(d){if(d[7])incidentMetric(d[7],d[7]==='fatigue'?d[8]:-d[8])}
function incidentBlock(kind){return incidents().items.find(i=>incidentActive(i)&&incidentDef(i)?.[6]===kind)}
function incidentFinish(i,result){i.status='done';i.result=result;i.closedAt=incidentClock();log('Происшествие: '+incidentDef(i)[2]+' — '+result);save();render()}
function incidentStart(type){let d=incidentCatalog.find(x=>x[0]===type);if(!d)return;let st=incidents();let i={id:++st.serial,type,day:s.day,hour:s.hour,status:'open',lastPenalty:incidentClock()};st.items.push(i);if(d[5]<0){finEntry(d[2],-d[5],d[4]);if(d[7])incidentMetric(d[7],d[8]);i.status='done';i.result='Поступило '+usd(-d[5])}else if(type==='thanks'){incidentMetric('loyalty',2);i.status='done';i.result='Лояльность +2 п.п.'}else if(['tower','container','sensor'].includes(type))incidentPenalty(d);save();notifyCampaign('incident-'+i.id,d[1],d[2]+(i.result?' · '+i.result:''));if($('campaign-toast')&&!$('campaign-toast').hidden){$('campaign-toast').append(btn('Подробнее',()=>{if(!busy){$('campaign-toast').hidden=true;incidentDetail(i)}}))}render();return i}
function incidentTick(){if(s.finished)return;let st=incidents(),now=incidentClock(),key=s.day+':'+s.hour;if(st.lastTick===key)return;st.lastTick=key;
 for(const i of st.items.filter(incidentActive)){let d=incidentDef(i);if(i.status==='repair'&&now>=i.due){incidentFinish(i,'Работы завершены');notifyCampaign('repair-'+i.id,'Технический отдел',d[2]+' · устранено');continue}if(i.status==='open'&&now-i.lastPenalty>=3){incidentPenalty(d);i.lastPenalty=now}}
 if(s.hour>=10&&s.hour<=20&&st.items.filter(i=>i.day===s.day).length<3){let chance=.20+(s.loyalty<50?.07:0)+(s.stability<45?.07:0)+(fin().penalties.length?.04:0);if(Math.random()<chance){let pool=incidentCatalog.filter(d=>!st.items.some(i=>i.type===d[0]&&(incidentActive(i)||i.day===s.day))&&(!d[6]||!incidentBlock(d[6])));if(pool.length){let d=pool[Math.floor(Math.random()*pool.length)];incidentStart(d[0])}}}save();renderIncidentBadge()}
function incidentPay(i,fast){let d=incidentDef(i);if(i.status!=='open')return;let cost=fast?d[5]:Math.ceil(d[5]*.5/1000)*1000;if(cost>0&&!finSpend(d[4],cost,(fast?'Срочное устранение: ':'Плановое устранение: ')+d[2])){let p=$('panel');p.append(el('p','Недостаточно средств. Перераспределите бюджет через «Финансы».'));return}if(!d[6]){incidentMetric(d[7],d[7]==='fatigue'?-1:1);incidentFinish(i,fast?'Урегулировано':'Передано ответственному сотруднику');incidentDetail(i);return}i.status='repair';i.due=fast?incidentClock()+1:(s.day+1)*24+9;log('Происшествие: '+d[2]+' — ремонт согласован');save();render();incidentDetail(i)}
function incidentDetail(i){if(busy)return;closeComputer();let d=incidentDef(i);let p=panel('Служебное происшествие');p.classList.add('incident-panel');p.append(btn('← Все происшествия',incidentCenter),el('small',d[1]+' · День '+(i.day+1)+' · '+i.hour+':00'),el('h3',d[2]),el('p',d[3]));if(i.status==='done'){p.append(el('p',i.result));return}if(i.status==='repair'){p.append(el('p','В работе. Завершение: день '+(Math.floor(i.due/24)+1)+' · '+i.due%24+':00'));return}if(d[5]>0){p.append(btn('Согласовать '+(d[6]?'срочный ремонт':'расходы')+' · '+usd(d[5]),()=>incidentPay(i,true)),btn((d[6]?'Плановый ремонт до завтра':'Передать на оптимизацию')+' · '+usd(Math.ceil(d[5]*.5/1000)*1000),()=>incidentPay(i,false)))}else{p.append(btn('Урегулировать вопрос',()=>incidentPay(i,true)),btn('Объявить выговор',()=>{incidentMetric('loyalty',-3);incidentFinish(i,'Объявлен выговор');incidentDetail(i)}))}
 if(!i.explained)p.append(btn('Потребовать объяснений',()=>{i.explained=true;campaign().orders.push({id:'incident-'+i.id,day:s.day+1,title:d[2],choice:'Подготовить объяснение'});save();incidentDetail(i)}));else p.append(el('p','Запрошена письменная объяснительная.'));p.append(btn('Решить позже',closePanel));if(d[6])p.append(el('p','До устранения неисправности соответствующее действие недоступно.'));if(d[6]==='pc')p.append(btn('Резервный финансовый терминал',()=>{closePanel();s.room='office';render();incidentPC('finance')}));else p.append(el('p','Нерешённый вопрос может ухудшить показатели компании.'))}
function incidentCenter(){if(busy)return;closeComputer();let p=panel('Происшествия WARLOCK');p.classList.add('incident-panel');let items=incidents().items.slice().reverse().sort((a,b)=>Number(incidentActive(b))-Number(incidentActive(a)));if(!items.length)p.append(el('p','На данный момент происшествий нет.'));for(const i of items){let d=incidentDef(i);let b=btn('',()=>incidentDetail(i));b.className='incident-row';b.append(el('small','День '+(i.day+1)+' · '+i.hour+':00 · '+d[1]),el('strong',d[2]),el('span',i.status==='open'?'Требует решения':i.status==='repair'?'В работе':i.result));p.append(b)}}
function renderIncidentBadge(){let b=$('incident-button');if(b)b.textContent='Происшествия ('+incidents().items.filter(incidentActive).length+')';let lamp=incidentBlock('lamp');$('scene').classList.toggle('incident-dark',!!lamp&&s.room==='office')}
function blockIncident(kind){let i=incidentBlock(kind);if(!i)return false;incidentDetail(i);return true}
const incidentLab=lab;lab=function(){if(!s.pendingLab&&blockIncident('lab'))return;incidentLab()};
const incidentCoffee=coffee;coffee=function(){if(blockIncident('coffee'))return;incidentCoffee()};
const incidentMeeting=meeting;meeting=function(){if(blockIncident('meeting'))return;incidentMeeting()};
const incidentControl=control;control=function(){incidentControl();if(incidentBlock('gate')){let p=$('panel');for(const b of p.querySelectorAll('button'))if(/ворота/i.test(b.textContent))b.onclick=()=>incidentDetail(incidentBlock('gate'));p.append(el('p','Привод ворот неисправен.'))}};
const incidentPC=openComputer;openComputer=function(app='home'){if(!busy&&s.room==='office'&&app!=='finance'&&blockIncident('pc'))return;incidentPC(app)};
const incidentDraw=drawPC;drawPC=function(){incidentDraw();if(currentApp==='cameras'&&incidentBlock('camera')){let body=document.querySelector('.pc-body');body.append(btn('Камера закрытого сектора недоступна · открыть заявку',()=>incidentDetail(incidentBlock('camera'))));let grid=body.querySelector('.camera-grid');if(grid?.children[2]){let b=grid.children[2];b.replaceChildren(el('strong','Закрытый сектор'),el('p','НЕТ СИГНАЛА'));b.onclick=()=>incidentDetail(incidentBlock('camera'))}}};
const incidentRender=render;render=function(){incidentRender();renderIncidentBadge()};
const incidentHour=window.hourChanged;window.hourChanged=()=>{incidentHour?.();incidentTick()};
const incidentEnter=enterGame;enterGame=function(){incidentEnter();incidentTick()};

let incidentButton=btn('Происшествия',incidentCenter);incidentButton.id='incident-button';$('quick-controls').append(incidentButton);renderIncidentBadge();
