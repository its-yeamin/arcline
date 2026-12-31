import {defaults,profiles,materials,patterns,point,stroke,ranges} from './brush.js'
import {brushPreview,worldPixel} from './scene.js'

const $=id=>document.getElementById(id)
const hints={
 Shadeless:'Flat ink that keeps its color as you orbit.',
 Shaded:'A fixed light shapes the stroke and casts a shadow on the floor.',
 Glow:'A luminous core surrounded by a soft halo.',
 Cutout:'Reveals the background through ink behind this stroke. Previewed on a dark stripe.'
}
const marks=['M4 13 Q20 3 48 10','M4 14 Q25 4 48 10','M4 16 L44 5','M4 13 Q14 -2 26 10 T48 6','M2 14 Q22 1 50 10 Q22 8 2 14','M3 13 Q25 2 48 10']
const $button=(text,action)=>{
 const b=document.createElement('button')
 b.textContent=text;b.type='button';b.onclick=action;return b
}

export function studio({persist,pen,toast}){
 let current={...defaults},presets=[],queued=false,lastPressure='Size'
 const panel=$('studio'),inputs={}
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
  $('dot').style.width=$('dot').style.height=Math.min(24,b.width+2)+'px'
  $('alpha').textContent=b.opacity+'%'
  $('pressure').classList.toggle('on',b.pressure!=='Off')
  if(b.pressure!=='Off')lastPressure=b.pressure
  $('picker').value=$('studioColor').value=b.color
  $('color').style.setProperty('--color',b.color)
  $('hex').value=b.color.toUpperCase()
  $('dynamics').value=b.pressure
  $('texture').value=b.pattern
  for(const el of $('colors').children)el.classList.toggle('selected',el.title===b.color)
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
  pen()
  panel.hidden=false
  $('brushes').classList.add('on')
  for(const b of $('brushTabs').children)b.classList.toggle('on',b.dataset.tab===which)
  for(const p of panel.querySelectorAll('[data-pane]'))p.hidden=p.dataset.pane!==which
  panel.scrollTop=0;refresh()
 }
 function hide(){panel.hidden=true;$('brushes').classList.remove('on')}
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
 $('brushes').onclick=()=>panel.hidden?show('brush'):hide()
 $('size').onclick=$('alpha').onclick=()=>show('brush')
 $('pressure').onclick=()=>{
  update({pressure:current.pressure==='Off'?lastPressure:'Off'})
  toast('Pressure · '+current.pressure)
 }
 $('closeBrush').onclick=hide
 $('resetBrush').onclick=()=>update(defaults)
 for(const sw of ['#202e42','#f24930','#ffb42c','#1ca689','#317ce2','#9354d8','#ffffff']){
  const b=$button('',()=>{pen();update({color:sw})})
  b.append(document.createElement('span'));b.title=sw;b.style.setProperty('--sw',sw)
  $('colors').append(b)
 }
 for(const el of [$('picker'),$('studioColor')]){
  el.oninput=e=>{pen();update({color:e.target.value},false)}
  el.onchange=e=>update({color:e.target.value})
 }
 $('hex').onchange=e=>{
  const color=e.target.value.replace(/^#/,'')
  if(/^[0-9a-f]{6}$/i.test(color))update({color:'#'+color.toLowerCase()})
  else refresh()
 }
 $('hex').onkeydown=e=>{if(e.key==='Enter')e.target.blur()}
 function list(){
  const box=$('presets');box.replaceChildren()
  if(!presets.length)box.textContent='Save this brush to use again in this sketch.'
  presets.forEach(({name,brush},index)=>{
   const row=document.createElement('div')
   const load=$button('',()=>{update(brush);show('brush')})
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
  if(presets.length>=64){toast('Remove a preset first. Each sketch holds 64.');return}
  if(presets.some(p=>p.name===name)){toast('Choose a different preset name.');return}
  presets=[{name,brush:{...current}},...presets]
  $('presetName').value='';list();update({})
 }
 return {get:()=>current,hide,
  init(data){
   hide();current={...(data.activeBrush||defaults)};presets=data.presets||[]
   lastPressure='Size';$('presetName').value='';list();refresh()
  },
  color(color){pen();update({color})},
  sample(s){
   if(!s)return
   const width=Math.max(1,Math.min(100,Math.round(2*s.p[3]/worldPixel())))
   pen();update(s.brush||{...defaults,color:s.color,width,pressure:'Off'})
   toast('Sampled '+current.profile+' · '+current.material)
  }
 }
}
