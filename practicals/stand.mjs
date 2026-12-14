import {studio,T,pi,ebony,ivory,red,teal} from './studio.mjs';
export function stand(host,p,change){
 const {scene,camera,renderer,canvas,bench,material,mesh,box,disk,group,link,art,decal,label,gold,steel}=studio();

 const chrome=material(0xc3ced1,.42),paint=material(0x0c575e,.22);
 const scale=4.3,post=-2.45,Z=.35;
 // Classroom bench, tiled wall, shelf and lab glass.
 const wood=art(1024,512,(c,w,h)=>{
  c.fillStyle='#c68a57';c.fillRect(0,0,w,h);
  for(let i=0;i<1100;i++){
   c.strokeStyle=i%2?'#67331826':'#ffebba33';c.beginPath();const y=Math.random()*h;
   c.moveTo(0,y);c.bezierCurveTo(300,y+Math.sin(y)*8,800,y-8,w,y);c.stroke();
  }
 });
 const timber=new T.MeshStandardMaterial({map:wood});
 box(0,-.22,0,32,.44,8,timber);box(0,-.45,0,32,.08,8,0x774031);
 box(0,-.52,0,32,.11,7.92,paint);
 box(0,.02,.1,8.5,.04,4.8,0x254956);
 box(0,5,-5.6,50,18,.3,0xd3e2e1);
 for(let x=-16;x<=16;x+=2)box(x,5,-5.44,.018,18,.02,0xb1c4c1);
 for(let y=0;y<=14;y+=2)box(0,y,-5.44,40,.018,.02,0xb1c4c1);
 for(const k of [-1,1]){
   box(k*7,3.35,-4.8,5,.18,1.25,timber);
   for(let i=0;i<5;i++){
     const x=k*(5.22+i*.74),h=1.05+.35*(i%2);
     disk(x,3.44+h/2,-4.8,.285,h,i%2?0x926237:0x467a80);
     disk(x,3.5+h,-4.8,.18,.2,ebony);disk(x,3.44+h*.46,-4.8,.29,h*.4,ivory);
   }
 }
 for(let i=0;i<3;i++){
   const g=group(5.15,.06+i*.22,.1);g.rotation.y=.18*i;
   box(0,0,0,2.2,.18,2.9,ivory,g);box(0,.1,0,2.26,.05,2.96,[teal,red,0x314565][i],g);
   box(-1.1,0,0,.1,.22,2.96,[teal,red,0x314565][i],g);
 }
 const glass=new T.MeshPhysicalMaterial({transparent:true,opacity:.25,roughness:.1,color:0xb9e1f9,depthWrite:false});
 for(const [x,z,h] of [[-5.4,.35,2.2],[-4.7,1.3,1.46]]){
  disk(x,h/2,z,.5,h,glass);disk(x,h*.28,z,.47,h*.53,0x2b9caa);
  mesh(new T.TorusGeometry(.5,.028,8,36),chrome,x,h,z).rotation.x=pi/2;
  for(let j=0;j<7;j++)box(x,h*(.2+j*.11),z+.5,j%2?.15:.27,.02,.025,ivory);
 }
 // Weighted stand, engraved rule and travelling clamp.
 box(post,.18,0,1.6,.28,3.4,paint);
 box(post,.36,0,1.44,.12,3.24,0x18777b);
 disk(post,.56,Z,.42,.3,ebony);disk(post,.79,Z,.32,.2,gold);
 disk(post,4.08,Z,.115,6.55,chrome);disk(post,7.37,Z,.14,.12,ebony);
 const ruler=art(220,2400,(c,w,h)=>{
   c.fillStyle='#ffecc1';c.fillRect(0,0,w,h);c.fillStyle='#142f3e';c.font='bold 62px Arial';
   for(let i=0;i<=150;i++){
     const y=h-i*16;c.fillRect(w-(i%10?45:82),y-2,85,4);
     if(i%10===0&&i>0&&i<150)c.fillText(i,8,y+21);
   }
 });
 box(post-.37,4.125,Z,.6,6.45,.1,0xcc9e61);
 const rule=decal(post-.37,4.125,Z+.06,.6,6.45,ruler);rule.rotation.x=0;
 const clamp=group(0,0,Z);
 box(post,0,0,.5,.53,.55,paint,clamp);link([post,0,0],[.35,0,0],.084,chrome,clamp);
 link([post,0,.23],[post,0,.54],.097,gold,clamp);
 link([post,0,.54],[post,0,.75],.23,red,clamp);
 link([0,0,0],[0,0,.47],.125,gold,clamp);
 const protractor=art(900,480,(c,w,h)=>{
   c.translate(450,22);c.fillStyle='#fff7dd';c.beginPath();c.arc(0,0,438,0,pi);c.fill();
   c.fillStyle='#172932';c.font='bold 48px Arial';c.textAlign='center';
   for(let a=-90;a<=90;a+=2){
     c.save();c.rotate(a*pi/180);c.fillRect(-2,434,4,a%10?-22:-53);c.restore();
     if(a%15===0&&Math.abs(a)<90)c.fillText(Math.abs(a),-332*Math.sin(a*pi/180),332*Math.cos(a*pi/180)+16);
   }
 });
 const arc=decal(0,-.535,.2,2.2,1.17,protractor,clamp);arc.rotation.x=0;
 const arm=group(0,0,Z+.47),string=disk(0,0,0,.018,1,ebony,arm);
 const bob=group(0,0,0,arm);
 const orb=mesh(new T.SphereGeometry(.295,48,32),material(0xd98927,.46),0,0,0,bob);
 orb.material.roughness=.17;
 disk(0,.29,0,.107,.15,gold,bob);
 mesh(new T.TorusGeometry(.29,.018,8,48),gold,0,0,0,bob).rotation.x=pi/2;
 // Studio reflection strips on polished brass and steel.
 const env=art(512,256,(c,w,h)=>{
   c.fillStyle='#3c5262';c.fillRect(0,0,w,h);c.fillStyle='#e4eff1';c.fillRect(0,0,w,114);
   c.fillStyle='#fff';for(const i of [42,76,198,345,374])c.fillRect(i,53,23,102);
   c.fillStyle='#845437';c.fillRect(0,172,w,84);
 });
 env.mapping=T.EquirectangularReflectionMapping;scene.environment=env;
 const plumb=mesh(new T.CylinderGeometry(.008,.008,1,6),0x48646b,0,0,Z+.35);
 for(let i=-20;i<=20;i++)box(i*.18,.05,1.64,.018,.01,i%5?.16:.38,ivory);
 box(0,.06,1.66,.045,.02,.53,red);
 label(0,.052,2.14,2.6,.42,'OPENPHYSICS');
 let yaw=.27,tilt=.14,zoom=1,lastAngle=0;
 function render(){
  const aspect=host.clientWidth/Math.max(1,host.clientHeight),h=Math.max(4.42,Math.max(4,Math.abs(Math.sin(p.angle*pi/180))*p.L*scale+.75)/aspect)/zoom;
  Object.assign(camera,{left:-aspect*h,right:aspect*h,top:h,bottom:-h});
  camera.position.set(18*Math.cos(tilt)*Math.sin(yaw),3.52+18*Math.sin(tilt),.5+18*Math.cos(tilt)*Math.cos(yaw));
  camera.lookAt(-.2,3.52,.5);camera.updateProjectionMatrix();renderer.render(scene,camera);
 }
 function update(theta){
  lastAngle=theta;
  const len=p.L*scale,cy=.9+len;
  clamp.position.y=arm.position.y=cy;
  bob.position.y=-len;string.scale.y=len;string.position.y=-len/2;
  bob.scale.setScalar(Math.cbrt(p.mass/.2));
  plumb.scale.y=len;plumb.position.y=cy-len/2;
  arm.rotation.z=theta;render();
 }
 const ray=new T.Raycaster();
 function aim(e){
   const rect=canvas.getBoundingClientRect();ray.setFromCamera(new T.Vector2(2*(e.clientX-rect.left)/rect.width-1,1-2*(e.clientY-rect.top)/rect.height),camera);
 }
 let drag;
 canvas.onpointerdown=e=>{
   aim(e);
   // Give small handles at least a finger-sized target on a phone.
   const rect=canvas.getBoundingClientRect();
   function nearHandle(obj,x,y,z){
     const point=obj.localToWorld(new T.Vector3(x,y,z)).project(camera);
     return Math.hypot(e.clientX-rect.left-(1+point.x)*rect.width/2,
       e.clientY-rect.top-(1-point.y)*rect.height/2)<24;
   }
   const kind=nearHandle(bob,0,0,0)||ray.intersectObject(bob,true).length?'bob':
     nearHandle(clamp,post,0,.72)||ray.intersectObject(clamp,true).length?'clamp':'view';
   drag={kind,x:e.clientX,y:e.clientY,yaw,tilt};
   canvas.setPointerCapture(e.pointerId);
   if(kind!=='view')change('hold',kind==='bob'?lastAngle:null);
 };
 canvas.onpointermove=e=>{
   if(!drag)return;
   if(drag.kind==='view'){
     yaw=drag.yaw-(e.clientX-drag.x)*.011;tilt=T.MathUtils.clamp(drag.tilt+(e.clientY-drag.y)*.008,-.02,1.4);render();return;
   }
   aim(e);
   const hit=ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,0,1),-Z-.47),new T.Vector3());
   if(!hit)return;
   if(drag.kind==='bob')change('angle',Math.atan2(hit.x,arm.position.y-hit.y)*180/pi);
   else change('L',(hit.y-.9)/scale);
 };
 canvas.onpointerup=()=>{if(drag?.kind==='bob')change('release');drag=null;};
 canvas.onpointercancel=canvas.onlostpointercapture=()=>{drag=null;};
 host.replaceChildren(canvas);
 new ResizeObserver(()=>{renderer.setSize(host.clientWidth,host.clientHeight,false);render();}).observe(host);
 return {update,view(key){
   if(key==='in'||key==='out')zoom=T.MathUtils.clamp(zoom*(key==='in'?1.22:1/1.22),.65,2.7);
   else{yaw=key==='front'?0:.27;tilt=key==='front'?0:.14;zoom=1;}
   render();
 }};
}