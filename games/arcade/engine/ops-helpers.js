/* STEVOX Consulting Inc. All rights reserved. */
import {esc} from './ui.js';
import {fingerprint} from './generator.js';
export {esc};
export const rngList=(n,f)=>Array.from({length:n},(_,i)=>f(i));
export const seal=s=>({...s,fingerprint:fingerprint(s)});
export const btn=(_5,_6,_7='',_8={})=>`<button type="button" class="${_8.cls||''}" data-do="${esc(_6)}" data-v="${esc(_7)}" ${_8.disabled?'disabled':''} ${_8.pressed===undefined?'':`aria-pressed="${!!_8.pressed}"`}>${esc(_5)}</button>`;
export const note=s=>`<div class="game-note" role="status">${esc(s||'')}</div>`;
export const svg=(_a,_b='0 0 600 220',_c='Game board')=>`<svg class="game-svg" viewBox="${_b}" role="group" aria-label="${esc(_c)}">${_a}</svg>`;
export const hit=(_d,_e,v,_g,_h='')=>`<g class="svg-hit ${_h}" role="button" tabindex="0" data-do="${esc(_e)}" data-v="${esc(v)}" aria-label="${esc(_g)}">${_d}</g>`;
export const rect=(x,y,w,h,_m='',rx=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${_m}"/>`;
export const text=(x,y,t,_r='',_s='start')=>`<text x="${x}" y="${y}" class="${_r}" text-anchor="${_s}">${esc(t)}</text>`;
export const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
export const sum=a=>a.reduce((a,b)=>a+b,0);
export const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
export const money=n=>'$'+Math.round(n).toLocaleString('en-US');
export const signed=n=>(n>=0?'+':'−')+Math.abs(n).toLocaleString('en-US');
