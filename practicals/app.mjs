import {observation,reducePairs,targetRows,known,gradients,currents,mean,resistivity,diameterReadings,wireX} from './physics.mjs';
import {lessons} from './lessons.mjs';
const params=new URLSearchParams(location.search),ta=params.get('lang')==='ta',lang=Number(ta);
const t=(a,b)=>ta?b:a, $=id=>document.getElementById(id);
const id=[1,2,3].includes(+params.get('practical'))?+params.get('practical'):1;
const lesson=lessons[id-1],tg=id===2,bridge=id===1;
const settings=[known,currents,gradients][id-1],unit=['Ω','A','V'][id-1],total=targetRows[id-1];
const url=n=>'?practical='+n+(ta?'&lang=ta':'')+(params.get('embed')==='1'?'&embed=1':'');
const old='./?lab=refraction'+(ta?'&lang=ta':'');
const bookKey='openphysics-practical-1-'+id;
let saved;
try{if(params.get("notebook")!=="temporary")saved=JSON.parse(localStorage.getItem(bookKey));}catch{}
const rows=saved?.rows||[],diameters=saved?.diameters||[];
const s={power:false,fine:false,index:0,pos:22,swap:false,align:20,aligned:false};
let view,ends=0;
document.documentElement.lang=ta?'ta':'en';document.title=lesson.title[lang]+' · OpenPhysics';
document.body.className='practicals'+(params.get('embed')==='1'?' embedded':'');
const button=(key,txt,style='')=>'<button type="button" id="'+key+'" class="'+style+'">'+txt+'</button>';
const settingName=[t('Resistance box','மின்தடைப் பெட்டி'),t('Current','மின்னோட்டம்'),t('Drive voltage','மின்னழுத்தம்')][id-1];
document.body.innerHTML=`
<header><div class="bar"><a class="brand" href="${url(1)}"><b>∿</b> OpenPhysics</a><a href="${old}">${t('Concepts & graphs','கருத்துகளும் வரைபடங்களும்')}</a><a href="https://github.com/cloudxpressions/OpenPhysics/blob/main/docs/PRACTICALS.md">${t('Lab plan','ஆய்வுத் திட்டம்')}</a><a href="${url(id).replace('&lang=ta','')+(ta?'':'&lang=ta')}" lang="${ta?'en':'ta'}">${t('தமிழ்','English')}</a></div></header>
<main>
<div class="heading"><div><small>${t('CLASS XII  /  PRACTICAL','வகுப்பு XII  /  செய்முறை')} 0${id} &nbsp; · &nbsp; ${lesson.unit[lang]}</small>
<h1>${lesson.title[lang]}</h1><p>${lesson.aim[lang]}</p></div>
<select id="choose" aria-label="${t('Choose experiment','ஆய்வைத் தேர்வு செய்க')}"><option value="pendulum">${t("Simple pendulum","தனிஊசல்")}</option>${lessons.map((l,i)=>'<option value="'+(i+1)+'" '+(id===i+1?'selected':'')+'>0'+(i+1)+' · '+l.title[lang]+'</option>').join('')}</select></div>
<div class="bench">
<section class="visual">
<div class="scene" id="room" role="img" aria-label="${lesson.title[lang]}"><span>${t('Preparing instruments…','கருவிகள் தயாராகின்றன…')}</span></div>
<div class="camera"><span id="state"></span><div>${button('home',t('View 3D','3D'))}${button('top',t('Top','மேல்'))}${button('out','−')}${button('in','+')}</div></div>
<div class="caption" id="caption">${tg?t('Drag to rotate · Tap the key or dial','சுழற்ற இழுக்கவும் · சாவி அல்லது குமிழைத் தொடவும்'):t('Drag the jockey along the ruler · Drag elsewhere to rotate','தொடுகோலை அளவுகோலில் நகர்த்துக · சுழற்ற வேறு இடத்தில் இழுக்கவும்')}</div>
<div class="instrument"><div><small>${tg?t('Compass','திசைகாட்டி'):t('Galvanometer','கால்வனோமீட்டர்')}</small><strong id="reading"></strong></div>
<div class="scale" aria-hidden="true"><i id="pin"></i></div>
<div><small>${tg?t('Current','மின்னோட்டம்'):t('Position from A','A இலிருந்து')}</small><strong id="value"></strong></div></div>
</section>
<aside>
<div class="row"><h2>${t('Bench controls','கருவி இயக்கம்')}</h2>${button('power','')}</div>
<label>${settingName}</label>
<div class="choices">${settings.map((v,i)=>button('set'+i,v+' '+unit)).join('')}</div>
<div class="pair">${button('swap','')}${tg?button('align',t('Align to 0°','0° அமை')):button('fine','')}</div>
<div class="row"><label for="range">${tg?t('Coil alignment','சுருள் கோணம்'):t('Jockey position','தொடுகோல் நிலை')}</label><output id="position"></output></div>
<div class="row range">${button('minus','−')}<input type="range" id="range" min="${tg?-45:0}" max="${tg?45:100}" step="${tg?1:.1}">${button('plus','+')}</div>
<div class="live-meter" aria-live="polite"><span id="measured"></span><strong id="meter"></strong></div>
<p id="tip" role="status"></p>
${button('save',t('Record reading','பதிவு செய்க'),'primary')}
</aside></div>
<div class="lower"><section class="notes"><div class="row"><h2>${t('Observation book','பதிவேடு')}</h2><strong id="count"></strong></div>
<progress id="progress" max="${total}"></progress>
<div id="table"></div><div class="row actions">${button('undo',t('Undo last','கடைசிப் பதிவை நீக்கு'))}${button('csv',t('Export CSV','CSV பதிவிறக்கம்'))}</div>
<div id="gauge"></div><div id="result"></div></section>
<section class="guide"><small>${t('PROCEDURE','செய்முறை')} &nbsp; / &nbsp; XII · VOL I · ${lesson.pages}</small><ol>${lesson.steps.map(step=>'<li>'+step[lang]+'</li>').join('')}</ol><details><summary>${t('Theory & calculation','கோட்பாடும் கணக்கீடும்')}</summary><p>${lesson.why[lang]}</p><p class="math">${lesson.law}</p></details>
<p>${t('The apparatus is pre-wired. Leads are schematic. Use the on-screen controls or the keyboard.','இணைப்புகள் முன்னரே அமைக்கப்பட்டுள்ளன. கம்பிகள் விளக்கத்திற்கானவை. திரை அல்லது விசைப்பலகை வழியே இயக்கலாம்.')}</p>
<a href="${url(id===3?"pendulum":id+1)}">${t('Next practical','அடுத்த ஆய்வு')} → ${id===3?t("Simple pendulum","தனிஊசல்"):lessons[id].title[lang]}</a></section></div>
</main>`;
$('choose').onchange=e=>location.href=url(e.target.value);
for(const [key,label] of Object.entries({out:t('Zoom out','சிறிதாக்கு'),in:t('Zoom in','பெரிதாக்கு'),minus:t('Decrease','குறைக்க'),plus:t('Increase','அதிகரிக்க')}))$(key).setAttribute('aria-label',label);
for(const mode of ['home','top','out','in'])$(mode).onclick=()=>view?.view(mode);
function persist(){if(params.get("notebook")==="temporary")return;try{localStorage.setItem(bookKey,JSON.stringify({rows,diameters}));}catch{}}
const side=swap=>bridge?(swap?'X | R':'R | X'):tg?(swap?'− I':'+ I'):(swap?'Daniell':'Leclanché');
if(tg)$('align').onclick=()=>act('pos',0);
const done=()=>rows.some(r=>r.index===s.index&&r.swap===s.swap);
function update(){
 const o=observation(id,s),on=s.power;
 const pos=tg?s.align+'°':s.pos.toFixed(1)+' cm';
 $('range').value=tg?s.align:s.pos;$('position').textContent=pos;
 $('range').setAttribute('aria-valuetext',pos);
 $('range').disabled=$('minus').disabled=$('plus').disabled=tg&&on;
 $('power').textContent=on?t('Open key','சாவியைத் திற'):t('Close key','சாவியை மூடு');
 $('state').textContent=on?t('●  Circuit closed','●  மூடிய சுற்று'):t('○  Circuit open','○  திறந்த சுற்று');
 $('state').className=on?'on':'';
 settings.forEach((v,i)=>$('set'+i).setAttribute('aria-pressed',i===s.index));
 $('swap').textContent=(bridge?t('Swap','இடமாற்று'):tg?t('Reverse','திருப்பு'):t('Cell','கலம்'))+' · '+side(s.swap);
 $('swap').setAttribute('aria-pressed',s.swap);
 if(!tg){
   if(on&&s.pos<=5)ends|=1;if(on&&s.pos>=95)ends|=2;
   $('fine').textContent=s.fine?t('Fine','நுண்'):t('Protected','பாதுகாப்பு');
   $('fine').setAttribute('aria-pressed',s.fine);
   $('fine').disabled=!on||ends!==3||(!s.fine&&Math.abs(o.delta)>.08);
 }
 $('value').textContent=tg?(on?o.setting:0)+' A':pos;
 $('reading').textContent=!on?'—':tg?o.angle.toFixed(1)+'°':(o.ok||Math.abs(o.delta)<1e-8)?t('Null','சுழி'):o.needle>0?t('Right +','வலது +'):t('Left −','இடது −');
 if(tg){
   $('align').disabled=on||s.aligned;
   $('power').textContent=on?t('Switch off','அணை'):t('Switch on','இயக்கு');
   $('measured').textContent=(on?(s.swap?'−':'+')+o.setting:'0')+' A · '+t('Deflection','விலக்கம்');
   $('meter').textContent=(on&&o.angle>0?'+':'')+(on?o.angle.toFixed(1):'0.0')+'°';
   if(!on)$('reading').textContent='0.0°';
 }else{
   $('measured').textContent=t('Detector','விலக்கம்')+' · '+pos;
   $('meter').textContent=on?$('reading').textContent:t('Off','அணை');
 }
 $('pin').style.left=50+47*(tg?o.angle/90:o.needle)+'%';
 let tip='';
 if(tg&&!s.aligned)tip=t('Use Align to 0° or centre the slider, then switch on.','சாவியை மூடும் முன் சுருளை 0° இல் வைக்கவும்.');
 else if(done()){
   const paired=rows.some(r=>r.index===s.index&&r.swap!==s.swap);
   tip=(tg?o.angle.toFixed(1)+'° · ':'')+(paired?t('Pair saved. Select another setting.','இணை பதிவானது. வேறு மதிப்பைத் தேர்க.'):
    tg?t('Saved. Reverse the current to record the other direction.','பதிவானது. மின்னோட்டத்தை எதிர்த்திசையில் செலுத்தவும்.'):
    bridge?t('Saved. Swap R and X, then close the key.','பதிவானது. R, X ஐ இடமாற்றிச் சாவியை மூடுக.'):t('Saved. Select the other cell and close the key.','பதிவானது. மற்ற கலத்தைத் தேர்ந்து சாவியை மூடுக.'));
 }
 else if(!on)tip=tg?t('Switch on to read the compass.','திசைகாட்டியைப் படிக்க இயக்கவும்.'):t('Close the key to begin measuring.','அளக்கச் சாவியை மூடவும்.');
 else if(!tg&&ends!==3)tip=ends===1?t('Test end B at 95–100 cm.','B முனையை 95–100 செ.மீ இல் சோதிக்கவும்.'):t('Test end A at 0–5 cm.','A முனையை 0–5 செ.மீ இல் சோதிக்கவும்.');
 else if(o.ok)tip=tg?t('Read the pointer and record this direction.','முள்ளின் விலக்கைப் படித்துப் பதிவு செய்க.'):t('Ready to record.','பதிவு செய்யலாம்.');
 else if(!tg&&!s.fine&&Math.abs(o.delta)<=.08)tip=t('Near balance. Tap Protected to use fine sensitivity.','சமநிலைக்கு அருகில். பாதுகாப்பைத் தொட்டு நுண் நிலைக்கு மாறுக.');
 else tip=o.needle>0?t('Move the jockey toward B.','தொடுகோலை B நோக்கி நகர்த்துக.'):t('Move the jockey toward A.','தொடுகோலை A நோக்கி நகர்த்துக.');
 $('tip').textContent=rows.length===total?t('All pairs recorded. Complete the observation book below.','அனைத்து அளவுகளும் பதிவாயின. கீழே பதிவேட்டை நிறைவு செய்க.'):tip;
 $('power').disabled=tg&&!s.aligned;
 $('save').textContent=done()?t('Reading saved ✓','பதிவானது ✓'):t('Record reading','பதிவு செய்க');
 if(tg)$('swap').textContent=t('Reverse','திருப்பு')+' → '+(s.swap?'+ I':'− I');
 $('save').disabled=!o.ok||done()||(!tg&&ends!==3);
 view?.update(o);
}
function act(key,v){
 if(key==='power'){
   if(tg&&!s.aligned)return;
   s.power=!s.power;s.fine=false;
 }else if(key==='setting'||key==='swap'){
   if(key==='swap')s.swap=!s.swap;else s.index=v??(s.index+1)%settings.length;
   s.fine=false;if(!tg)s.power=false;
 }else if(key==='pos'){
   if(tg){if(s.power)return;s.align=Math.max(-45,Math.min(45,Math.round(v)));s.aligned=s.align===0;}
   else{s.pos=Math.max(0,Math.min(100,Math.round(v*10)/10));if(Math.abs(observation(id,s).delta)>.08)s.fine=false;}
 }else if(key==='fine')s.fine=!s.fine;
 update();
}
for(const key of ['power','swap','fine'])if($(key))$(key).onclick=()=>act(key);
settings.forEach((v,i)=>$('set'+i).onclick=()=>act('setting',i));
$('range').oninput=e=>act('pos',+e.target.value);
$('minus').onclick=()=>act('pos',tg?s.align-1:s.pos-.1);
$('plus').onclick=()=>act('pos',tg?s.align+1:s.pos+.1);
$('save').onclick=()=>{
 const o=observation(id,s);
 if(!o.ok||done()||(!tg&&ends!==3))return;
 rows.push({index:s.index,swap:s.swap,setting:o.setting,reading:tg?+o.angle.toFixed(1):s.pos});
 if(!tg){s.power=false;s.fine=false;}book();update();
};
$('undo').onclick=()=>{rows.pop();book();update();};
function matrix(){
 return [[unit,t('Position','நிலை'),tg?'θ (°)':'ℓ (cm)',...(bridge?['X (Ω)']:[])],...rows.map(r=>[r.setting,side(r.swap),r.reading.toFixed(1),...(bridge?[wireX(r.setting,r.reading,r.swap).toFixed(3)]:[])])];
}
$('csv').onclick=()=>{
 const data=matrix();if(tg){const pairs=reducePairs(id,rows);if(pairs.length)data.push([],['I (A)','BH (µT)'],...pairs.map(r=>[r.setting,r.value.toFixed(3)]));}if(diameters.length)data.push([],['d (mm)'],...diameters.map(v=>[v]));
 const file=URL.createObjectURL(new Blob(['\ufeff'+data.map(row=>row.join(',')).join('\r\n')],{type:'text/csv'}));
 const a=document.createElement('a');a.href=file;a.download='OpenPhysics-0'+id+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(file),1000);
};
function book(){
 persist();$('count').textContent=rows.length+' / '+total;$('progress').value=rows.length;
 $('undo').disabled=$('csv').disabled=!rows.length;
 const pairs=reducePairs(id,rows);
 $('table').innerHTML=rows.length?'<table>'+matrix().map((row,i)=>'<tr>'+row.map(v=>i?'<td>'+v+'</td>':'<th>'+v+'</th>').join('')+'</tr>').join('')+'</table>':'<p>'+t('Saved readings appear here. Take both orientations at each setting.','ஒவ்வொரு மதிப்பிற்கும் இரு நிலைகளில் எடுத்த பதிவுகள் இங்கே தோன்றும்.')+'</p>';
 $('gauge').replaceChildren();$('result').replaceChildren();
 if(!pairs.length)return;
 const avg=mean(pairs.map(r=>r.value));
 const metric=bridge?'X̄ (Ω)':tg?'Bₕ (µT)':'ε₁/ε₂';
 const summary=document.createElement('p');
 summary.textContent=metric+' · '+pairs.map(p=>p.setting+' '+unit+' → '+p.value.toFixed(3)).join(' / ');
 $('table').append(summary);
 if(rows.length!==total)return;
 if(bridge&&diameters.length<6){
   const i=diameters.length;
   $('gauge').innerHTML='<h3>'+t('Screw gauge','திருகு அளவி')+' · '+(i+1)+'/6</h3><p>'+t('Correct this instrument reading. Scale in mm, least count 0.01 mm.','கருவியின் அளவீட்டைத் திருத்துக. மீச்சிற்றளவு 0.01 மி.மீ.')+'</p><p>PSR = 0 · HSC = '+(diameterReadings[i]+2)+' · '+t('Zero error','சுழிப்பிழை')+' = +0.02 mm</p><label for="diam">d (mm)</label> <input type="number" step="any" id="diam"> '+button('take',t('Check','சரிபார்'))+'<p role="status" id="feedback"></p>';
   $('take').onclick=()=>{if(Math.abs(+$('diam').value-diameterReadings[i]/100)<.00001){diameters.push(diameterReadings[i]/100);book();}else $('feedback').textContent='d = PSR + HSC × 0.01 − 0.02';};return;
 }
 const answer=bridge?resistivity(avg,mean(diameters),100)*1e6:avg;
 const label=bridge?'ρ (µΩ·m)':metric;
 $('result').innerHTML='<h3>'+t('Calculate your result','விடையைக் கணக்கிடுக')+'</h3><p class="math">'+lesson.law+'</p>'+(bridge?'<p>d̄ = '+mean(diameters).toFixed(3)+' mm · L = 100 cm · X̄ = '+avg.toFixed(3)+' Ω</p>':'')+'<label for="ans">'+label+'</label> <input type="number" step="any" id="ans"> '+button('check',t('Check','சரிபார்'))+'<p id="feedback" role="status"></p>';
 $('check').onclick=()=>{$('feedback').textContent=Math.abs(+$('ans').value-answer)<=.01*answer?t('Correct within 1%. ','1% வரம்பில் சரி. ')+label+' = '+answer.toPrecision(4):t('Check the units and average the paired results.','அலகுகளைச் சரிபார்த்து இணைகளின் சராசரியை எடுக்கவும்.');};
}
book();update();
import('./scene.mjs?v=2').then(({mount})=>{view=mount($('room'),id,s,act);update();}).catch(()=>{
 $('room').textContent=t('3D needs WebGL and access to jsDelivr. The meter and controls below still work.','3D க்கு WebGL மற்றும் இணையம் தேவை. கீழுள்ள கருவிகளைப் பயன்படுத்தலாம்.');
 $('caption').hidden=true;document.querySelector('.camera div').hidden=true;
});