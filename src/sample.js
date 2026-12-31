// Original editable biplane. Every line is ordinary ink.
export function racer(){
 const strokes=[],ink='#202e42',red='#f24930',cream='#ffefcf',gold='#ffb42c'
 const {sin,cos,sqrt,PI}=Math,T=PI*2
 function line(color,r,pts){strokes.push({color,p:pts.flatMap(v=>[...v,r])})}
 function path(c,r,n,f){line(c,r,Array.from({length:n+1},(_,i)=>f(i/n)))}
 function ring(c,r,f){path(c,r,44,t=>f(t*T))}
 const hull=(x,a,d=0)=>{
  let r=.12+.4*Math.pow(Math.max(0,1-((x-.48)/2.86)**2),1.2)+d
  return [x,.03-.06*x+r*cos(a),r*sin(a)]
 }
 for(let i=0;i<80;i++)path(i>=16&&i<=19||i>=61&&i<=64?red:cream,.026,32,t=>hull(-2.36+3.99*t,i*T/80))
 for(let a of [0,1.15,1.6,2.1,PI,-1.15,-1.6,-2.1])path(ink,.012,35,t=>hull(-2.36+4*t,a,.028))
 for(let i=0;i<22;i++)ring(red,.03,a=>hull(1.13+i*.025,a,.024))
 for(let x of [-2.32,-1.78,1.13,1.67])ring(ink,.02,a=>hull(x,a,.053))
 for(let i=0;i<17;i++)ring(ink,.032,a=>[1.66,-.07+i*.026*sin(a),i*.026*cos(a)])
 function wing(y,span,center,width){
  const pt=(z,u)=>[center+u*width*(1-.12*z*z)*sqrt(Math.max(0,1-Math.pow(z,18))),y+.1*z*z+.06*(1-u*u),span*z]
  for(let i=0;i<=52;i++)path(i<4?gold:red,width/46,64,t=>pt(t*2-1,i/26-1))
  for(let u of [-1,1])path(ink,.022,90,t=>{let p=pt(t*2-1,u);p[1]+=.014;return p})
  for(let z of [-.93,-.9,-.87,-.68,-.46,-.24,0,.24,.46,.68,.87,.9,.93]){
   path(Math.abs(z)>=.87?cream:'#b43128',Math.abs(z)>=.87?.052:.009,16,t=>{let p=pt(z,t*2-1);p[1]+=.018;return p})
  }
 }
 wing(-.24,3.16,.33,.68);wing(1.12,3.3,.52,.71);wing(.15,1.18,-1.97,.41)
 for(let side of [-1,1]){
  for(let x of [-.1,.83]){
   line(ink,.034,[[x,-.18,side*2.15],[x+.19,1.14,side*2.31]])
   line(ink,.032,[[x,.28,side*.29],[x+.12,1.14,side*.72]])
   line(ink,.009,[[x,-.18,side*2.15],[x+.12,1.14,side*.72]])
   line(ink,.009,[[x,-.18,side*.54],[x+.19,1.14,side*2.31]])
  }
  let z=side*.57
  line(ink,.042,[[-.18,-.34,side*.31],[.82,-.96,z],[1.23,-.27,side*.31]])
  for(let i=1;i<=9;i++)ring(i<4?gold:ink,.04,a=>[.82+i*.03*cos(a),-.96+i*.03*sin(a),z])
  ring(cream,.018,a=>[.82+.14*cos(a),-.96+.14*sin(a),z+side*.04])
  for(let i=0;i<3;i++)line(ink,.026,[[.75+i*.095,.14,side*.526],[.71+i*.095,-.025,side*.56]])
 }
 const tail=t=>[-2.08+.39*cos(t)+.1*sin(t),.23+.82*sin(t),0]
 for(let i=0;i<28;i++)path(red,.024,30,t=>{let [x,y,z]=tail(t*PI);return [-2.08+(x+2.08)*i/27,y,z]})
 path(ink,.024,40,t=>tail(t*PI))
 for(let i=0;i<18;i++)ring(i<13?ink:gold,.024,a=>[-.65+.42*i/17*cos(a),.449+.075*cos(a),.25*i/17*sin(a)])
 for(let i=0;i<16;i++)path('#68c9e8',.018,24,t=>[-.31+.14*sin(t*PI)*i/15,.53+.26*sin(t*PI),.27*cos(t*PI)])
 path(ink,.02,24,t=>[-.31,.53+.26*sin(t*PI),.27*cos(t*PI)])
 const prop=(a,r)=>[1.86,-.07+r*cos(a),r*sin(a)]
 for(let a of [-.53,PI-.53]){
  path(ink,.078,16,t=>prop(a,.1+t*1.03))
  line(gold,.079,[prop(a,1),prop(a,1.11)])
  for(let j=0;j<2;j++)path('#677b8e',.009,20,t=>prop(a+.2+j*.25+t*.86,1.18+j*.09))
 }
 for(let i=0;i<11;i++)ring(gold,.028,a=>[1.84+i*.019,-.07+.19*cos(a)*sqrt(1-i*i/101),.19*sin(a)*sqrt(1-i*i/101)])
 for(let i=0;i<3;i++)path('#8fabb9',.013,22,t=>[-2.6-t*(.65+i*.28),.19+i*.14+.1*t*t,.1*i])
 return strokes
}
