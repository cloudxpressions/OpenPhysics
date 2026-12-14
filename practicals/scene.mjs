import {studio,T,pi,brass,copper,ebony,ivory,red,teal} from './studio.mjs';
export function mount(host,id,s,act){
 const {scene,camera,renderer,canvas,bench,material,mesh,box,disk,group,link,wire,art,decal,label,terminal,gold,steel}=studio();
 const grain=art(1536,768,(c,w,h)=>{
   c.fillStyle='#99542b';c.fillRect(0,0,w,h);
   for(let i=0;i<2600;i++){
     c.strokeStyle=i%3?'rgba(255,210,138,.09)':'rgba(54,13,4,.15)';
     const y=Math.random()*h;c.lineWidth=.3+Math.random()*2;c.beginPath();c.moveTo(0,y);
     c.bezierCurveTo(430,y+Math.sin(y/62)*17,950,y+Math.cos(y/29)*16,w,y);c.stroke();
   }
 });
 const wood=new T.MeshStandardMaterial({map:grain,roughness:.55});
 box(0,-.38,0,14.2,.4,7.4,0x4a2517);box(0,-.12,0,14.12,.24,7.32,wood);
 for(const x of [-6.76,6.76])for(const z of [-3.35,3.35]){
   disk(x,-.57,z,.22,.12,ebony);disk(x,.018,z,.115,.035,gold);box(x,.04,z,.14,.01,.025,ebony);
 }
 function toggle(x,z){
   const g=group(x,0,z);g.userData.action='power';
   box(0,.125,0,1.5,.25,1.52,ebony,g);
   disk(0,.32,0,.43,.15,steel,g);disk(0,.42,0,.31,.1,ebony,g);
   const lever=group(0,.45,0,g);disk(0,.34,0,.09,.7,steel,lever);
   const cap=disk(0,.75,0,.19,.34,red,lever);
   label(0,.26,.56,1.12,.31,'KEY',g);
   return on=>{lever.rotation.x=on?-.58:.58;cap.material.color.set(on?teal:red);};
 }
 const switchKey=toggle(5.55,-1.95);
 function knob(x,z,name){
   const g=group(x,0,z);g.userData.action='setting';
   box(0,.23,0,2.8,.45,2.4,0x22353a,g);
   disk(0,.5,-.16,.91,.12,gold,g);disk(0,.63,-.16,.8,.23,ebony,g);
   const rot=group(0,.65,-.16,g);
   for(let i=0;i<28;i++)disk(.755*Math.cos(i*pi/14),.04,.755*Math.sin(i*pi/14),.041,.24,ebony,rot);
   disk(0,.17,0,.72,.16,0x30363c,rot);
   box(0,.26,-.45,.07,.03,.46,ivory,rot);
   label(0,.47,.88,2.25,.39,name,g);
   return index=>rot.rotation.y=1.5-index;
 }
 const dial=knob(-4.9,-1.65,id===1?'R  /  Ω':id===2?'CURRENT':'DRIVE  /  V');
 const source=group(5.55,0,.24);
 box(0,.13,0,1.66,.26,1.5,ebony,source);
 for(const x of [-.36,.36]){
   disk(x,.82,0,.33,1.14,0x235c65,source);disk(x,1.33,0,.34,.28,0xe7a94a,source);
   disk(x,1.49,0,.32,.08,steel,source);disk(x,1.57,0,.13,.1,steel,source);
 }
 wire(red,[5.91,1.58,.24],[6.52,1.75,-.12],[6.63,.32,-1.6],[6.15,.22,-1.95]);
 let update,track;
 if(id!==2){
   // A centre-zero panel meter, tilted toward the observer.
   const meter=group(0,.78,-1.73);meter.rotation.x=.34;
   box(0,-.16,0,3.64,.62,2.58,ebony,meter);
   box(0,.18,0,3.42,.11,2.32,gold,meter);
   decal(0,.245,0,3.23,2.12,art(750,500,(c,w,h)=>{
     c.fillStyle='#ffefd1';c.fillRect(0,0,w,h);c.translate(w/2,415);
     for(let i=-10;i<=10;i++){
       c.save();c.rotate(i*.079);c.strokeStyle=Math.abs(i)>7?'#bd3325':'#182532';c.lineWidth=4;
       c.beginPath();c.moveTo(0,-303);c.lineTo(0,i%5===0?-260:-281);c.stroke();c.restore();
     }
     c.fillStyle='#16222c';c.font='bold 54px Arial';c.textAlign='center';
     c.fillText('0',0,-322);c.fillText('−',-265,-205);c.fillText('+',265,-205);c.fillText('G',0,-84);
   }),meter);
   const needle=group(0,.28,.7,meter);box(0,0,-.66,.036,.028,1.4,red,needle);disk(0,.04,0,.14,.05,ebony,needle);
   const ruler=art(3200,260,(c,w,h)=>{
     c.fillStyle='#ffedbf';c.fillRect(0,0,w,h);c.fillStyle='#1e2831';c.textAlign='center';c.font='bold 82px Arial';
     for(let i=0;i<=100;i++){
       const x=100+i*30;c.fillRect(x-2,0,4,i%10===0?112:i%5===0?85:53);
       if(i%10===0)c.fillText(i,x,211);
     }
   });
   box(0,.09,2.53,12.8,.18,1.05,0xb17b35);decal(0,.19,2.53,12.8,1.04,ruler);
   link([-6,.25,1.87],[6,.25,1.87],.044,steel);
   const A=terminal(-6,1.87,red),B=terminal(6,1.87);
   label(-6.48,.02,2.6,.35,.4,'A');label(6.48,.02,2.6,.35,.4,'B');
   const j=group(0,.25,1.87);j.userData.action='probe';track=j;
   disk(0,.23,0,.067,.48,gold,j);disk(0,.72,0,.158,.62,0x0a655e,j);
   disk(0,1.07,0,.17,.13,gold,j);disk(0,1.17,0,.09,.1,ebony,j);
   box(0,-.025,.34,.029,.035,.65,red,j);
   const socket=terminal(.73,-.28);
   wire(ebony,[.72,.75,-.68],socket);
   let lead,selector;
   const left=group(-2.8,.08,.72),right=group(2.8,.08,.72);
   for(const [g,name] of [[left,id===1?'R':'CELL 1'],[right,id===1?'X':'CELL 2']]){
     box(0,.11,0,3.75,.25,1,0x302821,g);
     link([-.9,.44,0],[.9,.44,0],.24,id===1?0xcd7041:0x2f7775,g);
     if(id===3){
       link([-.9,.44,0],[-.3,.44,0],.252,g===left?0xecaf40:0xcc6138,g);
       link([-.98,.44,0],[-.9,.44,0],.14,steel,g);
       link([.88,.44,0],[.96,.44,0],.25,steel,g);
       label(0,.7,0,1.24,.33,g===left?'Leclanché':'Daniell',g);
     }else for(let k=-8;k<=8;k++){
       const ring=mesh(new T.TorusGeometry(.248,.024,6,24),gold,k*.1,.44,0,g);ring.rotation.y=pi/2;
     }
     label(-1.39,.25,0,.85,.53,name,g);
   }
   if(id===1){
     link([-6,.21,1.87],[-4.66,.2,.72],.07,gold);
     link([4.66,.2,.72],[6,.21,1.87],.07,gold);
     link([-.95,.22,.72],[.95,.22,.72],.09,gold);
     wire(red,[0,.23,.72],[-.4,.48,.42],[-.65,.66,-.64]);
   }else{
     right.rotation.y=pi;
     right.children.at(-1).rotation.z=pi;
     right.children.at(-2).rotation.z=pi;
     wire(red,[-3.78,.44,.72],[-4.72,.4,.16],[-5.42,.36,.5],A);
     box(0,.12,.65,1.23,.24,.91,ebony);selector=group(0,.4,.65);selector.userData.action='swap';link([0,0,0],[.49,0,0],.083,gold,selector);
     disk(0,.31,.65,.19,.16,steel);
     wire(ebony,[-1.86,.44,.72],[-1.26,.57,.48],[-.47,.3,.65]);
     wire(ebony,[1.86,.44,.72],[1.25,.57,.48],[.47,.3,.65]);
     wire(ebony,[0,.26,.65],[-.49,.52,.13],[-.65,.66,-.64]);
     wire(red,[3.78,.44,.72],[4.45,.48,1.28],[-4,.5,1.28],A);
   }
   wire(ebony,B,[6.5,.4,1.27],[5.19,1.58,.24]);
   wire(red,A,[-6.65,.33,.1],[-6.58,.51,-1.52],[-6.16,.27,-1.55]);
   wire(red,[-4.55,.35,-2.8],[-3.5,.45,-3.23],[3.82,.32,-3.27],[5,.2,-2.45]);
   update=(o)=>{
     needle.rotation.y=-o.needle*.79;j.position.x=(s.pos-50)*.12;
     if(id===1){left.position.x=s.swap?2.8:-2.8;right.position.x=-left.position.x;}
     if(lead){bench.remove(lead);lead.geometry.dispose();lead.material.dispose();}
     lead=wire(ebony,socket,[.28,1.75,.45],[j.position.x*.78,1.94,1.22],[j.position.x,1.4,1.87]);
     if(id===3){
       selector.rotation.y=s.swap?0:pi;
       left.children[0].material.color.set(s.swap?ebony:teal);right.children[0].material.color.set(s.swap?teal:ebony);
     }
   };
 }else{
   const coil=group(0,2.42,.1);
   disk(0,.16,.1,2.26,.32,ebony);disk(0,.37,.1,2.11,.12,gold);
   for(let i=-5;i<=5;i++){
     const ring=mesh(new T.TorusGeometry(2.22,i===0?.11:.065,10,96),i===0?gold:material(copper,.42),0,0,i*.08,coil);
   }
   disk(0,1.3,.1,.28,1.7,steel);
   disk(0,.62,.1,.51,.34,ebony);disk(0,2.04,.1,.5,.17,gold);
   disk(0,2.27,.1,1.65,.3,ebony);disk(0,2.45,.1,1.62,.09,gold);
   decal(0,2.51,.1,3.1,3.1,art(760,760,c=>{
     c.translate(380,380);c.fillStyle='#fff0ca';c.beginPath();c.arc(0,0,379,0,2*pi);c.fill();
     c.fillStyle='#1b3140';c.font='bold 36px Arial';c.textAlign='center';
     for(let a=0;a<360;a+=2){c.save();c.rotate((a+90)*pi/180);c.fillRect(-1,-365,3,a%10===0?46:21);if(a%30===0)c.fillText(Math.min(a%180,180-a%180),0,-270);c.restore();}
   }));
   const pointer=group(0,2.55,.1);box(.68,0,0,1.38,.064,.115,red,pointer);box(-.68,0,0,1.38,.064,.115,ebony,pointer);
   disk(0,2.63,.1,.15,.1,gold);
   label(0,.025,3.05,3.3,.51,'S   ←   0°   →   N');
   wire(red,[-4.85,.28,-.47],[-4.55,.27,1.68],[-1.51,.41,1.39]);
   wire(ebony,[1.53,.38,1.39],[3.64,.24,1.69],[5.19,1.58,.24]);
   wire(red,[5,.24,-2.45],[3.6,.39,-3.08],[-3.8,.43,-3.18],[-4.9,.34,-2.7]);
   update=o=>{coil.rotation.y=s.align*pi/180;pointer.rotation.y=o.angle*pi/180;};
 }
 let yaw=-.12,tilt=id===2?.83:.94,zoom=1,obs;
 function render(){
   const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;
   const aspect=w/h,half=Math.max(4.35,8.2/aspect)/zoom;
   Object.assign(camera,{left:-half*aspect,right:half*aspect,top:half,bottom:-half});
   camera.position.set(20*Math.cos(tilt)*Math.sin(yaw),20*Math.sin(tilt),20*Math.cos(tilt)*Math.cos(yaw));
   camera.lookAt(0,id===2?1.55:.36,0);camera.updateProjectionMatrix();
   renderer.render(scene,camera);
 }
 const picker=new T.Raycaster(),plane=new T.Plane(new T.Vector3(0,1,0),-.25);
 function ray(e){
   const b=canvas.getBoundingClientRect();
   picker.setFromCamera(new T.Vector2(2*(e.clientX-b.left)/b.width-1,1-2*(e.clientY-b.top)/b.height),camera);
   return picker.ray.intersectPlane(plane,new T.Vector3());
 }
 let drag;
 canvas.onpointerdown=e=>{
   const hit=ray(e);let node=picker.intersectObjects(bench.children,true)[0]?.object;
   while(node&&!node.userData.action)node=node.parent;
   const kind=node?.userData.action;
   if(kind==='power'||kind==='setting'||kind==='swap'){act(kind);return;}
   canvas.setPointerCapture(e.pointerId);
   drag={probe:track&&(kind==='probe'||(hit&&hit.z>1.58&&hit.z<3.1&&Math.abs(hit.x)<6.25)),x:e.clientX,y:e.clientY,yaw,tilt};
   if(kind!=='probe'&&drag.probe&&hit)act('pos',hit.x/.12+50);
 };
 canvas.onpointermove=e=>{
   if(!drag)return;
   if(drag.probe){const hit=ray(e);if(hit)act('pos',hit.x/.12+50);}
   else{yaw=drag.yaw-(e.clientX-drag.x)*.012;tilt=T.MathUtils.clamp(drag.tilt+(e.clientY-drag.y)*.009,.25,1.56);render();}
 };
 canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=()=>{drag=null;};
 host.replaceChildren(canvas);
 obs=new ResizeObserver(()=>{renderer.setSize(host.clientWidth,host.clientHeight,false);render();});obs.observe(host);
 return {
   view(mode){
     if(mode==='home'){yaw=-.12;tilt=id===2?.83:.94;zoom=1;}
     if(mode==='top'){yaw=0;tilt=1.56;zoom=1;}
     if(mode==='in'||mode==='out')zoom=T.MathUtils.clamp(zoom*(mode==='in'?1.24:1/1.24),.65,2.4);
     render();
   },
   update(o){switchKey(s.power);dial(s.index);update(o);render();}
 };
}