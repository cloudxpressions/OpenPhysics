import {test} from 'node:test';
import assert from 'node:assert/strict';
import {library,labs} from '../src/labs.mjs';
import {modules} from '../src/curriculum.mjs';
const references = new Map([
  ["density",2],
  ["scale-error",200],
  ["square-error",20],
  ["calibration",2],
  ["sample",1],
  ["rectangle",8],
  ["horizontal",-1.307287],
  ["vertical",-1.513605],
  ["dot",-1.664587],
  ["cross",3.63719],
  ["diagonal",4.472136],
  ["bearing",0.463648],
  ["tangent",16],
  ["integral",42.666667],
  ["secant",10],
  ["power",16],
  ["log",0.5],
  ["exp",7.389056],
  ["cruise",8],
  ["brake",4],
  ["stop",2],
  ["drop",4],
  ["meet",16.666667],
  ["round",2.666667],
  ["range",0.37076348],
  ["apex",0.14435748],
  ["flight",0.34310744],
  ["river",8],
  ["horizontal-launch",1.806095],
  ["rain",1.107149],
  ["incline",1.682942],
  ["normal",10.600731],
  ["lift",27.62],
  ["atwood",3.27],
  ["tension",26.16],
  ["drag",32],
  ["spring-energy",16],
  ["kinetic",16],
  ["work",-1.307287],
  ["motor",8],
  ["average-power",2],
  ["potential",78.48],
  ["com",0.333333],
  ["stick",0.666667],
  ["rebound",0.333333],
  ["transfer",88.888889],
  ["impulse",8],
  ["reduced",1.333333],
  ["hoop",32],
  ["disc",16],
  ["torque",-1.513605],
  ["angular",2],
  ["spin",8],
  ["rolling",8],
  ["orbit",0.707107],
  ["escape",1],
  ["kepler",35.543064],
  ["gfield",0.125],
  ["gpotential",-0.5],
  ["binding",-0.25],
  ["stress",2],
  ["strain",0.2],
  ["modulus",2],
  ["hooke",8],
  ["series",1.333333],
  ["elastic",4],
  ["hydro",78.48],
  ["buoyancy",78.48],
  ["jet",4],
  ["flow",8],
  ["bubble",2],
  ["stokes",150.796447],
  ["heating",8],
  ["latent",8],
  ["expansion",8],
  ["cooling",1.353353],
  ["radiation",0.0000290323],
  ["conduction",2],
  ["first",2],
  ["gas-work",8],
  ["isothermal",2.772589],
  ["adiabatic",0.287175],
  ["entropy",2],
  ["carnot",66.666667],
  ["rms",223.353477],
  ["mean",205.778],
  ["mode",182.367],
  ["ideal",66.515701],
  ["equip",55.22596],
  ["kinetic-pressure",10.666667],
  ["period",8.885766],
  ["shm",-0.1455],
  ["shmv",-1.978716],
  ["shma",-16],
  ["damping",0.00033546],
  ["resonance",0.05726],
  ["string",1.414214],
  ["harmonic",4],
  ["pipe",0.125],
  ["beat",2],
  ["doppler",2.023324],
  ["sound",9.0309],
  ["point",1.125],
  ["coulomb",72],
  ["electric",8],
  ["flux",-1.307287],
  ["ring",1.02721],
  ["dipole",0.5625],
  ["voltage",4.5],
  ["charge",8],
  ["stored",16],
  ["plates",4.427],
  ["caps",1.333333],
  ["rc",86.466472],
  ["parallel",1.333333],
  ["divider",3.333333],
  ["joule",32],
  ["wire",8],
  ["cell",6.666667],
  ["load",11.111111],
  ["helix",2],
  ["pitch",12.566371],
  ["lorentz",1.513605],
  ["magwire",0.1],
  ["loop",0.314159],
  ["selector",2],
  ["magenergy",1.307287],
  ["magtorque",1.513605],
  ["magnetize",8],
  ["curie",0.5],
  ["earth",1.080605],
  ["bar",0.003125],
  ["faraday",-8],
  ["rod",8],
  ["inductor",-8],
  ["magstore",16],
  ["lr",13.533528],
  ["generator",8],
  ["xl",8],
  ["xc",0.125],
  ["rlc",4.25],
  ["lc",0.05627],
  ["ac",0.989358],
  ["transform",0.5],
  ["radio",37.5],
  ["emfield",26.666667],
  ["pressure",26.666667],
  ["malus",0.8545],
  ["delay",26.666667],
  ["poynting",42.440318],
  ["critical",0.339837],
  ["depth",2],
  ["brewster",0.463648],
  ["lenses",6],
  ["prism",4],
  ["camera",0.5],
  ["young",1],
  ["slit",2],
  ["interference",1.385426],
  ["diffraction",0.071594],
  ["grating",8],
  ["rayleigh",0.244],
  ["photo",2],
  ["debroglie",0.433598],
  ["photon",6.19921],
  ["threshold",206.640333],
  ["momentum",8],
  ["compton",6.0123],
  ["bohr",423.344],
  ["level",-3.4],
  ["electron",1094],
  ["lyman",51],
  ["orbit-time",2431.68],
  ["spectra",1.224],
  ["decay",25],
  ["activity",1.386294],
  ["nuclear",3.174802],
  ["defect",1.862988],
  ["shield",0.033546],
  ["lifetime",2.88539],
  ["diode",1.65],
  ["led",2],
  ["bjt",0.8],
  ["rectifier",1.513605],
  ["junction",0.07996],
  ["zener",2],
  ["dilation",2.182179],
  ["contract",1.83303],
  ["addition",0.555556],
  ["redshift",1.309307],
  ["relenergy",0.182179],
  ["relmomentum",0.872872],
  ["box",19.739209],
  ["probability",0.690983],
  ["uncertainty",0.25],
  ["oscillator",9],
  ["tail",1.12535e-7],
  ["spinhalf",0.346356],
  ["euler",0.0625],
  ["implicit",0.197531],
  ["heun",0.152588],
  ["midpoint",0.65625],
  ["trapezoid",0.6875],
  ["walk",4]
]);
test('reference values at the default inputs',()=>{
  assert.equal(references.size,204);
  for(const l of labs.filter(l=>l.graph)){
    const y=l.solve(...l.params.map(p=>p.value)),expected=references.get(l.id);
    assert.ok(Math.abs(y-expected)<Math.abs(expected)*.00005+1e-9,l.id+' '+y+' vs '+expected);
  }
});
test('all chapter, locale, control and domain checks',()=>{
  assert.equal(modules.length,9);
  const chapters=modules.flatMap(m=>m.chapters);
  assert.equal(chapters.length,34);
  for(const chapter of chapters)assert.ok(chapter.length>=7);
  for(const ta of [false,true])for(const l of library(ta)){
    if(ta)assert.match(l.title,/[\u0b80-\u0bff]/);
    for(const p of l.params){
      assert.ok(p.label&&p.min<=p.value&&p.max>=p.value,l.id);
      const step=(p.value-p.min)/p.step;
      assert.ok(Math.abs(step-Math.round(step))<1e-7,l.id);
    }
    if(!l.graph)continue;
    const [a,b]=l.params;
    for(const k of [b.min,b.value,b.max]){
      for(let i=0;i<=Math.round((a.max-a.min)/a.step);i++)
        assert.ok(Number.isFinite(l.solve(a.min+i*a.step,k)),l.id);
    }
    assert.doesNotMatch(l.answer+l.example,/NaN|Infinity|undefined/);
  }
});
test('independent physical identities and convergence',()=>{
  const f=Object.fromEntries(labs.map(l=>[l.id,l.solve]));
  const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9);
  for(const x of [1,2,5,10]){
    near(f.escape(x,3)**2,2*f.orbit(x,3)**2);
    near(f.range(.7,x),f.flight(.7,x)*x*Math.cos(.7));
    near(f.transfer(x,x),100);
    near(f.rc(x,3)+f.lr(x,3),100);
    near(f.dilation(x/11,1)*f.contract(x/11,1),1);
    near(f.helix(x,2)*2,x);
    near(f.lyman(x+1,2),f.level(x+1,2)-f.level(1,2));
    near(f.decay(x,x),50);
  }
  assert.ok(Math.abs(f.heun(10,2)-Math.exp(-2))<Math.abs(f.euler(10,2)-Math.exp(-2)));
});
import {practice} from '../src/practice.mjs';
test('all chapters have a bilingual challenge with worked reasoning',()=>{
  assert.equal(practice.length,34);
  for(const row of practice){
    assert.equal(row.length,6);
    assert.ok(row.every(s=>s.length>0));
    for(const i of [2,5])assert.match(row[i],/[\u0b80-\u0bff]/);
  }
  for(const lab of labs)assert.ok(practice[lab.chapter]);
});
test('refraction wavefront spacing follows wavelength',()=>{
 const l=labs.find(l=>l.id==='refraction');
 function count(lambda){
   let lines=0;
   const ctx=new Proxy({}, {get:(_,k)=>()=>{if(k==='lineTo')lines++;}});
   l.draw(ctx,420,320,{lambda,i:30,n1:1,n2:1.5},0);
   return lines;
 }
 assert.ok(count(400)>count(700));
});