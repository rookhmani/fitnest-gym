import { useRef, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { CalendarCheck, MapPin, Clock, MessageSquare } from 'lucide-react'
import { ImageSlot, usePageMeta } from '../components/ui'
import { PageHero, Band, Accordion } from '../components/kit'
import { programs, slug } from '../data/site'
import { images } from '../data/images'
const endpoint=import.meta.env.VITE_CONTACT_FORM_ENDPOINT
export default function Contact(){ usePageMeta('Contact','Request a free trial at the FitNest concept gym.')
 const [q]=useSearchParams(); const [err,setErr]=useState({}); const [status,set]=useState(''); const [busy,setBusy]=useState(false); const ref=useRef()
 async function submit(e){ e.preventDefault(); const form=e.currentTarget; const v=Object.fromEntries(new FormData(form))
  if(v.company) return
  const x={}
  if(v.name.trim().length<2) x.name='Enter your name.'
  if(!/^\S+@\S+\.\S+$/.test(v.email)) x.email='Enter a valid email address.'
  if(!/^\+?[\d\s-]{8,15}$/.test(v.phone)) x.phone='Enter a phone number with 8 to 15 characters.'
  if(!v.program) x.program='Choose a program.'
  if(!v.time) x.time='Choose a time.'
  if(v.message.trim().length<5) x.message='Write a short message.'
  setErr(x); set('')
  if(Object.keys(x).length) return form.elements[Object.keys(x)[0]].focus()
  if(!endpoint) return set('No form service is connected yet, so your request was not sent.')
  setBusy(true)
  try{ delete v.company; const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(v)}); if(!r.ok) throw 0; form.reset(); set('Your request was sent.') }
  catch{ set('Your request could not be sent. Please try again.') }
  setBusy(false) }
 const start=m=>{ const f=ref.current; f.elements.message.value=m; f.scrollIntoView(); f.elements.name.focus({preventScroll:true}) }
 const field=(name,label,el)=><div><label htmlFor={name}>{label}</label>{el({id:name,name,className:'field','aria-invalid':!!err[name],'aria-describedby':err[name]?`${name}-e`:undefined})}{err[name]&&<p id={`${name}-e`} className="mt-1 text-sm text-hot">{err[name]}</p>}</div>
 const select=(opts,def)=>p=><select {...p} defaultValue={def}><option value="">Select</option>{opts.map(o=><option key={o}>{o}</option>)}</select>
 return <>
 <PageHero title="Come say hello" eyebrow="Book a free trial" text="Tell us what you would like to try. This is a demo form for a fictional gym." img={images['contact-hero']}/>
 <Band tone="bg-coal" eyebrow="Trial request" title="Book a free trial" text="Fill in every field so a reply could be useful. Your class is pre-selected if you came from a program or timetable.">
  <div className="grid gap-10 md:grid-cols-2"><form ref={ref} noValidate onSubmit={submit} className="glass space-y-4 rounded-3xl p-6">
   {field('name','Name',p=><input {...p} autoComplete="name"/>)}
   {field('email','Email',p=><input {...p} type="email" autoComplete="email"/>)}
   {field('phone','Phone',p=><input {...p} type="tel" autoComplete="tel"/>)}
   {field('program','Preferred program',select(programs.map(p=>p.name),programs.find(p=>slug(p.name)===slug(q.get('program')||''))?.name||''))}
   {field('time','Preferred time',select(['Morning','Evening'],q.get('time')||''))}
   {field('message','Message',p=><textarea {...p} rows="4"/>)}
   <input name="company" tabIndex="-1" autoComplete="off" aria-hidden="true" className="hidden"/>
   <button disabled={busy} className="shine min-h-[44px] w-full rounded-full bg-lime font-semibold text-ink disabled:opacity-50">{busy?'Sending…':'Request trial'}</button>
   <p role="status" aria-live="polite">{status}</p></form>
   <div className="offset-frame self-start"><div className="overflow-hidden rounded-3xl"><ImageSlot img={images['contact-form']} className="!aspect-[3/4]"/></div></div></div></Band>
 <Band eyebrow="Quick contact" title="Find what you need" text="Sample details only. No real phone number or email is listed."><div className="grid gap-4 md:grid-cols-3">{[[MapPin,'Address','123 Sample Street, Your City'],[Clock,'Hours','Sample: 6 am to 10 pm daily'],[MessageSquare,'Messages','Use the trial form above']].map(([I,t,d])=><div key={t} className="card"><I size={36} className="text-lime"/><h3 className="mt-4 text-3xl">{t}</h3><p className="text-mist">{d}</p></div>)}</div></Band>
 <Band tone="bg-lime text-ink" eyebrow="Next" title="What happens next" text="How a request would be handled once a form service is connected."><ol className="grid gap-5 md:grid-cols-3">{['Your request arrives','A reply suggests a time','You visit and try a session'].map((x,i)=><li key={x} className="border-t-4 border-ink pt-3"><span className="font-display text-7xl">{i+1}</span><p className="font-semibold">{x}</p></li>)}</ol></Band>
 <Band tone="bg-graphite" eyebrow="Visit us" title="Where to find us" text="This address and map are placeholders. A real site would show directions here."><div className="grid gap-8 md:grid-cols-2"><div className="card"><p className="text-2xl">123 Sample Street, Your City</p><p className="mt-3 text-mist">Mon to Sun: 6 am to 10 pm (sample)</p><Link to="/schedule" className="mt-4 inline-block py-3 text-lime underline">See the schedule</Link></div><div role="img" aria-label="Map placeholder" className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-coal" style={{backgroundImage:'linear-gradient(#ffffff14 2px,transparent 2px),linear-gradient(90deg,#ffffff14 2px,transparent 2px)',backgroundSize:'48px 48px'}}><span className="absolute left-0 top-1/2 h-3 w-full -rotate-12 bg-hot/50"/><MapPin size={56} className="float absolute left-1/2 top-1/3 -translate-x-1/2 text-lime"/><span className="absolute bottom-3 left-3 text-sm">Map placeholder</span></div></div></Band>
 <Band eyebrow="Quick start" title="Choose your start" text="Pick an option and the message box is filled in for you."><div className="grid gap-5 md:grid-cols-3">{[['Trial','I would like to book a free trial.'],['Tour','I would like a tour of the gym.'],['Questions','I have a question before joining.']].map(([t,m],i)=><button key={t} onClick={()=>start(m)} className="card !p-3 text-left"><ImageSlot img={images[`contact-start-${i+1}`]}/><CalendarCheck className="mt-4 text-lime"/><h3 className="text-3xl">{t}</h3><p className="text-mist">{m}</p></button>)}</div></Band>
 <Band tone="bg-coal" eyebrow="FAQ" title="Before you send" text="A few things people often want to know."><Accordion items={[['Is the trial real?','No, this is a concept project.'],['Will I be charged?','No payment is taken here.'],['What should I wear?','Comfortable clothes and clean training shoes.'],['Can I bring a friend?','Mention it in your message.'],['Which program should I choose?','Try Beginner Foundations if unsure.'],['What happens to my details?','Nothing is sent unless a form service is connected.']]}/></Band>
 <Band eyebrow="Look around" title="Before you visit" text="A glimpse of the concept spaces."><div className="flex snap-x gap-4 overflow-x-auto pb-3">{['floor','weights','studio','cardio','boxing'].map(k=><div key={k} className="w-72 shrink-0 snap-start"><ImageSlot img={images[k]}/></div>)}</div></Band>
 </> }
