import { models, lessons } from './models.mjs?v=0.3.1';

const labels = Object.fromEntries(`mass Mass நிறை kg
volume Volume கனஅளவு m³
error Positive-error நேர்ப்பிழை m
length Length நீளம் m
count Count எண்ணிக்கை
sd Population-SD திட்டவிலக்கம் m
width Width அகலம் m
angle Angle கோணம் rad
magnitude Magnitude அளவு
component Y-component Y-கூறு
scalar Input உள்ளீடு
factor Multiplier பெருக்கி
increment Step படி
exponent Exponent அடுக்கு
scale Scale அளவுகோல்
time Time நேரம் s
speed Speed வேகம் m/s
decel Deceleration தடைமுடுக்கம் m/s²
height Height உயரம் m
gravity Gravity ஈர்ப்புமுடுக்கம் m/s²
launch Angle கோணம் rad
currentSpeed Flow-speed நீரோட்டம் m/s
fallSpeed Fall-speed வீழ்வேகம் m/s
accel Acceleration முடுக்கம் m/s²
drag Drag-factor தடைக்காரணி kg/m
spring Stiffness வில்-மாறிலி N/m
force Force விசை N
energy Energy ஆற்றல் J
radius Radius ஆரம் m
torque Torque திருப்புவிசை N·m
inertia Inertia நிலைமம் kg·m²
omega Angular-frequency கோண-அதிர்வெண் rad/s
mu GM GM m³/s²
area Area பரப்பு m²
delta Extension நீட்சி mm
stress Stress தகைவு kPa
micro Strain திரிபு µε
depth Depth ஆழம் m
rho Density அடர்த்தி g/cm³
litres Displaced-volume இடம்பெயர்ந்த-கனஅளவு L
mm Size அளவு mm
surface Surface-tension பரப்பு-இழுவிசை mN/m
viscosity Viscosity பாகுநிலை Pa·s
tempChange Temperature-rise வெப்பநிலை-உயர்வு K
capacity Heat-capacity வெப்ப-ஏற்புத்திறன் J/K
latent Specific-latent-heat தன்மறைவெப்பம் kJ/kg
alpha Expansion-coefficient விரிவுக்குணகம் 10⁻⁶/K
tau Time-constant கால-மாறிலி s
kelvin Temperature வெப்பநிலை K
thermal Thermal-resistance வெப்பத்தடை K/W
heat Heat-in பெற்ற-வெப்பம் J
work Work-out செய்த-வேலை J
pressure Pressure அழுத்தம் Pa
ratio Ratio விகிதம்
nrt nRT nRT J
molar Molar-mass மோலார்-நிறை g/mol
moles Amount பொருளளவு mol
dof Degrees-of-freedom கட்டின்மை-எண்
density Density அடர்த்தி kg/m³
rate Rate வீதம் s⁻¹
linear Linear-density நீளடர்த்தி kg/m
frequency Frequency அதிர்வெண் Hz
nano Charge மின்னூட்டம் nC
field Electric-field மின்புலம் V/m
dipole Dipole-moment இருமுனைத்-திருப்புத்திறன் nC·m
volts Voltage மின்னழுத்தம் V
cap Capacitance மின்தேக்கம் µF
resistance Resistance மின்தடை Ω
amps Current மின்னோட்டம் A
resistivity Resistivity தன்மின்தடை µΩ·m
internal Internal-resistance அகத்தடை Ω
tesla Magnetic-field காந்தப்புலம் T
axial Parallel-speed இணைவேகம் m/s
intensity Field-H புலம்-H A/m
chi Susceptibility ஏற்புத்திறன்
curie Curie-constant கியூரி-மாறிலி K
microT Magnetic-field காந்தப்புலம் µT
moment Magnetic-moment காந்தத்-திருப்புத்திறன் A·m²
flux Flux-change பாய-மாற்றம் Wb
turns Turns சுற்றுகள்
slope Current-slope மின்னோட்ட-சாய்வு A/s
inductance Inductance மின்தூண்டல் H
farad Capacitance மின்தேக்கம் F
mhz Frequency அதிர்வெண் MHz
index Refractive-index ஒளிவிலகல்-எண்
irradiance Intensity செறிவு W/m²
contrast Index-difference எண்-வேறுபாடு
power Lens-power வில்லைத்-திறன் D
degrees Apex-angle உச்சிக்கோணம் °
phase Half-phase-gap அரை-கட்டவேறுபாடு rad
order Order வரிசை
wavelength Wavelength அலைநீளம் 100nm
photon Photon-energy ஒளித்துகள்-ஆற்றல் eV
barrier Work-function வெளியேற்று-வேலை eV
stages Stages நிலைகள்
offset Extra-barrier கூடுதல்-தடை eV
pm Wavelength அலைநீளம் pm
shell Level ஆற்றல்நிலை
z Atomic-number அணுஎண்
upper Upper-level மேல்நிலை
half Half-life அரை-ஆயுள் s
r0 Radius-factor ஆரக்காரணி fm
defect Mass-defect நிறைக்குறைவு 10⁻³u
attenuation Attenuation தேய்வுக்குணகம் m⁻¹
kohm Resistance மின்தடை kΩ
drop Forward-drop முன்வீழ்ச்சி V
base Base-current அடிவாய்-மின்னோட்டம் µA
gain Gain பெருக்கம் ×100
mv Voltage மின்னழுத்தம் mV
ideality Ideality-factor இலட்சியக்காரணி
breakdown Breakdown முறிவு V
beta Speed வேகம் c
proper Proper-time இயல்நேரம் s
rest Rest-energy ஓய்வு-ஆற்றல் MeV
lengthN Length நீளம்
fraction Position இடம்
sigma Position-SD இடச்சிதறல்
action ℏ ℏ
quantum Level நிலை
omegaN Angular-frequency கோண-அதிர்வெண்
decayN Decay-constant சிதைவு-மாறிலி
slit Slit-spacing பிளவு-இடைவெளி mm
nRatio V/V₀ V/V₀
crossSpeed Perpendicular-speed செங்குத்து-வேகம் m/s
rads Inclination சாய்வு rad
distance Distance தொலைவு m
xcomp X-component X-கூறு
zeta I/I₀ I/I₀
angleI Incidence படுகோணம் rad`.split('\n').map(row => {
  const [key,...parts] = row.split(' ');
  return [key,parts.map(s=>s.replaceAll('-',' '))];
}));
const integers = new Set('count turns stages z shell upper quantum dof order'.split(' '));
const ranges = {
  angle:[0,6.28,.01,4], launch:[0,1.57,.01,1],
  beta:[0,.99,.01,.4],fraction:[0,1,.01,.4], upper:[2,10,1,4],
  time:[0,10,.05,4],quantum:[0,10,1,4],volts:[0,10,.05,4],
  scalar:[1,10,.05,4], speed:[0,10,.05,4], crossSpeed:[.5,10,.05,4],
  omega:[.1,10,.05,4],phase:[.01,10,.01,4]
};
export const fmt = n => n===0 ? '0' : String(+n.toPrecision(4));
function param(key,id,ta) {
  const name=key.replace(/2$/,'');
  const [en,tamil,unit='']=labels[name];
  let [min,max,step,value]=ranges[name] || [1,10,integers.has(name)?1:.05,4];
  if(id==='b') {
    value=name==='beta'?.2:2;
    if(['speed','time','omega','volts'].includes(name))min=.1;
    if(name==='angle') step=.01;
    if(name==='ideality')max=2;
  }
  return {id,label:id+' · '+(ta?tamil:en),min,max,step,value,unit,discrete:integers.has(name)};
}
function graph(c,w,h,p,lab) {
  const [axis,control]=lab.params;
  const {min,max,discrete}=axis, n=discrete?max-min:240;
  const xs=Array.from({length:n+1},(_,i)=>min+(max-min)*i/n);
  const curve=b=>xs.map(x=>lab.solve(x,b));
  const now=curve(p.b),base=curve(control.value);
  const y=lab.solve(p.x,p.b);
  const lo=Math.min(0,...now,...base,y),hi=Math.max(0,...now,...base,y) || (lo===0?1:0);
  const left=Math.min(83,w*.26),right=w-18,top=53,bottom=h-48;
  const X=x=>left+(right-left)*(x-min)/(max-min);
  const Y=v=>bottom-(v-lo)*(bottom-top)/(hi-lo||1);
  const cyan='#5eead4',gold='#ffc78a',grey='#a9bcd1';
  function line(a,b,d,e,color){
    c.strokeStyle=color;c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke();
  }
  function point(x,y,r,color){
    c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill();
  }
  c.save();c.font='12px system-ui';c.fillStyle=grey;
  c.fillText('y ('+lab.unit+')',10,24);
  c.textAlign='right';c.fillStyle=cyan;c.fillText('b = '+fmt(p.b),right,24);
  c.fillStyle=gold;c.fillText('┄ b = '+control.value,right-80,24);
  for(let i=0;i<=4;i++){
    const v=lo+(hi-lo)*i/4;
    line(left,Y(v),right,Y(v),'#263c52');c.fillStyle=grey;
    c.fillText(fmt(v),left-7,Y(v)+4,left-10);
  }
  line(left,top,left,bottom,'#617891');line(left,Y(0),right,Y(0),'#617891');
  c.textAlign='center';
  for(let i=0;i<=4;i++){
    const a=min+(max-min)*i/4;
    c.fillText(fmt(a),X(a),bottom+18,36);
  }
  c.fillText(axis.label+' ('+(axis.unit||'1')+')',(left+right)/2,h-8,right-left);
  for(const [values,color] of [[base,gold],[now,cyan]]){
    c.strokeStyle=color;c.lineWidth=2;c.setLineDash(values===base?[5,5]:[]);
    c.beginPath();
    values.forEach((v,i)=>{
      if(discrete)point(X(xs[i]),Y(v),3,color);
      else if(i)c.lineTo(X(xs[i]),Y(v));else c.moveTo(X(xs[i]),Y(v));
    });
    if(!discrete)c.stroke();
  }
  c.lineWidth=1;c.setLineDash([3,4]);line(X(p.x),top,X(p.x),bottom,grey);
  point(X(p.x),Y(y),7,'#0a1422');point(X(p.x),Y(y),4,'white');c.restore();
}
export function graphs(chapters,ta=false) {
  return models.map(([chapter,id,en,tamil,a,b,unit,rule,solve])=>{
    const params=[param(a,'x',ta),param(b,'b',ta)];
    if(id==='debroglie')params[0].min=.1;
    const title=ta?tamil:en;
    if(id==='critical')params[1].label=ta?'b · குறைந்த விலகல் எண்':'b · Lower index';
    const x=params[0].value, k=params[1].value;
    const trial=+(x+params[0].step*(params[0].discrete?1:10)).toFixed(4);
    const formula=rule.replaceAll('sqrt','√').replaceAll('cbrt','∛').replaceAll('log(','ln(').replace(/\*\*2(?![.\d])/g,'²').replace(/\*\*3(?![.\d])/g,'³').replace(/\*\*4(?![.\d])/g,'⁴').replaceAll('**','^').replaceAll('*',' × ').replaceAll('pi','π');
    const sub=formula.replace(/\bx\b/g,'('+x+')').replace(/\bb\b/g,'('+k+')');
    const result=(x,b)=>id==='photo'&&x<b?(ta?'உமிழ்வு இல்லை':'No emission'):fmt(solve(x,b))+' '+(unit==='1'?'':unit);
    const lab={
      chapter,id,params,unit,solve,title,category:chapters[chapter][0],graph:true,
      description:(id==='photo'?(ta?'படத்தில் தடைக்குக் கீழே சுழி என்பது உமிழ்வு இல்லை என்பதைக் குறிக்கும். ':'Below threshold the zero line means no electrons are emitted. '):'')+(ta?'வெள்ளைப் புள்ளியை நகர்த்த x ஐ மாற்றுக. b ஐ மாற்றி தொடக்க வளைவுடன் ஒப்பிடுக.':'Move x to trace the white point. Change b to compare with the original curve in amber.'),
      equation:'y = '+formula,
      notes:lessons[chapter][ta?2:1],
      example:'x = '+x+', b = '+k+' → y = '+sub+' ≈ '+result(x,k),
      activity:(ta?'கணக்கிட்டுப் பின் சரிபார்க்கவும்':'Predict y before moving the sliders')+' · x = '+trial+', b = '+k,
      answer:'y ≈ '+result(trial,k),
      readings:({x,b})=>[['x',fmt(x)+' '+params[0].unit],['y',result(x,b)],['y (b = '+k+')',result(x,k)]],
      draw:(c,w,h,p)=>graph(c,w,h,p,lab)
    };
    return lab;
  });
}
