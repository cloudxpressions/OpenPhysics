import {graphs} from './graphs.mjs?v=0.3.1';
import {curriculum} from './curriculum.mjs?v=0.3.1';
import {translate} from './ta.mjs';
import {extraLabs} from './labs-extra.mjs';
import {refraction, projectile, pendulum, deg} from './physics.mjs';
const f=(n,d=2)=>n.toFixed(d);
const param=(id,label,min,max,step,value,unit='')=>({id,label,min,max,step,value,unit});
function line(c,x1,y1,x2,y2,color='#7890aa',width=1,dash=[]) {
  c.save();c.strokeStyle=color;c.lineWidth=width;c.setLineDash(dash);c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.restore();
}
function label(c,s,x,y,color='#b7c8da') {c.save();c.fillStyle=color;c.font='12px system-ui';c.fillText(s,x,y);c.restore();}
function dot(c,x,y,r,color='#5eead4') {c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();}
function grid(c,w,h) {for(let x=0;x<w;x+=32)line(c,x,0,x,h,'#17273a');for(let y=0;y<h;y+=32)line(c,0,y,w,y,'#17273a');}
function wavefronts(c,w,h,x,y,angle,index,t,wavelength,upper,reflected=false) {
  // Wave normals follow propagation; parallel phase planes meet at the boundary.
  const dx=Math.sin(angle),dy=(reflected?-1:1)*Math.cos(angle), period=48*wavelength/550, spacing=period/index;
  const phase=((t*42)%period)/index;
  c.save();c.beginPath();c.rect(0,upper?0:y,w,upper?y:h-y);c.clip();
  for(let k=-Math.ceil((w+h)/spacing);k<=Math.ceil((w+h)/spacing);k++){
    const d=k*spacing+phase,cx=x+dx*d,cy=y+dy*d;
    line(c,cx-dy*(w+h),cy+dx*(w+h),cx+dy*(w+h),cy-dx*(w+h),reflected?'#f9a86d80':'#5eead455');
  }c.restore();
}
const illustrated=[
 {id:'refraction',category:'OPTICS / 01',title:'Refraction & wavefronts',description:'Explore why light bends at a boundary and how wavefront spacing changes with refractive index.',
  params:[param('i','Incidence angle',0,85,1,40,'°'),param('n1','Medium 1 index',1,2.5,.05,1),param('n2','Medium 2 index',1,2.5,.05,1.5),param('lambda','Vacuum wavelength',400,700,10,550,'nm')],
  equation:'n₁ sin i = n₂ sin r · λ = λ₀/n',
  notes:'Angles are measured from the normal, not the interface. Wavefronts are equal-phase surfaces perpendicular to the ray. Their speed and wavelength change at the boundary, while frequency stays constant. Wavefront spacing is proportional to the wavelength; the readings give physical wavelengths. Only the transmitted ray (or totally reflected ray) is drawn, not partial reflection.',
  readings:p=>{const m=refraction(p.n1,p.n2,p.i,p.lambda*1e-9);return [['Refraction angle',m.tir?'TIR':f(deg(m.r),1)+'°'],['Critical angle',m.critical===null?'—':f(deg(m.critical),1)+'°'],['λ in medium 1',f(m.wavelength1*1e9,1)+' nm'],['λ in medium 2',m.tir?'No propagating ray':f(m.wavelength2*1e9,1)+' nm']];},
  draw(c,w,h,p,t){const m=refraction(p.n1,p.n2,p.i,p.lambda*1e-9),x=w*.5,y=h*.5,L=w+h;
    c.fillStyle='#10243a';c.fillRect(0,0,w,y);c.fillStyle='#123330';c.fillRect(0,y,w,h-y);
    wavefronts(c,w,h,x,y,m.i,p.n1,t,p.lambda,true);if(m.tir)wavefronts(c,w,h,x,y,m.i,p.n1,t,p.lambda,true,true);else wavefronts(c,w,h,x,y,m.r,p.n2,t,p.lambda,false);
    line(c,0,y,w,y,'#c4d7e7',2);line(c,x,15,x,h-15,'#9baec4',1,[5,5]);
    line(c,x-Math.sin(m.i)*L,y-Math.cos(m.i)*L,x,y,'#ffe48c',3);
    const a=m.tir?m.i:m.r;line(c,x,y,x+Math.sin(a)*L,y+(m.tir?-1:1)*Math.cos(a)*L,m.tir?'#ffab75':'#ffe48c',3);dot(c,x,y,4,'#fff');
    c.strokeStyle='#f5e4a5';c.lineWidth=1.5;c.beginPath();c.arc(x,y,34,-Math.PI/2-m.i,-Math.PI/2);c.stroke();
    c.beginPath();c.arc(x,y,43,m.tir?-Math.PI/2:Math.PI/2-a,m.tir?-Math.PI/2+a:Math.PI/2);c.stroke();
    label(c,'i = '+p.i+'°',x-88,y-44,'#ffe48c');label(c,m.tir?'TIR':'r = '+f(deg(m.r),1)+'°',x+14,m.tir?y-49:y+64,'#ffe48c');
    label(c,'n₁ = '+f(p.n1),12,y-12);label(c,'n₂ = '+f(p.n2),12,h-13);label(c,p.ta?'செங்குத்து':'Normal',x+7,29);
  }},
 {id:'projectile',category:'MECHANICS / 01',title:'Projectile motion',description:'Launch an object and observe how horizontal and vertical motion combine into a parabola.',
  params:[param('speed','Launch speed',5,50,1,20,'m/s'),param('angle','Launch angle',10,85,1,45,'°'),param('g','Gravity',1,20,.1,9.8,'m/s²')],
  equation:'x = v₀ cos θ · t; y = v₀ sin θ · t − ½gt²',
  notes:'Ideal point mass, constant gravity, level ground, and no air resistance. Horizontal velocity is constant while vertical velocity decreases linearly. The drawing rescales to fit each trajectory.',
  readings:(p,t)=>{const m=projectile(p.speed,p.angle,p.g);const s=projectile(p.speed,p.angle,p.g,t%(m.flight+1));return [['Range',f(m.range)+' m'],['Max height',f(m.height)+' m'],['Flight time',f(m.flight)+' s'],['Vertical velocity',f(s.vy)+' m/s']];},
  draw(c,w,h,p,t){grid(c,w,h);const m=projectile(p.speed,p.angle,p.g),scale=Math.min((w-70)/Math.max(m.range,1),(h-80)/Math.max(m.height,1)),ox=32,oy=h-35;
    line(c,ox,oy,w-12,oy,'#9db0c6',2);line(c,ox,oy,ox,30,'#9db0c6',1);label(c,'x (m)',w-48,oy+20);label(c,'y (m)',7,42);
    c.strokeStyle='#648aa8';c.setLineDash([5,5]);c.beginPath();for(let j=0;j<=100;j++){const a=projectile(p.speed,p.angle,p.g,m.flight*j/100);const x=ox+a.x*scale,y=oy-a.y*scale;j?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();c.setLineDash([]);
    const a=projectile(p.speed,p.angle,p.g,t%(m.flight+1)),x=ox+a.x*scale,y=oy-a.y*scale;
    line(c,x,y,x+a.vx*1.4,y,'#65d9ff',2);line(c,x,y,x,y-a.vy*1.4,'#ffbd87',2);dot(c,x,y,7);label(c,'vx',x+10,y-10,'#65d9ff');label(c,'vy',x+8,y+17,'#ffbd87');
  }},
 {id:'pendulum',category:'OSCILLATIONS / 01',title:'Simple pendulum',description:'Investigate how length and gravity determine the period of a small-angle pendulum.',
  params:[param('length','Length',.25,3,.05,1,'m'),param('amp','Initial angle',1,15,1,12,'°'),param('g','Gravity',1,20,.1,9.8,'m/s²')],
  equation:'T ≈ 2π√(L/g) · θ(t) = θ₀ cos(√(g/L)t)',
  notes:'The bob is a point mass attached to a massless, rigid-length string with no damping. The angle is restricted to 15° to keep the small-angle approximation meaningful. Display length is scaled to fit.',
  readings:(p,t)=>{const m=pendulum(p.length,p.amp,p.g,t);return [['Period',f(m.period)+' s'],['Frequency',f(1/m.period,3)+' Hz'],['Angle',f(deg(m.angle),1)+'°']];},
  draw(c,w,h,p,t){grid(c,w,h);const m=pendulum(p.length,p.amp,p.g,t),x=w/2,y=50,L=(h-95)*(.45+.55*p.length/3),bx=x+L*Math.sin(m.angle),by=y+L*Math.cos(m.angle);
    line(c,x-45,y,x+45,y,'#b8cadb',5);line(c,x,y,x,y+L+10,'#70869e',1,[5,5]);c.strokeStyle='#3c566d';c.beginPath();c.arc(x,y,L,Math.PI/2-p.amp*Math.PI/180,Math.PI/2+p.amp*Math.PI/180);c.stroke();line(c,x,y,bx,by,'#d4e4f4',2);dot(c,x,y,4,'#fff');dot(c,bx,by,13);label(c,'θ = '+f(deg(m.angle),1)+'°',x+18,y+42);label(c,'L = '+f(p.length)+' m',bx+20,by-10);
  }}
 ,...extraLabs
];

export function library(ta=false) {
  const chapters=curriculum(ta).flatMap(m=>m.chapters);
  return [...illustrated.map(l=>{
    const chapter=chapters.findIndex(row=>row.includes(l.id));
    return { ...l,chapter,...(ta?translate(l,chapters[chapter][0]):{}) };
  }),...graphs(chapters,ta)];
}
export const labs=library();
