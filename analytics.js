'use strict';
(()=>{
try {
if(location.protocol!=='https:' || navigator.doNotTrack==='1' || navigator.globalPrivacyControl===true)return;
const key='sb_publishable_3NJ6n5Xz-SJodEuNPrJwmg_f7SZFW2Y';
const url='https://txnjqqglpxvxljwcrruf.supabase.co/rest/v1/warlock_game_events';
const playerKey='warlock-anonymous-player';
let player=localStorage.getItem(playerKey);
if(!player){player=crypto.randomUUID();localStorage.setItem(playerKey,player)}
const session=crypto.randomUUID(), platform=phoneDevice()?'phone':touchDevice()?'tablet':'desktop';
let active=0, last=performance.now(), running=false, lastDay=0, finished=false, reported=0, errors=0;
function send(event,day=null){
const data={player_id:player,session_id:session,event,day,active_seconds:Math.floor(active/1000),platform,version:'55'};
fetch(url,{method:'POST',headers:{apikey:key,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify(data),keepalive:true}).catch(()=>{});
}
function tick(){
const now=performance.now(), playing=!document.hidden&&menu.hidden&&!$('game').inert&&!training;
if(running&&playing)active+=Math.min(now-last,5000);
last=now;
if(playing&&!running&&!lastDay){send('start',s.day+1)}
running=playing;
if(playing){
const day=s.day+1;
if(day!==lastDay){lastDay=day;send('day',day)}
if(s.finished&&!finished){finished=true;send('finish',day)}
if(active-reported>=60000){reported=active;send('heartbeat',day)}
}
}
send('visit');
setInterval(tick,2000);
document.addEventListener('visibilitychange',()=>{tick();if(document.hidden&&lastDay){reported=active;send('heartbeat',lastDay)}});
window.addEventListener('pagehide',()=>{tick();if(lastDay)send('heartbeat',lastDay)});
window.addEventListener('error',()=>{if(errors++<3)send('error',lastDay||null)});
window.addEventListener('unhandledrejection',()=>{if(errors++<3)send('error',lastDay||null)});
} catch(_) {}
})();
