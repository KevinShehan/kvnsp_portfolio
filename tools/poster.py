# Offline rendering of the same geometry and shaders for browsers without WebGL.
from pathlib import Path
import json,sys,moderngl as mg
from PIL import Image
import numpy as np
f=Path('/tmp/kevin3d')
data=json.loads((f/'state.json').read_text())
s=data['shaders']
ctx=mg.create_standalone_context(backend='egl')
def compile_shader(vert,frag):
    v='#version 330\n'+s[vert].replace('attribute','in').replace('varying','out')
    p='#version 330\nout vec4 outputColor;\n'+s[frag].replace('varying','in').replace('texture2D','texture').replace('gl_FragColor','outputColor')
    return ctx.program(vertex_shader=v, fragment_shader=p)
def floats(p,k,v):
    p[k].write(np.array(v,'f4').tobytes())
p=compile_shader('vertexShader','fragmentShader')
p1=compile_shader('flatShader','pass1')
p2=compile_shader('flatShader','pass2')
vao=ctx.vertex_array(p,[(ctx.buffer((f/'vertices').read_bytes()),'3f 3f 2f 4f','position','normal','uv','paint')],ctx.buffer((f/'indices').read_bytes()))
quad=ctx.buffer(np.array([[-1,-1,0,0,0],[1,-1,0,1,0],[-1,1,0,0,1],[1,1,0,1,1]],'f4').tobytes())
v1,v2=[ctx.vertex_array(pr,[(quad,'3f 2f','position','uv')]) for pr in [p1,p2]]
surfaces=[]
for i,name in enumerate(data['textures']):
    im=Image.open('public/'+name+'.webp').convert('RGB').transpose(Image.Transpose.FLIP_TOP_BOTTOM)
    tex=ctx.texture(im.size,3,im.tobytes())
    tex.build_mipmaps()
    tex.use(i)
    surfaces.append(tex)
    p['matPad' if name=='mat' else name].value=i
p1['original'].value=5
p2['original'].value=5
p2['blurred'].value=6
for idx in range(int(sys.argv[1]),int(sys.argv[2])):
    path=Path('public/spin')
    path.mkdir(exist_ok=True)
    w=1500 if idx==0 else 800
    h=round(w*.84)
    size=(w*2,h*2)
    a=ctx.texture(size,4)
    a.use(5)
    b=ctx.texture((w//2,h//2),4)
    b.use(6)
    fb=ctx.framebuffer([a],ctx.depth_renderbuffer(size))
    fb1=ctx.framebuffer([b])
    fb2=ctx.simple_framebuffer(size,components=4)
    cam=data['cameras'][idx]
    for name,val in zip(['projectionMatrix','viewMatrix','cameraPosition'],cam):
        floats(p,name,val)
    fb.use()
    fb.clear(0,0,0,0,depth=1)
    ctx.enable(mg.DEPTH_TEST)
    vao.render()
    ctx.disable(mg.DEPTH_TEST)
    fb1.use()
    v1.render(mg.TRIANGLE_STRIP)
    fb2.use()
    v2.render(mg.TRIANGLE_STRIP)
    # Read back linear coverage as premultiplied colour.
    pix=np.frombuffer(fb2.read(components=4),np.uint8).reshape(h,2,w,2,4).mean(axis=(1,3))
    pix[:,:,:3]*=255./np.maximum(1,pix[:,:,3:4])
    result=Image.fromarray(np.clip(pix[::-1],0,255).astype('uint8'))
    result.save(path/(str(idx)+'.webp'),quality=96 if idx==0 else 84)
    for obj in [fb,fb1,fb2,a,b]:obj.release()
    print(idx,flush=True)
