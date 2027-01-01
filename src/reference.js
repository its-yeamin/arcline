import * as T from 'three'

export async function importImage(file){
 if(!file||file.size>32*1024*1024)throw Error('Choose an image under 32 MB.')
 if(!['image/png','image/jpeg','image/webp'].includes(file.type))throw Error('Choose a PNG, JPEG or WebP image.')
 const bitmap=await createImageBitmap(file).catch(()=>null)
 if(!bitmap)throw Error('Unable to decode that image.')
 const canvas=document.createElement('canvas')
 const scale=Math.min(1,2048/Math.max(bitmap.width,bitmap.height))
 canvas.width=Math.max(1,Math.round(bitmap.width*scale))
 canvas.height=Math.max(1,Math.round(bitmap.height*scale))
 try{canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height)}
 finally{bitmap.close()}
 // Only store the rendered pixels, without paths or camera metadata.
 const data=canvas.toDataURL('image/webp',.94)
 if(!data.startsWith('data:image/')||data.length>12*1024*1024)throw Error('Choose a smaller image.')
 return {name:file.name.trim().slice(0,80)||'Reference',data,opacity:70,mode:'trace',aspect:canvas.width/canvas.height}
}

export function fitted(ref,camera,target,pixel){
 const height=pixel*Math.min(innerHeight*.61,innerWidth*.58/ref.aspect)
 return new T.Matrix4().compose(target,camera.quaternion,new T.Vector3(height*ref.aspect,height,1)).toArray()
}

export function decode(ref){
 const img=new Image()
 img.src=ref.data
 return img.decode().then(()=>{
  if(!img.naturalHeight||Math.max(img.naturalWidth,img.naturalHeight)>2048||
   Math.abs(img.naturalWidth/img.naturalHeight-ref.aspect)>1e-6)throw Error('Invalid image dimensions.')
  return img
 })
}

// One cache per scene. Keep textures alive across brush edits and release
// unused GPU resources on removal, project change or thumbnail completion.
export function referenceLayer(scene,render){
 const cache=new Map()
 let target=null
 function sync(images=[],editing=-1){
  target=null
  const keep=new Set()
  images.forEach((ref,i)=>{
   if(ref.mode==='hidden'||ref.mode==='board')return
   keep.add(i)
   const old=cache.get(i)
   if(old&&old.data!==ref.data)dispose(i)
   if(!cache.has(i)){
    const map=new T.Texture()
    map.colorSpace=T.SRGBColorSpace
    const material=new T.MeshBasicMaterial({map,transparent:true,side:T.DoubleSide,depthWrite:false,toneMapped:false})
    material.forceSinglePass=true
    const mesh=new T.Mesh(new T.PlaneGeometry(),material)
    mesh.matrixAutoUpdate=false
    mesh.renderOrder=-2
    const border=new T.LineSegments(new T.EdgesGeometry(mesh.geometry),new T.LineBasicMaterial({color:0x1595bf,transparent:true,depthWrite:false}))
    border.renderOrder=-1;mesh.add(border)
    const ready=decode(ref).then(img=>{
     if(cache.get(i)?.mesh===mesh){map.image=img;map.needsUpdate=true;render()}
    }).catch(()=>{if(cache.get(i)?.mesh===mesh)mesh.visible=false})
    cache.set(i,{data:ref.data,mesh,border,ready})
    scene.add(mesh)
   }
   const {mesh,border}=cache.get(i)
   mesh.material.opacity=ref.opacity/100
   mesh.matrix.fromArray(ref.matrix);mesh.updateMatrixWorld(true)
   border.visible=editing===i||ref.mode==='trace'&&editing===-1
   border.material.color.setHex(editing===i?0x10a76c:0x1595bf)
   if(ref.mode==='trace')target=mesh
  })
  for(const i of cache.keys())if(!keep.has(i))dispose(i)
  render()
 }
 function dispose(i){
  const {mesh,border}=cache.get(i)
  scene.remove(mesh);mesh.geometry.dispose();mesh.material.map.dispose();mesh.material.dispose()
  border.geometry.dispose();border.material.dispose();cache.delete(i)
 }
 return {sync,get target(){return target},ready:()=>Promise.all([...cache.values()].map(item=>item.ready))}
}

export function placement(ref,index,images,controls,show,fit,exit,toast){
 const $=id=>document.getElementById(id)
 let matrix=new T.Matrix4().fromArray(ref.matrix)
 const slider=$('imageAlpha'),model=!!ref.mesh,units=$('meshScale')
 $('placementTitle').textContent=model?'Place model':'Place image'
 $('meshUnits').hidden=$('meshSize').hidden=!model
 $('pinImage').hidden=model
 $('fitImage').textContent=model?'Reset and fit view':'Face current view'
 units.value='fit'
 units.onchange=()=>{matrix.fromArray(fit(ref,units.value));update()}
 function update(next=matrix){
  $('imagePercent').textContent=slider.value+'%'
  if(model)$('meshSize').textContent=ref.mesh.faces.toLocaleString()+' triangles · '+ref.mesh.size.toPrecision(4)+' source units. Choosing units resets placement at the origin.'
  const preview=images.slice()
  preview[index]={...ref,mode:'view',matrix:next.toArray(),opacity:+slider.value}
  show(preview,index);controls.refresh()
 }
 $('fitImage').onclick=()=>{units.value='fit';matrix.fromArray(fit(ref));update()}
 $('pinImage').onclick=()=>end(true,'board')
 function end(commit,mode='trace'){
  controls.cancel()
  units.onchange=null
  $('editor').classList.remove('building')
  $('imagePlacement').hidden=$('guideActions').hidden=true
  $('pinImage').onclick=$('fitImage').onclick=$('doneGuide').onclick=$('cancelGuide').onclick=slider.oninput=null
  exit(commit?{...ref,mode,matrix:matrix.toArray().map(n=>n===0?0:n),opacity:+slider.value}:null)
 }
 $('editor').classList.add('building')
 $('imagePlacement').hidden=$('guideActions').hidden=false
 $('imageTitle').textContent=ref.name
 slider.value=ref.opacity;slider.oninput=()=>update()
 $('doneGuide').onclick=()=>end(true)
 $('cancelGuide').onclick=()=>end(false)
 controls.reset();controls.show(model?'Model':'Image')
 update()
 return {
  solid:true,cancel:()=>end(false),
  placement:()=>({
   center:new T.Vector3().setFromMatrixPosition(matrix),
   preview:m=>update(matrix.clone().premultiply(m)),
   commit:m=>{
    const next=matrix.clone().premultiply(m)
    if(model&&(!next.elements.every(x=>Number.isFinite(x)&&Math.abs(x)<1e7)||next.determinant()<1e-18)){
     toast('Scale outside supported range · Try Reset and fit view')
     return
    }
    matrix=next;update()
   }
  })
 }
}
