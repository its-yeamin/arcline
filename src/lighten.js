import {paint,simplifyStroke,triangleCount} from './scene.js'
import {shown} from './groups.js'

const $=id=>document.getElementById(id)
const format=new Intl.NumberFormat()
export function lighten({doc,ink,ids,saveCopy,exit,toast}){
 const panel=$('lightPanel'),slider=$('lightAmount'),list=$('lightGroups')
 const compare=$('lightCompare'),copy=$('lightCopy'),apply=$('lightApply')
 const counts=new Map(),checks=new Map()
 for(const s of ink)counts.set(s.group,(counts.get(s.group)||0)+1)
 list.replaceChildren()
 for(const g of doc.groups){
  const row=document.createElement('label'),check=document.createElement('input')
  check.type='checkbox'
  check.disabled=!counts.has(g.id)
  check.checked=!check.disabled&&(!ids||ids.has(g.id))
  row.append(check,g.name+(shown(doc,g)?check.disabled?' · Empty':'':' · Hidden'))
  list.append(row);checks.set(g.id,check)
 }
 const events=new AbortController()
 const on=(el,type,fn)=>el.addEventListener(type,fn,{signal:events.signal})
 let changes=new Map(),preview=ink,timer,holding=null,busy=false
 function disable(value){
  copy.disabled=value||!saveCopy
  apply.disabled=compare.disabled=value
 }
 function release(){
  if(holding===null)return
  holding=null;compare.textContent='Hold to compare';compare.classList.remove('on')
  paint(preview)
 }
 function update(){
  clearTimeout(timer)
  release()
  const strength=Number(slider.value)
  changes=new Map()
  let before=0,after=0,lines=0,tapers=0
  // Always simplify the original samples so slider adjustments are reversible.
  const next=ink.map(s=>{
   if(!checks.get(s.group).checked)return s
   const reduced=simplifyStroke(s,strength)
   if(reduced!==s)changes.set(s,reduced)
   if(s.brush?.profile==='Taper')tapers++
   lines++;before+=s.p.length/4;after+=reduced.p.length/4
   return reduced
  })
  if(changes.size||preview!==ink)paint(next)
  preview=changes.size?next:ink
  $('lightBefore').textContent=format.format(before)
  $('lightAfter').textContent=format.format(after)
  $('lightFrom').textContent=format.format(triangleCount(before,lines))
  $('lightTo').textContent=format.format(triangleCount(after,lines))
  $('lightDelta').textContent=!lines?'Choose a visible group':!changes.size?'No points removed':
   format.format(before-after)+' fewer points · '+(100*(before-after)/before).toFixed(1)+'% saved'
  $('lightNote').textContent=(tapers?tapers+' Taper strokes protected. ':'')+
   'Centerline bounds preserved. Orbit to check the silhouette and pressure detail.'
  disable(!changes.size)
 }
 function slide(){
  clearTimeout(timer);release();disable(true)
  $('lightLevel').textContent=slider.value+'%'
  $('lightDelta').textContent='Updating preview…'
  timer=setTimeout(update,130)
 }
 on(slider,'input',slide);on(slider,'change',update)
 on(list,'change',update)
 on($('lightAll'),'click',()=>{
  for(const check of checks.values())check.checked=!check.disabled
  update()
 })
 function original(id){
  if(holding!==null||compare.disabled)return
  holding=id;compare.textContent='Original';compare.classList.add('on');paint(ink)
 }
 on(compare,'contextmenu',e=>e.preventDefault())
 on(compare,'pointerdown',e=>{
  if(e.button)return
  compare.setPointerCapture(e.pointerId);original(e.pointerId)
 })
 for(const name of ['pointerup','pointercancel','lostpointercapture'])on(compare,name,e=>{
  if(e.pointerId===holding)release()
 })
 on(compare,'keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();original('key')}})
 on(compare,'keyup',release);on(compare,'blur',release);on(window,'blur',release)
 function end(result){
  if(busy)return
  clearTimeout(timer);events.abort();panel.hidden=true;list.replaceChildren()
  $('editor').classList.remove('restyling','lightening')
  exit(result)
 }
 const result=()=>doc.strokes.map(s=>changes.get(s)||s)
 on($('lightCancel'),'click',()=>end())
 on(apply,'click',()=>end({strokes:result()}))
 on(copy,'click',async()=>{
  busy=true;panel.inert=true
  try{
   const saved=await saveCopy(result())
   busy=false;end({saved})
  }catch(err){toast(err.message,4500)}
  finally{busy=false;panel.inert=false}
 })
 slider.value=35;$('lightLevel').textContent='35%'
 panel.hidden=false;$('editor').classList.add('restyling','lightening')
 $('lightBody').scrollTop=0
 update()
 return {styling:true,cancel:()=>end()}
}
