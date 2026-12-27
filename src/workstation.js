import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

export const defaultAngle = -.495
export const defaultTilt = .425
export const textures=['dusk', 'editor', 'mat', 'cooling']

// All measurements are in a single local coordinate space. The desktop is y = 0.
export function makeWorkstation(){
  const out=[], ind=[]
  const pi=Math.PI, q=pi/2
  let frame=new T.Matrix4()
  const pose=([x,y,z],[a=0,b=0,c=0]=[])=>new T.Matrix4().makeRotationFromEuler(new T.Euler(a,b,c,'YXZ')).setPosition(x,y,z)
  function local(pos,rot,fn){let old=frame;frame=frame.clone().multiply(pose(pos,rot));fn();frame=old}
  function push(geo,pos,col,mode=0,rot){
    const trans=frame.clone().multiply(pose(pos,rot))
    geo.applyMatrix4(trans)
    const {position:p,normal:n,uv}=geo.attributes,offset=out.length/12
    const c=new T.Color(col).convertLinearToSRGB()
    for(let j=0;j<p.count;j++)out.push(p.getX(j),p.getY(j),p.getZ(j),n.getX(j),n.getY(j),n.getZ(j),uv.getX(j),uv.getY(j),c.r,c.g,c.b,mode)
    if(geo.index){for(const k of geo.index.array)ind.push(offset+k)}
    else for(let j=0;j<p.count;j++)ind.push(offset+j)
    geo.dispose()
  }
  const box=(x,y,z,w,h,d,col,r=0,m=0,rot)=>push(r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d),[x,y,z],col,m,rot)
  const led=(x,y,z,w,h,d,col,r=0,rot)=>box(x,y,z,w,h,d,col,r,1,rot)
  const bar=(x,y,z,rt,rb,h,col,rot,m,seg=32)=>push(new T.CylinderGeometry(rt,rb,h,seg),[x,y,z],col,m,rot)
  const ball=(x,y,z,w,h,d,col,rot,m)=>push(new T.SphereGeometry(1,24,16).scale(w,h,d),[x,y,z],col,m,rot)
  const panel=(x,y,z,w,h,mode,rot)=>push(new T.PlaneGeometry(w,h),[x,y,z],0xffffff,mode,rot)
  const ring=(x,y,z,r,t,col,rot,m,arc=2*pi)=>push(new T.TorusGeometry(r,t,8,48,arc),[x,y,z],col,m,rot)
  function cord(pts,r,col,m=0){push(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v))),30,r,8),[0,0,0],col,m)}
  const coal=0x161420,dark=0x282436,edge=0x393449,caseColor=0x211f31,silver=0x88849e,black=0x0b0a12,white=0xeeeaff
  const pink=0xff51ea,mauve=0xb969ff,blue=0x6ddfff,ice=0xddd1ff
  // Chamfered top with a continuous light strip, legs and bracing
  box(0,-.114,0,9.55,.235,4.28,dark,.094,2)
  box(0,-.245,0,9.47,.068,4.20,0x543677,.033)
  led(0,-.248,0,9.51,.042,4.24,0xab5cff,.019)
  box(0,-.329,0,9.39,.135,4.14,coal,.06)
  box(0,-.51,-.45,7.97,.34,.74,coal,.06)
  box(0,-.83,-1.46,7.93,.37,.22,dark,.03)
  for(const s of [-1,1])local([s*3.64,-.4,0],[],()=>{
    box(0,-.1,0,.66,.22,3.46,dark,.06)
    box(0,-.82,-.1,.46,1.45,.76,edge,.05)
    box(0,-1.85,-.1,.56,1.68,.88,caseColor,.055)
    box(0,-1.09,-.1,.6,.16,.925,coal,.025)
    led(0,-1.18,-.1,.564,.028,.89,0x924def,.012)
    box(0,-1.96,.343,.245,1.17,.012,coal)
    led(0,-1.89,.361,.034,.89,.01,0x974cf8)
    box(0,-2.69,0,.73,.28,3.58,caseColor,.115)
    box(0,-2.796,0,.685,.09,3.46,coal,.043)
    led(0,-2.73,1.793,.47,.044,.01,0xb789ff)
    for(let z of [-1.46,1.46])bar(0,-2.89,z,.237,.237,.144,black)
  })
  for (let j=0;j<4;j++)cord([[-3.57,-1-j*.13,-1.58],[-3.34,-1.52-j*.16,-1.63],[-2,-1.77+j*.13,-1.74],[.1,-.82,-1.52],[2.25,-1.26-j*.16,-1.73],[3.5,-.57,-1.41]],.026,black)
  // Matte display enclosures, panel gaps, VESA plates and rear ventilation
  function monitor(x,y,z,w,h,angle,mode){
    local([x,0,z],[0,angle],()=>{
      box(0,.07,.01,w*.41,.14,.89,coal,.065)
      led(0,.086,.452,w*.32,.018,.005,mauve)
      box(0,y*.47,-.18,.275,y,.27,edge,.044)
      box(0,y,-.22,w*.58,h*.72,.25,dark,.115)
      box(0,y,-.362,.555,.52,.13,coal,.038)
      for(let k=-6;k<=6;k++) box(k*w*.042,y+.68,-.348,w*.015,.175,.015,coal)
      box(0,y,-.02,w+.22,h+.256,.229,caseColor,.08)
      box(0,y,.087,w+.155,h+.212,.052,black,.024)
      panel(0,y+.028,.115,w,h,mode)
      box(0,y-h*.5-.063,.119,w+.146,.115,.027,coal,.01)
      led(w*.468,y-h*.5-.064,.136,.04,.018,.005,blue)
      box(0,y-h*.5-.063,.135,.16,.022,.005,silver)
      cord([[.06,y,-.37],[.23,.36,-.39],[.38,.085,-.332],[.43,.034,-.7]],.029,black)
    })
  }
  monitor(-.19,2.105,-1.28,4.265,2.40,-.085,3)
  monitor(-3.46,1.885,-.88,1.523,2.615,.415,4)
  // Tower with open side, 3 intake fans, cooling loop, RAM and graphics card
  local([3.445,0,-.442],[],()=>{
    for(let x of [-.694,.694])for(let z of [-1.19,1.19])box(x,.103,z,.29,.21,.36,black,.035)
    box(.094,1.79,0,1.653,3.27,2.96,coal,.08)
    box(-.745,1.84,0,.025,2.98,2.745,0x100d23)
    for(let z of [-1.424,1.421])box(0,1.786,z,1.89,3.18,.155,dark,.03)
    box(0,.37,0,1.892,.48,2.978,caseColor,.042)
    box(0,3.361,0,1.893,.18,2.978,dark,.06)
    for(let i=-5;i<=5;i++)box(i*.118,3.458,-.108,.061,.021,2.25,coal,.01)
    bar(.59,3.46,1.258,.087,.087,.022,ice,[],1)
    for(let i=0;i<3;i++)box(.26-i*.202,3.462,1.26,.123,.017,.052,black)
    box(0,1.82,1.524,1.858,3.247,.138,coal,.058)
    box(.093,1.823,1.604,1.51,3.076,.033,black,.016)
    function fan(x,y,z,r){
      bar(x,y,z,r*1.04,r*1.04,.074,coal,[q])
      push(new T.CircleGeometry(r,56),[x,y,z+.04],white,6)
    }
    for(let i=0;i<3;i++)fan(.068,.874+i*.947,1.64,.502)
    led(-.73,1.839,1.608,.045,2.946,.014,0xd294ff)
    for(let i=0;i<9;i++)box(.741,.59+i*.304,1.658,.029,.166,.034,dark,.01)
    local([-.771,1.902,0],[0,-q],()=>{
      box(0,0,0,2.565,2.58,.05,0x21152f)
      for(let i=0;i<8;i++)box(i*.29-1.1,-.134,.033,.02,2.12,.05,0x553977)
      fan(-.778,.748,.084,.475)
      for(let j=0;j<3;j++)led(.472+j*.169,.484,.108,.075,1.025,.067,j===2?blue:pink,.028)
      for(let j=0;j<2;j++)cord([[-.091,.194,.134],[.245,-.04,.19],[1.11,.174+j*.138,.116],[.914,1.4,.13]],.035,edge)
      bar(-.164,.294,.11,.295,.295,.133,coal,[q])
      ring(-.164,.294,.182,.214,.026,ice,[],1)
      box(-.141,-.467,.113,2.063,.351,.171,edge,.022)
      for(let i=0;i<17;i++)box(-1.056+i*.104,-.515,.206,.05,.153,.013,coal)
      led(-.179,-.334,.21,1.912,.049,.017,pink)
      for(let i=0;i<4;i++)box(.34+i*.215,-1.363,.184,.102,.126,.016,coal)
      led(0,1.334,.183,2.679,.035,.037,0xbc66ff)
      led(0,-1.275,.18,2.72,.028,.018,0x8446ff)
      for(let x of [-1.38,1.38]) for(let y of [-1.53,1.41])bar(x,y,.19,.036,.036,.02,silver,[q])
    })
  })
  // Speakers
  for(let s of [-1,1])local([s*2.21-.1,0,-.532],[0,-s*.198],()=>{
    box(0,.503,0,.545,.966,.51,caseColor,.079)
    for(const [y,r] of [[.349,.223],[.752,.121]]){
      bar(0,y,.257,r,r,.04,black,[q])
      ring(0,y,.281,r*.86,.015,y>.5?silver:mauve,[],y>.5?0:1)
      ball(0,y,.282,r*.458,r*.458,.05,edge)
    }
  })
  // Oversized desk pad
  led(-.32,.021,.99,5.398,.034,1.906,0xc65cff,.017)
  box(-.32,.045,.99,5.39,.025,1.9,coal,.01)
  panel(-.32,.06,.99,5.37,1.878,5,[-q])
  // Keyboard with a chromatic light bed under the individual keycaps
  local([-.748,.135,.952],[-.075,-.032],()=>{
    box(0,-.006,0,3.04,.137,1.057,dark,.038)
    for(let j=0;j<5;j++){
      let a=-1.427
      const row=[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1.35,1,1,1,1,1,1,1,1,1,1,1,1,1.65,1],[1.7,1,1,1,1,1,1,1,1,1,1,1,2.3,1],[2,1,1,1,1,1,1,1,1,1,1,1,2,1],[1,1,1,6,1,1,1,1,1,1,1]][j]
      for(let k of row){
        let w=.178*k,x=a+w/2,z=-.391+j*.195
        const clr=new T.Color().setHSL(.528+(x+1.45)*.135,.98,.708,T.SRGBColorSpace)
        led(x,.082,z,w-.005,.07,.19,clr)
        box(x,.141,z,w-.027,.08,.156,k===1?edge:dark)
        led(x,.183,z,k===6?.57:.046,.005,.018,clr)
        a+=w
      }
    }
  })
  local([1.505,.065,1.056],[0,-.178],()=>{
    ball(0,.127,0,.27,.174,.41,caseColor)
    ball(0,.091,0,.262,.081,.403,mauve,[],1)
    box(0,.271,-.112,.025,.042,.28,black,.012)
    bar(0,.303,-.102,.072,.072,.047,mauve,[0,0,q],1)
  })
  cord([[1.505,.132,.7],[1.646,.072,.35],[1.371,.047,.077],[.96,.044,-.446],[.624,.069,-1.06]],.018,black)
  // Ceramic planter, angled pointed leaves
  local([-4.055,0,.493],[],()=>{
    bar(0,.36,0,.39,.296,.661,0x787992,[],0,12)
    bar(0,.677,0,.406,.392,.083,0x949392,[],0,12)
    bar(0,.724,0,.364,.364,.022,0x231632)
    for(let i=0;i<25;i++){
      let t=i*2.399,r=.028+i*.01,h=.635+.223*Math.cos(i*64)-i*.012
      let shape= new T.SphereGeometry(1,7,9)
      let p=shape.attributes.position
      for(let k=0;k<p.count;k++){
        const y=(p.getY(k)+1)*.5
        p.setXYZ(k,p.getX(k)*.119*(1.14-y*.62),y*h,p.getZ(k)*.051+(y*y*1.844+y*.37)*r)
      }
      shape.computeVertexNormals()
      push(shape,[0,.679,0],[0x269876,0x41d9ac,0x219e96,0x78efc5,0x32b69e][i%5],0,[0,t])
    }
  })
  // Coffee and headphones
  local([-3.456,0,1.491],[],()=>{
    bar(0,.326,0,.29,.243,.586,0x2b2438)
    ring(0,.623,0,.269,.023,silver,[q])
    bar(0,.622,0,.253,.253,.011,0x130510)
    ring(-.262,.336,0,.166,.043,edge)
    box(0,.332,.277,.119,.19,.014,ice,0,1)
  })
  local([-2.798,-.559,2.245],[0,-.195],()=>{
    box(0,.132,-.07,.108,.12,.654,coal,.029)
    ring(0,-.464,.125,.63,.068,dark,[],0,pi)
    ring(0,-.426,.125,.53,.074,coal,[],0,pi)
    ring(0,-.464,.189,.644,.015,mauve,[],1,pi)
    for (let s of [-1,1])local([s*.549,-.621,.125],[0,-.478*s,-.213*s],()=>{
      ball(-s*.131,0,0,.167,.418,.353,black)
      bar(s*.035,0,0,.361,.361,.19,dark,[0,0,q])
      ring(s*.14,0,0,.294,.029,0xce72ff,[0,q],1)
      bar(s*.147,0,0,.262,.262,.065,caseColor,[0,0,q])
      box(s*.182,0,0,.01,.122,.053,ice)
    })
  })
  return { vertices:new Float32Array(out), indices:new Uint32Array(ind) }
}

export function makeCamera(angle=defaultAngle,tilt=defaultTilt,width=11.58){
  const x=Math.abs(Math.sin(angle)),z=Math.abs(Math.cos(angle))
  const top=3.52*Math.cos(tilt)+(4.42*x+1.98*z)*Math.sin(tilt)
  width=Math.max(width,top/.408)
  const h=width*.84
  const camera=new T.OrthographicCamera(-width/2,width/2,h/2,-h/2,.1,100)
  camera.position.setFromSphericalCoords(22,Math.PI/2-tilt,angle)
  camera.lookAt(0,0,0)
  camera.updateMatrixWorld()
  return camera
}
