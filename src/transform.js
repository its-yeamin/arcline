import {Vector3,Matrix4,Box3,MathUtils} from 'three'
import {drawGizmo,gizmoDrag} from './gizmo.js'
import {activeCamera,transformPreview,worldPixel,view,onCameraChange} from './scene.js'

const $=id=>document.getElementById(id)
const axes={X:new Vector3(1,0,0),Y:new Vector3(0,1,0),Z:new Vector3(0,0,1)}
const choices={Move:['View','X','Y','Z'],Rotate:['View','X','Y','Z','Free'],Scale:['All','X','Y','Z']}
const identity=new Matrix4()

function frame(lines,center){
 const box=new Box3(),v=new Vector3()
 for(const {p} of lines)for(let i=0;i<p.length;i+=4)box.expandByPoint(v.fromArray(p,i))
 const pivot=center||box.getCenter(new Vector3())
 const camera=activeCamera()
 const depth=-v.copy(pivot).applyMatrix4(camera.matrixWorldInverse).z
 const unit=worldPixel()*(view.flat?1:Math.max(.01,depth)/view.d)
 return {pivot,unit,right:axes.X.clone().applyQuaternion(camera.quaternion),
 up:axes.Y.clone().applyQuaternion(camera.quaternion),normal:axes.Z.clone().applyQuaternion(camera.quaternion)}
}

// Transform only on release. The live preview is a single GPU matrix update.
function motion({pivot,unit,right,up,normal},mode,dir,dx,dy,snap){
 const axis=axes[dir],delta=Math.abs(dx)>=Math.abs(dy)?dx:-dy
 const matrix=new Matrix4()
 let label,radius=1
 if(mode==='Move'){
  if(snap&&!axis){if(Math.abs(dx)>=Math.abs(dy))dy=0;else dx=0}
  const move=axis?axis.clone().multiplyScalar(delta*unit):right.multiplyScalar(dx*unit).addScaledVector(up,-dy*unit)
  matrix.makeTranslation(move)
  label=(axis?dir+' '+delta.toFixed(0):dx.toFixed(0)+' / '+(-dy).toFixed(0))+' px'
 }else{
  if(mode==='Rotate'){
   const free=dir==='Free'
   const rotAxis=free?up.multiplyScalar(dx).addScaledVector(right,dy).normalize():axis||normal
   let degrees=(free?Math.hypot(dx,dy):delta)*.6
   if(snap)degrees=Math.round(degrees/15)*15
   if(degrees)matrix.makeRotationAxis(rotAxis,MathUtils.degToRad(degrees))
   label=degrees.toFixed(1)+'°'
  }else{
   const scale=MathUtils.clamp(2**(delta/120),.05,20)
   if(!axis)radius=scale
   matrix.makeScale(...['X','Y','Z'].map(k=>!axis||dir===k?scale:1))
   label=Math.round(scale*100)+'%'
  }
  matrix.premultiply(new Matrix4().makeTranslation(pivot))
  matrix.multiply(new Matrix4().makeTranslation(-pivot.x,-pivot.y,-pivot.z))
 }
 return {matrix,radius,label}
}

function apply(lines,matrix,radius){
 const point=new Vector3()
 return new Map([...lines].map(s=>{
  const p=s.p.slice()
  for(let i=0;i<p.length;i+=4){
   point.fromArray(p,i).applyMatrix4(matrix).toArray(p,i)
   p[i+3]*=radius
  }
    const changed={...s,p}
    if(s.normal)changed.normal=point.fromArray(s.normal).transformDirection(matrix).toArray()
    return [s,changed]
 }))
}

