import {Matrix4} from 'three'
import {loft,bendBase,bend,primitive,shapes} from './surfaces.js'
import * as S from './scene.js'

const $=id=>document.getElementById(id)
export function builder(kind,doc,controls,exit,toast){
 const slider=$('amount'),tip=$('guideTip'),type=$('guideType')
 const isBend=kind==='Bend',isLoft=kind==='Loft',solid=shapes.includes(kind)
 const rails=[]
 let guide=null,base,path,vertical=false
 const size=S.worldPixel()*Math.min(innerWidth,innerHeight)*.49
 function range(label,min,max,value){
  $('param').textContent=label
  slider.min=min;slider.max=max;slider.value=value
 }
 function refresh(){
  const value=Number(slider.value)
  $('measure').textContent=value+(solid?'':'%')
  try{
   if(solid){
    guide.segments=value
    controls.show(guide.kind)
    S.showGuide(guide)
   }else if(isLoft){
    tip.textContent=rails.length+' rails · Tap strokes in order'
    $('undoRail').disabled=!rails.length
    S.paint(doc.strokes,new Set(rails))
    guide=rails.length<2?null:loft(rails,value/100)
    S.showGuide(guide)
   }else{
    guide=path?bend(base,path,value/100):null
    S.showGuide(guide||base.sheet,base.weights)
   }
  }catch(err){
   guide=null
   S.showGuide(isBend?base.sheet:null,base?.weights)
   toast(err.message)
  }
  $('doneGuide').disabled=!guide
 }
 function shape(){
  const next=primitive(type.value,size)
  if(guide)next.matrix=guide.matrix
  guide=next
  range('Segments',guide.kind==='Cube'?1:guide.kind==='Sphere'?6:3,guide.kind==='Cube'?24:64,guide.segments)
  refresh()
 }
 function direction(next){
  base=bendBase(doc.guide,S.activeCamera(),next)
  vertical=next
  $('bendAxis').textContent=next?'Direction · Down':'Direction · Across'
  refresh()
 }
 function end(commit){
  if(commit&&!guide)return
  controls.cancel()
  $('editor').classList.remove('building')
  $('builder').hidden=$('guideActions').hidden=true
  slider.oninput=type.onchange=$('bendAxis').onclick=$('undoRail').onclick=null
  $('cancelGuide').onclick=$('doneGuide').onclick=null
  exit(commit?guide:null)
 }

 $('guideTitle').textContent=solid?'Primitive shape':kind
 $('undoRail').hidden=!isLoft
 $('bendAxis').hidden=!isBend
 type.hidden=!solid
 if(isBend){
  tip.textContent='Trace an arc from the orange edge. Drag the slider to adjust depth.'
  range('Bend depth',-200,200,100)
  direction(false)
 }else if(isLoft){
  range('Tension',0,100,65)
  refresh()
 }else{
  tip.textContent='Use the pad to position the guide.'
  type.value=kind
  controls.reset()
  shape()
 }
 slider.oninput=refresh
 type.onchange=shape
 $('bendAxis').onclick=()=>{try{direction(!vertical)}catch(err){toast(err.message)}}
 $('undoRail').onclick=()=>{rails.pop();refresh()}
 $('cancelGuide').onclick=()=>end(false)
 $('doneGuide').onclick=()=>end(true)
 $('editor').classList.add('building')
 $('builder').hidden=$('guideActions').hidden=false

 return {
  solid,isLoft,isBend,
  cancel:()=>end(false),
  placement(){
   if(!solid||!guide)return null
   return {
    center:S.sheetPivot(),preview:S.moveSheet,
    commit:matrix=>{
     guide.matrix=new Matrix4().fromArray(guide.matrix).premultiply(matrix).toArray()
     refresh()
    }
   }
  },
  trace(points){
   if(points.length<3){toast('Trace a longer arc.');return}
   path=points
   refresh()
  },
  add(strokes){
   for(const s of strokes){
    if(rails.includes(s))continue
    if(rails.length>=32){toast('A loft can use up to 32 rails.');break}
    rails.push(s)
   }
   refresh()
  }
 }
}
