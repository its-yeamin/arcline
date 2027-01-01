import {Color} from 'three'
export const profiles=['Round','Marker','Chisel','Ribbon','Taper','Pencil']
export const materials=['Shadeless','Shaded','Glow','Cutout']
export const patterns=['None','Dots','Lines','Cross','Terrazzo','Stipple']
export const dynamics=['Off','Size','Opacity','Both','Color','All']
export const defaults={
 profile:'Round',color:'#202e42',width:5,opacity:100,pressure:'Size',response:100,
 material:'Shadeless',glow:65,pattern:'None',intensity:70,angle:0,contrast:60
}
export const ranges={width:[1,100],opacity:[0,100],response:[10,200],glow:[0,100],intensity:[0,100],angle:[0,180],contrast:[0,100]}
export function checkBrush(b){
 if(b?.lightColor!==undefined&&(typeof b.lightColor!=='string'||!/^#[0-9a-f]{6}$/i.test(b.lightColor)))return false
 if(!b||!profiles.includes(b.profile)||!materials.includes(b.material)||!patterns.includes(b.pattern)||
   !dynamics.includes(b.pressure)||typeof b.color!=='string'||!/^#[0-9a-f]{6}$/i.test(b.color))return false
 return Object.entries(ranges).every(([key,[min,max]])=>Number.isInteger(b[key])&&b[key]>=min&&b[key]<=max)
}
export function settings(b){
 const result=Object.fromEntries(Object.keys(defaults).map(k=>[k,b[k]]))
 if(b.lightColor)result.lightColor=b.lightColor
 return result
}
export function colorPressure(b){return b.pressure==='Color'||b.pressure==='All'}
// Mix in linear light to match WebGL vertex interpolation and GLB colors.
export function pigment(s){
 const strong=new Color(s.color)
 if(!s.tone)return ()=>strong
 const soft=new Color(s.brush.lightColor||'#ffffff'),out=new Color()
 return (i,t=0)=>out.lerpColors(soft,strong,s.tone[i]*(1-t)+(s.tone[i+1]??s.tone[i])*t)
}
export function stroke(brush,normal){
 const line={color:brush.color,p:[],brush:{...brush},normal}
 if(['Opacity','Both','All'].includes(brush.pressure))line.flow=[]
 if(colorPressure(brush))line.tone=[]
 return line
}
export function point(line,xyz,pixel,pressure){
 const b=line.brush
 const force=pressure>0?Math.pow(Math.min(1,pressure),100/b.response):null
 const size=force!==null&&['Size','Both','All'].includes(b.pressure) ? .25+force*1.35 : 1
 line.p.push(...xyz,pixel*b.width*.5*size)
 if(line.tone)line.tone.push(force??1)
 if(line.flow)line.flow.push(force===null?1:.08+.92*force)
}
