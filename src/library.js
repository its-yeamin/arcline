import {read,manage,cacheImage} from './storage.js'
import {cover} from './scene.js'
import {downloadProject} from './project.js'
const $=id=>document.getElementById(id)
function element(tag,cls='',text=''){
 const e=document.createElement(tag);e.className=cls;e.textContent=text;return e
}
function button(label,fn,cls=''){
 const b=element('button',cls,label)
 b.onclick=fn
 return b
}
export function library(db,{open,start,toast,popup,lighten}){
 let items=[],folders=[],folder='',recent=false,generation=0
 const modal=$('manage'),input=$('entry'),dest=$('destination')
 const fail=e=>toast(e.message,5000)
 function navigate(path='',last=false){
  folder=path;recent=last;$('query').value='';$('workspace').scrollTop=0;display()
 }
 async function refresh(){
  const token=++generation
  ;[items,folders]=await Promise.all([read(db,'library'),read(db,'folders')])
  if(!folders.some(f=>f.name===folder))folder=''
  display()
  // Generate only missing images, one per frame. Stop when a drawing opens.
  for(const item of items){
   if(item.preview||!item.count)continue
   await new Promise(requestAnimationFrame)
   if(token!==generation||$('library').hidden)return
   try{
    const data=await read(db,'docs',item.name)
    if(token!==generation||$('library').hidden)return
    if(!data)continue
    item.preview=await cover(data)
    for(const img of document.querySelectorAll('#library img[data-key]'))if(img.dataset.key===item.id)img.src=item.preview
    await cacheImage(db,item,item.preview)
   }catch(e){console.warn('Preview unavailable',e)}
  }
 }
 function show(){
  $('editor').hidden=true;$('library').hidden=false
  $('menu').hidden=true;$('query').value='';toast('')
  refresh().catch(fail)
 }
 function ask(item,action){
  const isFolder=item.folder===undefined,del=action==='delete',move=action==='move'
  $('question').textContent=action==='new'?'New folder':move?'Move project':(del?'Delete ':'Rename ')+(isFolder?'folder':'project')
  $('explain').textContent=del?'“'+item.name+'”'+(isFolder?' will be removed. Its projects will stay in All projects.':' will be permanently deleted from this device. This cannot be undone.'):move?item.name:''
  input.hidden=del||move;input.value=input.hidden?'':item.name
  dest.hidden=!move
  if(move){
   dest.replaceChildren(new Option('All projects (no folder)',''),...folders.map(f=>new Option(f.name,f.name)))
   dest.value=item.folder
  }
  $('warning').textContent=''
  $('confirm').classList.toggle('danger',del)
  $('confirm').textContent=del?'Delete':move?'Move':action==='new'?'Create':'Save'
  $('change').onsubmit=async e=>{
   e.preventDefault()
   const value=move?dest.value:input.value.trim()
   if(!input.hidden&&!value){$('warning').textContent='Enter a name.';return}
   $('confirm').disabled=true
   try{
    await manage(db,item,action,value)
    if(isFolder&&folder===item.name&&action!=='new')folder=del?'':value
    if(action==='new'){recent=false;folder=''}
    $('query').value=''
    modal.close()
    refresh().catch(fail)
    if(move)toast(value?'Moved to '+value:'Removed from folder')
   }catch(err){$('warning').textContent=err.message}
   finally{$('confirm').disabled=false}
  }
  modal.showModal()
  if(!input.hidden){input.focus();input.select()}
 }
 function more(item){
  const b=button('•••',()=>{
   const actions=[['Rename',()=>ask(item,'rename')]]
   if(item.folder!==undefined){
    actions.push(['Duplicate',async()=>{
     try{const copy=await manage(db,item,'duplicate');$('query').value='';refresh().catch(fail);toast('Created '+copy)}
     catch(err){fail(err)}
    }],['Lighten',()=>lighten(item.name).catch(fail)],['Move to folder',()=>ask(item,'move')],['Export project',async()=>{
     try{downloadProject(item.name,await read(db,'docs',item.name))}catch(err){fail(err)}
    }])
   }
   actions.push(['Delete',()=>ask(item,'delete')])
   popup(b,actions)
  },'more')
  b.setAttribute('aria-label','Options for '+item.name)
  return b
 }
 function attachCard(card,go,item){
  const options=more(item)
  let timer,held=false,x,y
  const stop=()=>clearTimeout(timer)
  go.oncontextmenu=e=>e.preventDefault()
  go.onpointerdown=e=>{
   stop();held=false
   if(e.button)return
   x=e.clientX;y=e.clientY
   timer=setTimeout(()=>{held=true;options.click()},480)
  }
  go.onpointermove=e=>{if(Math.hypot(e.clientX-x,e.clientY-y)>9)stop()}
  go.onpointerleave=go.onpointerup=go.onpointercancel=stop
  go.addEventListener('click',e=>{
   if(held&&e.detail){e.preventDefault();e.stopImmediatePropagation()}
   held=false
  },true)
  card.append(go,options)
 }
 function image(item){
  const img=element('img');img.alt='';img.dataset.key=item.id
  if(item.preview)img.src=item.preview
  return img
 }
 function display(){
  const q=$('query').value.trim().toLowerCase()
  $('all').classList.toggle('on',!recent&&!folder)
  $('recent').classList.toggle('on',recent)
  $('heading').textContent=folder||(recent?'Recent':'')
  $('heading').hidden=!folder&&!recent
  $('sort').hidden=recent
  $('directories').replaceChildren()
  $('folderGrid').replaceChildren()
  $('folderGrid').hidden=!!(recent||folder||q||!folders.length)
  $('foldersTitle').hidden=$('folderGrid').hidden
  const sorted=items.slice().sort((a,b)=>b.modified-a.modified||a.name.localeCompare(b.name))
  for(const f of folders){
   const dir=button('',()=>navigate(f.name),folder===f.name?'on':'')
   dir.append($('all').querySelector('svg').cloneNode(true),element('span','',f.name))
   const line=element('div','dir');line.append(dir,more(f));$('directories').append(line)
   const contents=sorted.filter(i=>i.folder===f.name)
   const tile=element('article','folderTile'),go=button('',()=>navigate(f.name))
   const mosaic=element('div','mosaic')
   for(let j=0;j<4;j++)mosaic.append(contents[j]?.count?image(contents[j]):element('span'))
   const caption=element('div','caption')
   caption.append(element('b','',f.name),element('small','',contents.length+' project'+(contents.length===1?'':'s')))
   go.append(mosaic,caption);attachCard(tile,go,f);$('folderGrid').append(tile)
  }
  let visible=sorted.filter(i=>(!folder||i.folder===folder)&&i.name.toLowerCase().includes(q))
  if(recent)visible=visible.slice(0,12)
  else if($('sort').value==='name')visible.sort((a,b)=>a.name.localeCompare(b.name))
  $('total').textContent=(q?'Results':'Sketches')+' · '+visible.length
  $('cards').replaceChildren()
  if(!visible.length)$('cards').append(element('p','empty',q?'No matching sketches.':'No sketches here yet.'))
  for(const item of visible){
   const card=element('article','sketch'),go=button('',()=>open(item.name).catch(fail),'openSketch')
   go.setAttribute('aria-label','Open '+item.name)
   const art=element('div','art')
   if(item.count)art.append(image(item))
   else art.append(element('span','','Blank sketch'))
   const caption=element('div','caption')
   const date=item.modified?new Date(item.modified).toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'}):'On this device'
   caption.append(element('b','',item.name),element('small','',[item.folder,date].filter(Boolean).join(' · ')))
   go.append(art,caption);attachCard(card,go,item);$('cards').append(card)
  }

 }
 $('abort').onclick=()=>modal.close()
 $('all').onclick=()=>navigate()
 $('recent').onclick=()=>navigate('',true)
 $('newFolder').onclick=$('makeFolder').onclick=()=>ask({name:''},'new')
 $('sort').onchange=$('query').oninput=display
 $('start').onclick=()=>start()
 $('bring').onclick=()=>$('backup').click()
 $('sidebarToggle').onclick=()=>{
  const collapsed=$('library').classList.toggle('collapsed')
  $('sidebarToggle').setAttribute('aria-expanded',String(!collapsed))
 }
 $('libraryHome').onclick=()=>navigate()
 $('libraryHelp').onclick=$('learn').onclick=()=>$('intro').showModal()
 $('workspace').onscroll=$('directories').onscroll=()=>$('menu').hidden=true
 return {show,folder:()=>folder}
}
