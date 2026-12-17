import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ImageSlot, Button, Section, usePageMeta } from '../components/ui'
import { PageHero, Band, Tabs } from '../components/kit'
import { articles, words } from '../data/articles'
import { images } from '../data/images'
const mins=a=>Math.max(1,Math.ceil(words(a)/200))
const Post=({a})=><Link to={`/blog/${a.slug}`} className="card !p-3"><ImageSlot img={images[`blog-${a.slug}`]}/><p className="mt-3 text-sm text-lime">{a.cat}, {mins(a)} min read</p><h3 className="text-3xl">{a.title}</h3></Link>
export default function Blog(){ usePageMeta('Blog','General gym tips on starting, technique and habits.'); const [c,set]=useState('All'); const f=articles[0]
 return <>
 <PageHero title="Train smarter" eyebrow="Tips and guides" text="Plain, general advice for gym routines. It is not medical advice." img={images['blog-hero']}/>
 <Band tone="bg-coal" eyebrow="Featured" title={f.title} text="A calm guide to getting started, from packing your bag to planning week two."><div className="grid items-center gap-8 md:grid-cols-2"><div className="glow-frame"><ImageSlot img={images[`blog-${f.slug}`]}/></div><div><p className="text-mist">{f.sections[0][1][0].slice(0,220)}…</p><Button to={`/blog/${f.slug}`} className="mt-5">Read the guide</Button></div></div></Band>
 <Band eyebrow="Categories" title="Choose a topic" text="Filter the articles below by what you want to work on."><Tabs items={['All','Beginners','Technique','Habits']} value={c} set={set}/></Band>
 <Band tone="bg-graphite" eyebrow="Library" title="All articles" text="Short and practical reads. Pick one and try a single idea this week."><div key={c} className="page grid gap-5 md:grid-cols-3">{articles.filter(a=>c==='All'||a.cat===c).map(a=><Post key={a.slug} a={a}/>)}</div></Band>
 <Band tone="bg-lime text-ink" eyebrow="Quick tips" title="Try today" text="Small actions that make the next visit easier."><ol className="grid gap-5 md:grid-cols-4">{['Pack your bag tonight','Write down three exercises','Start lighter than planned','Note how it felt'].map((x,i)=><li key={x} className="border-t-4 border-ink pt-3"><span className="font-display text-6xl">{i+1}</span><p className="font-semibold">{x}</p></li>)}</ol></Band>
 <Band tone="bg-coal" eyebrow="Popular topics" title="Where to begin" text="Jump to a guide on the questions newcomers often have."><div className="grid gap-4 md:grid-cols-3">{articles.slice(0,3).map(a=><Link key={a.slug} to={`/blog/${a.slug}`} className="card font-display text-3xl uppercase">{a.title}</Link>)}</div></Band>
 <Band eyebrow="Next step" title="Start training" text="Reading helps, and practice helps more. Send a demo trial request when you are ready."><div className="stripes rounded-3xl border border-lime p-10"><Button to="/contact">Book a Free Trial</Button></div></Band>
 </> }
export function Article(){ const {slug}=useParams(); const a=articles.find(x=>x.slug===slug)
 return a?<Body key={slug} a={a}/>:<Section title="Article not found"><Button to="/blog">Back to blog</Button></Section> }
function Body({a}){ usePageMeta(a.title,a.sections[0][1][0].slice(0,150))
 return <>
 <PageHero title={a.title} eyebrow={`${a.cat}, ${mins(a)} min read`} text="General information only, not medical advice." img={images[`blog-${a.slug}`]}/>
 <Section><div className="grid gap-10 md:grid-cols-[16rem_1fr]"><nav aria-label="Table of contents" className="card self-start md:sticky md:top-24"><h2 className="text-2xl">Contents</h2>{a.sections.map(([h],i)=><a key={h} href={`#s${i}`} className="block py-3 text-sm hover:text-lime">{h}</a>)}</nav><article className="max-w-2xl">{a.sections.map(([h,ps],i)=><section key={h} id={`s${i}`} className="mb-10"><h2 className="mb-3 text-3xl">{h}</h2>{ps.map(p=><p key={p} className="text-lg leading-relaxed text-mist">{p}</p>)}</section>)}<Button to="/contact">Book a Free Trial</Button></article></div></Section>
 <Band tone="bg-coal" eyebrow="Keep reading" title="Related posts" text="More from the same library."><div className="grid gap-5 md:grid-cols-3">{articles.filter(x=>x!==a).sort((x,y)=>(y.cat===a.cat)-(x.cat===a.cat)).slice(0,3).map(x=><Post key={x.slug} a={x}/>)}</div></Band>
 </> }
