import {Vector3} from 'three'
import * as S from './scene.js'

const $=id=>document.getElementById(id)
const modes=['Push','Pinch','Comb']
const names=['Size','Range','Strength']
function settings(){
 const radius=+$('liqSize').value/2
 return {mode:modes.indexOf($('liqMode').value),radius,inner:radius*$('liqRange').value/100,strength:$('liqStrength').value/100}
}

// A gesture gets a fixed camera and baseline. Keep screen deltas separate from
// the original 3D samples so orbiting between gestures cannot flatten the ink.
function gesture(lines,available,x,y){
 const brush=settings(),camera=S.activeCamera(),point=new Vector3()
 const right=new Vector3(1,0,0).applyQuaternion(camera.quaternion)
 const up=new Vector3(0,1,0).applyQuaternion(camera.quaternion)
 const pixel=S.worldPixel()
 function project(line){
  const coords=[]
  let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity
  const p=line.p
  for(let i=0;i<p.length;i+=4){
   point.fromArray(p,i).applyMatrix4(camera.matrixWorldInverse)
   const z=-point.z
   point.applyMatrix4(camera.projectionMatrix)
   const x=(point.x+1)*innerWidth/2,y=(1-point.y)*innerHeight/2
   const unit=z>=camera.near&&z<=camera.far?pixel*(S.view.flat?1:z/S.view.d):0
   coords.push(x,y,unit)
   if(unit){
    left=Math.min(left,x);right=Math.max(right,x)
    top=Math.min(top,y);bottom=Math.max(bottom,y)
   }
  }
  return {line,coords:new Float64Array(coords),left,top,right,bottom}
 }
 // Fast pen movement can leave wide sample gaps. Interpolate sparse segments
 // only when needed, including both pressure channels at the new samples.
 function refine(row){
  if(brush.mode===2||available<=0)return row
  const {coords,line}=row,{p,flow}=line
  const gap=Math.max(8,brush.radius*.4)
  let result,added=0
  for(let j=3,i=4;j<coords.length;j+=3,i+=4){
   const length=Math.hypot(coords[j]-coords[j-3],coords[j+1]-coords[j-2])
   const count=coords[j+2]&&coords[j-1]?Math.min(64,Math.ceil(length/gap),available-added+1):1
   if(count>1&&!result){
    result={...line,p:p.slice(0,i)}
    if(line.tone)result.tone=line.tone.slice(0,i/4)
    if(flow)result.flow=flow.slice(0,i/4)
   }
   for(let k=1;k<count;k++){
    const u=k/count
    const f=u*coords[j-1]/((1-u)*coords[j+2]+u*coords[j-1])
    for(let a=0;a<4;a++)result.p.push(p[i+a-4]*(1-f)+p[i+a]*f)
    if(line.tone)result.tone.push(line.tone[i/4-1]*(1-f)+line.tone[i/4]*f)
    if(flow)result.flow.push(flow[i/4-1]*(1-f)+flow[i/4]*f)
    added++
   }
   if(result){
    result.p.push(p[i],p[i+1],p[i+2],p[i+3])
    if(line.tone)result.tone.push(line.tone[i/4])
    if(flow)result.flow.push(flow[i/4])
   }
  }
  return result?{...project(result),added}:row
 }
 const rows=lines.map(project),next=lines.slice(),steps=[]
 let changed=false
 function move(nx,ny){
  const length=Math.hypot(nx-x,ny-y)
  if(length<.35)return
  const count=Math.ceil(length/Math.min(6,brush.radius*.18)),dx=(nx-x)/count,dy=(ny-y)/count
  for(let i=0;i<count;i++)steps.push([x+(i+.5)*dx,y+(i+.5)*dy,dx,dy])
  x=nx;y=ny
 }
 function flush(){
  if(!steps.length||!brush.strength)return false
  let dirty=false,l=Infinity,t=Infinity,r=-Infinity,b=-Infinity
  for(const [x,y] of steps){
   l=Math.min(l,x-brush.radius);r=Math.max(r,x+brush.radius)
   t=Math.min(t,y-brush.radius);b=Math.max(b,y+brush.radius)
  }
  for(let i=0;i<rows.length;i++){
   let row=rows[i]
   if(row.left>r||row.right<l||row.top>b||row.bottom<t)continue
   if(!row.base){
    row=refine(row)
    row.base=row.coords.slice()
   }
   const {coords,base,line}=row
   if(!S.deform(coords,steps,brush))continue
   if(!row.edited){
    available-=row.added||0
    row.edited={...line,p:line.p.slice()}
    rows[i]=row;next[i]=row.edited
   }
   for(let j=0,k=0;j<coords.length;j+=3,k+=4){
    const unit=coords[j+2]
    if(!unit)continue
    const sx=(coords[j]-base[j])*unit,sy=(base[j+1]-coords[j+1])*unit
    point.fromArray(line.p,k).addScaledVector(right,sx).addScaledVector(up,sy).toArray(row.edited.p,k)
   }
   row.left=Math.min(row.left,l);row.right=Math.max(row.right,r)
   row.top=Math.min(row.top,t);row.bottom=Math.max(row.bottom,b)
   dirty=changed=true
  }
  steps.length=0
  return dirty
 }
 return {move,flush,next,get changed(){return changed}}
}

