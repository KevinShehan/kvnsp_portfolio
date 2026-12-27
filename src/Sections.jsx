import React, {useState,useEffect,useRef,lazy,Suspense} from 'react'
import {Network,Server,CodeXml,MessageSquareQuote,Plus,X,Quote,Boxes} from 'lucide-react'
import {stacks, testimonials, whatsappLink} from './profile'

const Workstation=lazy(()=>import('./Desk.jsx').then(m=>({default:m.Desk})))

function Mark({logo}){
  if(logo==='network')return <Network/>
  if(logo==='server')return <Server/>
  if(logo==='vscode')return <CodeXml/>
  if(logo==='windows')return <svg viewBox="0 0 24 24" fill="currentColor"><path d="M1 1h10.25v10.25H1zm11.75 0H23v10.25H12.75zM1 12.75h10.25V23H1zm11.75 0H23V23H12.75z"/></svg>
  return <i className="brand-icon" style={{'--mark':'url(/marks/'+logo+'.svg)'}}/>
}
function Scene(){
  const area=useRef()
  const [near,setNear]=useState(false)
  useEffect(()=>{
    if(!window.IntersectionObserver){setNear(true);return}
    const watch=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting){setNear(true);watch.disconnect()}
    },{rootMargin:'340px 0px'})
    watch.observe(area.current)
    return ()=>watch.disconnect()
  },[])
  const placeholder=<div className="desk-poster"><img loading="lazy" alt="3D workstation" src="/spin/0.webp"/></div>
  return <div className="desk-area" ref={area}>
    {near?<Suspense fallback={placeholder}><Workstation/></Suspense>:<div className="desk-poster" aria-hidden="true"/>}
  </div>
}

export function Stack(){
  const [group,setGroup]=useState('Development')
  return <section className="block stack" id="stack">
    <div className="wrap stack-layout">
      <div className="stack-copy">
        <div className="eyebrow"><Boxes/> Workspace</div>
        <h2>Stack &amp; tools<span>.</span></h2>
        <div className="choices" role="group" aria-label="Technology categories">
          {Object.keys(stacks).map(name=><button key={name} aria-pressed={group===name} onClick={()=>setGroup(name)}>{name}</button>)}
        </div>
        <ul className="toolkit" aria-live="polite">
          {stacks[group].map(([name,info,logo,color])=><li key={name}>
            <div aria-hidden="true" className="tech-icon" style={{'--brand':color}}><Mark logo={logo}/></div>
            <div><strong>{name}</strong><small>{info}</small></div>
          </li>)}
        </ul>
      </div>
      <Scene/>
    </div>
  </section>
}

function Invite(){
  const dialog=useRef()
  const [body,write]=useState('')
  const [name,sign]=useState('')
  const [permission,allow]=useState(false)
  const message=['Hi Kevin, here’s my feedback.', body.trim(), name.trim(),
    permission?'You can publish this quote and my name in your portfolio.':'Please keep this feedback private.'].join('\n\n')
  const valid=!!name.trim()&&!!body.trim()
  return <>
    <button className="btn primary" onClick={()=>dialog.current.showModal()}><Plus/>Leave a testimonial</button>
    <dialog className="feedback" aria-labelledby="feedback-title" ref={dialog} onClick={e=>{if(e.target===dialog.currentTarget)e.currentTarget.close()}}>
      <div className="feedback-inner">
        <button aria-label="Close feedback" onClick={()=>dialog.current.close()} className="close-feedback"><X/></button>
        <h3 id="feedback-title">Share your experience</h3>
        <label htmlFor="signature">Your name</label>
        <input id="signature" maxLength={70} value={name} onChange={e=>sign(e.target.value)} autoComplete="name" required/>
        <label htmlFor="feedback-text">What did we work on together?</label>
        <textarea id="feedback-text" value={body} maxLength={480} rows={4} required onChange={e=>write(e.target.value)} placeholder="What was the challenge, and how did the work help?"/>
        <label className="permission"><input type="checkbox" checked={permission} onChange={e=>allow(e.target.checked)}/>Kevin may publish my name and feedback on this portfolio.</label>
        <p>You’ll review the message in WhatsApp before sending it. Nothing is posted automatically.</p>
        <a className="btn primary" aria-disabled={!valid} role="link" href={valid?whatsappLink(message):undefined} target="_blank" rel="noopener noreferrer"><i className="wa-icon"/>Continue to WhatsApp</a>
      </div>
    </dialog>
  </>
}

export function Testimonials(){
  const [selected,setSelected]=useState(0)
  const current=testimonials[selected]
  return <section id="testimonials" className="block testimonials">
    <div className="wrap review-layout">
      <div className="review-copy">
        <div className="eyebrow"><MessageSquareQuote/> Testimonials</div>
        <h2>{current?'In their words':'Worked with me?'}{current&&<span>.</span>}</h2>
        {!current&&<p>If I helped you set up a network, solve an IT issue, or build software, I’d love to hear how it worked out.</p>}
        <Invite/>
      </div>
      {current?<div className="quotes">
        <figure aria-live="polite" key={selected}><Quote aria-hidden="true"/><blockquote>{current.quote}</blockquote>
          <figcaption>{current.name}{current.role&&<small>{current.role}</small>}</figcaption>
        </figure>
        {testimonials.length>1&&<div className="quote-index">{testimonials.map((item,i)=><button key={i} onClick={()=>setSelected(i)} aria-label={'Testimonial from '+item.name} aria-pressed={i===selected}><i/></button>)}</div>}
      </div>:<div className="quote-art" aria-hidden="true"><div><Quote/></div></div>}
    </div>
  </section>
}
