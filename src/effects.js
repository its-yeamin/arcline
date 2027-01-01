import * as T from 'three'
import {decode} from './reference.js'
import {illuminate} from './ink.js'

// Only allocate an intermediate buffer when compositing or lens effects need it.
// Coordinates are relative to the uncropped image so adjacent export tiles agree.
export function compositor(gpu,redraw){
 // Translucent ink is drawn without writing depth. Fill its nearest depth
 // after blending so pressure-opacity strokes can also come into focus.
 const depthScene=new T.Scene()
 const depthOnly=new T.MeshDepthMaterial({colorWrite:false,side:T.DoubleSide})
 const proxy=new T.Mesh(new T.BufferGeometry(),[undefined,depthOnly,undefined,undefined,undefined])
 proxy.matrixAutoUpdate=false;depthScene.add(proxy)
 const screen=new T.Scene(),lens=new T.OrthographicCamera(-1,1,1,-1,0,1)
 let target,photo,source,loading
 function load(ref){
  if(source===ref)return loading
  source=ref;photo?.dispose();photo=null
  loading=ref?decode(ref).then(img=>{
   if(source!==ref)return
   photo=new T.Texture(img);photo.colorSpace=T.SRGBColorSpace;photo.needsUpdate=true
   redraw()
  }):null
  return loading
 }
 const u={}
 for(const key of ['layer','depthMap','imageMap','size','offset','full','scale','paper','imageRatio','kind','focus','clip','ortho','radius','block','noise'])u[key]={value:null}
 const pass=new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,
  vertexShader:`void main(){gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`
  uniform sampler2D layer,depthMap,imageMap;
  uniform vec2 size,offset,full,clip;
  uniform float focus,scale,radius,block,noise,imageRatio;
  uniform bool ortho;
  uniform int kind;
  uniform vec3 paper;
  float blurAt(vec2 uv){
   float z=texture2D(depthMap,uv).r;
   float d=ortho?mix(clip.x,clip.y,z):clip.x*clip.y/(clip.y-z*(clip.y-clip.x));
   return radius*clamp(abs(d-focus)/max(.001,d),0.,1.);
  }
  vec4 sampleLayer(vec2 uv){
   vec4 c=texture2D(layer,uv);
   if(radius<.01)return c;
   float r=blurAt(uv);
   if(r<.45)return c;
   float total=1.;
   for(int i=1;i<=16;i++){
    float angle=float(i)*2.399963;
    vec2 p=uv+r*sqrt(float(i)/16.)*vec2(cos(angle),sin(angle))/size;
    float w=smoothstep(0.,max(.5,r*.5),blurAt(p));
    c+=texture2D(layer,p)*w;total+=w;
   }
   return c/total;
  }
  float grainAt(vec2 point){
   uvec2 p=uvec2(max(point,vec2(0.)));
   uint v=p.x*1597334677u+p.y*3812015801u;
   v=(v^(v>>16u))*2246822519u;
   v=(v^(v>>13u))*3266489917u;
   return float(v^(v>>16u))/4294967295.;
  }
  void main(){
   vec2 px=gl_FragCoord.xy+offset;
   if(block>1.)px=clamp((floor(px/block)+.5)*block,vec2(.5),full-.5);
   vec2 uv=px/full;
   vec4 c=sampleLayer((px-offset)/size);
   if(kind!=0){
    vec3 bg=paper;
    if(kind==1){
     float d=length((uv-vec2(.48,.62))/vec2(.7354,.8768));
     bg=mix(vec3(.965,.973,.982),vec3(.847,.888,.913),min(1.,d/.68));
     bg=mix(bg,vec3(.745,.807,.863),clamp((d-.68)/.32,0.,1.));
    }
    if(kind==3){
     float aspect=full.x/full.y/imageRatio;
     vec2 rect=min(vec2(1.),vec2(aspect,1./aspect));
     vec4 img=texture2D(imageMap,(uv-.5)*rect+.5);
     bg=mix(bg,img.rgb,img.a);
    }
    c=vec4(c.rgb+bg*(1.-c.a),1.);
   }
   if(c.a>.0001)c.rgb/=c.a;
   gl_FragColor=c;
   #include <colorspace_fragment>
   vec2 seed=floor(px/max(1.,scale));
   float n=grainAt(seed);
   gl_FragColor.rgb=clamp(gl_FragColor.rgb+(n-.5)*noise,0.,1.)*c.a;
  }`})
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),pass)
 quad.frustumCulled=false;screen.add(quad)
 function draw(scene,cam,e,state,w,h,{x=0,y=0,fw=w,fh=h,background='studio',color,texture=photo}={}){
  const clean=background==='transparent',fx=e.render&&!clean
  illuminate(e,clean)
  if(clean||(!(fx&&(e.grain||e.pixels||e.blur))&&(background!=='studio'||e.background==='Studio'))){
   gpu.render(scene,cam);return
  }
  if(!target){
   target=new T.WebGLRenderTarget(w,h,{depthTexture:new T.DepthTexture(w,h),colorSpace:T.SRGBColorSpace})
  }
  target.setSize(w,h)
  const clear=gpu.autoClear
  try{
   gpu.setRenderTarget(target);gpu.render(scene,cam)
   if(e.render&&e.blur){
    gpu.autoClear=false
    for(const obj of scene.children){
     if(!obj.visible||!obj.isMesh||!Array.isArray(obj.material)||!obj.geometry.groups.some(g=>g.materialIndex===1))continue
     proxy.geometry=obj.geometry;proxy.matrix.copy(obj.matrixWorld);proxy.matrixWorldNeedsUpdate=true
     gpu.render(depthScene,cam)
    }
   }
  }finally{gpu.autoClear=clear;gpu.setRenderTarget(null)}
  const mode=background==='solid'?'Color':e.background
  const scale=fw/innerWidth
  const focus=state.pin?-new T.Vector3().fromArray(state.pin).applyMatrix4(cam.matrixWorldInverse).z:state.d
  const values={layer:target.texture,depthMap:target.depthTexture,imageMap:texture||null,
   size:[w,h],offset:[x,fh-y-h],full:[fw,fh],scale,clip:[cam.near,cam.far],ortho:!!cam.isOrthographicCamera,
   kind:mode==='Studio'?1:mode==='Photo'&&texture?3:2,paper:new T.Color(background==='solid'?color:e.world),
   imageRatio:e.backdrop?.aspect||1,focus:Math.max(.01,focus),
   radius:fx&&e.blur?Math.min(24,160/e.aperture*scale):0,
   block:fx&&e.pixels?Math.max(1,Math.round(e.block*scale)):1,noise:fx&&e.grain?e.noise/100:0}
  for(const key in values)u[key].value=values[key]
  gpu.render(screen,lens)
 }
 return {load,draw,release(){target?.dispose();target=null}}
}
