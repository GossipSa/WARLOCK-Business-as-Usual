'use strict';
const staffLayer=el('div','');staffLayer.id='staff-layer';$('background').after(staffLayer);
const staffRoles={'researcher':'Научный сотрудник','lab-chief':'Руководитель исследовательской группы','security':'Служба безопасности','inspector':'Внутренний контроль'};
let staffSignature='',visitorStaff=null;
function drawStaff(list){let sig=JSON.stringify(list);if(sig===staffSignature)return;staffSignature=sig;staffLayer.replaceChildren();for(const [id,x,height] of list){let img=el('img','');img.src='assets/staff-'+id+'.webp?v=26';img.alt=staffRoles[id];img.className='staff-person';img.style.left=x+'%';img.style.height=height+'%';staffLayer.append(img)}}
function syncStaff(){let list=[];if(s.finished){drawStaff(list);return}if(s.room==='office'&&visitorStaff&&!$('panel').hidden)list=[[visitorStaff,46,74]];else if(s.room==='lab')list=[['researcher',24,70],['lab-chief',76,67]];else if(s.room==='lobby')list=[['security',69,64]];else if(s.room==='control')list=[['security',27,70]];else if(s.room==='meeting'&&meetingOpen)list=[['lab-chief',23,72],['inspector',43,70],['security',64,68]];drawStaff(list)}
window.showStaff=(id,mode)=>{if(mode==='visitor')visitorStaff=id;syncStaff()};
const staffRender=render;render=function(){staffRender();if($('panel').hidden||s.room!=='office')visitorStaff=null;syncStaff()};
const staffClose=closePanel;closePanel=function(){visitorStaff=null;staffClose();syncStaff()};
const staffPanel=panel;panel=function(title){if(title!=='Приёмная')visitorStaff=null;let p=staffPanel(title);syncStaff();return p};
const staffMeeting=drawMeeting;drawMeeting=function(){staffMeeting();syncStaff()};
syncStaff();
