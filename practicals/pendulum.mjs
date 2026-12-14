import {initial,advance,smallPeriod,exactPeriod,estimate,energy} from './motion.mjs';
import {lessons} from './lessons.mjs';
const query=new URLSearchParams(location.search),ta=query.get('lang')==='ta',embed=query.get('embed')==='1';
const t=(a,b)=>ta?b:a,$=key=>document.getElementById(key);
const title=t('Simple pendulum','தனிஊசல்'),url=n=>'?practical='+n+(ta?'&lang=ta':'')+(embed?'&embed=1':'');
const p={L:1,angle:24,g:9.81,mass:.2,drag:0};
let motion=initial(p),running=false,rate=1,view,last=0,watch=null,elapsed=null,manual=false,N=5,rows=[];
try{if(query.get('notebook')!=='temporary')rows=JSON.parse(localStorage.getItem('op-swing-v1')||'[]');}catch{}
const fields=[
 ['L',t('Effective length','பயனுறு நீளம்'),.25,1.4,.01,'m'],
 ['angle',t('Release angle','விடு கோணம்'),-75,75,1,'°'],
 ['mass',t('Mass','நிறை'),.05,.5,.05,'kg'],
 ['drag',t('Viscous drag','பாகுநிலைத் தடை'),0,.05,.005,'N·s/m']
];
const presets=[[t('Earth','புவி'),9.81],[t('Moon','நிலா'),1.62],[t('Mars','செவ்வாய்'),3.71]];
const b=(id,name,cl='')=>'<button id="'+id+'" class="'+cl+'">'+name+'</button>';
document.documentElement.lang=ta?'ta':'en';document.title=title+' · OpenPhysics';
document.body.className='pend'+(embed?' embedded':'');
document.body.innerHTML=`
<header><div class="bar"><a class="brand" href="${url('pendulum')}"><b>∿</b> OpenPhysics</a><a href="./?lab=refraction${ta?'&lang=ta':''}">${t('Concepts & graphs','கருத்துகளும் வரைபடங்களும்')}</a><a href="https://github.com/cloudxpressions/OpenPhysics/blob/main/docs/PRACTICALS.md">${t('Lab plan','ஆய்வுத் திட்டம்')}</a><a href="${url('pendulum').replace('&lang=ta','')+(ta?'':'&lang=ta')}" lang="${ta?'en':'ta'}">${t('தமிழ்','English')}</a></div></header>
<main>
<div class="heading"><div><small>${t('Mechanics  /  Oscillations','இயக்கவியல்  /  அலைவுகள்')}</small><h1>${title}</h1>
<p>${t('Time a set of swings to measure gravity. How does the length affect the period?','அலைவுகளின் நேரத்தைக் கொண்டு ஈர்ப்புமுடுக்கத்தைக் காண்க. நீளம் மாறினால் அலைவுக்காலம் எப்படி மாறும்?')}</p></div>
<select id="choose" aria-label="${t('Choose experiment','ஆய்வைத் தேர்வு செய்க')}"><option>${title}</option>${lessons.map((l,i)=>'<option value="'+(i+1)+'">0'+(i+1)+' · '+l.title[+ta]+'</option>').join('')}</select></div>
<div class="bench">
<section class="visual">
<div id="room" class="scene" role="img" aria-label="${title}"><span>${t('Preparing apparatus…','கருவிகள் தயாராகின்றன…')}</span></div>
<div class="camera"><span id="state"></span><div>${b('home','3D')}${b('front',t('Front','முன்'))}${b('out','−')}${b('in','+')}</div></div>
<div class="caption" id="caption">${t('Pull and release the bob · Slide the red clamp · Drag the room to rotate','குண்டை இழுத்து விடுக · சிவப்புப் பிடியை நகர்த்துக · காட்சியை இழுத்துச் சுழற்றுக')}</div>
<div class="instrument">${[[t('Stopwatch','நேரம்'),'time'],[t('Cycles','அலைவுகள்'),'cycles'],[t('Angle','கோணம்'),'theta'],[t('Energy','ஆற்றல்'),'energy']].map(([a,k])=>'<div><small>'+a+'</small><strong id="'+k+'"></strong></div>').join('')}</div>
</section>
<aside>
<div class="row">${b('run',t('Release','விடுவி'),'primary')}${b('reset',t('Reset','மீட்டமை'))}</div>
<div class="choices">${[.5,1,2,5].map((v,i)=>b('speed'+i,v+'×')).join('')}</div>
<div class="row"><label>${t('Gravity','ஈர்ப்பு')}</label><output id="g"></output></div>
<div class="choices">${presets.map(([name],i)=>b('world'+i,name)).join('')}</div>
${fields.map(([key,name,min,max,step,u])=>'<div class="field"><div class="row"><label for="'+key+'">'+name+'</label><output id="out'+key+'"></output></div><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" id="'+key+'"></div>').join('')}
<div class="row"><select id="method" aria-label="${t('Timing method','நேர அளவீட்டு முறை')}"><option>${t('Auto timing','தானியங்கி')}</option><option>${t('Manual timing','கைமுறை')}</option></select><select id="number" aria-label="${t('Target cycles','அலைவுகள்')}">${[1,5,10,20].map(v=>'<option value="'+v+'" '+(v===5?'selected':'')+'>'+v+' '+t('cycles','அலைவுகள்')+'</option>').join('')}</select></div>
${b('timer',t('Start stopwatch','நேரத்தைத் தொடங்கு'))}
<p role="status" id="tip"></p>${b('save',t('Record reading','பதிவு செய்க'),'primary')}
</aside></div>
<div class="lower"><section class="notes"><div class="row"><h2>${t('Observation book','பதிவேடு')}</h2><strong id="count"></strong></div><div id="table"></div>
<div class="row">${b('undo',t('Undo last','கடைசிப் பதிவை நீக்கு'))}${b('csv',t('Export CSV','CSV பதிவிறக்கம்'))}</div>
<div id="analysis"></div>
</section>
<section class="guide"><small>${t('Practical guide','செய்முறை')}</small>
<ol><li>${t('Set 10° and zero drag. Measure from the pivot to the centre of the bob. Start at 0.25 m.','10° கோணம், சுழித் தடை என அமைக்கவும். தொங்கும் புள்ளியிலிருந்து குண்டின் மையம் வரை 0.25 மீ அமைக்கவும்.')}</li>
<li>${t('Release. One full swing returns to the starting side. For manual timing start at a turning point and stop after N full returns.','ஊசலை விடுக. அதே பக்கத்துக்குத் திரும்புவது ஓர் அலைவு. கைமுறையில் ஒரு திருப்பத்தில் தொடங்கி N முழு அலைவுகளுக்குப் பின் நிறுத்துக.')}</li>
<li>${t('Record the time and repeat at 1 m with the same gravity. Try 60° to test the small-angle formula.','நேரத்தைப் பதிவு செய்து அதே ஈர்ப்பில் 1 மீ நீளத்தில் மீண்டும் செய்க. சிறுகோணச் சூத்திரத்தை 60° இல் சோதிக்கவும்.')}</li></ol>
<details><summary>${t('Theory & model','கோட்பாடும் மாதிரியும்')}</summary><p>mLθ″ = −mg sin θ − bLθ′</p><p>${t('A point bob on a massless taut string moves in one plane. We integrate the sine equation. For b = 0 and small angles in radians, sin θ ≈ θ. Mass cancels, giving ω² = g/L.','நிறையற்ற நீளாத நூலில் புள்ளி நிறை ஒரே தளத்தில் இயங்குகிறது. சைன் சமன்பாட்டை எண்ணியல் முறையில் தீர்க்கிறோம். b = 0, சிறிய ரேடியன் கோணத்தில் sin θ ≈ θ. நிறை நீங்கி ω² = g/L கிடைக்கும்.')}</p><p class="math">T₀ = 2π√(L/g) · T = t/N · g ≈ 4π²L/T²</p><p id="theory"></p></details>
<details><summary>${t('Predict before testing','முன்கணிப்பு')}</summary><p>${t('If the length quadruples at the same angle without drag, what happens to the period?','தடையின்றி ஒரே கோணத்தில் நீளம் நான்கு மடங்கானால் அலைவுக்காலம் என்னவாகும்?')}</p><div class="choices">${[1,2,4].map(n=>b('q'+n,n+'×')).join('')}</div><p id="reply" role="status"></p></details>
<a href="${url(1)}">${t('Next practical · Metre bridge','அடுத்த ஆய்வு · மீட்டர் சமனச்சுற்று')} →</a>
</section></div></main>`;
$('choose').onchange=e=>location.href=url(e.target.value);
const set=(id,v)=>{if($(id).textContent!==String(v))$(id).textContent=v;};
function draw(){
 set('time', (elapsed??(watch===null?0:motion.t-watch)).toFixed(2)+' s');
 set('cycles',motion.cycles);set('theta',(motion.theta*180/Math.PI).toFixed(1)+'°');
 set('energy',energy(motion,p).toFixed(3)+' J');view?.update(motion.theta);
}
function refresh(){
 set('run',running?t('Pause','நிறுத்து'):motion.t?t('Resume','தொடர்'):t('Release','விடுவி'));
 $('run').disabled=p.angle===0;
 $('timer').hidden=!manual;$('timer').disabled=!running;
 set('timer',watch===null?t('Start stopwatch','நேரத்தைத் தொடங்கு'):t('Stop stopwatch','நேரத்தை நிறுத்து'));
 $('save').disabled=!(elapsed>0);
 set('state',running?t('● Swinging','● இயங்குகிறது'):motion.t?t('Paused','இடைநிறுத்தம்'):t('Ready','தயார்'));
 set('tip',p.angle===0?t('Pull the bob away from zero.','குண்டை சுழியிலிருந்து நகர்த்தவும்.'):elapsed!==null?t('Time captured. Record this trial before changing the setup.','நேரம் பெறப்பட்டது. மாற்றும் முன் பதிவு செய்க.'):manual?t('Time N complete cycles yourself. The counter runs from release.','N முழு அலைவுகளை அளக்கவும். எண்ணிக்கை தொடக்கத்திலிருந்து.'):t('Auto timing stops after '+N+' full cycles.','தானாக '+N+' அலைவுகளுக்குப் பின் நிற்கும்.'));
 set('g',p.g+' m/s²');
 for(const [key,,,,,u] of fields){$(key).value=p[key];set('out'+key,p[key]+' '+u);}
 presets.forEach(([,g],i)=>$('world'+i).setAttribute('aria-pressed',p.g===g));
 set('theory',t('Small angle','சிறுகோணம்')+' = '+smallPeriod(p).toFixed(4)+' s · '+t('Exact without drag','தடையற்ற துல்லிய மதிப்பு')+' = '+exactPeriod(p).toFixed(4)+' s');
 draw();
}
function reset(){running=false;watch=elapsed=null;motion=initial(p);refresh();}
function play(){
 if(!p.angle)return;
 if(elapsed!==null&&!manual)reset();
 running=!running;last=performance.now();if(!manual)watch=0;refresh();
}
function change(key,value){
 if(key==='release'){play();return;}
 if(key==='hold'){if(value!==null)p.angle=Math.round(value*180/Math.PI);reset();return;}
 p[key]=key==='angle'?Math.max(-75,Math.min(75,Math.round(value))):Math.max(.25,Math.min(1.4,Math.round(value*100)/100));reset();
}
function frame(now){
 if(running){
   const dt=Math.max(0,Math.min(1,(now-last)/1000))*rate;last=now;
   advance(motion,p,dt,manual?Infinity:N);
   if(!manual&&motion.cycles>=N){
     elapsed=+motion.last.toFixed(2);watch=null;running=false;refresh();
   }else draw();
 }
 requestAnimationFrame(frame);
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running){running=false;refresh();}});
$('run').onclick=play;$('reset').onclick=reset;
$('timer').onclick=()=>{
 if(watch===null){watch=motion.t;elapsed=null;}else{elapsed=+(motion.t-watch).toFixed(2);watch=null;running=false;}
 refresh();
};
$('method').onchange=e=>{manual=!!e.target.selectedIndex;reset();};
$('number').onchange=e=>{N=+e.target.value;reset();};
for(const [key] of fields)$(key).oninput=e=>{p[key]=+e.target.value;reset();};
presets.forEach(([,g],i)=>$('world'+i).onclick=()=>{p.g=g;reset();});
[.5,1,2,5].forEach((v,i)=>$('speed'+i).onclick=()=>{
 rate=v;for(let j=0;j<4;j++)$('speed'+j).setAttribute('aria-pressed',i===j);
});$('speed1').click();
for(const n of [1,2,4])$('q'+n).onclick=()=>set('reply',n===2?t('Correct. √4 = 2.','சரி. √4 = 2.'):t('Try again. T scales with √L.','மீண்டும் முயல்க. T ∝ √L.'));
for(const mode of ['home','front','in','out'])$(mode).onclick=()=>view?.view(mode);
$('out').ariaLabel=t('Zoom out','சிறிதாக்கு');$('in').ariaLabel=t('Zoom in','பெரிதாக்கு');
function data(){
 return [['L (m)','θ₀ (°)','g (m/s²)','N','t (s)','T (s)','m (kg)','b (N·s/m)',t('Timing','நேரம்')],...rows.map(r=>[r.L,r.angle,r.g,r.N,r.t,(r.t/r.N).toFixed(3),r.mass,r.drag,r.manual?t('Manual','கைமுறை'):t('Auto','தானியங்கி')])];
}
function book(){
 try{if(query.get('notebook')!=='temporary')localStorage.setItem('op-swing-v1',JSON.stringify(rows));}catch{}
 set('count',rows.length);$('undo').disabled=$('csv').disabled=!rows.length;
 const table=$('table');table.replaceChildren();$('analysis').replaceChildren();
 if(!rows.length){table.textContent=t('Run a trial to add your first measurement.','முதல் அளவீட்டிற்குச் சோதனையை இயக்கவும்.');return;}
 const el=document.createElement('table');
 for(const [i,line] of data().entries()){const tr=el.insertRow();for(const v of line){const cell=document.createElement(i?'td':'th');cell.textContent=v;tr.append(cell);}}
 table.append(el);
 const r=rows.at(-1),approx=estimate(r.L,r.t,r.N);
 set('analysis','T = '+r.t+' / '+r.N+' = '+(r.t/r.N).toFixed(4)+' s · '+t('Small-angle estimate','சிறுகோண மதிப்பீடு')+' g ≈ '+approx.toFixed(3)+' m/s² · '+t('Deviation','விலகல்')+' '+(100*(approx/r.g-1)).toFixed(2)+'%'+(r.drag||Math.abs(r.angle)>15?t(' · Large angles or damping bias this estimate.',' · பெருங்கோணம் அல்லது தடையால் மதிப்பீடு மாறும்.'):''));
}
$('save').onclick=()=>{
 if(!elapsed)return;
 rows.push({...p,N,t:elapsed,manual});book();reset();set('tip',t('Saved. Change one variable and repeat.','பதிவானது. ஒரு மாறியை மாற்றி மீண்டும் செய்க.'));
};
$('undo').onclick=()=>{rows.pop();book();};
$('csv').onclick=()=>{
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+data().map(line=>line.join(',')).join('\r\n')],{type:'text/csv'}));
 a.download='pendulum.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
book();reset();requestAnimationFrame(frame);
import('./stand.mjs?v=2').then(({stand})=>{view=stand($('room'),p,change);draw();}).catch(()=>{
 $('room').textContent=t('3D requires WebGL and access to jsDelivr. Timing controls remain available.','3D க்கு WebGL மற்றும் இணையம் தேவை. நேரத்தை இன்னும் அளக்கலாம்.');
 $('caption').hidden=true;document.querySelector('.camera div').hidden=true;
});