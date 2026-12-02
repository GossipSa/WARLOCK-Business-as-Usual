'use strict';
function roomAlerts(){
 const out=Object.fromEntries(Object.keys(rooms).map(k=>[k,[]]));
 if(s.finished)return out;
 const add=(room,reason)=>{if(out[room]&&!out[room].includes(reason))out[room].push(reason)};
 for(const e of dayAgenda()){
  if(eventDone(e)||e.hour>s.hour)continue;
  if(e.room==='meeting'&&e.hour!==s.hour)continue;
  if(s.hour<WORK_END)add(e.room,e.title);
 }
 if(s.pendingLab||rd().pending)add('lab','Не подписан протокол исследования');
 if(rd().jobs.some(j=>!j.done&&j.ready<=s.day))add('lab','Готов результат порученного исследования');
 if(monitorState().kind!=='normal'&&monitorState().ack!==monitorState().serial)add('control','Незарегистрированное отклонение магнитного поля');
 if(s.stability<=25)add('control','Критическая стабильность башни');
 if(pendingCorpDocs().length)add('office','Документы ожидают резолюции');
 if(mails().some(m=>mailPriority(m)&&!pc.read[m[0]]&&!pc.deleted[m[0]]))add('office','Непрочитанная важная почта');
 for(const i of incidents().items.filter(x=>x.status==='open')){
  const d=incidentDef(i);if(!d)continue;
  const room=({lab:'lab',gate:'control',camera:'control',pc:'office',coffee:'office',meeting:'meeting',lamp:'office'})[d[6]]||({research:'lab',tower:'control',security:'control'})[d[4]]||'office';
  add(room,d[2]);
 }
 if(s.hour>=WORK_END)add('office','Необходимо сдать ежедневный отчёт');
 return out;
}
function refreshRoomAlerts(){
 const root=$('rooms');if(!root)return;
 const alerts=roomAlerts();
 for(const [index,key] of Object.keys(rooms).entries()){
  const b=root.children[index];if(!b)continue;
  const reasons=alerts[key],old=b.querySelector('.room-alert');
  b.classList.toggle('room-needs-attention',!!reasons.length);
  b.title=reasons.join('\n');b.setAttribute('aria-label',rooms[key]+(reasons.length?' — требуется внимание: '+reasons.join('; '):''));
  if(reasons.length&&!old){const mark=el('span','!');mark.className='room-alert';mark.setAttribute('aria-hidden','true');b.append(mark)}
  else if(!reasons.length&&old)old.remove();
 }
}
schedule=function(){
 const p=panel('Расписание и задачи');p.classList.add('unified-schedule');
 for(const e of dayAgenda()){
  const done=eventDone(e),missed=e.room==='meeting'&&e.hour<s.hour&&!done,due=e.hour<=s.hour&&!done&&!missed;
  const r=el('div','');r.className='schedule-task'+(due?' schedule-due':'')+(done?' schedule-complete':'');
  r.append(el('strong',(done?'✓ ':missed?'— ':due?'! ':'○ ')+e.hour+':00 — '+e.title),el('small',done?'Выполнено':missed?'Пропущено':due?'Требует внимания':'Запланировано'));p.append(r);
 }
 p.append(el('h3','Основные дела'));
 for(const [label,done] of dailyTasks())p.append(el('p',(done?'✓ ':'○ ')+label));
 p.append(el('p',canLeave()?'Можно оформить отчёт и уйти домой.':'22:00 — завершение рабочего дня и отчёт'));
};
const alertRender=render;render=function(){alertRender();refreshRoomAlerts()};
const alertHour=window.hourChanged;window.hourChanged=()=>{alertHour?.();refreshRoomAlerts()};
const alertSample=monitorSample;monitorSample=function(){alertSample();if(menu.hidden)refreshRoomAlerts()};
const alertDraw=drawPC;drawPC=function(){alertDraw();refreshRoomAlerts()};
refreshRoomAlerts();
