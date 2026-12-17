import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Dumbbell, HeartPulse, Leaf } from 'lucide-react'
import { ImageSlot, Container, Button, usePageMeta } from '../components/ui'
import { PageHero, Band, Tabs, Accordion } from '../components/kit'
import { programs, slug } from '../data/site'
import { images } from '../data/images'
// second paragraph, intensity 1-5, weekly frequency, kit
const more={Strength:['Sessions build around squat, hinge, push and pull patterns. Loads go up only when form is steady.',4,'2–3 times','Training shoes, towel, water'],
Cardio:['You choose the machine and a comfortable pace. Intervals are added gradually.',3,'2–4 times','Breathable clothes, towel, water'],
HIIT:['Short rounds alternate effort and rest. Every move has an easier option.',5,'1–2 times','Supportive shoes, towel, water'],
Yoga:['Classes move from gentle warm-up to held poses. Props are welcome.',2,'1–3 times','Comfortable clothes, mat if you have one'],
Mobility:['Controlled drills target hips, shoulders and back. It pairs well with any other program.',1,'2–3 times','Comfortable clothes, water'],
Boxing:['Rounds cover stance, footwork and simple combinations. Sessions stay on pads and bags.',4,'1–2 times','Hand wraps, shoes, water'],
'Functional Training':['Carries, lunges, pushes and pulls are combined in circuits. The aim is movement that feels useful daily.',3,'2 times','Training shoes, towel, water'],
'Beginner Foundations':['You learn the equipment and basic patterns step by step. Questions are part of the class.',2,'2 times','Any comfortable kit, water']}
export default function Programs(){ usePageMeta('Programs','Eight sample training programs at the FitNest concept gym.'); const [f,set]=useState('All')
 return <>
 <PageHero title="Train your way" text="Eight sample programs covering strength, stamina and calm. Start with one and mix as you learn." img={images['programs-hero']}/>
 <Band tone="bg-coal" eyebrow="How it works" title="Built around you" text="Every program uses the same simple ideas. Pick by interest, not by pressure.">
  <div className="grid gap-4 md:grid-cols-3">{[[Dumbbell,'Technique first','Learn the movement before adding effort.'],[HeartPulse,'Scalable sessions','Easier and harder options in each class.'],[Leaf,'Room to recover','Rest and mobility belong in the week.']].map(([I,t,d])=><div key={t} className="card"><I size={40} className="text-lime"/><h3 className="mt-4 text-3xl">{t}</h3><p className="text-mist">{d}</p></div>)}</div></Band>
 <div><div className="sticky top-16 z-20 bg-ink/90 py-3 backdrop-blur"><Container><Tabs items={['All','Strength','Cardio','Mind & Body']} value={f} set={set}/></Container></div>
 <div key={f} className="page">{programs.filter(p=>f==='All'||p.cat===f).map((p,i)=>{const [extra,level,freq,bring]=more[p.name];return <section key={p.name} id={slug(p.name)} className={`py-20 ${i%2?'bg-graphite':''}`}><Container className="grid items-center gap-12 md:grid-cols-2">
  <div className={`${i%2?'md:order-2 glow-frame':'offset-frame'}`}><div className="overflow-hidden rounded-3xl"><ImageSlot img={images[`p-${slug(p.name)}`]}/></div></div>
  <div><span className="rounded-full bg-lime px-4 py-1 text-sm font-semibold text-ink">{p.level}</span><h2 className="mt-4 text-5xl">{p.name}</h2><p className="mt-4">{p.text}</p><p className="mt-2 text-mist">{extra}</p>
  <dl className="my-5 grid grid-cols-2 gap-3 text-sm">{[['Who it is for',p.who],['Session style',p.style],['Sample frequency',`${freq} a week`],['What to bring',bring]].map(([k,v])=><div key={k} className="glass rounded-2xl p-3"><dt className="text-lime">{k}</dt><dd>{v}</dd></div>)}</dl>
  <div role="img" aria-label={`Intensity ${level} of 5`} className="mb-6 flex items-end gap-2">{[1,2,3,4,5].map(n=><span key={n} style={{height:8+n*5}} className={`w-8 rounded ${n<=level?'bg-gradient-to-t from-lime to-hot':'bg-white/10'}`}/>)}</div>
  <Button to={`/contact?program=${slug(p.name)}`}>Book a Trial</Button></div></Container></section>})}</div></div>
 <Band tone="bg-coal" eyebrow="Compare" title="Side by side" text="Scroll across to compare all eight. Levels are guides, and classes can be adjusted.">
  <div className="flex snap-x gap-3 overflow-x-auto pb-3">{programs.map(p=><a key={p.name} href={`#${slug(p.name)}`} onClick={()=>set('All')} className="card w-56 shrink-0 snap-start"><h3 className="text-2xl">{p.name}</h3><p className="text-lime">Intensity {more[p.name][1]}/5</p><p className="text-mist">{p.level}</p></a>)}</div>
  <div className="mt-10 rounded-3xl bg-lime p-8 text-ink"><h3 className="text-4xl">Not sure?</h3><p className="my-3">Answer three quick questions for a suggestion.</p><Link to="/#quiz" className="inline-block rounded-full bg-ink px-6 py-3 font-semibold text-white">Take the quiz</Link></div></Band>
 <Band eyebrow="FAQ" title="Program questions" text="Short answers before you pick."><Accordion items={[['Can I mix programs?','Yes, a mix often keeps training interesting.'],['Where should a beginner start?','Beginner Foundations is a sensible first choice.'],['Is boxing full contact?','No. It uses pads and bags.'],['Do I need experience for HIIT?','Some base helps, and easier options are offered.'],['How long is a session?','Sample sessions run about 45 to 60 minutes.'],['Can I try first?','Use Book a Trial to send a demo request.']]}/></Band>
 </> }
