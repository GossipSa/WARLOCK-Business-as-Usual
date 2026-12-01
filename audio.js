'use strict';
// All sounds are original synthesized effects, with separate gain buses.
const soundPrefs={master:.55,ambient:.65,music:.08,effects:.48,notifications:.50,muted:false};
try{Object.assign(soundPrefs,JSON.parse(localStorage.getItem('warlock-audio')||'{}'))}catch{}
if(!localStorage.getItem('warlock-audio-v19')){soundPrefs.ambient=.65;soundPrefs.music=.08;localStorage.setItem('warlock-audio-v19','1')}
if(!localStorage.getItem('warlock-audio-v24')){soundPrefs.ambient=.15;soundPrefs.music=.16;localStorage.setItem('warlock-audio-v24','1');localStorage.setItem('warlock-audio',JSON.stringify(soundPrefs))}
if(!localStorage.getItem('warlock-audio-v25')){soundPrefs.master=.8;soundPrefs.ambient=.45;soundPrefs.effects=.85;soundPrefs.notifications=.75;soundPrefs.muted=false;localStorage.setItem('warlock-audio-v25','1');localStorage.setItem('warlock-audio',JSON.stringify(soundPrefs))}
let soundCtx=null,soundMaster=null,soundBus={},noiseBuffer=null,roomNodes=[],ambientRoom='',musicTimer=null,ambientTimer=null,audioStarted=false,musicStep=0;
const saveSound=()=>localStorage.setItem('warlock-audio',JSON.stringify(soundPrefs));
function audioInit(){
 if(soundCtx)return true;
 try{soundCtx=new (window.AudioContext||window.webkitAudioContext)();soundMaster=soundCtx.createGain();soundMaster.connect(soundCtx.destination);
 for(const name of ['ambient','music','effects','notifications']){soundBus[name]=soundCtx.createGain();soundBus[name].connect(soundMaster)}
 noiseBuffer=soundCtx.createBuffer(1,soundCtx.sampleRate*3,soundCtx.sampleRate);let d=noiseBuffer.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 updateSound();return true}catch{return false}
}
function updateSound(){if(!soundCtx)return;let t=soundCtx.currentTime; soundMaster.gain.setTargetAtTime(soundPrefs.muted||document.hidden?0:soundPrefs.master,t,.07);for(const k of Object.keys(soundBus))soundBus[k].gain.setTargetAtTime(soundPrefs[k],t,.07)}
function tone(hz,dur=.15,vol=.09,delay=0,type='sine',bus='effects',endHz=hz){if(!audioStarted||!soundCtx||document.hidden)return;let t=soundCtx.currentTime+delay,o=soundCtx.createOscillator(),g=soundCtx.createGain();o.type=type;o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(Math.max(1,endHz),t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,Math.min(.6,vol*(bus==='effects'?2.4:bus==='notifications'?1.5:1))),t+Math.min(.035,dur*.25));g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(soundBus[bus]);o.start(t);o.stop(t+dur+.02);o.onended=()=>{o.disconnect();g.disconnect()}}
function hiss(dur=.15,vol=.06,hz=1000,delay=0,kind='bandpass',bus='effects'){if(!audioStarted||!soundCtx||document.hidden)return;let t=soundCtx.currentTime+delay,n=soundCtx.createBufferSource(),f=soundCtx.createBiquadFilter(),g=soundCtx.createGain();n.buffer=noiseBuffer;f.type=kind;f.frequency.value=hz;f.Q.value=.7;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.min(.6,vol*(bus==='effects'?2.4:1)),t+Math.min(.025,dur*.2));g.gain.exponentialRampToValueAtTime(.0001,t+dur);n.connect(f);f.connect(g);g.connect(soundBus[bus]);n.start(t,Math.random()*Math.max(0,2.7-dur));n.stop(t+dur+.02);n.onended=()=>{n.disconnect();f.disconnect();g.disconnect()}}
const coffeeSamples={};const coffeeSources=new Set();let coffeeLoading=null;
function loadCoffeeSamples(){if(!soundCtx)return; if(!coffeeLoading){let ctx=soundCtx;coffeeLoading=Promise.all(['sip','cupdown'].map(async k=>{try{let r=await fetch('assets/'+k+'.wav?v=24');if(!r.ok)throw Error(r.status);coffeeSamples[k]=await ctx.decodeAudioData(await r.arrayBuffer())}catch(e){console.warn('Coffee sample unavailable:',k,e)}}))}return coffeeLoading}
function playCoffeeSound(key){if(document.hidden||soundPrefs.muted||!$('main-menu').hidden||!soundCtx)return;let ctx=soundCtx;let play=()=>{if(ctx!==soundCtx||document.hidden||soundPrefs.muted||!$('main-menu').hidden)return;let buffer=coffeeSamples[key];if(!buffer){if(key==='sip'){hiss(.35,.38,1200);tone(120,.18,.16,.22,'sine','effects',60)}else{tone(450,.24,.25,0,'triangle');tone(1120,.11,.14)}return}let src=ctx.createBufferSource(),g=ctx.createGain();src.buffer=buffer;g.gain.value=2.2;src.connect(g);g.connect(soundBus.effects);coffeeSources.add(src);src.onended=()=>{coffeeSources.delete(src);src.disconnect();g.disconnect()};src.start()};if(coffeeSamples[key])play();else Promise.resolve(loadCoffeeSamples()).then(play)}
function stopCoffeeSounds(){for(const src of coffeeSources){try{src.stop()}catch{}}coffeeSources.clear()}
function fx(name){switch(name){
 case 'click':tone(680,.055,.028,0,'triangle','effects',430);break;
 case 'key':hiss(.045,.07,1900);tone(300,.035,.025,0,'triangle');break;
 case 'paper':hiss(.23,.095,2100);hiss(.15,.06,1100,.13);break;
 case 'pen':hiss(.32,.055,3200);tone(800,.05,.024,.33,'triangle');break;
 case 'coffee':tone(820,.12,.055,0,'sine',610);tone(1330,.09,.028);break;
 case 'sip':playCoffeeSound('sip');break;
 case 'cupdown':playCoffeeSound('cupdown');break;
 case 'glass':tone(1270,.24,.065);tone(1920,.15,.035,.02);break;
 case 'analyzer':tone(520,.10,.065);tone(780,.15,.065,.13);tone(1040,.20,.045,.30);break;
 case 'door':hiss(.48,.09,300,0,'lowpass');tone(90,.32,.055,0,'triangle','effects',48);hiss(.09,.09,1500,.4);break;
 case 'step':for(let i=0;i<3;i++){hiss(.12,.07,180,i*.19,'lowpass');tone(85,.085,.03,i*.19,'sine','effects',45)}break;
 case 'gate':hiss(.85,.09,330,0,'lowpass');tone(65,.78,.08,0,'triangle','effects',48);tone(210,.12,.05,.76);break;
 case 'knock':for(let i=0;i<3;i++){tone(135,.10,.11,i*.15,'triangle','effects',80);hiss(.06,.06,450,i*.15)}break;
 case 'phone':tone(740,.12,.075,0,'sine','notifications');tone(988,.20,.07,.14,'sine','notifications');break;
 case 'alert':tone(440,.16,.08,0,'triangle','notifications');tone(330,.22,.07,.21,'triangle','notifications');break;
 case 'calendar':tone(660,.18,.065,0,'sine','notifications');tone(880,.22,.065,.18,'sine','notifications');break;
 case 'glasses':hiss(.12,.025,1800);break;
 case 'badge':tone(980,.12,.08);tone(1470,.12,.06,.13);break;
 case 'sleep':hiss(.7,.025,300,0,'lowpass');break;
}}
function stopRoom(){for(const item of roomNodes){try{item.g.gain.cancelScheduledValues(soundCtx.currentTime);item.g.gain.setTargetAtTime(.0001,soundCtx.currentTime,.04);item.n.stop(soundCtx.currentTime+.18)}catch{}}roomNodes=[];ambientRoom=''}
function loopNoise(hz,vol){let n=soundCtx.createBufferSource(),f=soundCtx.createBiquadFilter(),g=soundCtx.createGain();n.buffer=noiseBuffer;n.loop=true;f.type='lowpass';f.frequency.value=hz;g.gain.value=.0001;n.connect(f);f.connect(g);g.connect(soundBus.ambient);n.start();g.gain.setTargetAtTime(vol,soundCtx.currentTime,.5);n.onended=()=>{n.disconnect();f.disconnect();g.disconnect()};roomNodes.push({n,g})}
function hum(hz,vol,type='sine'){let n=soundCtx.createOscillator(),g=soundCtx.createGain();n.frequency.value=hz;n.type=type;g.gain.value=.0001;n.connect(g);g.connect(soundBus.ambient);n.start();g.gain.setTargetAtTime(vol,soundCtx.currentTime,.6);n.onended=()=>{n.disconnect();g.disconnect()};roomNodes.push({n,g})}
function activeRoom(){return document.hidden||!$('main-menu').hidden||s.finished?'':s.room}
function syncRoom(){if(!audioStarted||!soundCtx)return;musicPulse();let room=activeRoom();if(room===ambientRoom)return;stopRoom();if(!room)return;ambientRoom=room;
 switch(room){
 case 'office':loopNoise(480,.11);break;
 case 'meeting':loopNoise(650,.075);break;
 case 'lab':loopNoise(1000,.13);break;
 case 'control':loopNoise(260,.16);hum(64,.035);break;
 case 'lobby':loopNoise(850,.065);break;
 }
}
function ambientDetail(){/* No repetitive incidental sounds over the soundtrack. */}
// User's Howard theme replaces the synthesized music, not the room effects.
const howardTheme=new Audio('assets/howard-theme.mp3?v=23');howardTheme.loop=true;howardTheme.preload='metadata';
function musicPulse(){howardTheme.volume=Math.max(0,Math.min(1,soundPrefs.master*soundPrefs.music));if(!audioStarted||document.hidden||soundPrefs.muted||!$('main-menu').hidden||s.finished||!soundPrefs.music||!soundPrefs.master){howardTheme.pause();return}if(howardTheme.paused)howardTheme.play().catch(()=>{})}
async function unlockSound(){if(!audioInit())return;try{await soundCtx.resume()}catch{}if(soundCtx.state!=='running')return;loadCoffeeSamples();if(!audioStarted){audioStarted=true;syncRoom();musicPulse();}updateSound();syncRoom();musicPulse()}
document.addEventListener('pointerdown',unlockSound);document.addEventListener('keydown',unlockSound);document.addEventListener('visibilitychange',()=>{updateSound();syncRoom();if(document.hidden){stopCoffeeSounds();soundCtx?.suspend().catch(()=>{})}else if(audioStarted)unlockSound()});
window.addEventListener('pagehide',()=>{stopCoffeeSounds();howardTheme.pause();if(soundMaster&&soundCtx){soundMaster.gain.cancelScheduledValues(soundCtx.currentTime);soundMaster.gain.value=0}stopRoom();clearInterval(musicTimer);clearInterval(ambientTimer);if(soundCtx)soundCtx.close().catch(()=>{});soundCtx=null;coffeeLoading=null;audioStarted=false;soundBus={}});window.addEventListener('pageshow',e=>{if(e.persisted)unlockSound()});
function renderAudioSettings(root){let wrap=el('div','');wrap.className='warlock-audio-settings';let mute=btn(soundPrefs.muted?'Включить звук':'Выключить звук',()=>{soundPrefs.muted=!soundPrefs.muted;saveSound();updateSound();musicPulse();mute.textContent=soundPrefs.muted?'Включить звук':'Выключить звук'});wrap.append(mute);for(const [k,name] of [['master','Общая громкость'],['music','Музыка'],['ambient','Окружение'],['effects','Действия'],['notifications','Уведомления']]){let row=el('label',''),value=el('span',Math.round(soundPrefs[k]*100)+'%'),slider=el('input','');slider.type='range';slider.min=0;slider.max=100;slider.value=Math.round(soundPrefs[k]*100);row.append(el('span',name),slider,value);slider.oninput=()=>{soundPrefs[k]=Number(slider.value)/100;value.textContent=slider.value+'%';saveSound();updateSound();musicPulse()};wrap.append(row)}let test=btn('Проверить звуки',()=>{unlockSound().then(()=>{fx('calendar');setTimeout(()=>fx('coffee'),400)})});wrap.append(test);root.append(wrap)}
// Reuse existing events without changing their gameplay logic.
ping=function(){if(pc.sound)fx('calendar')};
let audioLastRoom=s.room,audioLastDay=s.day;
const audioRender=render;render=function(){audioRender();if(s.room!==audioLastRoom){fx('door');fx('step')}if(s.day!==audioLastDay)fx('door');audioLastRoom=s.room;audioLastDay=s.day;syncRoom()};
const audioLog=log;log=function(t){audioLog(t);if(t.includes('Выпил кофе')){}else if(t.includes('Ворота:'))fx('gate');else if(t.includes('Провёл исследование')||t.includes('Стабилизировал'))fx('analyzer');else if(t.startsWith('Документ:'))fx('pen');else if(t.startsWith('Уехал домой'))fx('door');else if(t.includes('Уснул'))fx('sleep')};
const audioPose=setPose;setPose=function(p,lift=false){let prev=pose;audioPose(p,lift);if(p===prev)return;if(['flask','tube','petri','sample'].includes(p))fx('glass');else if(p==='pipette')fx('analyzer');else if(p==='case')fx('paper');else if(p==='pen')fx('pen');else if(p==='badge')fx('badge')};
const audioGlasses=toggleGlasses;toggleGlasses=function(){audioGlasses();fx('glasses')};
const audioPanel=panel;panel=function(title){let p=audioPanel(title);if(title.startsWith('Документы')||title.startsWith('Ежедневный'))fx('paper');if(title==='Приёмная')fx('knock');return p};
const audioPhone=openPhone;openPhone=function(cb){audioPhone(cb);fx('click')};
const audioBadge=refreshPhoneBadge;refreshPhoneBadge=function(alert=false){let count=availableChats().filter(({i})=>!s.phone.announced[i]).length;let oldPing=ping;if(alert)ping=()=>{};try{audioBadge(alert)}finally{ping=oldPing}if(alert&&count&&pc.sound)fx('phone')};
const audioMenu=menuPage;menuPage=function(page){audioMenu(page);stopCoffeeSounds();syncRoom()};
const audioEnter=enterGame;enterGame=function(){audioEnter();syncRoom();musicPulse()};
document.addEventListener('click',e=>{let b=e.target.closest('button');if(b&&!b.disabled)fx('click')},true);
document.addEventListener('keydown',e=>{if(!e.repeat&&e.target.matches('input:not([type=range]),textarea'))fx('key')});
syncRoom();
