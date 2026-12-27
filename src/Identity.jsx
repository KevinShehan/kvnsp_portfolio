import React, {useEffect, useState, useRef} from 'react'
import { Sun, Moon, Network, CodeXml } from 'lucide-react'
import {reflect, resetLight} from './light'
import {Tube} from './Tube'
import {whatsappLink,roles,channel} from './profile'

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)')

// The initial overlay is in index.html so the page cannot flash before React starts.
export function useIntro(){
  const [ready,setReady]=useState(false)
  useEffect(()=>{
    const screen=document.getElementById('boot')
    if(!screen){setReady(true);return}
    let stopped=false,finished=false
    const waits=[]
    const later=(fn,delay)=>waits.push(window.setTimeout(fn,delay))
    function reveal(){
      if(stopped||finished)return
      finished=true
      screen.classList.add('done')
      setReady(true)
      later(()=>screen.remove(),425)
    }
    const portrait=document.getElementById('portrait')
    const hero=portrait.closest('section')
    const watch=window.IntersectionObserver&&new IntersectionObserver(([entry])=>{
      hero.classList.toggle('offscreen',!entry.isIntersecting)
    })
    watch?.observe(hero)
    if(document.documentElement.dataset.skipIntro || performance.now()>2200)reveal()
    else{
      // Wait only for the first view. A slow resource cannot hold the page open.
      const min=new Promise(resolve=>later(resolve,Math.max(0,1240-performance.now())))
      const image=portrait?.decode?.()
      const fonts=document.fonts?.load('700 50px "Space Grotesk Variable"')
      Promise.allSettled([min,image,fonts]).then(reveal)
      later(reveal,Math.max(0,2150-performance.now()))
      window.addEventListener('wheel',reveal,{once:true,passive:true})
      screen.addEventListener('pointerdown',reveal,{once:true})
      window.addEventListener('keydown',reveal,{once:true})
    }
    return ()=>{
      watch?.disconnect()
      stopped=true
      waits.forEach(clearTimeout)
      screen.removeEventListener('pointerdown',reveal)
      window.removeEventListener('wheel',reveal)
      window.removeEventListener('keydown',reveal)
    }
  },[])
  return ready
}

export function Occupation({ready}){
  const [text,setText]=useState(()=>reduceMotion().matches?roles[0]:'')
  const line=useRef(null)
  useEffect(()=>{
    if(!ready)return
    const motion=reduceMotion()
    let i=0, length=0, reversing=false, timer, visible=true
    function type(){
      const word=roles[i]
      length+=reversing?-1:1
      setText(word.slice(0,length))
      let delay=reversing?37:78
      if(!length){i=(i+1)%roles.length;reversing=false;delay=180}
      else if(length===word.length){reversing=true;delay=2750}
      timer=setTimeout(type,delay)
    }
    function sync(){
      clearTimeout(timer)
      if(motion.matches){setText(roles[0]);return}
      if(!document.hidden&&visible)timer=setTimeout(type,85)
    }
    if(!window.IntersectionObserver){setText(roles[0]);return}
    const observer=new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting
      sync()
    })
    observer.observe(line.current)
    motion.addEventListener('change',sync)
    document.addEventListener('visibilitychange',sync)
    return ()=>{
      clearTimeout(timer)
      observer.disconnect()
      motion.removeEventListener('change',sync)
      document.removeEventListener('visibilitychange',sync)
    }
  },[ready])
  return <div className="role" ref={line}><span aria-hidden="true">{text}<i/></span><span className="sr-only">{roles.join(', ')}</span></div>
}

export function ThemeSwitch(){
  const [light,setLight]=useState(()=>document.documentElement.dataset.theme==='light')
  function apply(){
    const value=light?'dark':'light'
    document.documentElement.dataset.theme=value
    document.querySelector('meta[name="theme-color"]').content=light?'#080711':'#f9f8ff'
    try{localStorage.setItem('ks-theme',value)}catch{}
    setLight(!light)
  }
  return <button type="button" role="switch" aria-checked={light} aria-label="Light theme" title={'Switch to '+(light?'dark':'light')+' mode'} className="theme-toggle" onClick={apply}>
    <span className="knob"/><Moon/><Sun/>
  </button>
}
export function WhatsApp(){
  return <a href={whatsappLink('Hi Kevin, I visited your portfolio and would like to get in touch.')} className="whatsapp" target="_blank" rel="noopener noreferrer" aria-label="Contact Kevin on WhatsApp">
    <span>Chat on WhatsApp</span><i className="wa-icon"/>
  </a>
}

export function Portrait(){
  return <div className="portrait-stage" onPointerMove={reflect} onPointerLeave={resetLight} onPointerCancel={resetLight}>
    <div className="halo-field" aria-hidden="true"><i/><i/></div>
    <div className="aura"/>
    <div className="satellite" aria-hidden="true">
      <svg viewBox="0 0 600 600" fill="none">
        <circle cx="300" cy="300" r="286" stroke="currentColor" opacity=".36"/>
        <circle cx="300" cy="300" r="274" stroke="currentColor" opacity=".65" strokeWidth="3" strokeDasharray="1 9"/>
        <circle cx="300" cy="300" r="286" stroke="currentColor" strokeWidth="2.8" strokeDasharray="219 130 51 225 102 34 79 199 210 59 12 155 176 160" strokeLinecap="round"/>
        <circle cx="300" cy="14" r="6" fill="currentColor"/>
        <circle cx="300" cy="586" r="4" fill="currentColor"/>
        <circle cx="14" cy="300" r="4" fill="currentColor"/>
      </svg>
    </div>
    <div className="portrait-edge">
      <div className="photo">
        <img id="portrait" src="/kevin-shehan.webp" width="1365" height="1548" fetchPriority="high" alt="Kevin Shehan standing in front of a grey Land Rover"/>
      </div>
    </div>
    <a href="#projects" aria-label="Explore software projects" title="Projects" className="floatkey code"><CodeXml strokeWidth={2.4}/></a>
    <a className="floatkey youtube" aria-label="Kevic ICT Academy on YouTube" title="Kevic ICT Academy" href={channel} target="_blank" rel="noopener noreferrer"><Tube/></a>
    <a className="floatkey net" aria-label="Explore network administration" title="Network administration" href="#networks" onClick={()=>window.dispatchEvent(new Event('opennetworks'))}><Network/></a>
  </div>
}
