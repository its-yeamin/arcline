import * as T from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {unpack} from './import-mesh.js'

export function modelLayer(scene,render){
 const cache=new Map()
 let target=null
 const light=new T.DirectionalLight(0xffffff,2.1)
 light.position.set(-3,6,5)
 const fill=new T.HemisphereLight(0xffffff,0xc0cef1,1.65)
 function create(data){
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.BufferAttribute(new Float32Array(unpack(data.positions).buffer),3))
  geometry.setAttribute('color',new T.BufferAttribute(unpack(data.colors),3,true))
  geometry.computeVertexNormals()
  const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,
   transparent:true,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1})
  const obj=new T.Mesh(geometry,material)
  obj.matrixAutoUpdate=false;obj.renderOrder=-1
  obj.raycast=acceleratedRaycast
  scene.add(obj);cache.set(data,obj)
  return obj
 }
 function sync(models=[],editing=-1){
  target=null
  const keep=new Set()
  for(const [i,ref] of models.entries()){
   if(ref.mode==='hidden')continue
   const obj=cache.get(ref.mesh)||create(ref.mesh)
   keep.add(ref.mesh)
   obj.matrix.fromArray(ref.matrix);obj.updateMatrixWorld(true)
   obj.material.opacity=ref.opacity/100
   obj.visible=ref.opacity>0
   if(ref.mode==='trace'&&editing===-1){
    if(!obj.geometry.boundsTree)obj.geometry.boundsTree=new MeshBVH(obj.geometry)
    target=obj
   }
  }
  for(const [data,obj] of cache)if(!keep.has(data)){
   scene.remove(obj);obj.geometry.dispose();obj.material.dispose();cache.delete(data)
  }
  if(cache.size&&!light.parent)scene.add(light,fill)
  if(!cache.size&&light.parent)scene.remove(light,fill)
  render()
 }
 return {sync,get target(){return target}}
}

export function fitModel(ref,target,pixel,units='fit'){
 const size=units==='fit'?pixel*Math.min(innerWidth,innerHeight)*.62:ref.mesh.size*Number(units)
 const k=T.MathUtils.clamp(size,.00001,1e6)
 return new T.Matrix4().makeScale(k,k,k).setPosition(units==='fit'?target:new T.Vector3()).toArray()
}
