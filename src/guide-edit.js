import {Matrix4} from 'three'
import * as S from './scene.js'

const $=id=>document.getElementById(id)
export function guideEditor(source,saved,controls,exit){
 let guide=source
 const slider=$('amount')
 $('guideTitle').textContent=(saved?'Saved · ':'Active · ')+(guide.name||guide.kind)
 $('guideTip').textContent=saved?'Done updates this saved surface. Use it from Resources to draw.':'Move, rotate or scale the green surface. Existing ink stays in place.'
 $('guideType').hidden=$('bendAxis').hidden=$('undoRail').hidden=true
 $('param').textContent='Opacity'
 slider.min=0;slider.max=95;slider.value=guide.opacity??9
 $('measure').textContent=slider.value+'%'
 slider.oninput=()=>{
  guide={...guide,opacity:Number(slider.value)}
  $('measure').textContent=slider.value+'%'
  S.guideOpacity(guide.opacity)
 }
 function end(commit){
  controls.cancel()
  $('editor').classList.remove('building')
  $('builder').hidden=$('guideActions').hidden=true
  slider.oninput=$('cancelGuide').onclick=$('doneGuide').onclick=null
  exit(commit?guide:null)
 }
 $('doneGuide').disabled=false
 $('cancelGuide').onclick=()=>end(false)
 $('doneGuide').onclick=()=>end(true)
 $('editor').classList.add('building')
 $('builder').hidden=$('guideActions').hidden=false
 S.showGuide(guide,null,true)
 controls.reset();controls.show('Guide')
 return {solid:true,cancel:()=>end(false),placement:()=>({
  center:S.sheetPivot(),preview:S.moveSheet,
  commit:matrix=>{
   const key=guide.matrix?'matrix':'pose'
   const pose=guide[key]?new Matrix4().fromArray(guide[key]):new Matrix4()
   guide={...guide,[key]:pose.premultiply(matrix).toArray()}
   S.showGuide(guide,null,true)
   controls.refresh()
  }
 })}
}

export function guideGestures(current,change,save,toast){
 const button=$('close')
 let drag,suppress=false
 button.oncontextmenu=e=>e.preventDefault()
 button.addEventListener('click',e=>{
  if(suppress&&e.detail){e.preventDefault();e.stopImmediatePropagation()}
 },true)
 button.onpointerdown=e=>{
  if(drag||e.button)return
  suppress=false
  const guide=current()
  if(!guide)return
  button.setPointerCapture(e.pointerId)
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,guide}
 }
 function update(e){
  if(e.pointerId!==drag?.id)return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(!drag.axis){
   if(Math.hypot(dx,dy)<7)return
   drag.axis=Math.abs(dx)>Math.abs(dy)?'fade':'save'
   suppress=true
  }
  if(current()!==drag.guide)return
  if(drag.axis==='fade'){
   drag.value=Math.max(0,Math.min(95,Math.round((drag.guide.opacity??9)+dx/2)))
   S.guideOpacity(drag.value)
   toast('Guide opacity · '+drag.value+'%',0)
  }else{
   drag.ready=dy< -40
   toast(drag.ready?'Release to save guide':'Slide up to save',0)
  }
 }
 button.onpointermove=update
 button.onpointercancel=button.onlostpointercapture=button.onpointerup=e=>{
  if(e.pointerId!==drag?.id)return
  const commit=e.type==='pointerup'
  if(commit)update(e)
  const {guide,axis,value,ready}=drag
  drag=null
  if(!axis)return
  toast('')
  if(current()!==guide)return
  if(!commit)S.guideOpacity(guide.opacity??9)
  else if(ready)save()
  else if(axis==='fade'&&value!==(guide.opacity??9))change({...guide,opacity:value})
 }
}
