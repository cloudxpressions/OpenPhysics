import {practice} from './practice.mjs?v=0.3.1';
import {fmt} from './graphs.mjs?v=0.3.1';
import {library} from './labs.mjs?v=0.3.1';
import {curriculum} from './curriculum.mjs?v=0.3.1';
const $=id=>document.getElementById(id), canvas=$('scene'),ctx=canvas.getContext('2d');
const query=new URLSearchParams(location.search);
const ta=query.get('lang')==='ta',labs=library(ta),modules=curriculum(ta);
const t=(en,tm)=>ta?tm:en;
let dispose=()=>{};
if(ta){
 document.documentElement.lang='ta';
 for(const [selector,value] of Object.entries({
  '#language':'English','.intro .eyebrow':'திறந்த அறிவியல் · செயல்வழிக் கற்றல்','.intro h1':'இயக்கத்தில் இயற்பியல்',
  '.intro p:last-child':'மாறிகளை மாற்றி விளைவுகளைக் காண்க.','nav h2':'பாடங்கள்',
  '.nav-note':'34 பாடங்கள் · 13 காட்சிகள் · 204 வரைபடங்கள்','.live':'ஆய்வகம்','.jump':'பாடங்கள் ↓',
  '.stage-tag':'விளக்கப்படம்','#reset':'மீட்டமை','.explain h3':'இயற்பியல் விதி',
  '.explain>h3:last-of-type':'முயன்று பாருங்கள்','.controls h2':'மாறிகள்','.controls>p':'மதிப்புகளை மாற்றுக.',
  '#copy':'இணைப்பை நகலெடு','#solution summary':'விடை காண்க','#worked summary':'படிப்படியான தீர்வு','#samples summary':'வரைபட மதிப்புகள்','#next':'அடுத்த ஆய்வு →',
  'footer':'OpenPhysics · Cloud Xpressions திறந்த மூலத் திட்டம்'
 }))document.querySelector(selector).textContent=value;
 $('language').lang='en';$('search').placeholder='ஆய்வைத் தேடுக';
 $('search').setAttribute('aria-label','ஆய்வைத் தேடுக');
 document.querySelector('nav').setAttribute('aria-label','பாடங்கள்');
 $('readings').setAttribute('aria-label','அளவீடுகள்');
}
if(query.get('embed')==='1')document.body.classList.add('embed');
let lab, values={}, time=0, running=!matchMedia('(prefers-reduced-motion: reduce)').matches, last=0, lastRead=-Infinity, dirty=true;
const catalog=$('catalog');
function link(){const url=new URL(location.href);url.searchParams.set('lab',lab.id);return url;}
for(const module of modules){const group=document.createElement('details'),heading=document.createElement('summary');heading.textContent=module.title;group.append(heading);for(const [chapter,...ids] of module.chapters){const items=labs.filter(l=>ids.includes(l.id)),p=document.createElement('div');p.className='chapter';const title=document.createElement('span');title.textContent=chapter;p.append(title);if(items.length){for(const item of items){const b=document.createElement('button');b.type='button';b.textContent=item.title;b.dataset.lab=item.id;b.addEventListener('click',()=>select(item.id,true));p.append(b);}}else{const status=document.createElement('small');status.textContent='Planned';p.append(status);}group.append(p);}catalog.append(group);}
function select(id,updateURL=false){
 dispose();dispose=()=>{};$('view3').replaceChildren();
 lab=labs.find(l=>l.id===id)||labs[0];values=Object.fromEntries(lab.params.map(p=>[p.id,p.value]));time=0;lastRead=-Infinity;dirty=true;
 values.ta=ta;
 const [tier,en,tm,steps,why,reason]=practice[lab.chapter];
 $('level').textContent=tier+t(' · Chapter challenge',' · பாடப் பயிற்சி');
 $('question').textContent=ta?tm:en;
 $('steps').textContent=steps;
 $('why').textContent=ta?reason:why;
 $('worked').open=false;
 $('samples').open=false;$('samples').hidden=!lab.graph;
 const alt=link();alt.searchParams.set('lang',ta?'en':'ta');$('language').href=alt;
 document.title=lab.title+' · OpenPhysics';
 $('play').hidden=!!lab.graph;$('status').hidden=!!lab.graph;
 document.querySelector('.stage-tag').hidden=!!lab.graph;
 document.querySelector('.explain h3').textContent=lab.graph?t('Model & chapter principle','மாதிரியும் பாடக் கருத்தும்'):t('The physics','இயற்பியல் விதி');
 $('solution').hidden=!lab.answer;$('solution').open=false;$('answer').textContent=lab.answer||'';
 $('example').textContent=lab.example||'';
 if(lab.id==='helix'){
   const button=document.createElement('button');button.textContent=t('Explore in 3D','முப்பரிமாணக் காட்சி');
   $('view3').append(button);
   button.onclick=async()=>{
     button.disabled=true;
     try{
       const {mount}=await import('./helix.mjs');
       if(button.isConnected)dispose=mount($('view3'),values,ta);
     }catch{button.textContent=t('3D unavailable · Retry','மீண்டும் முயல்க');button.disabled=false;}
   };
 }
 $('category').textContent=lab.category;$('lab-title').textContent=lab.title;$('description').textContent=lab.description;$('equation').textContent=lab.equation;$('notes').textContent=lab.notes;$('activity').textContent=lab.activity||({refraction:'Set n₁ = 1.5 and n₂ = 1. Increase incidence past 42° and observe total internal reflection.',projectile:'Keep speed and gravity fixed; compare ranges for 30°, 45° and 60°.',pendulum:'Increase length from 0.25 m to 1 m. Predict how the period changes.'}[lab.id]||'Change one variable at a time and predict the outcome.');
 canvas.setAttribute('aria-label',lab.title+' — '+lab.description+t(' Numerical results are available below the diagram.',' அளவீடுகள் கீழே உள்ளன.'));
 for(const b of catalog.querySelectorAll('button[data-lab]')){const active=b.dataset.lab===lab.id;b.setAttribute('aria-pressed',String(active));if(active)b.closest('details').open=true;}
 $('parameters').replaceChildren();$('copy-status').textContent='';
 for(const p of lab.params){
 const wrap=document.createElement('div');wrap.className='control';const label=document.createElement('label'),caption=document.createElement('span'),out=document.createElement('output'),input=document.createElement('input');
 input.type='range';input.id='param-'+p.id;input.min=p.min;input.max=p.max;input.step=p.step;input.value=p.value;
 label.htmlFor=input.id;caption.textContent=p.label;out.htmlFor=input.id;out.textContent=p.value+' '+p.unit;label.append(caption,out);wrap.append(label,input);$('parameters').append(wrap);
 input.addEventListener('input',()=>{values[p.id]=Number(input.value);if($('samples').open)fillSamples();out.textContent=input.value+' '+p.unit;time=0;dirty=true;lastRead=-Infinity;});
 }
 if(updateURL){
   history.replaceState(null,'',link());
   $('lab-title').tabIndex=-1;$('lab-title').focus({preventScroll:true});
   if(innerWidth<=1050)$('lab-title').scrollIntoView({block:'start'});
 }
 updateReadings();updatePlay();
}
function fillSamples(){
 if(!lab.graph)return;
 const [a,b]=lab.params;
 const table=$('samples').querySelector('table');
 table.tHead.replaceChildren();table.tBodies[0].replaceChildren();
 const header=table.tHead.insertRow();
 for(const name of ['x ('+(a.unit||'1')+')','y ('+lab.unit+')','y (b = '+b.value+')']){
   const th=document.createElement('th');th.scope='col';th.textContent=name;header.append(th);
 }
 const n=Math.round((a.max-a.min)/a.step);
 const points=new Set([values.x]);
 for(let i=0;i<=10;i++)points.add(+(a.min+Math.round(n*i/10)*a.step).toFixed(5));
 for(const x of [...points].sort((a,b)=>a-b)){
   const row=table.tBodies[0].insertRow();
   if(x===values.x)row.style.color='var(--accent)';
   for(const v of [x,lab.solve(x,values.b),lab.solve(x,b.value)])row.insertCell().textContent=fmt(v);
 }
}
$('samples').ontoggle=()=>{if($('samples').open)fillSamples();};
function updatePlay(){$('play').textContent=running?t('Pause','நிறுத்து'):t('Play','இயக்கு');$('status').textContent=running?t('Simulation running','இயங்குகிறது'):t('Simulation paused','நிறுத்தப்பட்டது');}
function updateReadings(){const el=$('readings'),items=lab.readings(values,time);if(el.children.length!==items.length){el.replaceChildren();for(const [name] of items){const box=document.createElement('div');box.className='reading';const small=document.createElement('small'),strong=document.createElement('strong');small.textContent=name;box.append(small,strong);el.append(box);}}
 for(let i=0;i<items.length;i++){el.children[i].firstChild.textContent=items[i][0];el.children[i].lastChild.textContent=items[i][1];}}