export function liquify({selected,ink,total,controls,exit}){
 const original=[...selected],rest=ink.filter(s=>!selected.has(s))
 const panel=$('liqPanel'),cursor=$('liqCursor'),mode=$('liqMode')
 let current=original,drag=null,compare=false,transform=false
 const history=[],future=[]
 const budget=300000-total+original.reduce((n,s)=>n+s.p.length/4,0)
 const hints=['Drag to move nearby points.','Pull points toward the brush center.','Rub over uneven lines to smooth them.']
 $('editor').classList.add('liquifying')
 $('liqActions').hidden=false
 $('liqCount').textContent=original.length+' selected'
 function cursorAt(x,y){
  cursor.style.left=x+'px';cursor.style.top=y+'px'
  cursor.hidden=transform||compare
 }
 function hide(){cursor.hidden=true}
 function sync(){
  const {radius,inner,mode:index}=settings()
  cursor.style.width=cursor.style.height=2*radius+'px'
  $('liqCore').style.width=$('liqCore').style.height=2*inner+'px'
  cursor.dataset.mode=mode.value
  $('liqHint').textContent=hints[index]
  for(const name of names)$('liq'+name+'Out').textContent=$('liq'+name).value+(name==='Size'?' px':'%')
 }
 function display(){
  hide()
  $('undo').disabled=!history.length||compare
  $('redo').disabled=!future.length||compare
  $('liqReset').disabled=$('liqCompare').disabled=current===original
  $('liqApply').disabled=compare
  $('liqCompare').classList.toggle('on',compare)
  $('liqSwitch').textContent=transform?'Liquify':'Transform'
  panel.hidden=transform
  controls.show(transform?current.length:0,transform&&!compare?current:null)
  if(transform){
   S.preview([]);S.paint(rest,new Set(compare?original:current))
  }else{
   S.preview(compare?original:current)
  }
 }
 function replace(next){
  history.push(current)
  if(history.length>60)history.shift()
  future.length=0;current=next;display()
 }
 function step(redo){
  if(compare||drag)return
  const from=redo?future:history
  if(!from.length)return
  ;(redo?history:future).push(current)
  current=from.pop();display()
 }
 function abort(){
  hide()
  if(drag||compare){drag=null;compare=false;display()}
 }
 function end(apply){
  controls.cancel()
  abort()
  $('editor').classList.remove('liquifying')
  panel.hidden=$('liqActions').hidden=true
  S.preview([])
  for(const id of ['liqGrip','liqCompare','liqSwitch','liqReset','liqCancel','liqApply',...names.map(n=>'liq'+n),'liqMode']){
   const el=$(id)
   el.onclick=el.oninput=el.onpointerdown=el.onpointermove=el.onpointerup=el.onpointercancel=el.onlostpointercapture=el.onkeydown=el.onkeyup=el.onblur=null
  }
  exit(apply&&current!==original?new Map(original.map((line,i)=>[line,current[i]])):null,apply)
 }
 mode.oninput=sync
 // The grip supports a vertical mode scrub alongside the native mode menu.
 const grip=$('liqGrip')
 grip.onpointerdown=e=>{
  grip.setPointerCapture(e.pointerId)
  const start=mode.selectedIndex
  grip.onpointermove=p=>{
   if(!grip.hasPointerCapture(p.pointerId))return
   mode.selectedIndex=Math.min(2,Math.max(0,start+Math.round((p.clientY-e.clientY)/30)))
   sync()
  }
 }
 for(const name of names){
  const el=$('liq'+name)
  el.oninput=()=>{sync();cursorAt(innerWidth/2,innerHeight/2)}
  el.onpointerup=el.onpointercancel=el.onblur=hide
 }
 $('liqReset').onclick=()=>{if(current!==original)replace(original)}
 $('liqSwitch').onclick=()=>{
  transform=!transform
  if(!transform)S.paint(rest)
  display()
 }
 const hold=$('liqCompare')
 hold.onpointerdown=e=>{
  hold.setPointerCapture(e.pointerId)
  compare=true;display()
 }
 hold.onpointerup=hold.onpointercancel=hold.onlostpointercapture=hold.onblur=()=>{
  if(compare){compare=false;display()}
 }
 hold.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();compare=true;display()}}
 hold.onkeyup=hold.onblur
 $('liqApply').onclick=()=>end(true)
 $('liqCancel').onclick=()=>end(false)
 S.paint(rest);sync();display()
 return {
  liquid:true,step,hide,abort,cancel:()=>end(false),apply:()=>end(true),
  get solid(){return transform||compare},
  selection:()=>transform&&!compare?new Set(current):null,
  transformed:changes=>replace(current.map(s=>changes.get(s)||s)),
  cursorAt,
  begin(x,y){
   const available=budget-current.reduce((n,s)=>n+s.p.length/4,0)
   drag=gesture(current,available,x,y);cursorAt(x,y)
  },
  move(x,y){cursorAt(x,y);drag.move(x,y)},
  preview(){if(drag?.flush())S.preview(drag.next)},
  finish(){
   drag.flush()
   const result=drag.changed?drag.next:null
   drag=null;hide()
   if(result)replace(result)
  }
 }
}
