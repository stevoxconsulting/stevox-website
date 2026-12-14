/* STEVOX Consulting Inc. All rights reserved. */
import {Run} from './run.js';
import {TIERS} from './difficulty.js';
export class OpsRun extends Run {
start(_0){super.start(_0);this.state.play=this.spec.init(this.current);this.save();return this.state;}
next(){super.next();if(this.state.phase==='play'){this.state.play=this.spec.init(this.current);this.save();}}
submit(_1){const s=this.state,c=this.current;if(s.phase!=='play'||s.paused)return null;const _4=Math.max(0,Math.min(1,_1.quality??(_1.correct?1:0)));const _5=Boolean(_1.correct);const _6=Math.max(0,Math.round(_1.effort??c.par));const _7=Math.max(0,Math.round(_1.mistakes??(_5?0:1)));const _8=_5?Math.min(3,1+s.combo*.25):1;const _9=_5?Math.max(0,Math.round(120-s.elapsed/500)):0;const _a=_5?Math.max(0,80+20*(c.par-_6))*(c.bonus?2:1):0;const _b=Math.round((200*_4+_9+_a)*_8*TIERS[c.tier].mult)-35*_7;s.score=Math.max(0,s.score+_b);s.combo=_5?s.combo+1:0;const r={correct:_5,quality:_4,probes:_6,par:c.par,elapsed:Math.round(s.elapsed/1000),points:_b,tier:c.tier,mistakes:_7,summary:_1.summary,lesson:_1.lesson,code:_1.code||'other'};s.results.push(r);s.phase='feedback';this.save();return r;}
result(){const r=super.result();const _e=r.results.reduce((a,b)=>a+(b.mistakes||0),0);if(r.stars===3&&_e>1)r.stars=2;return {...r,mistakes:_e,accuracy:r.results.reduce((a,b)=>a+b.quality,0)/r.total};}
}
