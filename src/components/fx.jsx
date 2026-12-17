import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
export function useScroll(){ const [s,set]=useState({y:false,pastHero:false})
 useEffect(()=>{ let headerScrolled=false;let pastHero=false
  const f=()=>{const y=window.scrollY;const nextHeaderScrolled=y>40;const nextPastHero=y>500
   if(nextHeaderScrolled!==headerScrolled||nextPastHero!==pastHero){headerScrolled=nextHeaderScrolled;pastHero=nextPastHero;set({y:headerScrolled,pastHero})}}
  f(); addEventListener('scroll',f,{passive:true}); return ()=>removeEventListener('scroll',f) },[])
 return s }
export default function FX(){ const {pastHero}=useScroll(); const glow=useRef(null); const progress=useRef(null)
 useEffect(()=>{ let frame
  const update=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{if(progress.current)progress.current.style.width=`${window.scrollY/Math.max(1,document.body.scrollHeight-innerHeight)*100}%`})}
  update(); addEventListener('scroll',update,{passive:true}); return ()=>{cancelAnimationFrame(frame);removeEventListener('scroll',update)} },[])
 useEffect(()=>{ if(!matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches) return
  let frame;let x=0;let y=0
  const f=e=>{x=e.clientX;y=e.clientY;if(!frame)frame=requestAnimationFrame(()=>{glow.current?.style.setProperty('--x',x+'px');glow.current?.style.setProperty('--y',y+'px');frame=null})}
  addEventListener('pointermove',f); return ()=>{removeEventListener('pointermove',f);cancelAnimationFrame(frame)} },[])
 return <><div ref={progress} aria-hidden="true" className="fixed left-0 top-0 z-50 h-1 w-0 bg-gradient-to-r from-lime to-hot"/>
  <div ref={glow} aria-hidden="true" className="glow"/>
  {pastHero&&<div className="fixed bottom-4 right-4 z-40 flex gap-2"><Link to="/contact" className="shine rounded-full bg-lime px-5 py-3 font-semibold text-ink shadow-lg">Book a Free Trial</Link><button aria-label="Back to top" onClick={()=>scrollTo({top:0})} className="rounded-full border border-white/20 bg-coal p-3"><ArrowUp/></button></div>}</> }
