/* STEVOX Consulting Inc. All rights reserved. */
import {profile} from './engine/profile.js';
import {radarSVG,profileHTML} from './engine/ui.js';
import {ALL_GAMES} from './engine/catalog.js';
import {TIERS} from './engine/difficulty.js';
function _0(){
const p=profile();
document.querySelector('#soa-profile').innerHTML=profileHTML(p)+radarSVG(p.radar);
for(const n of document.querySelectorAll('[data-record]')){
const g=p.games[n.dataset.record];
n.textContent=g&&g.runs>0?`${'★'.repeat(g.stars)}${'☆'.repeat(3-g.stars)} · Best ${g.best.toLocaleString()} · ${g.tier<0?'New player':TIERS[g.tier]?.name||'Principal'}`:'Not played yet';
}
const d=ALL_GAMES[Math.floor(Date.now()/86400000)%ALL_GAMES.length];
const _5=document.querySelector('#soa-daily');
_5.href=d.id+'/?daily=1';
_5.querySelector('div > span').textContent=`${d.name} · 3 rounds`;
}
_0();
window.addEventListener('pageshow',_0);
const _6=[...document.querySelectorAll('[data-filter]')];
const _7=[...document.querySelectorAll('.soa-game')];
for(const b of _6)b.addEventListener('click',()=>{
const _9=b.dataset.filter;
for(const _a of _6)_a.setAttribute('aria-pressed',String(_a===b));
let _b=0;
for(const _c of _7){_c.hidden=_9!=='all'&&_c.dataset.service!==_9;if(!_c.hidden)_b++;}
document.querySelector('#soa-count').textContent=`${_b} game${_b===1?'':'s'}`;
});
