'use strict';
const phoneDevice=()=>Math.min(screen.width,screen.height)<600&&(matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0);
const touchDevice=()=>navigator.maxTouchPoints>0||matchMedia('(pointer:coarse)').matches;
const mobileEntry=true;
const installed=()=>navigator.standalone===true||matchMedia('(display-mode:standalone)').matches||matchMedia('(display-mode:fullscreen)').matches;
const telegramBrowser=/Telegram|TelegramWebview/i.test(navigator.userAgent)||!!window.TelegramWebviewProxy||!!window.TelegramWebviewProxyProto||/telegram\.(org|me)/i.test(document.referrer);
let installPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;deviceLayout()});
window.addEventListener('appinstalled',()=>{installPrompt=null;deviceLayout()});
const compactDevice=()=>false;
function deviceLayout(){
 let phone=phoneDevice(),tablet=touchDevice()&&!phone,blocked=compactDevice();
 document.documentElement.classList.toggle('phone-device',phone);
 document.documentElement.classList.toggle('tablet-device',tablet);
 document.documentElement.classList.toggle('mobile-entry',mobileEntry);
 const notice=$('device-notice');notice.hidden=!blocked;
 document.body.classList.toggle('phone-blocked',blocked);
 if(blocked){$('game').inert=true;menu.inert=true;save()}else{menu.inert=false;$('game').inert=!menu.hidden}
 const install=$('install-app');if(install)install.hidden=installed()||menu.hidden;
}
function installHelp(){
 let p=$('install-guide');p.hidden=false;
 let link=p.querySelector('a');link.href=new URL('phone-test/',document.baseURI).href;link.textContent=link.href;
}
async function requestInstall(){if(installPrompt){try{await installPrompt.prompt();await installPrompt.userChoice}catch{}installPrompt=null;deviceLayout()}else installHelp()}
$('install-app').onclick=requestInstall;
$('close-install').onclick=()=>$('install-guide').hidden=true;
$('copy-install').onclick=async()=>{let url=new URL('phone-test/',document.baseURI).href;try{await navigator.clipboard.writeText(url);$('copy-install').textContent='Ссылка скопирована'}catch{let r=document.createRange();r.selectNodeContents($('install-link'));getSelection().removeAllRanges();getSelection().addRange(r)}};
const deviceSample=monitorSample;monitorSample=function(){if(!compactDevice())deviceSample()};
window.addEventListener('resize',deviceLayout);window.addEventListener('orientationchange',deviceLayout);
matchMedia('(display-mode:standalone)').addEventListener?.('change',deviceLayout);
deviceLayout();
if(telegramBrowser&&!installed())installHelp();
if('serviceWorker' in navigator&&window.isSecureContext)navigator.serviceWorker.register(new URL('phone-test/sw.js',document.baseURI).href).catch(()=>{});

new MutationObserver(deviceLayout).observe(menu,{attributes:true,attributeFilter:['hidden']});
