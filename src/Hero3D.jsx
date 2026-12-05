import {useEffect,useRef} from 'react';import * as T from 'three';
/** Abstract 3D scene: amber wireframe form + particle field, tilting toward the cursor. */
export default function Hero3D(){
 const ref=useRef();
 useEffect(()=>{
  const el=ref.current,scene=new T.Scene(),cam=new T.PerspectiveCamera(55,1,.1,100);cam.position.z=7;
  const gl=new T.WebGLRenderer({alpha:true,antialias:true});gl.setPixelRatio(Math.min(devicePixelRatio,2));el.appendChild(gl.domElement);
  const mat=new T.LineBasicMaterial({color:0xE88D4F,transparent:true,opacity:.3});
  const form=new T.LineSegments(new T.WireframeGeometry(new T.IcosahedronGeometry(2.1,2)),mat);
  const inner=new T.LineSegments(new T.WireframeGeometry(new T.OctahedronGeometry(1.1,1)),new T.LineBasicMaterial({color:0xD1D5DB,transparent:true,opacity:.25}));
  const grp=new T.Group();grp.add(form,inner);scene.add(grp);
  const n=900,pos=new Float32Array(n*3).map(()=>(Math.random()-.5)*18);
  const pts=new T.Points(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(pos,3)),new T.PointsMaterial({color:0xD1D5DB,size:.035,transparent:true,opacity:.45}));scene.add(pts);
  const m={x:0,y:0},mv=e=>{m.x=e.clientX/innerWidth-.5;m.y=e.clientY/innerHeight-.5};addEventListener('pointermove',mv);
  const rs=()=>{const w=el.clientWidth,h=el.clientHeight;gl.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();grp.position.x=w>900?2.6:0};rs();addEventListener('resize',rs);
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;let id;
  const tick=()=>{if(!calm){form.rotation.y+=.0025;form.rotation.x+=.001;inner.rotation.y-=.004;pts.rotation.y+=.0004}
   grp.rotation.y+=(m.x*1.2-grp.rotation.y)*.05;grp.rotation.x+=(m.y*1.0-grp.rotation.x)*.05;
   mat.opacity=.28+Math.min(Math.hypot(m.x,m.y),.6)*.5; /* brighter as the cursor moves off-centre */
   gl.render(scene,cam);id=requestAnimationFrame(tick)};tick();
  return()=>{cancelAnimationFrame(id);removeEventListener('pointermove',mv);removeEventListener('resize',rs);gl.dispose();el.removeChild(gl.domElement)}},[]);
 return <div ref={ref} className="absolute inset-0" aria-hidden="true"/>}
