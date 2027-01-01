export const defaults={
 render:true,axes:false,grid:true,world:'#eaf0f5',background:'Studio',backdrop:null,
 fog:false,density:5,heading:-55,altitude:61,tint:'#ffffff',sun:100,
 shadows:true,opacity:16,toon:false,glow:true,spread:100,
 blur:false,aperture:28,grain:false,noise:10,pixels:false,block:6
}
export const limits={density:[1,40],heading:[-180,180],altitude:[-90,90],sun:[0,300],
 opacity:[0,100],spread:[1,250],aperture:[10,220],noise:[1,100],block:[2,32]}
export function readWorld(input,check){
 check(input&&typeof input==='object'&&!Array.isArray(input))
 const result={...defaults}
 for(const [k,v] of Object.entries(input)){
  if(!Object.hasOwn(defaults,k))continue
  if(k==='backdrop'){
   if(v===null)continue
   check(v&&typeof v.data==='string'&&v.data.length<=12*1024*1024&&/^data:image\/(webp|png);base64,[A-Za-z0-9+/]+=*$/.test(v.data)&&Number.isFinite(v.aspect)&&v.aspect>0)
   result[k]={data:v.data,aspect:v.aspect};continue
  }
  if(k==='background')check(['Studio','Color','Photo'].includes(v))
  else if(k==='world'||k==='tint')check(typeof v==='string'&&/^#[a-f0-9]{6}$/i.test(v))
  else if(limits[k])check(Number.isInteger(v)&&v>=limits[k][0]&&v<=limits[k][1])
  else check(typeof v==='boolean')
  result[k]=v
 }
 check(result.background!=='Photo'||result.backdrop)
 return result
}
