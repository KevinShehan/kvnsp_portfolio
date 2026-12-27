import React, {useEffect, useRef, useState} from 'react'
import {ArrowUp, Download, Menu, X} from 'lucide-react'
import {ThemeSwitch, WhatsApp} from './Identity'

const sections=['Home','About','Stack','Projects','Testimonials','YouTube']
const cv='/Kevin-Shehan-Resume.pdf'

function returnToTop(){
  if(location.hash)history.replaceState(history.state,'',location.pathname+location.search)
  document.getElementById('home').focus({preventScroll:true})
  window.scrollTo({top:0, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
}

export function PageControls(){
  const [open,setOpen]=useState(false)
  const [active,select]=useState('Home')
  const [scrolled,setScrolled]=useState(false)
  const fill=useRef(null), percent=useRef(null), menu=useRef(null)
  useEffect(()=>{
    const targets=sections.map(name=>document.getElementById(name.toLowerCase()))
    let frame=0, previous=-1, shown=false, current='Home'
    function sync(){
      frame=0
      const root=document.documentElement
      const y=Math.max(0,window.scrollY), total=Math.max(0,root.scrollHeight-root.clientHeight)
      const progress=total>0?Math.min(100,y*100/total):0
      const start=targets.findLastIndex(section=>section.getBoundingClientRect().top<root.clientHeight*.42)
      const section=total>0&&y>=total-2?sections.at(-1):sections[Math.max(0,start)]
      if(current!==section){ current=section; select(section) }
      const visible=y>4&&total>0
      if(visible!==shown){shown=visible;setScrolled(shown)}
      // Direct writes keep the page and the React tree still between sections.
      if(previous!==progress){
        fill.current.style.strokeDashoffset=String(100-progress)
        const rounded=progress===100?100:Math.min(99,Math.round(progress))
        percent.current.textContent=rounded+'%'
        previous=progress
      }
    }
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(sync)}
    const target=document.getElementById(location.hash.slice(1))
    if(target)target.scrollIntoView({behavior:'instant'})
    sync()
    const observer=new ResizeObserver(schedule)
    observer.observe(document.body)
    window.addEventListener('scroll',schedule,{passive:true})
    window.addEventListener('resize',schedule)
    window.addEventListener('pageshow',schedule)
    return ()=>{
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll',schedule)
      window.removeEventListener('resize',schedule)
      window.removeEventListener('pageshow',schedule)
    }
  },[])
  useEffect(()=>{
    if(!open)return
    const close=e=>{if(!e.target.closest('header'))setOpen(false)}
    const key=e=>{if(e.key==='Escape'){setOpen(false);menu.current.focus()}}
    const desktop=matchMedia('(min-width: 960px)')
    const reset=()=>setOpen(false)
    desktop.addEventListener('change',reset)
    document.addEventListener('keydown',key)
    document.addEventListener('pointerdown',close)
    document.addEventListener('focusin',close)
    return ()=>{
      desktop.removeEventListener('change',reset)
      document.removeEventListener('keydown',key)
      document.removeEventListener('pointerdown',close)
      document.removeEventListener('focusin',close)
    }
  },[open])
  return <>
    <header className={scrolled||open?'solid':''}>
      <div className="wrap topbar">
        <a className="brand" href="#home" aria-label="Kevin Shehan home" onClick={()=>setOpen(false)}><img src="/ks.svg" alt="KS"/></a>
        <div className="nav-actions">
          <ThemeSwitch/>
          <a className="resume" href={cv} download><Download/>Resume</a>
          <button ref={menu} aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="navigation" className="menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
        </div>
        <nav id="navigation" className={open?'open':''}>{sections.map(n=><a key={n} href={'#'+n.toLowerCase()} aria-current={n===active?'location':undefined} onClick={()=>setOpen(false)}>{n}</a>)}<a href="/contact.html">Contact</a></nav>
      </div>
    </header>
    <div className={'page-controls'+(scrolled?' raised':'')} hidden={open}>
      <WhatsApp/>
      <button className="to-top" aria-label="Scroll to top" title="Scroll to top" aria-hidden={!scrolled} disabled={!scrolled} onClick={returnToTop}>
        <svg viewBox="0 0 60 60" className="progress-ring" aria-hidden="true">
          <defs><linearGradient id="ring-spectrum" x2="1" y2="1"><stop stopColor="var(--ring-start)"/><stop offset=".55" stopColor="var(--ring-middle)"/><stop offset="1" stopColor="var(--ring-end)"/></linearGradient></defs>
          <circle cx="30" cy="30" r="28" stroke="var(--ring-track)"/>
          <circle cx="30" cy="30" r="28" ref={fill} stroke="url(#ring-spectrum)" strokeLinecap="round" pathLength="100" strokeDasharray="100" strokeDashoffset="100"/>
        </svg>
        <ArrowUp aria-hidden="true" strokeWidth={2.4}/>
        <span ref={percent} aria-hidden="true">0%</span>
      </button>
    </div>
  </>
}
