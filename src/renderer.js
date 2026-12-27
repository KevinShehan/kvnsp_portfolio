import * as T from 'three'
import { makeCamera, makeWorkstation, textures } from './workstation'
import { vertexShader, fragmentShader, flatShader, pass1, pass2 } from './lighting'

export async function initScene(canvas, context) {
  const loader=new T.TextureLoader()
  const maps=await Promise.all(textures.map(key=>loader.loadAsync('/'+key+'.webp')))
  const renderer=new T.WebGLRenderer({context,canvas,alpha:true,premultipliedAlpha:true})
  renderer.setClearColor(0,0)
  const {vertices,indices}=makeWorkstation()
  const geo=new T.BufferGeometry()
  const data=new T.InterleavedBuffer(vertices,12)
  for (const [name,size,offset] of [['position',3,0],['normal',3,3],['uv',2,6],['paint',4,8]]){
    geo.setAttribute(name,new T.InterleavedBufferAttribute(data,size,offset))
  }
  geo.setIndex(new T.BufferAttribute(indices,1))
  const uniforms=Object.fromEntries(['dusk','editor','matPad','cooling'].map((n,i)=>[n,{value:maps[i]}]))
  uniforms.coolLight={value:0}
  const material=new T.RawShaderMaterial({vertexShader,fragmentShader,uniforms,side:T.DoubleSide})
  const scene=new T.Scene()
  scene.add(new T.Mesh(geo,material))
  const highDensity=window.devicePixelRatio>=1.8
  const orig=new T.WebGLRenderTarget(1,1,{samples:highDensity?0:4})
  const effect=new T.WebGLRenderTarget(1,1,{depthBuffer:false})
  const postUniforms={original:{value:orig.texture},blurred:{value:effect.texture}}
  const [fx1,fx2]=[pass1,pass2].map(frag=>new T.RawShaderMaterial({vertexShader:flatShader,fragmentShader:frag,uniforms:postUniforms,depthTest:false,depthWrite:false}))
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),fx1)
  const flatView=new T.OrthographicCamera(-1,1,1,-1,0,2)
  quad.frustumCulled=false
  let lastW
  return {
    draw(angle,tilt,ice=false){
      uniforms.coolLight.value=ice?1:0
      const w=Math.min(Math.ceil(canvas.clientWidth*Math.min(2,window.devicePixelRatio)),1650)
      if(!w)return
      if(w!==lastW){
        const h=Math.round(w*.84)
        renderer.setSize(w,h,false)
        orig.setSize(w,h)
        effect.setSize(Math.ceil(w/3),Math.ceil(h/3))
        lastW=w
      }
      renderer.setRenderTarget(orig)
      renderer.render(scene,makeCamera(angle,tilt))
      quad.material=fx1
      renderer.setRenderTarget(effect)
      renderer.render(quad,flatView)
      quad.material=fx2
      renderer.setRenderTarget(null)
      renderer.render(quad,flatView)
    },
    dispose(){
      for(const asset of [fx1,fx2,orig,effect,material,geo,quad.geometry,...maps])asset.dispose()
      renderer.dispose()
    }
  }
}
