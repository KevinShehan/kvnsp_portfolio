// Keep pointer lighting out of React state. The hit target never rotates.
const pending = new WeakMap()
const fields = ['--turn-x','--turn-y','--light-x','--light-y']
export function reflect(event) {
  if(event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const {currentTarget: el, clientX, clientY}=event
  cancelAnimationFrame(pending.get(el))
  pending.set(el,requestAnimationFrame(()=>{
    pending.delete(el)
    const {left,top,width,height}=el.getBoundingClientRect()
    const x=(clientX-left)/width, y=(clientY-top)/height
    const values=[(0.5-y)*9+'deg', (x-0.5)*12+'deg', x*100+'%', y*100+'%']
    fields.forEach((key,i)=>el.style.setProperty(key,values[i]))
  }))
}
export function resetLight(event) {
  const el=event.currentTarget
  cancelAnimationFrame(pending.get(el))
  pending.delete(el)
  fields.forEach(key=>el.style.removeProperty(key))
}
