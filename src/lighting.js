// The LEDs, displays and desk share one draw call. Colours use display space.
export const vertexShader=`
precision highp float;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
attribute vec3 position;
attribute vec3 normal;
attribute vec2 uv;
attribute vec4 paint;
varying vec3 pos;
varying vec3 N;
varying vec2 st;
varying vec4 mat;
void main(){
  pos=position; N=normal; st=uv; mat=paint;
  gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}
`
export const fragmentShader=`
precision highp float;
varying vec3 pos;
varying vec3 N;
varying vec2 st;
varying vec4 mat;
uniform vec3 cameraPosition;
uniform float coolLight;
// Exchange violet and cyan channels on the desk's materials and LEDs.
// The monitor textures keep their actual colours.
vec3 balance(vec3 rgb){
  vec3 cool=vec3(rgb.g*.76, rgb.r*.85+rgb.b*.23, rgb.b);
  return mix(rgb,cool,coolLight);
}
uniform sampler2D dusk;
uniform sampler2D editor;
uniform sampler2D matPad;
uniform sampler2D cooling;
float light(vec3 off, float mult){
  return 1.0/(1.+mult*dot(off,off));
}
float shadow(vec2 p,vec2 size,float power){
  vec2 d=max(abs(p)-size,0.);
  return exp(-length(d)*power);
}
void main(){
  int i=int(mat.a+.5);
  if(i==1){gl_FragColor=vec4(balance(mat.rgb),1.);return;}
  if(i==3){gl_FragColor=texture2D(dusk,st);return;}
  if(i==4){gl_FragColor=texture2D(editor,st);return;}
  if(i==5){gl_FragColor=texture2D(matPad,st);return;}
  if(i==6){gl_FragColor=texture2D(cooling,st);return;}
  vec3 n=normalize(N);
  vec3 v=normalize(cameraPosition);
  vec3 key=normalize(mix(vec3(-.5,1.,.6),vec3(.68,1.,.18),coolLight));
  vec3 right=normalize(vec3(1.,.8,-.4));
  vec3 back=normalize(vec3(-.62,.3,-.9));
  float d=max(0.,dot(n,key));
  float d2=max(0.,dot(n,right));
  float d3=max(0.,dot(n,back));
  vec3 half1=normalize(key+v), half2=normalize(right+v);
  float s=pow(max(0.,dot(n,half1)),34.);
  float s2=pow(max(0.,dot(n,half2)),18.);
  float edge=pow(1.-abs(dot(n,v)),3.);
  
  vec3 base=mat.rgb;
  vec3 c=base*(vec3(.28,.24,.46)+vec3(.73,.75,1.)*d+vec3(.5,.22,.67)*d2);
  c+=vec3(.28,.10,.58)*pow(d3,3.)*.83+vec3(.49,.24,.91)*pow(d2,5.);
  c+=vec3(.63,.61,.9)*s*.4+vec3(.67,.48,.84)*s2*.39;
  c+=edge*(vec3(.13,.08,.21)+max(n.y,0.)*.3);
  c+=vec3(.16,.03,.29)*light(pos-vec3(.1,1.11,-.71),.66);
  c+=vec3(.116,.02,.237)*light(pos-vec3(-3.73,1.72,.1),1.1);
  c+=vec3(.19,.02,.335)*light(pos-vec3(2.46,1.28,.71),1.65);
  c+=vec3(.16,.139,.45)*light(pos-vec3(4.1,1.9,1.61),2.);
  c+=vec3(.09,.013,.38)*light(pos-vec3(-2.14,-2.72,-1.2),.58);
  if(i==2){
    vec2 xz=pos.xz;
    float ao=shadow(xz-vec2(-.32,.99),vec2(2.7,.953),16.);
    ao+=shadow(xz-vec2(-.19,-1.28),vec2(.92,.46),5.);
    ao+=shadow(xz-vec2(3.45,-.44),vec2(.92,1.5),4.);
    ao+=shadow(xz-vec2(-4.055,.493),vec2(.212),6.);
    ao+=shadow(xz-vec2(-3.456,1.49),vec2(.19),7.);
    ao+=shadow(xz-vec2(-3.46,-.88),vec2(.39,.425),4.);
    ao+=shadow(vec2(abs(pos.x+.1)-2.21,pos.z+.532),vec2(.245),8.);
    c*=1.-min(.84,ao*.86);
    c+=vec3(.37,.118,.53)*pow(max(0.,-n.z),3.);
    c+=vec3(.27,.095,.59)*(1.-smoothstep(-.229,-.09,pos.y));
  }
  if(pos.y<-.32){
    c*=.68;
    c+=vec3(.41,.089,.78)*exp(-abs(pos.y+.32)*1.85);
    c+=vec3(.075,.01,.24)*exp(-abs(pos.y+3.22)*1.85);
  }
  if(i==2 && n.y>.86) c*=vec3(.656,.737,.82);
  if(base.g>base.r*1.36) c=mix(c,base*(.39+d*.46),.74);
  if(pos.y<.5&&pos.y>.06&&pos.x>-2.7&&pos.x<2.05&&pos.z>.25) c*=.46;
  c=pow(max(c,vec3(.0)),vec3(1.37,1.25,1.3));
  c=balance(c);
  c+=coolLight*vec3(.06,.29,.43)*light(pos-vec3(-3.,.48,.36),.4);
  gl_FragColor=vec4(c,1.);
}
`

// A small separable bloom simulates light spilling from the emissive materials.
export const flatShader=`
precision highp float;
attribute vec3 position;
attribute vec2 uv;
varying vec2 point;
void main(){ point=uv;gl_Position=vec4(position,1.); }
`
export const pass1=`
precision highp float;
uniform sampler2D original;
varying vec2 point;
void main(){
  vec3 light=vec3(0.);
  for(int i=-8;i<=8;i++){
    float x=float(i);
    vec3 s=texture2D(original,point+vec2(x*.0018,0.)).rgb;
    float b=max(s.r,max(s.g,s.b));
    light+=s*max(0.,(b-.52)*2.)*exp(-x*x*.055);
  }
  gl_FragColor=vec4(light/7.5,1.);
}
`
export const pass2=`
precision highp float;
uniform sampler2D original;
uniform sampler2D blurred;
varying vec2 point;
void main(){
  vec4 base=texture2D(original,point);
  vec3 b=vec3(0.);
  for(int i=-8;i<=8;i++){
    float x=float(i);
    b+=texture2D(blurred,point+vec2(0.,x*.00214)).rgb*exp(-x*x*.055);
  }
  b=b/7.5;
  vec3 color=base.rgb+b*.41;
  float alpha=clamp(base.a+max(b.r,max(b.g,b.b))*.72,0.,1.);
  gl_FragColor=vec4(color,alpha);
}
`
