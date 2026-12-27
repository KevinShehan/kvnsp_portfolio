// Artwork for the emissive screens, cooling fans and desk pad
const {createCanvas}=require('@napi-rs/canvas'), fs=require('fs')
let seed=25
const rand=()=> (seed=seed*16807%2147483647)/2147483647
let c,g
const start=(w,h)=>{c=createCanvas(w,h);g=c.getContext('2d')}
const save=(key)=>fs.writeFileSync('public/'+key+'.webp',c.toBuffer('image/webp',95))
function fill(col,x=0,y=0,w=c.width,h=c.height){g.fillStyle=col;g.fillRect(x,y,w,h)}
function poly(col,pts){g.fillStyle=col;g.beginPath(); pts.forEach(p=>g.lineTo(...p));g.closePath();g.fill()}
function line(col,w,pts){g.strokeStyle=col;g.lineWidth=w;g.beginPath();pts.forEach(p=>g.lineTo(...p));g.stroke()}
function grad(y1,y2,...colors){let a=g.createLinearGradient(0,y1,0,y2);colors.forEach((col,i)=>a.addColorStop(i/(colors.length-1),col));return a}
function circle(x,y,r,col){g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function glow(x,y,r,col){let a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,col);a.addColorStop(1,col.slice(0,7)+'00');fill(a)}
start(1600,900)
fill(grad(0,635,'#1e115e','#5928b6','#b642ec','#ff5cbd','#ff9973'))
glow(934,443,480,'#ff6f6dbb')
for(let i=0;i<350;i++){circle(rand()*1600,rand()*470,rand()*2.1,'#fdf7ff99')}
for(let i=0;i<48;i++){
 let x=rand()*1600,y=rand()*300+130
 poly('#ffafda33',[[x,y],[x+rand()*340,y+2],[x+rand()*100,y+rand()*9]])
}
let sun=grad(161,550,'#fffbcc','#ffdb99','#ff976f','#ff51a1')
g.save();g.beginPath();g.arc(920,390,210,0,7);g.clip()
fill(sun,0,0,1600,350)
for(let i=0;i<10;i++)fill(sun,0,354+i*24,1600,20-i*1.5)
g.restore()
function range(peaks,shade,glint,base){
  const front=[]
  for(let i=1;i<peaks.length;i++){
   let [x,y]=peaks[i-1],[x2,y2]=peaks[i]
   for(let j=0;j<10;j++)front.push([x+(x2-x)*j/10,y+(y2-y)*j/10+rand()*16])
  }
  front.push(peaks.at(-1))
  poly(shade,[...front,[1600,900],[0,900]])
  for(let i=1;i<peaks.length;i++){
    let [x,y]=peaks[i-1],[x2,y2]=peaks[i];if((x<920)==(y>y2))continue
    let dx=x<920?1:-1
    let a=x<920?x:x2,b=x<920?y:y2
    poly(glint,[[a,b+12],[(x+x2)/2,(y+y2)/2+13],[a+dx*40,b+65],[a+dx*62,b+67],[a-dx*52,base],[a+dx*11,b+82],[a-dx*30,b+101]])
  }
}
range([[0,310],[258,382],[382,318],[500,417],[655,382],[810,466],[974,540],[1110,448],[1185,462],[1290,332],[1365,371],[1470,292],[1600,420]],grad(300,670,'#7333cf','#e566cf'),'#ff91d3aa',550)
range([[0,350],[170,229],[265,325],[313,309],[433,435],[521,405],[630,477],[735,465],[944,585],[1054,520],[1132,523],[1265,404],[1310,421],[1490,267],[1600,364]],grad(220,650,'#30148e','#9c3ae4'),'#dc61febb',590)
range([[0,288],[131,365],[194,339],[388,486],[478,470],[594,535],[722,544],[898,605],[1056,567],[1191,550],[1305,471],[1385,444],[1600,314]],grad(332,638,'#190862','#5a22aa'),'#9b46f0bb',580)
function forest(points,h,shade){
 poly(shade,[...points,[1600,900],[0,900]])
 for(let j=1;j<points.length;j++){
   let [x,y]=points[j-1],[x1,y1]=points[j]
   for(let a=x;a<x1;a+=rand()*7+3){
    let b=y+(y1-y)*(a-x)/(x1-x)+5,hh=(rand()*.93+.15)*h*(Math.abs(920-a)/880+.18)
    for(let i=0;i<4;i++){let w=hh*(.063+i*.023);poly(shade,[[a,b-hh+i*hh*.18],[a+w,b-hh*.52+i*hh*.19],[a-w,b-hh*.52+i*hh*.19]])}
   }
 }
}
forest([[0,412],[193,507],[460,566],[602,589],[817,611],[925,651],[1160,596],[1290,545],[1490,493],[1600,502]],65,'#270c68')
fill(grad(615,922,'#f574e6','#781dd5','#220d7e'),0,615,1600,300)
for(let i=0;i<390;i++){
 let y=rand()*300+614,x=rand()*1600
 fill(rand()<.5?'#be79fb99':'#38129a88',x,y,rand()*145,rand()*5)
}
for(let i=0;i<165;i++){
 let y=rand()*290+615,x=920+(rand()-.5)*(y-410)
 fill(rand()<.65?'#ff99d7b0':'#ffb7aacc',x-65,y,rand()*129,rand()*6)
}
forest([[0,550],[240,640],[500,649],[830,745],[562,752],[480,905],[1448,902],[1492,762],[1037,727],[1216,688],[1375,675],[1600,560]],102,'#16084b')
forest([[0,492],[130,664],[327,733],[468,776],[642,860],[819,900],[1264,900],[1442,745],[1600,650]],260,'#0a0632')
line('#ffe9ff',3,[[542,90],[437,160]])
save('dusk')
start(608,1024)
fill('#110e25');fill('#211737',0,0,608,58);fill('#1c1533',0,56,45,950);fill('#761ed5',0,995,608,30)
;['#fd648b','#ffc789','#57ffdc'].forEach((v,i)=>circle(21+i*24,29,7,v))
for(let i=0;i<7;i++){line('#847d9f',4,[[12,108+i*55],[12,88+i*55],[32,88+i*55],[32,108+i*55],[12,108+i*55]])}
fill('#b592ff',45,57,150,4)
let stack=['#ca88ff','#ff66b7','#69cfff','#82eee5','#ab78fc','#ffbf87','#efd4ff']
for(let i=0;i<34;i++){
 let y=103+i*25
 fill('#5c4a85',69,y,11,7)
 if(i%9===8)continue
 let n=i%9,x=108+[0,1,1,2,3,3,2,1,0][n]*26
 let l= n===7?1:n===6?3:Math.floor(rand()*4+3)
 for(let j=0;j<l;j++){let w=20+rand()*72
 if(x+w>568)break
 fill(stack[Math.floor(rand()*stack.length)],x,y,w,10)
 x+=w+13}
}
save('editor')
start(1200,500)
fill(grad(0,500,'#2c1a58','#131131','#1a1335'))
for(let i=0;i<95;i++){
  let a=[]
  for(let j=0;j<=120;j++){
    let x=j*10,y=i*11-265+Math.sin(x*.008+i*.072)*82+Math.cos(x*.015+i*.02)*24+Math.cos(x*.003-i*.08)*131
    a.push([x,y])
  }
  line(i%5===1?'#b165ee':'#6f49ba',1.7,a)
}
save('mat')
start(512,512)
let r=g.createRadialGradient(256,256,0,256,256,250)
;['#551ac8','#8d1baf','#4a2199','#653bd3','#9e5afa','#1d1337'].forEach((v,i)=>r.addColorStop(i/5,v))
fill('#0c0a1b');circle(256,256,245,r)
g.translate(256,256)
for(let i=0;i<9;i++){g.rotate(2*Math.PI/9)
 let a=g.createLinearGradient(-80,0,55,0);a.addColorStop(0,'#2f1752');a.addColorStop(1,'#d16bff')
 g.fillStyle=a;g.beginPath();g.moveTo(-32,0);g.quadraticCurveTo(96,-205,19,-202);g.quadraticCurveTo(-42,-202,-101,-165);g.quadraticCurveTo(-9,-182,-32,0);g.fill()
}
circle(0,0,65,'#10082c');circle(0,0,57,'#8c52e5');circle(0,0,53,'#201346')
g.rotate(.7);line('#f9dcff',11,[[-19,12],[0,-16],[19,12]])
g.resetTransform()
for(let w of [54,27,16,9]){
 g.beginPath();g.arc(256,256,215,0,7);g.lineWidth=w;g.strokeStyle=grad(0,512,'#39daff','#b68bff','#ff43ed')
 if(w===9)g.strokeStyle='#ffecff';g.globalAlpha=w===54?.3:1;g.stroke()
}
save('cooling')
