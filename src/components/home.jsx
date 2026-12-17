import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ImageSlot, Container } from './ui'
import { images } from '../data/images'
export const Marquee=({words,reverse,className=''})=><div className={`overflow-hidden py-4 font-display text-3xl uppercase ${className}`}><div className={`ticker flex w-max ${reverse?'reverse':''}`}>{[0,1].map(k=><div key={k} aria-hidden={k===1} className="flex">{[...words,...words].map((w,i)=><span key={i} className="px-6">{w} ✦</span>)}</div>)}</div></div>
const steps=[['Visit','Walk the floor, see the spaces and ask anything.'],['Assess','Talk through your goal and your comfort level.'],['Train','Follow a clear plan with coaching on technique.'],['Progress','Review what you did and adjust the next block.']]
export function Journey(){ const [on,set]=useState(0); const refs=useRef([])
 useEffect(()=>{ const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&set(+e.target.dataset.i)),{rootMargin:'-45% 0px -45% 0px'}); refs.current.forEach(r=>o.observe(r)); return ()=>o.disconnect() },[])
 return <section className="bg-coal py-24"><Container className="grid gap-10 md:grid-cols-2"><div className="self-start md:sticky md:top-28"><h2 className="text-5xl md:text-7xl">Your journey</h2><p className="mt-3 text-lime">Step {on+1}: {steps[on][0]}</p><ImageSlot img={images.floor} className="mt-6"/></div>
 <ol>{steps.map(([t,d],i)=><li key={t} data-i={i} ref={r=>{if(r)refs.current[i]=r}} className={`flex min-h-[40vh] flex-col justify-center border-l-4 pl-6 transition ${on===i?'border-lime':'border-white/10 opacity-40'}`}><span className="font-display text-7xl text-hot">0{i+1}</span><h3 className="text-4xl">{t}</h3><p className="mt-2 text-mist">{d}</p></li>)}</ol></Container></section> }
const qs=[['What is your main goal?',['Get stronger','Build stamina','Move and unwind']],['Your experience?',['New','Some','Regular']],['Time per session?',['30 minutes','60 minutes']]]
export function Quiz(){ const [a,set]=useState([]); const q=qs[a.length]
 const pick=a[0]==='Get stronger'?(a[1]==='New'?'Beginner Foundations':'Strength'):a[0]==='Build stamina'?(a[1]!=='New'&&a[2]==='30 minutes'?'HIIT':'Cardio'):(a[2]==='30 minutes'?'Mobility':'Yoga')
 return <section id="quiz" className="stripes py-24"><Container><div className="glass mx-auto max-w-2xl rounded-3xl p-8 text-center" aria-live="polite"><h2 className="text-4xl">Find your program</h2>
 {q?<><p className="my-5 text-xl">{a.length+1}/3: {q[0]}</p><div className="flex flex-wrap justify-center gap-3">{q[1].map(o=><button key={o} onClick={()=>set([...a,o])} className="rounded-full border border-white/30 px-5 py-3 hover:border-lime hover:bg-lime hover:text-ink">{o}</button>)}</div></>
 :<><p className="my-4 font-display text-6xl text-lime">{pick}</p><Link to={`/contact?program=${pick}`} className="shine inline-block rounded-full bg-lime px-6 py-3 font-semibold text-ink">Try {pick}</Link><button onClick={()=>set([])} className="ml-4 p-3 underline">Start again</button></>}</div></Container></section> }
