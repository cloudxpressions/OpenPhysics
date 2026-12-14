import {labs} from './labs.mjs';
import {modules} from './curriculum.mjs';
const $=id=>document.getElementById(id), canvas=$('scene'),ctx=canvas.getContext('2d');
const query=new URLSearchParams(location.search);
if(query.get('embed')==='1')document.body.classList.add('embed');
let lab, values={}, time=0, running=!matchMedia('(prefers-reduced-motion: reduce)').matches, last=0, lastRead=-Infinity, dirty=true;
const catalog=$('catalog');
function link(){const url=new URL(location.href);url.searchParams.set('lab',lab.id);return url;}
for(const module of modules){const group=document.createElement('details'),heading=document.createElement('summary');heading.textContent=module.title;group.append(heading);for(const [chapter,...ids] of module.chapters){const items=labs.filter(l=>ids.includes(l.id)),p=document.createElement('div');p.className='chapter';const title=document.createElement('span');title.textContent=chapter;p.append(title);if(items.length){for(const item of items){const b=document.createElement('button');b.type='button';b.textContent=item.title;b.dataset.lab=item.id;b.addEventListener('click',()=>select(item.id,true));p.append(b);}}else{const status=document.createElement('small');status.textContent='Planned';p.append(status);}group.append(p);}catalog.append(group);}
function select(id,updateURL=false){
 lab=labs.find(l=>l.id===id)||labs[0];values=Object.fromEntries(lab.params.map(p=>[p.id,p.value]));time=0;lastRead=-Infinity;dirty=true;
 $('category').textContent=lab.category;$('lab-title').textContent=lab.title;$('description').textContent=lab.description;$('equation').textContent=lab.equation;$('notes').textContent=lab.notes;$('activity').textContent=lab.activity||({refraction:'Set n₁ = 1.5 and n₂ = 1. Increase incidence past 42° and observe total internal reflection.',projectile:'Keep speed and gravity fixed; compare ranges for 30°, 45° and 60°.',pendulum:'Increase length from 0.25 m to 1 m. Predict how the period changes.'}[lab.id]||'Change one variable at a time and predict the outcome.');
 canvas.setAttribute('aria-label',lab.title+' — '+lab.description+' Numerical results are available below the diagram.');
 for(const b of catalog.querySelectorAll('button[data-lab]')){const active=b.dataset.lab===lab.id;b.setAttribute('aria-pressed',String(active));if(active)b.closest('details').open=true;}
 $('parameters').replaceChildren();$('copy-status').textContent='';
 for(const p of lab.params){
 const wrap=document.createElement('div');wrap.className='control';const label=document.createElement('label'),caption=document.createElement('span'),out=document.createElement('output'),input=document.createElement('input');
 input.type='range';input.id='param-'+p.id;input.min=p.min;input.max=p.max;input.step=p.step;input.value=p.value;
 label.htmlFor=input.id;caption.textContent=p.label;out.htmlFor=input.id;out.textContent=p.value+' '+p.unit;label.append(caption,out);wrap.append(label,input);$('parameters').append(wrap);
 input.addEventListener('input',()=>{values[p.id]=Number(input.value);out.textContent=input.value+' '+p.unit;time=0;dirty=true;lastRead=-Infinity;});
 }
 if(updateURL)history.replaceState(null,'',link());
 updateReadings();updatePlay();
}
function updatePlay(){$('play').textContent=running?'Pause':'Play';$('status').textContent=running?'Simulation running':'Simulation paused';}
function updateReadings(){const el=$('readings'),items=lab.readings(values,time);if(el.children.length!==items.length){el.replaceChildren();for(const [name] of items){const box=document.createElement('div');box.className='reading';const small=document.createElement('small'),strong=document.createElement('strong');small.textContent=name;box.append(small,strong);el.append(box);}}
 for(let i=0;i<items.length;i++){el.children[i].firstChild.textContent=items[i][0];el.children[i].lastChild.textContent=items[i][1];}}
$('play').addEventListener('click',()=>{running=!running;updatePlay();dirty=true;});
$('reset').addEventListener('click',()=>select(lab.id));
$('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(link().href);$('copy-status').textContent='Experiment link copied.';}catch{$('copy-status').textContent='Copy the URL from your address bar.';history.replaceState(null,'',link());}});
let width=0,height=0;
function resize(){const rect=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);width=rect.width;height=rect.height;canvas.width=Math.max(1,Math.round(width*dpr));canvas.height=Math.max(1,Math.round(height*dpr));ctx.setTransform(dpr,0,0,dpr,0,0);dirty=true;}
new ResizeObserver(resize).observe(canvas);
function frame(now){const dt=last?Math.min((now-last)/1000,.05):0;last=now;if(running){time+=dt;dirty=true;}if(dirty&&width&&height){ctx.clearRect(0,0,width,height);lab.draw(ctx,width,height,values,time);dirty=false;}if(now-lastRead>150){updateReadings();lastRead=now;}requestAnimationFrame(frame);}
select(query.get('lab'));resize();requestAnimationFrame(frame);
