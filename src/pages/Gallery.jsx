import { useState } from 'react'
import { Play } from 'lucide-react'
import { ImageSlot, usePageMeta } from '../components/ui'
import { PageHero, Band, Tabs, Lightbox } from '../components/kit'
import { images } from '../data/images'
const items=[['weights','Strength'],['studio','Studio'],['cardio','Cardio'],['boxing','Strength'],['floor','Spaces'],['p-hiit','Cardio'],['p-yoga','Studio'],['p-strength','Strength'],['space-5','Spaces'],['space-6','Spaces'],['p-mobility','Studio'],['p-cardio','Cardio'],['p-functional-training','Strength'],['about-story-1','People'],['about-story-2','Strength'],['p-beginner-foundations','People'],['member-studio','Studio'],['trainers-floor','People']]
export default function Gallery(){ usePageMeta('Gallery','Image gallery of the concept gym spaces.'); const [f,set]=useState('All'); const [i,open]=useState(null)
 const list=items.filter(([,c])=>f==='All'||c===f)
 return <>
 <PageHero title="Inside look" text="A visual tour of the concept spaces. Select any picture to see it larger." img={images['gallery-hero']}/>
 <Band tone="bg-coal" eyebrow="Gallery" title="Browse the floor" text="Filter by area, then open a picture. Use arrow keys or swipe to move between them."><Tabs items={['All','Strength','Cardio','Studio','Spaces','People']} value={f} set={set}/>
  <div key={f} className="page mt-8 gap-4 sm:columns-2 lg:columns-3">{list.map(([k],n)=>{const m=images[k];return <button key={k} onClick={()=>open(n)} aria-label={`Open: ${m.alt}`} className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-3xl"><ImageSlot img={m} className="!aspect-[4/3] !object-top group-hover:scale-105"/><span className="absolute bottom-3 left-3 rounded-full bg-ink/80 px-3 py-1 text-sm">{m.alt}</span></button>})}</div>
  {i!==null&&<Lightbox item={images[list[i][0]]} onClose={()=>open(null)} onStep={d=>open((i+d+list.length)%list.length)}/>}</Band>
 <Band eyebrow="Poster" title="Inside FitNest" text="This is a designed poster for a future video. No video is attached in this concept."><div className="glow-frame relative"><ImageSlot img={images['gallery-poster']} className="!aspect-[16/9]"/><span aria-hidden="true" className="float absolute left-1/2 top-1/3 -translate-x-1/2 rounded-full bg-lime p-5 text-ink"><Play size={32}/></span></div></Band>
 <Band tone="bg-graphite" eyebrow="Our spaces" title="Three zones" text="Each area has a clear purpose, so you know where to go."><div className="space-y-12">{[['space-1','Strength Zone','Racks and free weights with room between stations.'],['space-2','Cardio Floor','Machines for steady work or intervals.'],['space-3','Mobility Studio','A calmer room for stretching and flow.']].map(([k,t,d],n)=><article key={k} className="grid items-center gap-8 md:grid-cols-2"><div className={`offset-frame ${n%2?'md:order-2':''}`}><div className="overflow-hidden rounded-3xl"><ImageSlot img={images[k]}/></div></div><div><h3 className="text-5xl">{t}</h3><p className="mt-3 text-mist">{d}</p></div></article>)}</div></Band>
 </> }
