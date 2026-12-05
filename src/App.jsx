import {useEffect,useState} from 'react';
import {motion,AnimatePresence,useScroll,useSpring} from 'framer-motion';
import Hero3D from './Hero3D';import {Spot,Mag,Count,Reveal,Slot} from './ui';import {D} from './data';
const NAV=['About','Projects','Skills','Achievements','Contact'];
const Pill=({c})=><span className="rounded-md border border-white/10 bg-white/[.03] px-2.5 py-1 font-mono text-[11px] text-[#D1D5DB] transition hover:border-amber/50 hover:text-amber">{c}</span>;
const H=({children,sub})=><div className="mb-10"><h2 className="font-display text-3xl font-semibold tracking-tight text-off md:text-4xl">{children}</h2>{sub&&<p className="mt-2 max-w-xl">{sub}</p>}</div>;
const Ext=({href,children,solid})=><a href={href} target="_blank" rel="noreferrer" onClick={e=>e.stopPropagation()} className={'inline-flex items-center rounded-lg px-3 py-1.5 font-mono text-xs transition '+(solid?'bg-amber text-ink hover:brightness-110':'border border-white/10 text-off hover:border-amber/60 hover:text-amber')}>{children}</a>;

export default function App(){
 const [cat,setCat]=useState('All'),[open,setOpen]=useState(null),[act,setAct]=useState(''),[toast,setToast]=useState(false);
 const {scrollYProgress}=useScroll(),bar=useSpring(scrollYProgress,{stiffness:120,damping:25});
 useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setAct(e.target.id)),{rootMargin:'-45% 0px -50% 0px'});
  NAV.forEach(n=>{const e=document.getElementById(n.toLowerCase());e&&o.observe(e)});return()=>o.disconnect()},[]);
 useEffect(()=>{document.body.style.overflow=open?'hidden':'';const k=e=>e.key==='Escape'&&setOpen(null);addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[open]);
 const copy=()=>{navigator.clipboard?.writeText(D.email);setToast(true);setTimeout(()=>setToast(false),2200)};
 const ok=p=>cat==='All'||p.cat===cat;
 return <div>
 <motion.div style={{scaleX:bar}} className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-amber"/>
 {/* Floating glass navbar */}
 <nav className="fixed left-1/2 top-4 z-50 flex max-w-[94vw] -translate-x-1/2 items-center gap-1 overflow-x-auto rounded-full border border-white/10 bg-ink/70 p-1.5 backdrop-blur-xl [scrollbar-width:none]">
  {NAV.map(n=><a key={n} href={'#'+n.toLowerCase()} className="relative whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] hover:text-off md:px-4 md:text-sm">
   {act===n.toLowerCase()&&<motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white/[.07]" transition={{type:'spring',stiffness:380,damping:32}}/>}
   <span className={'relative '+(act===n.toLowerCase()?'text-off':'')}>{n}</span>
   {act===n.toLowerCase()&&<span className="absolute bottom-0.5 left-1/2 h-px w-4 -translate-x-1/2 bg-amber"/>}</a>)}
  <span className="mx-1 h-5 w-px shrink-0 bg-white/10"/>
  <Mag href={D.resume} target="_blank" rel="noreferrer" className="shrink-0 rounded-full bg-amber px-4 py-1.5 text-[13px] font-medium text-ink md:text-sm">Resume</Mag>
 </nav>

 {/* Hero */}
 <header id="top" className="relative flex min-h-screen items-center overflow-hidden px-6">
  <Hero3D/><div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent"/>
  <div className="relative mx-auto w-full max-w-6xl pb-32 pt-28">
   <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-card/70 px-3 py-1.5 font-mono text-xs text-[#D1D5DB]">
    <span className="relative flex h-2 w-2"><span className="absolute h-full w-full animate-ping rounded-full bg-amber/70"/><span className="relative h-2 w-2 rounded-full bg-amber"/></span>B.Tech IT @ VIT Vellore • ML & Computer Vision</motion.div>
   <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight text-off sm:text-7xl md:text-8xl">
    {['Aditya','Asutosh','Mishra'].map((w,i)=><span key={w} className="block overflow-hidden"><motion.span className="block" initial={{y:'105%'}} animate={{y:0}} transition={{duration:.9,delay:.15+i*.12,ease:[.22,1,.36,1]}}>{w}</motion.span></span>)}</h1>
   <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.8}} className="mt-6 max-w-xl text-lg leading-relaxed">Building end-to-end Machine Learning pipelines, Computer Vision systems, and Geospatial AI tools, from PyTorch training loops to deployed applications.</motion.p>
   <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1}} className="mt-8 flex flex-wrap items-center gap-3">
    <Mag href="#projects" className="rounded-xl bg-amber px-6 py-3 font-medium text-ink shadow-[0_0_30px_rgba(232,141,79,.25)]">Explore Projects</Mag>
    <Mag href={D.gh} target="_blank" rel="noreferrer" className="rounded-xl border border-white/10 bg-card/70 px-4 py-3 font-mono text-sm text-off">GitHub</Mag>
    <Mag href={D.li} target="_blank" rel="noreferrer" className="rounded-xl border border-white/10 bg-card/70 px-4 py-3 font-mono text-sm text-off">LinkedIn</Mag></motion.div></div>
  <div className="absolute inset-x-0 bottom-0 border-t border-white/[.07] bg-ink/70 backdrop-blur"><div className="mx-auto max-w-6xl px-6 py-4 font-mono text-xs">Focus: <span className="text-[#D1D5DB]">Deep Learning, Computer Vision, Remote Sensing</span></div></div>
 </header>

 <main className="mx-auto max-w-6xl space-y-28 px-6 py-28">
  <section id="about"><Reveal><H>About</H><p className="max-w-2xl text-lg leading-relaxed">{D.about}</p></Reveal></section>

  <section id="projects">
   <H sub="Filter by area. Select any card for the architecture and links.">Projects</H>
   <div className="mb-8 flex flex-wrap gap-2">{D.cats.map(c=><button key={c} onClick={()=>setCat(c)} className="relative rounded-lg px-4 py-2 font-mono text-xs">
    {cat===c&&<motion.span layoutId="cat-pill" className="absolute inset-0 rounded-lg border border-amber/40 bg-amber/10" transition={{type:'spring',stiffness:380,damping:32}}/>}
    <span className={'relative '+(cat===c?'text-amber':'')}>{c}</span></button>)}</div>
   <motion.div layout className="grid gap-5 lg:grid-cols-3"><AnimatePresence mode="popLayout">{D.feat.filter(ok).map(p=>
    <motion.div layout key={p.id} initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:.96}} transition={{duration:.35}}>
     <Spot onClick={()=>setOpen(p)} className="flex h-full cursor-pointer flex-col gap-4 p-4">
      <Slot src={p.img}/><div className="flex flex-1 flex-col gap-3 px-1 pb-1">
       <span className="font-mono text-[11px] text-amber">{p.tag}</span>
       <h3 className="font-display text-xl font-semibold leading-snug text-off">{p.t}</h3>
       {p.m&&<div className="font-display text-3xl font-bold text-amber"><Count to={p.m.v} d={p.m.d} x={p.m.x}/><span className="ml-2 font-sans text-xs font-normal text-mute">{p.m.l}</span></div>}
       <p className="text-sm leading-relaxed">{p.s}</p>
       <div className="mt-auto flex flex-wrap gap-1.5 pt-2">{p.stack.map(s=><Pill key={s} c={s}/>)}</div></div></Spot></motion.div>)}</AnimatePresence></motion.div>

   <h3 className="mb-5 mt-16 font-display text-xl font-semibold text-off">Other engineering and AI projects</h3>
   <motion.div layout className="grid gap-5 md:grid-cols-3"><AnimatePresence mode="popLayout">{D.more.filter(ok).map(p=>
    <motion.div layout key={p.id} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
     <Spot onClick={()=>setOpen(p)} className="flex h-full cursor-pointer flex-col gap-3 p-5"><span className="font-mono text-[11px] text-amber">{p.tag}</span>
      <h4 className="font-display text-lg font-semibold leading-snug text-off">{p.t}</h4><p className="text-sm leading-relaxed">{p.s}</p>
      <div className="flex flex-wrap gap-1.5">{p.stack.map(s=><Pill key={s} c={s}/>)}</div>
      <div className="mt-auto pt-2"><Ext href={p.gh}>GitHub</Ext></div></Spot></motion.div>)}</AnimatePresence></motion.div>
  </section>

  <section id="skills"><H sub="Tools I use to build and ship ML systems.">Technical Stack</H>
   <Reveal><Spot className="overflow-hidden">{D.skills.map(([t,l])=><div key={t} className="group relative grid gap-3 border-b border-white/[.07] px-6 py-6 last:border-0 md:grid-cols-[240px_1fr] md:gap-8">
    <span className="absolute left-0 top-0 h-full w-[2px] origin-top scale-y-0 bg-amber transition-transform duration-300 group-hover:scale-y-100"/>
    <div><h3 className="font-display text-lg font-semibold text-off">{t}</h3><span className="font-mono text-xs">{l.length} skills</span></div>
    <div className="flex flex-wrap content-start gap-2">{l.map(x=><Pill key={x} c={x}/>)}</div></div>)}</Spot></Reveal></section>

  <section id="achievements"><H>Achievements and Education</H>
   <div className="grid gap-5 md:grid-cols-2">
    <Reveal><Spot className="h-full p-6"><span className="font-mono text-[11px] text-amber">PSB Hackathon, UCO Bank × IIT Kharagpur</span>
     <h3 className="mt-2 font-display text-xl font-semibold text-off">Top 20 Finalist</h3>
     <p className="mt-3 text-sm leading-relaxed">Built <b className="text-off">Dhwani-Kavach</b>, a real-time audio forensics system combining synthetic-voice detection, voice authentication and threat scoring to flag high-risk banking calls within 10 seconds.</p></Spot></Reveal>
    <Reveal delay={.08}><Spot className="h-full p-6"><span className="font-mono text-[11px] text-amber">Expected July 2028</span>
     <h3 className="mt-2 font-display text-xl font-semibold text-off">Vellore Institute of Technology, Vellore</h3>
     <p className="mt-3 text-sm">B.Tech in Information Technology</p>
     <div className="mt-4 font-display text-4xl font-bold text-amber"><Count to={8.73} d={2}/><span className="ml-1 font-sans text-sm font-normal text-mute">/ 10.0 CGPA</span></div></Spot></Reveal></div></section>

  <section id="contact"><Spot className="p-8 md:p-12"><h2 className="font-display text-3xl font-semibold text-off md:text-5xl">Let's build something.</h2>
   <p className="mt-3 max-w-lg">Open to internships and research collaborations in machine learning, computer vision and geospatial AI.</p>
   <div className="mt-8 flex flex-wrap items-center gap-3"><Mag onClick={copy} role="button" tabIndex={0} className="cursor-pointer rounded-xl bg-amber px-5 py-3 font-mono text-sm font-medium text-ink">Copy email</Mag>
    <span className="font-mono text-sm text-[#D1D5DB]">{D.email}</span></div>
   <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 font-mono text-sm"><span>{D.phone}</span><a className="hover:text-amber" href={D.gh} target="_blank" rel="noreferrer">github.com/adityaDev-2005</a><a className="hover:text-amber" href={D.li} target="_blank" rel="noreferrer">linkedin.com/in/aditya-asutosh-mishra</a></div></Spot></section>
 </main>
 <footer className="border-t border-white/[.07] py-8 text-center font-mono text-xs">© {new Date().getFullYear()} Aditya Asutosh Mishra</footer>

 <AnimatePresence>{toast&&<motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:20}} role="status" className="fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 rounded-xl border border-amber/40 bg-card px-5 py-3 font-mono text-sm text-off shadow-lg">Email copied to clipboard</motion.div>}</AnimatePresence>

 {/* Project preview: centered modal for every project */}
 <AnimatePresence>{open&&<motion.div key="m" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setOpen(null)} className="fixed inset-0 z-[70] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm">
  <motion.div initial={{opacity:0,scale:.95,y:16}} animate={{opacity:1,scale:1,y:0}} exit={{opacity:0,scale:.95,y:16}} transition={{type:'spring',stiffness:320,damping:30}} onClick={e=>e.stopPropagation()} role="dialog" aria-modal="true" aria-label={open.t}
   className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-card p-6 shadow-2xl md:p-8">
   <div className="mb-5 flex items-start justify-between gap-4"><span className="font-mono text-[11px] text-amber">{open.tag}</span>
    <button onClick={()=>setOpen(null)} aria-label="Close" className="font-mono text-xs hover:text-amber">Close (Esc)</button></div>
   {open.img&&<div className="mb-6"><Slot src={open.img}/></div>}
   <h3 className="font-display text-2xl font-semibold text-off">{open.t}</h3>
   {open.m&&<div className="mt-4 font-display text-4xl font-bold text-amber">{open.m.v}{open.m.x}<span className="ml-2 font-sans text-xs font-normal text-mute">{open.m.l}</span></div>}
   <p className="mt-4 leading-relaxed">{open.s}</p>
   {open.arch&&<><h4 className="mb-2 mt-6 font-mono text-xs text-off">How it works</h4><ul className="space-y-2 text-sm">{open.arch.map(a=><li key={a} className="flex gap-2"><span className="text-amber">›</span>{a}</li>)}</ul></>}
   <div className="mt-6 flex flex-wrap gap-1.5">{open.stack.map(x=><Pill key={x} c={x}/>)}</div>
   <div className="mt-8 flex gap-3"><Ext href={open.gh} solid>GitHub</Ext>{open.live&&<Ext href={open.live}>Live demo</Ext>}</div></motion.div></motion.div>}</AnimatePresence>
 </div>}