export function controller({begin,finish,placement}){
 let mode='Move',dir='View',snap=false,drag=null
 const panel=$('transform'),pad=$('pad'),out=$('readout'),stick=$('stick')
 const root=$('gizmo'),toggle=$('toggleGizmo')
 let enabled=true,center=null,queued=false
 function refresh(){
  if(queued)return
  queued=true
  requestAnimationFrame(()=>{
   queued=false
   if(!enabled||panel.hidden){root.setAttribute('hidden','');return}
   const pivot=drag?drag.frame.pivot.clone():center||placement()?.center
   if(drag?.result)pivot?.applyMatrix4(drag.result.matrix)
   drawGizmo(root,pivot,mode,drag?dir:null)
  })
 }
 onCameraChange(refresh)
 toggle.onclick=()=>{
  enabled=!enabled;toggle.setAttribute('aria-pressed',String(enabled))
  toggle.classList.toggle('on',enabled);refresh()
 }
 function idle(){
  out.textContent=(dir==='View'&&mode==='Move')||dir==='Free'?'Drag in any direction':'Drag right or up to increase'
  stick.style.transform='';refresh()
 }
 function controls(){
  for(const b of $('modes').children)b.classList.toggle('on',b.dataset.mode===mode)
  const directions=choices[mode].map(key=>{
   const b=document.createElement('button')
   b.textContent=key;b.dataset.dir=key
   b.classList.toggle('on',key===dir)
   b.onclick=()=>{dir=key;controls()}
   return b
  })
  $('directions').replaceChildren(...directions)
  stick.replaceChildren(document.querySelector('[data-mode="'+mode+'"] svg').cloneNode(true))
  $('snapEdit').disabled=mode==='Scale'
  $('snapEdit').classList.toggle('on',snap&&mode!=='Scale')
  idle()
 }
 for(const b of $('modes').children)b.onclick=()=>{
  mode=b.dataset.mode
  if(!choices[mode].includes(dir))dir=choices[mode][0]
  controls()
 }
 $('snapEdit').onclick=()=>{snap=!snap;controls()}
 function start(e,handle){
  if(drag||e.button!==0)return
  const target=placement()
  const lines=target?[]:begin()
  if(!target&&!lines?.size)return
  const basis=frame(lines,target?.center)
  if(handle){
   dir=handle;controls()
   root.setPointerCapture(e.pointerId)
  }else pad.setPointerCapture(e.pointerId)
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,lines,target,frame:basis,
   map:handle?gizmoDrag(basis.pivot,mode,handle,e):null}
  refresh()
  pad.classList.add('held')
 }
 pad.onpointerdown=e=>start(e)
 root.onpointerdown=e=>{
  const handle=e.target.closest('[data-handle]')?.dataset.handle
  if(handle&&enabled&&!panel.hidden)start(e,handle)
 }
 function update(e){
  if(e.pointerId!==drag?.id)return
  const x=e.clientX-drag.x,y=e.clientY-drag.y
  // Lock the dominant scrub direction after a small dead zone.
  if(!drag.track&&Math.hypot(x,y)>3)drag.track=Math.abs(x)>=Math.abs(y)?'x':'y'
  const scalar=dir!=='Free'&&!(mode==='Move'&&dir==='View')
  const tx=scalar&&drag.track==='y'?0:x,ty=scalar&&drag.track==='x'?0:y
  const [dx,dy]=drag.map?drag.map(x,y):[tx,ty]
  const result=motion({ ...drag.frame,right:drag.frame.right.clone(),up:drag.frame.up.clone() },mode,dir,dx,dy,snap)
  out.textContent=result.label
  const k=Math.min(1,24/(Math.hypot(x,y)||1))
  stick.style.transform='translate('+x*k+'px,'+y*k+'px)'
  if(drag.target)drag.target.preview(result.matrix)
  else transformPreview(result.matrix)
  drag.result=result;refresh()
 }
 function cancel(){
  if(!drag)return
  if(drag.target)drag.target.preview(identity)
  else transformPreview(identity)
  drag=null;pad.classList.remove('held');idle()
 }
 root.onpointermove=pad.onpointermove=update
 root.onpointerup=pad.onpointerup=e=>{
  if(e.pointerId!==drag?.id)return
  update(e)
  const {lines,result,track,target}=drag
  cancel()
  if(track&&!result.matrix.equals(identity)){
   if(target)target.commit(result.matrix)
   else finish(apply(lines,result.matrix,result.radius))
  }
 }
 pad.onpointercancel=pad.onlostpointercapture=e=>{if(e.pointerId===drag?.id)cancel()}
 root.onpointercancel=root.onlostpointercapture=pad.onpointercancel
 root.oncontextmenu=pad.oncontextmenu=e=>e.preventDefault()
 controls()
 return {busy:()=>!!drag,cancel,refresh,reset(){mode='Move';dir='View';snap=false;controls()},show(n,lines){
  center=n&&lines?frame(lines).pivot:null
  panel.hidden=!n
  refresh()
  $('count').textContent=typeof n==='string'?n:n+' selected'
 }}
}
