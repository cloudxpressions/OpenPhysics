import * as T from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const pi=Math.PI, brass=0xe5ac55, copper=0xcb6437, ebony=0x19222a, ivory=0xfff0c9,red=0xe54332,teal=0x058375;
export function studio(){
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-8,8,5,-5,.1,100);
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true});
 renderer.setPixelRatio(Math.min(2,devicePixelRatio));
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 renderer.outputColorSpace=T.SRGBColorSpace;
 const canvas=renderer.domElement;
 canvas.setAttribute('aria-hidden','true');
 const bench=new T.Group();scene.add(bench);
 const key=new T.DirectionalLight(0xfff2dd,2.2);
 key.position.set(-5,12,5);key.castShadow=true;
 Object.assign(key.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:.5,far:35});
 key.shadow.mapSize.set(2048,2048);key.shadow.normalBias=.012;key.shadow.bias=-.0002;
 scene.add(key,new T.HemisphereLight(0xffffff,0xc3d2df,1.8));
 const rim=new T.DirectionalLight(0xbfeaff,1.4);rim.position.set(3,4,-5);scene.add(rim);
 const floor=new T.Mesh(new T.PlaneGeometry(100,100),new T.ShadowMaterial({opacity:.2}));
 floor.rotation.x=-pi/2;floor.position.y=-.63;floor.receiveShadow=true;scene.add(floor);
 function material(color,metalness=.12){
   return new T.MeshStandardMaterial({color,metalness,roughness:metalness>.3?.28:.55});
 }
 function mesh(g,m,x,y,z,parent=bench){
   const o=new T.Mesh(g,m.isMaterial?m:material(m));o.position.set(x,y,z);
   o.castShadow=o.receiveShadow=true;parent.add(o);return o;
 }
 function box(x,y,z,w,h,d,c,p){return mesh(new T.BoxGeometry(w,h,d),c,x,y,z,p);}
 function disk(x,y,z,r,h,c,p){return mesh(new T.CylinderGeometry(r,r,h,48),c,x,y,z,p);}
 function group(x,y,z,p=bench){const g=new T.Group();g.position.set(x,y,z);p.add(g);return g;}
 function link(a,b,r,c,p=bench){
   const u=new T.Vector3(...a),v=new T.Vector3(...b),mid=u.clone().lerp(v,.5);
   const o=disk(mid.x,mid.y,mid.z,r,u.distanceTo(v),c,p);
   o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.sub(u).normalize());return o;
 }
 function wire(c,...pts){
   const curve=new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a)));
   return mesh(new T.TubeGeometry(curve,56,.045,8,false),material(c),0,0,0);
 }
 function art(w,h,draw){
   const el=document.createElement('canvas');el.width=w;el.height=h;
   const ctx=el.getContext('2d');draw(ctx,w,h);
   const tex=new T.CanvasTexture(el);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex;
 }
 function decal(x,y,z,w,d,tex,p=bench){
   const plane=mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}),x,y,z,p);
   plane.rotation.x=-pi/2;plane.castShadow=false;return plane;
 }
 function label(x,y,z,w,d,str,p=bench,bg='#19242e',fg='#fff3cf'){
   const tex=art(512,128,(c,W,H)=>{
     c.fillStyle=bg;c.fillRect(0,0,W,H);c.fillStyle=fg;c.font='bold 80px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(str,W/2,H/2,475);
   });return decal(x,y,z,w,d,tex,p);
 }
 function terminal(x,z,c=ebony,y=0){
   disk(x,y+.08,z,.195,.15,c);disk(x,y+.22,z,.13,.16,gold);
   disk(x,y+.31,z,.085,.03,steel);box(x,y+.33,z,.12,.01,.02,ebony);
   return [x,y+.2,z];
 }
 const gold=material(brass,.5),steel=material(0xc6d1da,.56);
 return {scene,camera,renderer,canvas,bench,material,mesh,box,disk,group,link,wire,art,decal,label,terminal,gold,steel};
}
export {T,pi,brass,copper,ebony,ivory,red,teal};
