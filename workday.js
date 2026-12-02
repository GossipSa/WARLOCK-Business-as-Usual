'use strict';
// Preserve integer-hour scheduling, with two action slots per hour.
function minute(){return s.minute===30?30:0}
const fullHourAdvance=advance;
advance=function(){if(busy||s.finished||s.hour>=WORK_END)return;if(minute()===0){s.minute=30;save();render();return}s.minute=0;fullHourAdvance()};
function waitUntilNextHour(){if(busy||s.finished||s.hour>=WORK_END)return;s.minute=0;fullHourAdvance()}
const timeRender=render;render=function(){timeRender();if(!s.finished){$('clock').textContent=days[s.day%5]+' · День '+(s.day+1)+'/10 · '+s.hour+':'+String(minute()).padStart(2,'0');$('wait').textContent='До '+(s.hour+1)+':00';$('wait').onclick=waitUntilNextHour}};
const timeReport=report;report=function(){timeReport();let form=$('panel').querySelector('form');if(form){let submit=form.onsubmit;form.onsubmit=e=>{s.minute=0;submit(e)}}};
const timeEnter=enterGame;enterGame=function(){timeEnter();render()};
const originalMonitorSample=monitorSample;
monitorSample=function(){if(!menu.hidden)return;originalMonitorSample()};
const help=btn('Справка',()=>{starting=false;tutorialIndex=4;menuPage('rules')});help.id='workday-help';$('quick-controls').append(help);
render();
