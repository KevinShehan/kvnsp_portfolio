import React, {useState, useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {Layers, Terminal, MapPin, Server, Network, Braces, FlaskConical, Minus, Plus, Mouse, FileText, Boxes, RefreshCw, Monitor, CircleCheck, ShoppingCart, Database, HardDrive} from 'lucide-react'
import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/manrope'
import '@fontsource/ibm-plex-mono/latin-500.css'
import {Portrait, useIntro, Occupation} from './Identity'
import {Stack, Testimonials} from './Sections'
import {channel} from './profile'
import {Tube} from './Tube'
import './style.css'
import './portfolio.css'

import {PageControls} from './PageControls'
import {Academy} from './Academy'
import {reflect,resetLight} from './light'
import './responsive.css'

const expertise=[
  {id:'it',title:'IT Administration',icon:Server,description:'I set up Windows workstations and servers, deploy operating systems, and troubleshoot hardware and software issues.',tech:['Windows Server','WDS','Ubuntu']},
  {id:'networks',title:'Network Administration',icon:Network,description:'I configure DNS records, troubleshoot connectivity, and set up network boot so computers can install Windows over the local network.',tech:['DNS','Cloudflare','iPXE']},
  {id:'dev',title:'Software Development',icon:Braces,description:'I build web applications and desktop tools for everyday tasks like preparing quotes, tracking stock, and keeping an online shop up to date.',tech:['PHP','Laravel','C#','MySQL','React']},
  {id:'qa',title:'Quality Assurance',icon:FlaskConical,description:'I’m interested in moving into QA. My next goal is to turn repeatable checks on my web apps into automated browser tests.',tech:['Test cases','Selenium']}
]
const projects=[
  {name:'Quotation Manager', icon:FileText, category:'Business software', stack:['PHP','MVC','MySQL'],intro:'I built a quoting tool for a sales team to manage customer details, price items, and prepare quotes for printing.',body:'A salesperson can select a customer, set an expiry date, and add quantities, discounts and warranty terms. Role-based access separates sales, technical and admin tasks.',frame:1},
  {name:'Inventory & Billing', icon:Boxes, category:'Web application', stack:['Laravel','MySQL','Alpine.js','Chart.js'],intro:'I brought purchases, stock levels, and billing together for an animal feed business.',body:'The workflow follows stock from a supplier delivery through a sale or return. Cashiers can scan products and reprint bills, while administrators can review payments and outstanding customer balances.',frame:2},
  {name:'PrestaShop Sync', icon:RefreshCw, category:'Desktop integration', stack:['C#','WinForms','Access','PrestaShop API'],intro:'I built a Windows tool to connect product records in a legacy desktop database with a PrestaShop store.',body:'The tool reads a local copy of the source database. It lets a user match brands and categories, review product descriptions and images, and queue updates for the online catalogue.',frame:3}
]
function Clock(){
  const [time,set]=useState(new Date())
  useEffect(()=>{const i=setInterval(()=>set(new Date()),10000);return ()=>clearInterval(i)},[])
  return <div className="location"><MapPin/>Sri Lanka<span/>{time.toLocaleTimeString('en-US',{timeZone:'Asia/Colombo',hour:'2-digit',minute:'2-digit'})}</div>
}
function Stars(){
  let seed=2431
  const rand=()=> (seed=seed*16807%2147483647)/2147483647
  return <div className="stars" aria-hidden="true">{Array.from({length:108},(_,i)=>{
    const d=rand()**4*2.8+1.1
    return <i key={i} style={{left:rand()*100+'%',top:rand()*96+'%',width:d,height:d,opacity:.19+rand()*.7,animationDelay:(-10*rand())+'s'}}/>
  })}</div>
}
function Hero(){
  const ready=useIntro()
  return <section id="home" tabIndex={-1} className="hero">
    <div className="space"><Stars/><div className="grid-plane"/></div>
    <div className="wrap hero-layout">
      <div className="intro">
        <div className="hello"><Terminal strokeWidth={2.6}/> Hello, I’m</div>
        <h1>Kevin Shehan<span>.</span></h1>
        <Occupation ready={ready}/>
        <p>I keep networks running, build software for businesses, and share what I learn on YouTube.</p>
        <div className="actions">
          <a className="btn primary" href="#projects"><Layers/>View Projects</a>
          <a className="btn secondary" href={channel} target="_blank" rel="noopener noreferrer"><Tube/>Kevic ICT Academy</a>
        </div>
      </div>
      <Portrait/>
      <Clock/>
      <a className="scroll" href="#about"><Mouse size={19}/>Scroll to explore</a>
    </div>
  </section>
}
function About(){
  const [shown,show]=useState(0)
  useEffect(()=>{
    const sync=()=>{if(location.hash==='#networks'){show(1);document.getElementById('about').scrollIntoView()}}
    sync()
    window.addEventListener('hashchange',sync)
    window.addEventListener('opennetworks',sync)
    return ()=>{window.removeEventListener('hashchange',sync);window.removeEventListener('opennetworks',sync)}
  },[])
  return <section className="block about" id="about">
    <div className="wrap split">
      <div className="bio">
        <div className="eyebrow"><Terminal/> About me</div>
        <h2>What I do<span>.</span></h2>
        <p>I’m Kevin, a BIT graduate based in Sri Lanka. I manage the computers and networks people use at work and build tools for the tasks they do every day.</p>
        <p>Off the clock, I run Kevic ICT Academy on YouTube. Quality assurance is the next field I’d like to explore.</p>
      </div>
      <div className="accordion">
        {expertise.map(({id,title,icon:Icon,description,tech},i)=><div key={id} className={shown===i?'skill active':'skill'}>
          <button aria-expanded={shown===i} aria-controls={'detail-'+id} onClick={()=>show(shown===i?-1:i)}>
            <Icon/>{title}{i===3&&<small>Next</small>}{shown===i?<Minus/>:<Plus/>}
          </button>
          <div id={'detail-'+id} hidden={shown!==i}><p>{description}</p><div className="tags">{tech.map(t=><span key={t}>{t}</span>)}</div></div>
        </div>)}
      </div>
    </div>
  </section>
}
function Showcase({selected:p}){
  return <div className="showcase" onPointerMove={reflect} onPointerLeave={resetLight} onPointerCancel={resetLight} aria-hidden="true">
    <div className="app-frame" key={p.frame}>
      <div className="titlebar"><i/><i/><i/><span>Interface concept</span></div>
      <div className="mock-body">
        <div className="mock-title"><p.icon/>{p.name}</div>
        {p.frame===1?
          <><div className="mock-info">Quotation preview <span>Draft</span></div>
          <div className="mock-row"><span>Item</span><span>Qty</span><span>Warranty</span></div>
          <div className="mock-row"><span><Monitor/> Monitor</span><span>02</span><span>3 years</span></div>
          <div className="mock-row"><span><HardDrive/> SSD</span><span>01</span><span>2 years</span></div>
          <div className="mock-line"><FileText/> Ready to print</div></>:
          p.frame===2?<><div className="mock-info">Sales overview <span>Weekly</span></div>
          <div className="chart">{[36,54,44,69,72,58,91].map((h,i)=><i style={{height:h+'%'}} key={i}/>)}</div>
          <div className="mock-line"><ShoppingCart/> Sales &amp; returns</div></>:
          <><div className="sync-diagram"><div><Database/>Access</div><RefreshCw/><div><ShoppingCart/>PrestaShop</div></div>
          <div className="mock-line"><CircleCheck/> Product catalogue synced</div></>}
      </div>
    </div>
  </div>
}
function Projects(){
  const [i,pick]=useState(0),p=projects[i]
  return <section className="block projects" id="projects">
    <div className="wrap">
      <div className="eyebrow"><Terminal/> Projects</div>
      <h2>Selected work<span>.</span></h2>
      <div className="choices">{projects.map((item,n)=><button aria-pressed={n===i} key={item.name} onClick={()=>pick(n)}><item.icon/>{item.name}</button>)}</div>
      <div className="work split" aria-live="polite">
        <Showcase selected={p}/>
        <div className="summary">
          <div className="category">{p.category}</div>
          <h3>{p.name}</h3>
          <p>{p.intro}</p><p>{p.body}</p>
          <div className="tags">{p.stack.map(t=><span key={t}>{t}</span>)}</div>
        </div>
      </div>
    </div>
  </section>
}
function App(){
  return <>
    <PageControls/>
    <main><Hero/><About/><Stack/><Projects/><Testimonials/><Academy/></main>
    <footer><div className="wrap"><img src="/ks.svg" alt=""/><span>© {new Date().getFullYear()} Kevin Shehan</span><a href="/contact.html">Contact</a></div></footer>
  </>
}
createRoot(document.getElementById('root')).render(<App/>)
