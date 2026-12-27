import React, {useRef,useEffect,useState} from 'react'
import { Rotate3d, Maximize, Minimize, RotateCcw, Lightbulb } from 'lucide-react'

const angle0=-.495, tilt0=.425
const still=n=>'/spin/'+n+'.webp'

function useOrbit(canvasRef,imgRef){
  const actions=useRef({})
  useEffect(()=>{
    const canvas=canvasRef.current, poster=imgRef.current
    let scene,pending=false,stopped=false, frame=0, ice=false, pointer, a=angle0, tilt=tilt0, preload=false
    let images=[]
    function paint(){
      frame=0
      if(stopped)return
      if(scene){
        scene.draw(a,tilt,ice)
        canvas.style.opacity='1'
        poster.style.visibility='hidden'
      }else{
        const n=((Math.round((a-angle0)*24/Math.PI)%48)+48)%48
        if(poster.getAttribute('src')!==still(n))poster.src=still(n)
      }
    }
    const render=()=>{if(!frame)frame=requestAnimationFrame(paint)}
    function loadFallback(){
      if(scene||preload||pending)return
      preload=true
      for(let i=1;i<48;i++){
        const im=new Image()
        im.src=still(i)
        images.push(im)
      }
    }
    function lost(e){
      e.preventDefault()
      canvas.style.opacity='0'
      poster.style.visibility='visible'
      scene?.dispose()
      scene=null
      render()
    }
    canvas.addEventListener('webglcontextlost',lost)
    const context=canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'low-power'})
    if(context){
      pending=true
      import('./renderer.js').then(m=>m.initScene(canvas,context)).then(view=>{
        if(stopped){view.dispose();return}
        scene=view
        render()
      }).catch(()=>{poster.style.visibility='visible'}).finally(()=>{pending=false})
    }
    const resize=new ResizeObserver(render)
    resize.observe(canvas)
    const nudge=(x,y)=>{
      a+=x
      tilt=Math.max(.064,Math.min(1.16,tilt+y))
      render()
    }
    actions.current={
      down(e){
        if(e.button!==0||pointer)return
        loadFallback()
        e.currentTarget.setPointerCapture(e.pointerId)
        pointer={x:e.clientX,y:e.clientY,id:e.pointerId}
      },
      move(e){
        if(pointer?.id!==e.pointerId)return
        let scale=4.35/canvas.clientWidth
        nudge((pointer.x-e.clientX)*scale,(e.clientY-pointer.y)*scale*.5)
        pointer.x=e.clientX
        pointer.y=e.clientY
      },
      end(e){if(pointer?.id===e.pointerId)pointer=undefined},
      key(e){
        const d=Math.PI/24
        let pair={ArrowLeft:[-d,0],ArrowRight:[d,0],ArrowUp:[0,d/2],ArrowDown:[0,-d/2]}[e.key]
        if(pair){e.preventDefault();loadFallback();nudge(...pair)}
        if(e.key==='Home'){e.preventDefault();a=angle0;tilt=tilt0;render()}
      },
      lights(cool){ice=cool;render()},
      reset(){a=angle0;tilt=tilt0;render()}
    }
    return ()=>{
      stopped=true
      resize.disconnect()
      cancelAnimationFrame(frame)
      canvas.removeEventListener('webglcontextlost',lost)
      scene?.dispose()
      images=[]
    }
  },[])
  return actions
}
export function Desk(){
  const canvas=useRef(),poster=useRef(),fullBtn=useRef(),holder=useRef()
  const orbit=useOrbit(canvas,poster)
  const [big,expand]=useState(false)
  const [ice,setIce]=useState(false)
  useEffect(()=>{
    if(!big)return
    const key=e=>{
      if(e.key==='Escape')expand(false)
      if(e.key==='Tab'){
        const controls=[...holder.current.querySelectorAll('[tabindex="0"], button')]
        const i=controls.indexOf(document.activeElement)
        controls[(i+(e.shiftKey?-1:1)+controls.length)%controls.length].focus()
        e.preventDefault()
      }
    }
    document.addEventListener('keydown',key)
    document.body.style.overflow='hidden'
    fullBtn.current.focus({preventScroll:true})
    return ()=>{document.removeEventListener('keydown',key);document.body.style.overflow=''}
  },[big])
  return <div className={'studio'+(big?' expanded':'')+(ice?' ice':'')} ref={holder} role={big?'dialog':undefined} aria-modal={big||undefined} aria-label={big?'Explore Kevin’s workstation':undefined}>
    <div className="model">
      <div className="shadow"/>
      <div className="orbit" role="group" tabIndex={0} aria-label="3D workstation. Drag or use the left and right arrow keys to rotate. Home resets the view."
        onPointerDown={e=>orbit.current.down(e)} onPointerMove={e=>orbit.current.move(e)} onPointerUp={e=>orbit.current.end(e)}
        onPointerCancel={e=>orbit.current.end(e)} onLostPointerCapture={e=>orbit.current.end(e)}
        onKeyDown={e=>orbit.current.key(e)}>
        <img src={still(0)} ref={poster} decoding="async" alt="Kevin’s workstation with a sunset wallpaper, a portrait coding monitor and an illuminated PC"/>
        <canvas aria-hidden="true" ref={canvas}/>
      </div>
    </div>
    <div className="tools">
      <span><Rotate3d size={19}/>Drag to rotate</span>
      <button type="button" className="lighting" aria-label="Ice blue lighting" aria-pressed={ice}
        title={ice?'Use violet lighting':'Use ice blue lighting'} onClick={()=>{orbit.current.lights(!ice);setIce(!ice)}}><Lightbulb/></button>
      <button type="button" title="Reset view" onClick={()=>orbit.current.reset()} aria-label="Reset view"><RotateCcw/></button>
      <button type="button" title={big?'Close expanded view':'Expand 3D view'} ref={fullBtn} onClick={()=>expand(!big)} aria-label={big?'Close expanded view':'Expand 3D view'}>{big?<Minimize/>:<Maximize/>}</button>
    </div>
  </div>
}
