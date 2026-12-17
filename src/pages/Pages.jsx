import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PageHead, Section, ImageSlot, FAQ, ProgramCard, PlanCard, TrainerCard, CTASection, Button, usePageMeta } from '../components/ui'
import { programs, plans, trainers, days, timetable } from '../data/site'
import { images } from '../data/images'
const Tabs=({items,value,set,className=''})=><div className={`mb-8 flex flex-wrap gap-2 ${className}`}>{items.map(x=><button key={x} aria-pressed={value===x} onClick={()=>set(x)} className={`rounded-full border px-5 py-2 ${value===x?'border-lime bg-lime text-ink':'border-white/30'}`}>{x}</button>)}</div>
export function NotFound(){ usePageMeta('Page not found','This page does not exist.'); return <><PageHead title="404: page not found" text="That page doesn't exist."/><Section><Button to="/">Go home</Button></Section></> }
