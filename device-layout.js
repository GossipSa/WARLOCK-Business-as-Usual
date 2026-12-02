'use strict';
// Detect handheld phones by short screen dimension, regardless of rotation.
const compactDevice=()=>Math.min(screen.width,screen.height)<600&&matchMedia('(pointer: coarse)').matches;
function deviceLayout(){
 const blocked=compactDevice();
 $('device-notice').hidden=!blocked;
 document.body.classList.toggle('phone-blocked',blocked);
 if(blocked){$('game').inert=true;menu.inert=true;save();}else{menu.inert=false;$('game').inert=!menu.hidden}
}
const deviceSample=monitorSample;monitorSample=function(){if(!compactDevice())deviceSample()};
window.addEventListener('resize',deviceLayout);window.addEventListener('orientationchange',deviceLayout);
deviceLayout();
