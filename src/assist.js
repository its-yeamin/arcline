const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
const tau=2*Math.PI
// A distance-based low pass keeps the response independent of event frequency.
export function stabilize(prev,raw,p,strength){
 if(!strength||!prev)return p
 const k=1-Math.exp(-distance(raw,p)/(strength*.24))
 return {...p,x:prev.x+(p.x-prev.x)*k,y:prev.y+(p.y-prev.y)*k}
}

function recognize(path){
 const a=path[0],b=path.at(-1),length=distance(a,b)
 let left=a.x,right=a.x,top=a.y,bottom=a.y,total=0,prev=a
 for(const p of path){
  left=Math.min(left,p.x);right=Math.max(right,p.x)
  top=Math.min(top,p.y);bottom=Math.max(bottom,p.y)
  total+=distance(prev,p);prev=p
 }
 const center={x:(left+right)/2,y:(top+bottom)/2},r=(right-left+bottom-top)/4
 if(r>4&&length<r*.65&&total>r*4.6&&total<r*9&&path.every(p=>Math.abs(distance(center,p)-r)<r*.32)){
  let turn=0
  for(const p of path){
   turn+=(prev.x-center.x)*(p.y-center.y)-(prev.y-center.y)*(p.x-center.x)
   prev=p
  }
  return {kind:'Circle',center,r,start:a,sign:Math.sign(turn)||1}
 }
 if(length<7||total>length*2.15)return null
 const dx=(b.x-a.x)/length,dy=(b.y-a.y)/length
 const offset=p=>(p.y-a.y)*dx-(p.x-a.x)*dy
 let max=0,min=0
 for(const p of path){
  const z=offset(p)
  min=Math.min(min,z);max=Math.max(max,z)
 }
 const tol=Math.max(4,length*.045)
 if(Math.max(max,-min)<tol)return {kind:'Line',a,b}
 if(Math.min(max,-min)>tol)return null
 const h=max>-min?max:min
 const mid={x:(a.x+b.x)/2,y:(a.y+b.y)/2}
 const shape={kind:'Arc',a,b,mid,dx,dy,h,length}
 const fit=arc(shape)
 if(path.some(p=>Math.abs(distance(p,fit.center)-fit.r)>Math.max(6,length*.09)))return null
 return shape
}
// Signed sagitta determines a circular arc through both fixed endpoints.
function arc({length,h,dx,dy,mid}){
 const k=h/2-length*length/(8*h)
 return {center:{x:mid.x-dy*k,y:mid.y+dx*k},r:Math.abs(h-k),sweep:-4*Math.atan(2*h/length)}
}
export function corrected(path,lock,tip){
 const shape=lock?.shape||recognize(path)
 if(!shape)return
 const {kind,a,b}=shape
 let steps,at
 if(kind==='Line'||(kind==='Arc'&&Math.abs(shape.h)<.1)){
  const end=kind==='Line'&&lock?tip:b
  steps=distance(a,end)/3
  at=t=>({x:a.x+(end.x-a.x)*t,y:a.y+(end.y-a.y)*t})
 }else{
  const circle=kind==='Circle'
  const {center,r,sweep}=circle?{...shape,sweep:tau*(shape.sign||1)}:arc(shape)
  const start=circle?shape.start:a
  const angle=Math.atan2(start.y-center.y,start.x-center.x)
  steps=Math.max(circle?32:8,Math.abs(sweep)*r/3)
  at=t=>({x:center.x+r*Math.cos(angle+sweep*t),y:center.y+r*Math.sin(angle+sweep*t)})
 }
 const n=Math.min(2048,Math.max(2,Math.ceil(steps)))
 return Array.from({length:n+1},(_,i)=>{
  const t=i/n,f=t*(path.length-1),j=Math.floor(f),p=path[j],q=path[j+1]||p
  return {...at(t),pressure:p.pressure+(q.pressure-p.pressure)*(f-j)}
 })
}
export function track(d,p,onHold){
 if(!d.path)d.path=[]
 d.tip=p
 if(d.lock){
  const {shape:s,anchor,h}=d.lock
  if(s.kind==='Circle'){s.r=distance(p,s.center);s.start=p}
  if(s.kind==='Arc')s.h=h+(p.y-anchor.y)*s.dx-(p.x-anchor.x)*s.dy
  return
 }
 if(d.path.length&&distance(d.path.at(-1),p)<1)return
 d.path.push(p)
 if(d.anchor&&distance(d.anchor,p)<5)return
 d.anchor=p
 clearTimeout(d.timer)
 d.timer=setTimeout(()=>{
  const a=d.path[0]
  const shape=d.path.every(q=>distance(a,q)<6)?{kind:'Circle',center:a,start:a,r:0}:recognize(d.path)
  if(!shape)return
  d.lock={shape,anchor:d.tip,h:shape.h}
  onHold(shape.kind)
 },450)
}

export function reflections(lines,mask){
 const copies=[]
 if(!mask)return copies
 for(const s of lines){
  // Avoid double ink for strokes lying on a mirror plane.
  let effective=0
  for(let i=0;i<s.p.length;i+=4){
   for(let j=0;j<3;j++)if(Math.abs(s.p[i+j])>1e-7)effective|=1<<j
   if((effective&mask)===mask)break
  }
  for(let axes=1;axes<=7;axes++){
   if((effective&mask&axes)!==axes)continue
   const reflect=(v,i)=>axes&(1<<(i%4))?-v:v
   const copy={...s,p:s.p.map(reflect)}
   if(s.normal)copy.normal=s.normal.map(reflect)
   copies.push(copy)
  }
 }
 return copies
}
