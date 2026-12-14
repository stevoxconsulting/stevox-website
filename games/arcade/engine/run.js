/* STEVOX Consulting Inc. All rights reserved. */
import {freshSeed,dailySeed,hash,mulberry32} from './rng.js';
import {TIERS,tierFor} from './difficulty.js';
import {generateVerified,history,remember,store} from './generator.js';
const _0=g=>'soa.run.'+g;
export class Run{
constructor(_2){this.spec=_2;this.state=null;}
start({mode='practice',seed,day}={}){const g=this.spec.id;const _4=seed!==undefined||mode==='daily';let _5=0;let _6,_7;do{_7=(seed??(mode==='daily'?dailySeed(g,day):freshSeed()))>>>0;const _8=mode==='daily'?3:8;const _9=_4?[]:history(g);_6=[];try{for(let i=0;i<_8;i++){const s=generateVerified({seed:_7,round:i,tier:tierFor(i,_8),build:this.spec.build,verify:this.spec.verify,reject:[..._9,..._6.map(c=>c.fingerprint)]});const _d=mulberry32(hash(s.fingerprint+'bonus'));s.bonus=_d()<.14?'surge':null;_6.push(s);}break;}catch(e){if(_4||++_5>=10)throw e;}}while(true);if(!_4)remember(g,_6.map(c=>c.fingerprint));this.state={version:1,game:g,mode,seed:_7,id:`${g}:${mode}:${_7}:${_6.length}`,cases:_6,index:0,results:[],score:0,combo:0,probed:[],selected:null,fault:'',elapsed:0,phase:'play',paused:false};this.save();return this.state;}
resume(){const s=store.get(_0(this.spec.id),null);if(!s||s.version!==1||!Array.isArray(s.cases)||s.phase==='finished')return false;this.state=s;return true;}
save(){if(this.state)store.set(_0(this.spec.id),this.state);}
get current(){return this.state.cases[this.state.index];}
tick(ms){if(this.state.phase==='play'&&!this.state.paused)this.state.elapsed+=ms;}
probe(id){if(this.state.phase!=='play'||this.state.paused)return;this.state.selected=id;if(!this.state.probed.includes(id))this.state.probed.push(id);this.save();}
declare(_j,_k){const s=this.state,c=this.current;if(s.phase!=='play'||s.paused||!s.probed.includes(_j)||!_k)return null;const _n=_j===c.root&&_k===c.fault;const _o=_j===c.root;const _p=_n?Math.min(3,1+s.combo*.25):1;const _q=_n?Math.max(0,Math.round(120-s.elapsed/1000*2)):0;const _r=_n?Math.max(0,80+20*(c.par-s.probed.length))*(c.bonus?2:1):0;const _s=Math.round((_n?(200+_q+_r)*_p:_o?40:0)*TIERS[c.tier].mult);s.score=Math.max(0,s.score+_s-(_n?0:35));s.combo=_n?s.combo+1:0;const r={correct:_n,nodeCorrect:_o,node:_j,fault:_k,root:c.root,expected:c.fault,probes:s.probed.length,par:c.par,elapsed:Math.round(s.elapsed/1000),points:_n?_s:_s-35,tier:c.tier};s.results.push(r);s.phase='feedback';this.save();return r;}
next(){const s=this.state;if(s.phase!=='feedback')return;if(s.index+1===s.cases.length){s.phase='finished';}else{s.index++;s.phase='play';s.elapsed=0;s.probed=[];s.selected=null;s.fault='';}this.save();}
result(){const s=this.state,_w=s.results.filter(r=>r.correct).length,_y=s.results.reduce((a,r)=>a+r.probes,0),par=s.results.reduce((a,r)=>a+r.par,0);const _14=s.results.length===s.cases.length?(_y<=par&&_w>=s.cases.length-1?3:_y<=par&&_w>=Math.ceil(s.cases.length*.75)?2:1):0;return {id:s.id,game:s.game,service:this.spec.service,seed:s.seed,mode:s.mode,score:s.score,stars:_14,correct:_w,total:s.cases.length,accuracy:_w/s.cases.length,probes:_y,par,tier:s.cases.at(-1).tier,results:s.results,version:1};}
}
