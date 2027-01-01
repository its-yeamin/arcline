// v1 drawings stay in docs. Keep previews separate so listing the library
// never needs to deserialize every drawing's stroke arrays.
function row(name,data,folder=''){
 return {name,folder,id:cryptoId(),modified:Date.now(),count:data.strokes.length+(data.images?.length||0)+(data.models?.length||0)}
}
function cryptoId(){return crypto.getRandomValues(new Uint32Array(4)).join('-')}

export function connect(sample,blocked){
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open('arcline',2)
  req.onblocked=blocked
  req.onerror=()=>reject(req.error)
  req.onupgradeneeded=e=>{
   const db=req.result
   const docs=e.oldVersion?req.transaction.objectStore('docs'):db.createObjectStore('docs')
   const meta=db.createObjectStore('library',{keyPath:'name'})
   db.createObjectStore('folders',{keyPath:'name'})
   if(!e.oldVersion){
    docs.add(sample,'Cloud Racer')
    meta.add(row('Cloud Racer',sample))
   }else{
    const cursor=docs.openCursor()
    cursor.onsuccess=()=>{
     const c=cursor.result
     if(c){meta.add({...row(c.key,c.value),modified:0});c.continue()}
    }
   }
  }
  req.onsuccess=()=>resolve(req.result)
 })
}

export function read(db,store,key){
 return new Promise((resolve,reject)=>{
  const s=db.transaction(store).objectStore(store)
  const r=key===undefined?s.getAll():s.get(key)
  r.onsuccess=()=>resolve(r.result)
  r.onerror=()=>reject(r.error)
 })
}

// Chain only IndexedDB requests inside the transaction. Resolve after commit.
function change(db,fn){
 return new Promise((resolve,reject)=>{
  const tx=db.transaction(['docs','library','folders'],'readwrite')
  let result,reason
  tx.oncomplete=()=>resolve(result)
  tx.onabort=()=>reject(reason||new Error('Could not update the library. Check available storage.'))
  function next(req,cb){
   req.onsuccess=()=>{try{cb(req.result)}catch(e){reason=e;tx.abort()}}
  }
  const [docs,meta,folders]=['docs','library','folders'].map(s=>tx.objectStore(s))
  fn({docs,meta,folders,next,done:v=>{result=v}})
 })
}

export function create(db,title,data,folder=''){
 return change(db,({docs,meta,folders,next,done})=>{
  next(folders.getAllKeys(),dirs=>next(meta.getAllKeys(),keys=>{
   const names=new Set(keys)
   let name=title
   for(let i=1;names.has(name);i++)name=title+' ('+i+')'
   const item=row(name,data,dirs.includes(folder)?folder:'')
   docs.add(data,name);meta.add(item);done(item)
  }))
 })
}

function check(item,old){
 if(!old||item.id!==old.id)throw Error('This item changed in another window. Reopen the library.')
}
export function write(db,item,data){
 return change(db,({docs,meta,next})=>next(meta.get(item.name),old=>{
  check(item,old)
  docs.put(data,item.name)
  meta.put({...old,modified:Date.now(),count:data.strokes.length+(data.images?.length||0)+(data.models?.length||0),preview:null})
 }))
}
export function cacheImage(db,item,preview){
 return change(db,({meta,next})=>next(meta.get(item.name),old=>{
  if(old?.id===item.id&&old.modified===item.modified)meta.put({...old,preview})
 }))
}

export function manage(db,item,action,value){
 return change(db,({docs,meta,folders,next,done})=>{
  const isFolder=item.folder===undefined
  const store=isFolder?folders:meta
  next(store.get(item.name),old=>{
   if(item.name)check(item,old)
   if(action==='move'){
    next(folders.getAllKeys(),keys=>{
     if(value&&!keys.includes(value))throw Error('Folder no longer exists.')
     meta.put({...old,folder:value})
    })
    return
   }
   next(store.getAllKeys(),keys=>{
    if(action==='duplicate'){
     next(docs.get(item.name),data=>{
      let name=item.name+' copy'
      for(let i=2;keys.includes(name);i++)name=item.name+' copy '+i
      docs.add(data,name);meta.add({...old,name,id:cryptoId(),modified:Date.now()});done(name)
     })
     return
    }
    const remove=action==='delete'
    if(!remove&&keys.includes(value)&&value!==item.name)throw Error('That name is already in use.')
    if(value===item.name&&!remove)return
    if(action==='new'){folders.add({name:value,id:cryptoId()});return}
    store.delete(item.name)
    if(!remove)store.add({...old,name:value})
    if(isFolder){
     next(meta.getAll(),rows=>{
      for(const entry of rows)if(entry.folder===item.name)meta.put({...entry,folder:remove?'':value})
     })
    }else{
     if(!remove)next(docs.get(item.name),data=>docs.add(data,value))
     docs.delete(item.name)
    }
   })
  })
 })
}
