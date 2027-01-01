import {Vector3,MathUtils} from 'three'
import {activeCamera,view,worldPixel} from './scene.js'

// World-space controls, drawn separately from the artwork so their size and
// hit areas remain usable at any zoom. Project relative to the actual pivot.
const names=['X','Y','Z'],colors=['#e24739','#099565','#2773e0']
const unitAxes=names.map((_,i)=>new Vector3().setComponent(i,1))
const point=p=>p.x.toFixed(2)+','+p.y.toFixed(2)
const tau=2*Math.PI
function projection(pivot){
 const camera=activeCamera()
 const depth=-pivot.clone().applyMatrix4(camera.matrixWorldInverse).z
 if(depth<camera.near||depth>camera.far)return null
 const p=pivot.clone().project(camera),x=(1+p.x)*innerWidth/2,y=(1-p.y)*innerHeight/2
 const factor=view.flat?0:worldPixel()/view.d
 const inverse=camera.quaternion.clone().invert()
 const axes=unitAxes.map(v=>{
  const a=v.clone().applyQuaternion(inverse)
  // Differential of perspective projection in screen pixels per pivot pixel.
  return {x:a.x+(x-innerWidth/2)*factor*a.z,y:-a.y+(y-innerHeight/2)*factor*a.z,z:a.z}
 })
 return {x,y,axes,factor}
}
function ring(a,b,r){
 const length=Math.hypot(a.z,b.z)
 const start=length<.001?0:Math.atan2(b.z,a.z)-Math.PI/2
 const points=[]
 for(let i=0;i<=80;i++){
  const t=start+tau*i/80,c=r*Math.cos(t),s=r*Math.sin(t)
  points.push(point({x:a.x*c+b.x*s,y:a.y*c+b.y*s}))
 }
 return ['M'+points.slice(0,41).join('L'),'M'+points.slice(40).join('L')]
}
function coloredPath(path,width,color){
 return '<path d="'+path+'" stroke="white" stroke-width="'+(width+3)+'"/><path d="'+path+'" stroke="'+color+'" stroke-width="'+width+'"/>'
}
function hit(path){
 return '<path class="grabAxis" d="'+path+'" stroke="transparent" stroke-width="26"/>'
}
function label(name,x,y,color){
 return '<text x="'+x+'" y="'+y+'" fill="'+color+'">'+name+'</text>'
}
export function drawGizmo(root,pivot,mode,active){
 const p=pivot&&projection(pivot)
 root.toggleAttribute('hidden',!p)
 if(!p)return
 const {x,y,axes}=p
 const r=MathUtils.clamp(Math.min(innerWidth,innerHeight)*.15,76,108)
 const paths=[],tips=[],used=[]
 for(let i=0;i<3;i++){
  const name=names[i],color=colors[i],axis=axes[i]
  const start='<g data-handle="'+name+'" aria-label="'+mode+' '+name+'" opacity="'+(!active||active===name?1:.35)+'"><title>'+mode+' '+name+'</title>'
  const width=active===name?6:4
  if(mode==='Rotate'){
   const [front,back]=ring(axes[(i+1)%3],axes[(i+2)%3],r*.85)
   paths.push(start+'<g opacity=".54" stroke-dasharray="6 6">'+coloredPath(back,width,color)+'</g>'+hit(back)+'</g>')
   tips.push(start+coloredPath(front,width,color)+hit(front)+'</g>')
   continue
  }
  const len=Math.hypot(axis.x,axis.y)
  if(len<.18)continue
  let dx=axis.x/len,dy=axis.y/len
  // At some camera angles two positive axes coincide. Put one grip on
  // the negative side instead of losing it underneath the first handle.
  const reverse=used.some(v=>dx*v.x+dy*v.y>.95)
  if(reverse){dx=-dx;dy=-dy}
  used.push({x:dx,y:dy})
  const dist=r*Math.max(.60,Math.min(1,len)),end=dist-(mode==='Move'?14:0)
  const shaft='M0,0L'+point({x:dx*end,y:dy*end})
  const tip='translate('+point({x:dist*dx,y:dist*dy})+')'
  const grip=mode==='Move'?
   '<g transform="rotate('+Math.atan2(dy,dx)*180/Math.PI+')"><path d="M7 0L-18 -10Q-14 0 -18 10Z" fill="'+color+'" stroke="white" stroke-width="2"/><path d="M4 0L-15 0 -17 8Z" fill="#162844" opacity=".22" stroke="none"/></g>':
   '<rect x="-10" y="-10" width="20" height="20" rx="3" fill="'+color+'" stroke="white" stroke-width="2"/><path d="M-8 -8H8L4 -4H-4V4L-8 8Z" fill="white" opacity=".32" stroke="none"/>'
  paths.push(start+coloredPath(shaft,width,color)+hit(shaft)+'</g>')
  tips.push(start+'<g transform="'+tip+'">'+grip+label((reverse?'−':'')+name,dx*22,dy*22,color)+
   '<circle class="grabTip" r="20" fill="transparent"/></g></g>')
 }
 const center=mode==='Move'?'View':mode==='Rotate'?'Free':'All'
 const shape=mode==='Scale'?'<rect x="-12" y="-12" width="24" height="24" rx="5"/>':'<circle r="14"/>'
 root.innerHTML='<defs><radialGradient id="pivotBall" cx=".35" cy=".28" r=".75"><stop stop-color="#fff"/><stop offset=".42" stop-color="#c5d5e5"/><stop offset="1" stop-color="#435873"/></radialGradient></defs>'+
  '<g transform="translate('+point(p)+')" stroke-linecap="round" stroke-linejoin="round">'+paths.join('')+tips.join('')+
  '<g data-handle="'+center+'" aria-label="'+mode+' '+center+'" fill="url(#pivotBall)" stroke="white" stroke-width="2"><title>'+mode+' '+center+'</title>'+shape+
  '<circle class="grabTip" r="20" fill="transparent" stroke="none"/></g></g>'
}

