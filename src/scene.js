import {modelLayer} from './mesh-layer.js'
import {compositor} from './effects.js'
import {defaults as baseWorld} from './world.js'
import {decode,referenceLayer} from './reference.js'
import {eraser} from './eraser.js'
import {visible} from './groups.js'
import {geometryFor} from './surfaces.js'
import {pigment,profiles,materials,patterns,defaults} from './brush.js'
import {inkMaterials} from './ink.js'
import * as T from 'three'
const V=T.Vector3, scene=new T.Scene(),ray=new T.Raycaster(),Y=new V(0,1,0)
const canvas=document.querySelector('#stage'),axis=document.querySelector('#axis')
const references=referenceLayer(scene,render)
export const showImages=references.sync
const models=modelLayer(scene,render)
export const showModels=models.sync
ray.firstHitOnly=true
let gpu
try{gpu=new T.WebGLRenderer({canvas,alpha:true,antialias:true})}
catch(error){document.querySelector('#toast').textContent='WebGL 2 is unavailable. Try Chrome with hardware acceleration enabled.';throw error}
const {instance:{exports:wasm}}=await WebAssembly.instantiate(await (await fetch('./tubes.wasm')).arrayBuffer(),{env:{abort(){throw Error('Geometry error')}}})
const base=65536,sides=8
// Both the renderer and mesh exports use the same pressure and profile kernel.
export function tubePositions(dest,offset,p,profile,normal,sides){
 const n=p.length/4,out=base+p.length*4,mem=wasm.memory,extra=out+n*sides*12-mem.buffer.byteLength
 if(extra>0)mem.grow(Math.ceil(extra/65536))
 new Float32Array(mem.buffer,base,p.length).set(p)
 wasm.tube(base,out,n,sides,profile,...normal)
 dest.set(new Float32Array(mem.buffer,out,n*sides*3),offset)
}
export function triangleCount(points,lines){
 return points*sides*2-4*lines
}
export function simplifyStroke(s,strength){
 const {p,flow,tone}=s,n=p.length/4
 // Taper's shape is a function of sample index, so decimation distorts it.
 if(n<3||!strength||s.brush?.profile==='Taper')return s
 const mem=wasm.memory,extra=base+49*n-mem.buffer.byteLength
 if(extra>0)mem.grow(Math.ceil(extra/65536))
 const data=new Float64Array(mem.buffer,base,n*6)
 for(let i=0;i<n;i++){
  for(let k=0;k<4;k++)data[i*6+k]=p[i*4+k]
  data[i*6+4]=flow?.[i]??1
  data[i*6+5]=tone?.[i]??1
 }
 wasm.lighten(base,n,strength/100)
 const keep=new Uint8Array(mem.buffer,base+48*n,n)
 if(!keep.includes(0))return s
 const copy={...s,p:[]}
 if(flow)copy.flow=[]
 if(tone)copy.tone=[]
 for(let i=0;i<n;i++)if(keep[i]){
  const j=i*4
  copy.p.push(p[j],p[j+1],p[j+2],p[j+3])
  if(flow)copy.flow.push(flow[i])
  if(tone)copy.tone.push(tone[i])
 }
 return copy
}
export function tubeIndices(idx,k,v,n,sides){
 for(let i=0;i<n;i++)for(let j=0;j<sides;j++,v++){
  if(i<n-1){
   const b=j===sides-1?v-j:v+1
   idx[k++]=v;idx[k++]=b;idx[k++]=v+sides;idx[k++]=b;idx[k++]=b+sides;idx[k++]=v+sides
  }
  if((i===0||i===n-1)&&j>0&&j<sides-1){idx[k++]=v-j;idx[k++]=i?v:v+1;idx[k++]=i?v+1:v}
 }
 return k
}
function geometry(strokes){
 // Allocate one final index buffer. Color, shadow and glow passes each
 // write into their own range, without retaining a second mesh-sized buffer.
 const passId=s=>s.brush?.material==='Cutout'?4:s.flow||s.brush?.opacity<100||s.brush?.profile==='Pencil'?1:0
 const lengths=[0,0,0,0,0],offsets=[]
 let count=0
 for(const s of strokes){
  const n=s.p.length/4,size=triangleCount(n,1)*3
  count+=n
  lengths[passId(s)]+=size
  if(s.brush?.material==='Shaded')lengths[2]+=size
  if(s.brush?.material==='Glow'&&s.brush.glow)lengths[3]+=size
 }
 const geo=new T.BufferGeometry()
 let total=0
 for(const pass of [0,2,1,3,4]){
  offsets[pass]=total
  if(lengths[pass])geo.addGroup(total,lengths[pass],pass)
  total+=lengths[pass]
 }
 const pos=new Float32Array(count*sides*3),rgb=new Float32Array(pos.length),idx=new Uint32Array(total)
 const radial=new Float32Array(pos.length),surface=new Float32Array(count*sides*4),detail=new Uint8Array(surface.length)
 let v=0
 for(const s of strokes){
  const {p,brush=defaults,normal=[0,0,1],flow}=s
  const pass=passId(s),first=offsets[pass],profile=profiles.indexOf(brush.profile),mode=materials.indexOf(brush.material)
  const pattern=patterns.indexOf(brush.pattern)
  const n=p.length/4
  tubePositions(pos,v*3,p,profile,normal,sides)
  const end=offsets[pass]=tubeIndices(idx,first,v,n,sides)
  const extra=mode===1?2:mode===2&&brush.glow?3:0
  if(extra){
   idx.copyWithin(offsets[extra],first,end)
   offsets[extra]+=end-first
  }
  const shade=pigment(s)
  let c
  for(let i=0;i<n;i++)for(let j=0;j<sides;j++){
   if(!j)c=shade(i)
   c.toArray(rgb,v*3)
   if(mode===3)radial[3*v]=p[4*i+3]
   else for(let axis=0;axis<3;axis++)radial[3*v+axis]=pos[3*v+axis]-p[4*i+axis]
   surface[4*v]=brush.opacity*.01*(flow?.[i]??1)
   surface[4*v+1]=mode;surface[4*v+2]=pattern;surface[4*v+3]=brush.intensity*.01
   detail[4*v]=Math.round(brush.angle*255/180);detail[4*v+1]=Math.round(brush.contrast*2.55)
   detail[4*v+2]=profile===5?255:0;detail[4*v+3]=Math.round(brush.glow*2.55)
   v++
  }
 }
 geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('color',new T.BufferAttribute(rgb,3))
 geo.setAttribute('radial',new T.BufferAttribute(radial,3))
 geo.setAttribute('surface',new T.BufferAttribute(surface,4))
 geo.setAttribute('detail',new T.BufferAttribute(detail,4,true))
 geo.setIndex(new T.BufferAttribute(idx,1));return geo
}
let ink,draft,sheet,highlight,painted
function tint(s){
 const c=new T.Color(s.color)
 const light=.19+.81*(.25*c.r+.65*c.g+.10*c.b)
 return new T.Color(.012*light,.91*light,.47*light)
}
const bounds=new T.Box3Helper(new T.Box3(),0x10916a)
bounds.material.transparent=true
bounds.material.opacity=.6
bounds.material.fog=false
function replace(old,strokes){
 if(old){scene.remove(old);old.geometry.dispose()}
 if(!strokes.length)return
 const obj=new T.Mesh(geometry(strokes),inkMaterials);scene.add(obj);return obj
}
export function paint(strokes,selected){
 painted=null
 if(highlight)highlight.remove(bounds)
 const active=selected?.size>0
 ink=replace(ink,active?strokes.filter(s=>!selected.has(s)):strokes)
 highlight=replace(highlight,active?[...selected].map(s=>({...s,color:tint(s),brush:{...defaults,profile:s.brush?.profile||'Round'},flow:null,tone:null})):[])
 if(highlight){
  highlight.geometry.computeBoundingBox()
  bounds.box.copy(highlight.geometry.boundingBox)
  highlight.add(bounds)
  highlight.matrixAutoUpdate=false
  highlight.renderOrder=1
 }
 render()
}
// A sweep changes only vertex colors. Split the meshes once, on release.
export function sweep(strokes,selected){
 if(painted!==strokes){paint(strokes);painted=strokes}
 if(!ink)return
 const colors=ink.geometry.attributes.color
 let offset=0
 for(const s of strokes){
  const shade=pigment(s),green=selected.has(s)?tint(s):null
  for(let i=0;i<s.p.length/4;i++){
   const c=green||shade(i)
   for(let j=0;j<sides;j++)colors.setXYZ(offset++,c.r,c.g,c.b)
  }
 }
 colors.needsUpdate=true
 render()
}
export function transformPreview(matrix){
 if(!highlight)return
 highlight.matrix.copy(matrix)
 highlight.matrixWorldNeedsUpdate=true
 render()
}
export function activeCamera(){return camera}
export function preview(strokes){draft=replace(draft,strokes);render()}
const floor=new T.GridHelper(80,80,0x829bad,0x99acba)
floor.renderOrder=-3
floor.position.y=-1.38;floor.material.transparent=true;floor.material.opacity=.29;floor.material.depthWrite=false
scene.add(floor);scene.fog=new T.FogExp2(0xeaf0f5,.05)
const axes=new T.AxesHelper(40)
axes.setColors(0xe95b4b,0x24a77a,0x3887dc)
axes.visible=false;scene.add(axes)
const display=compositor(gpu,render),outputPass=compositor(gpu,()=>{})
let world=baseWorld
function redraw(){display.draw(scene,camera,world,view,canvas.width,canvas.height)}
export function environment(e=baseWorld){
 world=e;axes.visible=e.axes;floor.visible=e.grid
 document.getElementById('editor').classList.toggle('customWorld',e.background!=='Studio')
 document.getElementById('grid').classList.toggle('on',e.grid)
 scene.fog.color.set(e.world)
 scene.fog.density=e.render&&e.fog?e.density/100:.05
 floor.material.fog=true
 display.load(e.background==='Photo'?e.backdrop:null)?.catch(()=>{})
 if(e.background==='Studio'&&!(e.render&&(e.blur||e.grain||e.pixels)))display.release()
 render()
}
// Freeze one CSS-resolution frame per sampling gesture, including the studio
// background, so moving the lens never repeatedly reads back the WebGL scene.
export function sampleFrame(){
 redraw()
 const frame=document.createElement('canvas'),w=frame.width=innerWidth,h=frame.height=innerHeight
 const ctx=frame.getContext('2d',{willReadFrequently:true})
 ctx.save();ctx.translate(w*.48,h*.38);ctx.scale(w*.7354,h*.8768)
 const gradient=ctx.createRadialGradient(0,0,0,0,0,1)
 gradient.addColorStop(0,'#fbfcfd');gradient.addColorStop(.68,'#edf2f5');gradient.addColorStop(1,'#e0e8ef')
 ctx.fillStyle=gradient;ctx.fillRect(-2,-2,4,4);ctx.restore()
 ctx.drawImage(canvas,0,0,w,h)
 return frame
}
export function sampleColor(x,y){
 redraw()
 const swatch=document.createElement('canvas'),ctx=swatch.getContext('2d')
 const dx=x/innerWidth,dy=y/innerHeight
 const gradient=ctx.createRadialGradient(0,0,0,0,0,1)
 gradient.addColorStop(0,'#fbfcfd');gradient.addColorStop(.68,'#edf2f5');gradient.addColorStop(1,'#e0e8ef')
 ctx.save();ctx.translate(.5-(dx-.48)/.7354,.5-(dy-.38)/.8768)
 ctx.fillStyle=gradient;ctx.fillRect(-2,-2,4,4);ctx.restore()
 ctx.drawImage(canvas,Math.floor(dx*canvas.width),Math.floor(dy*canvas.height),1,1,0,0,1,1)
 return '#'+Array.from(ctx.getImageData(0,0,1,1).data.slice(0,3),v=>v.toString(16).padStart(2,'0')).join('')
}
export function cameraLight(){
 return {heading:Math.round(T.MathUtils.radToDeg(Math.atan2(Math.sin(view.yaw),Math.cos(view.yaw)))),altitude:Math.round(T.MathUtils.radToDeg(view.pitch))}
}
const ortho=new T.OrthographicCamera(-1,1,1,-1,.01,500),persp=new T.PerspectiveCamera(36,1,.01,500)
let camera=persp,dirty=false
const cameraListeners=new Set()
export function onCameraChange(fn){cameraListeners.add(fn)}
export const view={yaw:0,pitch:0,d:10,target:new V(),flat:false}
// Legacy cameras used a fixed vertical field of view. A specified lens
// uses the guide's proposed 36 mm horizontal film width.
function halfHeight(state,aspect){
 return state.focal?18/(state.focal*aspect):Math.tan(Math.PI/10)
}
export function focal(state=view){
 return state.focal??18/(innerWidth/innerHeight*Math.tan(Math.PI/10))
}
function resetOptions(){
 delete view.focal;delete view.pin
}
export function home(sample=false){
 resetOptions()
 Object.assign(view,{yaw:sample?.79:0,pitch:sample?.35:0,d:Math.max(9.4,8.9*innerHeight/innerWidth),target:new V(),flat:false});update()
}
export function restore(v){
 if(!v)return
 resetOptions()
 Object.assign(view,v,{target:new V().fromArray(v.target)});update()
}
export function cameraState(){return {...view,target:view.target.toArray()}}
export function brushPreview(target,strokes){
 const temp=new T.Scene(),mesh=new T.Mesh(geometry(strokes),inkMaterials)
 const cam=new T.OrthographicCamera(-3,3,.78,-.78,.01,20)
 cam.position.z=5
 temp.add(mesh)
 const ctx=target.getContext('2d')
 const scale=Math.min(canvas.width/target.width,canvas.height/target.height,1)
 const w=Math.floor(target.width*scale),h=Math.floor(target.height*scale),ratio=gpu.getPixelRatio()
 try{
  gpu.setViewport(0,0,w/ratio,h/ratio)
  gpu.render(temp,cam)
  ctx.clearRect(0,0,target.width,target.height)
  ctx.drawImage(canvas,0,canvas.height-h,w,h,0,0,target.width,target.height)
 }finally{
  mesh.geometry.dispose()
  gpu.setViewport(0,0,innerWidth,innerHeight)
  redraw()
 }
}
// Draw a library cover with the saved camera, without the editor's guide or cursor.
export async function cover(data,width=480,heightPx=320){
 const temp=new T.Scene()
 const refs=referenceLayer(temp,()=>{})
 refs.sync(data.images,-2)
 await refs.ready()
 const style=data.environment||baseWorld
 const texture=style.background==='Photo'?new T.Texture(await decode(style.backdrop)):null
 if(texture){texture.colorSpace=T.SRGBColorSpace;texture.needsUpdate=true}
 const resources=modelLayer(temp,()=>{})
 resources.sync(data.models,-2)
 const {yaw,pitch,d,target,flat}=data.camera
 const aspect=width/heightPx,tan=halfHeight(data.camera,aspect),h=d*tan
 const cam=flat?new T.OrthographicCamera(-h*aspect,h*aspect,h,-h,.01,500):new T.PerspectiveCamera(T.MathUtils.radToDeg(2*Math.atan(tan)),aspect,.01,500)
 const center=new V().fromArray(target)
 cam.position.setFromSphericalCoords(d,Math.PI/2-pitch,yaw).add(center)
 cam.lookAt(center)
 const mesh=new T.Mesh(geometry(visible(data)),inkMaterials)
 temp.add(mesh)
 const thumb=document.createElement('canvas')
 thumb.width=width;thumb.height=heightPx
 const ctx=thumb.getContext('2d')
 const scale=Math.min(canvas.width/width,canvas.height/heightPx,1)
 const w=Math.floor(width*scale),height=Math.floor(heightPx*scale),ratio=gpu.getPixelRatio()
 try{
  gpu.setViewport(0,0,w/ratio,height/ratio)
  outputPass.draw(temp,cam,style,data.camera,w,height,{texture})
  ctx.drawImage(canvas,0,canvas.height-height,w,height,0,0,width,heightPx)
  return thumb.toDataURL('image/webp',.9)
 }finally{
  gpu.setViewport(0,0,innerWidth,innerHeight)
  mesh.geometry.dispose()
  refs.sync();resources.sync();texture?.dispose()
  redraw()
 }
}
export function snap(){
 if(view.pin)view.target.fromArray(view.pin)
 const horizontal=Math.max(Math.abs(Math.cos(view.yaw)),Math.abs(Math.sin(view.yaw)))
 if(Math.abs(Math.tan(view.pitch))>horizontal){view.pitch=Math.sign(view.pitch)*(Math.PI/2-.0001);view.yaw=0}
 else{view.pitch=0;view.yaw=Math.round(view.yaw/(Math.PI/2))*Math.PI/2}
 view.flat=true;update()
}
export function orbit(dx,dy){
 const yaw=view.yaw-dx*.006,pitch=T.MathUtils.clamp(view.pitch+dy*.006,-1.5707,1.5707)
 if(view.pin){
  const center=new V().fromArray(view.pin)
  const q=new T.Quaternion().setFromEuler(new T.Euler(-pitch,yaw,0,'YXZ'))
  view.target.sub(center).applyQuaternion(camera.quaternion.clone().invert()).applyQuaternion(q).add(center)
 }
 view.yaw=yaw;view.pitch=pitch;update()
}
function axisWidget(){
 const ctx=axis.getContext('2d');ctx.clearRect(0,0,180,180)
 const q=camera.quaternion.clone().invert()
 const axes=[new V(1,0,0),Y.clone(),new V(0,0,1)]
 const points=axes.flatMap((v,i)=>[1,-1].map(s=>({v:v.clone().multiplyScalar(s).applyQuaternion(q),s,i})))
 for(let {v,s,i} of points.sort((a,b)=>a.v.z-b.v.z)){
  const x=90+v.x*64,y=90-v.y*64
  ctx.globalAlpha=s>0?1:.45;ctx.strokeStyle=ctx.fillStyle=['#e95b4b','#24a77a','#3887dc'][i];ctx.lineWidth=4
  ctx.beginPath();ctx.moveTo(90,90);ctx.lineTo(x,y);ctx.stroke()
  ctx.beginPath();ctx.arc(x,y,s>0?18:8,0,7);ctx.fill()
  if(s>0){ctx.fillStyle='white';ctx.font='bold 21px Arial';ctx.textAlign='center';ctx.fillText('XYZ'[i],x,y+7)}
 }
}
export function update(){
 const aspect=innerWidth/innerHeight,tan=halfHeight(view,aspect),h=view.d*tan
 persp.fov=T.MathUtils.radToDeg(2*Math.atan(tan))
 camera=view.flat?ortho:persp
 Object.assign(ortho,{left:-h*aspect,right:h*aspect,top:h,bottom:-h})
 persp.aspect=aspect
 camera.position.setFromSphericalCoords(view.d,Math.PI/2-view.pitch,view.yaw).add(view.target)
 camera.lookAt(view.target);camera.updateProjectionMatrix();camera.updateMatrixWorld()
 document.querySelector('#lens').textContent=view.flat?'Orthographic':('Perspective · '+Math.round(focal())+' mm')
 const marker=document.getElementById('pivotMarker')
 marker.hidden=!view.pin||!document.getElementById('showPivot').checked
 if(!marker.hidden){
  const p=new V().fromArray(view.pin).project(camera)
  marker.hidden=Math.abs(p.z)>1
  marker.style.left=(p.x+1)*50+'%';marker.style.top=(1-p.y)*50+'%'
 }
 for(const listen of cameraListeners)listen()
 document.querySelector('#projection').classList.toggle('on',view.flat)
 axisWidget();render()
}
export function render(){
 if(!dirty){dirty=true;requestAnimationFrame(()=>{dirty=false;redraw()})}
}
function resize(){gpu.setPixelRatio(Math.min(2,devicePixelRatio));gpu.setSize(innerWidth,innerHeight,false);update()}
window.addEventListener('resize',resize);resize()
function cast(x,y){
 ray.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},camera)
 const d=ray.ray.direction,m=camera.matrixWorldInverse.elements
 const cosine=-(m[2]*d.x+m[6]*d.y+m[10]*d.z)
 ray.near=camera.near/cosine;ray.far=camera.far/cosine
 return ray
}
export function onPlane(x,y){
 return cast(x,y).ray.intersectPlane(new T.Plane().setFromNormalAndCoplanarPoint(camera.getWorldDirection(new V()),view.target),new V())
}
export function panZoom(x,y,nx,ny,factor){
 const p=onPlane(x,y)
 view.d=T.MathUtils.clamp(view.d*factor,.45,400);update()
 view.target.add(p.sub(onPlane(nx,ny)));update()
}
export function hit(x,y){
 const surface=models.target||references.target||sheet
 return surface?cast(x,y).intersectObject(surface,false)[0]?.point:onPlane(x,y)
}
export function worldPixel(){return 2*view.d*halfHeight(view,innerWidth/innerHeight)/innerHeight}
// The camera stays fixed during a selection sweep. Project once per gesture.
function projected(strokes,padding){
 const pt=new V(),scale=worldPixel()
 return strokes.map(stroke=>{
  const {p}=stroke,screen=new Float64Array(p.length)
  let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity
  for(let i=0;i<p.length;i+=4){
   pt.fromArray(p,i).applyMatrix4(camera.matrixWorldInverse)
   const z=-pt.z,r=padding+p[i+3]/scale*(view.flat?1:view.d/Math.max(.01,z))
   pt.applyMatrix4(camera.projectionMatrix)
   const x=(pt.x+1)*innerWidth/2,y=(1-pt.y)*innerHeight/2
   screen[i]=x;screen[i+1]=y;screen[i+2]=z;screen[i+3]=r
   left=Math.min(left,x-r);right=Math.max(right,x+r)
   top=Math.min(top,y-r);bottom=Math.max(bottom,y+r)
  }
  return {stroke,screen,left,right,top,bottom}
 })
}
export function picker(strokes,ignoreGuide=false,position=false){
 const lines=projected(strokes,8),scale=worldPixel()
 return (x,y)=>{
  let best,score=Infinity,depth=Infinity
  for(const {stroke,screen:p,left,right,top,bottom} of lines){
   if(x<left||x>right||y<top||y>bottom)continue
   for(let i=4;i<p.length;i+=4){
    const ax=p[i-4],ay=p[i-3],dx=p[i]-ax,dy=p[i+1]-ay
    const t=T.MathUtils.clamp(((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1),0,1)
    const u=ax+dx*t,v=ay+dy*t,z=T.MathUtils.lerp(p[i-2],p[i+2],t)
    const d=Math.hypot(u-x,v-y)-T.MathUtils.lerp(p[i-1],p[i+3],t)
    if(z<camera.near||z>camera.far||d>0||d>score+.1||(Math.abs(d-score)<.1&&z>depth))continue
    if((sheet||references.target||models.target)&&!ignoreGuide){
     const point=hit(u,v)
     if(point&&-point.applyMatrix4(camera.matrixWorldInverse).z+scale*2<z)continue
    }
    best=stroke
    if(position){
     const f=view.flat?t:t*p[i-2]/((1-t)*p[i+2]+t*p[i-2])
     best=position==='sample'?{stroke,color:'#'+pigment(stroke)(i/4-1,f).getHexString()}:
      new V().fromArray(stroke.p,i-4).lerp(new V().fromArray(stroke.p,i),f)
    }
    score=d;depth=z
   }
  }
  return best
 }
}
export function pinPoint(strokes,x,y){
 const point=picker(strokes,true,true)(x,y)
 if(point)return point
 if(!floor.visible)return null
 const ground=cast(x,y).ray.intersectPlane(new T.Plane(Y,1.38),new V())
 return ground&&Math.max(Math.abs(ground.x),Math.abs(ground.z))<=40?ground:null
}
export function frameInk(strokes){
 if(!strokes.length)return false
 const box=new T.Box3(),pt=new V()
 let radius=0
 for(const {p} of strokes)for(let i=0;i<p.length;i+=4){
  box.expandByPoint(pt.fromArray(p,i));radius=Math.max(radius,p[i+3])
 }
 const sphere=box.expandByScalar(radius).getBoundingSphere(new T.Sphere())
 const tan=halfHeight(view,innerWidth/innerHeight)*Math.min(1,innerWidth/innerHeight)
 view.target.copy(sphere.center);delete view.pin
 view.d=T.MathUtils.clamp(sphere.radius*1.12/(view.flat?tan:Math.sin(Math.atan(tan))),.45,400)
 update();return true
}
export function beginErase(strokes,radius,vacuum){
 const epsilon=worldPixel()*2
 const shield=(sheet||references.target||models.target)?(x,y,z)=>{
  const point=hit(x,y)
  return point&&-point.applyMatrix4(camera.matrixWorldInverse).z+epsilon<z
 }:null
 return eraser(projected(strokes,0),{radius,vacuum,shield,flat:view.flat,near:camera.near,far:camera.far})
}
export function makeGuide(kind,points){
 const pixel=worldPixel()
 // Curves extrude 0.4h on either side of the drawn profile. Size new
 // sheets only, so stored guides and their Bend inputs keep their scale.
 const w=pixel*innerWidth*1.25
 const h=pixel*(kind==='Curve'?2*Math.max(innerWidth,innerHeight):1.25*innerHeight)
 return {kind,center:view.target.toArray(),q:camera.quaternion.toArray(),w,h,points}
}
export function sheetPivot(){
 sheet.geometry.computeBoundingBox()
 return sheet.geometry.boundingBox.getCenter(new V())
}
export function moveSheet(matrix){
 sheet.matrixAutoUpdate=false
 sheet.matrix.copy(matrix)
 sheet.matrixWorldNeedsUpdate=true
 render()
}
export function guideOpacity(value){
 if(!sheet)return
 sheet.material.uniforms.alpha.value=value/100
 render()
}
export function showGuide(g,weights=null,editing=false){
 if(sheet){scene.remove(sheet);sheet.traverse(o=>{o.geometry.dispose();o.material.dispose()});sheet=null}
 render();if(!g)return
 const geom=geometryFor(g)
 const start=weights||Array.from({length:geom.attributes.position.count},()=>1)
 geom.setAttribute('progress',new T.Float32BufferAttribute(start,1))
 const cols=g.matrix?g.segments:g.kind==='Sphere'?24:g.kind==='Plane'?Math.max(4,Math.round(12*g.w/g.h)):12
 const rows=g.kind==='Cube'?g.segments:12
 const mat=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,
 uniforms:{scale:{value:new T.Vector2(cols,rows)},alpha:{value:(g.opacity??9)/100},editing:{value:editing}},
 vertexShader:'attribute float progress;varying float start;varying vec2 v;void main(){start=progress;v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying float start;varying vec2 v;uniform vec2 scale;uniform float alpha;uniform bool editing;
 void main(){vec2 t=v*scale; vec2 grid=abs(fract(t-.5)-.5)/max(fwidth(t),vec2(.0001));
 float l=1.-smoothstep(.0,1.,min(grid.x,grid.y));
 vec2 e=min(v,1.-v)/max(fwidth(v),vec2(.00001));
 float edge=1.-smoothstep(.4,1.8,min(e.x,e.y));
 gl_FragColor=start<max(.012,2.*fwidth(start))?vec4(1.,.38,.05,.97):vec4(editing?vec3(.05,.75,.39):vec3(.15,.61,.8),
 min(.98,alpha+(.19*l+.45*edge)*min(1.,alpha/.09)+(editing?.8*edge:0.)));}`})
 sheet=new T.Mesh(geom,mat)
 sheet.updateMatrixWorld();scene.add(sheet)
}


let directionTimer
const directions=new T.Group()
for(let i=0;i<3;i++){
 const v=new V().setComponent(i,1)
 directions.add(new T.ArrowHelper(v,new V(),1,[0xe95b4b,0x24a77a,0x3887dc][i]))
}
export function flashAxes(mask){
 clearTimeout(directionTimer)
 directions.children.forEach((a,i)=>{a.visible=!!(mask&(1<<i))})
 directions.scale.setScalar(worldPixel()*135)
 scene.add(directions);render()
 directionTimer=setTimeout(()=>{scene.remove(directions);render()},1200)
}

// Snapshot a clean scene and camera. Each tile uses the existing antialiased
// drawing buffer, so the GPU never needs a second full-resolution framebuffer.
export function imageScene(data){
 const cam=camera.clone(),aspect=innerWidth/innerHeight
 const temp=new T.Scene(),refs=referenceLayer(temp,()=>{})
 // A highlighted selection has temporary colors. Only rebuild in that case.
 const shared=ink&&!highlight&&!painted
 const geo=shared?ink.geometry:geometry(visible(data))
 const mesh=new T.Mesh(geo,inkMaterials)
 const style=data.environment||baseWorld,state=cameraState()
 const backdrop=outputPass.load(style.background==='Photo'?style.backdrop:null)
 temp.add(mesh)
 const resources=modelLayer(temp,()=>{})
 const objects=(data.models||[]).filter(m=>m.mode!=='hidden')
 const images=(data.images||[]).filter(r=>r.mode==='trace'||r.mode==='view')
 let loaded=false,disposed=false
 async function draw(output,{background,color,include},progress){
  const show=include&&(images.length+objects.length)>0
  if(show!==loaded){
   resources.sync(show?objects:[],-2)
   refs.sync(show?images:[],-2)
   loaded=show
  }
  if(show)await refs.ready()
  await backdrop
  if(disposed)return

  const {width:w,height:h}=output
  const ctx=output.getContext('2d')
  if(!ctx)throw Error('Canvas unavailable. Choose a lower resolution.')
  // Crop equally on both sides, without changing lens, location or zoom.
  const fullW=Math.max(w,h*aspect),fullH=fullW/aspect
  const left=(fullW-w)/2,top=(fullH-h)/2
  ctx.clearRect(0,0,w,h)
  if(background==='studio'){
   ctx.save()
   ctx.translate(fullW*.48-left,fullH*.38-top)
   ctx.scale(fullW*.52*Math.SQRT2,fullH*.62*Math.SQRT2)
   const gradient=ctx.createRadialGradient(0,0,0,0,0,1)
   gradient.addColorStop(0,'#fbfcfd');gradient.addColorStop(.68,'#edf2f5');gradient.addColorStop(1,'#e0e8ef')
   ctx.fillStyle=gradient;ctx.fillRect(-2,-2,4,4);ctx.restore()
  }else if(background==='solid'){
   ctx.fillStyle=color;ctx.fillRect(0,0,w,h)
  }
  // Pad both sides of each tile for the blur kernel and snapped pixel centers.
  const pad=style.render&&background!=='transparent'?Math.min(
   Math.floor(Math.min(canvas.width,canvas.height)/4),
   (style.blur?25:0)+(style.pixels?Math.ceil(style.block*fullW/innerWidth/2)+1:0)):0
  const tw=Math.min(canvas.width-2*pad,1536),th=Math.min(canvas.height-2*pad,1536)
  if(!tw||!th)throw Error('Reopen the drawing and try again.')
  const total=Math.ceil(w/tw)*Math.ceil(h/th)
  let done=0
  for(let y=0;y<h;y+=th)for(let x=0;x<w;x+=tw){
   const a=Math.min(tw,w-x),b=Math.min(th,h-y),scale=gpu.getPixelRatio()
   if(canvas.width<a||canvas.height<b||gpu.getContext().isContextLost())throw Error('Display changed. Reopen Export image and try again.')
   const ox=left+x-pad,oy=top+y-pad,aw=a+2*pad,bh=b+2*pad
   cam.setViewOffset(fullW,fullH,ox,oy,aw,bh)
   const viewport=gpu.getViewport(new T.Vector4())
   try{
    gpu.setViewport(0,0,aw/scale,bh/scale)
    outputPass.draw(temp,cam,style,state,aw,bh,{background,color,x:ox,y:oy,fw:fullW,fh:fullH})
    ctx.drawImage(canvas,pad,canvas.height-b-pad,a,b,x,y,a,b)
   }finally{
    gpu.setViewport(viewport)
    redraw()
   }
   if(progress&&++done<total)await progress(done/total)
  }
 }
 return {draw,aspect,hasInk:geo.index.count>0,planes:images.length+objects.length,flat:cam.isOrthographicCamera,dispose(){
  disposed=true
  refs.sync();resources.sync()
  if(ink?.geometry!==geo)geo.dispose()
  outputPass.load(null);outputPass.release()
 }}
}

// Share scratch memory with the tube builder only for the duration of a batch.
export function deform(points,steps,{mode,radius,inner,strength}){
 const mem=wasm.memory,extra=base+points.byteLength-mem.buffer.byteLength
 if(extra>0)mem.grow(Math.ceil(extra/65536))
 const data=new Float64Array(mem.buffer,base,points.length)
 data.set(points)
 let changed=false
 for(const [x,y,dx,dy] of steps){
  if(wasm.deform(base,points.length/3,mode,x,y,dx,dy,radius,inner,strength))changed=true
 }
 if(changed)points.set(data)
 return changed
}