$('play').addEventListener('click',()=>{running=!running;updatePlay();dirty=true;});
$('reset').addEventListener('click',()=>select(lab.id));
$('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(link().href);$('copy-status').textContent=t('Experiment link copied.','நகலெடுக்கப்பட்டது.');}catch{$('copy-status').textContent=t('Copy the URL from your address bar.','முகவரியை நகலெடுக்கவும்.');history.replaceState(null,'',link());}});
let width=0,height=0;
function resize(){const rect=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);width=rect.width;height=rect.height;canvas.width=Math.max(1,Math.round(width*dpr));canvas.height=Math.max(1,Math.round(height*dpr));ctx.setTransform(dpr,0,0,dpr,0,0);dirty=true;}
new ResizeObserver(resize).observe(canvas);
function frame(now){const dt=last?Math.min((now-last)/1000,.05):0;last=now;if(running&&!lab.graph){time+=dt;dirty=true;}if(dirty&&width&&height){ctx.clearRect(0,0,width,height);lab.draw(ctx,width,height,values,time);dirty=false;}if(lastRead===-Infinity||(!lab.graph&&running&&now-lastRead>150)){updateReadings();lastRead=now;}requestAnimationFrame(frame);}
const order=modules.flatMap(m=>m.chapters.flatMap(c=>c.slice(1)));
$('next').onclick=()=>select(order[(order.indexOf(lab.id)+1)%order.length],true);
$('search').oninput=()=>{
 const term=$('search').value.trim().toLowerCase();
 for(const group of catalog.children){
   for(const row of group.querySelectorAll('.chapter')){
     const all=row.firstChild.textContent.toLowerCase().includes(term)||group.firstChild.textContent.toLowerCase().includes(term);
     for(const button of row.querySelectorAll('button'))
       button.hidden=!all&&!(button.textContent+' '+button.dataset.lab).toLowerCase().includes(term);
     row.hidden=!row.querySelector('button:not([hidden])');
   }
   group.hidden=!group.querySelector('.chapter:not([hidden])');
   group.open=term?!group.hidden:!!group.querySelector('[aria-pressed=true]');
 }
};
select(query.get('lab'));resize();requestAnimationFrame(frame);