// Freeze the view and pivot for a drag. Return the equivalent input for the
// existing pad transform, sharing snapping, undo, brush radius and placement.
export function gizmoDrag(pivot,mode,dir,start){
 const {x,y,axes,factor}=projection(pivot)
 const i=names.indexOf(dir),sx=start.clientX-x,sy=start.clientY-y
 if(i<0)return (dx,dy)=>mode==='Scale'?[dx-dy,0]:[dx,dy]
 const axis=axes[i]
 if(mode==='Rotate'){
  const a=axes[(i+1)%3],b=axes[(i+2)%3],det=a.x*b.y-a.y*b.x
  if(Math.abs(det)<.12){
   // An edge-on circle has no invertible ellipse. Use the tangent of
   // the front arc so it still works in cardinal views.
   const tx=b.x*a.z-a.x*b.z,ty=b.y*a.z-a.y*b.z
   return (dx,dy)=>[dx*tx+dy*ty,0]
  }
  const angle=(u,v)=>Math.atan2(a.x*v-a.y*u,b.y*u-b.x*v)
  let last=angle(sx,sy),total=0
  return (dx,dy)=>{
   const u=sx+dx,v=sy+dy
   if(Math.hypot(u,v)>8){
    const next=angle(u,v)
    total+=Math.atan2(Math.sin(next-last),Math.cos(next-last))
    last=next
   }
   return [MathUtils.radToDeg(total)/.6,0]
  }
 }
 const len=Math.hypot(axis.x,axis.y),sign=sx*axis.x+sy*axis.y<0?-1:1
 return (dx,dy)=>{
  const distance=(dx*axis.x+dy*axis.y)/len
  if(mode==='Scale')return [sign*distance,0]
  const t=distance/len
  return [t/Math.max(.1,1+t*axis.z*factor),0]
 }
}
