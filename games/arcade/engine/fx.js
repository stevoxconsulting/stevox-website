/* STEVOX Consulting Inc. All rights reserved. */
import {store} from './generator.js';
let _0=store.get('soa.sound',false), _1=store.get('soa.reduced',false),_2;
if(typeof document!=='undefined')document.documentElement.classList.toggle('soa-reduced',_1);
export const soundOn=()=>_0;
export function setSound(v){_0=v;store.set('soa.sound',v);if(v)tone(500,.08);}
export const motionOff=()=>_1||(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches);
export function setReduced(v){_1=v;store.set('soa.reduced',v);document.documentElement.classList.toggle('soa-reduced',v);}
export function tone(f=440,d=.12){if(!_0)return;try{_2??=new (window.AudioContext||window.webkitAudioContext)();_2.resume();const o=_2.createOscillator(),g=_2.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.055,_2.currentTime);g.gain.exponentialRampToValueAtTime(.001,_2.currentTime+d);o.connect(g).connect(_2.destination);o.start();o.stop(_2.currentTime+d);}catch{}}
export function feedback(el,ok){tone(ok?750:145,.18);try{navigator.vibrate?.(ok?25:[45,35,45]);}catch{}if(motionOff())return;el.classList.remove('soa-success','soa-shake');void el.offsetWidth;el.classList.add(ok?'soa-success':'soa-shake');if(ok){const p=document.createElement('span');p.className='soa-sparks';for(let i=0;i<12;i++){const d=document.createElement('i');d.style.setProperty('--angle',`${i*30}deg`);p.append(d);}el.append(p);setTimeout(()=>p.remove(),750);}}
