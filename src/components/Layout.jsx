import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { nav, notice } from '../data/site'
import { Button, Container, CTASection } from './ui'
import FX, { useScroll } from './fx'
export default function Layout(){
 const [open,set]=useState(false); const {pathname,hash}=useLocation(); const {y}=useScroll()
 useEffect(()=>{ set(false); if(hash) document.querySelector(hash)?.scrollIntoView(); else window.scrollTo({top:0,behavior:'instant'}) },[pathname,hash])
 useEffect(()=>{ const k=e=>e.key==='Escape'&&set(false); addEventListener('keydown',k); return ()=>removeEventListener('keydown',k) },[])
 const links = nav.map(n=><NavLink key={n} to={`/${n.toLowerCase()}`} onClick={()=>set(false)} className={({isActive})=>`py-2 ${isActive?'text-lime':'hover:text-lime'}`}>{n}</NavLink>)
 return <>
  <FX />
  <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
  <p className="bg-hot px-4 py-1 text-center text-xs text-ink">{notice}</p>
  <header className={`sticky top-0 z-30 transition ${y||open?'border-b border-white/10 bg-ink/80 backdrop-blur-lg':'bg-ink'}`}><Container className="flex items-center justify-between py-3">
   <Link to="/" className="font-display text-2xl">FIT<span className="text-lime">NEST</span></Link>
   <nav aria-label="Main" className="hidden gap-5 text-sm lg:flex">{links}</nav>
   <div className="flex items-center gap-3"><Button to="/membership" className="!px-4 !py-2 text-sm">Join Now</Button>
   <button className="p-2 lg:hidden" aria-label="Menu" aria-expanded={open} onClick={()=>set(!open)}>{open?<X/>:<Menu/>}</button></div>
  </Container>{open&&<nav aria-label="Mobile" className="flex flex-col px-5 pb-4 lg:hidden">{links}</nav>}</header>
  <main id="main" key={pathname} className="page"><Outlet/><CTASection/></main>
  <footer className="bg-coal py-10"><Container><nav aria-label="Footer" className="flex flex-wrap gap-4">{links}</nav><p className="mt-6 text-sm text-mist">123 Sample Street, Your City</p><p className="mt-2 text-sm text-mist">{notice}</p></Container></footer>
 </>
}
