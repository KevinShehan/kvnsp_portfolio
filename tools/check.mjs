import { readFileSync as read, statSync as stat } from 'node:fs'
import assert from 'node:assert/strict'
import { makeWorkstation, makeCamera, textures, defaultAngle } from '../src/workstation.js'
import { Vector3 } from 'three'
const {vertices,indices}=makeWorkstation()
assert(vertices.every(Number.isFinite))
assert(indices.every(i=>i<vertices.length/12))
for (let i=0;i<48;i++) {
  assert(stat('public/spin/'+i+'.webp').size>1000)
  const camera=makeCamera(defaultAngle+i*Math.PI/24)
  for(let j=0;j<vertices.length;j+=12){
    const point=new Vector3().fromArray(vertices,j).project(camera)
    assert(Math.abs(point.x)<=1&&Math.abs(point.y)<=1,'Clipped geometry at frame '+i)
  }
}
for(const name of textures)assert(stat('public/'+name+'.webp').size>500)
assert(read('public/Kevin-Shehan-Resume.pdf').toString('utf8',0,5)==='%PDF-')
console.log('Checked mesh bounds in 48 views, textures and résumé.')

import {channel,whatsappLink,whatsappNumber,roles,stacks,testimonials} from '../src/profile.js'
assert.equal(new URL(channel).hostname,'www.youtube.com')
assert(new URL(channel).pathname.startsWith('/@'))
const message='Testing contact URL & encoding.\nඅ #'
const contact=new URL(whatsappLink(message))
assert.equal(contact.origin,'https://wa.me')
assert.match(whatsappNumber,/^\d{8,15}$/)
assert.equal(contact.pathname,'/'+whatsappNumber)
assert.equal(contact.searchParams.get('text'),message)
assert(roles.every(r=>r.trim().length>0))
assert(stat('public/kevin-shehan.webp').size>1000)
for(const [, ,logo] of Object.values(stacks).flat()){
  if(!['windows','server','network','vscode'].includes(logo)) assert(stat('public/marks/'+logo+'.svg').size>40)
}
assert(stat('public/marks/whatsapp.svg').size>40)
for(const entry of testimonials)assert(entry.name.trim()&&entry.quote.trim())
console.log('Checked portrait, stack icons, titles, feedback data and contact links.')

import { lessons, watchLink } from '../src/profile.js'
assert(lessons.length>0)
assert.equal(new Set(lessons.map(v=>v.id)).size,lessons.length)
for(const {id,title,topic,duration} of lessons){
  assert.match(id,/^[a-zA-Z0-9_-]{11}$/)
  assert(title.trim() && topic.trim())
  assert.match(duration,/^(?:\d+:)?\d{1,2}:[0-5]\d$/)
  const watch=new URL(watchLink(id))
  assert.equal(watch.origin,'https://www.youtube.com')
  assert.equal(watch.searchParams.get('v'),id)
  const cover=read('public/videos/'+id+'.jpg')
  assert.equal(cover.readUInt16BE(0),0xffd8)
  assert.equal(cover.readUInt16BE(cover.length-2),0xffd9)
}
console.log('Checked '+lessons.length+' video links, thumbnail JPEG files and durations.')

import {validate} from '../src/validate.js'
for(const [field,value] of Object.entries({name:"Kevin",email:'tester@example.com',subject:'Support',message:'I need help with my network.'})){
  assert.equal(validate(field,value),'')
  assert.ok(validate(field,'  '))
}
for(const bad of ['x@','test@@domain.com','test@example.com\nBcc: x','bad..address@example.com']){
  assert.ok(validate('email',bad))
}
assert.ok(validate('message','too short'))
console.log('Contact field checks passed.')
