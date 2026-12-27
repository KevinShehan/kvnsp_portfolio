import React,{useState} from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowLeft,Mail,Send,CheckCircle2,LoaderCircle,ArrowUpRight} from 'lucide-react'
import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/manrope'
import '@fontsource/ibm-plex-mono/latin-500.css'
import {ThemeSwitch,WhatsApp} from './Identity'
import {fields,validate} from './validate'
import './style.css'
import './portfolio.css'
import './responsive.css'
import './contact.css'

const inbox='shperera.official@gmail.com'
const blank={name:'',email:'',subject:'',message:''}

function Contact(){
  const [data,set]=useState(blank),[seen,touch]=useState({}),[state,status]=useState('idle')
  const busy=state==='sending'
  const draft='mailto:'+inbox+'?subject='+encodeURIComponent(data.subject)+'&body='+encodeURIComponent(data.message+'\n\n'+data.name+'\n'+data.email)
  async function submit(event){
    event.preventDefault()
    if(busy)return
    const form=event.currentTarget
    const invalid=fields.find(([key])=>validate(key,data[key]))
    if(invalid){
      touch(Object.fromEntries(fields.map(([key])=>[key,true])))
      form.elements.namedItem(invalid[0]).focus()
      return
    }
    const payload=new FormData(form)
    status('sending')
    const controller=new AbortController()
    const timer=setTimeout(()=>controller.abort(),15000)
    try{
      const res=await fetch('/contact.php',{method:'POST',body:payload,signal:controller.signal})
      if(!res.headers.get('content-type')?.includes('application/json'))throw Error()
      const reply=await res.json()
      if(res.ok&&reply.ok===true){status('sent');set(blank);touch({})}
      else status(res.status===429?'limit':res.status===422?'invalid':'error')
    }catch{status('error')}finally{clearTimeout(timer)}
  }
  return <div className="contact-page">
    <div className="wrap contact-nav"><a href="/#home"><ArrowLeft/>Back to portfolio</a><ThemeSwitch/></div>
    <main className="wrap contact-main">
      <div className="contact-intro">
        <div className="mail-art"><Mail size={50}/></div>
        <div className="eyebrow">Contact</div>
        <h1>Get in touch<span>.</span></h1>
        <p>Need help with a network, a software project or an ICT lesson? Send me a message.</p>
        <a href={'mailto:'+inbox}>{inbox}<ArrowUpRight size={17}/></a>
      </div>
      {state==='sent'?<section className="contact-card thanks" role="status">
        <CheckCircle2 size={50}/><h2>Thank you<span>.</span></h2><p>Your message was accepted by the mail server.</p>
        <button className="btn primary" onClick={()=>status('idle')}>Send another message</button>
      </section>:<form className="contact-card" noValidate onSubmit={submit} aria-busy={busy}>
        <input hidden name="website" autoComplete="off" tabIndex={-1}/>
        {fields.map(([key,label,max,type,placeholder])=>{
          const error=seen[key]?validate(key,data[key]):''
          const Tag=type==='textarea'?'textarea':'input'
          return <div key={key} className={'field '+(error?'invalid':seen[key]?'valid':'')}>
            <label htmlFor={key}>{label}{seen[key]&&!error&&<CheckCircle2 size={17} aria-hidden/>}</label>
            <Tag id={key} name={key} type={Tag==='input'?type:undefined} rows={Tag==='textarea'?5:undefined}
              autoComplete={['name','email'].includes(key)?key:'off'} required maxLength={max} placeholder={placeholder}
              value={data[key]} readOnly={busy} aria-invalid={!!error} aria-describedby={key+'-hint'}
              onBlur={()=>touch(prev=>({...prev,[key]:true}))}
              onChange={e=>{set({...data,[key]:e.target.value});touch({...seen,[key]:true});status('idle')}}/>
            <div className="field-note"><span id={key+'-hint'} aria-live="polite">{error}</span>{key==='message'&&<small>{data[key].length}/{max}</small>}</div>
          </div>
        })}
        <button className="btn primary" disabled={busy}>{busy?<LoaderCircle className="spin"/>:<Send/>}{busy?'Sending…':'Send message'}</button>
        {['limit','invalid','error'].includes(state)&&<div role="alert" className="send-error">
          {state==='limit'?'Please wait a minute before trying again.':state==='invalid'?'Please check your details.':'Sending could not be confirmed. Your message is still here.'} <a href={draft}>Open in email app</a>
        </div>}
      </form>}
    </main>
    <div className="page-controls"><WhatsApp/></div>
  </div>
}
createRoot(document.getElementById('root')).render(<Contact/>)
