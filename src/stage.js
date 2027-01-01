import {shown} from './groups.js'
import {icon} from './icons.js'
const $=id=>document.getElementById(id)
function button(label,action,title=label,path){
 const b=document.createElement('button')
 b.textContent=label;b.onclick=action;b.title=title
 b.setAttribute('aria-label',title)
 if(path){b.dataset.i=path;icon(b)}
 return b
}
function hold(b,action){
 let timer,x,y
 b.oncontextmenu=e=>e.preventDefault()
 b.onpointerdown=e=>{
  if(e.button)return
  x=e.clientX;y=e.clientY
  timer=setTimeout(action,480)
 }
 b.onpointermove=e=>{if(Math.hypot(x-e.clientX,y-e.clientY)>9)clearTimeout(timer)}
 b.onpointerup=b.onpointercancel=b.onpointerleave=()=>clearTimeout(timer)
}
function dragHandle(b,index,reorder){
 b.onpointerdown=e=>{
  if(e.button)return
  b.setPointerCapture(e.pointerId)
  const list=$('rows'),row=b.parentElement
  let target=index
  b.onpointermove=event=>{
   const rect=list.getBoundingClientRect()
   if(event.clientY<rect.top+22)list.scrollTop-=15
   if(event.clientY>rect.bottom-22)list.scrollTop+=15
   target=Math.max(0,Math.min(list.children.length-1,Math.floor((event.clientY-rect.top+list.scrollTop)/row.offsetHeight)))
   list.querySelector('.drop')?.classList.remove('drop')
   if(target!==index)list.children[target].classList.add('drop')
  }
  b.onpointercancel=b.onpointerup=event=>{
   b.onpointermove=null
   list.querySelector('.drop')?.classList.remove('drop')
   if(event.type==='pointerup'&&target!==index)reorder(index,target)
  }
 }
}
export function stagePanel({environment,modelAction,startLighten,state,edit,activate,toast,pick,editGuide,saveGuide,useGuide,hideBrush,imageAction}){
 const panel=$('stagePanel'),rows=$('rows'),actions=$('groupActions'),tabs=[...$('stageTabs').children]
 const marked=new Set()
 let tab=0,last=null
 function close(){
  panel.hidden=true;$('openStage').classList.remove('on')
  marked.clear();last=null;tab=0;environment.reset()
 }
 function clear(){marked.clear();last=null;refresh()}
 $('closeStage').onclick=close
 $('openStage').onclick=()=>{
  if(!panel.hidden)return close()
  hideBrush();panel.hidden=false;$('openStage').classList.add('on');refresh()
 }
 for(const id of ['brushes','size','alpha','color','presetTab'])$(id).addEventListener('click',close)
 tabs.forEach((b,i)=>b.onclick=()=>{tab=i;clear()})
 function toggle(id){
  last=null
  if(!marked.delete(id))marked.add(id)
  refresh()
 }
 function refresh(){
  if(panel.hidden)return
  const {doc,selected}=state()
  const {groups,activeGroup,solo,strokes}=doc
  const render=doc.environment?.render??true
  $('stageRender').classList.toggle('on',render)
  $('stageRender').setAttribute('aria-pressed',String(render))
  const active=groups.findIndex(g=>g.id===activeGroup)
  const targets=groups.filter(g=>marked.size?marked.has(g.id):g.id===activeGroup)
  const ids=new Set(targets.map(g=>g.id))
  const scroll=rows.scrollTop
  rows.replaceChildren();actions.replaceChildren()
  tabs.forEach((b,i)=>b.classList.toggle('on',i===tab))
  $('newGroup').hidden=tab!==0
  $('importMesh').hidden=$('importImage').hidden=tab!==1
  $('importMesh').onclick=()=>modelAction('import')
  $('importImage').onclick=()=>imageAction('import')
  if(tab===1){
   for(const model of [true,false]){
   const items=model?doc.models:doc.images
   for(const [i,ref] of (items||[]).entries()){
    const card=document.createElement('article')
    card.className='resource'
    const header=document.createElement('header'),thumb=new Image()
    if(!model){thumb.src=ref.data;thumb.alt=''}
    else card.classList.add('modelResource')
    const run=(action,value)=>(model?modelAction:imageAction)(action,i,value)
    const name=button(ref.name,()=>run('rename'),'Rename '+ref.name)
    if(!model)header.append(thumb)
    header.append(name,button('',()=>run('delete'),'Remove '+ref.name,'trash'))
    const modes=document.createElement('div')
    for(const [action,label] of [['trace','Trace'],['view','View'],['hidden','Hide'],['board','Board'],['place','Place']]){
     if(model&&action==='board')continue
     const b=button(label,()=>run(action))
     b.classList.toggle('on',ref.mode===action)
     modes.append(b)
    }
    const label=document.createElement('label'),slider=document.createElement('input'),out=document.createElement('output')
    slider.type='range';slider.min=0;slider.max=100;slider.value=ref.opacity
    slider.setAttribute('aria-label','Opacity of '+ref.name)
    out.textContent=ref.opacity+'%'
    slider.oninput=()=>{out.textContent=slider.value+'%';run('preview',+slider.value)}
    slider.onchange=()=>run('opacity',+slider.value)
    slider.onpointercancel=()=>run('preview',ref.opacity)
    label.append('Opacity',slider,out)
    card.append(header,modes,label);rows.append(card)
   }
   }
   const sheets=doc.surfaces||[]
   if(doc.guide)rows.append(button('Edit guide',()=>editGuide()),button('Save '+doc.guide.kind+' guide',saveGuide))
   if(sheets.length){
    const heading=document.createElement('h4')
    heading.textContent='Saved surfaces · '+sheets.length+'/12'
    rows.append(heading)
   }
   for(const [i,g] of sheets.entries()){
    const row=document.createElement('article'),name=g.name||g.kind
    row.className='surfaceRow'
    const use=button('Use '+(i+1)+' · '+name,()=>useGuide(g))
    hold(use,()=>editGuide(i))
    function rename(){
     const value=prompt('Surface name',name)?.trim().slice(0,64)
     if(value&&value!==name)edit({surfaces:sheets.map((v,k)=>k===i?{...v,name:value}:v)})
    }
    function move(step){
     const surfaces=sheets.slice()
     surfaces.splice(i+step,0,...surfaces.splice(i,1))
     edit({surfaces})
    }
    const copy=button('Duplicate',()=>edit({surfaces:[...sheets,{...g,name:name.slice(0,59)+' copy'}]}))
    const up=button('↑',()=>move(-1),'Move surface up'),down=button('↓',()=>move(1),'Move surface down')
    up.disabled=i===0;down.disabled=i===sheets.length-1;copy.disabled=sheets.length>=12
    row.append(use,button('Edit',()=>editGuide(i)),button('',()=>edit({surfaces:sheets.filter((_,k)=>k!==i)}),'Remove saved guide','trash'),button('Rename',rename),copy,up,down)
    rows.append(row)
   }
   if(!doc.images?.length&&!doc.models?.length)rows.append('Add a photo or a static OBJ or GLB to trace in 3D. Models use geometry and colors only.')
   rows.scrollTop=scroll
   return
  }
  if(tab===2){
   environment.mount(rows);rows.scrollTop=scroll
   return
  }
  function apply(change,next=selected){
   marked.clear();last=null;edit(change,next)
  }
  function insert(mode){
   const copy=mode==='copy',merge=mode==='merge'
   if(!merge&&groups.length+(copy?targets.length:1)>512)return toast('This sketch holds up to 512 groups.')
   let id=1
   const used=new Set(groups.map(g=>g.id))
   function fresh(name){
    while(used.has(id))id++
    return {id:id++,name,hidden:false}
   }
   const added=copy?targets.map(g=>fresh(g.name.slice(0,59)+' copy')):[fresh(merge?'Merged group':'Group '+(groups.length+1))]
   const first=added[0].id
   const change={activeGroup:first,solo:solo?first:null}
   if(copy){
    const map=new Map(targets.map((g,i)=>[g.id,added[i].id]))
    change.groups=added.concat(groups)
    change.strokes=strokes.concat(strokes.filter(s=>ids.has(s.group)).map(s=>({...s,group:map.get(s.group),p:s.p.slice()})))
   }else if(merge){
    change.groups=added.concat(groups.filter(g=>!ids.has(g.id)))
    change.strokes=strokes.map(s=>ids.has(s.group)?{...s,group:first}:s)
   }else{
    change.groups=groups.slice();change.groups.splice(active,0,...added)
   }
   apply(change,merge?new Set():selected)
   rows.querySelector('.activeGroup')?.scrollIntoView({block:'nearest'})
   if(copy)toast('Copied in place · Select ink to move the copy')
  }
  $('newGroup').onclick=()=>insert('new')
  function rename(g){
   const name=prompt('Group name',g.name)?.trim()
   if(!name||name===g.name)return
   if(name.length>64)return toast('Use up to 64 characters')
   apply({groups:groups.map(v=>v===g?{...v,name}:v)})
  }
  function reorder(from,to){
   if(to<0||to>=groups.length)return
   const order=groups.slice()
   order.splice(to,0,...order.splice(from,1))
   edit({groups:order},selected)
   rows.children[to].scrollIntoView({block:'nearest'})
  }
  function remove(){
   if(!confirm('Delete '+targets.length+' group(s) and their strokes?'))return
   const keep=groups.filter(g=>!ids.has(g.id))
   if(!keep.length)keep.push({id:1,name:'Group 1',hidden:false})
   apply({groups:keep,strokes:strokes.filter(s=>!ids.has(s.group)),activeGroup:ids.has(activeGroup)?keep[0].id:activeGroup,solo:ids.has(solo)?null:solo})
  }
  const totals=new Map(),picked=new Map()
  for(const s of strokes)totals.set(s.group,(totals.get(s.group)||0)+1)
  for(const s of selected)picked.set(s.group,(picked.get(s.group)||0)+1)
  for(const [i,g] of groups.entries()){
   const {id,name}=g,on=shown(doc,g),count=totals.get(id)||0,n=picked.get(id)||0
   const row=document.createElement('div')
   row.classList.toggle('activeGroup',i===active)
   row.classList.toggle('marked',marked.has(id))
   const grip=button('',null,'Reorder '+name,'grip')
   grip.className='grip';dragHandle(grip,i,reorder)
   const check=button(marked.has(id)?'✓':'',()=>toggle(id),'Mark '+name)
   check.className='markGroup';check.setAttribute('aria-pressed',marked.has(id))
   const label=button('',()=>{
    if(marked.size)return toggle(id)
    const now=performance.now()
    if(last?.id===id&&now-last.time<410){last=null;rename(g);return}
    last={id,time:now}
    if(activeGroup!==id)activate({activeGroup:id,solo:solo?id:null})
   },name)
   hold(label,()=>toggle(id))
   label.className='groupName'
   const text=document.createElement('span'),info=document.createElement('small')
   text.textContent=name;info.textContent=(on?'':'Hidden · ')+(n?n+' of ':'')+count+(count===1?' stroke':' strokes')
   if(n)info.className=n===count?'full':'partial'
   label.append(text,info)
   row.append(grip,check,label)
   if(selected.size){
    const move=button('',()=>{
     const lines=strokes.map(s=>selected.has(s)?{...s,group:id}:s)
     apply({strokes:lines},new Set())
     toast('Moved to '+name+(on?'':' · Destination hidden'))
    },'Move strokes to '+name,'send')
    move.className='transfer';row.append(move)
   }
   const eye=button('',()=>{
    if(solo)apply({solo:solo===id?null:id,activeGroup:id})
    else edit({groups:groups.map(v=>v===g?{...v,hidden:!v.hidden}:v)},selected)
   },(on?'Hide ':'Show ')+name,'eye')
   eye.classList.toggle('offEye',!on)
   hold(eye,()=>apply({solo:solo===id?null:id,activeGroup:id}))
   row.append(eye);rows.append(row)
  }
  rows.scrollTop=scroll
  const single=targets.length===1,idx=groups.indexOf(targets[0])
  function action(label,fn,disabled=false,title=label,path){
   const b=button(label,fn,title,path);b.disabled=disabled;actions.append(b)
  }
  if(marked.size)action('Clear '+marked.size,clear)
  if(solo)action('End solo',()=>apply({solo:null}))
  else action('Solo',()=>apply({solo:targets[0].id,activeGroup:targets[0].id}),!single)
  action('Rename',()=>rename(targets[0]),!single)
  action('Select ink',()=>{
   const visibleIds=new Set(targets.filter(g=>shown(doc,g)).map(g=>g.id))
   const lines=strokes.filter(s=>visibleIds.has(s.group))
   if(!lines.length)return toast('No visible strokes in these groups')
   pick(lines)
  })
  action('↑',()=>reorder(idx,idx-1),!single||idx===0,'Move group up')
  action('↓',()=>reorder(idx,idx+1),!single||idx===groups.length-1,'Move group down')
  action('Lighten',()=>startLighten(ids))
  action('Merge',()=>insert('merge'),single)
  action('',()=>insert('copy'),false,'Duplicate groups','copy')
  action('',remove,false,'Delete groups','trash')
  const hint=document.createElement('small')
  hint.textContent=selected.size?'Tap → to move '+selected.size+' selected. Close Stage to transform.':marked.size?'Checked groups are ready to copy, merge or delete.':'Hold an eye to isolate · Check rows for batch edits'
  actions.append(hint)
 }
 return {close,clear,refresh,resources(){if(panel.hidden)$('openStage').click();tab=1;clear()}}
}
