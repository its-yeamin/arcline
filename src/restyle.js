import {wheel} from './color.js'
import {defaults,profiles,materials,patterns,ranges} from './brush.js'
import * as S from './scene.js'

const $=id=>document.getElementById(id)
const button=(text,action)=>{
 const b=document.createElement('button')
 b.textContent=text;b.onclick=action;return b
}

// Older projects have only a color and world-space radii. Estimate the nominal
// width once on entry, so orbiting or zooming during a preview can't change it.
function original(s,pixel){
 if(s.brush)return s.brush
 const width=Math.max(1,Math.min(100,Math.round(2*s.p[3]/pixel)))
 return {...defaults,color:s.color,width,pressure:'Off'}
}
function restyled(s,base,patch){
 if(!Object.keys(patch).some(k=>base[k]!==patch[k]))return s
 if(!s.brush&&Object.keys(patch).every(k=>k==='color'))return {...s,color:patch.color}
 const brush={...base,...patch},next={...s,brush,color:brush.color,normal:s.normal||[0,0,1]}
 if(brush.width!==base.width){
  const factor=brush.width/base.width
  next.p=s.p.slice()
  for(let i=3;i<next.p.length;i+=4)next.p[i]*=factor
 }
 return next
}

export function restyle({selected,ink,presets=[],exit}){
 const panel=$('stylePanel'),pixel=S.worldPixel()
 const styles=new Map(ink.map(s=>[s,original(s,pixel)]))
 const rangesUI={},undo=[],redo=[]
 $('restyleWheel').open=false
 const paintWheel=wheel($('selectedWheel'),(color,commit)=>{
  if(commit)update({color})
  else{$('inkHex').value=color;$('inkColor').value=color;preview({color})}
 })
 let targets=selected,patch={},pending=null,frame=0,compare=false,locate=false
 const value=(s,k)=>k==='group'?s.group:styles.get(s)[k]
 function mixed(k){
  if(k in patch)return patch[k]
  const first=value(targets.values().next().value,k)
  for(const s of targets)if(value(s,k)!==first)return null
  return first
 }
 function changes(delta){
  const result=new Map()
  for(const s of targets){
   const line=restyled(s,styles.get(s),delta)
   if(line!==s)result.set(s,line)
  }
  return result
 }
 function paint(){
  frame=0
  if(locate)return S.paint(ink,targets)
  if(compare)return S.paint(ink)
  const map=changes(pending||patch)
  S.paint(ink.map(s=>map.get(s)||s))
 }
 function preview(delta){
  pending={...patch,...delta}
  if(!frame)frame=requestAnimationFrame(paint)
 }
 function refresh(){
  pending=null
  $('styleCount').textContent=targets.size+(targets.size===1?' stroke':' strokes')
  $('styleUndo').disabled=!undo.length
  $('styleRedo').disabled=!redo.length
  const editing=Object.keys(patch).length>0
  $('styleApply').disabled=!editing&&targets===selected
  for(const b of $('styleMatch').children)b.disabled=editing||targets.size===ink.length
  $('matchHint').textContent=editing?'Undo style changes to expand the selection.':targets.size===ink.length?'All visible ink selected.':'Matches visible strokes across groups.'
  const color=mixed('color'),material=mixed('material'),profile=mixed('profile')
  $('inkHex').value=color?.toUpperCase()||''
  $('inkHex').placeholder='Mixed'
  $('inkColor').value=color||styles.get(targets.values().next().value).color
  paintWheel($('inkColor').value)
  $('styleProfile').textContent=profile||'Mixed'
  $('styleMaterial').textContent=material||'Mixed'
  for(const [id,v] of [['inkProfiles',profile],['inkMaterials',material],['inkSwatches',color]]){
   for(const b of $(id).children){
    const on=b.value===v
    b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on))
   }
  }
  for(const [key,{slider,number}] of Object.entries(rangesUI)){
   const v=mixed(key)
   slider.value=v??styles.get(targets.values().next().value)[key]
   number.value=v??'';number.placeholder='Mix'
   slider.setAttribute('aria-valuetext',v===null?'Mixed':String(v))
  }
  $('inkGlow').hidden=material!=='Glow'
  $('inkPatternRow').hidden=!['Shaded','Shadeless'].includes(material)
  $('inkPattern').value=mixed('pattern')||''
  $('inkPreset').value=''
  if(!frame)frame=requestAnimationFrame(paint)
 }
 function push(next,lines=targets){
  undo.push({targets,patch})
  if(undo.length>60)undo.shift()
  redo.length=0;patch=next;targets=lines;refresh()
 }
 function update(delta){
  const next={...patch,...delta}
  for(const k of Object.keys(delta)){
   let same=true
   for(const s of targets)if(value(s,k)!==delta[k]){same=false;break}
   if(same)delete next[k]
  }
  if(Object.keys(delta).every(k=>patch[k]===next[k]))return refresh()
  push(next)
 }
 function step(forward){
  const from=forward?redo:undo
  if(!from.length)return
  const state=from.pop()
  ;(forward?undo:redo).push({targets,patch})
  targets=state.targets;patch=state.patch;refresh()
 }
 for(const b of $('styleMatch').children)b.onclick=()=>{
  const key=b.dataset.match,values=new Set([...targets].map(s=>value(s,key)))
  const lines=new Set(ink.filter(s=>values.has(value(s,key))))
  if(lines.size>targets.size)push({},lines)
  else $('matchHint').textContent='No additional matches.'
 }
 function range(parent,key,label){
  const row=document.createElement('div'),slider=document.createElement('input'),number=document.createElement('input')
  row.className='brushRange';row.textContent=label
  slider.type='range';number.type='number';number.inputMode='numeric'
  for(const el of [slider,number]){
   const [min,max]=ranges[key]
   el.min=min;el.max=max;el.setAttribute('aria-label','Selected '+key+(el===number?' value':''))
  }
  slider.oninput=()=>{
   number.value=slider.value;slider.setAttribute('aria-valuetext',slider.value)
   preview({[key]:+slider.value})
  }
  slider.onchange=()=>update({[key]:+slider.value})
  slider.onpointercancel=refresh
  number.onchange=()=>number.value&&number.validity.valid?update({[key]:+number.value}):refresh()
  number.onkeydown=e=>{if(e.key==='Enter')number.blur()}
  rangesUI[key]={slider,number}
  row.append(slider,number);$(parent).append(row)
 }
 $('styleRanges').replaceChildren();$('inkGlow').replaceChildren()
 range('styleRanges','width','Width · px')
 range('styleRanges','opacity','Opacity %')
 range('inkGlow','glow','Glow %')
 for(const [id,key,values] of [['inkProfiles','profile',profiles],['inkMaterials','material',materials]]){
  $(id).replaceChildren(...values.map((name,i)=>{
   const b=button(name,()=>update({[key]:name}))
   b.value=name
   if(key==='profile')b.prepend($('profiles').children[i].querySelector('svg').cloneNode(true))
   return b
  }))
 }
 $('inkSwatches').replaceChildren(...[...$('colors').children].map(el=>{
  const sw=el.title,b=button('',()=>update({color:sw})),dot=document.createElement('i')
  b.title=b.value=sw;dot.style.background=sw;b.append(dot);return b
 }))
 $('inkColor').oninput=e=>{preview({color:e.target.value});$('inkHex').value=e.target.value}
 $('inkColor').onchange=e=>update({color:e.target.value})
 $('inkHex').onchange=e=>{
  const color=e.target.value.trim().replace(/^#/,'').toLowerCase()
  if(/^[a-f0-9]{6}$/.test(color))update({color:'#'+color})
  else refresh()
 }
 $('inkHex').onkeydown=e=>{if(e.key==='Enter')e.target.blur()}
 $('inkPattern').replaceChildren(new Option('Mixed',''),...patterns.map(p=>new Option(p,p)))
 $('inkPattern').options[0].disabled=true
 $('inkPattern').onchange=e=>update({pattern:e.target.value})
 $('inkPresetRow').hidden=!presets.length
 $('inkPreset').replaceChildren(new Option('Apply preset…',''),...presets.map((p,i)=>new Option(p.name,i)))
 $('inkPreset').onchange=e=>{
  const preset=presets[e.target.value]
  if(!preset)return
  const {pressure,response,...appearance}=preset.brush
  update(appearance)
 }
 function finish(apply){
  cancelAnimationFrame(frame)
  // Release callbacks that would otherwise retain this project's geometry.
  for(const el of panel.querySelectorAll('button,input,select')){
   el.onclick=el.oninput=el.onchange=el.onkeydown=el.oncontextmenu=null
   el.onpointercancel=el.onpointerdown=el.onlostpointercapture=null
  }
  $('selectedWheel').replaceWith($('selectedWheel').cloneNode(false))
  panel.hidden=true;$('editor').classList.remove('restyling')
  const map=apply?changes(patch):new Map()
  exit(map,apply?new Set([...targets].map(s=>map.get(s)||s)):selected)
 }
 $('styleUndo').onclick=()=>step(false)
 $('styleRedo').onclick=()=>step(true)
 $('styleApply').onclick=()=>finish(true)
 $('styleCancel').onclick=()=>finish(false)
 function hold(id,set){
  const b=$(id)
  function show(active){
   b.classList.toggle('on',active);set(active)
   if(!frame)frame=requestAnimationFrame(paint)
  }
  b.classList.remove('on')
  b.oncontextmenu=e=>e.preventDefault()
  b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);show(true)}
  b.onlostpointercapture=()=>show(false)
 }
 hold('styleCompare',v=>compare=v)
 hold('styleLocate',v=>locate=v)
 panel.hidden=false;$('editor').classList.add('restyling')
 $('styleBody').scrollTop=0;refresh()
 return {styling:true,step,cancel:()=>finish(false)}
}
