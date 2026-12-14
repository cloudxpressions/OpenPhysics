import test from 'node:test';
import assert from 'node:assert/strict';
import {initial,advance,exactPeriod,smallPeriod,energy,estimate} from '../practicals/motion.mjs';
import {field,observation,reducePairs,known,gradients,currents,resistivity} from '../practicals/physics.mjs';
const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,a+' ≠ '+b);
const base={L:1,g:9.81,angle:10,mass:.2,drag:0};
test('full nonlinear swings at both release sides agree with elliptic periods',()=>{
 for(const g of [1.62,3.71,9.81])for(const L of [.25,1.4])for(const angle of [-75,-1,10,60]){
   const p={...base,g,L,angle},s=initial(p);
   advance(s,p,20*exactPeriod(p)+1,20);
   near(s.last,20*exactPeriod(p),.00005);near(s.w,0);
   assert.equal(s.cycles,20);
 }
});
test('mass cancels and length scaling, estimate, large angle correction',()=>{
 near(exactPeriod({...base,L:.25})*2,exactPeriod(base));
 near(exactPeriod({...base,mass:.5}),exactPeriod(base));
 near(estimate(1,10*smallPeriod(base),10),9.81);
 assert.ok(exactPeriod({...base,angle:60})>1.07*smallPeriod(base));
});
test('energy conservation and damping',()=>{
 for(const drag of [0,.01]){
  const p={...base,drag},s=initial(p),e=energy(s,p);
  advance(s,p,30);if(drag)assert.ok(energy(s,p)<e*.3);else near(energy(s,p),e,1e-8);
 }
});
for(const id of [1,3])test('all null positions and matched reading pairs for lab '+id,()=>{
 const rows=[];
 for(const [index,setting] of (id===1?known:gradients).entries())for(const swap of [true,false]){
  const state={index,power:true,swap,fine:true};
  const read=pos=>observation(id,{...state,pos});
  assert.ok(read(0).needle*read(100).needle<0);
  const matches=Array.from({length:1001},(_,i)=>i/10).filter(l=>read(l).ok);
  assert.equal(matches.length,1);
  assert.equal(observation(id,{...state,pos:matches[0],power:false}).ok,false);
  rows.push({index,setting,swap,reading:matches[0]});
 }
 const results=reducePairs(id,rows);assert.equal(results.length,rows.length/2);
 results.forEach(r=>near(r.value,id===1?3:1.5/1.1,.006));
});
test('bridge diameter and coil length convert to SI',()=>near(resistivity(3,.32,100),2.412743e-7,1e-13));
test('compass polarity, meridian and field recovery',()=>{
 currents.forEach((I,index)=>{
  const state={index,power:true,aligned:true};
  const x=observation(2,state),y=observation(2,{...state,swap:true});
  assert.ok(x.ok&&y.ok);near(x.angle,-y.angle);near(field(I,x.angle),20);
  assert.equal(observation(2,{...state,aligned:false}).ok,false);
 });
});