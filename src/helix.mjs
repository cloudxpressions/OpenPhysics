// Optional module. The numerical model and 2D plot also work offline.
import * as T from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

export function mount(host,values,ta){
  const renderer=new T.WebGLRenderer({antialias:true});
  const canvas=renderer.domElement;
  const scene=new T.Scene(),camera=new T.OrthographicCamera();
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.setClearColor(0x0a1422);
  const path=new T.Line(new T.BufferGeometry(),new T.LineBasicMaterial({color:0x5eead4}));
  const arrow=new T.ArrowHelper(new T.Vector3(0,1,0),new T.Vector3(),1,0xffbd87);
  scene.add(path,arrow);
  let yaw=.45,pitch=.4,last='',frame;
  function paint(){
    const {x,b}=values,w=canvas.clientWidth,h=canvas.clientHeight;
    if(w&&h&&last!==[x,b,w,h,yaw,pitch].join()){
      last=[x,b,w,h,yaw,pitch].join();
      renderer.setSize(w,h,false);
      // Positive q/m = 1, field along +y, axial velocity 1 m/s.
      const r=x/b,half=2*Math.PI/b,size=1.25*Math.hypot(r,half);
      const points=Array.from({length:241},(_,i)=>{
        const phase=4*Math.PI*i/240;
        return new T.Vector3(r*Math.cos(phase),phase/b-half,r*Math.sin(phase));
      });
      path.geometry.dispose();path.geometry=new T.BufferGeometry().setFromPoints(points);
      arrow.position.y=-half;arrow.setLength(2*half,.18*half,.1*half);
      const s=size/Math.min(w,h);
      Object.assign(camera,{left:-w*s,right:w*s,top:h*s,bottom:-h*s,near:.01,far:10*size});
      camera.position.set(Math.cos(pitch)*Math.sin(yaw),Math.sin(pitch),Math.cos(pitch)*Math.cos(yaw)).multiplyScalar(4*size);
      camera.lookAt(0,0,0);camera.updateProjectionMatrix();renderer.render(scene,camera);
    }
    frame=requestAnimationFrame(paint);
  }
  const note=document.createElement('p');
  note.textContent=ta?'மஞ்சள் அம்பு காந்தப்புலம். இணைவேகம் 1 m/s. இரு சுற்றுகள். இழுத்துச் சுழற்றுக.':'Gold arrow: magnetic field. Axial speed 1 m/s. Two turns, scaled to fit. Drag to rotate.';
  canvas.setAttribute('role','img');canvas.setAttribute('aria-label',note.textContent);
  host.replaceChildren(note,canvas);
  function rotate(dx,dy){yaw+=dx;pitch=Math.max(-1.56,Math.min(1.56,pitch+dy));}
  canvas.onpointerdown=e=>canvas.setPointerCapture(e.pointerId);
  canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId))rotate(e.movementX*.012,e.movementY*.012);};
  for(const [name,a,b] of [['↶',-.35,0],['↷',.35,0],['↑',0,.35],['↓',0,-.35]]){
    const button=document.createElement('button');button.textContent=name;
    button.setAttribute('aria-label',(ta?'சுழற்று ':'Rotate ')+name);
    button.onclick=()=>rotate(a,b);host.append(button);
  }
  paint();
  return ()=>{
    cancelAnimationFrame(frame);path.geometry.dispose();path.material.dispose();arrow.dispose();renderer.dispose();
  };
}
