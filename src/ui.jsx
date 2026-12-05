import {useEffect,useRef,useState} from 'react';
import {motion,animate,useInView,useMotionValue,useSpring} from 'framer-motion';
/** Card with a cursor-following amber spotlight (styles in index.css). */
export const Spot=({children,className='',...p})=><div {...p} className={'spot '+className}
 onMouseMove={e=>{const b=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--x',e.clientX-b.left+'px');e.currentTarget.style.setProperty('--y',e.clientY-b.top+'px')}}>{children}</div>;
/** Link/button that drifts toward the cursor. */
export function Mag({children,className='',...p}){
 const x=useMotionValue(0),y=useMotionValue(0),sx=useSpring(x,{stiffness:220,damping:16}),sy=useSpring(y,{stiffness:220,damping:16});
 return <motion.a {...p} className={className} style={{x:sx,y:sy}}
  onMouseMove={e=>{const b=e.currentTarget.getBoundingClientRect();x.set((e.clientX-b.left-b.width/2)*.28);y.set((e.clientY-b.top-b.height/2)*.28)}}
  onMouseLeave={()=>{x.set(0);y.set(0)}}>{children}</motion.a>}
/** Number that counts up once when scrolled into view. */
export function Count({to,d=0,x=''}){
 const r=useRef(),v=useInView(r,{once:true}),[n,setN]=useState(0);
 useEffect(()=>{if(!v)return;const a=animate(0,to,{duration:1.6,ease:'easeOut',onUpdate:setN});return()=>a.stop()},[v,to]);
 return <span ref={r}>{n.toFixed(d)}{x}</span>}
export const Reveal=({children,delay=0,className=''})=><motion.div className={className} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-60px'}} transition={{duration:.6,delay,ease:[.22,1,.36,1]}}>{children}</motion.div>;
/** 16:9 image slot. Drop a file at public/<src>; until then a blueprint placeholder shows. */
export function Slot({src}){
 const [bad,setBad]=useState(false);
 return <div className="relative aspect-video overflow-hidden rounded-lg border border-white/5 bg-ink">
  {!bad&&<img src={src} alt="" loading="lazy" onError={()=>setBad(true)} className="h-full w-full object-cover"/>}
  {bad&&<div className="blueprint absolute inset-0 grid place-items-center"><span className="font-mono text-[11px] text-amber/70">public/{src}</span></div>}</div>}
