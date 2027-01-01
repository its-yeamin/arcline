import {wheel,quickColor} from './color.js'
import {colorPressure,defaults,profiles,materials,patterns,point,stroke,ranges} from './brush.js'
import {brushPreview,worldPixel} from './scene.js'

const $=id=>document.getElementById(id)
const hints={
 Shadeless:'Flat ink that keeps its color as you orbit.',
 Shaded:'Sunlight shapes the stroke. Adjust the lighting and shadows in Stage.',
 Glow:'A luminous core surrounded by a soft halo.',
 Cutout:'Reveals the background through ink behind this stroke. Previewed on a dark stripe.'
}
const marks=['M4 13 Q20 3 48 10','M4 14 Q25 4 48 10','M4 16 L44 5','M4 13 Q14 -2 26 10 T48 6','M2 14 Q22 1 50 10 Q22 8 2 14','M3 13 Q25 2 48 10']
const $button=(text,action)=>{
 const b=document.createElement('button')
 b.textContent=text;b.type='button';b.onclick=action;return b
}

export function studio({persist,pen,toast,sampleColor}){
 let current={...defaults},presets=[],queued=false,lastPressure='Size'
 const panel=$('studio'),inputs={}
 let soft=false
 const endpoint=()=>soft&&colorPressure(current)?'lightColor':'color'
 const setColor=(color,commit=true)=>update({[endpoint()]:color},commit)
 const paintWheel=wheel($('hueWheel'),setColor)
 $('softEnd').onclick=()=>{soft=true;refresh()}
 $('firmEnd').onclick=()=>{soft=false;refresh()}
 $('editRamp').onclick=()=>{show('color');soft=true;refresh()}
 $('inkDrop').onclick=()=>sampleColor('drop',endpoint())
 $('screenDrop').onclick=()=>sampleColor('pixel',endpoint())
 quickColor($('color'),()=>current[endpoint()]||'#ffffff',setColor,()=>{
  if(!panel.hidden&&!$('hueWheel').parentElement.hidden)hide()
  else show('color')
 })
 function preview(){
  if(queued||panel.hidden)return
  queued=true
  requestAnimationFrame(()=>{
   queued=false
   if(panel.hidden)return
   const line=stroke(current,[0,0,1]),items=[]
   if(current.material==='Cutout')items.push({color:'#273750',p:[-2.6,0,-.8,.59,2.6,0,-.8,.59]})
   for(let i=0;i<100;i++){
    const t=i/99
    point(line,[5*t-2.5,Math.sin(t*6.28-.6)*.25,0],.008,.12+.88*Math.sin(t*Math.PI))
   }
   items.push(line)
   brushPreview($('brushPreview'),items)
  })
 }
 function refresh(){
  const b=current
  $('value').textContent=b.width+' px'
  $('dot').style.setProperty('--radius',(2+10*Math.sqrt(b.width/100))+'px')
  $('brushes').style.color=b.color==='#ffffff'?'#9ca1b1':b.color
  $('alpha').textContent=b.opacity+'%'
  $('alpha').style.setProperty('--ink-alpha',b.opacity/100)
  $('brushes').title=b.profile+' · Drag vertically to change brush'
  $('brushes').querySelector('svg').innerHTML=$('profiles').children[profiles.indexOf(b.profile)].querySelector('svg').innerHTML
  $('brushes').querySelector('svg').setAttribute('viewBox','0 0 52 20')
  $('pressure').classList.toggle('on',b.pressure!=='Off')
  if(b.pressure!=='Off')lastPressure=b.pressure
  if(!colorPressure(b))soft=false
  const softColor=b.lightColor||'#ffffff',chosen=soft?softColor:b.color
  $('studioColor').value=chosen
  $('colorCaption').textContent=soft?'Light':'Color'
  $('colorEnds').hidden=$('editRamp').hidden=!colorPressure(b)
  $('softEnd').classList.toggle('on',soft);$('firmEnd').classList.toggle('on',!soft)
  $('softEnd').style.setProperty('--end',softColor)
  $('firmEnd').style.setProperty('--end',b.color)
  $('editRamp').firstElementChild.style.background='linear-gradient(90deg,'+softColor+','+b.color+')'
  paintWheel(chosen)
  $('color').style.setProperty('--color',chosen)
  $('hex').value=chosen.toUpperCase()
  $('dynamics').value=b.pressure
  $('texture').value=b.pattern
  for(const el of $('colors').children)el.classList.toggle('selected',el.title===chosen)
  for(const el of $('profiles').children)el.classList.toggle('on',el.dataset.profile===b.profile)
  for(const el of $('materials').children)el.classList.toggle('on',el.textContent===b.material)
  for(const [key,{slider,number}] of Object.entries(inputs))slider.value=number.value=b[key]
  $('responseRange').hidden=b.pressure==='Off'
  $('glowRange').hidden=b.material!=='Glow'
  $('textureRow').hidden=b.material==='Cutout'||b.material==='Glow'
  $('textureRanges').hidden=$('textureRow').hidden||b.pattern==='None'
  $('materialHint').textContent=hints[b.material]
  $('brushPreview').classList.toggle('dark',b.material==='Glow'||parseInt(b.color.slice(1,3),16)>210&&parseInt(b.color.slice(3,5),16)>210)
  preview()
 }
 function update(delta,commit=true){
  current={...current,...delta}
  refresh()
  if(commit)persist({...current},presets)
 }
 function show(which){
  pen();soft=false
  panel.hidden=false
  $('brushes').classList.add('on')
  for(const b of $('brushTabs').children)b.classList.toggle('on',b.dataset.tab===which)
  for(const p of panel.querySelectorAll('[data-pane]'))p.hidden=p.dataset.pane!==which
  panel.scrollTop=0;refresh()
 }
 function hide(){panel.hidden=true;$('brushes').classList.remove('on');if(soft){soft=false;refresh()}}
 function range(parent,key,label){
  const [min,max]=ranges[key]
  const row=document.createElement('label')
  row.className='brushRange';row.textContent=label
  const slider=document.createElement('input'),number=document.createElement('input')
  slider.type='range';number.type='number';number.inputMode='numeric'
  for(const input of [slider,number]){input.min=min;input.max=max;input.setAttribute('aria-label',label+(input===number?' value':''))}
  slider.oninput=()=>update({[key]:Number(slider.value)},false)
  slider.onchange=()=>update({[key]:Number(slider.value)})
  number.onchange=()=>{
   if(!number.value||!number.validity.valid){number.value=current[key];return}
   update({[key]:Number(number.value)})
  }
  number.onkeydown=e=>{if(e.key==='Enter')number.blur()}
  inputs[key]={slider,number}
  row.append(slider,number);$(parent).append(row)
 }
 range('sizeRanges','width','Width · px')
 range('sizeRanges','opacity','Opacity %')
 range('responseRange','response','Response %')
 range('glowRange','glow','Glow %')
 range('textureRanges','intensity','Intensity %')
 range('textureRanges','angle','Angle °')
 range('textureRanges','contrast','Contrast %')
 for(const [i,name] of profiles.entries()){
  const b=$button(name,()=>update({profile:name}))
  b.dataset.profile=name
  b.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 52 20" aria-hidden="true"><path d="'+marks[i]+'" style="stroke-width:'+ [5,8,7,3,1,3][i]+';stroke-linecap:'+(i===2?'square':'round')+';fill:'+(i===4?'currentColor':'none')+';stroke-dasharray:'+(i===5?'1 3':'none')+'"/></svg>')
  $('profiles').append(b)
 }
 for(const name of materials)$('materials').append($button(name,()=>update({material:name})))
 for(const name of patterns)$('texture').add(new Option(name,name))
 $('texture').onchange=e=>update({pattern:e.target.value})
 $('dynamics').onchange=e=>update({pressure:e.target.value})
 for(const b of $('brushTabs').children)b.onclick=()=>show(b.dataset.tab)
 function drawer(open){
  $('quickPresets').hidden=!open
  $('presetTab').setAttribute('aria-expanded',String(open))
 }
 $('presetTab').onclick=()=>{
  if(innerWidth<540)return show('presets')
  drawer($('quickPresets').hidden)
 }
 $('quickSave').onclick=()=>{
  let n=presets.length+1
  while(presets.some(p=>p.name===current.profile+' '+n))n++
  const name=current.profile+' '+n
  savePreset(name)
 }
 // A vertical scrub is one edit. Cancel restores the initial brush.
 function scrub(id,key,tap){
  const button=$(id)
  let drag,used=false
  button.oncontextmenu=e=>e.preventDefault()
  button.onpointerdown=e=>{
   if(e.button||drag)return
   button.setPointerCapture(e.pointerId)
   used=false;drag={id:e.pointerId,y:e.clientY,original:current[key]}
  }
  button.onpointermove=e=>{
   if(drag?.id!==e.pointerId)return
   const dy=drag.y-e.clientY
   if(!used&&Math.abs(dy)<6)return
   used=true
   const profile=key==='profile'
   const [min,max]=profile?[0,profiles.length-1]:ranges[key]
   const start=profile?profiles.indexOf(drag.original):drag.original
   const index=Math.max(min,Math.min(max,start+Math.round(dy/(profile?24:2))))
   const value=profile?profiles[index]:index
   if(current[key]!==value)update({[key]:value},false)
   toast(profile?value:key==='width'?value+' px':value+'% opacity',700)
  }
  button.onpointerup=e=>{
   if(drag?.id!==e.pointerId)return
   drag=null
   if(used)update({})
  }
  button.onlostpointercapture=button.onpointercancel=e=>{
   if(drag?.id!==e.pointerId)return
   update({[key]:drag.original},false);drag=null
  }
  button.onclick=e=>{if(!used||!e.detail)tap()}
 }
 scrub('brushes','profile',()=>panel.hidden?show('brush'):hide())
 scrub('size','width',()=>show('brush'))
 scrub('alpha','opacity',()=>show('brush'))
 $('pressure').onclick=()=>{
  update({pressure:current.pressure==='Off'?lastPressure:'Off'})
  toast('Pressure · '+current.pressure)
 }
 $('closeBrush').onclick=hide
 $('resetBrush').onclick=()=>{current={};update(defaults)}
 for(const sw of ['#202e42','#f24930','#ffb42c','#1ca689','#317ce2','#9354d8','#ffffff']){
  const b=$button('',()=>{pen();setColor(sw)})
  b.append(document.createElement('span'));b.title=sw;b.style.setProperty('--sw',sw)
  $('colors').append(b)
 }
 $('studioColor').oninput=e=>setColor(e.target.value,false)
 $('studioColor').onchange=e=>setColor(e.target.value)
 $('hex').onchange=e=>{
  const color=e.target.value.replace(/^#/,'')
  if(/^[0-9a-f]{6}$/i.test(color))setColor('#'+color.toLowerCase())
  else refresh()
 }
 $('hex').onkeydown=e=>{if(e.key==='Enter')e.target.blur()}
 function list(){
  const box=$('presets'),quick=$('quickList')
  box.replaceChildren();quick.replaceChildren()
  if(!presets.length)quick.textContent='Tap + to save a brush.'
  if(!presets.length)box.textContent='Save this brush to use again in this sketch.'
  presets.forEach(({name,brush},index)=>{
   const recall=$button('',()=>{
    pen();current={};update(brush);toast(name,950)
   })
   recall.title=name
   recall.setAttribute('aria-label','Use preset '+name)
   const tip=$('profiles').children[profiles.indexOf(brush.profile)].querySelector('svg').cloneNode(true)
   tip.style.color=brush.color
   const info=document.createElement('small')
   info.textContent=brush.width+' px · '+brush.opacity+'%'
   recall.append(tip,info);quick.append(recall)
   const row=document.createElement('div')
   const load=$button('',()=>{current={};update(brush);show('brush')})
   load.title='Load '+name
   const chip=document.createElement('i');chip.style.background=brush.color
   const caption=document.createElement('span'),details=document.createElement('small')
   caption.textContent=name;details.textContent=brush.profile+' · '+brush.width+' px · '+brush.opacity+'% · '+brush.material
   caption.append(details);load.append(chip,caption)
   const del=$button('×',()=>{
    if(!confirm('Remove “'+name+'” from this sketch? Existing strokes will stay.'))return
    presets=presets.filter((_,i)=>i!==index);list();update({})
   })
   del.title='Remove '+name
   row.append(load,del);box.append(row)
  })
 }
 $('presetForm').onsubmit=e=>{
  e.preventDefault()
  const name=$('presetName').value.trim()||current.profile+' '+(presets.length+1)
  savePreset(name)
 }
 function savePreset(name){
  if(presets.length>=64){toast('Remove a preset first. Each sketch holds 64.');return}
  if(presets.some(p=>p.name===name)){toast('Choose a different preset name.');return}
  presets=[{name,brush:{...current}},...presets]
  $('presetName').value='';list();update({})
 }
 return {get:()=>current,hide,
  init(data){
   drawer(false);hide();current={...(data.activeBrush||defaults)};presets=data.presets||[]
   lastPressure='Size';$('presetName').value='';list();refresh()
  },
  color(color,key='color'){pen();update({[key]:color})},
  sampled(color,key){
   show('color');soft=key==='lightColor';setColor(color)
  },
  sample(s){
   if(!s)return
   const width=Math.max(1,Math.min(100,Math.round(2*s.p[3]/worldPixel())))
   pen();current={};update(s.brush||{...defaults,color:s.color,width,pressure:'Off'})
   toast('Sampled '+current.profile+' · '+current.material)
  }
 }
}
