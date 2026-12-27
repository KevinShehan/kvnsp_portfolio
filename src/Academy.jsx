import React from 'react'
import {ArrowUpRight, Play} from 'lucide-react'
import {Tube} from './Tube'
import {channel, lessons, watchLink} from './profile'
import {reflect, resetLight} from './light'

export function Academy(){
  return <section className="block academy" id="youtube" aria-labelledby="academy-title">
    <div className="wrap">
      <div className="channel-head">
        <div>
          <div className="eyebrow"><Tube/>YouTube</div>
          <h2 id="academy-title">Kevic ICT Academy<span>.</span></h2>
          <p>Follow along as I configure routers, build a PC, and work through BIT exam questions.</p>
        </div>
        <a className="btn secondary" href={channel} target="_blank" rel="noopener noreferrer"><Tube/>Visit channel<ArrowUpRight/></a>
      </div>
      <ul className="lessons">
        {lessons.map(({id,title,topic,duration})=><li key={id}>
          <a className="lesson" href={watchLink(id)} target="_blank" rel="noopener noreferrer"
             aria-label={'Watch '+title+' on YouTube, '+duration}
             onPointerMove={reflect} onPointerLeave={resetLight} onPointerCancel={resetLight}>
            <div className="cover">
              <img src={'/videos/'+id+'.jpg'} width="1280" height="720" alt="" loading="lazy" decoding="async"/>
              <span className="duration">{duration}</span>
              <span className="play"><Play aria-hidden="true" fill="currentColor"/></span>
            </div>
            <div className="lesson-label"><span>{topic}</span><ArrowUpRight aria-hidden="true"/></div>
            <h3>{title}</h3>
          </a>
        </li>)}
      </ul>
    </div>
  </section>
}
