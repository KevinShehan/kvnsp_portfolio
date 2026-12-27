import * as scene from '../src/workstation.js'
import * as shaders from '../src/lighting.js'
import fs from 'node:fs'
const {vertices,indices}=scene.makeWorkstation()
const folder='/tmp/kevin3d/'
fs.mkdirSync(folder,{recursive:true})
fs.writeFileSync(folder+'vertices',Buffer.from(vertices.buffer))
fs.writeFileSync(folder+'indices',Buffer.from(indices.buffer))
console.log('Triangles',indices.length/3)
let cameras=Array.from({length:48},(_,i)=>{
  const c=scene.makeCamera(scene.defaultAngle+Math.PI*i/24)
  return [c.projectionMatrix.toArray(), c.matrixWorldInverse.toArray(), c.position.toArray()]
})
fs.writeFileSync(folder+'state.json',JSON.stringify({cameras,shaders,textures:scene.textures}))

