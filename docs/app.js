var Es=n=>document.getElementById(n),fl=n=>Math.max(0,Math.min(1,n));function dp(n,e=0){let[t,i,r]=n.slice(1).match(/../g).map(l=>parseInt(l,16)/255),s=Math.max(t,i,r),o=s-Math.min(t,i,r);return[o?((s===t?(i-r)/o:s===i?(r-t)/o+2:(t-i)/o+4)*60+360)%360:e,s?o/s:0,s]}function xh(n,e,t){return"#"+[5,3,1].map(i=>{let r=(i+n/60)%6;return Math.round(255*t*(1-e*Math.max(0,Math.min(r,4-r,1)))).toString(16).padStart(2,"0")}).join("")}function dl(n,e){let t=0,i=0,r=1,s=null,o,a=n.getContext("2d"),l=(g,x,m)=>{a.beginPath(),a.arc(g,x,m,0,Math.PI*2)},c=(g,x)=>{l(g,x,7),a.lineWidth=4,a.strokeStyle="#17273f",a.stroke(),a.lineWidth=2,a.strokeStyle="#fff",a.stroke()};function u(){a.setTransform(2,0,0,2,256,256),a.clearRect(-128,-128,256,256);let g=a.createConicGradient(-Math.PI/2,0,0);for(let v=0;v<=6;v++)g.addColorStop(v/6,"hsl("+v*60+" 100% 50%)");l(0,0,110),a.lineWidth=26,a.strokeStyle=g,a.stroke();let x=a.createLinearGradient(-64,0,64,0),m=a.createLinearGradient(0,-64,0,64);x.addColorStop(0,"white"),x.addColorStop(1,xh(t,1,1)),m.addColorStop(0,"transparent"),m.addColorStop(1,"black");for(let v of[x,m])a.fillStyle=v,a.fillRect(-64,-64,128,128);let d=t*Math.PI/180;c(110*Math.sin(d),-110*Math.cos(d)),c(i*128-64,64-r*128)}function f(g){o=xh(t,i,r),u(),e(o,g)}function h(g){let x=n.getBoundingClientRect();return[(g.clientX-x.left)*256/x.width-128,(g.clientY-x.top)*256/x.height-128]}function p(g,x=!1){if(g.pointerId!==s?.id)return;let[m,d]=h(g);s.ring?t=(Math.atan2(m,-d)*180/Math.PI+360)%360:(i=fl(m/128+.5),r=fl(.5-d/128)),f(x)}return n.onpointerdown=g=>{if(s||g.button)return;let[x,m]=h(g),d=Math.hypot(x,m)>92;!d&&Math.max(Math.abs(x),Math.abs(m))>70||(n.setPointerCapture(g.pointerId),s={id:g.pointerId,ring:d,start:[t,i,r]},p(g))},n.onpointermove=g=>p(g),n.onpointerup=g=>{g.pointerId===s?.id&&(p(g,!0),s=null)},n.onlostpointercapture=n.onpointercancel=g=>{s?.id===g.pointerId&&([t,i,r]=s.start,s=null,f(!0))},g=>{!g||o===g||(o=g,[t,i,r]=dp(g,t),u())}}function pp(n,e,t,i){let r;n.oncontextmenu=s=>s.preventDefault(),n.onpointerdown=s=>{if(s.button||r)return;n.setPointerCapture(s.pointerId);let[o,a,l]=dp(e());r={id:s.pointerId,h:o,s:a,v:l,x:s.clientX,y:s.clientY,original:e(),start:performance.now()}},n.onpointermove=s=>{if(s.pointerId!==r?.id)return;let{h:o,s:a,v:l,x:c,y:u,start:f}=r;performance.now()-f<300||Math.hypot(s.clientX-c,s.clientY-u)<3&&!r.color||(r.color=xh(o,fl(a+(s.clientX-c)/150),fl(l+(u-s.clientY)/150)),t(r.color,!1))},n.onpointerup=s=>{if(s.pointerId!==r?.id)return;let o=r.color;r=null,o?t(o,!0):i()},n.onlostpointercapture=n.onpointercancel=s=>{if(r?.id===s.pointerId){let o=r.original;r=null,t(o,!1)}},n.onclick=s=>{s.detail||i()}}function pl(n,e,t,i,r,s,o=""){let a=Es("sampleLens"),l=Es("lensZoom"),c=l.getContext("2d");a.hidden=!1,a.style.left=Math.max(4,Math.min(innerWidth-a.offsetWidth-4,n-a.offsetWidth/2))+"px",a.style.top=(e>a.offsetHeight+35?e-a.offsetHeight-28:e+32)+"px",c.clearRect(0,0,180,180),c.imageSmoothingEnabled=!1,c.drawImage(t,Math.floor(i)-11,Math.floor(r)-11,23,23,0,0,180,180),c.lineWidth=5,c.strokeStyle="#142332",c.strokeRect(85,85,10,10),c.lineWidth=2,c.strokeStyle="white",c.strokeRect(85,85,10,10),Es("sampleChip").style.background=s||"transparent",Es("sampleHex").textContent=s?.toUpperCase()||"No ink",Es("sampleDetails").textContent=o}function Yr(){Es("sampleLens").hidden=!0}var Zp=0,of=1,Jp=2;var af=1,$p=2,Bi=3,Hn=0,yn=1,kt=2,rr=0,ts=1,lf=2,cf=3,uf=4,pc=5,Ar=100,Kp=101,jp=102,Qp=103,em=104,mc=200,tm=201,nm=202,im=203,Xl=204,qs=205,rm=206,sm=207,om=208,am=209,lm=210,cm=211,um=212,hm=213,fm=214,gc=0,xc=1,yc=2,ns=3,vc=4,_c=5,Mc=6,bc=7,Sc=0,dm=1,pm=2,sr=0,mm=1,gm=2,xm=3,ym=4,vm=5,_m=6,Mm=7;var hf=300,as=301,ls=302,wc=303,Tc=304,_a=306,ql=1e3,Tr=1001,Yl=1002,Gn=1003,bm=1004;var Ma=1005;var bi=1006,Ac=1007;var Ur=1008;var Ai=1009,ff=1010,df=1011,so=1012,Ec=1013,or=1014,fi=1015,oo=1016,Cc=1017,Rc=1018,ao=1020,pf=35902,mf=35899,gf=1021,xf=1022,Wn=1023,Ys=1026,lo=1027,yf=1028,ba=1029,vf=1030,Ic=1031;var Pc=1033,Sa=33776,wa=33777,Ta=33778,Aa=33779,Lc=35840,Dc=35841,Uc=35842,Nc=35843,Fc=36196,Bc=37492,Oc=37496,kc=37808,zc=37809,Vc=37810,Hc=37811,Gc=37812,Wc=37813,Xc=37814,qc=37815,Yc=37816,Zc=37817,Jc=37818,$c=37819,Kc=37820,jc=37821,Qc=36492,eu=36494,tu=36495,nu=36283,iu=36284,ru=36285,su=36286;var Yo=2300,Zl=2301,Wl=2302,qh=2400,Yh=2401,Zh=2402;var Sm=3200,wm=3201;var _f=0,Tm=1,ar="",$t="srgb",is="srgb-linear",Zo="linear",vt="srgb";var es=7680;var Jh=519,Am=512,Em=513,Cm=514,Mf=515,Rm=516,Im=517,Pm=518,Lm=519,$h=35044;var bf="300 es",hi=2e3,Jo=2001;var nr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mp=1234567,Gs=Math.PI/180,Zs=180/Math.PI;function co(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function Sf(n,e){return(n%e+e)%e}function yy(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function vy(n,e,t){return n!==e?(t-n)/(e-n):0}function qo(n,e,t){return(1-t)*n+t*e}function _y(n,e,t,i){return qo(n,e,1-Math.exp(-t*i))}function My(n,e=1){return e-Math.abs(Sf(n,e*2)-e)}function by(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Sy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function wy(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Ty(n,e){return n+Math.random()*(e-n)}function Ay(n){return n*(.5-Math.random())}function Ey(n){n!==void 0&&(mp=n);let e=mp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cy(n){return n*Gs}function Ry(n){return n*Zs}function Iy(n){return(n&n-1)===0&&n!==0}function Py(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ly(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Dy(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),f=s((e-i)/2),h=o((e-i)/2),p=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*f,l*h,a*c);break;case"YZY":n.set(l*h,a*u,l*f,a*c);break;case"ZXZ":n.set(l*f,l*h,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Hs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ln(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var zt={DEG2RAD:Gs,RAD2DEG:Zs,generateUUID:co,clamp:et,euclideanModulo:Sf,mapLinear:yy,inverseLerp:vy,lerp:qo,damp:_y,pingpong:My,smoothstep:by,smootherstep:Sy,randInt:wy,randFloat:Ty,randFloatSpread:Ay,seededRandom:Ey,degToRad:Cy,radToDeg:Ry,isPowerOfTwo:Iy,ceilPowerOfTwo:Py,floorPowerOfTwo:Ly,setQuaternionFromProperEuler:Dy,normalize:Ln,denormalize:Hs},Je=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],h=s[o+0],p=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(f!==x||l!==h||c!==p||u!==g){let m=1-a,d=l*h+c*p+u*g+f*x,v=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){let y=Math.sqrt(M),b=Math.atan2(y,d*v);m=Math.sin(m*b)/y,a=Math.sin(a*b)/y}let _=a*v;if(l=l*m+h*_,c=c*m+p*_,u=u*m+g*_,f=f*m+x*_,m===1-a){let y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],h=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+u*f+l*p-c*h,e[t+1]=l*g+u*h+c*f-a*p,e[t+2]=c*g+u*p+a*h-l*f,e[t+3]=u*g-a*f-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),h=l(i/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=h*u*f+c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f-h*p*g;break;case"YXZ":this._x=h*u*f+c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f+h*p*g;break;case"ZXY":this._x=h*u*f-c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f-h*p*g;break;case"ZYX":this._x=h*u*f-c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f+h*p*g;break;case"YZX":this._x=h*u*f+c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f-h*p*g;break;case"XZY":this._x=h*u*f-c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+a+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*f+this._w*h,this._x=i*f+this._x*h,this._y=r*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return yh.copy(this).projectOnVector(e),this.sub(yh)}reflect(e){return this.sub(yh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yh=new D,gp=new Cn,tt=class n{constructor(e,t,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],p=i[5],g=i[8],x=r[0],m=r[3],d=r[6],v=r[1],M=r[4],_=r[7],y=r[2],b=r[5],T=r[8];return s[0]=o*x+a*v+l*y,s[3]=o*m+a*M+l*b,s[6]=o*d+a*_+l*T,s[1]=c*x+u*v+f*y,s[4]=c*m+u*M+f*b,s[7]=c*d+u*_+f*T,s[2]=h*x+p*v+g*y,s[5]=h*m+p*M+g*b,s[8]=h*d+p*_+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*s,p=c*s-o*l,g=t*f+i*h+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(r*c-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=h*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(vh.makeScale(e,t)),this}rotate(e){return this.premultiply(vh.makeRotation(-e)),this}translate(e,t){return this.premultiply(vh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vh=new tt;function wf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $o(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Dm(){let n=$o("canvas");return n.style.display="block",n}var xp={};function Js(n){n in xp||(xp[n]=!0,console.warn(n))}function Um(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var yp=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vp=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uy(){let n={enabled:!0,workingColorSpace:is,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===vt&&(r.r=tr(r.r),r.g=tr(r.g),r.b=tr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(r.r=Ws(r.r),r.g=Ws(r.g),r.b=Ws(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ar?Zo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[is]:{primaries:e,whitePoint:i,transfer:Zo,toXYZ:yp,fromXYZ:vp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:yp,fromXYZ:vp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),n}var ot=Uy();function tr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ws(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Cs,Jl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Cs===void 0&&(Cs=$o("canvas")),Cs.width=e.width,Cs.height=e.height;let r=Cs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Cs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$o("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=tr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(tr(t[i]/255)*255):t[i]=tr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ny=0,$s=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ny++}),this.uuid=co(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(_h(r[o].image)):s.push(_h(r[o]))}else s=_h(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function _h(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Jl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fy=0,Mh=new D,Kt=class n extends nr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Tr,r=Tr,s=bi,o=Ur,a=Wn,l=Ai,c=n.DEFAULT_ANISOTROPY,u=ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fy++}),this.uuid=co(),this.name="",this.source=new $s(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mh).x}get height(){return this.source.getSize(Mh).y}get depth(){return this.source.getSize(Mh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ql:e.x=e.x-Math.floor(e.x);break;case Tr:e.x=e.x<0?0:1;break;case Yl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ql:e.y=e.y-Math.floor(e.y);break;case Tr:e.y=e.y<0?0:1;break;case Yl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=hf;Kt.DEFAULT_ANISOTROPY=1;var Rt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,_=(p+1)/2,y=(d+1)/2,b=(u+h)/4,T=(f+x)/4,A=(g+m)/4;return M>_&&M>y?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=b/i,s=T/i):_>y?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=b/r,s=A/r):y<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),i=T/s,r=A/s),this.set(i,r,s,t),this}let v=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-x)/v,this.z=(h-u)/v,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$l=class extends nr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Kt(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:bi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new $s(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends $l{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ko=class extends Kt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kl=class extends Kt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var at=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vi):vi.fromBufferAttribute(s,o),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ml.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ml.copy(i.boundingBox)),ml.applyMatrix4(e.matrixWorld),this.union(ml)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ko),gl.subVectors(this.max,ko),Rs.subVectors(e.a,ko),Is.subVectors(e.b,ko),Ps.subVectors(e.c,ko),vr.subVectors(Is,Rs),_r.subVectors(Ps,Is),Zr.subVectors(Rs,Ps);let t=[0,-vr.z,vr.y,0,-_r.z,_r.y,0,-Zr.z,Zr.y,vr.z,0,-vr.x,_r.z,0,-_r.x,Zr.z,0,-Zr.x,-vr.y,vr.x,0,-_r.y,_r.x,0,-Zr.y,Zr.x,0];return!bh(t,Rs,Is,Ps,gl)||(t=[1,0,0,0,1,0,0,0,1],!bh(t,Rs,Is,Ps,gl))?!1:(xl.crossVectors(vr,_r),t=[xl.x,xl.y,xl.z],bh(t,Rs,Is,Ps,gl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ji=[new D,new D,new D,new D,new D,new D,new D,new D],vi=new D,ml=new at,Rs=new D,Is=new D,Ps=new D,vr=new D,_r=new D,Zr=new D,ko=new D,gl=new D,xl=new D,Jr=new D;function bh(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Jr.fromArray(n,s);let a=r.x*Math.abs(Jr.x)+r.y*Math.abs(Jr.y)+r.z*Math.abs(Jr.z),l=e.dot(Jr),c=t.dot(Jr),u=i.dot(Jr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var By=new at,zo=new D,Sh=new D,Dn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):By.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zo.subVectors(e,this.center);let t=zo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(zo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zo.copy(e.center).add(Sh)),this.expandByPoint(zo.copy(e.center).sub(Sh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$i=new D,wh=new D,yl=new D,Mr=new D,Th=new D,vl=new D,Ah=new D,Er=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){wh.copy(e).add(t).multiplyScalar(.5),yl.copy(t).sub(e).normalize(),Mr.copy(this.origin).sub(wh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(yl),a=Mr.dot(this.direction),l=-Mr.dot(yl),c=Mr.lengthSq(),u=Math.abs(1-o*o),f,h,p,g;if(u>0)if(f=o*l-a,h=o*a-l,g=s*u,f>=0)if(h>=-g)if(h<=g){let x=1/u;f*=x,h*=x,p=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+c);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(wh).addScaledVector(yl,h),p}intersectSphere(e,t){$i.subVectors(e.center,this.origin);let i=$i.dot(this.direction),r=$i.dot($i)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,i,r,s){Th.subVectors(t,e),vl.subVectors(i,e),Ah.crossVectors(Th,vl);let o=this.direction.dot(Ah),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mr.subVectors(this.origin,e);let l=a*this.direction.dot(vl.crossVectors(Mr,vl));if(l<0)return null;let c=a*this.direction.dot(Th.cross(Mr));if(c<0||l+c>o)return null;let u=-a*Mr.dot(Ah);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class n{constructor(e,t,i,r,s,o,a,l,c,u,f,h,p,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,f,h,p,g,x,m)}set(e,t,i,r,s,o,a,l,c,u,f,h,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Ls.setFromMatrixColumn(e,0).length(),s=1/Ls.setFromMatrixColumn(e,1).length(),o=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=o*u,p=o*f,g=a*u,x=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+g*c,t[5]=h-x*c,t[9]=-a*l,t[2]=x-h*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,p=l*f,g=c*u,x=c*f;t[0]=h+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=x+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,p=l*f,g=c*u,x=c*f;t[0]=h-x*a,t[4]=-o*f,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=x-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,p=o*f,g=a*u,x=a*f;t[0]=l*u,t[4]=g*c-p,t[8]=h*c+x,t[1]=l*f,t[5]=x*c+h,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-h*f,t[8]=g*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*f+g,t[10]=h-x*f}else if(e.order==="XZY"){let h=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+x,t[5]=o*u,t[9]=p*f-g,t[2]=g*f-p,t[6]=a*u,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Oy,e,ky)}lookAt(e,t,i){let r=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),br.crossVectors(i,ei),br.lengthSq()===0&&(Math.abs(i.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),br.crossVectors(i,ei)),br.normalize(),_l.crossVectors(ei,br),r[0]=br.x,r[4]=_l.x,r[8]=ei.x,r[1]=br.y,r[5]=_l.y,r[9]=ei.y,r[2]=br.z,r[6]=_l.z,r[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],p=i[13],g=i[2],x=i[6],m=i[10],d=i[14],v=i[3],M=i[7],_=i[11],y=i[15],b=r[0],T=r[4],A=r[8],w=r[12],S=r[1],E=r[5],R=r[9],C=r[13],P=r[2],N=r[6],B=r[10],z=r[14],O=r[3],J=r[7],ee=r[11],V=r[15];return s[0]=o*b+a*S+l*P+c*O,s[4]=o*T+a*E+l*N+c*J,s[8]=o*A+a*R+l*B+c*ee,s[12]=o*w+a*C+l*z+c*V,s[1]=u*b+f*S+h*P+p*O,s[5]=u*T+f*E+h*N+p*J,s[9]=u*A+f*R+h*B+p*ee,s[13]=u*w+f*C+h*z+p*V,s[2]=g*b+x*S+m*P+d*O,s[6]=g*T+x*E+m*N+d*J,s[10]=g*A+x*R+m*B+d*ee,s[14]=g*w+x*C+m*z+d*V,s[3]=v*b+M*S+_*P+y*O,s[7]=v*T+M*E+_*N+y*J,s[11]=v*A+M*R+_*B+y*ee,s[15]=v*w+M*C+_*z+y*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+s*l*f-r*c*f-s*a*h+i*c*h+r*a*p-i*l*p)+x*(+t*l*p-t*c*h+s*o*h-r*o*p+r*c*u-s*l*u)+m*(+t*c*f-t*a*p-s*o*f+i*o*p+s*a*u-i*c*u)+d*(-r*a*u-t*l*f+t*a*h+r*o*f-i*o*h+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],v=f*m*c-x*h*c+x*l*p-a*m*p-f*l*d+a*h*d,M=g*h*c-u*m*c-g*l*p+o*m*p+u*l*d-o*h*d,_=u*x*c-g*f*c+g*a*p-o*x*p-u*a*d+o*f*d,y=g*f*l-u*x*l-g*a*h+o*x*h+u*a*m-o*f*m,b=t*v+i*M+r*_+s*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/b;return e[0]=v*T,e[1]=(x*h*s-f*m*s-x*r*p+i*m*p+f*r*d-i*h*d)*T,e[2]=(a*m*s-x*l*s+x*r*c-i*m*c-a*r*d+i*l*d)*T,e[3]=(f*l*s-a*h*s-f*r*c+i*h*c+a*r*p-i*l*p)*T,e[4]=M*T,e[5]=(u*m*s-g*h*s+g*r*p-t*m*p-u*r*d+t*h*d)*T,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*d-t*l*d)*T,e[7]=(o*h*s-u*l*s+u*r*c-t*h*c-o*r*p+t*l*p)*T,e[8]=_*T,e[9]=(g*f*s-u*x*s-g*i*p+t*x*p+u*i*d-t*f*d)*T,e[10]=(o*x*s-g*a*s+g*i*c-t*x*c-o*i*d+t*a*d)*T,e[11]=(u*a*s-o*f*s-u*i*c+t*f*c+o*i*p-t*a*p)*T,e[12]=y*T,e[13]=(u*x*r-g*f*r+g*i*h-t*x*h-u*i*m+t*f*m)*T,e[14]=(g*a*r-o*x*r-g*i*l+t*x*l+o*i*m-t*a*m)*T,e[15]=(o*f*r-u*a*r+u*i*l-t*f*l-o*i*h+t*a*h)*T,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,h=s*c,p=s*u,g=s*f,x=o*u,m=o*f,d=a*f,v=l*c,M=l*u,_=l*f,y=i.x,b=i.y,T=i.z;return r[0]=(1-(x+d))*y,r[1]=(p+_)*y,r[2]=(g-M)*y,r[3]=0,r[4]=(p-_)*b,r[5]=(1-(h+d))*b,r[6]=(m+v)*b,r[7]=0,r[8]=(g+M)*T,r[9]=(m-v)*T,r[10]=(1-(h+x))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Ls.set(r[0],r[1],r[2]).length(),o=Ls.set(r[4],r[5],r[6]).length(),a=Ls.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],_i.copy(this);let c=1/s,u=1/o,f=1/a;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=u,_i.elements[5]*=u,_i.elements[6]*=u,_i.elements[8]*=f,_i.elements[9]*=f,_i.elements[10]*=f,t.setFromRotationMatrix(_i),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=hi,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(i-r),h=(t+e)/(t-e),p=(i+r)/(i-r),g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===hi)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Jo)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=hi,l=!1){let c=this.elements,u=2/(t-e),f=2/(i-r),h=-(t+e)/(t-e),p=-(i+r)/(i-r),g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===hi)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===Jo)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ls=new D,_i=new Ue,Oy=new D(0,0,0),ky=new D(1,1,1),br=new D,_l=new D,ei=new D,_p=new Ue,Mp=new Cn,ni=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return _p.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_p,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mp.setFromEuler(this),this.setFromQuaternion(Mp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zy=0,bp=new D,Ds=new Cn,Ki=new Ue,Ml=new D,Vo=new D,Vy=new D,Hy=new Cn,Sp=new D(1,0,0),wp=new D(0,1,0),Tp=new D(0,0,1),Ap={type:"added"},Gy={type:"removed"},Us={type:"childadded",child:null},Eh={type:"childremoved",child:null},ln=class n extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zy++}),this.uuid=co(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new ni,i=new Cn,r=new D(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ue},normalMatrix:{value:new tt}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(Sp,e)}rotateY(e){return this.rotateOnAxis(wp,e)}rotateZ(e){return this.rotateOnAxis(Tp,e)}translateOnAxis(e,t){return bp.copy(e).applyQuaternion(this.quaternion),this.position.add(bp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sp,e)}translateY(e){return this.translateOnAxis(wp,e)}translateZ(e){return this.translateOnAxis(Tp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ml.copy(e):Ml.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(Vo,Ml,this.up):Ki.lookAt(Ml,Vo,this.up),this.quaternion.setFromRotationMatrix(Ki),r&&(Ki.extractRotation(r.matrixWorld),Ds.setFromRotationMatrix(Ki),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ap),Us.child=e,this.dispatchEvent(Us),Us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gy),Eh.child=e,this.dispatchEvent(Eh),Eh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ap),Us.child=e,this.dispatchEvent(Us),Us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,e,Vy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,Hy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};ln.DEFAULT_UP=new D(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mi=new D,ji=new D,Ch=new D,Qi=new D,Ns=new D,Fs=new D,Ep=new D,Rh=new D,Ih=new D,Ph=new D,Lh=new Rt,Dh=new Rt,Uh=new Rt,gn=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Mi.subVectors(e,t),r.cross(Mi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Mi.subVectors(r,t),ji.subVectors(i,t),Ch.subVectors(e,t);let o=Mi.dot(Mi),a=Mi.dot(ji),l=Mi.dot(Ch),c=ji.dot(ji),u=ji.dot(Ch),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let h=1/f,p=(c*l-a*u)*h,g=(o*u-a*l)*h;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Lh.setScalar(0),Dh.setScalar(0),Uh.setScalar(0),Lh.fromBufferAttribute(e,t),Dh.fromBufferAttribute(e,i),Uh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Lh,s.x),o.addScaledVector(Dh,s.y),o.addScaledVector(Uh,s.z),o}static isFrontFacing(e,t,i,r){return Mi.subVectors(i,t),ji.subVectors(e,t),Mi.cross(ji).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),Mi.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Ns.subVectors(r,i),Fs.subVectors(s,i),Rh.subVectors(e,i);let l=Ns.dot(Rh),c=Fs.dot(Rh);if(l<=0&&c<=0)return t.copy(i);Ih.subVectors(e,r);let u=Ns.dot(Ih),f=Fs.dot(Ih);if(u>=0&&f<=u)return t.copy(r);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Ns,o);Ph.subVectors(e,s);let p=Ns.dot(Ph),g=Fs.dot(Ph);if(g>=0&&p<=g)return t.copy(s);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Fs,a);let m=u*g-p*f;if(m<=0&&f-u>=0&&p-g>=0)return Ep.subVectors(s,r),a=(f-u)/(f-u+(p-g)),t.copy(r).addScaledVector(Ep,a);let d=1/(m+x+h);return o=x*d,a=h*d,t.copy(i).addScaledVector(Ns,o).addScaledVector(Fs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},bl={h:0,s:0,l:0};function Nh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ne=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ot.workingColorSpace){if(e=Sf(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Nh(o,s,e+1/3),this.g=Nh(o,s,e),this.b=Nh(o,s,e-1/3)}return ot.colorSpaceToWorking(this,r),this}setStyle(e,t=$t){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let i=Nm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}copyLinearToSRGB(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return ot.workingToColorSpace(An.copy(this),e),Math.round(et(An.r*255,0,255))*65536+Math.round(et(An.g*255,0,255))*256+Math.round(et(An.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(An.copy(this),t);let i=An.r,r=An.g,s=An.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=$t){ot.workingToColorSpace(An.copy(this),e);let t=An.r,i=An.g,r=An.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Sr),this.setHSL(Sr.h+e,Sr.s+t,Sr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Sr),e.getHSL(bl);let i=qo(Sr.h,bl.h,t),r=qo(Sr.s,bl.s,t),s=qo(Sr.l,bl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new Ne;Ne.NAMES=Nm;var Wy=0,ir=class extends nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wy++}),this.uuid=co(),this.name="",this.type="Material",this.blending=ts,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xl,this.blendDst=qs,this.blendEquation=Ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(i.blending=this.blending),this.side!==Hn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xl&&(i.blendSrc=this.blendSrc),this.blendDst!==qs&&(i.blendDst=this.blendDst),this.blendEquation!==Ar&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(i.stencilFail=this.stencilFail),this.stencilZFail!==es&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Cr=class extends ir{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Jt=new D,Sl=new Je,Xy=0,ut=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=$h,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Sl.fromBufferAttribute(this,t),Sl.applyMatrix3(e),this.setXY(t,Sl.x,Sl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Hs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ln(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ln(t,this.array),i=Ln(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Ln(t,this.array),i=Ln(i,this.array),r=Ln(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Ln(t,this.array),i=Ln(i,this.array),r=Ln(r,this.array),s=Ln(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$h&&(e.usage=this.usage),e}};var jo=class extends ut{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Qo=class extends ut{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var xt=class extends ut{constructor(e,t,i){super(new Float32Array(e),t,i)}},qy=0,ui=new Ue,Fh=new ln,Bs=new D,ti=new at,Ho=new at,an=new D,Mt=class n extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qy++}),this.uuid=co(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wf(e)?Qo:jo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new tt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,i){return ui.makeTranslation(e,t,i),this.applyMatrix4(ui),this}scale(e,t,i){return ui.makeScale(e,t,i),this.applyMatrix4(ui),this}lookAt(e){return Fh.lookAt(e),Fh.updateMatrix(),this.applyMatrix4(Fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new at);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ti.setFromBufferAttribute(s),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ho.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(ti.min,Ho.min),ti.expandByPoint(an),an.addVectors(ti.max,Ho.max),ti.expandByPoint(an)):(ti.expandByPoint(Ho.min),ti.expandByPoint(Ho.max))}ti.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)an.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(an));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)an.fromBufferAttribute(a,c),l&&(Bs.fromBufferAttribute(e,c),an.add(Bs)),r=Math.max(r,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ut(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new D,l[A]=new D;let c=new D,u=new D,f=new D,h=new Je,p=new Je,g=new Je,x=new D,m=new D;function d(A,w,S){c.fromBufferAttribute(i,A),u.fromBufferAttribute(i,w),f.fromBufferAttribute(i,S),h.fromBufferAttribute(s,A),p.fromBufferAttribute(s,w),g.fromBufferAttribute(s,S),u.sub(c),f.sub(c),p.sub(h),g.sub(h);let E=1/(p.x*g.y-g.x*p.y);isFinite(E)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(E),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(E),a[A].add(x),a[w].add(x),a[S].add(x),l[A].add(m),l[w].add(m),l[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let A=0,w=v.length;A<w;++A){let S=v[A],E=S.start,R=S.count;for(let C=E,P=E+R;C<P;C+=3)d(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let M=new D,_=new D,y=new D,b=new D;function T(A){y.fromBufferAttribute(r,A),b.copy(y);let w=a[A];M.copy(w),M.sub(y.multiplyScalar(y.dot(w))).normalize(),_.crossVectors(b,w);let E=_.dot(l[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,E)}for(let A=0,w=v.length;A<w;++A){let S=v[A],E=S.start,R=S.count;for(let C=E,P=E+R;C<P;C+=3)T(e.getX(C+0)),T(e.getX(C+1)),T(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let r=new D,s=new D,o=new D,a=new D,l=new D,c=new D,u=new D,f=new D;if(e)for(let h=0,p=e.count;h<p;h+=3){let g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*u;for(let d=0;d<u;d++)h[g++]=c[p++]}return new ut(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],p=e(h,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cp=new Ue,$r=new Er,wl=new Dn,Rp=new D,Tl=new D,Al=new D,El=new D,Bh=new D,Cl=new D,Ip=new D,Rl=new D,pt=class extends ln{constructor(e=new Mt,t=new Cr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Cl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],f=s[l];u!==0&&(Bh.fromBufferAttribute(f,e),o?Cl.addScaledVector(Bh,u):Cl.addScaledVector(Bh.sub(t),u))}t.add(Cl)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wl.copy(i.boundingSphere),wl.applyMatrix4(s),$r.copy(e.ray).recast(e.near),!(wl.containsPoint($r.origin)===!1&&($r.intersectSphere(wl,Rp)===null||$r.origin.distanceToSquared(Rp)>(e.far-e.near)**2))&&(Cp.copy(s).invert(),$r.copy(e.ray).applyMatrix4(Cp),!(i.boundingBox!==null&&$r.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,$r)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],d=o[m.materialIndex],v=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,y=M;_<y;_+=3){let b=a.getX(_),T=a.getX(_+1),A=a.getX(_+2);r=Il(this,d,e,i,c,u,f,b,T,A),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let v=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);r=Il(this,o,e,i,c,u,f,v,M,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],d=o[m.materialIndex],v=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,y=M;_<y;_+=3){let b=_,T=_+1,A=_+2;r=Il(this,d,e,i,c,u,f,b,T,A),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let v=m,M=m+1,_=m+2;r=Il(this,o,e,i,c,u,f,v,M,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Yy(n,e,t,i,r,s,o,a){let l;if(e.side===yn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Hn,a),l===null)return null;Rl.copy(a),Rl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Rl);return c<t.near||c>t.far?null:{distance:c,point:Rl.clone(),object:n}}function Il(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Tl),n.getVertexPosition(l,Al),n.getVertexPosition(c,El);let u=Yy(n,e,t,i,Tl,Al,El,Ip);if(u){let f=new D;gn.getBarycoord(Ip,Tl,Al,El,f),r&&(u.uv=gn.getInterpolatedAttribute(r,a,l,c,f,new Je)),s&&(u.uv1=gn.getInterpolatedAttribute(s,a,l,c,f,new Je)),o&&(u.normal=gn.getInterpolatedAttribute(o,a,l,c,f,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new D,materialIndex:0};gn.getNormal(Tl,Al,El,h.normal),u.face=h,u.barycoord=f}return u}var Rr=class n extends Mt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(f,2));function g(x,m,d,v,M,_,y,b,T,A,w){let S=_/T,E=y/A,R=_/2,C=y/2,P=b/2,N=T+1,B=A+1,z=0,O=0,J=new D;for(let ee=0;ee<B;ee++){let V=ee*E-C;for(let te=0;te<N;te++){let fe=te*S-R;J[x]=fe*v,J[m]=V*M,J[d]=P,c.push(J.x,J.y,J.z),J[x]=0,J[m]=0,J[d]=b>0?1:-1,u.push(J.x,J.y,J.z),f.push(te/T),f.push(1-ee/A),z+=1}}for(let ee=0;ee<A;ee++)for(let V=0;V<T;V++){let te=h+V+N*ee,fe=h+V+N*(ee+1),me=h+(V+1)+N*(ee+1),re=h+(V+1)+N*ee;l.push(te,fe,re),l.push(fe,me,re),O+=6}a.addGroup(p,O,w),p+=O,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function cs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Rn(n){let e={};for(let t=0;t<n.length;t++){let i=cs(n[t]);for(let r in i)e[r]=i[r]}return e}function Zy(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Tf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Fm={clone:cs,merge:Rn},Jy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$y=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends ir{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jy,this.fragmentShader=$y,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=Zy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ea=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wr=new D,Pp=new Je,Lp=new Je,pn=class extends ea{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(Gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){wr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wr.x,wr.y).multiplyScalar(-e/wr.z),wr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wr.x,wr.y).multiplyScalar(-e/wr.z)}getViewSize(e,t){return this.getViewBounds(e,Pp,Lp),t.subVectors(Lp,Pp)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Gs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Os=-90,ks=1,jl=class extends ln{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new pn(Os,ks,e,t);r.layers=this.layers,this.add(r);let s=new pn(Os,ks,e,t);s.layers=this.layers,this.add(s);let o=new pn(Os,ks,e,t);o.layers=this.layers,this.add(o);let a=new pn(Os,ks,e,t);a.layers=this.layers,this.add(a);let l=new pn(Os,ks,e,t);l.layers=this.layers,this.add(l);let c=new pn(Os,ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===hi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Jo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ta=class extends Kt{constructor(e=[],t=as,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ql=class extends di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ta(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Rr(5,5,5),s=new xn({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:rr});s.uniforms.tEquirect.value=t;let o=new pt(r,s),a=t.minFilter;return t.minFilter===Ur&&(t.minFilter=bi),new jl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},er=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ky={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new er,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new er,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new er,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ky)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new er;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},na=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Si=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Xs=class extends Kt{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Gn,u=Gn,f,h){super(null,o,a,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oh=new D,jy=new D,Qy=new tt,mn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Oh.subVectors(i,t).cross(jy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Oh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Qy.getNormalMatrix(e),r=this.coplanarPoint(Oh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Kr=new Dn,ev=new Je(.5,.5),Pl=new D,Ir=class{constructor(e=new mn,t=new mn,i=new mn,r=new mn,s=new mn,o=new mn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=hi,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],p=s[7],g=s[8],x=s[9],m=s[10],d=s[11],v=s[12],M=s[13],_=s[14],y=s[15];if(r[0].setComponents(c-o,p-u,d-g,y-v).normalize(),r[1].setComponents(c+o,p+u,d+g,y+v).normalize(),r[2].setComponents(c+a,p+f,d+x,y+M).normalize(),r[3].setComponents(c-a,p-f,d-x,y-M).normalize(),i)r[4].setComponents(l,h,m,_).normalize(),r[5].setComponents(c-l,p-h,d-m,y-_).normalize();else if(r[4].setComponents(c-l,p-h,d-m,y-_).normalize(),t===hi)r[5].setComponents(c+l,p+h,d+m,y+_).normalize();else if(t===Jo)r[5].setComponents(l,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Kr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Kr)}intersectsSprite(e){Kr.center.set(0,0,0);let t=ev.distanceTo(e.center);return Kr.radius=.7071067811865476+t,Kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Kr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Pl.x=r.normal.x>0?e.max.x:e.min.x,Pl.y=r.normal.y>0?e.max.y:e.min.y,Pl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Pl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ui=new Ue,Ni=new Ir,ec=class n{constructor(){this.coordinateSystem=hi}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Ui.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ni.setFromProjectionMatrix(Ui,r.coordinateSystem,r.reversedDepth),Ni.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Ui.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ni.setFromProjectionMatrix(Ui,r.coordinateSystem,r.reversedDepth),Ni.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Ui.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ni.setFromProjectionMatrix(Ui,r.coordinateSystem,r.reversedDepth),Ni.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Ui.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ni.setFromProjectionMatrix(Ui,r.coordinateSystem,r.reversedDepth),Ni.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Ui.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ni.setFromProjectionMatrix(Ui,r.coordinateSystem,r.reversedDepth),Ni.containsPoint(e))return!0}return!1}clone(){return new n}};function kh(n,e){return n-e}function tv(n,e){return n.z-e.z}function nv(n,e){return e.z-n.z}var Kh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=i,a.index=r}reset(){this.list.length=0,this.index=0}},Vn=new Ue,iv=new Ne(1,1,1),Dp=new Ir,rv=new ec,Ll=new at,jr=new Dn,Go=new D,Up=new D,sv=new D,zh=new Kh,En=new pt,Dl=[];function ov(n,e,t=0){let i=e.itemSize;if(n.isInterleavedBufferAttribute||n.array.constructor!==e.array.constructor){let r=n.count;for(let s=0;s<r;s++)for(let o=0;o<i;o++)e.setComponent(s+t,o,n.getComponent(s,o))}else e.array.set(n.array,t*i);e.needsUpdate=!0}function Qr(n,e){if(n.constructor!==e.constructor){let t=Math.min(n.length,e.length);for(let i=0;i<t;i++)e[i]=n[i]}else{let t=Math.min(n.length,e.length);e.set(new n.constructor(n.buffer,0,t))}}var ia=class extends pt{constructor(e,t,i=t*2,r){super(new Mt,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),i=new Xs(t,e,e,Wn,fi);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),i=new Xs(t,e,e,ba,or);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),i=new Xs(t,e,e,Wn,fi);i.colorSpace=ot.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){let t=this.geometry,i=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in e.attributes){let o=e.getAttribute(s),{array:a,itemSize:l,normalized:c}=o,u=new a.constructor(i*l),f=new ut(u,l,c);t.setAttribute(s,f)}if(e.getIndex()!==null){let s=i>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new ut(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let r=e.getAttribute(i),s=t.getAttribute(i);if(r.itemSize!==s.itemSize||r.normalized!==s.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new at);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let s=t[i].geometryIndex;this.getMatrixAt(i,Vn),this.getBoundingBoxAt(s,Ll).applyMatrix4(Vn),e.union(Ll)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let s=t[i].geometryIndex;this.getMatrixAt(i,Vn),this.getBoundingSphereAt(s,jr).applyMatrix4(Vn),e.union(jr)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let i={visible:!0,active:!0,geometryIndex:e},r=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(kh),r=this._availableInstanceIds.shift(),this._instanceInfo[r]=i):(r=this._instanceInfo.length,this._instanceInfo.push(i));let s=this._matricesTexture;Vn.identity().toArray(s.image.data,r*16),s.needsUpdate=!0;let o=this._colorsTexture;return o&&(iv.toArray(o.image.data,r*4),o.needsUpdate=!0),this._visibilityChanged=!0,r}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=i===-1?o.count:i),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(kh),l=this._availableGeometryIds.shift(),s[l]=r):(l=this._geometryCount,this._geometryCount++,s.push(r)),this.setGeometryAt(l,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let i=this.geometry,r=i.getIndex()!==null,s=i.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(r&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let u in i.attributes){let f=t.getAttribute(u),h=i.getAttribute(u);ov(f,h,l);let p=f.itemSize;for(let g=f.count,x=c;g<x;g++){let m=l+g;for(let d=0;d<p;d++)h.setComponent(m,d,0)}h.needsUpdate=!0,h.addUpdateRange(l*p,c*p)}if(r){let u=a.indexStart,f=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let h=0;h<o.count;h++)s.setX(u+h,l+o.getX(h));for(let h=o.count,p=f;h<p;h++)s.setX(u+h,l);s.needsUpdate=!0,s.addUpdateRange(u,a.reservedIndexCount)}return a.start=r?a.indexStart:a.vertexStart,a.count=r?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let i=this._instanceInfo;for(let r=0,s=i.length;r<s;r++)i[r].active&&i[r].geometryIndex===e&&this.deleteInstance(r);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,i=this._geometryInfo,r=i.map((o,a)=>a).sort((o,a)=>i[o].vertexStart-i[a].vertexStart),s=this.geometry;for(let o=0,a=i.length;o<a;o++){let l=r[o],c=i[l];if(c.active!==!1){if(s.index!==null){if(c.indexStart!==t){let{indexStart:u,vertexStart:f,reservedIndexCount:h}=c,p=s.index,g=p.array,x=e-f;for(let m=u;m<u+h;m++)g[m]=g[m]+x;p.array.copyWithin(t,u,u+h),p.addUpdateRange(t,h),c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:u,reservedVertexCount:f}=c,h=s.attributes;for(let p in h){let g=h[p],{array:x,itemSize:m}=g;x.copyWithin(e*m,u*m,(u+f)*m),g.addUpdateRange(e*m,f*m)}c.vertexStart=e}e+=c.reservedVertexCount,c.start=s.index?c.indexStart:c.vertexStart,this._nextIndexStart=s.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let s=new at,o=i.index,a=i.attributes.position;for(let l=r.start,c=r.start+r.count;l<c;l++){let u=l;o&&(u=o.getX(u)),s.expandByPoint(Go.fromBufferAttribute(a,u))}r.boundingBox=s}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let s=new Dn;this.getBoundingBoxAt(e,Ll),Ll.getCenter(s.center);let o=i.index,a=i.attributes.position,l=0;for(let c=r.start,u=r.start+r.count;c<u;c++){let f=c;o&&(f=o.getX(f)),Go.fromBufferAttribute(a,f),l=Math.max(l,s.center.distanceToSquared(Go))}s.radius=Math.sqrt(l),r.boundingSphere=s}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let i=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){let t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(kh);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),s=new Int32Array(e);Qr(this._multiDrawCounts,r),Qr(this._multiDrawStarts,s),this._multiDrawCounts=r,this._multiDrawStarts=s,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,l=this._colorsTexture;o.dispose(),this._initIndirectTexture(),Qr(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),Qr(a.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),Qr(l.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let i=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...i.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Mt,this._initializeGeometry(s));let o=this.geometry;s.index&&Qr(s.index.array,o.index.array);for(let a in s.attributes)Qr(s.attributes[a].array,o.attributes[a].array)}raycast(e,t){let i=this._instanceInfo,r=this._geometryInfo,s=this.matrixWorld,o=this.geometry;En.material=this.material,En.geometry.index=o.index,En.geometry.attributes=o.attributes,En.geometry.boundingBox===null&&(En.geometry.boundingBox=new at),En.geometry.boundingSphere===null&&(En.geometry.boundingSphere=new Dn);for(let a=0,l=i.length;a<l;a++){if(!i[a].visible||!i[a].active)continue;let c=i[a].geometryIndex,u=r[c];En.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,En.matrixWorld).premultiply(s),this.getBoundingBoxAt(c,En.geometry.boundingBox),this.getBoundingSphereAt(c,En.geometry.boundingSphere),En.raycast(e,Dl);for(let f=0,h=Dl.length;f<h;f++){let p=Dl[f];p.object=this,p.batchId=a,t.push(p)}Dl.length=0}En.material=null,En.geometry.index=null,En.geometry.attributes={},En.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,i,r,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=r.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,u=this._multiDrawCounts,f=this._geometryInfo,h=this.perObjectFrustumCulled,p=this._indirectTexture,g=p.image.data,x=i.isArrayCamera?rv:Dp;h&&!i.isArrayCamera&&(Vn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),Dp.setFromProjectionMatrix(Vn,i.coordinateSystem,i.reversedDepth));let m=0;if(this.sortObjects){Vn.copy(this.matrixWorld).invert(),Go.setFromMatrixPosition(i.matrixWorld).applyMatrix4(Vn),Up.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection(Vn);for(let M=0,_=l.length;M<_;M++)if(l[M].visible&&l[M].active){let y=l[M].geometryIndex;this.getMatrixAt(M,Vn),this.getBoundingSphereAt(y,jr).applyMatrix4(Vn);let b=!1;if(h&&(b=!x.intersectsSphere(jr,i)),!b){let T=f[y],A=sv.subVectors(jr.center,Go).dot(Up);zh.push(T.start,T.count,A,M)}}let d=zh.list,v=this.customSort;v===null?d.sort(s.transparent?nv:tv):v.call(this,d,i);for(let M=0,_=d.length;M<_;M++){let y=d[M];c[m]=y.start*a,u[m]=y.count,g[m]=y.index,m++}zh.reset()}else for(let d=0,v=l.length;d<v;d++)if(l[d].visible&&l[d].active){let M=l[d].geometryIndex,_=!1;if(h&&(this.getMatrixAt(d,Vn),this.getBoundingSphereAt(M,jr).applyMatrix4(Vn),_=!x.intersectsSphere(jr,i)),!_){let y=f[M];c[m]=y.start*a,u[m]=y.count,g[m]=d,m++}}p.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(e,t,i,r,s,o){this.onBeforeRender(e,null,r,s,o)}},Fi=class extends ir{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},tc=new D,nc=new D,Np=new Ue,Wo=new Er,Ul=new Dn,Vh=new D,Fp=new D,ra=class extends ln{constructor(e=new Mt,t=new Fi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)tc.fromBufferAttribute(t,r-1),nc.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=tc.distanceTo(nc);e.setAttribute("lineDistance",new xt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ul.copy(i.boundingSphere),Ul.applyMatrix4(r),Ul.radius+=s,e.ray.intersectsSphere(Ul)===!1)return;Np.copy(r).invert(),Wo.copy(e.ray).applyMatrix4(Np);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let d=u.getX(x),v=u.getX(x+1),M=Nl(this,e,Wo,l,d,v,x);M&&t.push(M)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(p),d=Nl(this,e,Wo,l,x,m,g-1);d&&t.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let d=Nl(this,e,Wo,l,x,x+1,x);d&&t.push(d)}if(this.isLineLoop){let x=Nl(this,e,Wo,l,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Nl(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(tc.fromBufferAttribute(a,r),nc.fromBufferAttribute(a,s),t.distanceSqToSegment(tc,nc,Vh,Fp)>i)return;Vh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Vh);if(!(c<e.near||c>e.far))return{distance:c,point:Fp.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Bp=new D,Op=new D,Pr=class extends ra{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Bp.fromBufferAttribute(t,r),Op.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Bp.distanceTo(Op);e.setAttribute("lineDistance",new xt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var rs=class extends Kt{constructor(e,t,i=or,r,s,o,a=Gn,l=Gn,c,u=Ys,f=1){if(u!==Ys&&u!==lo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $s(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},sa=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Qs=class n extends Mt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],h=[],p=[],g=0,x=[],m=i/2,d=0;v(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new xt(f,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(p,2));function v(){let _=new D,y=new D,b=0,T=(t-e)/i;for(let A=0;A<=s;A++){let w=[],S=A/s,E=S*(t-e)+e;for(let R=0;R<=r;R++){let C=R/r,P=C*l+a,N=Math.sin(P),B=Math.cos(P);y.x=E*N,y.y=-S*i+m,y.z=E*B,f.push(y.x,y.y,y.z),_.set(N,T,B).normalize(),h.push(_.x,_.y,_.z),p.push(C,1-S),w.push(g++)}x.push(w)}for(let A=0;A<r;A++)for(let w=0;w<s;w++){let S=x[w][A],E=x[w+1][A],R=x[w+1][A+1],C=x[w][A+1];(e>0||w!==0)&&(u.push(S,E,C),b+=3),(t>0||w!==s-1)&&(u.push(E,R,C),b+=3)}c.addGroup(d,b,0),d+=b}function M(_){let y=g,b=new Je,T=new D,A=0,w=_===!0?e:t,S=_===!0?1:-1;for(let R=1;R<=r;R++)f.push(0,m*S,0),h.push(0,S,0),p.push(.5,.5),g++;let E=g;for(let R=0;R<=r;R++){let P=R/r*l+a,N=Math.cos(P),B=Math.sin(P);T.x=w*B,T.y=m*S,T.z=w*N,f.push(T.x,T.y,T.z),h.push(0,S,0),b.x=N*.5+.5,b.y=B*.5*S+.5,p.push(b.x,b.y),g++}for(let R=0;R<r;R++){let C=y+R,P=E+R;_===!0?u.push(P,P+1,C):u.push(P+1,P,C),A+=3}c.addGroup(d,A,_===!0?1:2),d+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},eo=class n extends Qs{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fl=new D,Bl=new D,Hh=new D,Ol=new gn,oa=class extends Mt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Gs*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],f=new Array(3),h={},p=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:x,b:m,c:d}=Ol;if(x.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),d.fromBufferAttribute(a,c[2]),Ol.getNormal(Hh),f[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,f[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,f[2]=`${Math.round(d.x*r)},${Math.round(d.y*r)},${Math.round(d.z*r)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let v=0;v<3;v++){let M=(v+1)%3,_=f[v],y=f[M],b=Ol[u[v]],T=Ol[u[M]],A=`${_}_${y}`,w=`${y}_${_}`;w in h&&h[w]?(Hh.dot(h[w].normal)<=s&&(p.push(b.x,b.y,b.z),p.push(T.x,T.y,T.z)),h[w]=null):A in h||(h[A]={index0:c[v],index1:c[M],normal:Hh.clone()})}}for(let g in h)if(h[g]){let{index0:x,index1:m}=h[g];Fl.fromBufferAttribute(a,x),Bl.fromBufferAttribute(a,m),p.push(Fl.x,Fl.y,Fl.z),p.push(Bl.x,Bl.y,Bl.z)}this.setAttribute("position",new xt(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function av(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=Bm(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=fv(n,e,s,t)),n.length>80*t){a=1/0,l=1/0;let u=-1/0,f=-1/0;for(let h=t;h<r;h+=t){let p=n[h],g=n[h+1];p<a&&(a=p),g<l&&(l=g),p>u&&(u=p),g>f&&(f=g)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return aa(s,o,t,a,l,c,0),o}function Bm(n,e,t,i,r){let s;if(r===Sv(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=kp(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=kp(o/i|0,n[o],n[o+1],s);return s&&to(s,s.next)&&(ca(s),s=s.next),s}function ss(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(to(t,t.next)||Nt(t.prev,t,t.next)===0)){if(ca(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function aa(n,e,t,i,r,s,o){if(!n)return;!o&&s&&xv(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?cv(n,i,r,s):lv(n)){e.push(l.i,n.i,c.i),ca(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=uv(ss(n),e),aa(n,e,t,i,r,s,2)):o===2&&hv(n,e,t,i,r,s):aa(ss(n),e,t,i,r,s,1);break}}}function lv(n){let e=n.prev,t=n,i=n.next;if(Nt(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),f=Math.min(a,l,c),h=Math.max(r,s,o),p=Math.max(a,l,c),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=p&&Xo(r,a,s,l,o,c,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function cv(n,e,t,i){let r=n.prev,s=n,o=n.next;if(Nt(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,f=s.y,h=o.y,p=Math.min(a,l,c),g=Math.min(u,f,h),x=Math.max(a,l,c),m=Math.max(u,f,h),d=jh(p,g,e,t,i),v=jh(x,m,e,t,i),M=n.prevZ,_=n.nextZ;for(;M&&M.z>=d&&_&&_.z<=v;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&Xo(a,u,l,f,c,h,M.x,M.y)&&Nt(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&Xo(a,u,l,f,c,h,_.x,_.y)&&Nt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=d;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&Xo(a,u,l,f,c,h,M.x,M.y)&&Nt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&Xo(a,u,l,f,c,h,_.x,_.y)&&Nt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function uv(n,e){let t=n;do{let i=t.prev,r=t.next.next;!to(i,r)&&km(i,t,t.next,r)&&la(i,r)&&la(r,i)&&(e.push(i.i,t.i,r.i),ca(t),ca(t.next),t=n=r),t=t.next}while(t!==n);return ss(t)}function hv(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_v(o,a)){let l=zm(o,a);o=ss(o,o.next),l=ss(l,l.next),aa(o,e,t,i,r,s,0),aa(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function fv(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=Bm(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(vv(c))}r.sort(dv);for(let s=0;s<r.length;s++)t=pv(r[s],t);return t}function dv(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function pv(n,e){let t=mv(n,e);if(!t)return e;let i=zm(t,n);return ss(i,i.next),ss(t,t.next)}function mv(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(to(n,t))return t;do{if(to(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Om(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let f=Math.abs(r-t.y)/(i-t.x);la(t,n)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&gv(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function gv(n,e){return Nt(n.prev,n,e.prev)<0&&Nt(e.next,n,n.next)<0}function xv(n,e,t,i){let r=n;do r.z===0&&(r.z=jh(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,yv(r)}function yv(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function jh(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function vv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Om(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Xo(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Om(n,e,t,i,r,s,o,a)}function _v(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Mv(n,e)&&(la(n,e)&&la(e,n)&&bv(n,e)&&(Nt(n.prev,n,e.prev)||Nt(n,e.prev,e))||to(n,e)&&Nt(n.prev,n,n.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function to(n,e){return n.x===e.x&&n.y===e.y}function km(n,e,t,i){let r=zl(Nt(n,e,t)),s=zl(Nt(n,e,i)),o=zl(Nt(t,i,n)),a=zl(Nt(t,i,e));return!!(r!==s&&o!==a||r===0&&kl(n,t,e)||s===0&&kl(n,i,e)||o===0&&kl(t,n,i)||a===0&&kl(t,e,i))}function kl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function zl(n){return n>0?1:n<0?-1:0}function Mv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&km(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function la(n,e){return Nt(n.prev,n,n.next)<0?Nt(n,e,n.next)>=0&&Nt(n,n.prev,e)>=0:Nt(n,e,n.prev)<0||Nt(n,n.next,e)<0}function bv(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function zm(n,e){let t=Qh(n.i,n.x,n.y),i=Qh(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function kp(n,e,t,i){let r=Qh(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ca(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Qh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sv(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var ef=class{static triangulate(e,t,i=2){return av(e,t,i)}},no=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];zp(e),Vp(i,e);let o=e.length;t.forEach(zp);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Vp(i,t[l]);let a=ef.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function zp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Vp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var wi=class n extends Mt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,h=t/l,p=[],g=[],x=[],m=[];for(let d=0;d<u;d++){let v=d*h-o;for(let M=0;M<c;M++){let _=M*f-s;g.push(_,-v,0),x.push(0,0,1),m.push(M/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<a;v++){let M=v+c*d,_=v+c*(d+1),y=v+1+c*(d+1),b=v+1+c*d;p.push(M,_,b),p.push(_,y,b)}this.setIndex(p),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var io=class n extends Mt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new D,h=new D,p=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){let v=[],M=d/i,_=0;d===0&&o===0?_=.5/t:d===i&&l===Math.PI&&(_=-.5/t);for(let y=0;y<=t;y++){let b=y/t;f.x=-e*Math.cos(r+b*s)*Math.sin(o+M*a),f.y=e*Math.cos(o+M*a),f.z=e*Math.sin(r+b*s)*Math.sin(o+M*a),g.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),m.push(b+_,1-M),v.push(c++)}u.push(v)}for(let d=0;d<i;d++)for(let v=0;v<t;v++){let M=u[d][v+1],_=u[d][v],y=u[d+1][v],b=u[d+1][v+1];(d!==0||o>0)&&p.push(M,_,b),(d!==i-1||l<Math.PI)&&p.push(_,y,b)}this.setIndex(p),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ua=class extends ir{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_f,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ro=class extends ir{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ic=class extends ir{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function wv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var os=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rc=class extends os{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qh,endingEnd:qh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yh:s=e,a=2*t-i;break;case Zh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Yh:o=e,l=2*i-t;break;case Zh:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(i-t)/(r-t),x=g*g,m=x*g,d=-h*m+2*h*x-h*g,v=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,M=(-1-p)*m+(1.5+p)*x+.5*g,_=p*m-p*x;for(let y=0;y!==a;++y)s[y]=d*o[u+y]+v*o[c+y]+M*o[l+y]+_*o[f+y];return s}},sc=class extends os{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),f=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*f+o[l+h]*u;return s}},oc=class extends os{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ii=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vl(t,this.TimeBufferType),this.values=Vl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Vl(e.times,Array),values:Vl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Yo:t=this.InterpolantFactoryMethodDiscrete;break;case Zl:t=this.InterpolantFactoryMethodLinear;break;case Wl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yo;case this.InterpolantFactoryMethodLinear:return Zl;case this.InterpolantFactoryMethodSmooth:return Wl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&wv(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Wl,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*i,h=f-i,p=f+i;for(let g=0;g!==i;++g){let x=t[f+g];if(x!==t[h+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,h=o*i;for(let p=0;p!==i;++p)t[h+p]=t[f+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Zl;var Lr=class extends ii{constructor(e,t,i){super(e,t,i)}};Lr.prototype.ValueTypeName="bool";Lr.prototype.ValueBufferType=Array;Lr.prototype.DefaultInterpolation=Yo;Lr.prototype.InterpolantFactoryMethodLinear=void 0;Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var ac=class extends ii{constructor(e,t,i,r){super(e,t,i,r)}};ac.prototype.ValueTypeName="color";var lc=class extends ii{constructor(e,t,i,r){super(e,t,i,r)}};lc.prototype.ValueTypeName="number";var cc=class extends os{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Cn.slerpFlat(s,0,o,c-a,o,c,l);return s}},ha=class extends ii{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new cc(this.times,this.values,this.getValueSize(),e)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;var Dr=class extends ii{constructor(e,t,i){super(e,t,i)}};Dr.prototype.ValueTypeName="string";Dr.prototype.ValueBufferType=Array;Dr.prototype.DefaultInterpolation=Yo;Dr.prototype.InterpolantFactoryMethodLinear=void 0;Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends ii{constructor(e,t,i,r){super(e,t,i,r)}};uc.prototype.ValueTypeName="vector";var hc=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Vm=new hc,fc=class{constructor(e){this.manager=e!==void 0?e:Vm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};fc.DEFAULT_MATERIAL_NAME="__DEFAULT";var fa=class extends ln{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},da=class extends fa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Gh=new Ue,Hp=new D,Gp=new D,tf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=Ai,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Hp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hp),Gp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gp),t.updateMatrixWorld(),Gh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Gh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ti=class extends ea{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nf=class extends tf{constructor(){super(new Ti(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pa=class extends fa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new nf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var dc=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Af="\\[\\]\\.:\\/",Tv=new RegExp("["+Af+"]","g"),Ef="[^"+Af+"]",Av="[^"+Af.replace("\\.","")+"]",Ev=/((?:WC+[\/:])*)/.source.replace("WC",Ef),Cv=/(WCOD+)?/.source.replace("WCOD",Av),Rv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ef),Iv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ef),Pv=new RegExp("^"+Ev+Cv+Rv+Iv+"$"),Lv=["material","materials","bones","map"],rf=class{constructor(e,t,i){let r=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tv,"")}static parseTrackName(e){let t=Pv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Lv.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=rf;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fw=new Float32Array(1);var Wp=new Ue,ma=class{constructor(e,t,i=0,r=1/0){this.ray=new Er(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Ks,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Wp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wp),this}intersectObject(e,t=!0,i=[]){return sf(e,this,i,t),i.sort(Xp),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)sf(e[r],this,i,t);return i.sort(Xp),i}};function Xp(n,e){return n.distance-e.distance}function sf(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)sf(s[o],e,t,!0)}}var qp=new D,Hl=new D,zs=new D,Vs=new D,Wh=new D,Dv=new D,Uv=new D,Un=class{constructor(e=new D,t=new D){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){qp.subVectors(e,this.start),Hl.subVectors(this.end,this.start);let i=Hl.dot(Hl),s=Hl.dot(qp)/i;return t&&(s=et(s,0,1)),s}closestPointToPoint(e,t,i){let r=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=Dv,i=Uv){let r=10000000000000001e-32,s,o,a=this.start,l=e.start,c=this.end,u=e.end;zs.subVectors(c,a),Vs.subVectors(u,l),Wh.subVectors(a,l);let f=zs.dot(zs),h=Vs.dot(Vs),p=Vs.dot(Wh);if(f<=r&&h<=r)return t.copy(a),i.copy(l),t.sub(i),t.dot(t);if(f<=r)s=0,o=p/h,o=et(o,0,1);else{let g=zs.dot(Wh);if(h<=r)o=0,s=et(-g/f,0,1);else{let x=zs.dot(Vs),m=f*h-x*x;m!==0?s=et((x*p-g*h)/m,0,1):s=0,o=(x*s+p)/h,o<0?(o=0,s=et(-g/f,0,1)):o>1&&(o=1,s=et((x-g)/f,0,1))}}return t.copy(a).add(zs.multiplyScalar(s)),i.copy(l).add(Vs.multiplyScalar(o)),t.sub(i),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var ga=class extends Pr{constructor(e=10,t=10,i=4473924,r=8947848){i=new Ne(i),r=new Ne(r);let s=t/2,o=e/t,a=e/2,l=[],c=[];for(let h=0,p=0,g=-a;h<=t;h++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);let x=h===s?i:r;x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3}let u=new Mt;u.setAttribute("position",new xt(l,3)),u.setAttribute("color",new xt(c,3));let f=new Fi({vertexColors:!0,toneMapped:!1});super(u,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var xa=class extends Pr{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new Mt;s.setIndex(new ut(i,1)),s.setAttribute("position",new xt(r,3)),super(s,new Fi({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}};var Yp=new D,Gl,Xh,ya=class extends ln{constructor(e=new D(0,0,1),t=new D(0,0,0),i=1,r=16776960,s=i*.2,o=s*.2){super(),this.type="ArrowHelper",Gl===void 0&&(Gl=new Mt,Gl.setAttribute("position",new xt([0,0,0,0,1,0],3)),Xh=new eo(.5,1,5,1),Xh.translate(0,-.5,0)),this.position.copy(t),this.line=new ra(Gl,new Fi({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new pt(Xh,new Cr({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(i,s,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Yp.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Yp,t)}}setLength(e,t=e*.2,i=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(i,t,i),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},va=class extends Pr{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new Mt;r.setAttribute("position",new xt(t,3)),r.setAttribute("color",new xt(i,3));let s=new Fi({vertexColors:!0,toneMapped:!1});super(r,s),this.type="AxesHelper"}setColors(e,t,i){let r=new Ne,s=this.geometry.attributes.color.array;return r.set(e),r.toArray(s,0),r.toArray(s,3),r.set(t),r.toArray(s,6),r.toArray(s,9),r.set(i),r.toArray(s,12),r.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function Cf(n,e,t,i){let r=Nv(i);switch(t){case gf:return n*e;case yf:return n*e/r.components*r.byteLength;case ba:return n*e/r.components*r.byteLength;case vf:return n*e*2/r.components*r.byteLength;case Ic:return n*e*2/r.components*r.byteLength;case xf:return n*e*3/r.components*r.byteLength;case Wn:return n*e*4/r.components*r.byteLength;case Pc:return n*e*4/r.components*r.byteLength;case Sa:case wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ta:case Aa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dc:case Nc:return Math.max(n,16)*Math.max(e,8)/4;case Lc:case Uc:return Math.max(n,8)*Math.max(e,8)/2;case Fc:case Bc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case qc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case $c:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Kc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case jc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Qc:case eu:case tu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case nu:case iu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ru:case su:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nv(n){switch(n){case Ai:case ff:return{byteLength:1,components:1};case so:case df:case oo:return{byteLength:2,components:1};case Cc:case Rc:return{byteLength:2,components:4};case or:case Ec:case fi:return{byteLength:4,components:1};case pf:case mf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function hg(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Fv(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<f.length;p++){let g=f[h],x=f[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,f[h]=x)}f.length=h+1;for(let p=0,g=f.length;p<g;p++){let x=f[p];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Bv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ov=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,kv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Wv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,qv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,$v=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Kv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Qv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,n_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,i_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,r_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,s_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,o_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,a_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,l_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,c_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d_="gl_FragColor = linearToOutputTexel( gl_FragColor );",p_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,g_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,x_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,y_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,__=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,b_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,T_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,R_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,I_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,N_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,F_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,B_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,O_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,z_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,X_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,q_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Y_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,K_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Q_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,tM=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,nM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sM=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,oM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,aM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hM=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,fM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,vM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,_M=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,MM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,bM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,SM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,wM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,TM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,AM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,EM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,CM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,RM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,IM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,PM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,LM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,DM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,UM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,NM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,FM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,BM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,VM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,GM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,WM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,XM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,qM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,YM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,JM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$M=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,KM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,QM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,tb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ib=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,rb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ob=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ab=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ub=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,hb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,db=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,rt={alphahash_fragment:Bv,alphahash_pars_fragment:Ov,alphamap_fragment:kv,alphamap_pars_fragment:zv,alphatest_fragment:Vv,alphatest_pars_fragment:Hv,aomap_fragment:Gv,aomap_pars_fragment:Wv,batching_pars_vertex:Xv,batching_vertex:qv,begin_vertex:Yv,beginnormal_vertex:Zv,bsdfs:Jv,iridescence_fragment:$v,bumpmap_pars_fragment:Kv,clipping_planes_fragment:jv,clipping_planes_pars_fragment:Qv,clipping_planes_pars_vertex:e_,clipping_planes_vertex:t_,color_fragment:n_,color_pars_fragment:i_,color_pars_vertex:r_,color_vertex:s_,common:o_,cube_uv_reflection_fragment:a_,defaultnormal_vertex:l_,displacementmap_pars_vertex:c_,displacementmap_vertex:u_,emissivemap_fragment:h_,emissivemap_pars_fragment:f_,colorspace_fragment:d_,colorspace_pars_fragment:p_,envmap_fragment:m_,envmap_common_pars_fragment:g_,envmap_pars_fragment:x_,envmap_pars_vertex:y_,envmap_physical_pars_fragment:R_,envmap_vertex:v_,fog_vertex:__,fog_pars_vertex:M_,fog_fragment:b_,fog_pars_fragment:S_,gradientmap_pars_fragment:w_,lightmap_pars_fragment:T_,lights_lambert_fragment:A_,lights_lambert_pars_fragment:E_,lights_pars_begin:C_,lights_toon_fragment:I_,lights_toon_pars_fragment:P_,lights_phong_fragment:L_,lights_phong_pars_fragment:D_,lights_physical_fragment:U_,lights_physical_pars_fragment:N_,lights_fragment_begin:F_,lights_fragment_maps:B_,lights_fragment_end:O_,logdepthbuf_fragment:k_,logdepthbuf_pars_fragment:z_,logdepthbuf_pars_vertex:V_,logdepthbuf_vertex:H_,map_fragment:G_,map_pars_fragment:W_,map_particle_fragment:X_,map_particle_pars_fragment:q_,metalnessmap_fragment:Y_,metalnessmap_pars_fragment:Z_,morphinstance_vertex:J_,morphcolor_vertex:$_,morphnormal_vertex:K_,morphtarget_pars_vertex:j_,morphtarget_vertex:Q_,normal_fragment_begin:eM,normal_fragment_maps:tM,normal_pars_fragment:nM,normal_pars_vertex:iM,normal_vertex:rM,normalmap_pars_fragment:sM,clearcoat_normal_fragment_begin:oM,clearcoat_normal_fragment_maps:aM,clearcoat_pars_fragment:lM,iridescence_pars_fragment:cM,opaque_fragment:uM,packing:hM,premultiplied_alpha_fragment:fM,project_vertex:dM,dithering_fragment:pM,dithering_pars_fragment:mM,roughnessmap_fragment:gM,roughnessmap_pars_fragment:xM,shadowmap_pars_fragment:yM,shadowmap_pars_vertex:vM,shadowmap_vertex:_M,shadowmask_pars_fragment:MM,skinbase_vertex:bM,skinning_pars_vertex:SM,skinning_vertex:wM,skinnormal_vertex:TM,specularmap_fragment:AM,specularmap_pars_fragment:EM,tonemapping_fragment:CM,tonemapping_pars_fragment:RM,transmission_fragment:IM,transmission_pars_fragment:PM,uv_pars_fragment:LM,uv_pars_vertex:DM,uv_vertex:UM,worldpos_vertex:NM,background_vert:FM,background_frag:BM,backgroundCube_vert:OM,backgroundCube_frag:kM,cube_vert:zM,cube_frag:VM,depth_vert:HM,depth_frag:GM,distanceRGBA_vert:WM,distanceRGBA_frag:XM,equirect_vert:qM,equirect_frag:YM,linedashed_vert:ZM,linedashed_frag:JM,meshbasic_vert:$M,meshbasic_frag:KM,meshlambert_vert:jM,meshlambert_frag:QM,meshmatcap_vert:eb,meshmatcap_frag:tb,meshnormal_vert:nb,meshnormal_frag:ib,meshphong_vert:rb,meshphong_frag:sb,meshphysical_vert:ob,meshphysical_frag:ab,meshtoon_vert:lb,meshtoon_frag:cb,points_vert:ub,points_frag:hb,shadow_vert:fb,shadow_frag:db,sprite_vert:pb,sprite_frag:mb},ye={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Oi={basic:{uniforms:Rn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Rn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ne(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Rn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Rn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Rn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Ne(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Rn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Rn([ye.points,ye.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Rn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Rn([ye.common,ye.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Rn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Rn([ye.sprite,ye.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:Rn([ye.common,ye.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:Rn([ye.lights,ye.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Oi.physical={uniforms:Rn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var ou={r:0,b:0,g:0},us=new ni,gb=new Ue;function xb(n,e,t,i,r,s,o){let a=new Ne(0),l=s===!0?0:1,c,u,f=null,h=0,p=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function x(M){let _=!1,y=g(M);y===null?d(a,l):y&&y.isColor&&(d(y,1),_=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,_){let y=g(_);y&&(y.isCubeTexture||y.mapping===_a)?(u===void 0&&(u=new pt(new Rr(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:cs(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),us.copy(_.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(gb.makeRotationFromEuler(us)),u.material.toneMapped=ot.getTransfer(y.colorSpace)!==vt,(f!==y||h!==y.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,f=y,h=y.version,p=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new pt(new wi(2,2),new xn({name:"BackgroundMaterial",uniforms:cs(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ot.getTransfer(y.colorSpace)!==vt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||h!==y.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=y,h=y.version,p=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function d(M,_){M.getRGB(ou,Tf(n)),i.buffers.color.setClear(ou.r,ou.g,ou.b,_,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),l=_,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,d(a,l)},render:x,addToRenderList:m,dispose:v}}function yb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,o=!1;function a(S,E,R,C,P){let N=!1,B=f(C,R,E);s!==B&&(s=B,c(s.object)),N=p(S,C,R,P),N&&g(S,C,R,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,_(S,E,R,C),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function f(S,E,R){let C=R.wireframe===!0,P=i[S.id];P===void 0&&(P={},i[S.id]=P);let N=P[E.id];N===void 0&&(N={},P[E.id]=N);let B=N[C];return B===void 0&&(B=h(l()),N[C]=B),B}function h(S){let E=[],R=[],C=[];for(let P=0;P<t;P++)E[P]=0,R[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:R,attributeDivisors:C,object:S,attributes:{},index:null}}function p(S,E,R,C){let P=s.attributes,N=E.attributes,B=0,z=R.getAttributes();for(let O in z)if(z[O].location>=0){let ee=P[O],V=N[O];if(V===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(V=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(V=S.instanceColor)),ee===void 0||ee.attribute!==V||V&&ee.data!==V.data)return!0;B++}return s.attributesNum!==B||s.index!==C}function g(S,E,R,C){let P={},N=E.attributes,B=0,z=R.getAttributes();for(let O in z)if(z[O].location>=0){let ee=N[O];ee===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(ee=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(ee=S.instanceColor));let V={};V.attribute=ee,ee&&ee.data&&(V.data=ee.data),P[O]=V,B++}s.attributes=P,s.attributesNum=B,s.index=C}function x(){let S=s.newAttributes;for(let E=0,R=S.length;E<R;E++)S[E]=0}function m(S){d(S,0)}function d(S,E){let R=s.newAttributes,C=s.enabledAttributes,P=s.attributeDivisors;R[S]=1,C[S]===0&&(n.enableVertexAttribArray(S),C[S]=1),P[S]!==E&&(n.vertexAttribDivisor(S,E),P[S]=E)}function v(){let S=s.newAttributes,E=s.enabledAttributes;for(let R=0,C=E.length;R<C;R++)E[R]!==S[R]&&(n.disableVertexAttribArray(R),E[R]=0)}function M(S,E,R,C,P,N,B){B===!0?n.vertexAttribIPointer(S,E,R,P,N):n.vertexAttribPointer(S,E,R,C,P,N)}function _(S,E,R,C){x();let P=C.attributes,N=R.getAttributes(),B=E.defaultAttributeValues;for(let z in N){let O=N[z];if(O.location>=0){let J=P[z];if(J===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(J=S.instanceColor)),J!==void 0){let ee=J.normalized,V=J.itemSize,te=e.get(J);if(te===void 0)continue;let fe=te.buffer,me=te.type,re=te.bytesPerElement,W=me===n.INT||me===n.UNSIGNED_INT||J.gpuType===Ec;if(J.isInterleavedBufferAttribute){let G=J.data,$=G.stride,K=J.offset;if(G.isInstancedInterleavedBuffer){for(let oe=0;oe<O.locationSize;oe++)d(O.location+oe,G.meshPerAttribute);S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let oe=0;oe<O.locationSize;oe++)m(O.location+oe);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let oe=0;oe<O.locationSize;oe++)M(O.location+oe,V/O.locationSize,me,ee,$*re,(K+V/O.locationSize*oe)*re,W)}else{if(J.isInstancedBufferAttribute){for(let G=0;G<O.locationSize;G++)d(O.location+G,J.meshPerAttribute);S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let G=0;G<O.locationSize;G++)m(O.location+G);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let G=0;G<O.locationSize;G++)M(O.location+G,V/O.locationSize,me,ee,V*re,V/O.locationSize*G*re,W)}}else if(B!==void 0){let ee=B[z];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(O.location,ee);break;case 3:n.vertexAttrib3fv(O.location,ee);break;case 4:n.vertexAttrib4fv(O.location,ee);break;default:n.vertexAttrib1fv(O.location,ee)}}}}v()}function y(){A();for(let S in i){let E=i[S];for(let R in E){let C=E[R];for(let P in C)u(C[P].object),delete C[P];delete E[R]}delete i[S]}}function b(S){if(i[S.id]===void 0)return;let E=i[S.id];for(let R in E){let C=E[R];for(let P in C)u(C[P].object),delete C[P];delete E[R]}delete i[S.id]}function T(S){for(let E in i){let R=i[E];if(R[S.id]===void 0)continue;let C=R[S.id];for(let P in C)u(C[P].object),delete C[P];delete R[S.id]}}function A(){w(),o=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function vb(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=u[g];t.update(p,i,1)}function l(c,u,f,h){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x]*h[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function _b(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==Wn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===oo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Ai&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==fi&&!A)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=g>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:y,maxSamples:b}}function Mb(n){let e=this,t=null,i=0,r=!1,s=!1,o=new mn,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||i!==0||r;return r=h,i=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{let v=s?0:i,M=v*4,_=d.clippingState||null;l.value=_,_=u(g,h,M,p);for(let y=0;y!==M;++y)_[y]=t[y];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,p,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=p+x*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let M=0,_=p;M!==x;++M,_+=4)o.copy(f[M]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function bb(n){let e=new WeakMap;function t(o,a){return a===wc?o.mapping=as:a===Tc&&(o.mapping=ls),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===wc||a===Tc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ql(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var ho=4,Hm=[.125,.215,.35,.446,.526,.582],ds=20,Rf=new Ti,Gm=new Ne,If=null,Pf=0,Lf=0,Df=!1,fs=(1+Math.sqrt(5))/2,uo=1/fs,Wm=[new D(-fs,uo,0),new D(fs,uo,0),new D(-uo,0,fs),new D(uo,0,fs),new D(0,fs,-uo),new D(0,fs,uo),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Sb=new D,cu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=Sb}=s;If=this._renderer.getRenderTarget(),Pf=this._renderer.getActiveCubeFace(),Lf=this._renderer.getActiveMipmapLevel(),Df=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ym(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(If,Pf,Lf),this._renderer.xr.enabled=Df,e.scissorTest=!1,au(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===as||e.mapping===ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),If=this._renderer.getRenderTarget(),Pf=this._renderer.getActiveCubeFace(),Lf=this._renderer.getActiveMipmapLevel(),Df=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:bi,minFilter:bi,generateMipmaps:!1,type:oo,format:Wn,colorSpace:is,depthBuffer:!1},r=Xm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xm(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wb(s)),this._blurMaterial=Tb(s,e,t)}return r}_compileMaterial(e){let t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,Rf)}_sceneToCubeUV(e,t,i,r,s){let l=new pn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(Gm),f.toneMapping=sr,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let x=new Cr({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),m=new pt(new Rr,x),d=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,d=!0):(x.color.copy(Gm),d=!0);for(let M=0;M<6;M++){let _=M%3;_===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[M],s.y,s.z)):_===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[M]));let y=this._cubeSize;au(r,_*y,M>2?y:0,y,y),f.setRenderTarget(r),d&&f.render(m,l),f.render(e,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=h,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===as||e.mapping===ls;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ym()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qm());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new pt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;au(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Rf)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Wm[(r-s-1)%Wm.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new pt(this._lodPlanes[r],c),h=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*ds-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):ds;m>ds&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ds}`);let d=[],v=0;for(let T=0;T<ds;++T){let A=T/x,w=Math.exp(-A*A/2);d.push(w),T===0?v+=w:T<m&&(v+=2*w)}for(let T=0;T<d.length;T++)d[T]=d[T]/v;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=d,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:M}=this;h.dTheta.value=g,h.mipInt.value=M-i;let _=this._sizeLods[r],y=3*_*(r>M-ho?r-M+ho:0),b=4*(this._cubeSize-_);au(t,y,b,3*_,2*_),l.setRenderTarget(t),l.render(f,Rf)}};function wb(n){let e=[],t=[],i=[],r=n,s=n-ho+1+Hm.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>n-ho?l=Hm[o-n+ho-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,g=6,x=3,m=2,d=1,v=new Float32Array(x*g*p),M=new Float32Array(m*g*p),_=new Float32Array(d*g*p);for(let b=0;b<p;b++){let T=b%3*2/3-1,A=b>2?0:-1,w=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];v.set(w,x*g*b),M.set(h,m*g*b);let S=[b,b,b,b,b,b];_.set(S,d*g*b)}let y=new Mt;y.setAttribute("position",new ut(v,x)),y.setAttribute("uv",new ut(M,m)),y.setAttribute("faceIndex",new ut(_,d)),e.push(y),r>ho&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Xm(n,e,t){let i=new di(n,e,t);return i.texture.mapping=_a,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function au(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Tb(n,e,t){let i=new Float32Array(ds),r=new D(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Gf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:rr,depthTest:!1,depthWrite:!1})}function qm(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:rr,depthTest:!1,depthWrite:!1})}function Ym(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rr,depthTest:!1,depthWrite:!1})}function Gf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ab(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===wc||l===Tc,u=l===as||l===ls;if(c||u){let f=e.get(a),h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new cu(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new cu(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Eb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Js("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Cb(n,e,t,i){let r={},s=new WeakMap;function o(f){let h=f.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete r[h.id];let p=s.get(h);p&&(e.remove(p),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function l(f){let h=f.attributes;for(let p in h)e.update(h[p],n.ARRAY_BUFFER)}function c(f){let h=[],p=f.index,g=f.attributes.position,x=0;if(p!==null){let v=p.array;x=p.version;for(let M=0,_=v.length;M<_;M+=3){let y=v[M+0],b=v[M+1],T=v[M+2];h.push(y,b,b,T,T,y)}}else if(g!==void 0){let v=g.array;x=g.version;for(let M=0,_=v.length/3-1;M<_;M+=3){let y=M+0,b=M+1,T=M+2;h.push(y,b,b,T,T,y)}}else return;let m=new(wf(h)?Qo:jo)(h,1);m.version=x;let d=s.get(f);d&&e.remove(d),s.set(f,m)}function u(f){let h=s.get(f);if(h){let p=f.index;p!==null&&h.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function Rb(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,p){n.drawElements(i,p,s,h*o),t.update(p,i,1)}function c(h,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,h*o,g),t.update(p,i,g))}function u(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,h,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,i,1)}function f(h,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<h.length;d++)c(h[d]/o,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,h,0,x,0,g);let d=0;for(let v=0;v<g;v++)d+=p[v]*x[v];t.update(d,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Ib(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Pb(n,e,t){let i=new WeakMap,r=new Rt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==f){let w=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let _=a.attributes.position.count*M,y=1;_>e.maxTextureSize&&(y=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let b=new Float32Array(_*y*4*f),T=new Ko(b,_,y,f);T.type=fi,T.needsUpdate=!0;let A=M*4;for(let S=0;S<f;S++){let E=m[S],R=d[S],C=v[S],P=_*y*4*S;for(let N=0;N<E.count;N++){let B=N*A;p===!0&&(r.fromBufferAttribute(E,N),b[P+B+0]=r.x,b[P+B+1]=r.y,b[P+B+2]=r.z,b[P+B+3]=0),g===!0&&(r.fromBufferAttribute(R,N),b[P+B+4]=r.x,b[P+B+5]=r.y,b[P+B+6]=r.z,b[P+B+7]=0),x===!0&&(r.fromBufferAttribute(C,N),b[P+B+8]=r.x,b[P+B+9]=r.y,b[P+B+10]=r.z,b[P+B+11]=C.itemSize===4?r.w:1)}}h={count:f,texture:T,size:new Je(_,y)},i.set(a,h),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function Lb(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var fg=new Kt,Zm=new rs(1,1),dg=new Ko,pg=new Kl,mg=new ta,Jm=[],$m=[],Km=new Float32Array(16),jm=new Float32Array(9),Qm=new Float32Array(4);function mo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Jm[r];if(s===void 0&&(s=new Float32Array(r),Jm[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function tn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function nn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function hu(n,e){let t=$m[e];t===void 0&&(t=new Int32Array(e),$m[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Db(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ub(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2fv(this.addr,e),nn(t,e)}}function Nb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;n.uniform3fv(this.addr,e),nn(t,e)}}function Fb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4fv(this.addr,e),nn(t,e)}}function Bb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;Qm.set(i),n.uniformMatrix2fv(this.addr,!1,Qm),nn(t,i)}}function Ob(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;jm.set(i),n.uniformMatrix3fv(this.addr,!1,jm),nn(t,i)}}function kb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;Km.set(i),n.uniformMatrix4fv(this.addr,!1,Km),nn(t,i)}}function zb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Vb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2iv(this.addr,e),nn(t,e)}}function Hb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3iv(this.addr,e),nn(t,e)}}function Gb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4iv(this.addr,e),nn(t,e)}}function Wb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Xb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2uiv(this.addr,e),nn(t,e)}}function qb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3uiv(this.addr,e),nn(t,e)}}function Yb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4uiv(this.addr,e),nn(t,e)}}function Zb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Zm.compareFunction=Mf,s=Zm):s=fg,t.setTexture2D(e||s,r)}function Jb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||pg,r)}function $b(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||mg,r)}function Kb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||dg,r)}function jb(n){switch(n){case 5126:return Db;case 35664:return Ub;case 35665:return Nb;case 35666:return Fb;case 35674:return Bb;case 35675:return Ob;case 35676:return kb;case 5124:case 35670:return zb;case 35667:case 35671:return Vb;case 35668:case 35672:return Hb;case 35669:case 35673:return Gb;case 5125:return Wb;case 36294:return Xb;case 36295:return qb;case 36296:return Yb;case 35678:case 36198:case 36298:case 36306:case 35682:return Zb;case 35679:case 36299:case 36307:return Jb;case 35680:case 36300:case 36308:case 36293:return $b;case 36289:case 36303:case 36311:case 36292:return Kb}}function Qb(n,e){n.uniform1fv(this.addr,e)}function eS(n,e){let t=mo(e,this.size,2);n.uniform2fv(this.addr,t)}function tS(n,e){let t=mo(e,this.size,3);n.uniform3fv(this.addr,t)}function nS(n,e){let t=mo(e,this.size,4);n.uniform4fv(this.addr,t)}function iS(n,e){let t=mo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function rS(n,e){let t=mo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function sS(n,e){let t=mo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function oS(n,e){n.uniform1iv(this.addr,e)}function aS(n,e){n.uniform2iv(this.addr,e)}function lS(n,e){n.uniform3iv(this.addr,e)}function cS(n,e){n.uniform4iv(this.addr,e)}function uS(n,e){n.uniform1uiv(this.addr,e)}function hS(n,e){n.uniform2uiv(this.addr,e)}function fS(n,e){n.uniform3uiv(this.addr,e)}function dS(n,e){n.uniform4uiv(this.addr,e)}function pS(n,e,t){let i=this.cache,r=e.length,s=hu(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||fg,s[o])}function mS(n,e,t){let i=this.cache,r=e.length,s=hu(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||pg,s[o])}function gS(n,e,t){let i=this.cache,r=e.length,s=hu(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||mg,s[o])}function xS(n,e,t){let i=this.cache,r=e.length,s=hu(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||dg,s[o])}function yS(n){switch(n){case 5126:return Qb;case 35664:return eS;case 35665:return tS;case 35666:return nS;case 35674:return iS;case 35675:return rS;case 35676:return sS;case 5124:case 35670:return oS;case 35667:case 35671:return aS;case 35668:case 35672:return lS;case 35669:case 35673:return cS;case 5125:return uS;case 36294:return hS;case 36295:return fS;case 36296:return dS;case 35678:case 36198:case 36298:case 36306:case 35682:return pS;case 35679:case 36299:case 36307:return mS;case 35680:case 36300:case 36308:case 36293:return gS;case 36289:case 36303:case 36311:case 36292:return xS}}var Nf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=jb(t.type)}},Ff=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yS(t.type)}},Bf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Uf=/(\w+)(\])?(\[|\.)?/g;function eg(n,e){n.seq.push(e),n.map[e.id]=e}function vS(n,e,t){let i=n.name,r=i.length;for(Uf.lastIndex=0;;){let s=Uf.exec(i),o=Uf.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){eg(t,c===void 0?new Nf(a,n,e):new Ff(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Bf(a),eg(t,f)),t=f}}}var fo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);vS(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function tg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var _S=37297,MS=0;function bS(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var ng=new tt;function SS(n){ot._getMatrix(ng,ot.workingColorSpace,n);let e=`mat3( ${ng.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case Zo:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ig(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+bS(n.getShaderSource(e),a)}else return s}function wS(n,e){let t=SS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function TS(n,e){let t;switch(e){case mm:t="Linear";break;case gm:t="Reinhard";break;case xm:t="Cineon";break;case ym:t="ACESFilmic";break;case _m:t="AgX";break;case Mm:t="Neutral";break;case vm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lu=new D;function AS(){ot.getLuminanceCoefficients(lu);let n=lu.x.toFixed(4),e=lu.y.toFixed(4),t=lu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ES(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function CS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function RS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ea(n){return n!==""}function rg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var IS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Of(n){return n.replace(IS,LS)}var PS=new Map;function LS(n,e){let t=rt[e];if(t===void 0){let i=PS.get(e);if(i!==void 0)t=rt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Of(t)}var DS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function og(n){return n.replace(DS,US)}function US(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ag(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function NS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===af?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===$p?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Bi&&(e="SHADOWMAP_TYPE_VSM"),e}function FS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case as:case ls:e="ENVMAP_TYPE_CUBE";break;case _a:e="ENVMAP_TYPE_CUBE_UV";break}return e}function BS(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ls:e="ENVMAP_MODE_REFRACTION";break}return e}function OS(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Sc:e="ENVMAP_BLENDING_MULTIPLY";break;case dm:e="ENVMAP_BLENDING_MIX";break;case pm:e="ENVMAP_BLENDING_ADD";break}return e}function kS(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function zS(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=NS(t),c=FS(t),u=BS(t),f=OS(t),h=kS(t),p=ES(t),g=CS(s),x=r.createProgram(),m,d,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ea).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ea).join(`
`),d.length>0&&(d+=`
`)):(m=[ag(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),d=[ag(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==sr?"#define TONE_MAPPING":"",t.toneMapping!==sr?rt.tonemapping_pars_fragment:"",t.toneMapping!==sr?TS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,wS("linearToOutputTexel",t.outputColorSpace),AS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ea).join(`
`)),o=Of(o),o=rg(o,t),o=sg(o,t),a=Of(a),a=rg(a,t),a=sg(a,t),o=og(o),a=og(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===bf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=v+m+o,_=v+d+a,y=tg(r,r.VERTEX_SHADER,M),b=tg(r,r.FRAGMENT_SHADER,_);r.attachShader(x,y),r.attachShader(x,b),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function T(E){if(n.debug.checkShaderErrors){let R=r.getProgramInfoLog(x)||"",C=r.getShaderInfoLog(y)||"",P=r.getShaderInfoLog(b)||"",N=R.trim(),B=C.trim(),z=P.trim(),O=!0,J=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,y,b);else{let ee=ig(r,y,"vertex"),V=ig(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+ee+`
`+V)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(B===""||z==="")&&(J=!1);J&&(E.diagnostics={runnable:O,programLog:N,vertexShader:{log:B,prefix:m},fragmentShader:{log:z,prefix:d}})}r.deleteShader(y),r.deleteShader(b),A=new fo(r,x),w=RS(r,x)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(x,_S)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=MS++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=b,this}var VS=0,kf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new zf(e),t.set(e,i)),i}},zf=class{constructor(e){this.id=VS++,this.code=e,this.usedTimes=0}};function HS(n,e,t,i,r,s,o){let a=new Ks,l=new kf,c=new Set,u=[],f=r.logarithmicDepthBuffer,h=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,S,E,R,C){let P=R.fog,N=C.geometry,B=w.isMeshStandardMaterial?R.environment:null,z=(w.isMeshStandardMaterial?t:e).get(w.envMap||B),O=z&&z.mapping===_a?z.image.height:null,J=g[w.type];w.precision!==null&&(p=r.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let ee=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,V=ee!==void 0?ee.length:0,te=0;N.morphAttributes.position!==void 0&&(te=1),N.morphAttributes.normal!==void 0&&(te=2),N.morphAttributes.color!==void 0&&(te=3);let fe,me,re,W;if(J){let gt=Oi[J];fe=gt.vertexShader,me=gt.fragmentShader}else fe=w.vertexShader,me=w.fragmentShader,l.update(w),re=l.getVertexShaderID(w),W=l.getFragmentShaderID(w);let G=n.getRenderTarget(),$=n.state.buffers.depth.getReversed(),K=C.isInstancedMesh===!0,oe=C.isBatchedMesh===!0,Fe=!!w.map,it=!!w.matcap,F=!!z,qe=!!w.aoMap,Ie=!!w.lightMap,be=!!w.bumpMap,xe=!!w.normalMap,Qe=!!w.displacementMap,Te=!!w.emissiveMap,Xe=!!w.metalnessMap,ct=!!w.roughnessMap,Tt=w.anisotropy>0,U=w.clearcoat>0,I=w.dispersion>0,q=w.iridescence>0,Q=w.sheen>0,ie=w.transmission>0,j=Tt&&!!w.anisotropyMap,ze=U&&!!w.clearcoatMap,pe=U&&!!w.clearcoatNormalMap,Be=U&&!!w.clearcoatRoughnessMap,Oe=q&&!!w.iridescenceMap,ue=q&&!!w.iridescenceThicknessMap,Me=Q&&!!w.sheenColorMap,Ze=Q&&!!w.sheenRoughnessMap,ke=!!w.specularMap,ve=!!w.specularColorMap,nt=!!w.specularIntensityMap,k=ie&&!!w.transmissionMap,he=ie&&!!w.thicknessMap,ge=!!w.gradientMap,Ce=!!w.alphaMap,le=w.alphaTest>0,ne=!!w.alphaHash,De=!!w.extensions,je=sr;w.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(je=n.toneMapping);let At={shaderID:J,shaderType:w.type,shaderName:w.name,vertexShader:fe,fragmentShader:me,defines:w.defines,customVertexShaderID:re,customFragmentShaderID:W,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:oe,batchingColor:oe&&C._colorsTexture!==null,instancing:K,instancingColor:K&&C.instanceColor!==null,instancingMorph:K&&C.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:G===null?n.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:is,alphaToCoverage:!!w.alphaToCoverage,map:Fe,matcap:it,envMap:F,envMapMode:F&&z.mapping,envMapCubeUVHeight:O,aoMap:qe,lightMap:Ie,bumpMap:be,normalMap:xe,displacementMap:h&&Qe,emissiveMap:Te,normalMapObjectSpace:xe&&w.normalMapType===Tm,normalMapTangentSpace:xe&&w.normalMapType===_f,metalnessMap:Xe,roughnessMap:ct,anisotropy:Tt,anisotropyMap:j,clearcoat:U,clearcoatMap:ze,clearcoatNormalMap:pe,clearcoatRoughnessMap:Be,dispersion:I,iridescence:q,iridescenceMap:Oe,iridescenceThicknessMap:ue,sheen:Q,sheenColorMap:Me,sheenRoughnessMap:Ze,specularMap:ke,specularColorMap:ve,specularIntensityMap:nt,transmission:ie,transmissionMap:k,thicknessMap:he,gradientMap:ge,opaque:w.transparent===!1&&w.blending===ts&&w.alphaToCoverage===!1,alphaMap:Ce,alphaTest:le,alphaHash:ne,combine:w.combine,mapUv:Fe&&x(w.map.channel),aoMapUv:qe&&x(w.aoMap.channel),lightMapUv:Ie&&x(w.lightMap.channel),bumpMapUv:be&&x(w.bumpMap.channel),normalMapUv:xe&&x(w.normalMap.channel),displacementMapUv:Qe&&x(w.displacementMap.channel),emissiveMapUv:Te&&x(w.emissiveMap.channel),metalnessMapUv:Xe&&x(w.metalnessMap.channel),roughnessMapUv:ct&&x(w.roughnessMap.channel),anisotropyMapUv:j&&x(w.anisotropyMap.channel),clearcoatMapUv:ze&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:pe&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Be&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&x(w.sheenRoughnessMap.channel),specularMapUv:ke&&x(w.specularMap.channel),specularColorMapUv:ve&&x(w.specularColorMap.channel),specularIntensityMapUv:nt&&x(w.specularIntensityMap.channel),transmissionMapUv:k&&x(w.transmissionMap.channel),thicknessMapUv:he&&x(w.thicknessMap.channel),alphaMapUv:Ce&&x(w.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(xe||Tt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(Fe||Ce),fog:!!P,useFog:w.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:$,skinning:C.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:te,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:je,decodeVideoTexture:Fe&&w.map.isVideoTexture===!0&&ot.getTransfer(w.map.colorSpace)===vt,decodeVideoTextureEmissive:Te&&w.emissiveMap.isVideoTexture===!0&&ot.getTransfer(w.emissiveMap.colorSpace)===vt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===kt,flipSided:w.side===yn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:De&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&w.extensions.multiDraw===!0||oe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return At.vertexUv1s=c.has(1),At.vertexUv2s=c.has(2),At.vertexUv3s=c.has(3),c.clear(),At}function d(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let E in w.defines)S.push(E),S.push(w.defines[E]);return w.isRawShaderMaterial===!1&&(v(S,w),M(S,w),S.push(n.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function v(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function M(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){let S=g[w.type],E;if(S){let R=Oi[S];E=Fm.clone(R.uniforms)}else E=w.uniforms;return E}function y(w,S){let E;for(let R=0,C=u.length;R<C;R++){let P=u[R];if(P.cacheKey===S){E=P,++E.usedTimes;break}}return E===void 0&&(E=new zS(n,S,w,s),u.push(E)),E}function b(w){if(--w.usedTimes===0){let S=u.indexOf(w);u[S]=u[u.length-1],u.pop(),w.destroy()}}function T(w){l.remove(w)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:y,releaseProgram:b,releaseShaderCache:T,programs:u,dispose:A}}function GS(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function WS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function lg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function cg(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,h,p,g,x,m){let d=n[e];return d===void 0?(d={id:f.id,object:f,geometry:h,material:p,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[e]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=p,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=x,d.group=m),e++,d}function a(f,h,p,g,x,m){let d=o(f,h,p,g,x,m);p.transmission>0?i.push(d):p.transparent===!0?r.push(d):t.push(d)}function l(f,h,p,g,x,m){let d=o(f,h,p,g,x,m);p.transmission>0?i.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function c(f,h){t.length>1&&t.sort(f||WS),i.length>1&&i.sort(h||lg),r.length>1&&r.sort(h||lg)}function u(){for(let f=e,h=n.length;f<h;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function XS(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new cg,n.set(i,[o])):r>=s.length?(o=new cg,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function qS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ne};break;case"SpotLight":t={position:new D,direction:new D,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function YS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ZS=0;function JS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $S(n){let e=new qS,t=YS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let r=new D,s=new Ue,o=new Ue;function a(c){let u=0,f=0,h=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,v=0,M=0,_=0,y=0,b=0,T=0;c.sort(JS);for(let w=0,S=c.length;w<S;w++){let E=c[w],R=E.color,C=E.intensity,P=E.distance,N=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=R.r*C,f+=R.g*C,h+=R.b*C;else if(E.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(E.sh.coefficients[B],C);T++}else if(E.isDirectionalLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let z=E.shadow,O=t.get(E);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,i.directionalShadow[p]=O,i.directionalShadowMap[p]=N,i.directionalShadowMatrix[p]=E.shadow.matrix,v++}i.directional[p]=B,p++}else if(E.isSpotLight){let B=e.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(R).multiplyScalar(C),B.distance=P,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,i.spot[x]=B;let z=E.shadow;if(E.map&&(i.spotLightMap[y]=E.map,y++,z.updateMatrices(E),E.castShadow&&b++),i.spotLightMatrix[x]=z.matrix,E.castShadow){let O=t.get(E);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,i.spotShadow[x]=O,i.spotShadowMap[x]=N,_++}x++}else if(E.isRectAreaLight){let B=e.get(E);B.color.copy(R).multiplyScalar(C),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),i.rectArea[m]=B,m++}else if(E.isPointLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){let z=E.shadow,O=t.get(E);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,O.shadowCameraNear=z.camera.near,O.shadowCameraFar=z.camera.far,i.pointShadow[g]=O,i.pointShadowMap[g]=N,i.pointShadowMatrix[g]=E.shadow.matrix,M++}i.point[g]=B,g++}else if(E.isHemisphereLight){let B=e.get(E);B.skyColor.copy(E.color).multiplyScalar(C),B.groundColor.copy(E.groundColor).multiplyScalar(C),i.hemi[d]=B,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let A=i.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==d||A.numDirectionalShadows!==v||A.numPointShadows!==M||A.numSpotShadows!==_||A.numSpotMaps!==y||A.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+y-b,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=T,A.directionalLength=p,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=d,A.numDirectionalShadows=v,A.numPointShadows=M,A.numSpotShadows=_,A.numSpotMaps=y,A.numLightProbes=T,i.version=ZS++)}function l(c,u){let f=0,h=0,p=0,g=0,x=0,m=u.matrixWorldInverse;for(let d=0,v=c.length;d<v;d++){let M=c[d];if(M.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),f++}else if(M.isSpotLight){let _=i.spot[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let _=i.point[h];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),h++}else if(M.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function ug(n){let e=new $S(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function KS(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new ug(n),e.set(r,[a])):s>=o.length?(a=new ug(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var jS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,QS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function e1(n,e,t){let i=new Ir,r=new Je,s=new Je,o=new Rt,a=new ro({depthPacking:wm}),l=new ic,c={},u=t.maxTextureSize,f={[Hn]:yn,[yn]:Hn,[kt]:kt},h=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:jS,fragmentShader:QS}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new Mt;g.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new pt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=af;let d=this.type;this.render=function(b,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let w=n.getRenderTarget(),S=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),R=n.state;R.setBlending(rr),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let C=d!==Bi&&this.type===Bi,P=d===Bi&&this.type!==Bi;for(let N=0,B=b.length;N<B;N++){let z=b[N],O=z.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let J=O.getFrameExtents();if(r.multiply(J),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/J.x),r.x=s.x*J.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/J.y),r.y=s.y*J.y,O.mapSize.y=s.y)),O.map===null||C===!0||P===!0){let V=this.type!==Bi?{minFilter:Gn,magFilter:Gn}:{};O.map!==null&&O.map.dispose(),O.map=new di(r.x,r.y,V),O.map.texture.name=z.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let ee=O.getViewportCount();for(let V=0;V<ee;V++){let te=O.getViewport(V);o.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),R.viewport(o),O.updateMatrices(z,V),i=O.getFrustum(),_(T,A,O.camera,z,this.type)}O.isPointLightShadow!==!0&&this.type===Bi&&v(O,A),O.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(w,S,E)};function v(b,T){let A=e.update(x);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new di(r.x,r.y)),h.uniforms.shadow_pass.value=b.map.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(T,null,A,h,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(T,null,A,p,x,null)}function M(b,T,A,w){let S=null,E=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(E!==void 0)S=E;else if(S=A.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let R=S.uuid,C=T.uuid,P=c[R];P===void 0&&(P={},c[R]=P);let N=P[C];N===void 0&&(N=S.clone(),P[C]=N,T.addEventListener("dispose",y)),S=N}if(S.visible=T.visible,S.wireframe=T.wireframe,w===Bi?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:f[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let R=n.properties.get(S);R.light=A}return S}function _(b,T,A,w,S){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===Bi)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let C=e.update(b),P=b.material;if(Array.isArray(P)){let N=C.groups;for(let B=0,z=N.length;B<z;B++){let O=N[B],J=P[O.materialIndex];if(J&&J.visible){let ee=M(b,J,w,S);b.onBeforeShadow(n,b,T,A,C,ee,O),n.renderBufferDirect(A,null,C,ee,b,O),b.onAfterShadow(n,b,T,A,C,ee,O)}}}else if(P.visible){let N=M(b,P,w,S);b.onBeforeShadow(n,b,T,A,C,N,null),n.renderBufferDirect(A,null,C,N,b,null),b.onAfterShadow(n,b,T,A,C,N,null)}}let R=b.children;for(let C=0,P=R.length;C<P;C++)_(R[C],T,A,w,S)}function y(b){b.target.removeEventListener("dispose",y);for(let A in c){let w=c[A],S=b.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var t1={[gc]:xc,[yc]:Mc,[vc]:bc,[ns]:_c,[xc]:gc,[Mc]:yc,[bc]:vc,[_c]:ns};function n1(n,e){function t(){let k=!1,he=new Rt,ge=null,Ce=new Rt(0,0,0,0);return{setMask:function(le){ge!==le&&!k&&(n.colorMask(le,le,le,le),ge=le)},setLocked:function(le){k=le},setClear:function(le,ne,De,je,At){At===!0&&(le*=je,ne*=je,De*=je),he.set(le,ne,De,je),Ce.equals(he)===!1&&(n.clearColor(le,ne,De,je),Ce.copy(he))},reset:function(){k=!1,ge=null,Ce.set(-1,0,0,0)}}}function i(){let k=!1,he=!1,ge=null,Ce=null,le=null;return{setReversed:function(ne){if(he!==ne){let De=e.get("EXT_clip_control");ne?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),he=ne;let je=le;le=null,this.setClear(je)}},getReversed:function(){return he},setTest:function(ne){ne?G(n.DEPTH_TEST):$(n.DEPTH_TEST)},setMask:function(ne){ge!==ne&&!k&&(n.depthMask(ne),ge=ne)},setFunc:function(ne){if(he&&(ne=t1[ne]),Ce!==ne){switch(ne){case gc:n.depthFunc(n.NEVER);break;case xc:n.depthFunc(n.ALWAYS);break;case yc:n.depthFunc(n.LESS);break;case ns:n.depthFunc(n.LEQUAL);break;case vc:n.depthFunc(n.EQUAL);break;case _c:n.depthFunc(n.GEQUAL);break;case Mc:n.depthFunc(n.GREATER);break;case bc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ce=ne}},setLocked:function(ne){k=ne},setClear:function(ne){le!==ne&&(he&&(ne=1-ne),n.clearDepth(ne),le=ne)},reset:function(){k=!1,ge=null,Ce=null,le=null,he=!1}}}function r(){let k=!1,he=null,ge=null,Ce=null,le=null,ne=null,De=null,je=null,At=null;return{setTest:function(gt){k||(gt?G(n.STENCIL_TEST):$(n.STENCIL_TEST))},setMask:function(gt){he!==gt&&!k&&(n.stencilMask(gt),he=gt)},setFunc:function(gt,Zi,Di){(ge!==gt||Ce!==Zi||le!==Di)&&(n.stencilFunc(gt,Zi,Di),ge=gt,Ce=Zi,le=Di)},setOp:function(gt,Zi,Di){(ne!==gt||De!==Zi||je!==Di)&&(n.stencilOp(gt,Zi,Di),ne=gt,De=Zi,je=Di)},setLocked:function(gt){k=gt},setClear:function(gt){At!==gt&&(n.clearStencil(gt),At=gt)},reset:function(){k=!1,he=null,ge=null,Ce=null,le=null,ne=null,De=null,je=null,At=null}}}let s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap,u={},f={},h=new WeakMap,p=[],g=null,x=!1,m=null,d=null,v=null,M=null,_=null,y=null,b=null,T=new Ne(0,0,0),A=0,w=!1,S=null,E=null,R=null,C=null,P=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,z=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(O)[1]),B=z>=1):O.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),B=z>=2);let J=null,ee={},V=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),fe=new Rt().fromArray(V),me=new Rt().fromArray(te);function re(k,he,ge,Ce){let le=new Uint8Array(4),ne=n.createTexture();n.bindTexture(k,ne),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let De=0;De<ge;De++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,Ce,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(he+De,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return ne}let W={};W[n.TEXTURE_2D]=re(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(n.DEPTH_TEST),o.setFunc(ns),be(!1),xe(of),G(n.CULL_FACE),qe(rr);function G(k){u[k]!==!0&&(n.enable(k),u[k]=!0)}function $(k){u[k]!==!1&&(n.disable(k),u[k]=!1)}function K(k,he){return f[k]!==he?(n.bindFramebuffer(k,he),f[k]=he,k===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=he),k===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=he),!0):!1}function oe(k,he){let ge=p,Ce=!1;if(k){ge=h.get(he),ge===void 0&&(ge=[],h.set(he,ge));let le=k.textures;if(ge.length!==le.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let ne=0,De=le.length;ne<De;ne++)ge[ne]=n.COLOR_ATTACHMENT0+ne;ge.length=le.length,Ce=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,Ce=!0);Ce&&n.drawBuffers(ge)}function Fe(k){return g!==k?(n.useProgram(k),g=k,!0):!1}let it={[Ar]:n.FUNC_ADD,[Kp]:n.FUNC_SUBTRACT,[jp]:n.FUNC_REVERSE_SUBTRACT};it[Qp]=n.MIN,it[em]=n.MAX;let F={[mc]:n.ZERO,[tm]:n.ONE,[nm]:n.SRC_COLOR,[Xl]:n.SRC_ALPHA,[lm]:n.SRC_ALPHA_SATURATE,[om]:n.DST_COLOR,[rm]:n.DST_ALPHA,[im]:n.ONE_MINUS_SRC_COLOR,[qs]:n.ONE_MINUS_SRC_ALPHA,[am]:n.ONE_MINUS_DST_COLOR,[sm]:n.ONE_MINUS_DST_ALPHA,[cm]:n.CONSTANT_COLOR,[um]:n.ONE_MINUS_CONSTANT_COLOR,[hm]:n.CONSTANT_ALPHA,[fm]:n.ONE_MINUS_CONSTANT_ALPHA};function qe(k,he,ge,Ce,le,ne,De,je,At,gt){if(k===rr){x===!0&&($(n.BLEND),x=!1);return}if(x===!1&&(G(n.BLEND),x=!0),k!==pc){if(k!==m||gt!==w){if((d!==Ar||_!==Ar)&&(n.blendEquation(n.FUNC_ADD),d=Ar,_=Ar),gt)switch(k){case ts:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lf:n.blendFunc(n.ONE,n.ONE);break;case cf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case uf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ts:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case cf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}v=null,M=null,y=null,b=null,T.set(0,0,0),A=0,m=k,w=gt}return}le=le||he,ne=ne||ge,De=De||Ce,(he!==d||le!==_)&&(n.blendEquationSeparate(it[he],it[le]),d=he,_=le),(ge!==v||Ce!==M||ne!==y||De!==b)&&(n.blendFuncSeparate(F[ge],F[Ce],F[ne],F[De]),v=ge,M=Ce,y=ne,b=De),(je.equals(T)===!1||At!==A)&&(n.blendColor(je.r,je.g,je.b,At),T.copy(je),A=At),m=k,w=!1}function Ie(k,he){k.side===kt?$(n.CULL_FACE):G(n.CULL_FACE);let ge=k.side===yn;he&&(ge=!ge),be(ge),k.blending===ts&&k.transparent===!1?qe(rr):qe(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);let Ce=k.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Te(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?G(n.SAMPLE_ALPHA_TO_COVERAGE):$(n.SAMPLE_ALPHA_TO_COVERAGE)}function be(k){S!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),S=k)}function xe(k){k!==Zp?(G(n.CULL_FACE),k!==E&&(k===of?n.cullFace(n.BACK):k===Jp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$(n.CULL_FACE),E=k}function Qe(k){k!==R&&(B&&n.lineWidth(k),R=k)}function Te(k,he,ge){k?(G(n.POLYGON_OFFSET_FILL),(C!==he||P!==ge)&&(n.polygonOffset(he,ge),C=he,P=ge)):$(n.POLYGON_OFFSET_FILL)}function Xe(k){k?G(n.SCISSOR_TEST):$(n.SCISSOR_TEST)}function ct(k){k===void 0&&(k=n.TEXTURE0+N-1),J!==k&&(n.activeTexture(k),J=k)}function Tt(k,he,ge){ge===void 0&&(J===null?ge=n.TEXTURE0+N-1:ge=J);let Ce=ee[ge];Ce===void 0&&(Ce={type:void 0,texture:void 0},ee[ge]=Ce),(Ce.type!==k||Ce.texture!==he)&&(J!==ge&&(n.activeTexture(ge),J=ge),n.bindTexture(k,he||W[k]),Ce.type=k,Ce.texture=he)}function U(){let k=ee[J];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function I(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function q(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ie(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ze(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pe(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Be(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Oe(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ue(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Me(k){fe.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),fe.copy(k))}function Ze(k){me.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),me.copy(k))}function ke(k,he){let ge=c.get(he);ge===void 0&&(ge=new WeakMap,c.set(he,ge));let Ce=ge.get(k);Ce===void 0&&(Ce=n.getUniformBlockIndex(he,k.name),ge.set(k,Ce))}function ve(k,he){let Ce=c.get(he).get(k);l.get(he)!==Ce&&(n.uniformBlockBinding(he,Ce,k.__bindingPointIndex),l.set(he,Ce))}function nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},J=null,ee={},f={},h=new WeakMap,p=[],g=null,x=!1,m=null,d=null,v=null,M=null,_=null,y=null,b=null,T=new Ne(0,0,0),A=0,w=!1,S=null,E=null,R=null,C=null,P=null,fe.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:G,disable:$,bindFramebuffer:K,drawBuffers:oe,useProgram:Fe,setBlending:qe,setMaterial:Ie,setFlipSided:be,setCullFace:xe,setLineWidth:Qe,setPolygonOffset:Te,setScissorTest:Xe,activeTexture:ct,bindTexture:Tt,unbindTexture:U,compressedTexImage2D:I,compressedTexImage3D:q,texImage2D:Oe,texImage3D:ue,updateUBOMapping:ke,uniformBlockBinding:ve,texStorage2D:pe,texStorage3D:Be,texSubImage2D:Q,texSubImage3D:ie,compressedTexSubImage2D:j,compressedTexSubImage3D:ze,scissor:Me,viewport:Ze,reset:nt}}function i1(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Je,u=new WeakMap,f,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,I){return p?new OffscreenCanvas(U,I):$o("canvas")}function x(U,I,q){let Q=1,ie=Tt(U);if((ie.width>q||ie.height>q)&&(Q=q/Math.max(ie.width,ie.height)),Q<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let j=Math.floor(Q*ie.width),ze=Math.floor(Q*ie.height);f===void 0&&(f=g(j,ze));let pe=I?g(j,ze):f;return pe.width=j,pe.height=ze,pe.getContext("2d").drawImage(U,0,0,j,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+j+"x"+ze+")."),pe}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),U;return U}function m(U){return U.generateMipmaps}function d(U){n.generateMipmap(U)}function v(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(U,I,q,Q,ie=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let j=I;if(I===n.RED&&(q===n.FLOAT&&(j=n.R32F),q===n.HALF_FLOAT&&(j=n.R16F),q===n.UNSIGNED_BYTE&&(j=n.R8)),I===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(j=n.R8UI),q===n.UNSIGNED_SHORT&&(j=n.R16UI),q===n.UNSIGNED_INT&&(j=n.R32UI),q===n.BYTE&&(j=n.R8I),q===n.SHORT&&(j=n.R16I),q===n.INT&&(j=n.R32I)),I===n.RG&&(q===n.FLOAT&&(j=n.RG32F),q===n.HALF_FLOAT&&(j=n.RG16F),q===n.UNSIGNED_BYTE&&(j=n.RG8)),I===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(j=n.RG8UI),q===n.UNSIGNED_SHORT&&(j=n.RG16UI),q===n.UNSIGNED_INT&&(j=n.RG32UI),q===n.BYTE&&(j=n.RG8I),q===n.SHORT&&(j=n.RG16I),q===n.INT&&(j=n.RG32I)),I===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(j=n.RGB8UI),q===n.UNSIGNED_SHORT&&(j=n.RGB16UI),q===n.UNSIGNED_INT&&(j=n.RGB32UI),q===n.BYTE&&(j=n.RGB8I),q===n.SHORT&&(j=n.RGB16I),q===n.INT&&(j=n.RGB32I)),I===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),q===n.UNSIGNED_INT&&(j=n.RGBA32UI),q===n.BYTE&&(j=n.RGBA8I),q===n.SHORT&&(j=n.RGBA16I),q===n.INT&&(j=n.RGBA32I)),I===n.RGB&&(q===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),I===n.RGBA){let ze=ie?Zo:ot.getTransfer(Q);q===n.FLOAT&&(j=n.RGBA32F),q===n.HALF_FLOAT&&(j=n.RGBA16F),q===n.UNSIGNED_BYTE&&(j=ze===vt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function _(U,I){let q;return U?I===null||I===or||I===ao?q=n.DEPTH24_STENCIL8:I===fi?q=n.DEPTH32F_STENCIL8:I===so&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===or||I===ao?q=n.DEPTH_COMPONENT24:I===fi?q=n.DEPTH_COMPONENT32F:I===so&&(q=n.DEPTH_COMPONENT16),q}function y(U,I){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==Gn&&U.minFilter!==bi?Math.log2(Math.max(I.width,I.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?I.mipmaps.length:1}function b(U){let I=U.target;I.removeEventListener("dispose",b),A(I),I.isVideoTexture&&u.delete(I)}function T(U){let I=U.target;I.removeEventListener("dispose",T),S(I)}function A(U){let I=i.get(U);if(I.__webglInit===void 0)return;let q=U.source,Q=h.get(q);if(Q){let ie=Q[I.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&w(U),Object.keys(Q).length===0&&h.delete(q)}i.remove(U)}function w(U){let I=i.get(U);n.deleteTexture(I.__webglTexture);let q=U.source,Q=h.get(q);delete Q[I.__cacheKey],o.memory.textures--}function S(U){let I=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(I.__webglFramebuffer[Q]))for(let ie=0;ie<I.__webglFramebuffer[Q].length;ie++)n.deleteFramebuffer(I.__webglFramebuffer[Q][ie]);else n.deleteFramebuffer(I.__webglFramebuffer[Q]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[Q])}else{if(Array.isArray(I.__webglFramebuffer))for(let Q=0;Q<I.__webglFramebuffer.length;Q++)n.deleteFramebuffer(I.__webglFramebuffer[Q]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let Q=0;Q<I.__webglColorRenderbuffer.length;Q++)I.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[Q]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let q=U.textures;for(let Q=0,ie=q.length;Q<ie;Q++){let j=i.get(q[Q]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(q[Q])}i.remove(U)}let E=0;function R(){E=0}function C(){let U=E;return U>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+r.maxTextures),E+=1,U}function P(U){let I=[];return I.push(U.wrapS),I.push(U.wrapT),I.push(U.wrapR||0),I.push(U.magFilter),I.push(U.minFilter),I.push(U.anisotropy),I.push(U.internalFormat),I.push(U.format),I.push(U.type),I.push(U.generateMipmaps),I.push(U.premultiplyAlpha),I.push(U.flipY),I.push(U.unpackAlignment),I.push(U.colorSpace),I.join()}function N(U,I){let q=i.get(U);if(U.isVideoTexture&&Xe(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&q.__version!==U.version){let Q=U.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(q,U,I);return}}else U.isExternalTexture&&(q.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+I)}function B(U,I){let q=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&q.__version!==U.version){W(q,U,I);return}t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+I)}function z(U,I){let q=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&q.__version!==U.version){W(q,U,I);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+I)}function O(U,I){let q=i.get(U);if(U.version>0&&q.__version!==U.version){G(q,U,I);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+I)}let J={[ql]:n.REPEAT,[Tr]:n.CLAMP_TO_EDGE,[Yl]:n.MIRRORED_REPEAT},ee={[Gn]:n.NEAREST,[bm]:n.NEAREST_MIPMAP_NEAREST,[Ma]:n.NEAREST_MIPMAP_LINEAR,[bi]:n.LINEAR,[Ac]:n.LINEAR_MIPMAP_NEAREST,[Ur]:n.LINEAR_MIPMAP_LINEAR},V={[Am]:n.NEVER,[Lm]:n.ALWAYS,[Em]:n.LESS,[Mf]:n.LEQUAL,[Cm]:n.EQUAL,[Pm]:n.GEQUAL,[Rm]:n.GREATER,[Im]:n.NOTEQUAL};function te(U,I){if(I.type===fi&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===bi||I.magFilter===Ac||I.magFilter===Ma||I.magFilter===Ur||I.minFilter===bi||I.minFilter===Ac||I.minFilter===Ma||I.minFilter===Ur)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,J[I.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,J[I.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,J[I.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,ee[I.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,ee[I.minFilter]),I.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,V[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Gn||I.minFilter!==Ma&&I.minFilter!==Ur||I.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,r.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function fe(U,I){let q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,I.addEventListener("dispose",b));let Q=I.source,ie=h.get(Q);ie===void 0&&(ie={},h.set(Q,ie));let j=P(I);if(j!==U.__cacheKey){ie[j]===void 0&&(ie[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ie[j].usedTimes++;let ze=ie[U.__cacheKey];ze!==void 0&&(ie[U.__cacheKey].usedTimes--,ze.usedTimes===0&&w(I)),U.__cacheKey=j,U.__webglTexture=ie[j].texture}return q}function me(U,I,q){return Math.floor(Math.floor(U/q)/I)}function re(U,I,q,Q){let j=U.updateRanges;if(j.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,q,Q,I.data);else{j.sort((ue,Me)=>ue.start-Me.start);let ze=0;for(let ue=1;ue<j.length;ue++){let Me=j[ze],Ze=j[ue],ke=Me.start+Me.count,ve=me(Ze.start,I.width,4),nt=me(Me.start,I.width,4);Ze.start<=ke+1&&ve===nt&&me(Ze.start+Ze.count-1,I.width,4)===ve?Me.count=Math.max(Me.count,Ze.start+Ze.count-Me.start):(++ze,j[ze]=Ze)}j.length=ze+1;let pe=n.getParameter(n.UNPACK_ROW_LENGTH),Be=n.getParameter(n.UNPACK_SKIP_PIXELS),Oe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let ue=0,Me=j.length;ue<Me;ue++){let Ze=j[ue],ke=Math.floor(Ze.start/4),ve=Math.ceil(Ze.count/4),nt=ke%I.width,k=Math.floor(ke/I.width),he=ve,ge=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),t.texSubImage2D(n.TEXTURE_2D,0,nt,k,he,ge,q,Q,I.data)}U.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,pe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Be),n.pixelStorei(n.UNPACK_SKIP_ROWS,Oe)}}function W(U,I,q){let Q=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(Q=n.TEXTURE_3D);let ie=fe(U,I),j=I.source;t.bindTexture(Q,U.__webglTexture,n.TEXTURE0+q);let ze=i.get(j);if(j.version!==ze.__version||ie===!0){t.activeTexture(n.TEXTURE0+q);let pe=ot.getPrimaries(ot.workingColorSpace),Be=I.colorSpace===ar?null:ot.getPrimaries(I.colorSpace),Oe=I.colorSpace===ar||pe===Be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let ue=x(I.image,!1,r.maxTextureSize);ue=ct(I,ue);let Me=s.convert(I.format,I.colorSpace),Ze=s.convert(I.type),ke=M(I.internalFormat,Me,Ze,I.colorSpace,I.isVideoTexture);te(Q,I);let ve,nt=I.mipmaps,k=I.isVideoTexture!==!0,he=ze.__version===void 0||ie===!0,ge=j.dataReady,Ce=y(I,ue);if(I.isDepthTexture)ke=_(I.format===lo,I.type),he&&(k?t.texStorage2D(n.TEXTURE_2D,1,ke,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,ke,ue.width,ue.height,0,Me,Ze,null));else if(I.isDataTexture)if(nt.length>0){k&&he&&t.texStorage2D(n.TEXTURE_2D,Ce,ke,nt[0].width,nt[0].height);for(let le=0,ne=nt.length;le<ne;le++)ve=nt[le],k?ge&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ve.width,ve.height,Me,Ze,ve.data):t.texImage2D(n.TEXTURE_2D,le,ke,ve.width,ve.height,0,Me,Ze,ve.data);I.generateMipmaps=!1}else k?(he&&t.texStorage2D(n.TEXTURE_2D,Ce,ke,ue.width,ue.height),ge&&re(I,ue,Me,Ze)):t.texImage2D(n.TEXTURE_2D,0,ke,ue.width,ue.height,0,Me,Ze,ue.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){k&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,ke,nt[0].width,nt[0].height,ue.depth);for(let le=0,ne=nt.length;le<ne;le++)if(ve=nt[le],I.format!==Wn)if(Me!==null)if(k){if(ge)if(I.layerUpdates.size>0){let De=Cf(ve.width,ve.height,I.format,I.type);for(let je of I.layerUpdates){let At=ve.data.subarray(je*De/ve.data.BYTES_PER_ELEMENT,(je+1)*De/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,je,ve.width,ve.height,1,Me,At)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,ve.width,ve.height,ue.depth,Me,ve.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,ke,ve.width,ve.height,ue.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,ve.width,ve.height,ue.depth,Me,Ze,ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,ke,ve.width,ve.height,ue.depth,0,Me,Ze,ve.data)}else{k&&he&&t.texStorage2D(n.TEXTURE_2D,Ce,ke,nt[0].width,nt[0].height);for(let le=0,ne=nt.length;le<ne;le++)ve=nt[le],I.format!==Wn?Me!==null?k?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,ve.width,ve.height,Me,ve.data):t.compressedTexImage2D(n.TEXTURE_2D,le,ke,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?ge&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ve.width,ve.height,Me,Ze,ve.data):t.texImage2D(n.TEXTURE_2D,le,ke,ve.width,ve.height,0,Me,Ze,ve.data)}else if(I.isDataArrayTexture)if(k){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,ke,ue.width,ue.height,ue.depth),ge)if(I.layerUpdates.size>0){let le=Cf(ue.width,ue.height,I.format,I.type);for(let ne of I.layerUpdates){let De=ue.data.subarray(ne*le/ue.data.BYTES_PER_ELEMENT,(ne+1)*le/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,ue.width,ue.height,1,Me,Ze,De)}I.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Me,Ze,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,ue.width,ue.height,ue.depth,0,Me,Ze,ue.data);else if(I.isData3DTexture)k?(he&&t.texStorage3D(n.TEXTURE_3D,Ce,ke,ue.width,ue.height,ue.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Me,Ze,ue.data)):t.texImage3D(n.TEXTURE_3D,0,ke,ue.width,ue.height,ue.depth,0,Me,Ze,ue.data);else if(I.isFramebufferTexture){if(he)if(k)t.texStorage2D(n.TEXTURE_2D,Ce,ke,ue.width,ue.height);else{let le=ue.width,ne=ue.height;for(let De=0;De<Ce;De++)t.texImage2D(n.TEXTURE_2D,De,ke,le,ne,0,Me,Ze,null),le>>=1,ne>>=1}}else if(nt.length>0){if(k&&he){let le=Tt(nt[0]);t.texStorage2D(n.TEXTURE_2D,Ce,ke,le.width,le.height)}for(let le=0,ne=nt.length;le<ne;le++)ve=nt[le],k?ge&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Me,Ze,ve):t.texImage2D(n.TEXTURE_2D,le,ke,Me,Ze,ve);I.generateMipmaps=!1}else if(k){if(he){let le=Tt(ue);t.texStorage2D(n.TEXTURE_2D,Ce,ke,le.width,le.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,Ze,ue)}else t.texImage2D(n.TEXTURE_2D,0,ke,Me,Ze,ue);m(I)&&d(Q),ze.__version=j.version,I.onUpdate&&I.onUpdate(I)}U.__version=I.version}function G(U,I,q){if(I.image.length!==6)return;let Q=fe(U,I),ie=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+q);let j=i.get(ie);if(ie.version!==j.__version||Q===!0){t.activeTexture(n.TEXTURE0+q);let ze=ot.getPrimaries(ot.workingColorSpace),pe=I.colorSpace===ar?null:ot.getPrimaries(I.colorSpace),Be=I.colorSpace===ar||ze===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let Oe=I.isCompressedTexture||I.image[0].isCompressedTexture,ue=I.image[0]&&I.image[0].isDataTexture,Me=[];for(let ne=0;ne<6;ne++)!Oe&&!ue?Me[ne]=x(I.image[ne],!0,r.maxCubemapSize):Me[ne]=ue?I.image[ne].image:I.image[ne],Me[ne]=ct(I,Me[ne]);let Ze=Me[0],ke=s.convert(I.format,I.colorSpace),ve=s.convert(I.type),nt=M(I.internalFormat,ke,ve,I.colorSpace),k=I.isVideoTexture!==!0,he=j.__version===void 0||Q===!0,ge=ie.dataReady,Ce=y(I,Ze);te(n.TEXTURE_CUBE_MAP,I);let le;if(Oe){k&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,nt,Ze.width,Ze.height);for(let ne=0;ne<6;ne++){le=Me[ne].mipmaps;for(let De=0;De<le.length;De++){let je=le[De];I.format!==Wn?ke!==null?k?ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De,0,0,je.width,je.height,ke,je.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De,nt,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De,0,0,je.width,je.height,ke,ve,je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De,nt,je.width,je.height,0,ke,ve,je.data)}}}else{if(le=I.mipmaps,k&&he){le.length>0&&Ce++;let ne=Tt(Me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,nt,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(ue){k?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Me[ne].width,Me[ne].height,ke,ve,Me[ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,nt,Me[ne].width,Me[ne].height,0,ke,ve,Me[ne].data);for(let De=0;De<le.length;De++){let At=le[De].image[ne].image;k?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De+1,0,0,At.width,At.height,ke,ve,At.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De+1,nt,At.width,At.height,0,ke,ve,At.data)}}else{k?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ke,ve,Me[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,nt,ke,ve,Me[ne]);for(let De=0;De<le.length;De++){let je=le[De];k?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De+1,0,0,ke,ve,je.image[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De+1,nt,ke,ve,je.image[ne])}}}m(I)&&d(n.TEXTURE_CUBE_MAP),j.__version=ie.version,I.onUpdate&&I.onUpdate(I)}U.__version=I.version}function $(U,I,q,Q,ie,j){let ze=s.convert(q.format,q.colorSpace),pe=s.convert(q.type),Be=M(q.internalFormat,ze,pe,q.colorSpace),Oe=i.get(I),ue=i.get(q);if(ue.__renderTarget=I,!Oe.__hasExternalTextures){let Me=Math.max(1,I.width>>j),Ze=Math.max(1,I.height>>j);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,j,Be,Me,Ze,I.depth,0,ze,pe,null):t.texImage2D(ie,j,Be,Me,Ze,0,ze,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),Te(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,ie,ue.__webglTexture,0,Qe(I)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,ie,ue.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function K(U,I,q){if(n.bindRenderbuffer(n.RENDERBUFFER,U),I.depthBuffer){let Q=I.depthTexture,ie=Q&&Q.isDepthTexture?Q.type:null,j=_(I.stencilBuffer,ie),ze=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=Qe(I);Te(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,j,I.width,I.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,j,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,j,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ze,n.RENDERBUFFER,U)}else{let Q=I.textures;for(let ie=0;ie<Q.length;ie++){let j=Q[ie],ze=s.convert(j.format,j.colorSpace),pe=s.convert(j.type),Be=M(j.internalFormat,ze,pe,j.colorSpace),Oe=Qe(I);q&&Te(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,Be,I.width,I.height):Te(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Oe,Be,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Be,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function oe(U,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(I.depthTexture);Q.__renderTarget=I,(!Q.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),N(I.depthTexture,0);let ie=Q.__webglTexture,j=Qe(I);if(I.depthTexture.format===Ys)Te(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(I.depthTexture.format===lo)Te(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Fe(U){let I=i.get(U),q=U.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==U.depthTexture){let Q=U.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),Q){let ie=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,Q.removeEventListener("dispose",ie)};Q.addEventListener("dispose",ie),I.__depthDisposeCallback=ie}I.__boundDepthTexture=Q}if(U.depthTexture&&!I.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let Q=U.texture.mipmaps;Q&&Q.length>0?oe(I.__webglFramebuffer[0],U):oe(I.__webglFramebuffer,U)}else if(q){I.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[Q]),I.__webglDepthbuffer[Q]===void 0)I.__webglDepthbuffer[Q]=n.createRenderbuffer(),K(I.__webglDepthbuffer[Q],U,!1);else{let ie=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=I.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,j)}}else{let Q=U.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),K(I.__webglDepthbuffer,U,!1);else{let ie=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,j)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function it(U,I,q){let Q=i.get(U);I!==void 0&&$(Q.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Fe(U)}function F(U){let I=U.texture,q=i.get(U),Q=i.get(I);U.addEventListener("dispose",T);let ie=U.textures,j=U.isWebGLCubeRenderTarget===!0,ze=ie.length>1;if(ze||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=I.version,o.memory.textures++),j){q.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(I.mipmaps&&I.mipmaps.length>0){q.__webglFramebuffer[pe]=[];for(let Be=0;Be<I.mipmaps.length;Be++)q.__webglFramebuffer[pe][Be]=n.createFramebuffer()}else q.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){q.__webglFramebuffer=[];for(let pe=0;pe<I.mipmaps.length;pe++)q.__webglFramebuffer[pe]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(ze)for(let pe=0,Be=ie.length;pe<Be;pe++){let Oe=i.get(ie[pe]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&Te(U)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let pe=0;pe<ie.length;pe++){let Be=ie[pe];q.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[pe]);let Oe=s.convert(Be.format,Be.colorSpace),ue=s.convert(Be.type),Me=M(Be.internalFormat,Oe,ue,Be.colorSpace,U.isXRRenderTarget===!0),Ze=Qe(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze,Me,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,q.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),K(q.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),te(n.TEXTURE_CUBE_MAP,I);for(let pe=0;pe<6;pe++)if(I.mipmaps&&I.mipmaps.length>0)for(let Be=0;Be<I.mipmaps.length;Be++)$(q.__webglFramebuffer[pe][Be],U,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Be);else $(q.__webglFramebuffer[pe],U,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(I)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ze){for(let pe=0,Be=ie.length;pe<Be;pe++){let Oe=ie[pe],ue=i.get(Oe),Me=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Me=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,ue.__webglTexture),te(Me,Oe),$(q.__webglFramebuffer,U,Oe,n.COLOR_ATTACHMENT0+pe,Me,0),m(Oe)&&d(Me)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(pe=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,Q.__webglTexture),te(pe,I),I.mipmaps&&I.mipmaps.length>0)for(let Be=0;Be<I.mipmaps.length;Be++)$(q.__webglFramebuffer[Be],U,I,n.COLOR_ATTACHMENT0,pe,Be);else $(q.__webglFramebuffer,U,I,n.COLOR_ATTACHMENT0,pe,0);m(I)&&d(pe),t.unbindTexture()}U.depthBuffer&&Fe(U)}function qe(U){let I=U.textures;for(let q=0,Q=I.length;q<Q;q++){let ie=I[q];if(m(ie)){let j=v(U),ze=i.get(ie).__webglTexture;t.bindTexture(j,ze),d(j),t.unbindTexture()}}}let Ie=[],be=[];function xe(U){if(U.samples>0){if(Te(U)===!1){let I=U.textures,q=U.width,Q=U.height,ie=n.COLOR_BUFFER_BIT,j=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ze=i.get(U),pe=I.length>1;if(pe)for(let Oe=0;Oe<I.length;Oe++)t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer);let Be=U.texture.mipmaps;Be&&Be.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Oe=0;Oe<I.length;Oe++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ze.__webglColorRenderbuffer[Oe]);let ue=i.get(I[Oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ue,0)}n.blitFramebuffer(0,0,q,Q,0,0,q,Q,ie,n.NEAREST),l===!0&&(Ie.length=0,be.length=0,Ie.push(n.COLOR_ATTACHMENT0+Oe),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Ie.push(j),be.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,be)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ie))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let Oe=0;Oe<I.length;Oe++){t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,ze.__webglColorRenderbuffer[Oe]);let ue=i.get(I[Oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,ue,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let I=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function Qe(U){return Math.min(r.maxSamples,U.samples)}function Te(U){let I=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Xe(U){let I=o.render.frame;u.get(U)!==I&&(u.set(U,I),U.update())}function ct(U,I){let q=U.colorSpace,Q=U.format,ie=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||q!==is&&q!==ar&&(ot.getTransfer(q)===vt?(Q!==Wn||ie!==Ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),I}function Tt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=R,this.setTexture2D=N,this.setTexture2DArray=B,this.setTexture3D=z,this.setTextureCube=O,this.rebindTextures=it,this.setupRenderTarget=F,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=$,this.useMultisampledRTT=Te}function r1(n,e){function t(i,r=ar){let s,o=ot.getTransfer(r);if(i===Ai)return n.UNSIGNED_BYTE;if(i===Cc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Rc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===pf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===mf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ff)return n.BYTE;if(i===df)return n.SHORT;if(i===so)return n.UNSIGNED_SHORT;if(i===Ec)return n.INT;if(i===or)return n.UNSIGNED_INT;if(i===fi)return n.FLOAT;if(i===oo)return n.HALF_FLOAT;if(i===gf)return n.ALPHA;if(i===xf)return n.RGB;if(i===Wn)return n.RGBA;if(i===Ys)return n.DEPTH_COMPONENT;if(i===lo)return n.DEPTH_STENCIL;if(i===yf)return n.RED;if(i===ba)return n.RED_INTEGER;if(i===vf)return n.RG;if(i===Ic)return n.RG_INTEGER;if(i===Pc)return n.RGBA_INTEGER;if(i===Sa||i===wa||i===Ta||i===Aa)if(o===vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Sa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Sa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ta)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Aa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Lc||i===Dc||i===Uc||i===Nc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Lc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Uc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fc||i===Bc||i===Oc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Fc||i===Bc)return o===vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Oc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===kc||i===zc||i===Vc||i===Hc||i===Gc||i===Wc||i===Xc||i===qc||i===Yc||i===Zc||i===Jc||i===$c||i===Kc||i===jc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===kc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Hc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$c)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qc||i===eu||i===tu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Qc)return o===vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===eu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nu||i===iu||i===ru||i===su)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===nu)return s.COMPRESSED_RED_RGTC1_EXT;if(i===iu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ru)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===su)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ao?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var s1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Vf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new sa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new xn({vertexShader:s1,fragmentShader:o1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hf=class extends nr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Vf,d={},v=t.getContextAttributes(),M=null,_=null,y=[],b=[],T=new Je,A=null,w=new pn;w.viewport=new Rt;let S=new pn;S.viewport=new Rt;let E=[w,S],R=new dc,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let G=y[W];return G===void 0&&(G=new js,y[W]=G),G.getTargetRaySpace()},this.getControllerGrip=function(W){let G=y[W];return G===void 0&&(G=new js,y[W]=G),G.getGripSpace()},this.getHand=function(W){let G=y[W];return G===void 0&&(G=new js,y[W]=G),G.getHandSpace()};function N(W){let G=b.indexOf(W.inputSource);if(G===-1)return;let $=y[G];$!==void 0&&($.update(W.inputSource,W.frame,c||o),$.dispatchEvent({type:W.type,data:W.inputSource}))}function B(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",z);for(let W=0;W<y.length;W++){let G=b[W];G!==null&&(b[W]=null,y[W].disconnect(G))}C=null,P=null,m.reset();for(let W in d)delete d[W];e.setRenderTarget(M),p=null,h=null,f=null,r=null,_=null,re.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",B),r.addEventListener("inputsourceschange",z),v.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,K=null,oe=null;v.depth&&(oe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=v.stencil?lo:Ys,K=v.stencil?ao:or);let Fe={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(Fe),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new di(h.textureWidth,h.textureHeight,{format:Wn,type:Ai,depthTexture:new rs(h.textureWidth,h.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let $={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,$),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new di(p.framebufferWidth,p.framebufferHeight,{format:Wn,type:Ai,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),re.setContext(r),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(W){for(let G=0;G<W.removed.length;G++){let $=W.removed[G],K=b.indexOf($);K>=0&&(b[K]=null,y[K].disconnect($))}for(let G=0;G<W.added.length;G++){let $=W.added[G],K=b.indexOf($);if(K===-1){for(let Fe=0;Fe<y.length;Fe++)if(Fe>=b.length){b.push($),K=Fe;break}else if(b[Fe]===null){b[Fe]=$,K=Fe;break}if(K===-1)break}let oe=y[K];oe&&oe.connect($)}}let O=new D,J=new D;function ee(W,G,$){O.setFromMatrixPosition(G.matrixWorld),J.setFromMatrixPosition($.matrixWorld);let K=O.distanceTo(J),oe=G.projectionMatrix.elements,Fe=$.projectionMatrix.elements,it=oe[14]/(oe[10]-1),F=oe[14]/(oe[10]+1),qe=(oe[9]+1)/oe[5],Ie=(oe[9]-1)/oe[5],be=(oe[8]-1)/oe[0],xe=(Fe[8]+1)/Fe[0],Qe=it*be,Te=it*xe,Xe=K/(-be+xe),ct=Xe*-be;if(G.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ct),W.translateZ(Xe),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),oe[10]===-1)W.projectionMatrix.copy(G.projectionMatrix),W.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let Tt=it+Xe,U=F+Xe,I=Qe-ct,q=Te+(K-ct),Q=qe*F/U*Tt,ie=Ie*F/U*Tt;W.projectionMatrix.makePerspective(I,q,Q,ie,Tt,U),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function V(W,G){G===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(G.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let G=W.near,$=W.far;m.texture!==null&&(m.depthNear>0&&(G=m.depthNear),m.depthFar>0&&($=m.depthFar)),R.near=S.near=w.near=G,R.far=S.far=w.far=$,(C!==R.near||P!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),C=R.near,P=R.far),R.layers.mask=W.layers.mask|6,w.layers.mask=R.layers.mask&3,S.layers.mask=R.layers.mask&5;let K=W.parent,oe=R.cameras;V(R,K);for(let Fe=0;Fe<oe.length;Fe++)V(oe[Fe],K);oe.length===2?ee(R,w,S):R.projectionMatrix.copy(w.projectionMatrix),te(W,R,K)};function te(W,G,$){$===null?W.matrix.copy(G.matrixWorld):(W.matrix.copy($.matrixWorld),W.matrix.invert(),W.matrix.multiply(G.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(G.projectionMatrix),W.projectionMatrixInverse.copy(G.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Zs*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(W){l=W,h!==null&&(h.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(W){return d[W]};let fe=null;function me(W,G){if(u=G.getViewerPose(c||o),g=G,u!==null){let $=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let K=!1;$.length!==R.cameras.length&&(R.cameras.length=0,K=!0);for(let F=0;F<$.length;F++){let qe=$[F],Ie=null;if(p!==null)Ie=p.getViewport(qe);else{let xe=f.getViewSubImage(h,qe);Ie=xe.viewport,F===0&&(e.setRenderTargetTextures(_,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(_))}let be=E[F];be===void 0&&(be=new pn,be.layers.enable(F),be.viewport=new Rt,E[F]=be),be.matrix.fromArray(qe.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(qe.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),F===0&&(R.matrix.copy(be.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),K===!0&&R.cameras.push(be)}let oe=r.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let F=f.getDepthInformation($[0]);F&&F.isValid&&F.texture&&m.init(F,r.renderState)}if(oe&&oe.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let F=0;F<$.length;F++){let qe=$[F].camera;if(qe){let Ie=d[qe];Ie||(Ie=new sa,d[qe]=Ie);let be=f.getCameraImage(qe);Ie.sourceTexture=be}}}}for(let $=0;$<y.length;$++){let K=b[$],oe=y[$];K!==null&&oe!==void 0&&oe.update(K,G,c||o)}fe&&fe(W,G),G.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:G}),g=null}let re=new hg;re.setAnimationLoop(me),this.setAnimationLoop=function(W){fe=W},this.dispose=function(){}}},hs=new ni,a1=new Ue;function l1(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Tf(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,v,M,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),f(m,d)):d.isMeshPhongMaterial?(s(m,d),u(m,d)):d.isMeshStandardMaterial?(s(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),x(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,v,M):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===yn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===yn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=e.get(d),M=v.envMap,_=v.envMapRotation;M&&(m.envMap.value=M,hs.copy(_),hs.x*=-1,hs.y*=-1,hs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),m.envMapRotation.value.setFromMatrix4(a1.makeRotationFromEuler(hs)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,v,M){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=M*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,v){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===yn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let v=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function c1(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,M){let _=M.program;i.uniformBlockBinding(v,_)}function c(v,M){let _=r[v.id];_===void 0&&(g(v),_=u(v),r[v.id]=_,v.addEventListener("dispose",m));let y=M.program;i.updateUBOMapping(v,y);let b=e.render.frame;s[v.id]!==b&&(h(v),s[v.id]=b)}function u(v){let M=f();v.__bindingPointIndex=M;let _=n.createBuffer(),y=v.__size,b=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,y,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,_),_}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){let M=r[v.id],_=v.uniforms,y=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let b=0,T=_.length;b<T;b++){let A=Array.isArray(_[b])?_[b]:[_[b]];for(let w=0,S=A.length;w<S;w++){let E=A[w];if(p(E,b,w,y)===!0){let R=E.__offset,C=Array.isArray(E.value)?E.value:[E.value],P=0;for(let N=0;N<C.length;N++){let B=C[N],z=x(B);typeof B=="number"||typeof B=="boolean"?(E.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,R+P,E.__data)):B.isMatrix3?(E.__data[0]=B.elements[0],E.__data[1]=B.elements[1],E.__data[2]=B.elements[2],E.__data[3]=0,E.__data[4]=B.elements[3],E.__data[5]=B.elements[4],E.__data[6]=B.elements[5],E.__data[7]=0,E.__data[8]=B.elements[6],E.__data[9]=B.elements[7],E.__data[10]=B.elements[8],E.__data[11]=0):(B.toArray(E.__data,P),P+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(v,M,_,y){let b=v.value,T=M+"_"+_;if(y[T]===void 0)return typeof b=="number"||typeof b=="boolean"?y[T]=b:y[T]=b.clone(),!0;{let A=y[T];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return y[T]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function g(v){let M=v.uniforms,_=0,y=16;for(let T=0,A=M.length;T<A;T++){let w=Array.isArray(M[T])?M[T]:[M[T]];for(let S=0,E=w.length;S<E;S++){let R=w[S],C=Array.isArray(R.value)?R.value:[R.value];for(let P=0,N=C.length;P<N;P++){let B=C[P],z=x(B),O=_%y,J=O%z.boundary,ee=O+J;_+=J,ee!==0&&y-ee<z.storage&&(_+=y-ee),R.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=_,_+=z.storage}}}let b=_%y;return b>0&&(_+=y-b),v.__size=_,v.__cache={},this}function x(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){let M=v.target;M.removeEventListener("dispose",m);let _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function d(){for(let v in r)n.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:l,update:c,dispose:d}}var uu=class{constructor(e={}){let{canvas:t=Dm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,v=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=sr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,y=!1;this._outputColorSpace=$t;let b=0,T=0,A=null,w=-1,S=null,E=new Rt,R=new Rt,C=null,P=new Ne(0),N=0,B=t.width,z=t.height,O=1,J=null,ee=null,V=new Rt(0,0,B,z),te=new Rt(0,0,B,z),fe=!1,me=new Ir,re=!1,W=!1,G=new Ue,$=new D,K=new Rt,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function it(){return A===null?O:1}let F=i;function qe(L,H){return t.getContext(L,H)}try{let L={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",le,!1),F===null){let H="webgl2";if(F=qe(H,L),F===null)throw qe(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Ie,be,xe,Qe,Te,Xe,ct,Tt,U,I,q,Q,ie,j,ze,pe,Be,Oe,ue,Me,Ze,ke,ve,nt;function k(){Ie=new Eb(F),Ie.init(),ke=new r1(F,Ie),be=new _b(F,Ie,e,ke),xe=new n1(F,Ie),be.reversedDepthBuffer&&h&&xe.buffers.depth.setReversed(!0),Qe=new Ib(F),Te=new GS,Xe=new i1(F,Ie,xe,Te,be,ke,Qe),ct=new bb(_),Tt=new Ab(_),U=new Fv(F),ve=new yb(F,U),I=new Cb(F,U,Qe,ve),q=new Lb(F,I,U,Qe),ue=new Pb(F,be,Xe),pe=new Mb(Te),Q=new HS(_,ct,Tt,Ie,be,ve,pe),ie=new l1(_,Te),j=new XS,ze=new KS(Ie),Oe=new xb(_,ct,Tt,xe,q,p,l),Be=new e1(_,q,be),nt=new c1(F,Qe,be,xe),Me=new vb(F,Ie,Qe),Ze=new Rb(F,Ie,Qe),Qe.programs=Q.programs,_.capabilities=be,_.extensions=Ie,_.properties=Te,_.renderLists=j,_.shadowMap=Be,_.state=xe,_.info=Qe}k();let he=new Hf(_,F);this.xr=he,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let L=Ie.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Ie.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(L){L!==void 0&&(O=L,this.setSize(B,z,!1))},this.getSize=function(L){return L.set(B,z)},this.setSize=function(L,H,Y=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=L,z=H,t.width=Math.floor(L*O),t.height=Math.floor(H*O),Y===!0&&(t.style.width=L+"px",t.style.height=H+"px"),this.setViewport(0,0,L,H)},this.getDrawingBufferSize=function(L){return L.set(B*O,z*O).floor()},this.setDrawingBufferSize=function(L,H,Y){B=L,z=H,O=Y,t.width=Math.floor(L*Y),t.height=Math.floor(H*Y),this.setViewport(0,0,L,H)},this.getCurrentViewport=function(L){return L.copy(E)},this.getViewport=function(L){return L.copy(V)},this.setViewport=function(L,H,Y,Z){L.isVector4?V.set(L.x,L.y,L.z,L.w):V.set(L,H,Y,Z),xe.viewport(E.copy(V).multiplyScalar(O).round())},this.getScissor=function(L){return L.copy(te)},this.setScissor=function(L,H,Y,Z){L.isVector4?te.set(L.x,L.y,L.z,L.w):te.set(L,H,Y,Z),xe.scissor(R.copy(te).multiplyScalar(O).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(L){xe.setScissorTest(fe=L)},this.setOpaqueSort=function(L){J=L},this.setTransparentSort=function(L){ee=L},this.getClearColor=function(L){return L.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(L=!0,H=!0,Y=!0){let Z=0;if(L){let X=!1;if(A!==null){let ce=A.texture.format;X=ce===Pc||ce===Ic||ce===ba}if(X){let ce=A.texture.type,_e=ce===Ai||ce===or||ce===so||ce===ao||ce===Cc||ce===Rc,Pe=Oe.getClearColor(),Ae=Oe.getClearAlpha(),Ye=Pe.r,$e=Pe.g,He=Pe.b;_e?(g[0]=Ye,g[1]=$e,g[2]=He,g[3]=Ae,F.clearBufferuiv(F.COLOR,0,g)):(x[0]=Ye,x[1]=$e,x[2]=He,x[3]=Ae,F.clearBufferiv(F.COLOR,0,x))}else Z|=F.COLOR_BUFFER_BIT}H&&(Z|=F.DEPTH_BUFFER_BIT),Y&&(Z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Oe.dispose(),j.dispose(),ze.dispose(),Te.dispose(),ct.dispose(),Tt.dispose(),q.dispose(),ve.dispose(),nt.dispose(),Q.dispose(),he.dispose(),he.removeEventListener("sessionstart",Di),he.removeEventListener("sessionend",ap),Xr.stop()};function ge(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let L=Qe.autoReset,H=Be.enabled,Y=Be.autoUpdate,Z=Be.needsUpdate,X=Be.type;k(),Qe.autoReset=L,Be.enabled=H,Be.autoUpdate=Y,Be.needsUpdate=Z,Be.type=X}function le(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ne(L){let H=L.target;H.removeEventListener("dispose",ne),De(H)}function De(L){je(L),Te.remove(L)}function je(L){let H=Te.get(L).programs;H!==void 0&&(H.forEach(function(Y){Q.releaseProgram(Y)}),L.isShaderMaterial&&Q.releaseShaderCache(L))}this.renderBufferDirect=function(L,H,Y,Z,X,ce){H===null&&(H=oe);let _e=X.isMesh&&X.matrixWorld.determinant()<0,Pe=fy(L,H,Y,Z,X);xe.setMaterial(Z,_e);let Ae=Y.index,Ye=1;if(Z.wireframe===!0){if(Ae=I.getWireframeAttribute(Y),Ae===void 0)return;Ye=2}let $e=Y.drawRange,He=Y.attributes.position,st=$e.start*Ye,_t=($e.start+$e.count)*Ye;ce!==null&&(st=Math.max(st,ce.start*Ye),_t=Math.min(_t,(ce.start+ce.count)*Ye)),Ae!==null?(st=Math.max(st,0),_t=Math.min(_t,Ae.count)):He!=null&&(st=Math.max(st,0),_t=Math.min(_t,He.count));let Ot=_t-st;if(Ot<0||Ot===1/0)return;ve.setup(X,Z,Pe,Y,Ae);let Et,bt=Me;if(Ae!==null&&(Et=U.get(Ae),bt=Ze,bt.setIndex(Et)),X.isMesh)Z.wireframe===!0?(xe.setLineWidth(Z.wireframeLinewidth*it()),bt.setMode(F.LINES)):bt.setMode(F.TRIANGLES);else if(X.isLine){let We=Z.linewidth;We===void 0&&(We=1),xe.setLineWidth(We*it()),X.isLineSegments?bt.setMode(F.LINES):X.isLineLoop?bt.setMode(F.LINE_LOOP):bt.setMode(F.LINE_STRIP)}else X.isPoints?bt.setMode(F.POINTS):X.isSprite&&bt.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Ie.get("WEBGL_multi_draw"))bt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let We=X._multiDrawStarts,Dt=X._multiDrawCounts,ft=X._multiDrawCount,jn=Ae?U.get(Ae).bytesPerElement:1,As=Te.get(Z).currentProgram.getUniforms();for(let Qn=0;Qn<ft;Qn++)As.setValue(F,"_gl_DrawID",Qn),bt.render(We[Qn]/jn,Dt[Qn])}else if(X.isInstancedMesh)bt.renderInstances(st,Ot,X.count);else if(Y.isInstancedBufferGeometry){let We=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Dt=Math.min(Y.instanceCount,We);bt.renderInstances(st,Ot,Dt)}else bt.render(st,Ot)};function At(L,H,Y){L.transparent===!0&&L.side===kt&&L.forceSinglePass===!1?(L.side=yn,L.needsUpdate=!0,hl(L,H,Y),L.side=Hn,L.needsUpdate=!0,hl(L,H,Y),L.side=kt):hl(L,H,Y)}this.compile=function(L,H,Y=null){Y===null&&(Y=L),d=ze.get(Y),d.init(H),M.push(d),Y.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(d.pushLight(X),X.castShadow&&d.pushShadow(X))}),L!==Y&&L.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(d.pushLight(X),X.castShadow&&d.pushShadow(X))}),d.setupLights();let Z=new Set;return L.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ce=X.material;if(ce)if(Array.isArray(ce))for(let _e=0;_e<ce.length;_e++){let Pe=ce[_e];At(Pe,Y,X),Z.add(Pe)}else At(ce,Y,X),Z.add(ce)}),d=M.pop(),Z},this.compileAsync=function(L,H,Y=null){let Z=this.compile(L,H,Y);return new Promise(X=>{function ce(){if(Z.forEach(function(_e){Te.get(_e).currentProgram.isReady()&&Z.delete(_e)}),Z.size===0){X(L);return}setTimeout(ce,10)}Ie.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let gt=null;function Zi(L){gt&&gt(L)}function Di(){Xr.stop()}function ap(){Xr.start()}let Xr=new hg;Xr.setAnimationLoop(Zi),typeof self<"u"&&Xr.setContext(self),this.setAnimationLoop=function(L){gt=L,he.setAnimationLoop(L),L===null?Xr.stop():Xr.start()},he.addEventListener("sessionstart",Di),he.addEventListener("sessionend",ap),this.render=function(L,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(H),H=he.getCamera()),L.isScene===!0&&L.onBeforeRender(_,L,H,A),d=ze.get(L,M.length),d.init(H),M.push(d),G.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),me.setFromProjectionMatrix(G,hi,H.reversedDepth),W=this.localClippingEnabled,re=pe.init(this.clippingPlanes,W),m=j.get(L,v.length),m.init(),v.push(m),he.enabled===!0&&he.isPresenting===!0){let ce=_.xr.getDepthSensingMesh();ce!==null&&mh(ce,H,-1/0,_.sortObjects)}mh(L,H,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(J,ee),Fe=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Fe&&Oe.addToRenderList(m,L),this.info.render.frame++,re===!0&&pe.beginShadows();let Y=d.state.shadowsArray;Be.render(Y,L,H),re===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,X=m.transmissive;if(d.setupLights(),H.isArrayCamera){let ce=H.cameras;if(X.length>0)for(let _e=0,Pe=ce.length;_e<Pe;_e++){let Ae=ce[_e];cp(Z,X,L,Ae)}Fe&&Oe.render(L);for(let _e=0,Pe=ce.length;_e<Pe;_e++){let Ae=ce[_e];lp(m,L,Ae,Ae.viewport)}}else X.length>0&&cp(Z,X,L,H),Fe&&Oe.render(L),lp(m,L,H);A!==null&&T===0&&(Xe.updateMultisampleRenderTarget(A),Xe.updateRenderTargetMipmap(A)),L.isScene===!0&&L.onAfterRender(_,L,H),ve.resetDefaultState(),w=-1,S=null,M.pop(),M.length>0?(d=M[M.length-1],re===!0&&pe.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function mh(L,H,Y,Z){if(L.visible===!1)return;if(L.layers.test(H.layers)){if(L.isGroup)Y=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(H);else if(L.isLight)d.pushLight(L),L.castShadow&&d.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||me.intersectsSprite(L)){Z&&K.setFromMatrixPosition(L.matrixWorld).applyMatrix4(G);let _e=q.update(L),Pe=L.material;Pe.visible&&m.push(L,_e,Pe,Y,K.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||me.intersectsObject(L))){let _e=q.update(L),Pe=L.material;if(Z&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),K.copy(L.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),K.copy(_e.boundingSphere.center)),K.applyMatrix4(L.matrixWorld).applyMatrix4(G)),Array.isArray(Pe)){let Ae=_e.groups;for(let Ye=0,$e=Ae.length;Ye<$e;Ye++){let He=Ae[Ye],st=Pe[He.materialIndex];st&&st.visible&&m.push(L,_e,st,Y,K.z,He)}}else Pe.visible&&m.push(L,_e,Pe,Y,K.z,null)}}let ce=L.children;for(let _e=0,Pe=ce.length;_e<Pe;_e++)mh(ce[_e],H,Y,Z)}function lp(L,H,Y,Z){let X=L.opaque,ce=L.transmissive,_e=L.transparent;d.setupLightsView(Y),re===!0&&pe.setGlobalState(_.clippingPlanes,Y),Z&&xe.viewport(E.copy(Z)),X.length>0&&ul(X,H,Y),ce.length>0&&ul(ce,H,Y),_e.length>0&&ul(_e,H,Y),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function cp(L,H,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Z.id]===void 0&&(d.state.transmissionRenderTarget[Z.id]=new di(1,1,{generateMipmaps:!0,type:Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float")?oo:Ai,minFilter:Ur,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let ce=d.state.transmissionRenderTarget[Z.id],_e=Z.viewport||E;ce.setSize(_e.z*_.transmissionResolutionScale,_e.w*_.transmissionResolutionScale);let Pe=_.getRenderTarget(),Ae=_.getActiveCubeFace(),Ye=_.getActiveMipmapLevel();_.setRenderTarget(ce),_.getClearColor(P),N=_.getClearAlpha(),N<1&&_.setClearColor(16777215,.5),_.clear(),Fe&&Oe.render(Y);let $e=_.toneMapping;_.toneMapping=sr;let He=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),d.setupLightsView(Z),re===!0&&pe.setGlobalState(_.clippingPlanes,Z),ul(L,Y,Z),Xe.updateMultisampleRenderTarget(ce),Xe.updateRenderTargetMipmap(ce),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let _t=0,Ot=H.length;_t<Ot;_t++){let Et=H[_t],bt=Et.object,We=Et.geometry,Dt=Et.material,ft=Et.group;if(Dt.side===kt&&bt.layers.test(Z.layers)){let jn=Dt.side;Dt.side=yn,Dt.needsUpdate=!0,up(bt,Y,Z,We,Dt,ft),Dt.side=jn,Dt.needsUpdate=!0,st=!0}}st===!0&&(Xe.updateMultisampleRenderTarget(ce),Xe.updateRenderTargetMipmap(ce))}_.setRenderTarget(Pe,Ae,Ye),_.setClearColor(P,N),He!==void 0&&(Z.viewport=He),_.toneMapping=$e}function ul(L,H,Y){let Z=H.isScene===!0?H.overrideMaterial:null;for(let X=0,ce=L.length;X<ce;X++){let _e=L[X],Pe=_e.object,Ae=_e.geometry,Ye=_e.group,$e=_e.material;$e.allowOverride===!0&&Z!==null&&($e=Z),Pe.layers.test(Y.layers)&&up(Pe,H,Y,Ae,$e,Ye)}}function up(L,H,Y,Z,X,ce){L.onBeforeRender(_,H,Y,Z,X,ce),L.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),X.onBeforeRender(_,H,Y,Z,L,ce),X.transparent===!0&&X.side===kt&&X.forceSinglePass===!1?(X.side=yn,X.needsUpdate=!0,_.renderBufferDirect(Y,H,Z,X,L,ce),X.side=Hn,X.needsUpdate=!0,_.renderBufferDirect(Y,H,Z,X,L,ce),X.side=kt):_.renderBufferDirect(Y,H,Z,X,L,ce),L.onAfterRender(_,H,Y,Z,X,ce)}function hl(L,H,Y){H.isScene!==!0&&(H=oe);let Z=Te.get(L),X=d.state.lights,ce=d.state.shadowsArray,_e=X.state.version,Pe=Q.getParameters(L,X.state,ce,H,Y),Ae=Q.getProgramCacheKey(Pe),Ye=Z.programs;Z.environment=L.isMeshStandardMaterial?H.environment:null,Z.fog=H.fog,Z.envMap=(L.isMeshStandardMaterial?Tt:ct).get(L.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&L.envMap===null?H.environmentRotation:L.envMapRotation,Ye===void 0&&(L.addEventListener("dispose",ne),Ye=new Map,Z.programs=Ye);let $e=Ye.get(Ae);if($e!==void 0){if(Z.currentProgram===$e&&Z.lightsStateVersion===_e)return fp(L,Pe),$e}else Pe.uniforms=Q.getUniforms(L),L.onBeforeCompile(Pe,_),$e=Q.acquireProgram(Pe,Ae),Ye.set(Ae,$e),Z.uniforms=Pe.uniforms;let He=Z.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(He.clippingPlanes=pe.uniform),fp(L,Pe),Z.needsLights=py(L),Z.lightsStateVersion=_e,Z.needsLights&&(He.ambientLightColor.value=X.state.ambient,He.lightProbe.value=X.state.probe,He.directionalLights.value=X.state.directional,He.directionalLightShadows.value=X.state.directionalShadow,He.spotLights.value=X.state.spot,He.spotLightShadows.value=X.state.spotShadow,He.rectAreaLights.value=X.state.rectArea,He.ltc_1.value=X.state.rectAreaLTC1,He.ltc_2.value=X.state.rectAreaLTC2,He.pointLights.value=X.state.point,He.pointLightShadows.value=X.state.pointShadow,He.hemisphereLights.value=X.state.hemi,He.directionalShadowMap.value=X.state.directionalShadowMap,He.directionalShadowMatrix.value=X.state.directionalShadowMatrix,He.spotShadowMap.value=X.state.spotShadowMap,He.spotLightMatrix.value=X.state.spotLightMatrix,He.spotLightMap.value=X.state.spotLightMap,He.pointShadowMap.value=X.state.pointShadowMap,He.pointShadowMatrix.value=X.state.pointShadowMatrix),Z.currentProgram=$e,Z.uniformsList=null,$e}function hp(L){if(L.uniformsList===null){let H=L.currentProgram.getUniforms();L.uniformsList=fo.seqWithValue(H.seq,L.uniforms)}return L.uniformsList}function fp(L,H){let Y=Te.get(L);Y.outputColorSpace=H.outputColorSpace,Y.batching=H.batching,Y.batchingColor=H.batchingColor,Y.instancing=H.instancing,Y.instancingColor=H.instancingColor,Y.instancingMorph=H.instancingMorph,Y.skinning=H.skinning,Y.morphTargets=H.morphTargets,Y.morphNormals=H.morphNormals,Y.morphColors=H.morphColors,Y.morphTargetsCount=H.morphTargetsCount,Y.numClippingPlanes=H.numClippingPlanes,Y.numIntersection=H.numClipIntersection,Y.vertexAlphas=H.vertexAlphas,Y.vertexTangents=H.vertexTangents,Y.toneMapping=H.toneMapping}function fy(L,H,Y,Z,X){H.isScene!==!0&&(H=oe),Xe.resetTextureUnits();let ce=H.fog,_e=Z.isMeshStandardMaterial?H.environment:null,Pe=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:is,Ae=(Z.isMeshStandardMaterial?Tt:ct).get(Z.envMap||_e),Ye=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,$e=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),He=!!Y.morphAttributes.position,st=!!Y.morphAttributes.normal,_t=!!Y.morphAttributes.color,Ot=sr;Z.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ot=_.toneMapping);let Et=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,bt=Et!==void 0?Et.length:0,We=Te.get(Z),Dt=d.state.lights;if(re===!0&&(W===!0||L!==S)){let Pn=L===S&&Z.id===w;pe.setState(Z,L,Pn)}let ft=!1;Z.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Dt.state.version||We.outputColorSpace!==Pe||X.isBatchedMesh&&We.batching===!1||!X.isBatchedMesh&&We.batching===!0||X.isBatchedMesh&&We.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&We.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&We.instancing===!1||!X.isInstancedMesh&&We.instancing===!0||X.isSkinnedMesh&&We.skinning===!1||!X.isSkinnedMesh&&We.skinning===!0||X.isInstancedMesh&&We.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&We.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&We.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&We.instancingMorph===!1&&X.morphTexture!==null||We.envMap!==Ae||Z.fog===!0&&We.fog!==ce||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==pe.numPlanes||We.numIntersection!==pe.numIntersection)||We.vertexAlphas!==Ye||We.vertexTangents!==$e||We.morphTargets!==He||We.morphNormals!==st||We.morphColors!==_t||We.toneMapping!==Ot||We.morphTargetsCount!==bt)&&(ft=!0):(ft=!0,We.__version=Z.version);let jn=We.currentProgram;ft===!0&&(jn=hl(Z,H,X));let As=!1,Qn=!1,Oo=!1,Ut=jn.getUniforms(),li=We.uniforms;if(xe.useProgram(jn.program)&&(As=!0,Qn=!0,Oo=!0),Z.id!==w&&(w=Z.id,Qn=!0),As||S!==L){xe.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Ut.setValue(F,"projectionMatrix",L.projectionMatrix),Ut.setValue(F,"viewMatrix",L.matrixWorldInverse);let zn=Ut.map.cameraPosition;zn!==void 0&&zn.setValue(F,$.setFromMatrixPosition(L.matrixWorld)),be.logarithmicDepthBuffer&&Ut.setValue(F,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ut.setValue(F,"isOrthographic",L.isOrthographicCamera===!0),S!==L&&(S=L,Qn=!0,Oo=!0)}if(X.isSkinnedMesh){Ut.setOptional(F,X,"bindMatrix"),Ut.setOptional(F,X,"bindMatrixInverse");let Pn=X.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),Ut.setValue(F,"boneTexture",Pn.boneTexture,Xe))}X.isBatchedMesh&&(Ut.setOptional(F,X,"batchingTexture"),Ut.setValue(F,"batchingTexture",X._matricesTexture,Xe),Ut.setOptional(F,X,"batchingIdTexture"),Ut.setValue(F,"batchingIdTexture",X._indirectTexture,Xe),Ut.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&Ut.setValue(F,"batchingColorTexture",X._colorsTexture,Xe));let ci=Y.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&ue.update(X,Y,jn),(Qn||We.receiveShadow!==X.receiveShadow)&&(We.receiveShadow=X.receiveShadow,Ut.setValue(F,"receiveShadow",X.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(li.envMap.value=Ae,li.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&H.environment!==null&&(li.envMapIntensity.value=H.environmentIntensity),Qn&&(Ut.setValue(F,"toneMappingExposure",_.toneMappingExposure),We.needsLights&&dy(li,Oo),ce&&Z.fog===!0&&ie.refreshFogUniforms(li,ce),ie.refreshMaterialUniforms(li,Z,O,z,d.state.transmissionRenderTarget[L.id]),fo.upload(F,hp(We),li,Xe)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(fo.upload(F,hp(We),li,Xe),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ut.setValue(F,"center",X.center),Ut.setValue(F,"modelViewMatrix",X.modelViewMatrix),Ut.setValue(F,"normalMatrix",X.normalMatrix),Ut.setValue(F,"modelMatrix",X.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let Pn=Z.uniformsGroups;for(let zn=0,gh=Pn.length;zn<gh;zn++){let qr=Pn[zn];nt.update(qr,jn),nt.bind(qr,jn)}}return jn}function dy(L,H){L.ambientLightColor.needsUpdate=H,L.lightProbe.needsUpdate=H,L.directionalLights.needsUpdate=H,L.directionalLightShadows.needsUpdate=H,L.pointLights.needsUpdate=H,L.pointLightShadows.needsUpdate=H,L.spotLights.needsUpdate=H,L.spotLightShadows.needsUpdate=H,L.rectAreaLights.needsUpdate=H,L.hemisphereLights.needsUpdate=H}function py(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(L,H,Y){let Z=Te.get(L);Z.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Te.get(L.texture).__webglTexture=H,Te.get(L.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,H){let Y=Te.get(L);Y.__webglFramebuffer=H,Y.__useDefaultFramebuffer=H===void 0};let my=F.createFramebuffer();this.setRenderTarget=function(L,H=0,Y=0){A=L,b=H,T=Y;let Z=!0,X=null,ce=!1,_e=!1;if(L){let Ae=Te.get(L);if(Ae.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(F.FRAMEBUFFER,null),Z=!1;else if(Ae.__webglFramebuffer===void 0)Xe.setupRenderTarget(L);else if(Ae.__hasExternalTextures)Xe.rebindTextures(L,Te.get(L.texture).__webglTexture,Te.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let He=L.depthTexture;if(Ae.__boundDepthTexture!==He){if(He!==null&&Te.has(He)&&(L.width!==He.image.width||L.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(L)}}let Ye=L.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(_e=!0);let $e=Te.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray($e[H])?X=$e[H][Y]:X=$e[H],ce=!0):L.samples>0&&Xe.useMultisampledRTT(L)===!1?X=Te.get(L).__webglMultisampledFramebuffer:Array.isArray($e)?X=$e[Y]:X=$e,E.copy(L.viewport),R.copy(L.scissor),C=L.scissorTest}else E.copy(V).multiplyScalar(O).floor(),R.copy(te).multiplyScalar(O).floor(),C=fe;if(Y!==0&&(X=my),xe.bindFramebuffer(F.FRAMEBUFFER,X)&&Z&&xe.drawBuffers(L,X),xe.viewport(E),xe.scissor(R),xe.setScissorTest(C),ce){let Ae=Te.get(L.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ae.__webglTexture,Y)}else if(_e){let Ae=H;for(let Ye=0;Ye<L.textures.length;Ye++){let $e=Te.get(L.textures[Ye]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ye,$e.__webglTexture,Y,Ae)}}else if(L!==null&&Y!==0){let Ae=Te.get(L.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ae.__webglTexture,Y)}w=-1},this.readRenderTargetPixels=function(L,H,Y,Z,X,ce,_e,Pe=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Te.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&_e!==void 0&&(Ae=Ae[_e]),Ae){xe.bindFramebuffer(F.FRAMEBUFFER,Ae);try{let Ye=L.textures[Pe],$e=Ye.format,He=Ye.type;if(!be.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=L.width-Z&&Y>=0&&Y<=L.height-X&&(L.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Pe),F.readPixels(H,Y,Z,X,ke.convert($e),ke.convert(He),ce))}finally{let Ye=A!==null?Te.get(A).__webglFramebuffer:null;xe.bindFramebuffer(F.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(L,H,Y,Z,X,ce,_e,Pe=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Te.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&_e!==void 0&&(Ae=Ae[_e]),Ae)if(H>=0&&H<=L.width-Z&&Y>=0&&Y<=L.height-X){xe.bindFramebuffer(F.FRAMEBUFFER,Ae);let Ye=L.textures[Pe],$e=Ye.format,He=Ye.type;if(!be.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,st),F.bufferData(F.PIXEL_PACK_BUFFER,ce.byteLength,F.STREAM_READ),L.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Pe),F.readPixels(H,Y,Z,X,ke.convert($e),ke.convert(He),0);let _t=A!==null?Te.get(A).__webglFramebuffer:null;xe.bindFramebuffer(F.FRAMEBUFFER,_t);let Ot=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Um(F,Ot,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,st),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ce),F.deleteBuffer(st),F.deleteSync(Ot),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,H=null,Y=0){let Z=Math.pow(2,-Y),X=Math.floor(L.image.width*Z),ce=Math.floor(L.image.height*Z),_e=H!==null?H.x:0,Pe=H!==null?H.y:0;Xe.setTexture2D(L,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,_e,Pe,X,ce),xe.unbindTexture()};let gy=F.createFramebuffer(),xy=F.createFramebuffer();this.copyTextureToTexture=function(L,H,Y=null,Z=null,X=0,ce=null){ce===null&&(X!==0?(Js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=X,X=0):ce=0);let _e,Pe,Ae,Ye,$e,He,st,_t,Ot,Et=L.isCompressedTexture?L.mipmaps[ce]:L.image;if(Y!==null)_e=Y.max.x-Y.min.x,Pe=Y.max.y-Y.min.y,Ae=Y.isBox3?Y.max.z-Y.min.z:1,Ye=Y.min.x,$e=Y.min.y,He=Y.isBox3?Y.min.z:0;else{let ci=Math.pow(2,-X);_e=Math.floor(Et.width*ci),Pe=Math.floor(Et.height*ci),L.isDataArrayTexture?Ae=Et.depth:L.isData3DTexture?Ae=Math.floor(Et.depth*ci):Ae=1,Ye=0,$e=0,He=0}Z!==null?(st=Z.x,_t=Z.y,Ot=Z.z):(st=0,_t=0,Ot=0);let bt=ke.convert(H.format),We=ke.convert(H.type),Dt;H.isData3DTexture?(Xe.setTexture3D(H,0),Dt=F.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Xe.setTexture2DArray(H,0),Dt=F.TEXTURE_2D_ARRAY):(Xe.setTexture2D(H,0),Dt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,H.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,H.unpackAlignment);let ft=F.getParameter(F.UNPACK_ROW_LENGTH),jn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),As=F.getParameter(F.UNPACK_SKIP_PIXELS),Qn=F.getParameter(F.UNPACK_SKIP_ROWS),Oo=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Et.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Et.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ye),F.pixelStorei(F.UNPACK_SKIP_ROWS,$e),F.pixelStorei(F.UNPACK_SKIP_IMAGES,He);let Ut=L.isDataArrayTexture||L.isData3DTexture,li=H.isDataArrayTexture||H.isData3DTexture;if(L.isDepthTexture){let ci=Te.get(L),Pn=Te.get(H),zn=Te.get(ci.__renderTarget),gh=Te.get(Pn.__renderTarget);xe.bindFramebuffer(F.READ_FRAMEBUFFER,zn.__webglFramebuffer),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,gh.__webglFramebuffer);for(let qr=0;qr<Ae;qr++)Ut&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.get(L).__webglTexture,X,He+qr),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.get(H).__webglTexture,ce,Ot+qr)),F.blitFramebuffer(Ye,$e,_e,Pe,st,_t,_e,Pe,F.DEPTH_BUFFER_BIT,F.NEAREST);xe.bindFramebuffer(F.READ_FRAMEBUFFER,null),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||L.isRenderTargetTexture||Te.has(L)){let ci=Te.get(L),Pn=Te.get(H);xe.bindFramebuffer(F.READ_FRAMEBUFFER,gy),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,xy);for(let zn=0;zn<Ae;zn++)Ut?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ci.__webglTexture,X,He+zn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ci.__webglTexture,X),li?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pn.__webglTexture,ce,Ot+zn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Pn.__webglTexture,ce),X!==0?F.blitFramebuffer(Ye,$e,_e,Pe,st,_t,_e,Pe,F.COLOR_BUFFER_BIT,F.NEAREST):li?F.copyTexSubImage3D(Dt,ce,st,_t,Ot+zn,Ye,$e,_e,Pe):F.copyTexSubImage2D(Dt,ce,st,_t,Ye,$e,_e,Pe);xe.bindFramebuffer(F.READ_FRAMEBUFFER,null),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else li?L.isDataTexture||L.isData3DTexture?F.texSubImage3D(Dt,ce,st,_t,Ot,_e,Pe,Ae,bt,We,Et.data):H.isCompressedArrayTexture?F.compressedTexSubImage3D(Dt,ce,st,_t,Ot,_e,Pe,Ae,bt,Et.data):F.texSubImage3D(Dt,ce,st,_t,Ot,_e,Pe,Ae,bt,We,Et):L.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ce,st,_t,_e,Pe,bt,We,Et.data):L.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ce,st,_t,Et.width,Et.height,bt,Et.data):F.texSubImage2D(F.TEXTURE_2D,ce,st,_t,_e,Pe,bt,We,Et);F.pixelStorei(F.UNPACK_ROW_LENGTH,ft),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,jn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,As),F.pixelStorei(F.UNPACK_SKIP_ROWS,Qn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Oo),ce===0&&H.generateMipmaps&&F.generateMipmap(Dt),xe.unbindTexture()},this.initRenderTarget=function(L){Te.get(L).__webglFramebuffer===void 0&&Xe.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Xe.setTextureCube(L,0):L.isData3DTexture?Xe.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Xe.setTexture2DArray(L,0):Xe.setTexture2D(L,0),xe.unbindTexture()},this.resetState=function(){b=0,T=0,A=null,xe.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var lr=["Round","Marker","Chisel","Ribbon","Taper","Pencil"],ps=["Shadeless","Shaded","Glow","Cutout"],ms=["None","Dots","Lines","Cross","Terrazzo","Stipple"],u1=["Off","Size","Opacity","Both","Color","All"],Xn={profile:"Round",color:"#202e42",width:5,opacity:100,pressure:"Size",response:100,material:"Shadeless",glow:65,pattern:"None",intensity:70,angle:0,contrast:60},Ca={width:[1,100],opacity:[0,100],response:[10,200],glow:[0,100],intensity:[0,100],angle:[0,180],contrast:[0,100]};function fu(n){return n?.lightColor!==void 0&&(typeof n.lightColor!="string"||!/^#[0-9a-f]{6}$/i.test(n.lightColor))||!n||!lr.includes(n.profile)||!ps.includes(n.material)||!ms.includes(n.pattern)||!u1.includes(n.pressure)||typeof n.color!="string"||!/^#[0-9a-f]{6}$/i.test(n.color)?!1:Object.entries(Ca).every(([e,[t,i]])=>Number.isInteger(n[e])&&n[e]>=t&&n[e]<=i)}function du(n){let e=Object.fromEntries(Object.keys(Xn).map(t=>[t,n[t]]));return n.lightColor&&(e.lightColor=n.lightColor),e}function Ra(n){return n.pressure==="Color"||n.pressure==="All"}function gs(n){let e=new Ne(n.color);if(!n.tone)return()=>e;let t=new Ne(n.brush.lightColor||"#ffffff"),i=new Ne;return(r,s=0)=>i.lerpColors(t,e,n.tone[r]*(1-s)+(n.tone[r+1]??n.tone[r])*s)}function pu(n,e){let t={color:n.color,p:[],brush:{...n},normal:e};return["Opacity","Both","All"].includes(n.pressure)&&(t.flow=[]),Ra(n)&&(t.tone=[]),t}function mu(n,e,t,i){let r=n.brush,s=i>0?Math.pow(Math.min(1,i),100/r.response):null,o=s!==null&&["Size","Both","All"].includes(r.pressure)?.25+s*1.35:1;n.p.push(...e,t*r.width*.5*o),n.tone&&n.tone.push(s??1),n.flow&&n.flow.push(s===null?1:.08+.92*s)}var gg=Math.pow(2,-24),gu=Symbol("SKIP_GENERATION");function h1(n){return n.index?n.index.count:n.attributes.position.count}function qn(n){return h1(n)/3}function f1(n,e=ArrayBuffer){return n>65535?new Uint32Array(new e(4*n)):new Uint16Array(new e(2*n))}function xg(n,e){if(!n.index){let t=n.attributes.position.count,i=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,r=f1(t,i);n.setIndex(new ut(r,1));for(let s=0;s<t;s++)r[s]=s}}function Wf(n,e){let t=qn(n),i=e||n.drawRange,r=i.start/3,s=(i.start+i.count)/3,o=Math.max(0,r),a=Math.min(t,s)-o;return[{offset:Math.floor(o),count:Math.floor(a)}]}function Xf(n,e){if(!n.groups||!n.groups.length)return Wf(n,e);let t=[],i=new Set,r=e||n.drawRange,s=r.start/3,o=(r.start+r.count)/3;for(let l of n.groups){let c=l.start/3,u=(l.start+l.count)/3;i.add(Math.max(s,c)),i.add(Math.min(o,u))}let a=Array.from(i.values()).sort((l,c)=>l-c);for(let l=0;l<a.length-1;l++){let c=a[l],u=a[l+1];t.push({offset:Math.floor(c),count:Math.floor(u-c)})}return t}function yg(n,e){let t=qn(n),i=Xf(n,e).sort((o,a)=>o.offset-a.offset),r=i[i.length-1];r.count=Math.min(t-r.offset,r.count);let s=0;return i.forEach(({count:o})=>s+=o),t!==s}function xu(n,e,t,i,r){let s=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,u=-1/0,f=1/0,h=1/0,p=1/0,g=-1/0,x=-1/0,m=-1/0;for(let d=e*6,v=(e+t)*6;d<v;d+=6){let M=n[d+0],_=n[d+1],y=M-_,b=M+_;y<s&&(s=y),b>l&&(l=b),M<f&&(f=M),M>g&&(g=M);let T=n[d+2],A=n[d+3],w=T-A,S=T+A;w<o&&(o=w),S>c&&(c=S),T<h&&(h=T),T>x&&(x=T);let E=n[d+4],R=n[d+5],C=E-R,P=E+R;C<a&&(a=C),P>u&&(u=P),E<p&&(p=E),E>m&&(m=E)}i[0]=s,i[1]=o,i[2]=a,i[3]=l,i[4]=c,i[5]=u,r[0]=f,r[1]=h,r[2]=p,r[3]=g,r[4]=x,r[5]=m}function vg(n,e=null,t=null,i=null){let r=n.attributes.position,s=n.index?n.index.array:null,o=qn(n),a=r.normalized,l;e===null?l=new Float32Array(o*6):l=e,t=t||0,i=i||o;let c=r.array,u=r.offset||0,f=3;r.isInterleavedBufferAttribute&&(f=r.data.stride);let h=["getX","getY","getZ"];for(let p=t;p<t+i;p++){let g=p*3,x=p*6,m=g+0,d=g+1,v=g+2;s&&(m=s[m],d=s[d],v=s[v]),a||(m=m*f+u,d=d*f+u,v=v*f+u);for(let M=0;M<3;M++){let _,y,b;a?(_=r[h[M]](m),y=r[h[M]](d),b=r[h[M]](v)):(_=c[m+M],y=c[d+M],b=c[v+M]);let T=_;y<T&&(T=y),b<T&&(T=b);let A=_;y>A&&(A=y),b>A&&(A=b);let w=(A-T)/2,S=M*2;l[x+S+0]=T+w,l[x+S+1]=w+(Math.abs(T)+w)*gg}}return l}function St(n,e,t){return t.min.x=e[n],t.min.y=e[n+1],t.min.z=e[n+2],t.max.x=e[n+3],t.max.y=e[n+4],t.max.z=e[n+5],t}function qf(n){let e=-1,t=-1/0;for(let i=0;i<3;i++){let r=n[i+3]-n[i];r>t&&(t=r,e=i)}return e}function Yf(n,e){e.set(n)}function Zf(n,e,t){let i,r;for(let s=0;s<3;s++){let o=s+3;i=n[s],r=e[s],t[s]=i<r?i:r,i=n[o],r=e[o],t[o]=i>r?i:r}}function Ia(n,e,t){for(let i=0;i<3;i++){let r=e[n+2*i],s=e[n+2*i+1],o=r-s,a=r+s;o<t[i]&&(t[i]=o),a>t[i+3]&&(t[i+3]=a)}}function xo(n){let e=n[3]-n[0],t=n[4]-n[1],i=n[5]-n[2];return 2*(e*t+t*i+i*e)}var cr=32,p1=(n,e)=>n.candidate-e.candidate,Nr=new Array(cr).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),yu=new Float32Array(6);function bg(n,e,t,i,r,s){let o=-1,a=0;if(s===0)o=qf(e),o!==-1&&(a=(e[o]+e[o+3])/2);else if(s===1)o=qf(n),o!==-1&&(a=m1(t,i,r,o));else if(s===2){let l=xo(n),c=1.25*r,u=i*6,f=(i+r)*6;for(let h=0;h<3;h++){let p=e[h],m=(e[h+3]-p)/cr;if(r<cr/4){let d=[...Nr];d.length=r;let v=0;for(let _=u;_<f;_+=6,v++){let y=d[v];y.candidate=t[_+2*h],y.count=0;let{bounds:b,leftCacheBounds:T,rightCacheBounds:A}=y;for(let w=0;w<3;w++)A[w]=1/0,A[w+3]=-1/0,T[w]=1/0,T[w+3]=-1/0,b[w]=1/0,b[w+3]=-1/0;Ia(_,t,b)}d.sort(p1);let M=r;for(let _=0;_<M;_++){let y=d[_];for(;_+1<M&&d[_+1].candidate===y.candidate;)d.splice(_+1,1),M--}for(let _=u;_<f;_+=6){let y=t[_+2*h];for(let b=0;b<M;b++){let T=d[b];y>=T.candidate?Ia(_,t,T.rightCacheBounds):(Ia(_,t,T.leftCacheBounds),T.count++)}}for(let _=0;_<M;_++){let y=d[_],b=y.count,T=r-y.count,A=y.leftCacheBounds,w=y.rightCacheBounds,S=0;b!==0&&(S=xo(A)/l);let E=0;T!==0&&(E=xo(w)/l);let R=1+1.25*(S*b+E*T);R<c&&(o=h,c=R,a=y.candidate)}}else{for(let M=0;M<cr;M++){let _=Nr[M];_.count=0,_.candidate=p+m+M*m;let y=_.bounds;for(let b=0;b<3;b++)y[b]=1/0,y[b+3]=-1/0}for(let M=u;M<f;M+=6){let b=~~((t[M+2*h]-p)/m);b>=cr&&(b=cr-1);let T=Nr[b];T.count++,Ia(M,t,T.bounds)}let d=Nr[cr-1];Yf(d.bounds,d.rightCacheBounds);for(let M=cr-2;M>=0;M--){let _=Nr[M],y=Nr[M+1];Zf(_.bounds,y.rightCacheBounds,_.rightCacheBounds)}let v=0;for(let M=0;M<cr-1;M++){let _=Nr[M],y=_.count,b=_.bounds,A=Nr[M+1].rightCacheBounds;y!==0&&(v===0?Yf(b,yu):Zf(b,yu,yu)),v+=y;let w=0,S=0;v!==0&&(w=xo(yu)/l);let E=r-v;E!==0&&(S=xo(A)/l);let R=1+1.25*(w*v+S*E);R<c&&(o=h,c=R,a=_.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${s} used.`);return{axis:o,pos:a}}function m1(n,e,t,i){let r=0;for(let s=e,o=e+t;s<o;s++)r+=n[s*6+i*2];return r/t}var yo=class{constructor(){this.boundingData=new Float32Array(6)}};function Sg(n,e,t,i,r,s){let o=i,a=i+r-1,l=s.pos,c=s.axis*2;for(;;){for(;o<=a&&t[o*6+c]<l;)o++;for(;o<=a&&t[a*6+c]>=l;)a--;if(o<a){for(let u=0;u<3;u++){let f=e[o*3+u];e[o*3+u]=e[a*3+u],e[a*3+u]=f}for(let u=0;u<6;u++){let f=t[o*6+u];t[o*6+u]=t[a*6+u],t[a*6+u]=f}o++,a--}else return o}}function wg(n,e,t,i,r,s){let o=i,a=i+r-1,l=s.pos,c=s.axis*2;for(;;){for(;o<=a&&t[o*6+c]<l;)o++;for(;o<=a&&t[a*6+c]>=l;)a--;if(o<a){let u=n[o];n[o]=n[a],n[a]=u;for(let f=0;f<6;f++){let h=t[o*6+f];t[o*6+f]=t[a*6+f],t[a*6+f]=h}o++,a--}else return o}}function Ft(n,e){return e[n+15]===65535}function Wt(n,e){return e[n+6]}function jt(n,e){return e[n+14]}function cn(n){return n+8}function un(n,e){return e[n+6]}function vu(n,e){return e[n+7]}var Tg,Pa,_u,Ag,g1=Math.pow(2,32);function Mu(n){return"count"in n?1:1+Mu(n.left)+Mu(n.right)}function Eg(n,e,t){return Tg=new Float32Array(t),Pa=new Uint32Array(t),_u=new Uint16Array(t),Ag=new Uint8Array(t),Jf(n,e)}function Jf(n,e){let t=n/4,i=n/2,r="count"in e,s=e.boundingData;for(let o=0;o<6;o++)Tg[t+o]=s[o];if(r)if(e.buffer){let o=e.buffer;Ag.set(new Uint8Array(o),n);for(let a=n,l=n+o.byteLength;a<l;a+=32){let c=a/2;Ft(c,_u)||(Pa[a/4+6]+=t)}return n+o.byteLength}else{let o=e.offset,a=e.count;return Pa[t+6]=o,_u[i+14]=a,_u[i+15]=65535,n+32}else{let o=e.left,a=e.right,l=e.splitAxis,c;if(c=Jf(n+32,o),c/4>g1)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return Pa[t+6]=c/4,c=Jf(c,a),Pa[t+7]=l,c}}function x1(n,e){let t=(n.index?n.index.count:n.attributes.position.count)/3,i=t>2**16,r=i?4:2,s=e?new SharedArrayBuffer(t*r):new ArrayBuffer(t*r),o=i?new Uint32Array(s):new Uint16Array(s);for(let a=0,l=o.length;a<l;a++)o[a]=a;return o}function y1(n,e,t,i,r){let{maxDepth:s,verbose:o,maxLeafTris:a,strategy:l,onProgress:c,indirect:u}=r,f=n._indirectBuffer,h=n.geometry,p=h.index?h.index.array:null,g=u?wg:Sg,x=qn(h),m=new Float32Array(6),d=!1,v=new yo;return xu(e,t,i,v.boundingData,m),_(v,t,i,m),v;function M(y){c&&c(y/x)}function _(y,b,T,A=null,w=0){if(!d&&w>=s&&(d=!0,o&&(console.warn(`MeshBVH: Max depth of ${s} reached when generating BVH. Consider increasing maxDepth.`),console.warn(h))),T<=a||w>=s)return M(b+T),y.offset=b,y.count=T,y;let S=bg(y.boundingData,A,e,b,T,l);if(S.axis===-1)return M(b+T),y.offset=b,y.count=T,y;let E=g(f,p,e,b,T,S);if(E===b||E===b+T)M(b+T),y.offset=b,y.count=T;else{y.splitAxis=S.axis;let R=new yo,C=b,P=E-b;y.left=R,xu(e,C,P,R.boundingData,m),_(R,C,P,m,w+1);let N=new yo,B=E,z=T-P;y.right=N,xu(e,B,z,N.boundingData,m),_(N,B,z,m,w+1)}return y}}function Cg(n,e){let t=n.geometry;e.indirect&&(n._indirectBuffer=x1(t,e.useSharedArrayBuffer),yg(t,e.range)&&!e.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),n._indirectBuffer||xg(t,e);let i=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,r=Wf(t,e.range),s=vg(t,null,r[0].offset,r[0].count),o=e.indirect?r:Xf(t,e.range);n._roots=o.map(a=>{let l=y1(n,s,a.offset,a.count,e),c=Mu(l),u=new i(32*c);return Eg(0,l,u),u})}var Yn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let i=1/0,r=-1/0;for(let s=0,o=e.length;s<o;s++){let l=e[s][t];i=l<i?l:i,r=l>r?l:r}this.min=i,this.max=r}setFromPoints(e,t){let i=1/0,r=-1/0;for(let s=0,o=t.length;s<o;s++){let a=t[s],l=e.dot(a);i=l<i?l:i,r=l>r?l:r}this.min=i,this.max=r}isSeparated(e){return this.min>e.max||e.min>this.max}};Yn.prototype.setFromBox=(function(){let n=new D;return function(t,i){let r=i.min,s=i.max,o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let u=0;u<=1;u++){n.x=r.x*l+s.x*(1-l),n.y=r.y*c+s.y*(1-c),n.z=r.z*u+s.z*(1-u);let f=t.dot(n);o=Math.min(f,o),a=Math.max(f,a)}this.min=o,this.max=a}})();var SC=(function(){let n=new Yn;return function(t,i){let r=t.points,s=t.satAxes,o=t.satBounds,a=i.points,l=i.satAxes,c=i.satBounds;for(let u=0;u<3;u++){let f=o[u],h=s[u];if(n.setFromPoints(h,a),f.isSeparated(n))return!1}for(let u=0;u<3;u++){let f=c[u],h=l[u];if(n.setFromPoints(h,r),f.isSeparated(n))return!1}}})();var v1=(function(){let n=new D,e=new D,t=new D;return function(r,s,o){let a=r.start,l=n,c=s.start,u=e;t.subVectors(a,c),n.subVectors(r.end,r.start),e.subVectors(s.end,s.start);let f=t.dot(u),h=u.dot(l),p=u.dot(u),g=t.dot(l),m=l.dot(l)*p-h*h,d,v;m!==0?d=(f*h-g*p)/m:d=0,v=(f+d*h)/p,o.x=d,o.y=v}})(),Da=(function(){let n=new Je,e=new D,t=new D;return function(r,s,o,a){v1(r,s,n);let l=n.x,c=n.y;if(l>=0&&l<=1&&c>=0&&c<=1){r.at(l,o),s.at(c,a);return}else if(l>=0&&l<=1){c<0?s.at(0,a):s.at(1,a),r.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?r.at(0,o):r.at(1,o),s.closestPointToPoint(o,!0,a);return}else{let u;l<0?u=r.start:u=r.end;let f;c<0?f=s.start:f=s.end;let h=e,p=t;if(r.closestPointToPoint(f,!0,e),s.closestPointToPoint(u,!0,t),h.distanceToSquared(f)<=p.distanceToSquared(u)){o.copy(h),a.copy(f);return}else{o.copy(u),a.copy(p);return}}}})(),Rg=(function(){let n=new D,e=new D,t=new mn,i=new Un;return function(s,o){let{radius:a,center:l}=s,{a:c,b:u,c:f}=o;if(i.start=c,i.end=u,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a||(i.start=c,i.end=f,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a)||(i.start=u,i.end=f,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a))return!0;let x=o.getPlane(t);if(Math.abs(x.distanceToPoint(l))<=a){let d=x.projectPoint(l,e);if(o.containsPoint(d))return!0}return!1}})();var _1=["x","y","z"],ur=1e-15,Ig=ur*ur;function pi(n){return Math.abs(n)<ur}var vn=class extends gn{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new D),this.satBounds=new Array(4).fill().map(()=>new Yn),this.points=[this.a,this.b,this.c],this.plane=new mn,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new Un,this.needsUpdate=!0}intersectsSphere(e){return Rg(e,this)}update(){let e=this.a,t=this.b,i=this.c,r=this.points,s=this.satAxes,o=this.satBounds,a=s[0],l=o[0];this.getNormal(a),l.setFromPoints(a,r);let c=s[1],u=o[1];c.subVectors(e,t),u.setFromPoints(c,r);let f=s[2],h=o[2];f.subVectors(t,i),h.setFromPoints(f,r);let p=s[3],g=o[3];p.subVectors(i,e),g.setFromPoints(p,r);let x=c.length(),m=f.length(),d=p.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,x<ur?m<ur||d<ur?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(i)):m<ur?d<ur?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):d<ur&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(i),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(a,e),this.needsUpdate=!1}};vn.prototype.closestPointToSegment=(function(){let n=new D,e=new D,t=new Un;return function(r,s=null,o=null){let{start:a,end:l}=r,c=this.points,u,f=1/0;for(let h=0;h<3;h++){let p=(h+1)%3;t.start.copy(c[h]),t.end.copy(c[p]),Da(t,r,n,e),u=n.distanceToSquared(e),u<f&&(f=u,s&&s.copy(n),o&&o.copy(e))}return this.closestPointToPoint(a,n),u=a.distanceToSquared(n),u<f&&(f=u,s&&s.copy(n),o&&o.copy(a)),this.closestPointToPoint(l,n),u=l.distanceToSquared(n),u<f&&(f=u,s&&s.copy(n),o&&o.copy(l)),Math.sqrt(f)}})();vn.prototype.intersectsTriangle=(function(){let n=new vn,e=new Yn,t=new Yn,i=new D,r=new D,s=new D,o=new D,a=new Un,l=new Un,c=new D,u=new Je,f=new Je;function h(M,_,y,b){let T=i;!M.isDegenerateIntoPoint&&!M.isDegenerateIntoSegment?T.copy(M.plane.normal):T.copy(_.plane.normal);let A=M.satBounds,w=M.satAxes;for(let R=1;R<4;R++){let C=A[R],P=w[R];if(e.setFromPoints(P,_.points),C.isSeparated(e)||(o.copy(T).cross(P),e.setFromPoints(o,M.points),t.setFromPoints(o,_.points),e.isSeparated(t)))return!1}let S=_.satBounds,E=_.satAxes;for(let R=1;R<4;R++){let C=S[R],P=E[R];if(e.setFromPoints(P,M.points),C.isSeparated(e)||(o.crossVectors(T,P),e.setFromPoints(o,M.points),t.setFromPoints(o,_.points),e.isSeparated(t)))return!1}return y&&(b||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),y.start.set(0,0,0),y.end.set(0,0,0)),!0}function p(M,_,y,b,T,A,w,S,E,R,C){let P=w/(w-S);R.x=b+(T-b)*P,C.start.subVectors(_,M).multiplyScalar(P).add(M),P=w/(w-E),R.y=b+(A-b)*P,C.end.subVectors(y,M).multiplyScalar(P).add(M)}function g(M,_,y,b,T,A,w,S,E,R,C){if(T>0)p(M.c,M.a,M.b,b,_,y,E,w,S,R,C);else if(A>0)p(M.b,M.a,M.c,y,_,b,S,w,E,R,C);else if(S*E>0||w!=0)p(M.a,M.b,M.c,_,y,b,w,S,E,R,C);else if(S!=0)p(M.b,M.a,M.c,y,_,b,S,w,E,R,C);else if(E!=0)p(M.c,M.a,M.b,b,_,y,E,w,S,R,C);else return!0;return!1}function x(M,_,y,b){let T=_.degenerateSegment,A=M.plane.distanceToPoint(T.start),w=M.plane.distanceToPoint(T.end);return pi(A)?pi(w)?h(M,_,y,b):(y&&(y.start.copy(T.start),y.end.copy(T.start)),M.containsPoint(T.start)):pi(w)?(y&&(y.start.copy(T.end),y.end.copy(T.end)),M.containsPoint(T.end)):M.plane.intersectLine(T,i)!=null?(y&&(y.start.copy(i),y.end.copy(i)),M.containsPoint(i)):!1}function m(M,_,y){let b=_.a;return pi(M.plane.distanceToPoint(b))&&M.containsPoint(b)?(y&&(y.start.copy(b),y.end.copy(b)),!0):!1}function d(M,_,y){let b=M.degenerateSegment,T=_.a;return b.closestPointToPoint(T,!0,i),T.distanceToSquared(i)<Ig?(y&&(y.start.copy(T),y.end.copy(T)),!0):!1}function v(M,_,y,b){if(M.isDegenerateIntoSegment)if(_.isDegenerateIntoSegment){let T=M.degenerateSegment,A=_.degenerateSegment,w=r,S=s;T.delta(w),A.delta(S);let E=i.subVectors(A.start,T.start),R=w.x*S.y-w.y*S.x;if(pi(R))return!1;let C=(E.x*S.y-E.y*S.x)/R,P=-(w.x*E.y-w.y*E.x)/R;if(C<0||C>1||P<0||P>1)return!1;let N=T.start.z+w.z*C,B=A.start.z+S.z*P;return pi(N-B)?(y&&(y.start.copy(T.start).addScaledVector(w,C),y.end.copy(T.start).addScaledVector(w,C)),!0):!1}else return _.isDegenerateIntoPoint?d(M,_,y):x(_,M,y,b);else{if(M.isDegenerateIntoPoint)return _.isDegenerateIntoPoint?_.a.distanceToSquared(M.a)<Ig?(y&&(y.start.copy(M.a),y.end.copy(M.a)),!0):!1:_.isDegenerateIntoSegment?d(_,M,y):m(_,M,y);if(_.isDegenerateIntoPoint)return m(M,_,y);if(_.isDegenerateIntoSegment)return x(M,_,y,b)}}return function(_,y=null,b=!1){this.needsUpdate&&this.update(),_.isExtendedTriangle?_.needsUpdate&&_.update():(n.copy(_),n.update(),_=n);let T=v(this,_,y,b);if(T!==void 0)return T;let A=this.plane,w=_.plane,S=w.distanceToPoint(this.a),E=w.distanceToPoint(this.b),R=w.distanceToPoint(this.c);pi(S)&&(S=0),pi(E)&&(E=0),pi(R)&&(R=0);let C=S*E,P=S*R;if(C>0&&P>0)return!1;let N=A.distanceToPoint(_.a),B=A.distanceToPoint(_.b),z=A.distanceToPoint(_.c);pi(N)&&(N=0),pi(B)&&(B=0),pi(z)&&(z=0);let O=N*B,J=N*z;if(O>0&&J>0)return!1;r.copy(A.normal),s.copy(w.normal);let ee=r.cross(s),V=0,te=Math.abs(ee.x),fe=Math.abs(ee.y);fe>te&&(te=fe,V=1),Math.abs(ee.z)>te&&(V=2);let re=_1[V],W=this.a[re],G=this.b[re],$=this.c[re],K=_.a[re],oe=_.b[re],Fe=_.c[re];if(g(this,W,G,$,C,P,S,E,R,u,a))return h(this,_,y,b);if(g(_,K,oe,Fe,O,J,N,B,z,f,l))return h(this,_,y,b);if(u.y<u.x){let it=u.y;u.y=u.x,u.x=it,c.copy(a.start),a.start.copy(a.end),a.end.copy(c)}if(f.y<f.x){let it=f.y;f.y=f.x,f.x=it,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return u.y<f.x||f.y<u.x?!1:(y&&(f.x>u.x?y.start.copy(l.start):y.start.copy(a.start),f.y<u.y?y.end.copy(l.end):y.end.copy(a.end)),!0)}})();vn.prototype.distanceToPoint=(function(){let n=new D;return function(t){return this.closestPointToPoint(t,n),t.distanceTo(n)}})();vn.prototype.distanceToTriangle=(function(){let n=new D,e=new D,t=["a","b","c"],i=new Un,r=new Un;return function(o,a=null,l=null){let c=a||l?i:null;if(this.intersectsTriangle(o,c))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let u=1/0;for(let f=0;f<3;f++){let h,p=t[f],g=o[p];this.closestPointToPoint(g,n),h=g.distanceToSquared(n),h<u&&(u=h,a&&a.copy(n),l&&l.copy(g));let x=this[p];o.closestPointToPoint(x,n),h=x.distanceToSquared(n),h<u&&(u=h,a&&a.copy(x),l&&l.copy(n))}for(let f=0;f<3;f++){let h=t[f],p=t[(f+1)%3];i.set(this[h],this[p]);for(let g=0;g<3;g++){let x=t[g],m=t[(g+1)%3];r.set(o[x],o[m]),Da(i,r,n,e);let d=n.distanceToSquared(e);d<u&&(u=d,a&&a.copy(n),l&&l.copy(e))}}return Math.sqrt(u)}})();var Vt=class{constructor(e,t,i){this.isOrientedBox=!0,this.min=new D,this.max=new D,this.matrix=new Ue,this.invMatrix=new Ue,this.points=new Array(8).fill().map(()=>new D),this.satAxes=new Array(3).fill().map(()=>new D),this.satBounds=new Array(3).fill().map(()=>new Yn),this.alignedSatBounds=new Array(3).fill().map(()=>new Yn),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),i&&this.matrix.copy(i)}set(e,t,i){this.min.copy(e),this.max.copy(t),this.matrix.copy(i),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};Vt.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,i=this.max,r=this.points;for(let c=0;c<=1;c++)for(let u=0;u<=1;u++)for(let f=0;f<=1;f++){let h=1*c|2*u|4*f,p=r[h];p.x=c?i.x:t.x,p.y=u?i.y:t.y,p.z=f?i.z:t.z,p.applyMatrix4(e)}let s=this.satBounds,o=this.satAxes,a=r[0];for(let c=0;c<3;c++){let u=o[c],f=s[c],h=1<<c,p=r[h];u.subVectors(a,p),f.setFromPoints(u,r)}let l=this.alignedSatBounds;l[0].setFromPointsField(r,"x"),l[1].setFromPointsField(r,"y"),l[2].setFromPointsField(r,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Vt.prototype.intersectsBox=(function(){let n=new Yn;return function(t){this.needsUpdate&&this.update();let i=t.min,r=t.max,s=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(n.min=i.x,n.max=r.x,a[0].isSeparated(n)||(n.min=i.y,n.max=r.y,a[1].isSeparated(n))||(n.min=i.z,n.max=r.z,a[2].isSeparated(n)))return!1;for(let l=0;l<3;l++){let c=o[l],u=s[l];if(n.setFromBox(c,t),u.isSeparated(n))return!1}return!0}})();Vt.prototype.intersectsTriangle=(function(){let n=new vn,e=new Array(3),t=new Yn,i=new Yn,r=new D;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(n.copy(o),n.update(),o=n);let a=this.satBounds,l=this.satAxes;e[0]=o.a,e[1]=o.b,e[2]=o.c;for(let h=0;h<3;h++){let p=a[h],g=l[h];if(t.setFromPoints(g,e),p.isSeparated(t))return!1}let c=o.satBounds,u=o.satAxes,f=this.points;for(let h=0;h<3;h++){let p=c[h],g=u[h];if(t.setFromPoints(g,f),p.isSeparated(t))return!1}for(let h=0;h<3;h++){let p=l[h];for(let g=0;g<4;g++){let x=u[g];if(r.crossVectors(p,x),t.setFromPoints(r,e),i.setFromPoints(r,f),t.isSeparated(i))return!1}}return!0}})();Vt.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();Vt.prototype.distanceToPoint=(function(){let n=new D;return function(t){return this.closestPointToPoint(t,n),t.distanceTo(n)}})();Vt.prototype.distanceToBox=(function(){let n=["x","y","z"],e=new Array(12).fill().map(()=>new Un),t=new Array(12).fill().map(()=>new Un),i=new D,r=new D;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(r),this.closestPointToPoint(r,i),o.closestPointToPoint(i,r),l&&l.copy(i),c&&c.copy(r)),0;let u=a*a,f=o.min,h=o.max,p=this.points,g=1/0;for(let m=0;m<8;m++){let d=p[m];r.copy(d).clamp(f,h);let v=d.distanceToSquared(r);if(v<g&&(g=v,l&&l.copy(d),c&&c.copy(r),v<u))return Math.sqrt(v)}let x=0;for(let m=0;m<3;m++)for(let d=0;d<=1;d++)for(let v=0;v<=1;v++){let M=(m+1)%3,_=(m+2)%3,y=d<<M|v<<_,b=1<<m|d<<M|v<<_,T=p[y],A=p[b];e[x].set(T,A);let S=n[m],E=n[M],R=n[_],C=t[x],P=C.start,N=C.end;P[S]=f[S],P[E]=d?f[E]:h[E],P[R]=v?f[R]:h[E],N[S]=h[S],N[E]=d?f[E]:h[E],N[R]=v?f[R]:h[E],x++}for(let m=0;m<=1;m++)for(let d=0;d<=1;d++)for(let v=0;v<=1;v++){r.x=m?h.x:f.x,r.y=d?h.y:f.y,r.z=v?h.z:f.z,this.closestPointToPoint(r,i);let M=r.distanceToSquared(i);if(M<g&&(g=M,l&&l.copy(i),c&&c.copy(r),M<u))return Math.sqrt(M)}for(let m=0;m<12;m++){let d=e[m];for(let v=0;v<12;v++){let M=t[v];Da(d,M,i,r);let _=i.distanceToSquared(r);if(_<g&&(g=_,l&&l.copy(i),c&&c.copy(r),_<u))return Math.sqrt(_)}}return Math.sqrt(g)}})();var Fr=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}};var $f=class extends Fr{constructor(){super(()=>new vn)}},Nn=new $f;var Kf=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=i=>{t&&e.push(t),t=i,this.float32Array=new Float32Array(i),this.uint16Array=new Uint16Array(i),this.uint32Array=new Uint32Array(i)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},ht=new Kf;var Br,_o,vo=[],Su=new Fr(()=>new at);function Pg(n,e,t,i,r,s){Br=Su.getPrimitive(),_o=Su.getPrimitive(),vo.push(Br,_o),ht.setBuffer(n._roots[e]);let o=jf(0,n.geometry,t,i,r,s);ht.clearBuffer(),Su.releasePrimitive(Br),Su.releasePrimitive(_o),vo.pop(),vo.pop();let a=vo.length;return a>0&&(_o=vo[a-1],Br=vo[a-2]),o}function jf(n,e,t,i,r=null,s=0,o=0){let{float32Array:a,uint16Array:l,uint32Array:c}=ht,u=n*2;if(Ft(u,l)){let h=Wt(n,c),p=jt(u,l);return St(n,a,Br),i(h,p,!1,o,s+n,Br)}else{let S=function(R){let{uint16Array:C,uint32Array:P}=ht,N=R*2;for(;!Ft(N,C);)R=cn(R),N=R*2;return Wt(R,P)},E=function(R){let{uint16Array:C,uint32Array:P}=ht,N=R*2;for(;!Ft(N,C);)R=un(R,P),N=R*2;return Wt(R,P)+jt(N,C)},h=cn(n),p=un(n,c),g=h,x=p,m,d,v,M;if(r&&(v=Br,M=_o,St(g,a,v),St(x,a,M),m=r(v),d=r(M),d<m)){g=p,x=h;let R=m;m=d,d=R,v=M}v||(v=Br,St(g,a,v));let _=Ft(g*2,l),y=t(v,_,m,o+1,s+g),b;if(y===2){let R=S(g),P=E(g)-R;b=i(R,P,!0,o+1,s+g,v)}else b=y&&jf(g,e,t,i,r,s,o+1);if(b)return!0;M=_o,St(x,a,M);let T=Ft(x*2,l),A=t(M,T,d,o+1,s+x),w;if(A===2){let R=S(x),P=E(x)-R;w=i(R,P,!0,o+1,s+x,M)}else w=A&&jf(x,e,t,i,r,s,o+1);return!!w}}var Ua=new D,ed=new D;function Lg(n,e,t={},i=0,r=1/0){let s=i*i,o=r*r,a=1/0,l=null;if(n.shapecast({boundsTraverseOrder:u=>(Ua.copy(e).clamp(u.min,u.max),Ua.distanceToSquared(e)),intersectsBounds:(u,f,h)=>h<a&&h<o,intersectsTriangle:(u,f)=>{u.closestPointToPoint(e,Ua);let h=e.distanceToSquared(Ua);return h<a&&(ed.copy(Ua),a=h,l=f),h<s}}),a===1/0)return null;let c=Math.sqrt(a);return t.point?t.point.copy(ed):t.point=ed.clone(),t.distance=c,t.faceIndex=l,t}var wu=parseInt("180")>=169,b1=parseInt("180")<=161,xs=new D,ys=new D,vs=new D,Tu=new Je,Au=new Je,Eu=new Je,Dg=new D,Ug=new D,Ng=new D,Na=new D;function S1(n,e,t,i,r,s,o,a){let l;if(s===yn?l=n.intersectTriangle(i,t,e,!0,r):l=n.intersectTriangle(e,t,i,s!==kt,r),l===null)return null;let c=n.origin.distanceTo(r);return c<o||c>a?null:{distance:c,point:r.clone()}}function w1(n,e,t,i,r,s,o,a,l,c,u){xs.fromBufferAttribute(e,s),ys.fromBufferAttribute(e,o),vs.fromBufferAttribute(e,a);let f=S1(n,xs,ys,vs,Na,l,c,u);if(f){if(i){Tu.fromBufferAttribute(i,s),Au.fromBufferAttribute(i,o),Eu.fromBufferAttribute(i,a),f.uv=new Je;let p=gn.getInterpolation(Na,xs,ys,vs,Tu,Au,Eu,f.uv);wu||(f.uv=p)}if(r){Tu.fromBufferAttribute(r,s),Au.fromBufferAttribute(r,o),Eu.fromBufferAttribute(r,a),f.uv1=new Je;let p=gn.getInterpolation(Na,xs,ys,vs,Tu,Au,Eu,f.uv1);wu||(f.uv1=p),b1&&(f.uv2=f.uv1)}if(t){Dg.fromBufferAttribute(t,s),Ug.fromBufferAttribute(t,o),Ng.fromBufferAttribute(t,a),f.normal=new D;let p=gn.getInterpolation(Na,xs,ys,vs,Dg,Ug,Ng,f.normal);f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1),wu||(f.normal=p)}let h={a:s,b:o,c:a,normal:new D,materialIndex:0};if(gn.getNormal(xs,ys,vs,h.normal),f.face=h,f.faceIndex=s,wu){let p=new D;gn.getBarycoord(Na,xs,ys,vs,p),f.barycoord=p}}return f}function Mo(n,e,t,i,r,s,o){let a=i*3,l=a+0,c=a+1,u=a+2,f=n.index;n.index&&(l=f.getX(l),c=f.getX(c),u=f.getX(u));let{position:h,normal:p,uv:g,uv1:x}=n.attributes,m=w1(t,h,p,g,x,l,c,u,e,s,o);return m?(m.faceIndex=i,r&&r.push(m),m):null}function wt(n,e,t,i){let r=n.a,s=n.b,o=n.c,a=e,l=e+1,c=e+2;t&&(a=t.getX(a),l=t.getX(l),c=t.getX(c)),r.x=i.getX(a),r.y=i.getY(a),r.z=i.getZ(a),s.x=i.getX(l),s.y=i.getY(l),s.z=i.getZ(l),o.x=i.getX(c),o.y=i.getY(c),o.z=i.getZ(c)}function Fg(n,e,t,i,r,s,o,a){let{geometry:l,_indirectBuffer:c}=n;for(let u=i,f=i+r;u<f;u++)Mo(l,e,t,u,s,o,a)}function Bg(n,e,t,i,r,s,o){let{geometry:a,_indirectBuffer:l}=n,c=1/0,u=null;for(let f=i,h=i+r;f<h;f++){let p;p=Mo(a,e,t,f,null,s,o),p&&p.distance<c&&(u=p,c=p.distance)}return u}function Og(n,e,t,i,r,s,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let u=n,f=e+n;u<f;u++){let h;if(h=u,wt(o,h*3,l,c),o.needsUpdate=!0,i(o,h,r,s))return!0}return!1}function kg(n,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=n.geometry,i=t.index?t.index.array:null,r=t.attributes.position,s,o,a,l,c=0,u=n._roots;for(let h=0,p=u.length;h<p;h++)s=u[h],o=new Uint32Array(s),a=new Uint16Array(s),l=new Float32Array(s),f(0,c),c+=s.byteLength;function f(h,p,g=!1){let x=h*2;if(a[x+15]===65535){let d=o[h+6],v=a[x+14],M=1/0,_=1/0,y=1/0,b=-1/0,T=-1/0,A=-1/0;for(let w=3*d,S=3*(d+v);w<S;w++){let E=i[w],R=r.getX(E),C=r.getY(E),P=r.getZ(E);R<M&&(M=R),R>b&&(b=R),C<_&&(_=C),C>T&&(T=C),P<y&&(y=P),P>A&&(A=P)}return l[h+0]!==M||l[h+1]!==_||l[h+2]!==y||l[h+3]!==b||l[h+4]!==T||l[h+5]!==A?(l[h+0]=M,l[h+1]=_,l[h+2]=y,l[h+3]=b,l[h+4]=T,l[h+5]=A,!0):!1}else{let d=h+8,v=o[h+6],M=d+p,_=v+p,y=g,b=!1,T=!1;e?y||(b=e.has(M),T=e.has(_),y=!b&&!T):(b=!0,T=!0);let A=y||b,w=y||T,S=!1;A&&(S=f(d,p,y));let E=!1;w&&(E=f(v,p,y));let R=S||E;if(R)for(let C=0;C<3;C++){let P=d+C,N=v+C,B=l[P],z=l[P+3],O=l[N],J=l[N+3];l[h+C]=B<O?B:O,l[h+C+3]=z>J?z:J}return R}}}function mi(n,e,t,i,r){let s,o,a,l,c,u,f=1/t.direction.x,h=1/t.direction.y,p=1/t.direction.z,g=t.origin.x,x=t.origin.y,m=t.origin.z,d=e[n],v=e[n+3],M=e[n+1],_=e[n+3+1],y=e[n+2],b=e[n+3+2];return f>=0?(s=(d-g)*f,o=(v-g)*f):(s=(v-g)*f,o=(d-g)*f),h>=0?(a=(M-x)*h,l=(_-x)*h):(a=(_-x)*h,l=(M-x)*h),s>l||a>o||((a>s||isNaN(s))&&(s=a),(l<o||isNaN(o))&&(o=l),p>=0?(c=(y-m)*p,u=(b-m)*p):(c=(b-m)*p,u=(y-m)*p),s>u||c>o)?!1:((c>s||s!==s)&&(s=c),(u<o||o!==o)&&(o=u),s<=r&&o>=i)}function zg(n,e,t,i,r,s,o,a){let{geometry:l,_indirectBuffer:c}=n;for(let u=i,f=i+r;u<f;u++){let h=c?c[u]:u;Mo(l,e,t,h,s,o,a)}}function Vg(n,e,t,i,r,s,o){let{geometry:a,_indirectBuffer:l}=n,c=1/0,u=null;for(let f=i,h=i+r;f<h;f++){let p;p=Mo(a,e,t,l?l[f]:f,null,s,o),p&&p.distance<c&&(u=p,c=p.distance)}return u}function Hg(n,e,t,i,r,s,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let u=n,f=e+n;u<f;u++){let h;if(h=t.resolveTriangleIndex(u),wt(o,h*3,l,c),o.needsUpdate=!0,i(o,h,r,s))return!0}return!1}function Gg(n,e,t,i,r,s,o){ht.setBuffer(n._roots[e]),td(0,n,t,i,r,s,o),ht.clearBuffer()}function td(n,e,t,i,r,s,o){let{float32Array:a,uint16Array:l,uint32Array:c}=ht,u=n*2;if(Ft(u,l)){let h=Wt(n,c),p=jt(u,l);Fg(e,t,i,h,p,r,s,o)}else{let h=cn(n);mi(h,a,i,s,o)&&td(h,e,t,i,r,s,o);let p=un(n,c);mi(p,a,i,s,o)&&td(p,e,t,i,r,s,o)}}var T1=["x","y","z"];function Wg(n,e,t,i,r,s){ht.setBuffer(n._roots[e]);let o=nd(0,n,t,i,r,s);return ht.clearBuffer(),o}function nd(n,e,t,i,r,s){let{float32Array:o,uint16Array:a,uint32Array:l}=ht,c=n*2;if(Ft(c,a)){let f=Wt(n,l),h=jt(c,a);return Bg(e,t,i,f,h,r,s)}else{let f=vu(n,l),h=T1[f],g=i.direction[h]>=0,x,m;g?(x=cn(n),m=un(n,l)):(x=un(n,l),m=cn(n));let v=mi(x,o,i,r,s)?nd(x,e,t,i,r,s):null;if(v){let y=v.point[h];if(g?y<=o[m+f]:y>=o[m+f+3])return v}let _=mi(m,o,i,r,s)?nd(m,e,t,i,r,s):null;return v&&_?v.distance<=_.distance?v:_:v||_||null}}var Cu=new at,bo=new vn,So=new vn,Fa=new Ue,Xg=new Vt,Ru=new Vt;function qg(n,e,t,i){ht.setBuffer(n._roots[e]);let r=id(0,n,t,i);return ht.clearBuffer(),r}function id(n,e,t,i,r=null){let{float32Array:s,uint16Array:o,uint32Array:a}=ht,l=n*2;if(r===null&&(t.boundingBox||t.computeBoundingBox(),Xg.set(t.boundingBox.min,t.boundingBox.max,i),r=Xg),Ft(l,o)){let u=e.geometry,f=u.index,h=u.attributes.position,p=t.index,g=t.attributes.position,x=Wt(n,a),m=jt(l,o);if(Fa.copy(i).invert(),t.boundsTree)return St(n,s,Ru),Ru.matrix.copy(Fa),Ru.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:v=>Ru.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(i),v.b.applyMatrix4(i),v.c.applyMatrix4(i),v.needsUpdate=!0;for(let M=x*3,_=(m+x)*3;M<_;M+=3)if(wt(So,M,f,h),So.needsUpdate=!0,v.intersectsTriangle(So))return!0;return!1}});{let d=qn(t);for(let v=x*3,M=(m+x)*3;v<M;v+=3){wt(bo,v,f,h),bo.a.applyMatrix4(Fa),bo.b.applyMatrix4(Fa),bo.c.applyMatrix4(Fa),bo.needsUpdate=!0;for(let _=0,y=d*3;_<y;_+=3)if(wt(So,_,p,g),So.needsUpdate=!0,bo.intersectsTriangle(So))return!0}}}else{let u=n+8,f=a[n+6];return St(u,s,Cu),!!(r.intersectsBox(Cu)&&id(u,e,t,i,r)||(St(f,s,Cu),r.intersectsBox(Cu)&&id(f,e,t,i,r)))}}var Iu=new Ue,rd=new Vt,Ba=new Vt,A1=new D,E1=new D,C1=new D,R1=new D;function Yg(n,e,t,i={},r={},s=0,o=1/0){e.boundingBox||e.computeBoundingBox(),rd.set(e.boundingBox.min,e.boundingBox.max,t),rd.needsUpdate=!0;let a=n.geometry,l=a.attributes.position,c=a.index,u=e.attributes.position,f=e.index,h=Nn.getPrimitive(),p=Nn.getPrimitive(),g=A1,x=E1,m=null,d=null;r&&(m=C1,d=R1);let v=1/0,M=null,_=null;return Iu.copy(t).invert(),Ba.matrix.copy(Iu),n.shapecast({boundsTraverseOrder:y=>rd.distanceToBox(y),intersectsBounds:(y,b,T)=>T<v&&T<o?(b&&(Ba.min.copy(y.min),Ba.max.copy(y.max),Ba.needsUpdate=!0),!0):!1,intersectsRange:(y,b)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:A=>Ba.distanceToBox(A),intersectsBounds:(A,w,S)=>S<v&&S<o,intersectsRange:(A,w)=>{for(let S=A,E=A+w;S<E;S++){wt(p,3*S,f,u),p.a.applyMatrix4(t),p.b.applyMatrix4(t),p.c.applyMatrix4(t),p.needsUpdate=!0;for(let R=y,C=y+b;R<C;R++){wt(h,3*R,c,l),h.needsUpdate=!0;let P=h.distanceToTriangle(p,g,m);if(P<v&&(x.copy(g),d&&d.copy(m),v=P,M=R,_=S),P<s)return!0}}}});{let T=qn(e);for(let A=0,w=T;A<w;A++){wt(p,3*A,f,u),p.a.applyMatrix4(t),p.b.applyMatrix4(t),p.c.applyMatrix4(t),p.needsUpdate=!0;for(let S=y,E=y+b;S<E;S++){wt(h,3*S,c,l),h.needsUpdate=!0;let R=h.distanceToTriangle(p,g,m);if(R<v&&(x.copy(g),d&&d.copy(m),v=R,M=S,_=A),R<s)return!0}}}}}),Nn.releasePrimitive(h),Nn.releasePrimitive(p),v===1/0?null:(i.point?i.point.copy(x):i.point=x.clone(),i.distance=v,i.faceIndex=M,r&&(r.point?r.point.copy(d):r.point=d.clone(),r.point.applyMatrix4(Iu),x.applyMatrix4(Iu),r.distance=x.sub(r.point).length(),r.faceIndex=_),i)}function Zg(n,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=n.geometry,i=t.index?t.index.array:null,r=t.attributes.position,s,o,a,l,c=0,u=n._roots;for(let h=0,p=u.length;h<p;h++)s=u[h],o=new Uint32Array(s),a=new Uint16Array(s),l=new Float32Array(s),f(0,c),c+=s.byteLength;function f(h,p,g=!1){let x=h*2;if(a[x+15]===65535){let d=o[h+6],v=a[x+14],M=1/0,_=1/0,y=1/0,b=-1/0,T=-1/0,A=-1/0;for(let w=d,S=d+v;w<S;w++){let E=3*n.resolveTriangleIndex(w);for(let R=0;R<3;R++){let C=E+R;C=i?i[C]:C;let P=r.getX(C),N=r.getY(C),B=r.getZ(C);P<M&&(M=P),P>b&&(b=P),N<_&&(_=N),N>T&&(T=N),B<y&&(y=B),B>A&&(A=B)}}return l[h+0]!==M||l[h+1]!==_||l[h+2]!==y||l[h+3]!==b||l[h+4]!==T||l[h+5]!==A?(l[h+0]=M,l[h+1]=_,l[h+2]=y,l[h+3]=b,l[h+4]=T,l[h+5]=A,!0):!1}else{let d=h+8,v=o[h+6],M=d+p,_=v+p,y=g,b=!1,T=!1;e?y||(b=e.has(M),T=e.has(_),y=!b&&!T):(b=!0,T=!0);let A=y||b,w=y||T,S=!1;A&&(S=f(d,p,y));let E=!1;w&&(E=f(v,p,y));let R=S||E;if(R)for(let C=0;C<3;C++){let P=d+C,N=v+C,B=l[P],z=l[P+3],O=l[N],J=l[N+3];l[h+C]=B<O?B:O,l[h+C+3]=z>J?z:J}return R}}}function Jg(n,e,t,i,r,s,o){ht.setBuffer(n._roots[e]),sd(0,n,t,i,r,s,o),ht.clearBuffer()}function sd(n,e,t,i,r,s,o){let{float32Array:a,uint16Array:l,uint32Array:c}=ht,u=n*2;if(Ft(u,l)){let h=Wt(n,c),p=jt(u,l);zg(e,t,i,h,p,r,s,o)}else{let h=cn(n);mi(h,a,i,s,o)&&sd(h,e,t,i,r,s,o);let p=un(n,c);mi(p,a,i,s,o)&&sd(p,e,t,i,r,s,o)}}var I1=["x","y","z"];function $g(n,e,t,i,r,s){ht.setBuffer(n._roots[e]);let o=od(0,n,t,i,r,s);return ht.clearBuffer(),o}function od(n,e,t,i,r,s){let{float32Array:o,uint16Array:a,uint32Array:l}=ht,c=n*2;if(Ft(c,a)){let f=Wt(n,l),h=jt(c,a);return Vg(e,t,i,f,h,r,s)}else{let f=vu(n,l),h=I1[f],g=i.direction[h]>=0,x,m;g?(x=cn(n),m=un(n,l)):(x=un(n,l),m=cn(n));let v=mi(x,o,i,r,s)?od(x,e,t,i,r,s):null;if(v){let y=v.point[h];if(g?y<=o[m+f]:y>=o[m+f+3])return v}let _=mi(m,o,i,r,s)?od(m,e,t,i,r,s):null;return v&&_?v.distance<=_.distance?v:_:v||_||null}}var Pu=new at,wo=new vn,To=new vn,Oa=new Ue,Kg=new Vt,Lu=new Vt;function jg(n,e,t,i){ht.setBuffer(n._roots[e]);let r=ad(0,n,t,i);return ht.clearBuffer(),r}function ad(n,e,t,i,r=null){let{float32Array:s,uint16Array:o,uint32Array:a}=ht,l=n*2;if(r===null&&(t.boundingBox||t.computeBoundingBox(),Kg.set(t.boundingBox.min,t.boundingBox.max,i),r=Kg),Ft(l,o)){let u=e.geometry,f=u.index,h=u.attributes.position,p=t.index,g=t.attributes.position,x=Wt(n,a),m=jt(l,o);if(Oa.copy(i).invert(),t.boundsTree)return St(n,s,Lu),Lu.matrix.copy(Oa),Lu.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:v=>Lu.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(i),v.b.applyMatrix4(i),v.c.applyMatrix4(i),v.needsUpdate=!0;for(let M=x,_=m+x;M<_;M++)if(wt(To,3*e.resolveTriangleIndex(M),f,h),To.needsUpdate=!0,v.intersectsTriangle(To))return!0;return!1}});{let d=qn(t);for(let v=x,M=m+x;v<M;v++){let _=e.resolveTriangleIndex(v);wt(wo,3*_,f,h),wo.a.applyMatrix4(Oa),wo.b.applyMatrix4(Oa),wo.c.applyMatrix4(Oa),wo.needsUpdate=!0;for(let y=0,b=d*3;y<b;y+=3)if(wt(To,y,p,g),To.needsUpdate=!0,wo.intersectsTriangle(To))return!0}}}else{let u=n+8,f=a[n+6];return St(u,s,Pu),!!(r.intersectsBox(Pu)&&ad(u,e,t,i,r)||(St(f,s,Pu),r.intersectsBox(Pu)&&ad(f,e,t,i,r)))}}var Du=new Ue,ld=new Vt,ka=new Vt,P1=new D,L1=new D,D1=new D,U1=new D;function Qg(n,e,t,i={},r={},s=0,o=1/0){e.boundingBox||e.computeBoundingBox(),ld.set(e.boundingBox.min,e.boundingBox.max,t),ld.needsUpdate=!0;let a=n.geometry,l=a.attributes.position,c=a.index,u=e.attributes.position,f=e.index,h=Nn.getPrimitive(),p=Nn.getPrimitive(),g=P1,x=L1,m=null,d=null;r&&(m=D1,d=U1);let v=1/0,M=null,_=null;return Du.copy(t).invert(),ka.matrix.copy(Du),n.shapecast({boundsTraverseOrder:y=>ld.distanceToBox(y),intersectsBounds:(y,b,T)=>T<v&&T<o?(b&&(ka.min.copy(y.min),ka.max.copy(y.max),ka.needsUpdate=!0),!0):!1,intersectsRange:(y,b)=>{if(e.boundsTree){let T=e.boundsTree;return T.shapecast({boundsTraverseOrder:A=>ka.distanceToBox(A),intersectsBounds:(A,w,S)=>S<v&&S<o,intersectsRange:(A,w)=>{for(let S=A,E=A+w;S<E;S++){let R=T.resolveTriangleIndex(S);wt(p,3*R,f,u),p.a.applyMatrix4(t),p.b.applyMatrix4(t),p.c.applyMatrix4(t),p.needsUpdate=!0;for(let C=y,P=y+b;C<P;C++){let N=n.resolveTriangleIndex(C);wt(h,3*N,c,l),h.needsUpdate=!0;let B=h.distanceToTriangle(p,g,m);if(B<v&&(x.copy(g),d&&d.copy(m),v=B,M=C,_=S),B<s)return!0}}}})}else{let T=qn(e);for(let A=0,w=T;A<w;A++){wt(p,3*A,f,u),p.a.applyMatrix4(t),p.b.applyMatrix4(t),p.c.applyMatrix4(t),p.needsUpdate=!0;for(let S=y,E=y+b;S<E;S++){let R=n.resolveTriangleIndex(S);wt(h,3*R,c,l),h.needsUpdate=!0;let C=h.distanceToTriangle(p,g,m);if(C<v&&(x.copy(g),d&&d.copy(m),v=C,M=S,_=A),C<s)return!0}}}}}),Nn.releasePrimitive(h),Nn.releasePrimitive(p),v===1/0?null:(i.point?i.point.copy(x):i.point=x.clone(),i.distance=v,i.faceIndex=M,r&&(r.point?r.point.copy(d):r.point=d.clone(),r.point.applyMatrix4(Du),x.applyMatrix4(Du),r.distance=x.sub(r.point).length(),r.faceIndex=_),i)}function e0(){return typeof SharedArrayBuffer<"u"}var za=new ht.constructor,Uu=new ht.constructor,Or=new Fr(()=>new at),Ao=new at,Eo=new at,cd=new at,ud=new at,hd=!1;function t0(n,e,t,i){if(hd)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");hd=!0;let r=n._roots,s=e._roots,o,a=0,l=0,c=new Ue().copy(t).invert();for(let u=0,f=r.length;u<f;u++){za.setBuffer(r[u]),l=0;let h=Or.getPrimitive();St(0,za.float32Array,h),h.applyMatrix4(c);for(let p=0,g=s.length;p<g&&(Uu.setBuffer(s[p]),o=Ei(0,0,t,c,i,a,l,0,0,h),Uu.clearBuffer(),l+=s[p].length,!o);p++);if(Or.releasePrimitive(h),za.clearBuffer(),a+=r[u].length,o)break}return hd=!1,o}function Ei(n,e,t,i,r,s=0,o=0,a=0,l=0,c=null,u=!1){let f,h;u?(f=Uu,h=za):(f=za,h=Uu);let p=f.float32Array,g=f.uint32Array,x=f.uint16Array,m=h.float32Array,d=h.uint32Array,v=h.uint16Array,M=n*2,_=e*2,y=Ft(M,x),b=Ft(_,v),T=!1;if(b&&y)u?T=r(Wt(e,d),jt(e*2,v),Wt(n,g),jt(n*2,x),l,o+e,a,s+n):T=r(Wt(n,g),jt(n*2,x),Wt(e,d),jt(e*2,v),a,s+n,l,o+e);else if(b){let A=Or.getPrimitive();St(e,m,A),A.applyMatrix4(t);let w=cn(n),S=un(n,g);St(w,p,Ao),St(S,p,Eo);let E=A.intersectsBox(Ao),R=A.intersectsBox(Eo);T=E&&Ei(e,w,i,t,r,o,s,l,a+1,A,!u)||R&&Ei(e,S,i,t,r,o,s,l,a+1,A,!u),Or.releasePrimitive(A)}else{let A=cn(e),w=un(e,d);St(A,m,cd),St(w,m,ud);let S=c.intersectsBox(cd),E=c.intersectsBox(ud);if(S&&E)T=Ei(n,A,t,i,r,s,o,a,l+1,c,u)||Ei(n,w,t,i,r,s,o,a,l+1,c,u);else if(S)if(y)T=Ei(n,A,t,i,r,s,o,a,l+1,c,u);else{let R=Or.getPrimitive();R.copy(cd).applyMatrix4(t);let C=cn(n),P=un(n,g);St(C,p,Ao),St(P,p,Eo);let N=R.intersectsBox(Ao),B=R.intersectsBox(Eo);T=N&&Ei(A,C,i,t,r,o,s,l,a+1,R,!u)||B&&Ei(A,P,i,t,r,o,s,l,a+1,R,!u),Or.releasePrimitive(R)}else if(E)if(y)T=Ei(n,w,t,i,r,s,o,a,l+1,c,u);else{let R=Or.getPrimitive();R.copy(ud).applyMatrix4(t);let C=cn(n),P=un(n,g);St(C,p,Ao),St(P,p,Eo);let N=R.intersectsBox(Ao),B=R.intersectsBox(Eo);T=N&&Ei(w,C,i,t,r,o,s,l,a+1,R,!u)||B&&Ei(w,P,i,t,r,o,s,l,a+1,R,!u),Or.releasePrimitive(R)}}return T}var Nu=new Vt,n0=new at,N1={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},Va=class n{static serialize(e,t={}){t={cloneBuffers:!0,...t};let i=e.geometry,r=e._roots,s=e._indirectBuffer,o=i.getIndex(),a;return t.cloneBuffers?a={roots:r.map(l=>l.slice()),index:o?o.array.slice():null,indirectBuffer:s?s.slice():null}:a={roots:r,index:o?o.array:null,indirectBuffer:s},a}static deserialize(e,t,i={}){i={setIndex:!0,indirect:!!e.indirectBuffer,...i};let{index:r,roots:s,indirectBuffer:o}=e,a=new n(t,{...i,[gu]:!0});if(a._roots=s,a._indirectBuffer=o||null,i.setIndex){let l=t.getIndex();if(l===null){let c=new ut(e.index,1,!1);t.setIndex(c)}else l.array!==r&&(l.array.set(r),l.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(t=Object.assign({...N1,[gu]:!1},t),t.useSharedArrayBuffer&&!e0())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=e,this._roots=null,this._indirectBuffer=null,t[gu]||(Cg(this,t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new at))),this.resolveTriangleIndex=t.indirect?i=>this._indirectBuffer[i]:i=>i}refit(e=null){return(this.indirect?Zg:kg)(this,e)}traverse(e,t=0){let i=this._roots[t],r=new Uint32Array(i),s=new Uint16Array(i);o(0);function o(a,l=0){let c=a*2,u=s[c+15]===65535;if(u){let f=r[a+6],h=s[c+14];e(l,u,new Float32Array(i,a*4,6),f,h)}else{let f=a+32/4,h=r[a+6],p=r[a+7];e(l,u,new Float32Array(i,a*4,6),p)||(o(f,l+1),o(h,l+1))}}}raycast(e,t=Hn,i=0,r=1/0){let s=this._roots,o=this.geometry,a=[],l=t.isMaterial,c=Array.isArray(t),u=o.groups,f=l?t.side:t,h=this.indirect?Jg:Gg;for(let p=0,g=s.length;p<g;p++){let x=c?t[u[p].materialIndex].side:f,m=a.length;if(h(this,p,x,e,a,i,r),c){let d=u[p].materialIndex;for(let v=m,M=a.length;v<M;v++)a[v].face.materialIndex=d}}return a}raycastFirst(e,t=Hn,i=0,r=1/0){let s=this._roots,o=this.geometry,a=t.isMaterial,l=Array.isArray(t),c=null,u=o.groups,f=a?t.side:t,h=this.indirect?$g:Wg;for(let p=0,g=s.length;p<g;p++){let x=l?t[u[p].materialIndex].side:f,m=h(this,p,x,e,i,r);m!=null&&(c==null||m.distance<c.distance)&&(c=m,l&&(m.face.materialIndex=u[p].materialIndex))}return c}intersectsGeometry(e,t){let i=!1,r=this._roots,s=this.indirect?jg:qg;for(let o=0,a=r.length;o<a&&(i=s(this,o,e,t),!i);o++);return i}shapecast(e){let t=Nn.getPrimitive(),i=this.indirect?Hg:Og,{boundsTraverseOrder:r,intersectsBounds:s,intersectsRange:o,intersectsTriangle:a}=e;if(o&&a){let f=o;o=(h,p,g,x,m)=>f(h,p,g,x,m)?!0:i(h,p,this,a,g,x,t)}else o||(a?o=(f,h,p,g)=>i(f,h,this,a,p,g,t):o=(f,h,p)=>p);let l=!1,c=0,u=this._roots;for(let f=0,h=u.length;f<h;f++){let p=u[f];if(l=Pg(this,f,s,o,r,c),l)break;c+=p.byteLength}return Nn.releasePrimitive(t),l}bvhcast(e,t,i){let{intersectsRanges:r,intersectsTriangles:s}=i,o=Nn.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=this.indirect?g=>{let x=this.resolveTriangleIndex(g);wt(o,x*3,a,l)}:g=>{wt(o,g*3,a,l)},u=Nn.getPrimitive(),f=e.geometry.index,h=e.geometry.attributes.position,p=e.indirect?g=>{let x=e.resolveTriangleIndex(g);wt(u,x*3,f,h)}:g=>{wt(u,g*3,f,h)};if(s){let g=(x,m,d,v,M,_,y,b)=>{for(let T=d,A=d+v;T<A;T++){p(T),u.a.applyMatrix4(t),u.b.applyMatrix4(t),u.c.applyMatrix4(t),u.needsUpdate=!0;for(let w=x,S=x+m;w<S;w++)if(c(w),o.needsUpdate=!0,s(o,u,w,T,M,_,y,b))return!0}return!1};if(r){let x=r;r=function(m,d,v,M,_,y,b,T){return x(m,d,v,M,_,y,b,T)?!0:g(m,d,v,M,_,y,b,T)}}else r=g}return t0(this,e,t,r)}intersectsBox(e,t){return Nu.set(e.min,e.max,t),Nu.needsUpdate=!0,this.shapecast({intersectsBounds:i=>Nu.intersectsBox(i),intersectsTriangle:i=>Nu.intersectsTriangle(i)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,i={},r={},s=0,o=1/0){return(this.indirect?Qg:Yg)(this,e,t,i,r,s,o)}closestPointToPoint(e,t={},i=0,r=1/0){return Lg(this,e,t,i,r)}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(i=>{St(0,new Float32Array(i),n0),e.union(n0)}),e}};function fd(n,e,t){return n===null?null:(n.point.applyMatrix4(e.matrixWorld),n.distance=n.point.distanceTo(t.ray.origin),n.object=e,n)}var BR=parseInt("180")>=166,Fu=new Er,i0=new D,r0=new Ue,F1=pt.prototype.raycast,B1=ia.prototype.raycast,s0=new D,_n=new pt,Bu=[];function o0(n,e){this.isBatchedMesh?O1.call(this,n,e):k1.call(this,n,e)}function O1(n,e){if(this.boundsTrees){let t=this.boundsTrees,i=this._drawInfo||this._instanceInfo,r=this._drawRanges||this._geometryInfo,s=this.matrixWorld;_n.material=this.material,_n.geometry=this.geometry;let o=_n.geometry.boundsTree,a=_n.geometry.drawRange;_n.geometry.boundingSphere===null&&(_n.geometry.boundingSphere=new Dn);for(let l=0,c=i.length;l<c;l++){if(!this.getVisibleAt(l))continue;let u=i[l].geometryIndex;if(_n.geometry.boundsTree=t[u],this.getMatrixAt(l,_n.matrixWorld).premultiply(s),!_n.geometry.boundsTree){this.getBoundingBoxAt(u,_n.geometry.boundingBox),this.getBoundingSphereAt(u,_n.geometry.boundingSphere);let f=r[u];_n.geometry.setDrawRange(f.start,f.count)}_n.raycast(n,Bu);for(let f=0,h=Bu.length;f<h;f++){let p=Bu[f];p.object=this,p.batchId=l,e.push(p)}Bu.length=0}_n.geometry.boundsTree=o,_n.geometry.drawRange=a,_n.material=null,_n.geometry=null}else B1.call(this,n,e)}function k1(n,e){if(this.geometry.boundsTree){if(this.material===void 0)return;r0.copy(this.matrixWorld).invert(),Fu.copy(n.ray).applyMatrix4(r0),s0.setFromMatrixScale(this.matrixWorld),i0.copy(Fu.direction).multiply(s0);let t=i0.length(),i=n.near/t,r=n.far/t,s=this.geometry.boundsTree;if(n.firstHitOnly===!0){let o=fd(s.raycastFirst(Fu,this.material,i,r),this,n);o&&e.push(o)}else{let o=s.raycast(Fu,this.material,i,r);for(let a=0,l=o.length;a<l;a++){let c=fd(o[a],this,n);c&&e.push(c)}}}else F1.call(this,n,e)}var a0=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`;var l0=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int ptr = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( ptr > - 1 && ptr < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ ptr ];
		ptr --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			ptr ++;
			stack[ ptr ] = c2;

			ptr ++;
			stack[ ptr ] = c1;

		}

	}

	return found;

}
`;var GR=`
	${a0}
	${l0}
`;var dd=12e4,Ou=4;function Xt(n,e="Invalid or unsupported mesh data."){if(!n)throw Error(e)}function c0(n){let e="";for(let t=0;t<n.length;t+=24576)e+=btoa(String.fromCharCode(...n.subarray(t,t+24576)));return e}function Ha(n){let e=atob(n),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);return t}function u0(n,e){e(Array.isArray(n)&&n.length<=Ou);let t=0;return n.map(i=>{e(i&&typeof i.name=="string"&&i.name.trim()&&i.name.length<=80);let{name:r,mesh:s,mode:o,matrix:a,opacity:l}=i;e(["trace","view","hidden"].includes(o)&&Number.isInteger(l)&&l>=0&&l<=100),e(Array.isArray(a)&&a.length===16&&a.every(p=>Number.isFinite(p)&&Math.abs(p)<1e7)&&a[3]===0&&a[7]===0&&a[11]===0&&a[15]===1&&new Ue().fromArray(a).determinant()>0),e(s&&Number.isInteger(s.faces)&&s.faces>0&&(t+=s.faces)<=dd);let{faces:c,size:u,positions:f,colors:h}=s;e(Number.isFinite(u)&&u>0&&u<1e10),e(typeof f=="string"&&f.length===48*c&&typeof h=="string"&&h.length===12*c);try{let p=new Float32Array(Ha(f).buffer);e(p.length===c*9&&p.every(g=>Number.isFinite(g)&&Math.abs(g)<=.501)&&Ha(h).length===c*9)}catch{e(!1)}return{name:r,mode:o,matrix:a,opacity:l,mesh:{faces:c,size:u,positions:f,colors:h}}})}var V1=[.58,.65,.73];function H1(n,e){let t=[];for(let i of n.split(`
`)){let r=i.split("#",1)[0].trim();if(!/^(v|f)\s/.test(r))continue;Xt(r.length<65536);let[s,...o]=r.split(/\s+/);if(s==="v"){Xt(t.length<5e5&&o.length>=3);let a=new D().fromArray(o.slice(0,3).map(Number)),l=o.length>=6?new Ne().fromArray(o.slice(3,6).map(Number)).convertSRGBToLinear().toArray():V1;t.push({pos:a,rgb:l})}else{Xt(o.length>=3&&o.length<=512,"Use OBJ polygons with 3\u2013512 corners.");let a=o.map(g=>{let x=Number(g.split("/",1)[0]);return Xt(Number.isInteger(x)&&x!==0&&x<=t.length&&x>=-t.length,"Invalid OBJ face index."),t[x<0?t.length+x:x-1]});if(a.length===3){e(...a);continue}let l=new D,c=new D;a.forEach(({pos:g},x)=>l.add(c.crossVectors(g,a[(x+1)%a.length].pos)));let u=[Math.abs(l.x),Math.abs(l.y),Math.abs(l.z)],f=u.indexOf(Math.max(...u)),h=a.map(({pos:g})=>new Je(g.getComponent((f+1)%3),g.getComponent((f+2)%3))),p=no.isClockWise(h);for(let[g,x,m]of no.triangulateShape(h,[]))e(a[g],a[p?m:x],a[p?x:m])}}}function G1(n,e){let t=new DataView(n),i=f=>t.getUint32(f,!0);Xt(t.byteLength>=28&&i(0)===1179937895&&i(4)===2&&i(8)===t.byteLength&&i(16)===1313821514,"Choose a GLB 2.0 file.");let r=20+i(12),s=r+8;Xt(s<=t.byteLength&&i(r+4)===5130562&&s+i(r)<=t.byteLength);let o=JSON.parse(new TextDecoder().decode(new Uint8Array(n,20,r-20)));Xt(o.asset?.version==="2.0"&&o.buffers?.length===1&&!o.buffers[0].uri,"Use a self-contained GLB 2.0 model.");let a=f=>{let h=o.accessors?.[f],p=o.bufferViews?.[h?.bufferView];Xt(h&&p&&p.buffer===0&&!h.sparse&&!p.extensions?.EXT_meshopt_compression,"Use uncompressed mesh data without sparse accessors.");let g={5120:[1,"getInt8"],5121:[1,"getUint8"],5122:[2,"getInt16"],5123:[2,"getUint16"],5125:[4,"getUint32"],5126:[4,"getFloat32"]}[h.componentType],x={VEC3:3,VEC4:4,SCALAR:1}[h.type];Xt(g&&x&&Number.isInteger(h.count)&&h.count>0);let[m,d]=g,v=p.byteStride??m*x,M=h.byteOffset??0,_=p.byteOffset??0;Xt([v,M,_,p.byteLength].every(T=>Number.isSafeInteger(T)&&T>=0)&&v>=m*x&&M+v*(h.count-1)+m*x<=p.byteLength&&_+p.byteLength<=i(r));let y=[5120,5122].includes(h.componentType),b=h.normalized?2**(m*8-(y?1:0))-1:1;return{count:h.count,lanes:x,type:h.componentType,get(T,A=0){Xt(Number.isInteger(T)&&T>=0&&T<h.count);let w=t[d](s+_+M+T*v+A*m,!0)/b;return h.normalized?Math.max(-1,w):w}}};function l(f,h){let p=f.mode??4;if(p<4)return;Xt([4,5,6].includes(p)&&!f.extensions?.KHR_draco_mesh_compression,"Export uncompressed GLB triangles without Draco.");let g=a(f.attributes.POSITION),x=f.indices!=null?a(f.indices):null,m=f.attributes.COLOR_0!=null?a(f.attributes.COLOR_0):null;Xt(g.lanes===3&&(!m||m.lanes>=3)&&(!x||x.lanes===1&&[5121,5123,5125].includes(x.type)));let d=o.materials?.[f.material]?.pbrMetallicRoughness?.baseColorFactor||[1,1,1];function v(_){let y=x?x.get(_):_;return{pos:new D(g.get(y),g.get(y,1),g.get(y,2)).applyMatrix4(h),rgb:[0,1,2].map(T=>d[T]*(m?m.get(y,T):1))}}let M=x?.count??g.count;Xt(M>=3&&(p!==4||M%3===0));for(let _=2;_<M;_+=p===4?3:1){let y=p===5&&_%2;e(v(p===6?0:y?_-1:_-2),v(y?_-2:_-1),v(_))}}let c=new Set;function u(f,h,p){let g=o.nodes?.[f];Xt(g&&p<128&&!c.has(f)&&c.size<2e4),c.add(f),Xt(g.skin==null&&!g.extensions?.EXT_mesh_gpu_instancing,"Bake skinned or instanced meshes before importing.");let x=new Ue;g.matrix?x.fromArray(g.matrix):x.compose(new D(...g.translation||[0,0,0]),new Cn(...g.rotation||[0,0,0,1]),new D(...g.scale||[1,1,1]));let m=h.clone().multiply(x);if(g.mesh!=null)for(let d of o.meshes[g.mesh].primitives)l(d,m);for(let d of g.children||[])u(d,m,p+1)}for(let f of o.scenes?.[o.scene??0]?.nodes||[])u(f,new Ue,0)}async function h0(n,e){Xt(n.size>0&&n.size<=32*1024*1024,"Choose a nonempty OBJ or GLB file up to 32 MB.");let t=new Float64Array(e*9),i=new Uint8Array(e*9),r=new at,s=0;function o(u,f,h){Xt(s<t.length,"This sketch supports 120,000 triangles in total. Simplify the model first.");for(let{pos:p,rgb:g}of[u,f,h]){Xt([p.x,p.y,p.z,...g].every(Number.isFinite)),p.toArray(t,s),r.expandByPoint(p);for(let x of g)i[s++]=Math.round(255*zt.clamp(x,0,1))}}try{if(/\.obj$/i.test(n.name))H1(await n.text(),o);else if(/\.glb$/i.test(n.name))G1(await n.arrayBuffer(),o);else throw Error("Choose an OBJ or GLB file.")}catch(u){throw u instanceof TypeError||u instanceof SyntaxError||u instanceof RangeError?Error("Invalid model. Check the original file."):u}let a=Math.max(...r.getSize(new D).toArray());Xt(s&&Number.isFinite(a)&&a>0&&a<1e10,"No usable triangle surfaces found.");let l=r.getCenter(new D).toArray(),c=new Float32Array(s);for(let u=0;u<s;u++)c[u]=(t[u]-l[u%3])/a,Xt(Math.abs(c[u])<=.501,"Center the model closer to its origin before importing.");return{name:n.name.trim().slice(0,80)||"Model",mode:"trace",opacity:85,mesh:{size:a,faces:s/9,positions:c0(new Uint8Array(c.buffer)),colors:c0(i.subarray(0,s))}}}function ku(n,e){let t=new Map,i=null,r=new pa(16777215,2.1);r.position.set(-3,6,5);let s=new da(16777215,12635889,1.65);function o(l){let c=new Mt;c.setAttribute("position",new ut(new Float32Array(Ha(l.positions).buffer),3)),c.setAttribute("color",new ut(Ha(l.colors),3,!0)),c.computeVertexNormals();let u=new ua({vertexColors:!0,side:kt,transparent:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),f=new pt(c,u);return f.matrixAutoUpdate=!1,f.renderOrder=-1,f.raycast=o0,n.add(f),t.set(l,f),f}function a(l=[],c=-1){i=null;let u=new Set;for(let[f,h]of l.entries()){if(h.mode==="hidden")continue;let p=t.get(h.mesh)||o(h.mesh);u.add(h.mesh),p.matrix.fromArray(h.matrix),p.updateMatrixWorld(!0),p.material.opacity=h.opacity/100,p.visible=h.opacity>0,h.mode==="trace"&&c===-1&&(p.geometry.boundsTree||(p.geometry.boundsTree=new Va(p.geometry)),i=p)}for(let[f,h]of t)u.has(f)||(n.remove(h),h.geometry.dispose(),h.material.dispose(),t.delete(f));t.size&&!r.parent&&n.add(r,s),!t.size&&r.parent&&n.remove(r,s),e()}return{sync:a,get target(){return i}}}function f0(n,e,t,i="fit"){let r=i==="fit"?t*Math.min(innerWidth,innerHeight)*.62:n.mesh.size*Number(i),s=zt.clamp(r,1e-5,1e6);return new Ue().makeScale(s,s,s).setPosition(i==="fit"?e:new D).toArray()}async function zu(n){if(!n||n.size>32*1024*1024)throw Error("Choose an image under 32 MB.");if(!["image/png","image/jpeg","image/webp"].includes(n.type))throw Error("Choose a PNG, JPEG or WebP image.");let e=await createImageBitmap(n).catch(()=>null);if(!e)throw Error("Unable to decode that image.");let t=document.createElement("canvas"),i=Math.min(1,2048/Math.max(e.width,e.height));t.width=Math.max(1,Math.round(e.width*i)),t.height=Math.max(1,Math.round(e.height*i));try{t.getContext("2d").drawImage(e,0,0,t.width,t.height)}finally{e.close()}let r=t.toDataURL("image/webp",.94);if(!r.startsWith("data:image/")||r.length>12*1024*1024)throw Error("Choose a smaller image.");return{name:n.name.trim().slice(0,80)||"Reference",data:r,opacity:70,mode:"trace",aspect:t.width/t.height}}function d0(n,e,t,i){let r=i*Math.min(innerHeight*.61,innerWidth*.58/n.aspect);return new Ue().compose(t,e.quaternion,new D(r*n.aspect,r,1)).toArray()}function kr(n){let e=new Image;return e.src=n.data,e.decode().then(()=>{if(!e.naturalHeight||Math.max(e.naturalWidth,e.naturalHeight)>2048||Math.abs(e.naturalWidth/e.naturalHeight-n.aspect)>1e-6)throw Error("Invalid image dimensions.");return e})}function Vu(n,e){let t=new Map,i=null;function r(o=[],a=-1){i=null;let l=new Set;o.forEach((c,u)=>{if(c.mode==="hidden"||c.mode==="board")return;l.add(u);let f=t.get(u);if(f&&f.data!==c.data&&s(u),!t.has(u)){let g=new Kt;g.colorSpace=$t;let x=new Cr({map:g,transparent:!0,side:kt,depthWrite:!1,toneMapped:!1});x.forceSinglePass=!0;let m=new pt(new wi,x);m.matrixAutoUpdate=!1,m.renderOrder=-2;let d=new Pr(new oa(m.geometry),new Fi({color:1414591,transparent:!0,depthWrite:!1}));d.renderOrder=-1,m.add(d);let v=kr(c).then(M=>{t.get(u)?.mesh===m&&(g.image=M,g.needsUpdate=!0,e())}).catch(()=>{t.get(u)?.mesh===m&&(m.visible=!1)});t.set(u,{data:c.data,mesh:m,border:d,ready:v}),n.add(m)}let{mesh:h,border:p}=t.get(u);h.material.opacity=c.opacity/100,h.matrix.fromArray(c.matrix),h.updateMatrixWorld(!0),p.visible=a===u||c.mode==="trace"&&a===-1,p.material.color.setHex(a===u?1091436:1414591),c.mode==="trace"&&(i=h)});for(let c of t.keys())l.has(c)||s(c);e()}function s(o){let{mesh:a,border:l}=t.get(o);n.remove(a),a.geometry.dispose(),a.material.map.dispose(),a.material.dispose(),l.geometry.dispose(),l.material.dispose(),t.delete(o)}return{sync:r,get target(){return i},ready:()=>Promise.all([...t.values()].map(o=>o.ready))}}function pd(n,e,t,i,r,s,o,a){let l=x=>document.getElementById(x),c=new Ue().fromArray(n.matrix),u=l("imageAlpha"),f=!!n.mesh,h=l("meshScale");l("placementTitle").textContent=f?"Place model":"Place image",l("meshUnits").hidden=l("meshSize").hidden=!f,l("pinImage").hidden=f,l("fitImage").textContent=f?"Reset and fit view":"Face current view",h.value="fit",h.onchange=()=>{c.fromArray(s(n,h.value)),p()};function p(x=c){l("imagePercent").textContent=u.value+"%",f&&(l("meshSize").textContent=n.mesh.faces.toLocaleString()+" triangles \xB7 "+n.mesh.size.toPrecision(4)+" source units. Choosing units resets placement at the origin.");let m=t.slice();m[e]={...n,mode:"view",matrix:x.toArray(),opacity:+u.value},r(m,e)}l("fitImage").onclick=()=>{h.value="fit",c.fromArray(s(n)),p()},l("pinImage").onclick=()=>g(!0,"board");function g(x,m="trace"){i.cancel(),h.onchange=null,l("editor").classList.remove("building"),l("imagePlacement").hidden=l("guideActions").hidden=!0,l("pinImage").onclick=l("fitImage").onclick=l("doneGuide").onclick=l("cancelGuide").onclick=u.oninput=null,o(x?{...n,mode:m,matrix:c.toArray().map(d=>d===0?0:d),opacity:+u.value}:null)}return l("editor").classList.add("building"),l("imagePlacement").hidden=l("guideActions").hidden=!1,l("imageTitle").textContent=n.name,u.value=n.opacity,u.oninput=()=>p(),l("doneGuide").onclick=()=>g(!0),l("cancelGuide").onclick=()=>g(!1),i.reset(),i.show(f?"Model":"Image"),p(),{solid:!0,cancel:()=>g(!1),placement:()=>({center:new D().setFromMatrixPosition(c),preview:x=>p(c.clone().premultiply(x)),commit:x=>{let m=c.clone().premultiply(x);if(f&&(!m.elements.every(d=>Number.isFinite(d)&&Math.abs(d)<1e7)||m.determinant()<1e-18)){a("Scale outside supported range \xB7 Try Reset and fit view");return}c=m,p()}})}}var p0={sunDir:{value:new D},sunLight:{value:new Ne},hazeColor:{value:new Ne},haze:{value:0},shadowAlpha:{value:.16},haloSize:{value:1},bands:{value:!1},lit:{value:!0}};function m0(n,e=!1){let t=p0,i=t.sunDir.value;i.setFromSphericalCoords(1,zt.degToRad(90-n.altitude),zt.degToRad(n.heading)),t.sunLight.value.set(n.tint).multiplyScalar(n.sun/100),t.hazeColor.value.set(n.world),t.haze.value=n.render&&n.fog&&!e?n.density/100:0,t.lit.value=n.render,t.bands.value=n.toon,t.shadowAlpha.value=n.opacity/100,t.haloSize.value=n.spread/100,zr[2].visible=n.render&&n.shadows&&i.y>.001&&n.opacity>0&&n.sun>0&&!e,zr[3].visible=n.render&&n.glow&&!e}var W1=`
 uniform vec3 sunDir;
 uniform float haloSize;
 varying float eyeDepth;
 attribute vec3 radial;
 attribute vec4 surface;
 attribute vec4 detail;
 varying vec3 pigment;
 varying vec3 direction;
 varying vec4 style;
 varying vec4 params;
 varying vec3 local;
 void main(){
  pigment=color;
  style=surface;
  params=detail;
  params.x*=3.14159265;
  direction=normalize(mat3(modelMatrix)*radial);
  vec3 p=position;
  local=position;
  #ifdef HALO
   p+=radial*3.*haloSize;
   direction=normalMatrix*radial;
  #endif
  vec4 world=modelMatrix*vec4(p,1.);
  #ifdef SHADOW
   float drop=max(0.,world.y+1.38);
   world.xz-=sunDir.xz*drop/max(.035,sunDir.y);
   world.y=-1.38;
  #endif
  vec4 eye=viewMatrix*world;
  eyeDepth=-eye.z;
  gl_Position=projectionMatrix*eye;
  #ifdef CUTOUT
   // Keep the silhouette fixed but let a flat nib cut through a tube on the same guide.
   eye.z=min(-.011,eye.z+length(radial)*1.5);
   vec4 nearFace=projectionMatrix*eye;
   gl_Position.z=nearFace.z/nearFace.w*gl_Position.w;
  #endif
 }`,X1=`
 uniform vec3 sunDir,sunLight,hazeColor;
 uniform bool bands,lit;
 uniform float shadowAlpha,haze;
 varying float eyeDepth;
 varying vec3 pigment;
 varying vec3 direction;
 varying vec4 style;
 varying vec4 params;
 varying vec3 local;
 float noise2(vec2 uv){return fract(sin(dot(uv,vec2(12.9898,78.233)))*43758.5453);}
 float pattern(vec2 uv,float kind){
  vec2 p=fract(uv)-.5;
  float n=noise2(floor(uv));
  float d=length(p)-.26;
  if(kind>1.5)d=abs(p.y)-.14;
  if(kind>2.5)d=min(abs(p.x),abs(p.y))-.10;
  if(kind>3.5)d=max(abs(p.x+p.y*(n-.5)),abs(p.y))-(.12+.26*n);
  if(kind>4.5)d=length(p+vec2(n-.5,noise2(floor(uv)+1.)-.5)*.42)-.18*n;
  float edge=max(.01,length(fwidth(uv))*.42);
  return 1.-smoothstep(-edge,edge,d);
 }
 void main(){
  float a=style.x;
  vec3 c=pigment;
  #ifdef SHADOW
   c=vec3(.035,.07,.12);a*=shadowAlpha;
  #elif defined(HALO)
   // Fade the expanded silhouette continuously instead of stacking hard shells.
   float facing=abs(normalize(direction).z);
   a*=params.w*pow(facing,10.)*.92;
   c=mix(c,vec3(1.),smoothstep(.96,1.,facing)*.6);
  #else
   float mode=style.y;
   if(lit&&mode>.5&&mode<1.5){
    vec3 n=normalize(direction);
    float diffuse=max(0.,dot(n,sunDir));
    if(bands)diffuse=floor(diffuse*3.+.5)/3.;
    c=c*.31+sunLight*(c*.75*diffuse+vec3(.12)*pow(diffuse,18.));
   }
   if(lit&&mode>1.5&&mode<2.5)c=mix(c,vec3(1.),.5*params.w);
   if(mode<1.5&&style.z>.5){
    vec3 q=local*6.;
    vec2 uv=vec2(q.x+.52*q.z,q.y-.64*q.z);
    float co=cos(params.x),si=sin(params.x);
    float mark=pattern(mat2(co,si,-si,co)*uv,style.z);
    vec3 ink=dot(c,vec3(.3,.6,.1))>.35?c*.12:mix(c,vec3(1.),.68);
    c=mix(c,ink,mark*style.w*(.2+.8*params.y));
   }
   if(params.z>.5){
    float grain=noise2(floor((local.xy+local.z*vec2(.7,-.4))*145.));
    a*=.22+.78*grain;
   }
  #endif
  if(a<.001)discard;
  float fog=haze*max(eyeDepth,0.);
  c=mix(hazeColor,c,exp(-fog*fog));
  gl_FragColor=vec4(c,a);
  #include <colorspace_fragment>
 }`;function Ga(n={},e={}){return new xn({uniforms:p0,vertexShader:W1,fragmentShader:X1,vertexColors:!0,defines:n,transparent:!0,depthWrite:!1,side:Hn,...e})}var zr=[Ga({},{transparent:!1,depthWrite:!0,side:kt}),Ga(),Ga({SHADOW:1}),Ga({HALO:1}),Ga({CUTOUT:1},{blending:pc,blendSrc:mc,blendDst:qs})];function md(n,e){let t=new Si,i=new ro({colorWrite:!1,side:kt}),r=new pt(new Mt,[void 0,i,void 0,void 0,void 0]);r.matrixAutoUpdate=!1,t.add(r);let s=new Si,o=new Ti(-1,1,1,-1,0,1),a,l,c,u;function f(m){return c===m||(c=m,l?.dispose(),l=null,u=m?kr(m).then(d=>{c===m&&(l=new Kt(d),l.colorSpace=$t,l.needsUpdate=!0,e())}):null),u}let h={};for(let m of["layer","depthMap","imageMap","size","offset","full","scale","paper","imageRatio","kind","focus","clip","ortho","radius","block","noise"])h[m]={value:null};let p=new xn({uniforms:h,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
  uniform sampler2D layer,depthMap,imageMap;
  uniform vec2 size,offset,full,clip;
  uniform float focus,scale,radius,block,noise,imageRatio;
  uniform bool ortho;
  uniform int kind;
  uniform vec3 paper;
  float blurAt(vec2 uv){
   float z=texture2D(depthMap,uv).r;
   float d=ortho?mix(clip.x,clip.y,z):clip.x*clip.y/(clip.y-z*(clip.y-clip.x));
   return radius*clamp(abs(d-focus)/max(.001,d),0.,1.);
  }
  vec4 sampleLayer(vec2 uv){
   vec4 c=texture2D(layer,uv);
   if(radius<.01)return c;
   float r=blurAt(uv);
   if(r<.45)return c;
   float total=1.;
   for(int i=1;i<=16;i++){
    float angle=float(i)*2.399963;
    vec2 p=uv+r*sqrt(float(i)/16.)*vec2(cos(angle),sin(angle))/size;
    float w=smoothstep(0.,max(.5,r*.5),blurAt(p));
    c+=texture2D(layer,p)*w;total+=w;
   }
   return c/total;
  }
  float grainAt(vec2 point){
   uvec2 p=uvec2(max(point,vec2(0.)));
   uint v=p.x*1597334677u+p.y*3812015801u;
   v=(v^(v>>16u))*2246822519u;
   v=(v^(v>>13u))*3266489917u;
   return float(v^(v>>16u))/4294967295.;
  }
  void main(){
   vec2 px=gl_FragCoord.xy+offset;
   if(block>1.)px=clamp((floor(px/block)+.5)*block,vec2(.5),full-.5);
   vec2 uv=px/full;
   vec4 c=sampleLayer((px-offset)/size);
   if(kind!=0){
    vec3 bg=paper;
    if(kind==1){
     float d=length((uv-vec2(.48,.62))/vec2(.7354,.8768));
     bg=mix(vec3(.965,.973,.982),vec3(.847,.888,.913),min(1.,d/.68));
     bg=mix(bg,vec3(.745,.807,.863),clamp((d-.68)/.32,0.,1.));
    }
    if(kind==3){
     float aspect=full.x/full.y/imageRatio;
     vec2 rect=min(vec2(1.),vec2(aspect,1./aspect));
     vec4 img=texture2D(imageMap,(uv-.5)*rect+.5);
     bg=mix(bg,img.rgb,img.a);
    }
    c=vec4(c.rgb+bg*(1.-c.a),1.);
   }
   if(c.a>.0001)c.rgb/=c.a;
   gl_FragColor=c;
   #include <colorspace_fragment>
   vec2 seed=floor(px/max(1.,scale));
   float n=grainAt(seed);
   gl_FragColor.rgb=clamp(gl_FragColor.rgb+(n-.5)*noise,0.,1.)*c.a;
  }`}),g=new pt(new wi(2,2),p);g.frustumCulled=!1,s.add(g);function x(m,d,v,M,_,y,{x:b=0,y:T=0,fw:A=_,fh:w=y,background:S="studio",color:E,texture:R=l}={}){let C=S==="transparent",P=v.render&&!C;if(m0(v,C),C||!(P&&(v.grain||v.pixels||v.blur))&&(S!=="studio"||v.background==="Studio")){n.render(m,d);return}a||(a=new di(_,y,{depthTexture:new rs(_,y),colorSpace:$t})),a.setSize(_,y);let N=n.autoClear;try{if(n.setRenderTarget(a),n.render(m,d),v.render&&v.blur){n.autoClear=!1;for(let ee of m.children)!ee.visible||!ee.isMesh||!Array.isArray(ee.material)||!ee.geometry.groups.some(V=>V.materialIndex===1)||(r.geometry=ee.geometry,r.matrix.copy(ee.matrixWorld),r.matrixWorldNeedsUpdate=!0,n.render(t,d))}}finally{n.autoClear=N,n.setRenderTarget(null)}let B=S==="solid"?"Color":v.background,z=A/innerWidth,O=M.pin?-new D().fromArray(M.pin).applyMatrix4(d.matrixWorldInverse).z:M.d,J={layer:a.texture,depthMap:a.depthTexture,imageMap:R||null,size:[_,y],offset:[b,w-T-y],full:[A,w],scale:z,clip:[d.near,d.far],ortho:!!d.isOrthographicCamera,kind:B==="Studio"?1:B==="Photo"&&R?3:2,paper:new Ne(S==="solid"?E:v.world),imageRatio:v.backdrop?.aspect||1,focus:Math.max(.01,O),radius:P&&v.blur?Math.min(24,160/v.aperture*z):0,block:P&&v.pixels?Math.max(1,Math.round(v.block*z)):1,noise:P&&v.grain?v.noise/100:0};for(let ee in J)h[ee].value=J[ee];n.render(s,o)}return{load:f,draw:x,release(){a?.dispose(),a=null}}}var ki={render:!0,axes:!1,grid:!0,world:"#eaf0f5",background:"Studio",backdrop:null,fog:!1,density:5,heading:-55,altitude:61,tint:"#ffffff",sun:100,shadows:!0,opacity:16,toon:!1,glow:!0,spread:100,blur:!1,aperture:28,grain:!1,noise:10,pixels:!1,block:6},Wa={density:[1,40],heading:[-180,180],altitude:[-90,90],sun:[0,300],opacity:[0,100],spread:[1,250],aperture:[10,220],noise:[1,100],block:[2,32]};function g0(n,e){e(n&&typeof n=="object"&&!Array.isArray(n));let t={...ki};for(let[i,r]of Object.entries(n))if(Object.hasOwn(ki,i)){if(i==="backdrop"){if(r===null)continue;e(r&&typeof r.data=="string"&&r.data.length<=12*1024*1024&&/^data:image\/(webp|png);base64,[A-Za-z0-9+/]+=*$/.test(r.data)&&Number.isFinite(r.aspect)&&r.aspect>0),t[i]={data:r.data,aspect:r.aspect};continue}i==="background"?e(["Studio","Color","Photo"].includes(r)):i==="world"||i==="tint"?e(typeof r=="string"&&/^#[a-f0-9]{6}$/i.test(r)):Wa[i]?e(Number.isInteger(r)&&r>=Wa[i][0]&&r<=Wa[i][1]):e(typeof r=="boolean"),t[i]=r}return e(t.background!=="Photo"||t.backdrop),t}function q1(n,e,t,i,r,s){let o=t*t+i*i,a=1,l=0;function c(u,f){let h=u-n,p=f-e;if(!o){h*h+p*p<=s*s&&(a=0,l=1);return}let g=h*i-p*t,x=s*s*o-g*g;if(x<0)return;let m=h*t+p*i,d=Math.sqrt(x);a=Math.min(a,(m-d)/o),l=Math.max(l,(m+d)/o)}if(c(r.x,r.y),r.length){let h=function(x,m,d,v){if(Math.abs(m)<1e-10)return x>=d&&x<=v;let M=(d-x)/m,_=(v-x)/m;return u=Math.max(u,Math.min(M,_)),f=Math.min(f,Math.max(M,_)),u<=f};c(r.endX,r.endY);let u=0,f=1,p=n-r.x,g=e-r.y;h(p*r.cos+g*r.sin,t*r.cos+i*r.sin,0,r.length)&&h(g*r.cos-p*r.sin,i*r.cos-t*r.sin,-s,s)&&(a=Math.min(a,u),l=Math.max(l,f))}if(a=Math.max(0,a),l=Math.min(1,l),l>a)return[a,l]}function Y1(n,e,t){if(t-e<1e-8)return!1;let i=0;for(;i<n.length&&n[i][1]<e;)i++;if(i<n.length&&n[i][0]<=e&&n[i][1]>=t)return!1;let r=i;for(;r<n.length&&n[r][0]<=t;)e=Math.min(e,n[r][0]),t=Math.max(t,n[r][1]),r++;return n.splice(i,r-i,[e,t]),!0}function Z1(n,e){let t=[],{p:i,flow:r}=n;function s(a,l){if(l-a<1e-6)return;let c={...n,p:[]};n.tone&&(c.tone=[]),r&&(c.flow=[]);function u(f){let h=Math.floor(f),p=Math.min(h+1,i.length/4-1),g=f-h;for(let x=0;x<4;x++)c.p.push(i[h*4+x]*(1-g)+i[p*4+x]*g);n.tone&&c.tone.push(n.tone[h]*(1-g)+n.tone[p]*g),r&&c.flow.push(r[h]*(1-g)+r[p]*g)}u(a);for(let f=Math.floor(a)+1;f<l;f++)u(f);u(l),t.push(c)}let o=0;for(let[a,l]of e)s(o,a),o=l;return s(o,i.length/4-1),t}function x0(n,{radius:e,vacuum:t,flat:i,near:r,far:s,shield:o}){let a=new Map,l;function c(f,h){let{x:p,y:g}=l||{x:f,y:h};l={x:f,y:h};let x=Math.hypot(f-p,h-g),m={x:p,y:g,endX:f,endY:h,length:x,cos:(f-p)/(x||1),sin:(h-g)/(x||1)},d=Math.min(p,f)-e,v=Math.max(p,f)+e,M=Math.min(g,h)-e,_=Math.max(g,h)+e,y=!1;for(let b of n){if(b.removed||b.left>v||b.right<d||b.top>_||b.bottom<M)continue;let T=b.screen;for(let A=4;A<T.length;A+=4){let w=T[A-4],S=T[A-3],E=T[A],R=T[A+1],C=T[A-2],P=T[A+2];if(C<r||P<r||Math.min(C,P)>s)continue;let N=t?Math.max(T[A-1],T[A+3]):0;if(Math.max(w,E)+N<d||Math.min(w,E)-N>v||Math.max(S,R)+N<M||Math.min(S,R)-N>_)continue;let B=E-w,z=R-S,O=q1(w,S,B,z,m,e+N);if(!O)continue;let[J,ee]=O,V=fe=>i?fe:fe*C/((1-fe)*P+fe*C),te=o?Math.min(512,Math.max(1,Math.ceil((ee-J)*Math.hypot(B,z)/3))):1;for(let fe=0;fe<te;fe++){let me=J+(ee-J)*fe/te,re=J+(ee-J)*(fe+1)/te,W=(me+re)*.5,G=C+(P-C)*V(W);if(G>s||o?.(w+W*B,S+W*z,G))continue;if(t){b.removed=!0;break}let $=A/4-1;Y1(b.cuts??=[],$+V(me),$+V(re))&&(b.pieces=null,y=!0,a.set(b.stroke,b))}if(b.removed){y=!0,a.set(b.stroke,b);break}}}return y}function u(f){let h=[];for(let p of f){let g=a.get(p);if(!g)h.push(p);else if(!g.removed){g.pieces??=Z1(p,g.cuts);for(let x of g.pieces)h.push(x)}}return h}return{sweep:c,result:u,get changed(){return a.size>0}}}function y0(n){return n.groups?n:{...n,groups:[{id:1,name:"Group 1",hidden:!1}],activeGroup:1,strokes:n.strokes.map(e=>({...e,group:1}))}}function Co(n,e){return n.solo!=null?n.solo===e.id:!e.hidden}function _s(n){if(!n.groups)return n.strokes;let e=new Set(n.groups.filter(t=>Co(n,t)).map(t=>t.id));return e.size===n.groups.length?n.strokes:n.strokes.filter(t=>e.has(t.group))}var zi=D,Hu=["Cube","Pyramid","Sphere","Tube"];function _0(n,e){return{kind:n,size:e,segments:{Cube:4,Pyramid:4,Sphere:32,Tube:24}[n],matrix:new Ue().toArray()}}function gd(n,e){let t=[0];for(let s=1;s<n.length;s++)t.push(t[s-1]+n[s].distanceTo(n[s-1]));let i=t.at(-1);if(!(i>1e-6))throw Error("Use a longer stroke.");let r=1;return Array.from({length:e},(s,o)=>{let a=i*o/(e-1);for(;r<n.length-1&&t[r]<a;)r++;return n[r-1].clone().lerp(n[r],(a-t[r-1])/(t[r]-t[r-1]||1))})}function v0(n,e,t){let i=new Mt;return i.setAttribute("position",new xt(n,3)),i.setAttribute("uv",new xt(e,2)),i.setIndex(t),i}function M0(n){let e=[],t=[],i=[],r=n[0].length;return n.forEach((s,o)=>s.forEach((a,l)=>{let c=o*r+l;e.push(a.x,a.y,a.z),t.push(l/(r-1),o/(n.length-1)),l&&o&&i.push(c-r-1,c-r,c,c-r-1,c,c-1)})),{pos:e,uv:t,ids:i}}function xd(n){if(n.pos)return v0(n.pos,n.uv,n.ids);if(n.matrix){let i=n.segments,r=n.size,s=r/2,o;switch(n.kind){case"Cube":o=new Rr(r,r,r,i,i,i);break;case"Sphere":o=new io(s,i,Math.max(3,Math.ceil(i/2)));break;case"Tube":o=new Qs(s,s,r,i,12,!0);break;case"Pyramid":o=new eo(s,r,i,12,!1,Math.PI/4);break}return o.applyMatrix4(new Ue().fromArray(n.matrix))}let e=new Cn().fromArray(n.q);if(n.kind==="Curve"){let i=new zi(0,0,n.h*.4).applyQuaternion(e),r=[],s=[],o=[];return n.points.forEach((a,l)=>{let c=new zi(...a),u=l*2,f=l/(n.points.length-1);r.push(...c.clone().sub(i).toArray(),...c.add(i).toArray()),s.push(f,0,f,1),l&&o.push(u-2,u-1,u,u,u-1,u+1)}),v0(r,s,o)}return(n.kind==="Sphere"?new io(Math.min(n.w,n.h)*.42,64,40):new wi(n.w,n.h)).applyQuaternion(e).translate(...n.center)}function b0(n,e){let t=[];for(let s of n){let o=[];for(let c=0;c<s.p.length;c+=4)o.push(new zi().fromArray(s.p,c));let a=gd(o,65),l=t.at(-1);if(l){let c=f=>l.reduce((h,p,g)=>h+p.distanceToSquared(f[g]),0),u=a.slice().reverse();if(c(u)<c(a)&&a.reverse(),c(a)<1e-10)throw Error("Choose a different stroke. These rails overlap.")}t.push(a)}let i=[],r=Math.max(4,Math.min(24,Math.floor(160/(t.length-1))));for(let s=0;s<t.length-1;s++){let o=t[s],a=t[s+1],l=t[s-1]||o,c=t[s+2]||a;for(let u=0;u<r;u++){let f=u/r,h=1-f;i.push(o.map((p,g)=>{let x=a[g].clone().sub(l[g]).multiplyScalar(.5),m=c[g].clone().sub(o[g]).multiplyScalar(.5),d=p.clone().multiplyScalar(h*h*(1+2*f)).addScaledVector(a[g],f*f*(3-2*f)).addScaledVector(x,h*h*f).addScaledVector(m,-h*f*f);if(t.length===2&&g>0&&g<o.length-1){let v=Math.min(8,g,o.length-1-g),M=o[g-v].clone().lerp(a[g-v],f).add(o[g+v].clone().lerp(a[g+v],f)).multiplyScalar(.5);d.lerp(M,3*h*f)}return p.clone().lerp(a[g],f).lerp(d,e)}))}}return i.push(t.at(-1)),{kind:"Loft",...M0(i)}}function S0(n,e,t){let i,r,s;if(n.kind==="Curve"){let h=gd(n.points.map(g=>new zi(...g)),129),p=new zi(0,0,n.h*.4).applyQuaternion(new Cn().fromArray(n.q));({pos:i,uv:r,ids:s}=M0(Array.from({length:33},(g,x)=>h.map(m=>m.clone().addScaledVector(p,x/16-1)))))}else{let h=xd(n);for(i=Array.from(h.attributes.position.array),r=Array.from(h.attributes.uv.array),s=Array.from(h.index.array),h.dispose();s.length<3600;){let x=function(m,d){let v=Math.min(m,d)*1e5+Math.max(m,d);if(p.has(v))return p.get(v);let M=i.length/3;for(let _=0;_<3;_++)i.push((i[m*3+_]+i[d*3+_])/2);for(let _=0;_<2;_++)r.push((r[m*2+_]+r[d*2+_])/2);return p.set(v,M),M},p=new Map,g=[];for(let m=0;m<s.length;m+=3){let d=s[m],v=s[m+1],M=s[m+2],_=x(d,v),y=x(v,M),b=x(M,d);g.push(d,_,b,_,v,y,b,y,M,_,y,b)}s=g}}let o=(t?new zi(0,-1,0):new zi(1,0,0)).applyQuaternion(e.quaternion),a=new zi(0,0,1).applyQuaternion(e.quaternion),l=[],c=new zi,u=1/0,f=-1/0;for(let h=0;h<i.length;h+=3){let p=c.fromArray(i,h).dot(o);u=Math.min(u,p),f=Math.max(f,p),l.push(p)}if(f-u<1e-5)throw Error("Orbit to see the surface, then try Bend again.");return{sheet:{kind:"Bend",pos:i,uv:r,ids:s},normal:a,weights:l.map(h=>(h-u)/(f-u))}}function w0(n,e,t){let i=gd(e.map(u=>new zi(...u)),129),r=i.at(-1).clone().sub(i[0]);if(r.length()<1e-5)throw Error("Draw an open arc with distinct endpoints.");let s=n.normal.clone().cross(r).normalize(),o=i[0].clone(),a=i.map(u=>u.sub(o).dot(s)),l=n.sheet.pos.slice(),c=n.normal;return n.weights.forEach((u,f)=>{let h=u*128,p=Math.min(127,Math.floor(h)),g=(a[p]+(a[p+1]-a[p])*(h-p))*t;l[f*3]+=c.x*g,l[f*3+1]+=c.y*g,l[f*3+2]+=c.z*g}),{...n.sheet,pos:l}}var rn=D,Jn=new Si,Ro=new ma,C0=new rn(0,1,0),Bt=document.querySelector("#stage"),J1=document.querySelector("#axis"),qu=Vu(Jn,ri),Za=qu.sync,Yu=ku(Jn,ri),Ja=Yu.sync;Ro.firstHitOnly=!0;var Mn;try{Mn=new uu({canvas:Bt,alpha:!0,antialias:!0})}catch(n){throw document.querySelector("#toast").textContent="WebGL 2 is unavailable. Try Chrome with hardware acceleration enabled.",n}var{instance:{exports:Wu}}=await WebAssembly.instantiate(await(await fetch("./tubes.wasm")).arrayBuffer(),{env:{abort(){throw Error("Geometry error")}}}),Io=65536,Ms=8;function Md(n,e,t,i,r,s){let o=t.length/4,a=Io+t.length*4,l=Wu.memory,c=a+o*s*12-l.buffer.byteLength;c>0&&l.grow(Math.ceil(c/65536)),new Float32Array(l.buffer,Io,t.length).set(t),Wu.tube(Io,a,o,s,i,...r),n.set(new Float32Array(l.buffer,a,o*s*3),e)}function bd(n,e,t,i,r){for(let s=0;s<i;s++)for(let o=0;o<r;o++,t++){if(s<i-1){let a=o===r-1?t-o:t+1;n[e++]=t,n[e++]=a,n[e++]=t+r,n[e++]=a,n[e++]=a+r,n[e++]=t+r}(s===0||s===i-1)&&o>0&&o<r-1&&(n[e++]=t-o,n[e++]=s?t:t+1,n[e++]=s?t+1:t)}return e}function Zu(n){let e=0;for(let g of n)e+=g.p.length/4;let t=new Float32Array(e*Ms*3),i=new Float32Array(t.length),r=new Uint32Array(e*Ms*6),s=new Float32Array(t.length),o=new Float32Array(e*Ms*4),a=new Uint8Array(o.length),l=zr.map(()=>[]),c=0,u=0;for(let g of n){let{p:x,brush:m=Xn,normal:d=[0,0,1],flow:v}=g,M=u,_=lr.indexOf(m.profile),y=ps.indexOf(m.material),b=ms.indexOf(m.pattern),T=x.length/4;Md(t,c*3,x,_,d,Ms),u=bd(r,u,c,T,Ms);let A=gs(g),w;for(let E=0;E<T;E++)for(let R=0;R<Ms;R++){if(R||(w=A(E)),w.toArray(i,c*3),y===3)s[3*c]=x[4*E+3];else for(let C=0;C<3;C++)s[3*c+C]=t[3*c+C]-x[4*E+C];o[4*c]=m.opacity*.01*(v?.[E]??1),o[4*c+1]=y,o[4*c+2]=b,o[4*c+3]=m.intensity*.01,a[4*c]=Math.round(m.angle*255/180),a[4*c+1]=Math.round(m.contrast*2.55),a[4*c+2]=_===5?255:0,a[4*c+3]=Math.round(m.glow*2.55),c++}let S=r.subarray(M,u);l[y===3?4:m.opacity<100||v||_===5?1:0].push(S),y===1&&l[2].push(S),y===2&&m.glow&&l[3].push(S)}let f=new Mt;f.setAttribute("position",new ut(t,3)),f.setAttribute("color",new ut(i,3)),f.setAttribute("radial",new ut(s,3)),f.setAttribute("surface",new ut(o,4)),f.setAttribute("detail",new ut(a,4,!0));let h=new Uint32Array(l.reduce((g,x)=>x.reduce((m,d)=>m+d.length,g),0)),p=0;for(let g of[0,2,1,3,4]){let x=p;for(let m of l[g])h.set(m,p),p+=m.length;p>x&&f.addGroup(x,p-x,g)}return f.setIndex(new ut(h,1)),f}var bs,T0,Fn,Zn,Xu;function R0(n){let e=new Ne(n.color),t=.19+.81*(.25*e.r+.65*e.g+.1*e.b);return new Ne(.012*t,.91*t,.47*t)}var Po=new xa(new at,1085802);Po.material.transparent=!0;Po.material.opacity=.6;Po.material.fog=!1;function vd(n,e){if(n&&(Jn.remove(n),n.geometry.dispose()),!e.length)return;let t=new pt(Zu(e),zr);return Jn.add(t),t}function bn(n,e){Xu=null,Zn&&Zn.remove(Po);let t=e?.size>0;bs=vd(bs,t?n.filter(i=>!e.has(i)):n),Zn=vd(Zn,t?[...e].map(i=>({...i,color:R0(i),brush:{...Xn,profile:i.brush?.profile||"Round"},flow:null,tone:null})):[]),Zn&&(Zn.geometry.computeBoundingBox(),Po.box.copy(Zn.geometry.boundingBox),Zn.add(Po),Zn.matrixAutoUpdate=!1,Zn.renderOrder=1),ri()}function I0(n,e){if(Xu!==n&&(bn(n),Xu=n),!bs)return;let t=bs.geometry.attributes.color,i=0;for(let r of n){let s=gs(r),o=e.has(r)?R0(r):null;for(let a=0;a<r.p.length/4;a++){let l=o||s(a);for(let c=0;c<Ms;c++)t.setXYZ(i++,l.r,l.g,l.b)}}t.needsUpdate=!0,ri()}function Sd(n){Zn&&(Zn.matrix.copy(n),Zn.matrixWorldNeedsUpdate=!0,ri())}function Ci(){return It}function Vi(n){T0=vd(T0,n),ri()}var hr=new ga(80,80,8559533,10071226);hr.renderOrder=-3;hr.position.y=-1.38;hr.material.transparent=!0;hr.material.opacity=.29;hr.material.depthWrite=!1;Jn.add(hr);Jn.fog=new na(15397109,.05);var Ju=new va(40);Ju.setColors(15293259,2402170,3704796);Ju.visible=!1;Jn.add(Ju);var _d=md(Mn,ri),Xa=md(Mn,()=>{}),P0=ki;function Lo(){_d.draw(Jn,It,P0,de,Bt.width,Bt.height)}function $a(n=ki){P0=n,Ju.visible=n.axes,hr.visible=n.grid,document.getElementById("editor").classList.toggle("customWorld",n.background!=="Studio"),document.getElementById("grid").classList.toggle("on",n.grid),Jn.fog.color.set(n.world),Jn.fog.density=n.render&&n.fog?n.density/100:.05,hr.material.fog=!0,_d.load(n.background==="Photo"?n.backdrop:null)?.catch(()=>{}),n.background==="Studio"&&!(n.render&&(n.blur||n.grain||n.pixels))&&_d.release(),ri()}function L0(){Lo();let n=document.createElement("canvas"),e=n.width=innerWidth,t=n.height=innerHeight,i=n.getContext("2d",{willReadFrequently:!0});i.save(),i.translate(e*.48,t*.38),i.scale(e*.7354,t*.8768);let r=i.createRadialGradient(0,0,0,0,0,1);return r.addColorStop(0,"#fbfcfd"),r.addColorStop(.68,"#edf2f5"),r.addColorStop(1,"#e0e8ef"),i.fillStyle=r,i.fillRect(-2,-2,4,4),i.restore(),i.drawImage(Bt,0,0,e,t),n}function D0(n,e){Lo();let t=document.createElement("canvas"),i=t.getContext("2d"),r=n/innerWidth,s=e/innerHeight,o=i.createRadialGradient(0,0,0,0,0,1);return o.addColorStop(0,"#fbfcfd"),o.addColorStop(.68,"#edf2f5"),o.addColorStop(1,"#e0e8ef"),i.save(),i.translate(.5-(r-.48)/.7354,.5-(s-.38)/.8768),i.fillStyle=o,i.fillRect(-2,-2,4,4),i.restore(),i.drawImage(Bt,Math.floor(r*Bt.width),Math.floor(s*Bt.height),1,1,0,0,1,1),"#"+Array.from(i.getImageData(0,0,1,1).data.slice(0,3),a=>a.toString(16).padStart(2,"0")).join("")}function U0(){return{heading:Math.round(zt.radToDeg(Math.atan2(Math.sin(de.yaw),Math.cos(de.yaw)))),altitude:Math.round(zt.radToDeg(de.pitch))}}var A0=new Ti(-1,1,1,-1,.01,500),Gu=new pn(36,1,.01,500),It=Gu,yd=!1,N0;function F0(n){N0=n}var de={yaw:0,pitch:0,d:10,target:new rn,flat:!1};function $u(n,e){return n.focal?18/(n.focal*e):Math.tan(Math.PI/10)}function Do(n=de){return n.focal??18/(innerWidth/innerHeight*Math.tan(Math.PI/10))}function B0(){delete de.focal,delete de.pin}function Ka(n=!1){B0(),Object.assign(de,{yaw:n?.79:0,pitch:n?.35:0,d:Math.max(9.4,8.9*innerHeight/innerWidth),target:new rn,flat:!1}),Bn()}function Ss(n){n&&(B0(),Object.assign(de,n,{target:new rn().fromArray(n.target)}),Bn())}function Hi(){return{...de,target:de.target.toArray()}}function O0(n,e){let t=new Si,i=new pt(Zu(e),zr),r=new Ti(-3,3,.78,-.78,.01,20);r.position.z=5,t.add(i);let s=n.getContext("2d"),o=Math.min(Bt.width/n.width,Bt.height/n.height,1),a=Math.floor(n.width*o),l=Math.floor(n.height*o),c=Mn.getPixelRatio();try{Mn.setViewport(0,0,a/c,l/c),Mn.render(t,r),s.clearRect(0,0,n.width,n.height),s.drawImage(Bt,0,Bt.height-l,a,l,0,0,n.width,n.height)}finally{i.geometry.dispose(),Mn.setViewport(0,0,innerWidth,innerHeight),Lo()}}async function Ku(n,e=480,t=320){let i=new Si,r=Vu(i,()=>{});r.sync(n.images,-2),await r.ready();let s=n.environment||ki,o=s.background==="Photo"?new Kt(await kr(s.backdrop)):null;o&&(o.colorSpace=$t,o.needsUpdate=!0);let a=ku(i,()=>{});a.sync(n.models,-2);let{yaw:l,pitch:c,d:u,target:f,flat:h}=n.camera,p=e/t,g=$u(n.camera,p),x=u*g,m=h?new Ti(-x*p,x*p,x,-x,.01,500):new pn(zt.radToDeg(2*Math.atan(g)),p,.01,500),d=new rn().fromArray(f);m.position.setFromSphericalCoords(u,Math.PI/2-c,l).add(d),m.lookAt(d);let v=new pt(Zu(_s(n)),zr);i.add(v);let M=document.createElement("canvas");M.width=e,M.height=t;let _=M.getContext("2d"),y=Math.min(Bt.width/e,Bt.height/t,1),b=Math.floor(e*y),T=Math.floor(t*y),A=Mn.getPixelRatio();try{return Mn.setViewport(0,0,b/A,T/A),Xa.draw(i,m,s,n.camera,b,T,{texture:o}),_.drawImage(Bt,0,Bt.height-T,b,T,0,0,e,t),M.toDataURL("image/webp",.9)}finally{Mn.setViewport(0,0,innerWidth,innerHeight),v.geometry.dispose(),r.sync(),a.sync(),o?.dispose(),Lo()}}function wd(){de.pin&&de.target.fromArray(de.pin);let n=Math.max(Math.abs(Math.cos(de.yaw)),Math.abs(Math.sin(de.yaw)));Math.abs(Math.tan(de.pitch))>n?(de.pitch=Math.sign(de.pitch)*(Math.PI/2-1e-4),de.yaw=0):(de.pitch=0,de.yaw=Math.round(de.yaw/(Math.PI/2))*Math.PI/2),de.flat=!0,Bn()}function Td(n,e){let t=de.yaw-n*.006,i=zt.clamp(de.pitch+e*.006,-1.5707,1.5707);if(de.pin){let r=new rn().fromArray(de.pin),s=new Cn().setFromEuler(new ni(-i,t,0,"YXZ"));de.target.sub(r).applyQuaternion(It.quaternion.clone().invert()).applyQuaternion(s).add(r)}de.yaw=t,de.pitch=i,Bn()}function $1(){let n=J1.getContext("2d");n.clearRect(0,0,180,180);let e=It.quaternion.clone().invert(),i=[new rn(1,0,0),C0.clone(),new rn(0,0,1)].flatMap((r,s)=>[1,-1].map(o=>({v:r.clone().multiplyScalar(o).applyQuaternion(e),s:o,i:s})));for(let{v:r,s,i:o}of i.sort((a,l)=>a.v.z-l.v.z)){let a=90+r.x*64,l=90-r.y*64;n.globalAlpha=s>0?1:.45,n.strokeStyle=n.fillStyle=["#e95b4b","#24a77a","#3887dc"][o],n.lineWidth=4,n.beginPath(),n.moveTo(90,90),n.lineTo(a,l),n.stroke(),n.beginPath(),n.arc(a,l,s>0?18:8,0,7),n.fill(),s>0&&(n.fillStyle="white",n.font="bold 21px Arial",n.textAlign="center",n.fillText("XYZ"[o],a,l+7))}}function Bn(){let n=innerWidth/innerHeight,e=$u(de,n),t=de.d*e;Gu.fov=zt.radToDeg(2*Math.atan(e)),It=de.flat?A0:Gu,Object.assign(A0,{left:-t*n,right:t*n,top:t,bottom:-t}),Gu.aspect=n,It.position.setFromSphericalCoords(de.d,Math.PI/2-de.pitch,de.yaw).add(de.target),It.lookAt(de.target),It.updateProjectionMatrix(),It.updateMatrixWorld(),document.querySelector("#lens").textContent=de.flat?"Orthographic":"Perspective \xB7 "+Math.round(Do())+" mm";let i=document.getElementById("pivotMarker");if(i.hidden=!de.pin||!document.getElementById("showPivot").checked,!i.hidden){let r=new rn().fromArray(de.pin).project(It);i.hidden=Math.abs(r.z)>1,i.style.left=(r.x+1)*50+"%",i.style.top=(1-r.y)*50+"%"}N0?.(),document.querySelector("#projection").classList.toggle("on",de.flat),$1(),ri()}function ri(){yd||(yd=!0,requestAnimationFrame(()=>{yd=!1,Lo()}))}function k0(){Mn.setPixelRatio(Math.min(2,devicePixelRatio)),Mn.setSize(innerWidth,innerHeight,!1),Bn()}window.addEventListener("resize",k0);k0();function Ad(n,e){Ro.setFromCamera({x:n/innerWidth*2-1,y:1-e/innerHeight*2},It);let t=Ro.ray.direction,i=It.matrixWorldInverse.elements,r=-(i[2]*t.x+i[6]*t.y+i[10]*t.z);return Ro.near=It.near/r,Ro.far=It.far/r,Ro}function Ya(n,e){return Ad(n,e).ray.intersectPlane(new mn().setFromNormalAndCoplanarPoint(It.getWorldDirection(new rn),de.target),new rn)}function ja(n,e,t,i,r){let s=Ya(n,e);de.d=zt.clamp(de.d*r,.45,400),Bn(),de.target.add(s.sub(Ya(t,i))),Bn()}function ju(n,e){let t=Yu.target||qu.target||Fn;return t?Ad(n,e).intersectObject(t,!1)[0]?.point:Ya(n,e)}function Qt(){return 2*de.d*$u(de,innerWidth/innerHeight)/innerHeight}function z0(n,e){let t=new rn,i=Qt();return n.map(r=>{let{p:s}=r,o=new Float64Array(s.length),a=1/0,l=1/0,c=-1/0,u=-1/0;for(let f=0;f<s.length;f+=4){t.fromArray(s,f).applyMatrix4(It.matrixWorldInverse);let h=-t.z,p=e+s[f+3]/i*(de.flat?1:de.d/Math.max(.01,h));t.applyMatrix4(It.projectionMatrix);let g=(t.x+1)*innerWidth/2,x=(1-t.y)*innerHeight/2;o[f]=g,o[f+1]=x,o[f+2]=h,o[f+3]=p,a=Math.min(a,g-p),c=Math.max(c,g+p),l=Math.min(l,x-p),u=Math.max(u,x+p)}return{stroke:r,screen:o,left:a,right:c,top:l,bottom:u}})}function Qa(n,e=!1,t=!1){let i=z0(n,8),r=Qt();return(s,o)=>{let a,l=1/0,c=1/0;for(let{stroke:u,screen:f,left:h,right:p,top:g,bottom:x}of i)if(!(s<h||s>p||o<g||o>x))for(let m=4;m<f.length;m+=4){let d=f[m-4],v=f[m-3],M=f[m]-d,_=f[m+1]-v,y=zt.clamp(((s-d)*M+(o-v)*_)/(M*M+_*_||1),0,1),b=d+M*y,T=v+_*y,A=zt.lerp(f[m-2],f[m+2],y),w=Math.hypot(b-s,T-o)-zt.lerp(f[m-1],f[m+3],y);if(!(A<It.near||A>It.far||w>0||w>l+.1||Math.abs(w-l)<.1&&A>c)){if((Fn||qu.target||Yu.target)&&!e){let S=ju(b,T);if(S&&-S.applyMatrix4(It.matrixWorldInverse).z+r*2<A)continue}if(a=u,t){let S=de.flat?y:y*f[m-2]/((1-y)*f[m+2]+y*f[m-2]);a=t==="sample"?{stroke:u,color:"#"+gs(u)(m/4-1,S).getHexString()}:new rn().fromArray(u.p,m-4).lerp(new rn().fromArray(u.p,m),S)}l=w,c=A}}return a}}function V0(n,e,t){let i=Qa(n,!0,!0)(e,t);if(i)return i;if(!hr.visible)return null;let r=Ad(e,t).ray.intersectPlane(new mn(C0,1.38),new rn);return r&&Math.max(Math.abs(r.x),Math.abs(r.z))<=40?r:null}function H0(n){if(!n.length)return!1;let e=new at,t=new rn,i=0;for(let{p:o}of n)for(let a=0;a<o.length;a+=4)e.expandByPoint(t.fromArray(o,a)),i=Math.max(i,o[a+3]);let r=e.expandByScalar(i).getBoundingSphere(new Dn),s=$u(de,innerWidth/innerHeight)*Math.min(1,innerWidth/innerHeight);return de.target.copy(r.center),delete de.pin,de.d=zt.clamp(r.radius*1.12/(de.flat?s:Math.sin(Math.atan(s))),.45,400),Bn(),!0}function G0(n,e,t){let i=Qt()*2,r=Fn||qu.target||Yu.target?(s,o,a)=>{let l=ju(s,o);return l&&-l.applyMatrix4(It.matrixWorldInverse).z+i<a}:null;return x0(z0(n,0),{radius:e,vacuum:t,shield:r,flat:de.flat,near:It.near,far:It.far})}function Qu(n,e){return{kind:n,center:de.target.toArray(),q:It.quaternion.toArray(),w:Qt()*innerWidth*.76,h:Qt()*innerHeight*.72,points:e}}function W0(){return Fn.geometry.computeBoundingBox(),Fn.geometry.boundingBox.getCenter(new rn)}function X0(n){Fn.matrixAutoUpdate=!1,Fn.matrix.copy(n),Fn.matrixWorldNeedsUpdate=!0,ri()}function Gi(n,e=null){if(Fn&&(Jn.remove(Fn),Fn.traverse(a=>{a.geometry.dispose(),a.material.dispose()}),Fn=null),ri(),!n)return;let t=xd(n),i=e||Array.from({length:t.attributes.position.count},()=>1);t.setAttribute("progress",new xt(i,1));let r=n.matrix?n.segments:n.kind==="Sphere"?24:n.kind==="Plane"?Math.max(4,Math.round(12*n.w/n.h)):12,s=n.kind==="Cube"?n.segments:12,o=new xn({transparent:!0,side:kt,depthWrite:!1,uniforms:{scale:{value:new Je(r,s)}},vertexShader:"attribute float progress;varying float start;varying vec2 v;void main(){start=progress;v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float start;varying vec2 v;uniform vec2 scale;
 void main(){vec2 t=v*scale; vec2 grid=abs(fract(t-.5)-.5)/max(fwidth(t),vec2(.0001));
 float l=1.-smoothstep(.0,1.,min(grid.x,grid.y));
 vec2 e=min(v,1.-v)/max(fwidth(v),vec2(.00001));
 float edge=1.-smoothstep(.4,1.8,min(e.x,e.y));
 gl_FragColor=start<max(.012,2.*fwidth(start))?vec4(1.,.38,.05,.97):vec4(.15,.61,.8,.085+.19*l+.45*edge);}`});Fn=new pt(t,o),Fn.updateMatrixWorld(),Jn.add(Fn)}var E0,qa=new er;for(let n=0;n<3;n++){let e=new rn().setComponent(n,1);qa.add(new ya(e,new rn,1,[15293259,2402170,3704796][n]))}function q0(n){clearTimeout(E0),qa.children.forEach((e,t)=>{e.visible=!!(n&1<<t)}),qa.scale.setScalar(Qt()*135),Jn.add(qa),ri(),E0=setTimeout(()=>{Jn.remove(qa),ri()},1200)}function Y0(n){let e=It.clone(),t=innerWidth/innerHeight,i=new Si,r=Vu(i,()=>{}),o=bs&&!Zn&&!Xu?bs.geometry:Zu(_s(n)),a=new pt(o,zr),l=n.environment||ki,c=Hi(),u=Xa.load(l.background==="Photo"?l.backdrop:null);i.add(a);let f=ku(i,()=>{}),h=(n.models||[]).filter(d=>d.mode!=="hidden"),p=(n.images||[]).filter(d=>d.mode==="trace"||d.mode==="view"),g=!1,x=!1;async function m(d,{background:v,color:M,include:_},y){let b=_&&p.length+h.length>0;if(b!==g&&(f.sync(b?h:[],-2),r.sync(b?p:[],-2),g=b),b&&await r.ready(),await u,x)return;let{width:T,height:A}=d,w=d.getContext("2d");if(!w)throw Error("Canvas unavailable. Choose a lower resolution.");let S=Math.max(T,A*t),E=S/t,R=(S-T)/2,C=(E-A)/2;if(w.clearRect(0,0,T,A),v==="studio"){w.save(),w.translate(S*.48-R,E*.38-C),w.scale(S*.52*Math.SQRT2,E*.62*Math.SQRT2);let J=w.createRadialGradient(0,0,0,0,0,1);J.addColorStop(0,"#fbfcfd"),J.addColorStop(.68,"#edf2f5"),J.addColorStop(1,"#e0e8ef"),w.fillStyle=J,w.fillRect(-2,-2,4,4),w.restore()}else v==="solid"&&(w.fillStyle=M,w.fillRect(0,0,T,A));let P=l.render&&v!=="transparent"?Math.min(Math.floor(Math.min(Bt.width,Bt.height)/4),(l.blur?25:0)+(l.pixels?Math.ceil(l.block*S/innerWidth/2)+1:0)):0,N=Math.min(Bt.width-2*P,1536),B=Math.min(Bt.height-2*P,1536);if(!N||!B)throw Error("Reopen the drawing and try again.");let z=Math.ceil(T/N)*Math.ceil(A/B),O=0;for(let J=0;J<A;J+=B)for(let ee=0;ee<T;ee+=N){let V=Math.min(N,T-ee),te=Math.min(B,A-J),fe=Mn.getPixelRatio();if(Bt.width<V||Bt.height<te||Mn.getContext().isContextLost())throw Error("Display changed. Reopen Export image and try again.");let me=R+ee-P,re=C+J-P,W=V+2*P,G=te+2*P;e.setViewOffset(S,E,me,re,W,G);let $=Mn.getViewport(new Rt);try{Mn.setViewport(0,0,W/fe,G/fe),Xa.draw(i,e,l,c,W,G,{background:v,color:M,x:me,y:re,fw:S,fh:E}),w.drawImage(Bt,P,Bt.height-te-P,V,te,ee,J,V,te)}finally{Mn.setViewport($),Lo()}y&&++O<z&&await y(O/z)}}return{draw:m,aspect:t,hasInk:o.index.count>0,planes:p.length+h.length,flat:e.isOrthographicCamera,dispose(){x=!0,r.sync(),f.sync(),bs?.geometry!==o&&o.dispose(),Xa.load(null),Xa.release()}}}function Z0(n,e,{mode:t,radius:i,inner:r,strength:s}){let o=Wu.memory,a=Io+n.byteLength-o.buffer.byteLength;a>0&&o.grow(Math.ceil(a/65536));let l=new Float64Array(o.buffer,Io,n.length);l.set(n);let c=!1;for(let[u,f,h,p]of e)Wu.deform(Io,n.length/3,t,u,f,h,p,i,r,s)&&(c=!0);return c&&n.set(l),c}var Ge=n=>document.getElementById(n),J0=(n,e)=>{let t=document.createElement("button");return t.textContent=n,t.onclick=e,t};function K1(n,e){if(n.brush)return n.brush;let t=Math.max(1,Math.min(100,Math.round(2*n.p[3]/e)));return{...Xn,color:n.color,width:t,pressure:"Off"}}function j1(n,e,t){if(!Object.keys(t).some(s=>e[s]!==t[s]))return n;if(!n.brush&&Object.keys(t).every(s=>s==="color"))return{...n,color:t.color};let i={...e,...t},r={...n,brush:i,color:i.color,normal:n.normal||[0,0,1]};if(i.width!==e.width){let s=i.width/e.width;r.p=n.p.slice();for(let o=3;o<r.p.length;o+=4)r.p[o]*=s}return r}function $0({selected:n,ink:e,presets:t=[],exit:i}){let r=Ge("stylePanel"),s=Qt(),o=new Map(e.map(C=>[C,K1(C,s)])),a={},l=[],c=[];Ge("restyleWheel").open=!1;let u=dl(Ge("selectedWheel"),(C,P)=>{P?A({color:C}):(Ge("inkHex").value=C,Ge("inkColor").value=C,y({color:C}))}),f=n,h={},p=null,g=0,x=!1,m=!1,d=(C,P)=>P==="group"?C.group:o.get(C)[P];function v(C){if(C in h)return h[C];let P=d(f.values().next().value,C);for(let N of f)if(d(N,C)!==P)return null;return P}function M(C){let P=new Map;for(let N of f){let B=j1(N,o.get(N),C);B!==N&&P.set(N,B)}return P}function _(){if(g=0,m)return bn(e,f);if(x)return bn(e);let C=M(p||h);bn(e.map(P=>C.get(P)||P))}function y(C){p={...h,...C},g||(g=requestAnimationFrame(_))}function b(){p=null,Ge("styleCount").textContent=f.size+(f.size===1?" stroke":" strokes"),Ge("styleUndo").disabled=!l.length,Ge("styleRedo").disabled=!c.length;let C=Object.keys(h).length>0;Ge("styleApply").disabled=!C&&f===n;for(let z of Ge("styleMatch").children)z.disabled=C||f.size===e.length;Ge("matchHint").textContent=C?"Undo style changes to expand the selection.":f.size===e.length?"All visible ink selected.":"Matches visible strokes across groups.";let P=v("color"),N=v("material"),B=v("profile");Ge("inkHex").value=P?.toUpperCase()||"",Ge("inkHex").placeholder="Mixed",Ge("inkColor").value=P||o.get(f.values().next().value).color,u(Ge("inkColor").value),Ge("styleProfile").textContent=B||"Mixed",Ge("styleMaterial").textContent=N||"Mixed";for(let[z,O]of[["inkProfiles",B],["inkMaterials",N],["inkSwatches",P]])for(let J of Ge(z).children){let ee=J.value===O;J.classList.toggle("on",ee),J.setAttribute("aria-pressed",String(ee))}for(let[z,{slider:O,number:J}]of Object.entries(a)){let ee=v(z);O.value=ee??o.get(f.values().next().value)[z],J.value=ee??"",J.placeholder="Mix",O.setAttribute("aria-valuetext",ee===null?"Mixed":String(ee))}Ge("inkGlow").hidden=N!=="Glow",Ge("inkPatternRow").hidden=!["Shaded","Shadeless"].includes(N),Ge("inkPattern").value=v("pattern")||"",Ge("inkPreset").value="",g||(g=requestAnimationFrame(_))}function T(C,P=f){l.push({targets:f,patch:h}),l.length>60&&l.shift(),c.length=0,h=C,f=P,b()}function A(C){let P={...h,...C};for(let N of Object.keys(C)){let B=!0;for(let z of f)if(d(z,N)!==C[N]){B=!1;break}B&&delete P[N]}if(Object.keys(C).every(N=>h[N]===P[N]))return b();T(P)}function w(C){let P=C?c:l;if(!P.length)return;let N=P.pop();(C?l:c).push({targets:f,patch:h}),f=N.targets,h=N.patch,b()}for(let C of Ge("styleMatch").children)C.onclick=()=>{let P=C.dataset.match,N=new Set([...f].map(z=>d(z,P))),B=new Set(e.filter(z=>N.has(d(z,P))));B.size>f.size?T({},B):Ge("matchHint").textContent="No additional matches."};function S(C,P,N){let B=document.createElement("div"),z=document.createElement("input"),O=document.createElement("input");B.className="brushRange",B.textContent=N,z.type="range",O.type="number",O.inputMode="numeric";for(let J of[z,O]){let[ee,V]=Ca[P];J.min=ee,J.max=V,J.setAttribute("aria-label","Selected "+P+(J===O?" value":""))}z.oninput=()=>{O.value=z.value,z.setAttribute("aria-valuetext",z.value),y({[P]:+z.value})},z.onchange=()=>A({[P]:+z.value}),z.onpointercancel=b,O.onchange=()=>O.value&&O.validity.valid?A({[P]:+O.value}):b(),O.onkeydown=J=>{J.key==="Enter"&&O.blur()},a[P]={slider:z,number:O},B.append(z,O),Ge(C).append(B)}Ge("styleRanges").replaceChildren(),Ge("inkGlow").replaceChildren(),S("styleRanges","width","Width \xB7 px"),S("styleRanges","opacity","Opacity %"),S("inkGlow","glow","Glow %");for(let[C,P,N]of[["inkProfiles","profile",lr],["inkMaterials","material",ps]])Ge(C).replaceChildren(...N.map((B,z)=>{let O=J0(B,()=>A({[P]:B}));return O.value=B,P==="profile"&&O.prepend(Ge("profiles").children[z].querySelector("svg").cloneNode(!0)),O}));Ge("inkSwatches").replaceChildren(...[...Ge("colors").children].map(C=>{let P=C.title,N=J0("",()=>A({color:P})),B=document.createElement("i");return N.title=N.value=P,B.style.background=P,N.append(B),N})),Ge("inkColor").oninput=C=>{y({color:C.target.value}),Ge("inkHex").value=C.target.value},Ge("inkColor").onchange=C=>A({color:C.target.value}),Ge("inkHex").onchange=C=>{let P=C.target.value.trim().replace(/^#/,"").toLowerCase();/^[a-f0-9]{6}$/.test(P)?A({color:"#"+P}):b()},Ge("inkHex").onkeydown=C=>{C.key==="Enter"&&C.target.blur()},Ge("inkPattern").replaceChildren(new Option("Mixed",""),...ms.map(C=>new Option(C,C))),Ge("inkPattern").options[0].disabled=!0,Ge("inkPattern").onchange=C=>A({pattern:C.target.value}),Ge("inkPresetRow").hidden=!t.length,Ge("inkPreset").replaceChildren(new Option("Apply preset\u2026",""),...t.map((C,P)=>new Option(C.name,P))),Ge("inkPreset").onchange=C=>{let P=t[C.target.value];if(!P)return;let{pressure:N,response:B,...z}=P.brush;A(z)};function E(C){cancelAnimationFrame(g);for(let N of r.querySelectorAll("button,input,select"))N.onclick=N.oninput=N.onchange=N.onkeydown=N.oncontextmenu=null,N.onpointercancel=N.onpointerdown=N.onlostpointercapture=null;Ge("selectedWheel").replaceWith(Ge("selectedWheel").cloneNode(!1)),r.hidden=!0,Ge("editor").classList.remove("restyling");let P=C?M(h):new Map;i(P,C?new Set([...f].map(N=>P.get(N)||N)):n)}Ge("styleUndo").onclick=()=>w(!1),Ge("styleRedo").onclick=()=>w(!0),Ge("styleApply").onclick=()=>E(!0),Ge("styleCancel").onclick=()=>E(!1);function R(C,P){let N=Ge(C);function B(z){N.classList.toggle("on",z),P(z),g||(g=requestAnimationFrame(_))}N.classList.remove("on"),N.oncontextmenu=z=>z.preventDefault(),N.onpointerdown=z=>{N.setPointerCapture(z.pointerId),B(!0)},N.onlostpointercapture=()=>B(!1)}return R("styleCompare",C=>x=C),R("styleLocate",C=>m=C),r.hidden=!1,Ge("editor").classList.add("restyling"),Ge("styleBody").scrollTop=0,b(),{styling:!0,step:w,cancel:()=>E(!1)}}var dt=n=>document.getElementById(n),Q1=["Push","Pinch","Comb"],Ed=["Size","Range","Strength"];function K0(){let n=+dt("liqSize").value/2;return{mode:Q1.indexOf(dt("liqMode").value),radius:n,inner:n*dt("liqRange").value/100,strength:dt("liqStrength").value/100}}function ew(n,e,t,i){let r=K0(),s=Ci(),o=new D,a=new D(1,0,0).applyQuaternion(s.quaternion),l=new D(0,1,0).applyQuaternion(s.quaternion),c=Qt();function u(v){let M=[],_=1/0,y=1/0,b=-1/0,T=-1/0,A=v.p;for(let w=0;w<A.length;w+=4){o.fromArray(A,w).applyMatrix4(s.matrixWorldInverse);let S=-o.z;o.applyMatrix4(s.projectionMatrix);let E=(o.x+1)*innerWidth/2,R=(1-o.y)*innerHeight/2,C=S>=s.near&&S<=s.far?c*(de.flat?1:S/de.d):0;M.push(E,R,C),C&&(_=Math.min(_,E),b=Math.max(b,E),y=Math.min(y,R),T=Math.max(T,R))}return{line:v,coords:new Float64Array(M),left:_,top:y,right:b,bottom:T}}function f(v){if(r.mode===2||e<=0)return v;let{coords:M,line:_}=v,{p:y,flow:b}=_,T=Math.max(8,r.radius*.4),A,w=0;for(let S=3,E=4;S<M.length;S+=3,E+=4){let R=Math.hypot(M[S]-M[S-3],M[S+1]-M[S-2]),C=M[S+2]&&M[S-1]?Math.min(64,Math.ceil(R/T),e-w+1):1;C>1&&!A&&(A={..._,p:y.slice(0,E)},_.tone&&(A.tone=_.tone.slice(0,E/4)),b&&(A.flow=b.slice(0,E/4)));for(let P=1;P<C;P++){let N=P/C,B=N*M[S-1]/((1-N)*M[S+2]+N*M[S-1]);for(let z=0;z<4;z++)A.p.push(y[E+z-4]*(1-B)+y[E+z]*B);_.tone&&A.tone.push(_.tone[E/4-1]*(1-B)+_.tone[E/4]*B),b&&A.flow.push(b[E/4-1]*(1-B)+b[E/4]*B),w++}A&&(A.p.push(y[E],y[E+1],y[E+2],y[E+3]),_.tone&&A.tone.push(_.tone[E/4]),b&&A.flow.push(b[E/4]))}return A?{...u(A),added:w}:v}let h=n.map(u),p=n.slice(),g=[],x=!1;function m(v,M){let _=Math.hypot(v-t,M-i);if(_<.35)return;let y=Math.ceil(_/Math.min(6,r.radius*.18)),b=(v-t)/y,T=(M-i)/y;for(let A=0;A<y;A++)g.push([t+(A+.5)*b,i+(A+.5)*T,b,T]);t=v,i=M}function d(){if(!g.length||!r.strength)return!1;let v=!1,M=1/0,_=1/0,y=-1/0,b=-1/0;for(let[T,A]of g)M=Math.min(M,T-r.radius),y=Math.max(y,T+r.radius),_=Math.min(_,A-r.radius),b=Math.max(b,A+r.radius);for(let T=0;T<h.length;T++){let A=h[T];if(A.left>y||A.right<M||A.top>b||A.bottom<_)continue;A.base||(A=f(A),A.base=A.coords.slice());let{coords:w,base:S,line:E}=A;if(Z0(w,g,r)){A.edited||(e-=A.added||0,A.edited={...E,p:E.p.slice()},h[T]=A,p[T]=A.edited);for(let R=0,C=0;R<w.length;R+=3,C+=4){let P=w[R+2];if(!P)continue;let N=(w[R]-S[R])*P,B=(S[R+1]-w[R+1])*P;o.fromArray(E.p,C).addScaledVector(a,N).addScaledVector(l,B).toArray(A.edited.p,C)}A.left=Math.min(A.left,M),A.right=Math.max(A.right,y),A.top=Math.min(A.top,_),A.bottom=Math.max(A.bottom,b),v=x=!0}}return g.length=0,v}return{move:m,flush:d,next:p,get changed(){return x}}}function j0({selected:n,ink:e,total:t,controls:i,exit:r}){let s=[...n],o=e.filter(R=>!n.has(R)),a=dt("liqPanel"),l=dt("liqCursor"),c=dt("liqMode"),u=s,f=null,h=!1,p=!1,g=[],x=[],m=3e5-t+s.reduce((R,C)=>R+C.p.length/4,0),d=["Drag to move nearby points.","Pull points toward the brush center.","Rub over uneven lines to smooth them."];dt("editor").classList.add("liquifying"),dt("liqActions").hidden=!1,dt("liqCount").textContent=s.length+" selected";function v(R,C){l.style.left=R+"px",l.style.top=C+"px",l.hidden=p||h}function M(){l.hidden=!0}function _(){let{radius:R,inner:C,mode:P}=K0();l.style.width=l.style.height=2*R+"px",dt("liqCore").style.width=dt("liqCore").style.height=2*C+"px",l.dataset.mode=c.value,dt("liqHint").textContent=d[P];for(let N of Ed)dt("liq"+N+"Out").textContent=dt("liq"+N).value+(N==="Size"?" px":"%")}function y(){M(),dt("undo").disabled=!g.length||h,dt("redo").disabled=!x.length||h,dt("liqReset").disabled=dt("liqCompare").disabled=u===s,dt("liqApply").disabled=h,dt("liqCompare").classList.toggle("on",h),dt("liqSwitch").textContent=p?"Liquify":"Transform",a.hidden=p,i.show(p?u.length:0),p?(Vi([]),bn(o,new Set(h?s:u))):Vi(h?s:u)}function b(R){g.push(u),g.length>60&&g.shift(),x.length=0,u=R,y()}function T(R){if(h||f)return;let C=R?x:g;C.length&&((R?g:x).push(u),u=C.pop(),y())}function A(){M(),(f||h)&&(f=null,h=!1,y())}function w(R){i.cancel(),A(),dt("editor").classList.remove("liquifying"),a.hidden=dt("liqActions").hidden=!0,Vi([]);for(let C of["liqGrip","liqCompare","liqSwitch","liqReset","liqCancel","liqApply",...Ed.map(P=>"liq"+P),"liqMode"]){let P=dt(C);P.onclick=P.oninput=P.onpointerdown=P.onpointermove=P.onpointerup=P.onpointercancel=P.onlostpointercapture=P.onkeydown=P.onkeyup=P.onblur=null}r(R&&u!==s?new Map(s.map((C,P)=>[C,u[P]])):null,R)}c.oninput=_;let S=dt("liqGrip");S.onpointerdown=R=>{S.setPointerCapture(R.pointerId);let C=c.selectedIndex;S.onpointermove=P=>{S.hasPointerCapture(P.pointerId)&&(c.selectedIndex=Math.min(2,Math.max(0,C+Math.round((P.clientY-R.clientY)/30))),_())}};for(let R of Ed){let C=dt("liq"+R);C.oninput=()=>{_(),v(innerWidth/2,innerHeight/2)},C.onpointerup=C.onpointercancel=C.onblur=M}dt("liqReset").onclick=()=>{u!==s&&b(s)},dt("liqSwitch").onclick=()=>{p=!p,p||bn(o),y()};let E=dt("liqCompare");return E.onpointerdown=R=>{E.setPointerCapture(R.pointerId),h=!0,y()},E.onpointerup=E.onpointercancel=E.onlostpointercapture=E.onblur=()=>{h&&(h=!1,y())},E.onkeydown=R=>{(R.key===" "||R.key==="Enter")&&(R.preventDefault(),h=!0,y())},E.onkeyup=E.onblur,dt("liqApply").onclick=()=>w(!0),dt("liqCancel").onclick=()=>w(!1),bn(o),_(),y(),{liquid:!0,step:T,hide:M,abort:A,cancel:()=>w(!1),apply:()=>w(!0),get solid(){return p||h},selection:()=>p&&!h?new Set(u):null,transformed:R=>b(u.map(C=>R.get(C)||C)),cursorAt:v,begin(R,C){let P=m-u.reduce((N,B)=>N+B.p.length/4,0);f=ew(u,P,R,C),v(R,C)},move(R,C){v(R,C),f.move(R,C)},preview(){f?.flush()&&Vi(f.next)},finish(){f.flush();let R=f.changed?f.next:null;f=null,M(),R&&b(R)}}}var sn=Uint8Array,si=Uint16Array,Ld=Int32Array,Dd=new sn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Ud=new sn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Q0=new sn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ax=function(n,e){for(var t=new si(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new Ld(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},lx=ax(Dd,2),tw=lx.b,Rd=lx.r;tw[28]=258,Rd[258]=28;var cx=ax(Ud,0),AI=cx.b,ex=cx.r,Id=new si(32768);for(mt=0;mt<32768;++mt)fr=(mt&43690)>>1|(mt&21845)<<1,fr=(fr&52428)>>2|(fr&13107)<<2,fr=(fr&61680)>>4|(fr&3855)<<4,Id[mt]=((fr&65280)>>8|(fr&255)<<8)>>1;var fr,mt,nl=(function(n,e,t){for(var i=n.length,r=0,s=new si(e);r<i;++r)n[r]&&++s[n[r]-1];var o=new si(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(t){a=new si(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],u=e-n[r],f=o[n[r]-1]++<<u,h=f|(1<<u)-1;f<=h;++f)a[Id[f]>>l]=c}else for(a=new si(i),r=0;r<i;++r)n[r]&&(a[r]=Id[o[n[r]-1]++]>>15-n[r]);return a}),ws=new sn(288);for(mt=0;mt<144;++mt)ws[mt]=8;var mt;for(mt=144;mt<256;++mt)ws[mt]=9;var mt;for(mt=256;mt<280;++mt)ws[mt]=7;var mt;for(mt=280;mt<288;++mt)ws[mt]=8;var mt,th=new sn(32);for(mt=0;mt<32;++mt)th[mt]=5;var mt,nw=nl(ws,9,0);var iw=nl(th,5,0);var ux=function(n){return(n+7)/8|0},hx=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new sn(n.subarray(e,t))};var rw=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],gi=function(n,e,t){var i=new Error(e||rw[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,gi),!t)throw i;return i};var dr=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8},el=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8,n[i+2]|=t>>16},Cd=function(n,e){for(var t=[],i=0;i<n.length;++i)n[i]&&t.push({s:i,f:n[i]});var r=t.length,s=t.slice();if(!r)return{t:dx,l:0};if(r==1){var o=new sn(t[0].s+1);return o[t[0].s]=1,{t:o,l:1}}t.sort(function(y,b){return y.f-b.f}),t.push({s:-1,f:25001});var a=t[0],l=t[1],c=0,u=1,f=2;for(t[0]={s:-1,f:a.f+l.f,l:a,r:l};u!=r-1;)a=t[t[c].f<t[f].f?c++:f++],l=t[c!=u&&t[c].f<t[f].f?c++:f++],t[u++]={s:-1,f:a.f+l.f,l:a,r:l};for(var h=s[0].s,i=1;i<r;++i)s[i].s>h&&(h=s[i].s);var p=new si(h+1),g=Pd(t[u-1],p,0);if(g>e){var i=0,x=0,m=g-e,d=1<<m;for(s.sort(function(b,T){return p[T.s]-p[b.s]||b.f-T.f});i<r;++i){var v=s[i].s;if(p[v]>e)x+=d-(1<<g-p[v]),p[v]=e;else break}for(x>>=m;x>0;){var M=s[i].s;p[M]<e?x-=1<<e-p[M]++-1:++i}for(;i>=0&&x;--i){var _=s[i].s;p[_]==e&&(--p[_],++x)}g=e}return{t:new sn(p),l:g}},Pd=function(n,e,t){return n.s==-1?Math.max(Pd(n.l,e,t+1),Pd(n.r,e,t+1)):e[n.s]=t},tx=function(n){for(var e=n.length;e&&!n[--e];);for(var t=new si(++e),i=0,r=n[0],s=1,o=function(l){t[i++]=l},a=1;a<=e;++a)if(n[a]==r&&a!=e)++s;else{if(!r&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(r),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(r);s=1,r=n[a]}return{c:t.subarray(0,i),n:e}},tl=function(n,e){for(var t=0,i=0;i<e.length;++i)t+=n[i]*e[i];return t},fx=function(n,e,t){var i=t.length,r=ux(e+2);n[r]=i&255,n[r+1]=i>>8,n[r+2]=n[r]^255,n[r+3]=n[r+1]^255;for(var s=0;s<i;++s)n[r+s+4]=t[s];return(r+4+i)*8},nx=function(n,e,t,i,r,s,o,a,l,c,u){dr(e,u++,t),++r[256];for(var f=Cd(r,15),h=f.t,p=f.l,g=Cd(s,15),x=g.t,m=g.l,d=tx(h),v=d.c,M=d.n,_=tx(x),y=_.c,b=_.n,T=new si(19),A=0;A<v.length;++A)++T[v[A]&31];for(var A=0;A<y.length;++A)++T[y[A]&31];for(var w=Cd(T,7),S=w.t,E=w.l,R=19;R>4&&!S[Q0[R-1]];--R);var C=c+5<<3,P=tl(r,ws)+tl(s,th)+o,N=tl(r,h)+tl(s,x)+o+14+3*R+tl(T,S)+2*T[16]+3*T[17]+7*T[18];if(l>=0&&C<=P&&C<=N)return fx(e,u,n.subarray(l,l+c));var B,z,O,J;if(dr(e,u,1+(N<P)),u+=2,N<P){B=nl(h,p,0),z=h,O=nl(x,m,0),J=x;var ee=nl(S,E,0);dr(e,u,M-257),dr(e,u+5,b-1),dr(e,u+10,R-4),u+=14;for(var A=0;A<R;++A)dr(e,u+3*A,S[Q0[A]]);u+=3*R;for(var V=[v,y],te=0;te<2;++te)for(var fe=V[te],A=0;A<fe.length;++A){var me=fe[A]&31;dr(e,u,ee[me]),u+=S[me],me>15&&(dr(e,u,fe[A]>>5&127),u+=fe[A]>>12)}}else B=nw,z=ws,O=iw,J=th;for(var A=0;A<a;++A){var re=i[A];if(re>255){var me=re>>18&31;el(e,u,B[me+257]),u+=z[me+257],me>7&&(dr(e,u,re>>23&31),u+=Dd[me]);var W=re&31;el(e,u,O[W]),u+=J[W],W>3&&(el(e,u,re>>5&8191),u+=Ud[W])}else el(e,u,B[re]),u+=z[re]}return el(e,u,B[256]),u+z[256]},sw=new Ld([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),dx=new sn(0),ow=function(n,e,t,i,r,s){var o=s.z||n.length,a=new sn(i+o+5*(1+Math.ceil(o/7e3))+r),l=a.subarray(i,a.length-r),c=s.l,u=(s.r||0)&7;if(e){u&&(l[0]=s.r>>3);for(var f=sw[e-1],h=f>>13,p=f&8191,g=(1<<t)-1,x=s.p||new si(32768),m=s.h||new si(g+1),d=Math.ceil(t/3),v=2*d,M=function(qe){return(n[qe]^n[qe+1]<<d^n[qe+2]<<v)&g},_=new Ld(25e3),y=new si(288),b=new si(32),T=0,A=0,w=s.i||0,S=0,E=s.w||0,R=0;w+2<o;++w){var C=M(w),P=w&32767,N=m[C];if(x[P]=N,m[C]=P,E<=w){var B=o-w;if((T>7e3||S>24576)&&(B>423||!c)){u=nx(n,l,0,_,y,b,A,S,R,w-R,u),S=T=A=0,R=w;for(var z=0;z<286;++z)y[z]=0;for(var z=0;z<30;++z)b[z]=0}var O=2,J=0,ee=p,V=P-N&32767;if(B>2&&C==M(w-V))for(var te=Math.min(h,B)-1,fe=Math.min(32767,w),me=Math.min(258,B);V<=fe&&--ee&&P!=N;){if(n[w+O]==n[w+O-V]){for(var re=0;re<me&&n[w+re]==n[w+re-V];++re);if(re>O){if(O=re,J=V,re>te)break;for(var W=Math.min(V,re-2),G=0,z=0;z<W;++z){var $=w-V+z&32767,K=x[$],oe=$-K&32767;oe>G&&(G=oe,N=$)}}}P=N,N=x[P],V+=P-N&32767}if(J){_[S++]=268435456|Rd[O]<<18|ex[J];var Fe=Rd[O]&31,it=ex[J]&31;A+=Dd[Fe]+Ud[it],++y[257+Fe],++b[it],E=w+O,++T}else _[S++]=n[w],++y[n[w]]}}for(w=Math.max(w,E);w<o;++w)_[S++]=n[w],++y[n[w]];u=nx(n,l,c,_,y,b,A,S,R,w-R,u),c||(s.r=u&7|l[u/8|0]<<3,u-=7,s.h=m,s.p=x,s.i=w,s.w=E)}else{for(var w=s.w||0;w<o+c;w+=65535){var F=w+65535;F>=o&&(l[u/8|0]=c,F=o),u=fx(l,u+1,n.subarray(w,F))}s.i=o}return hx(a,0,i+ux(u)+r)},aw=(function(){for(var n=new Int32Array(256),e=0;e<256;++e){for(var t=e,i=9;--i;)t=(t&1&&-306674912)^t>>>1;n[e]=t}return n})(),lw=function(){var n=-1;return{p:function(e){for(var t=n,i=0;i<e.length;++i)t=aw[t&255^e[i]]^t>>>8;n=t},d:function(){return~n}}};var cw=function(n,e,t,i,r){if(!r&&(r={l:1},e.dictionary)){var s=e.dictionary.subarray(-32768),o=new sn(s.length+n.length);o.set(s),o.set(n,s.length),n=o,r.w=s.length}return ow(n,e.level==null?6:e.level,e.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+e.mem,t,i,r)},uw=function(n,e){var t={};for(var i in n)t[i]=n[i];for(var i in e)t[i]=e[i];return t};var qt=function(n,e,t){for(;t;++e)n[e]=t,t>>>=8};var hw=(function(){function n(e,t){if(typeof e=="function"&&(t=e,e={}),this.ondata=t,this.o=e||{},this.s={l:0,i:32768,w:32768,z:32768},this.b=new sn(98304),this.o.dictionary){var i=this.o.dictionary.subarray(-32768);this.b.set(i,32768-i.length),this.s.i=32768-i.length}}return n.prototype.p=function(e,t){this.ondata(cw(e,this.o,0,0,this.s),t)},n.prototype.push=function(e,t){this.ondata||gi(5),this.s.l&&gi(4);var i=e.length+this.s.z;if(i>this.b.length){if(i>2*this.b.length-32768){var r=new sn(i&-32768);r.set(this.b.subarray(0,this.s.z)),this.b=r}var s=this.b.length-this.s.z;this.b.set(e.subarray(0,s),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(e.subarray(s),32768),this.s.z=e.length-s+32768,this.s.i=32766,this.s.w=32768}else this.b.set(e,this.s.z),this.s.z+=e.length;this.s.l=t&1,(this.s.z>this.s.w+8191||t)&&(this.p(this.b,t||!1),this.s.w=this.s.i,this.s.i-=2)},n.prototype.flush=function(){this.ondata||gi(5),this.s.l&&gi(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2},n})();var ix=typeof TextEncoder<"u"&&new TextEncoder,fw=typeof TextDecoder<"u"&&new TextDecoder,dw=0;try{fw.decode(dx,{stream:!0}),dw=1}catch{}function rx(n,e){if(e){for(var t=new sn(n.length),i=0;i<n.length;++i)t[i]=n.charCodeAt(i);return t}if(ix)return ix.encode(n);for(var r=n.length,s=new sn(n.length+(n.length>>1)),o=0,a=function(u){s[o++]=u},i=0;i<r;++i){if(o+5>s.length){var l=new sn(o+8+(r-i<<1));l.set(s),s=l}var c=n.charCodeAt(i);c<128||e?a(c):c<2048?(a(192|c>>6),a(128|c&63)):c>55295&&c<57344?(c=65536+(c&1047552)|n.charCodeAt(++i)&1023,a(240|c>>18),a(128|c>>12&63),a(128|c>>6&63),a(128|c&63)):(a(224|c>>12),a(128|c>>6&63),a(128|c&63))}return hx(s,0,o)}var pw=function(n){return n==1?3:n<6?2:n==9?1:0};var eh=function(n){var e=0;if(n)for(var t in n){var i=n[t].length;i>65535&&gi(9),e+=i+4}return e},sx=function(n,e,t,i,r,s,o,a){var l=i.length,c=t.extra,u=a&&a.length,f=eh(c);qt(n,e,o!=null?33639248:67324752),e+=4,o!=null&&(n[e++]=20,n[e++]=t.os),n[e]=20,e+=2,n[e++]=t.flag<<1|(s<0&&8),n[e++]=r&&8,n[e++]=t.compression&255,n[e++]=t.compression>>8;var h=new Date(t.mtime==null?Date.now():t.mtime),p=h.getFullYear()-1980;if((p<0||p>119)&&gi(10),qt(n,e,p<<25|h.getMonth()+1<<21|h.getDate()<<16|h.getHours()<<11|h.getMinutes()<<5|h.getSeconds()>>1),e+=4,s!=-1&&(qt(n,e,t.crc),qt(n,e+4,s<0?-s-2:s),qt(n,e+8,t.size)),qt(n,e+12,l),qt(n,e+14,f),e+=16,o!=null&&(qt(n,e,u),qt(n,e+6,t.attrs),qt(n,e+10,o),e+=14),n.set(i,e),e+=l,f)for(var g in c){var x=c[g],m=x.length;qt(n,e,+g),qt(n,e+2,m),n.set(x,e+4),e+=4+m}return u&&(n.set(a,e),e+=u),e},mw=function(n,e,t,i,r){qt(n,e,101010256),qt(n,e+8,t),qt(n,e+10,t),qt(n,e+12,i),qt(n,e+16,r)},ox=(function(){function n(e){this.filename=e,this.c=lw(),this.size=0,this.compression=0}return n.prototype.process=function(e,t){this.ondata(null,e,t)},n.prototype.push=function(e,t){this.ondata||gi(5),this.c.p(e),this.size+=e.length,t&&(this.crc=this.c.d()),this.process(e,t||!1)},n})();var Nd=(function(){function n(e,t){var i=this;t||(t={}),ox.call(this,e),this.d=new hw(t,function(r,s){i.ondata(null,r,s)}),this.compression=8,this.flag=pw(t.level)}return n.prototype.process=function(e,t){try{this.d.push(e,t)}catch(i){this.ondata(i,null,t)}},n.prototype.push=function(e,t){ox.prototype.push.call(this,e,t)},n})();var px=(function(){function n(e){this.ondata=e,this.u=[],this.d=1}return n.prototype.add=function(e){var t=this;if(this.ondata||gi(5),this.d&2)this.ondata(gi(4+(this.d&1)*8,0,1),null,!1);else{var i=rx(e.filename),r=i.length,s=e.comment,o=s&&rx(s),a=r!=e.filename.length||o&&s.length!=o.length,l=r+eh(e.extra)+30;r>65535&&this.ondata(gi(11,0,1),null,!1);var c=new sn(l);sx(c,0,e,i,a,-1);var u=[c],f=function(){for(var m=0,d=u;m<d.length;m++){var v=d[m];t.ondata(null,v,!1)}u=[]},h=this.d;this.d=0;var p=this.u.length,g=uw(e,{f:i,u:a,o,t:function(){e.terminate&&e.terminate()},r:function(){if(f(),h){var m=t.u[p+1];m?m.r():t.d=1}h=1}}),x=0;e.ondata=function(m,d,v){if(m)t.ondata(m,d,v),t.terminate();else if(x+=d.length,u.push(d),v){var M=new sn(16);qt(M,0,134695760),qt(M,4,e.crc),qt(M,8,x),qt(M,12,e.size),u.push(M),g.c=x,g.b=l+x+16,g.crc=e.crc,g.size=e.size,h&&g.r(),h=1}else h&&f()},this.u.push(g)}},n.prototype.end=function(){var e=this;if(this.d&2){this.ondata(gi(4+(this.d&1)*8,0,1),null,!0);return}this.d?this.e():this.u.push({r:function(){e.d&1&&(e.u.splice(-1,1),e.e())},t:function(){}}),this.d=3},n.prototype.e=function(){for(var e=0,t=0,i=0,r=0,s=this.u;r<s.length;r++){var o=s[r];i+=46+o.f.length+eh(o.extra)+(o.o?o.o.length:0)}for(var a=new sn(i+22),l=0,c=this.u;l<c.length;l++){var o=c[l];sx(a,e,o,o.f,o.u,-o.c-2,t,o.o),e+=46+o.f.length+eh(o.extra)+(o.o?o.o.length:0),t+=o.b}mw(a,e,this.u.length,i,t),this.ondata(null,a,!0),this.d=2},n.prototype.terminate=function(){for(var e=0,t=this.u;e<t.length;e++){var i=t[e];i.t()}this.d=2},n})();function mx(n,e,t){let i=new Map(n.groups.map(a=>[a.id,{name:a.name,parts:new Map}])),r=0,s=0,o=0;for(let a of _s(n)){let l=a.brush||Xn;if(!l.opacity||a.flow?.every(g=>!g))continue;if(l.material==="Cutout"&&!t){o++;continue}let c=i.get(a.group),u=[l.material,a.color,l.opacity,l.material==="Glow"?l.glow:0,!!a.flow].join("_");c.parts.has(u)||c.parts.set(u,[]);let f=c.parts.get(u),h=f.at(-1),p=a.p.length/4*e;(!h||h.vertices+p>64e3)&&(h={lines:[],vertices:0,brush:l,color:a.color},f.push(h)),h.lines.push(a),h.vertices+=p,r++,s+=p}return{groups:[...i.values()].filter(a=>a.parts.size),sides:e,strokes:r,skipped:o,vertices:s,triangles:2*s-4*r}}function gw(n,e,t){let{lines:i,vertices:r}=n,s=new Float32Array(r*3),o=t?new Float32Array(r*4):null,a=new(r>65535?Uint32Array:Uint16Array)((2*r-4*i.length)*3),l=0,c=0;for(let h of i){let p=h.brush||Xn,g=h.p.length/4;if(Md(s,3*l,h.p,lr.indexOf(p.profile),h.normal||[0,0,1],e),c=bd(a,c,l,g,e),o){let x=gs(h),m;for(let d=0;d<g;d++)for(let v=0;v<e;v++,l++)v||(m=x(d)),m.toArray(o,4*l),o[4*l+3]=h.flow?.[d]??1}else l+=g*e}let u=new Mt;u.setAttribute("position",new ut(s,3)),u.setIndex(new ut(a,1)),u.computeVertexNormals();let f=u.attributes.normal.array;for(let h=0;h<f.length;h+=3)!f[h]&&!f[h+1]&&!f[h+2]&&(f[h+1]=1);return u.computeBoundingBox(),{pos:s,colors:o,normals:f,indices:a,bounds:u.boundingBox}}var Fd=n=>new TextEncoder().encode(n),nh=n=>new Ne(n).convertLinearToSRGB().toArray().map(e=>+e.toFixed(7)).join(" ");function gx(n){let{brush:e,color:t}=n;return{name:e.material+"_"+t.slice(1),lit:e.material==="Shaded",glow:e.material==="Glow"?e.glow/100:0,alpha:e.opacity/100}}function xw(){let n={asset:{version:"2.0",generator:"Arcline"},scene:0,scenes:[{nodes:[]}],nodes:[],meshes:[],materials:[],accessors:[],bufferViews:[]},e=[],t=new Map,i=0,r;function s(a,l,c,u){let f=l==="SCALAR"?34963:34962,h=n.bufferViews.push({buffer:0,byteOffset:i,byteLength:a.byteLength,target:f})-1,p=a instanceof Float32Array?5126:a instanceof Uint16Array?5123:5125;e.push(new Blob([a])),i+=a.byteLength;let g=(4-i%4)%4;g&&(e.push(new Uint8Array(g)),i+=g);let x={bufferView:h,componentType:p,count:a.length/c,type:l};return u&&(x.min=u.min.toArray(),x.max=u.max.toArray()),n.accessors.push(x)-1}function o(a){let{name:l,lit:c,alpha:u,glow:f}=gx(a),h=u<1||!!a.lines[0].flow,p=[l,u,f,h].join("_");if(t.has(p))return t.get(p);let g={name:l,pbrMetallicRoughness:{baseColorFactor:[1,1,1,u],metallicFactor:0,roughnessFactor:.78}};h&&(g.alphaMode="BLEND"),a.brush.material==="Glow"?g.emissiveFactor=new Ne(a.color).multiplyScalar(f).toArray():c||(g.extensions={KHR_materials_unlit:{}},n.extensionsUsed=["KHR_materials_unlit"]);let x=n.materials.push(g)-1;return t.set(p,x),x}return{group(a){r=[];let l=n.meshes.push({name:a,primitives:r})-1;n.scenes[0].nodes.push(n.nodes.push({name:a,mesh:l})-1)},add(a,{pos:l,normals:c,colors:u,indices:f,bounds:h}){let p={POSITION:s(l,"VEC3",3,h),NORMAL:s(c,"VEC3",3),COLOR_0:s(u,"VEC4",4)};r.push({attributes:p,indices:s(f,"SCALAR",1),material:o(a)})},end(){n.buffers=[{byteLength:i}];let a=Fd(JSON.stringify(n)),l=new Uint8Array((4-a.length%4)%4).fill(32),c=a.length+l.length,u=new Uint32Array([1179937895,2,28+c+i,c,1313821514]);return new Blob([u,a,l,new Uint32Array([i,5130562]),...e],{type:"model/gltf-binary"})}}}function yw(n){let e=[],t=new Map,i=1,r=`# Arcline, Y up
`,s="",o,a=0,l=n?new px((h,p)=>{h?o=h:e.push(p)}):null,c=n?new Nd("model.obj",{level:1}):null;n&&(l.add(c),r+=`mtllib model.mtl
`);function u(h=!1){if(n?c.push(Fd(r),h):e.push(new Blob([r])),r="",o)throw o}function f(h,p){let{name:g,lit:x,alpha:m,glow:d}=gx(h),v=m*(p.flow?p.flow.reduce((_,y)=>_+y,0)/p.flow.length:1),M=[g,v,d].join("_");if(!t.has(M)){let _=g+"_"+(t.size+1);t.set(M,_),s+="newmtl "+_+`
Kd `+nh(p.color)+`
d `+v+`
illum `+(x?2:0)+`
`,x&&(s+=`Ks 0.12 0.12 0.12
Ns 18
`),d&&(s+="Ke "+new Ne(p.color).multiplyScalar(d).convertLinearToSRGB().toArray().join(" ")+`
`),s+=`
`}return t.get(M)}return{group(h){r+="o "+ ++a+"_"+h.replace(/[^\p{L}\p{N}_.-]/gu,"_")+`
`},add(h,{pos:p,normals:g,indices:x},m){let d=n?"":" "+nh(h.color),v=0,M=0,_=0,y;for(let A=0;A<p.length;A+=3){if(!n&&A===M){let w=h.lines[_++];v=A,M+=w.p.length/4*m*3,y=w.tone?gs(w):null,y||(d=" "+nh(w.color))}y&&(A-v)%(3*m)===0&&(d=" "+nh(y((A-v)/(3*m)))),r+="v "+p[A]+" "+p[A+1]+" "+p[A+2]+d+`
`,r+="vn "+g[A]+" "+g[A+1]+" "+g[A+2]+`
`,r.length>262144&&u()}let b=0,T;for(let A of h.lines){let w=b+(A.p.length/4*m*2-4)*3;if(n){let S=f(h,A);S!==T&&(r+="usemtl "+S+`
`),T=S}for(let S=b;S<w;S+=3){let E=i+x[S],R=i+x[S+1],C=i+x[S+2];r+="f "+E+"//"+E+" "+R+"//"+R+" "+C+"//"+C+`
`,r.length>262144&&u()}b=w}i+=p.length/3},end(){if(u(!0),n){let h=new Nd("model.mtl",{level:1});if(l.add(h),h.push(Fd(s),!0),l.end(),o)throw o}return new Blob(e,{type:n?"application/zip":"model/obj"})}}}async function xx(n,e,t){let i=e==="glb",r=i?xw():yw(e==="zip"),s=0,o=performance.now();for(let a of n.groups){r.group(a.name);for(let l of a.parts.values())for(let c of l)r.add(c,gw(c,n.sides,i),n.sides),s+=c.vertices,performance.now()-o>40&&(await t(s/n.vertices),o=performance.now())}return r.end()}var Ht=n=>document.getElementById(n),yx=()=>new Promise(n=>requestAnimationFrame(n));function vx(n,e){return n>=1?[e,Math.max(1,Math.round(e/n))]:[Math.max(1,Math.round(e*n)),e]}function Bd(n,e,t){let i=document.createElement("a");i.href=URL.createObjectURL(n),i.download=(e.replace(/[^\p{L}\p{N} _()-]/gu,"-").trim()||"Arcline")+"."+t,document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),6e4)}function _x(n,e,t){let i=Ht("imageExport"),r=Ht("exportSettings"),s=Ht("saveImage"),o=Ht("exportPreview"),a=Ht("exportStatus"),l=Ht("exportSize"),c=Ht("exportFormat"),u=Ht("exportBackground"),f=Ht("exportPlanes"),h=Ht("exportRatio"),p=Ht("exportCustom");if(i.open)return;n.environment&&(u.value="studio");let g;try{g=Y0(n)}catch{t("Unable to prepare image. Try hiding some groups.");return}let x=0,m=!1,d=!1,v,M=Math.min(4096,Math.max(Ht("stage").width,Ht("stage").height));Ht("exportCamera").textContent=g.flat?"Orthographic":"Perspective",Ht("planeRow").hidden=!g.planes,f.checked=!1,h.value="view",r.disabled=!1;function _(b,T=!1){a.textContent=b,a.classList.toggle("error",T)}async function y(){if(m||d)return;let b=++x;s.disabled=!0;let T=c.value==="png";u.querySelector("[value=transparent]").disabled=!T,!T&&u.value==="transparent"&&(u.value="solid"),s.textContent=T?"Download PNG":"Download JPEG",Ht("solidRow").hidden=u.value!=="solid",Ht("customRow").hidden=l.value!=="custom";let A=l.value==="custom"?+p.value:l.value==="screen"?M:+l.value;if(!Number.isInteger(A)||A<64||A>4096){Ht("exportPixels").textContent="\u2014",_("Choose a whole number from 64 to 4096.",!0);return}let[w,S]=h.value.split(":").map(Number),E=h.value==="view"?g.aspect:w/S,[R,C]=vx(E,A);if(Ht("exportPixels").textContent=R+" \xD7 "+C+" px",Ht("exportHint").textContent=(h.value==="view"?"Full camera view. ":"Centered crop. ")+(u.value==="transparent"?"Checkerboard indicates transparency. Glow halos and floor shadows are off.":"Guides, grid and editor controls are omitted."),v={width:R,height:C,background:u.value,color:Ht("exportColor").value,include:f.checked,format:c.value},_("Preparing preview\u2026"),await yx(),d||x!==b)return;let[P,N]=vx(E,640);o.width=P,o.height=N;try{if(await g.draw(o,v),d||x!==b)return;_(f.checked?"Includes visible reference images and models.":g.hasInk?"":"No visible strokes to export."),s.disabled=!1}catch(B){!d&&x===b&&_(B.message,!0)}}r.oninput=y,Ht("closeExport").onclick=()=>i.close(),i.onclose=()=>{d=!0,x++,g.dispose(),r.oninput=s.onclick=i.onclose=null},s.onclick=async()=>{if(m||s.disabled)return;m=!0,r.disabled=s.disabled=!0;let b=document.createElement("canvas");b.width=v.width,b.height=v.height;let T=async A=>{if(_("Rendering "+Math.round(100*A)+"%"),await yx(),d||!i.open)throw Error("Cancelled")};try{await T(0),await g.draw(b,v,T),_("Encoding image\u2026");let A="image/"+v.format,w=await new Promise(S=>b.toBlob(S,A,.95));if(d||!i.open)return;if(!w||w.type!==A)throw Error("Image too large for this device. Choose a lower resolution.");Bd(w,e,v.format==="jpeg"?"jpg":"png"),i.close(),t("Download requested \xB7 "+b.width+" \xD7 "+b.height+" px")}catch(A){d||_(A.message,!0)}finally{b.width=b.height=1,d||(m=!1,r.disabled=s.disabled=!1)}},i.showModal(),y()}var xi=n=>document.getElementById(n),vw={glb:"One file with vertex colors, pressure opacity and unlit, shaded or emissive materials.",zip:"Extract both files together and open model.obj beside model.mtl. Each stroke uses its firm color and average pressure opacity.",obj:"One OBJ with RGB vertices. Requires a viewer with vertex color support. Choose ZIP for materials and opacity."};function Mx(n,e,t){let i=xi("modelExport"),r=xi("modelSettings"),s=xi("saveModel"),o=xi("modelFormat"),a=xi("modelDetail"),l=xi("modelCutters"),c=xi("modelStatus"),u,f=!1;l.checked=!1,r.disabled=!1;function h(x,m=!1){c.textContent=x,c.classList.toggle("error",m)}function p(){u=mx(n,+a.value,l.checked);let{strokes:x,groups:m,triangles:d,vertices:v,skipped:M}=u;xi("modelGroups").textContent=m.length+" visible "+(m.length===1?"group":"groups")+" \xB7 "+x+" "+(x===1?"stroke":"strokes"),xi("modelCount").textContent=v.toLocaleString()+" vertices \xB7 "+d.toLocaleString()+" triangles",xi("modelHint").textContent=vw[o.value],xi("cutterRow").hidden=!l.checked&&!M,s.textContent="Download "+o.value.toUpperCase(),s.disabled=!x,x?v>5e5?h("Large model. Try Light detail or Solo on tablets."):h(M?M+" Cutout skipped":"Y up \xB7 World scale"):h("No exportable strokes visible.",!0)}r.oninput=p,xi("closeModel").onclick=()=>i.close(),i.onclose=()=>{f=!0,r.oninput=s.onclick=i.onclose=null};async function g(x){if(h("Building "+Math.round(100*x)+"%"),await new Promise(m=>requestAnimationFrame(m)),f||!i.open)throw Error("Cancelled")}s.onclick=async()=>{if(s.disabled)return;let x=o.value;r.disabled=s.disabled=!0;try{await g(0);let m=await xx(u,x,g);await g(1),Bd(m,e,x),i.close(),t(x==="zip"?"Extract model.obj and model.mtl together":"Download requested \xB7 "+x.toUpperCase())}catch(m){if(f)return;console.error(m),h("Export failed. Try Light detail or fewer groups.",!0),r.disabled=s.disabled=!1}},p(),i.showModal()}var Ri=n=>document.getElementById(n);function bx(n,e,t,i){let r,s=Ri("board"),o=Ri("boardFrame"),a=Ri("boardPhoto"),l=Ri("boardAlpha"),c=Ri("boardPick"),u=new Map,f,h,p=!1,g=!1,x=1,m=0,d=0,v;function M(S,E,R){return Math.max(E,Math.min(S,R))}function _(){s.hidden||(s.style.left=M(s.offsetLeft,4,innerWidth-s.offsetWidth-4)+"px",s.style.top=M(s.offsetTop,4,innerHeight-s.offsetHeight-4)+"px")}function y(){let S=o.clientWidth*x*.5,E=o.clientHeight*x*.5;m=M(m,-S,S),d=M(d,-E,E),a.style.transform="translate("+m+"px,"+d+"px) scale("+x+")"}function b(S){g=S,c.classList.toggle("on",S)}function T(S){p=S,Ri("lockBoard").textContent=S?"Unlock":"Lock";for(let E of["gripBoard","boardResize","boardPick","boardAlpha","boardPlace","hideBoard"])Ri(E).disabled=S;b(!1),u.clear()}Ri("lockBoard").onclick=()=>T(!p),Ri("hideBoard").onclick=()=>n("hidden",f),Ri("boardPlace").onclick=()=>n("place",f),l.oninput=()=>{a.style.opacity=l.value/100},l.onchange=()=>n("opacity",f,+l.value),c.onclick=()=>b(!g);for(let S of["gripBoard","boardResize"]){let E=Ri(S);E.onpointerdown=R=>{if(p)return;E.setPointerCapture(R.pointerId);let C=s.offsetLeft,P=s.offsetTop,N=s.offsetWidth,B=s.offsetHeight;E.onpointermove=z=>{if(!E.hasPointerCapture(z.pointerId))return;let O=z.clientX-R.clientX,J=z.clientY-R.clientY;S==="gripBoard"?(s.style.left=C+O+"px",s.style.top=P+J+"px"):(s.style.width=M(N+O,236,innerWidth-C-4)+"px",s.style.height=M(B+J,230,innerHeight-P-4)+"px",y()),_()}}}function A(){let[S,E]=u.values();return S?E?{x:(S.x+E.x)/2,y:(S.y+E.y)/2,len:Math.max(1,Math.hypot(S.x-E.x,S.y-E.y))}:S:null}function w(S){let E=a.getBoundingClientRect(),R=Math.min(E.width/a.naturalWidth,E.height/a.naturalHeight),C=Math.floor((S.clientX-E.left-E.width/2)/R+a.naturalWidth/2),P=Math.floor((S.clientY-E.top-E.height/2)/R+a.naturalHeight/2);if(r.hex=null,!(C>=0&&C<a.naturalWidth&&P>=0&&P<a.naturalHeight)){Yr();return}let N=document.createElement("canvas").getContext("2d");N.drawImage(a,C,P,1,1,0,0,1,1);let B=N.getImageData(0,0,1,1).data.slice(0,3),z="#"+Array.from(B,O=>O.toString(16).padStart(2,"0")).join("");r.hex=z,pl(S.clientX,S.clientY,a,C,P,z,"Reference image")}return o.onpointerdown=S=>{if(!(p||r)){if(g||i()){o.setPointerCapture(S.pointerId),r={id:S.pointerId},w(S);return}o.setPointerCapture(S.pointerId),u.set(S.pointerId,{x:S.clientX,y:S.clientY}),v=A()}},o.onpointermove=S=>{if(r?.id===S.pointerId)return w(S);if(!u.has(S.pointerId))return;u.set(S.pointerId,{x:S.clientX,y:S.clientY});let E=A();m+=E.x-v.x,d+=E.y-v.y,E.len&&v.len&&(x=M(x*E.len/v.len,1,12)),v=E,y()},o.onpointercancel=o.onlostpointercapture=o.onpointerup=S=>{if(r?.id===S.pointerId){let E=r.hex;r=null,Yr(),E&&S.type==="pointerup"&&(e(E),b(!1),t("Sampled "+E))}u.delete(S.pointerId),v=A()},o.onwheel=S=>{p||(S.preventDefault(),x=M(x*Math.exp(-S.deltaY*.002),1,12),y())},o.ondblclick=()=>{p||(m=d=0,x=1,y())},window.addEventListener("resize",_),(S=[])=>{f=S.findIndex(R=>R.mode==="board");let E=S[f];if(s.hidden=!E,!E){h=null,a.removeAttribute("src"),u.clear();return}h!==E.data&&(h=E.data,a.src=h,m=d=0,x=1,T(!1),y()),l.value=E.opacity,a.style.opacity=E.opacity/100,_()}}var Wi=(n,e)=>Math.hypot(n.x-e.x,n.y-e.y),_w=2*Math.PI;function ih(n,e,t,i){if(!i||!n)return t;let r=1-Math.exp(-Wi(e,t)/(i*.24));return{...t,x:n.x+(t.x-n.x)*r,y:n.y+(t.y-n.y)*r}}function Sx(n){let e=n[0],t=n.at(-1),i=Wi(e,t),r=e.x,s=e.x,o=e.y,a=e.y,l=0,c=e;for(let b of n)r=Math.min(r,b.x),s=Math.max(s,b.x),o=Math.min(o,b.y),a=Math.max(a,b.y),l+=Wi(c,b),c=b;let u={x:(r+s)/2,y:(o+a)/2},f=(s-r+a-o)/4;if(f>4&&i<f*.65&&l>f*4.6&&l<f*9&&n.every(b=>Math.abs(Wi(u,b)-f)<f*.32)){let b=0;for(let T of n)b+=(c.x-u.x)*(T.y-u.y)-(c.y-u.y)*(T.x-u.x),c=T;return{kind:"Circle",center:u,r:f,start:e,sign:Math.sign(b)||1}}if(i<7||l>i*2.15)return null;let h=(t.x-e.x)/i,p=(t.y-e.y)/i,g=b=>(b.y-e.y)*h-(b.x-e.x)*p,x=0,m=0;for(let b of n){let T=g(b);m=Math.min(m,T),x=Math.max(x,T)}let d=Math.max(4,i*.045);if(Math.max(x,-m)<d)return{kind:"Line",a:e,b:t};if(Math.min(x,-m)>d)return null;let v=x>-m?x:m,M={x:(e.x+t.x)/2,y:(e.y+t.y)/2},_={kind:"Arc",a:e,b:t,mid:M,dx:h,dy:p,h:v,length:i},y=wx(_);return n.some(b=>Math.abs(Wi(b,y.center)-y.r)>Math.max(6,i*.09))?null:_}function wx({length:n,h:e,dx:t,dy:i,mid:r}){let s=e/2-n*n/(8*e);return{center:{x:r.x-i*s,y:r.y+t*s},r:Math.abs(e-s),sweep:-4*Math.atan(2*e/n)}}function Tx(n,e,t){let i=e?.shape||Sx(n);if(!i)return;let{kind:r,a:s,b:o}=i,a,l;if(r==="Line"||r==="Arc"&&Math.abs(i.h)<.1){let u=r==="Line"&&e?t:o;a=Wi(s,u)/3,l=f=>({x:s.x+(u.x-s.x)*f,y:s.y+(u.y-s.y)*f})}else{let u=r==="Circle",{center:f,r:h,sweep:p}=u?{...i,sweep:_w*(i.sign||1)}:wx(i),g=u?i.start:s,x=Math.atan2(g.y-f.y,g.x-f.x);a=Math.max(u?32:8,Math.abs(p)*h/3),l=m=>({x:f.x+h*Math.cos(x+p*m),y:f.y+h*Math.sin(x+p*m)})}let c=Math.min(2048,Math.max(2,Math.ceil(a)));return Array.from({length:c+1},(u,f)=>{let h=f/c,p=h*(n.length-1),g=Math.floor(p),x=n[g],m=n[g+1]||x;return{...l(h),pressure:x.pressure+(m.pressure-x.pressure)*(p-g)}})}function Ax(n,e,t){if(n.path||(n.path=[]),n.tip=e,n.lock){let{shape:i,anchor:r,h:s}=n.lock;i.kind==="Circle"&&(i.r=Wi(e,i.center),i.start=e),i.kind==="Arc"&&(i.h=s+(e.y-r.y)*i.dx-(e.x-r.x)*i.dy);return}n.path.length&&Wi(n.path.at(-1),e)<1||(n.path.push(e),!(n.anchor&&Wi(n.anchor,e)<5)&&(n.anchor=e,clearTimeout(n.timer),n.timer=setTimeout(()=>{let i=n.path[0],r=n.path.every(s=>Wi(i,s)<6)?{kind:"Circle",center:i,start:i,r:0}:Sx(n.path);r&&(n.lock={shape:r,anchor:n.tip,h:r.h},t(r.kind))},450)))}function Od(n,e){let t=[];if(!e)return t;for(let i of n){let r=0;for(let s=0;s<i.p.length;s+=4){for(let o=0;o<3;o++)Math.abs(i.p[s+o])>1e-7&&(r|=1<<o);if((r&e)===e)break}for(let s=1;s<=7;s++){if((r&e&s)!==s)continue;let o=(l,c)=>s&1<<c%4?-l:l,a={...i,p:i.p.map(o)};i.normal&&(a.normal=i.normal.map(o)),t.push(a)}}return t}var on=n=>document.getElementById(n);function Ex(n,e,t){let i=on("assistPanel"),r=on("smoothQuick"),s=on("scratch"),o=s.getContext("2d"),a=[...on("planes").children],l=0,c=40,u=!1,f=!1,h=1,p,g,x;try{let y=JSON.parse(localStorage.getItem("arcline-stabilization"));y?.memory>0&&y.memory<=100&&(c=Number(y.memory),l=y.on?c:0)}catch{}function m(){i.hidden=!0}function d(){on("smooth").value=l,on("strength").textContent=r.textContent=l+"%",r.classList.toggle("on",!!l),on("pen").classList.toggle("ruler",u),on("aids").classList.toggle("on",u||f),on("aids").lastChild.textContent=f?"XYZ".split("").filter((b,T)=>h&1<<T).join(""):"Assist",on("reflect").hidden=!f;function y(b,T){b.classList.toggle("on",T),b.setAttribute("aria-pressed",String(T))}y(on("correct"),u),y(on("mirror"),f),a.forEach((b,T)=>y(b,f&&!!(h&1<<T)))}function v(y){l=Math.min(100,Math.max(0,Math.round(y))),l&&(c=l);try{localStorage.setItem("arcline-stabilization",JSON.stringify({on:!!l,memory:c}))}catch{}d()}on("smooth").oninput=y=>v(+y.target.value),r.onpointerdown=y=>{r.setPointerCapture(y.pointerId),p={y:y.clientY,start:l}},r.onpointermove=y=>{if(!p)return;let b=p.y-y.clientY;Math.abs(b)>4&&(p.moved=!0),p.moved&&v(p.start+b)},r.onpointerup=()=>{p&&!p.moved&&v(l?0:c),p=null},r.onpointercancel=()=>{p=null},r.onclick=y=>{y.detail||v(l?0:c)};function M(){u=!u,d(),n(u?"Correction on \xB7 Line, arc or circle":"Freehand")}function _(){f=!f,d(),f&&t(h),n(f?"Mirror \xB7 "+on("aids").lastChild.textContent:"Mirror off")}return on("correct").onclick=M,on("mirror").onclick=_,a.forEach((y,b)=>y.onclick=()=>{let T=f?h^1<<b:1<<b;T&&(h=T),f=!!T,d(),f&&t(h),n(f?"Mirror \xB7 "+on("aids").lastChild.textContent:"Mirror off")}),on("aids").onclick=()=>{if(!i.hidden)return m();e(),i.hidden=!1,o.clearRect(0,0,540,144),o.fillStyle="#567084",o.font="25px system-ui",o.fillText("Try a stroke here",166,82)},on("closeAids").onclick=m,s.onpointerdown=y=>{s.setPointerCapture(y.pointerId),o.clearRect(0,0,540,144),o.beginPath(),o.strokeStyle="#203044",o.lineWidth=5,o.lineCap="round",g=x=null,s.onpointermove(y)},s.onpointermove=y=>{if(!s.hasPointerCapture(y.pointerId))return;let b=s.getBoundingClientRect(),T={x:y.clientX-b.left,y:y.clientY-b.top},A=ih(g,x,T,l);o.lineTo(A.x*540/b.width,A.y*144/b.height),o.stroke(),g=A,x=T},d(),{hide:m,toggleCorrection:M,toggleMirror:_,get smooth(){return l},get correct(){return u},get mask(){return f?h:0},reset(){m(),f=u=!1,d()}}}var On=n=>document.getElementById(n);function Cx({state:n,store:e,toast:t}){let i="World",r=null,s,o=()=>n().doc?.environment||ki;function a(p,g=!0){let x={...o(),...p};$a(x),e(x,g),l(x)}function l(p){if(!s?.isConnected)return;for(let x of s.querySelectorAll("[data-field]")){let m=x.dataset.field,d=p[m];if(x.type==="checkbox")x.checked=d;else if(x.tagName==="BUTTON")x.classList.toggle("on",x.dataset.choice===d);else if(x.tagName==="OUTPUT"){let v=x.dataset.unit;x.textContent=m==="aperture"?"\u0192/"+(d/10).toFixed(1):d+v}else(x!==document.activeElement||x.type!=="text")&&(x.value=d)}for(let x of s.querySelectorAll("[data-when]"))x.hidden=!p[x.dataset.when];!p.render&&r==="tint"&&(r=null,s.querySelector("[data-pick]").textContent="Pick");let g=s.querySelector("fieldset");if(g.disabled=!p.render,s.querySelector(".envOff").hidden=p.render,i==="World")On("envPhoto").disabled=!p.backdrop,On("removeBackdrop").hidden=!p.backdrop,On("photoImport").textContent=p.backdrop?"Replace photo":"Import photo";else if(i==="Lighting"){let x=On("lightPad"),m=p.heading*Math.PI/180,d=p.altitude*Math.PI/180;x.style.setProperty("--x",50+43*Math.sin(m)*Math.cos(d)+"%"),x.style.setProperty("--y",50-43*Math.sin(d)+"%"),x.style.setProperty("--tint",p.tint),On("sunInfo").textContent=p.altitude<=0?"Light is below the horizon. Floor shadows are off.":"Drag the sphere to aim the sun. Use Shaded ink for shadows."}}function c(p,g,x=g){return'<label title="'+x+'"><input type="checkbox" id="env-'+p+'" data-field="'+p+'">'+g+"</label>"}function u(p,g,x="%",m=""){let[d,v]=Wa[p];return'<label class="envRange" '+(m?'data-when="'+m+'"':"")+">"+g+'<output data-field="'+p+'" data-unit="'+x+'"></output><input type="range" id="env-'+p+'" data-field="'+p+'" min="'+d+'" max="'+v+'"></label>'}function f(p,g){return'<div class="envLine"><b>'+g+'</b><input type="color" aria-label="'+g+'" data-field="'+p+'"><input type="text" aria-label="'+g+' hex" maxlength="7" data-field="'+p+'"><button data-pick="'+p+'" title="Sample '+g+'">Pick</button></div>'}function h(p){r=null,s=document.createElement("article"),s.className="environment",p.append(s);let g=["World","Lighting","Effects"].map(d=>'<button data-tab="'+d+'" class="'+(d===i?"on":"")+'">'+d+"</button>").join(""),x="",m="";i==="World"?(x='<div class="envLine">'+c("grid","Grid","Floor grid")+c("axes","XYZ axes")+'<button id="envReset">Reset all</button></div><div class="envLine envTypes">'+["Studio","Color","Photo"].map(d=>'<button id="env'+d+'" data-field="background" data-choice="'+d+'">'+d+"</button>").join("")+"</div>"+f("world","World color")+'<div class="envLine"><button id="photoImport"></button><button id="removeBackdrop">Remove photo</button></div><small>Photos stay fixed as you orbit. Fog uses the world color.</small>',m=c("fog","Fog")+u("density","Density","%","fog")):i==="Lighting"?m='<div class="envLine"><div id="lightPad"></div><div><button id="envAlign">Align to camera</button><small id="sunInfo"></small></div></div>'+u("heading","Heading","\xB0")+u("altitude","Altitude","\xB0")+f("tint","Light tint")+u("sun","Sun intensity")+'<div class="envLine">'+c("shadows","Ground shadows")+c("toon","Toon")+"</div>"+u("opacity","Shadow opacity","%","shadows"):m=c("glow","Glow halos")+u("spread","Spread","%","glow")+c("blur","Depth of field")+u("aperture","Aperture","","blur")+'<small data-when="blur">Focus follows the camera pivot. Lower \u0192 values increase blur.</small>'+c("grain","Film grain")+u("noise","Amount","%","grain")+c("pixels","Pixelation")+u("block","Block size"," px","pixels"),s.innerHTML='<div class="envLine">'+c("render","Rendering")+'<button id="envProjection">Projection</button><button id="envHome">Reset view</button></div><nav>'+g+"</nav>"+x+'<small class="envOff">Enable Rendering to adjust lighting and effects.</small><fieldset>'+m+"</fieldset>";for(let d of s.querySelectorAll("[data-tab]"))d.onclick=()=>{i=d.dataset.tab,s.remove(),h(p),p.scrollTop=0};On("envProjection").onclick=()=>On("projection").click(),On("envHome").onclick=()=>On("home").click();for(let d of s.querySelectorAll("[data-choice]"))d.onclick=()=>a({background:d.dataset.choice});for(let d of s.querySelectorAll("[data-pick]"))d.onclick=()=>{!o().render&&i==="Lighting"||(r=r?null:d.dataset.pick,d.textContent=r?"Cancel":"Pick",t(r?"Tap a color on the canvas":""))};for(let d of s.querySelectorAll("input")){let v=d.dataset.field,M=_=>{let y=d.value;if(d.type==="text"||d.type==="color"){if(!/^#?[a-f0-9]{6}$/i.test(y)){d.value=o()[v];return}y.startsWith("#")||(y="#"+y),d.value=y}else y=d.type==="checkbox"?d.checked:+y;a({[v]:y,...v==="world"&&o().background==="Studio"?{background:"Color"}:{}},_)};(d.type==="range"||d.type==="color")&&(d.oninput=()=>M(!1)),d.type==="text"&&(d.onkeydown=_=>{_.key==="Enter"&&d.blur()}),d.onchange=()=>M(!0),d.onpointercancel=()=>a({})}if(i==="World")On("envReset").onclick=()=>{confirm("Reset this environment and remove its backdrop?")&&a(ki)},On("removeBackdrop").onclick=()=>a({backdrop:null,background:o().background==="Photo"?"Color":o().background}),On("photoImport").onclick=()=>{let d=document.createElement("input"),v=n().item;d.type="file",d.accept="image/png,image/jpeg,image/webp",d.onchange=async()=>{if(d.files[0])try{let{data:M,aspect:_}=await zu(d.files[0]);v===n().item&&a({backdrop:{data:M,aspect:_},background:"Photo"})}catch(M){t(M.message)}},d.click()};else if(i==="Lighting"){On("envAlign").onclick=()=>a(U0());let d=On("lightPad"),v;d.onpointerdown=M=>{!o().render||v||(d.setPointerCapture(M.pointerId),v={id:M.pointerId,x:M.clientX,y:M.clientY,...o()})},d.onpointermove=M=>{if(v?.id!==M.pointerId)return;let _=Math.round(v.heading+2*(M.clientX-v.x));a({heading:((_+180)%360+360)%360-180,altitude:Math.max(-90,Math.min(90,Math.round(v.altitude+v.y-M.clientY)))},!1)},d.onlostpointercapture=()=>{v&&(v=null,a({}))}}l(o())}return{mount:h,reset(){r=null,i="World"},grid(){a({grid:!o().grid})},sample(p,g){if(!r||!s?.isConnected||On("stagePanel").hidden)return!1;let x=D0(p,g);return a({[r]:x,...r==="world"?{background:"Color"}:{}}),s.querySelector("[data-pick]").textContent="Pick",r=null,t(x),!0}}}var Mw={camera:"M3 6h4l2-3h6l2 3h4v14H3zM8 13a4 4 0 1 0 8 0 4 4 0 1 0-8 0",liquify:"M3 7c6 0 5-4 11-4a7 7 0 0 1 0 14c-6 0-5-4-11-4M3 10h11a2 2 0 1 0-2-2M3 17c5 0 6 4 11 4",check:"M4 12l5 5L20 6",vacuum:"M4 20h16l-2-5H6zM9 15V9a3 3 0 0 1 3-3h4a2 2 0 0 0 2-2V2M13 15v-4a1 1 0 0 1 1-1h2a6 6 0 0 0 6-6V2M8 18h8",assist:"M3 19 18 4l3 3L6 22zM15 7l2 2M11 11l2 2M7 15l2 2M4 3v6M1 6h6",mirror:"M12 2v20M9 5 2 17h7zM15 5l7 12h-7z",layers:"M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",eye:"M2 12Q12 -3 22 12Q12 27 2 12ZM9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0",grip:"M6 9h12M6 15h12",send:"M3 12h16M13 6l6 6-6 6M22 5v14",brush:"M9 14 18 3q2-2 3 1L11 16M10 15C3 11 7 20 2 20q10 3 9-4z",sample:"M14 5l5 5m-6-4 5 5-9 9H4v-5zM15 7l4-4a2 2 0 0 1 3 3l-4 4",select:"M4 3l16 8-7 2 5 7-3 2-5-7-4 5z",copy:"M9 9h12v12H9zM15 6V3H3v12h3",trash:"M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7",move:"M3 12h18M12 3v18M6 9l-3 3 3 3M18 9l3 3-3 3M9 6l3-3 3 3M9 18l3 3 3-3",rotate:"M4 10a8 8 0 1 1 1 7M4 4v6h6",scale:"M4 14v6h6m-6 0L20 4m-6 0h6v6",frame:"M3 9V4h5M16 4h5v5M21 15v5h-5M8 20H3v-5M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",folder:"M2 7V5h7l3 3h10v12H2zM2 10h20",library:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",recent:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2",import:"M12 16V3m-5 5 5-5 5 5M3 14v6h18v-6",search:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6",pen:"M4 20l5-1L21 7a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0L5 15zM14 6l4 4M5 15l4 4",down:"M7 10l5 5 5-5",guide:"M3 18c7 0 3-12 10-12h8c-7 0-3 12-10 12zM3 18V6h10M21 6v12H11",erase:"M9 20l-6-6L15 2l7 7-11 11H9zm-1-11 7 7M10 20h11",undo:"M9 5l-6 6 6 6M3 11h11q6 0 6 7",redo:"M15 5l6 6-6 6m6-6H10q-6 0-6 7",plus:"M12 5v14M5 12h14",force:"M12 2 4 14l4 7h8l4-7zM12 2v10m0 0a2 2 0 1 1-.01 0",home:"M3 10l9-8 9 8v10h-6v-6H9v6H3z",grid:"M6 4h12l4 16H2zM10 4 9 20m5-16 1 16M5 9h14M4 14h16",cube:"M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5m-9 5v10",finger:"M8 13V5a1.7 1.7 0 0 1 3.4 0v7-3a1.7 1.7 0 0 1 3.4 0v3-2a1.7 1.7 0 0 1 3.4 0v3-1a1.6 1.6 0 0 1 3.2 0v4l-3 6H10L3 14q-1-3 2-2l3 3z",plane:"M2 12l10-6 10 6-10 6zM12 6v12M7 9l10 6M7 15l10-6",x:"M6 6l12 12M6 18 18 6"};for(let n of document.querySelectorAll("[data-i]"))kd(n);function kd(n){n.insertAdjacentHTML("afterbegin",'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+Mw[n.dataset.i]+'"/></svg>'),n.title&&n.setAttribute("aria-label",n.title)}var Sn=n=>document.getElementById(n);function yi(n,e,t=n,i){let r=document.createElement("button");return r.textContent=n,r.onclick=e,r.title=t,r.setAttribute("aria-label",t),i&&(r.dataset.i=i,kd(r)),r}function Rx(n,e){let t,i,r;n.oncontextmenu=s=>s.preventDefault(),n.onpointerdown=s=>{s.button||(i=s.clientX,r=s.clientY,t=setTimeout(e,480))},n.onpointermove=s=>{Math.hypot(i-s.clientX,r-s.clientY)>9&&clearTimeout(t)},n.onpointerup=n.onpointercancel=n.onpointerleave=()=>clearTimeout(t)}function bw(n,e,t){n.onpointerdown=i=>{if(i.button)return;n.setPointerCapture(i.pointerId);let r=Sn("rows"),s=n.parentElement,o=e;n.onpointermove=a=>{let l=r.getBoundingClientRect();a.clientY<l.top+22&&(r.scrollTop-=15),a.clientY>l.bottom-22&&(r.scrollTop+=15),o=Math.max(0,Math.min(r.children.length-1,Math.floor((a.clientY-l.top+r.scrollTop)/s.offsetHeight))),r.querySelector(".drop")?.classList.remove("drop"),o!==e&&r.children[o].classList.add("drop")},n.onpointercancel=n.onpointerup=a=>{n.onpointermove=null,r.querySelector(".drop")?.classList.remove("drop"),a.type==="pointerup"&&o!==e&&t(e,o)}}}function Ix({environment:n,modelAction:e,state:t,edit:i,activate:r,toast:s,pick:o,saveGuide:a,useGuide:l,hideBrush:c,imageAction:u}){let f=Sn("stagePanel"),h=Sn("rows"),p=Sn("groupActions"),g=[...Sn("stageTabs").children],x=new Set,m=0,d=null;function v(){f.hidden=!0,Sn("openStage").classList.remove("on"),x.clear(),d=null,m=0,n.reset()}function M(){x.clear(),d=null,y()}Sn("closeStage").onclick=v,Sn("openStage").onclick=()=>{if(!f.hidden)return v();c(),f.hidden=!1,Sn("openStage").classList.add("on"),y()};for(let b of["brushes","size","alpha","color"])Sn(b).addEventListener("click",v);g.forEach((b,T)=>b.onclick=()=>{m=T,M()});function _(b){d=null,x.delete(b)||x.add(b),y()}function y(){if(f.hidden)return;let{doc:b,selected:T}=t(),{groups:A,activeGroup:w,solo:S,strokes:E}=b,R=A.findIndex(G=>G.id===w),C=A.filter(G=>x.size?x.has(G.id):G.id===w),P=new Set(C.map(G=>G.id)),N=h.scrollTop;if(h.replaceChildren(),p.replaceChildren(),g.forEach((G,$)=>G.classList.toggle("on",$===m)),Sn("newGroup").hidden=m!==0,Sn("importMesh").hidden=Sn("importImage").hidden=m!==1,Sn("importMesh").onclick=()=>e("import"),Sn("importImage").onclick=()=>u("import"),m===1){for(let G of[!0,!1]){let $=G?b.models:b.images;for(let[K,oe]of($||[]).entries()){let Fe=document.createElement("article");Fe.className="resource";let it=document.createElement("header"),F=new Image;G?Fe.classList.add("modelResource"):(F.src=oe.data,F.alt="");let qe=(Xe,ct)=>(G?e:u)(Xe,K,ct),Ie=yi(oe.name,()=>qe("rename"),"Rename "+oe.name);G||it.append(F),it.append(Ie,yi("",()=>qe("delete"),"Remove "+oe.name,"trash"));let be=document.createElement("div");for(let[Xe,ct]of[["trace","Trace"],["view","View"],["hidden","Hide"],["board","Board"],["place","Place"]]){if(G&&Xe==="board")continue;let Tt=yi(ct,()=>qe(Xe));Tt.classList.toggle("on",oe.mode===Xe),be.append(Tt)}let xe=document.createElement("label"),Qe=document.createElement("input"),Te=document.createElement("output");Qe.type="range",Qe.min=0,Qe.max=100,Qe.value=oe.opacity,Qe.setAttribute("aria-label","Opacity of "+oe.name),Te.textContent=oe.opacity+"%",Qe.oninput=()=>{Te.textContent=Qe.value+"%",qe("preview",+Qe.value)},Qe.onchange=()=>qe("opacity",+Qe.value),Qe.onpointercancel=()=>qe("preview",oe.opacity),xe.append("Opacity",Qe,Te),Fe.append(it,be,xe),h.append(Fe)}}b.guide&&h.append(yi("Save "+b.guide.kind+" guide",a));for(let[G,$]of(b.surfaces||[]).entries()){let K=document.createElement("div");K.append(yi("Use "+(G+1)+" \xB7 "+$.kind,()=>l($)),yi("",()=>i({surfaces:b.surfaces.filter(oe=>oe!==$)}),"Remove saved guide","trash")),h.append(K)}!b.images?.length&&!b.models?.length&&h.append("Add a photo or a static OBJ or GLB to trace in 3D. Models use geometry and colors only."),h.scrollTop=N;return}if(m===2){n.mount(h),h.scrollTop=N;return}function B(G,$=T){x.clear(),d=null,i(G,$)}function z(G){let $=G==="copy",K=G==="merge";if(!K&&A.length+($?C.length:1)>512)return s("This sketch holds up to 512 groups.");let oe=1,Fe=new Set(A.map(be=>be.id));function it(be){for(;Fe.has(oe);)oe++;return{id:oe++,name:be,hidden:!1}}let F=$?C.map(be=>it(be.name.slice(0,59)+" copy")):[it(K?"Merged group":"Group "+(A.length+1))],qe=F[0].id,Ie={activeGroup:qe,solo:S?qe:null};if($){let be=new Map(C.map((xe,Qe)=>[xe.id,F[Qe].id]));Ie.groups=F.concat(A),Ie.strokes=E.concat(E.filter(xe=>P.has(xe.group)).map(xe=>({...xe,group:be.get(xe.group),p:xe.p.slice()})))}else K?(Ie.groups=F.concat(A.filter(be=>!P.has(be.id))),Ie.strokes=E.map(be=>P.has(be.group)?{...be,group:qe}:be)):(Ie.groups=A.slice(),Ie.groups.splice(R,0,...F));B(Ie,K?new Set:T),h.querySelector(".activeGroup")?.scrollIntoView({block:"nearest"}),$&&s("Copied in place \xB7 Select ink to move the copy")}Sn("newGroup").onclick=()=>z("new");function O(G){let $=prompt("Group name",G.name)?.trim();if(!(!$||$===G.name)){if($.length>64)return s("Use up to 64 characters");B({groups:A.map(K=>K===G?{...K,name:$}:K)})}}function J(G,$){if($<0||$>=A.length)return;let K=A.slice();K.splice($,0,...K.splice(G,1)),i({groups:K},T),h.children[$].scrollIntoView({block:"nearest"})}function ee(){if(!confirm("Delete "+C.length+" group(s) and their strokes?"))return;let G=A.filter($=>!P.has($.id));G.length||G.push({id:1,name:"Group 1",hidden:!1}),B({groups:G,strokes:E.filter($=>!P.has($.group)),activeGroup:P.has(w)?G[0].id:w,solo:P.has(S)?null:S})}let V=new Map,te=new Map;for(let G of E)V.set(G.group,(V.get(G.group)||0)+1);for(let G of T)te.set(G.group,(te.get(G.group)||0)+1);for(let[G,$]of A.entries()){let{id:K,name:oe}=$,Fe=Co(b,$),it=V.get(K)||0,F=te.get(K)||0,qe=document.createElement("div");qe.classList.toggle("activeGroup",G===R),qe.classList.toggle("marked",x.has(K));let Ie=yi("",null,"Reorder "+oe,"grip");Ie.className="grip",bw(Ie,G,J);let be=yi(x.has(K)?"\u2713":"",()=>_(K),"Mark "+oe);be.className="markGroup",be.setAttribute("aria-pressed",x.has(K));let xe=yi("",()=>{if(x.size)return _(K);let ct=performance.now();if(d?.id===K&&ct-d.time<410){d=null,O($);return}d={id:K,time:ct},w!==K&&r({activeGroup:K,solo:S?K:null})},oe);Rx(xe,()=>_(K)),xe.className="groupName";let Qe=document.createElement("span"),Te=document.createElement("small");if(Qe.textContent=oe,Te.textContent=(Fe?"":"Hidden \xB7 ")+(F?F+" of ":"")+it+(it===1?" stroke":" strokes"),F&&(Te.className=F===it?"full":"partial"),xe.append(Qe,Te),qe.append(Ie,be,xe),T.size){let ct=yi("",()=>{let Tt=E.map(U=>T.has(U)?{...U,group:K}:U);B({strokes:Tt},new Set),s("Moved to "+oe+(Fe?"":" \xB7 Destination hidden"))},"Move strokes to "+oe,"send");ct.className="transfer",qe.append(ct)}let Xe=yi("",()=>{S?B({solo:S===K?null:K,activeGroup:K}):i({groups:A.map(ct=>ct===$?{...ct,hidden:!ct.hidden}:ct)},T)},(Fe?"Hide ":"Show ")+oe,"eye");Xe.classList.toggle("offEye",!Fe),Rx(Xe,()=>B({solo:S===K?null:K,activeGroup:K})),qe.append(Xe),h.append(qe)}h.scrollTop=N;let fe=C.length===1,me=A.indexOf(C[0]);function re(G,$,K=!1,oe=G,Fe){let it=yi(G,$,oe,Fe);it.disabled=K,p.append(it)}x.size&&re("Clear "+x.size,M),S?re("End solo",()=>B({solo:null})):re("Solo",()=>B({solo:C[0].id,activeGroup:C[0].id}),!fe),re("Rename",()=>O(C[0]),!fe),re("Select ink",()=>{let G=new Set(C.filter(K=>Co(b,K)).map(K=>K.id)),$=E.filter(K=>G.has(K.group));if(!$.length)return s("No visible strokes in these groups");o($)}),re("\u2191",()=>J(me,me-1),!fe||me===0,"Move group up"),re("\u2193",()=>J(me,me+1),!fe||me===A.length-1,"Move group down"),re("Merge",()=>z("merge"),fe),re("",()=>z("copy"),!1,"Duplicate groups","copy"),re("",ee,!1,"Delete groups","trash");let W=document.createElement("small");W.textContent=T.size?"Tap \u2192 to move "+T.size+" selected. Close Stage to transform.":x.size?"Checked groups are ready to copy, merge or delete.":"Hold an eye to isolate \xB7 Check rows for batch edits",p.append(W)}return{close:v,clear:M,refresh:y,resources(){f.hidden&&Sn("openStage").click(),m=1,M()}}}var Ee=n=>document.getElementById(n),Sw={Shadeless:"Flat ink that keeps its color as you orbit.",Shaded:"Sunlight shapes the stroke. Adjust the lighting and shadows in Stage.",Glow:"A luminous core surrounded by a soft halo.",Cutout:"Reveals the background through ink behind this stroke. Previewed on a dark stripe."},ww=["M4 13 Q20 3 48 10","M4 14 Q25 4 48 10","M4 16 L44 5","M4 13 Q14 -2 26 10 T48 6","M2 14 Q22 1 50 10 Q22 8 2 14","M3 13 Q25 2 48 10"],il=(n,e)=>{let t=document.createElement("button");return t.textContent=n,t.type="button",t.onclick=e,t};function Px({persist:n,pen:e,toast:t,sampleColor:i}){let r={...Xn},s=[],o=!1,a="Size",l=Ee("studio"),c={},u=!1,f=()=>u&&Ra(r)?"lightColor":"color",h=(y,b=!0)=>m({[f()]:y},b),p=dl(Ee("hueWheel"),h);Ee("softEnd").onclick=()=>{u=!0,x()},Ee("firmEnd").onclick=()=>{u=!1,x()},Ee("editRamp").onclick=()=>{d("color"),u=!0,x()},Ee("inkDrop").onclick=()=>i("drop",f()),Ee("screenDrop").onclick=()=>i("pixel",f()),pp(Ee("color"),()=>r[f()]||"#ffffff",h,()=>{!l.hidden&&!Ee("hueWheel").parentElement.hidden?v():d("color")});function g(){o||l.hidden||(o=!0,requestAnimationFrame(()=>{if(o=!1,l.hidden)return;let y=pu(r,[0,0,1]),b=[];r.material==="Cutout"&&b.push({color:"#273750",p:[-2.6,0,-.8,.59,2.6,0,-.8,.59]});for(let T=0;T<100;T++){let A=T/99;mu(y,[5*A-2.5,Math.sin(A*6.28-.6)*.25,0],.008,.12+.88*Math.sin(A*Math.PI))}b.push(y),O0(Ee("brushPreview"),b)}))}function x(){let y=r;Ee("value").textContent=y.width+" px",Ee("dot").style.width=Ee("dot").style.height=Math.min(24,y.width+2)+"px",Ee("alpha").textContent=y.opacity+"%",Ee("pressure").classList.toggle("on",y.pressure!=="Off"),y.pressure!=="Off"&&(a=y.pressure),Ra(y)||(u=!1);let b=y.lightColor||"#ffffff",T=u?b:y.color;Ee("studioColor").value=T,Ee("colorCaption").textContent=u?"Light":"Color",Ee("colorEnds").hidden=Ee("editRamp").hidden=!Ra(y),Ee("softEnd").classList.toggle("on",u),Ee("firmEnd").classList.toggle("on",!u),Ee("softEnd").style.setProperty("--end",b),Ee("firmEnd").style.setProperty("--end",y.color),Ee("editRamp").firstElementChild.style.background="linear-gradient(90deg,"+b+","+y.color+")",p(T),Ee("color").style.setProperty("--color",T),Ee("hex").value=T.toUpperCase(),Ee("dynamics").value=y.pressure,Ee("texture").value=y.pattern;for(let A of Ee("colors").children)A.classList.toggle("selected",A.title===T);for(let A of Ee("profiles").children)A.classList.toggle("on",A.dataset.profile===y.profile);for(let A of Ee("materials").children)A.classList.toggle("on",A.textContent===y.material);for(let[A,{slider:w,number:S}]of Object.entries(c))w.value=S.value=y[A];Ee("responseRange").hidden=y.pressure==="Off",Ee("glowRange").hidden=y.material!=="Glow",Ee("textureRow").hidden=y.material==="Cutout"||y.material==="Glow",Ee("textureRanges").hidden=Ee("textureRow").hidden||y.pattern==="None",Ee("materialHint").textContent=Sw[y.material],Ee("brushPreview").classList.toggle("dark",y.material==="Glow"||parseInt(y.color.slice(1,3),16)>210&&parseInt(y.color.slice(3,5),16)>210),g()}function m(y,b=!0){r={...r,...y},x(),b&&n({...r},s)}function d(y){e(),u=!1,l.hidden=!1,Ee("brushes").classList.add("on");for(let b of Ee("brushTabs").children)b.classList.toggle("on",b.dataset.tab===y);for(let b of l.querySelectorAll("[data-pane]"))b.hidden=b.dataset.pane!==y;l.scrollTop=0,x()}function v(){l.hidden=!0,Ee("brushes").classList.remove("on"),u&&(u=!1,x())}function M(y,b,T){let[A,w]=Ca[b],S=document.createElement("label");S.className="brushRange",S.textContent=T;let E=document.createElement("input"),R=document.createElement("input");E.type="range",R.type="number",R.inputMode="numeric";for(let C of[E,R])C.min=A,C.max=w,C.setAttribute("aria-label",T+(C===R?" value":""));E.oninput=()=>m({[b]:Number(E.value)},!1),E.onchange=()=>m({[b]:Number(E.value)}),R.onchange=()=>{if(!R.value||!R.validity.valid){R.value=r[b];return}m({[b]:Number(R.value)})},R.onkeydown=C=>{C.key==="Enter"&&R.blur()},c[b]={slider:E,number:R},S.append(E,R),Ee(y).append(S)}M("sizeRanges","width","Width \xB7 px"),M("sizeRanges","opacity","Opacity %"),M("responseRange","response","Response %"),M("glowRange","glow","Glow %"),M("textureRanges","intensity","Intensity %"),M("textureRanges","angle","Angle \xB0"),M("textureRanges","contrast","Contrast %");for(let[y,b]of lr.entries()){let T=il(b,()=>m({profile:b}));T.dataset.profile=b,T.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 52 20" aria-hidden="true"><path d="'+ww[y]+'" style="stroke-width:'+[5,8,7,3,1,3][y]+";stroke-linecap:"+(y===2?"square":"round")+";fill:"+(y===4?"currentColor":"none")+";stroke-dasharray:"+(y===5?"1 3":"none")+'"/></svg>'),Ee("profiles").append(T)}for(let y of ps)Ee("materials").append(il(y,()=>m({material:y})));for(let y of ms)Ee("texture").add(new Option(y,y));Ee("texture").onchange=y=>m({pattern:y.target.value}),Ee("dynamics").onchange=y=>m({pressure:y.target.value});for(let y of Ee("brushTabs").children)y.onclick=()=>d(y.dataset.tab);Ee("brushes").onclick=()=>l.hidden?d("brush"):v(),Ee("size").onclick=Ee("alpha").onclick=()=>d("brush"),Ee("pressure").onclick=()=>{m({pressure:r.pressure==="Off"?a:"Off"}),t("Pressure \xB7 "+r.pressure)},Ee("closeBrush").onclick=v,Ee("resetBrush").onclick=()=>{r={},m(Xn)};for(let y of["#202e42","#f24930","#ffb42c","#1ca689","#317ce2","#9354d8","#ffffff"]){let b=il("",()=>{e(),h(y)});b.append(document.createElement("span")),b.title=y,b.style.setProperty("--sw",y),Ee("colors").append(b)}Ee("studioColor").oninput=y=>h(y.target.value,!1),Ee("studioColor").onchange=y=>h(y.target.value),Ee("hex").onchange=y=>{let b=y.target.value.replace(/^#/,"");/^[0-9a-f]{6}$/i.test(b)?h("#"+b.toLowerCase()):x()},Ee("hex").onkeydown=y=>{y.key==="Enter"&&y.target.blur()};function _(){let y=Ee("presets");y.replaceChildren(),s.length||(y.textContent="Save this brush to use again in this sketch."),s.forEach(({name:b,brush:T},A)=>{let w=document.createElement("div"),S=il("",()=>{r={},m(T),d("brush")});S.title="Load "+b;let E=document.createElement("i");E.style.background=T.color;let R=document.createElement("span"),C=document.createElement("small");R.textContent=b,C.textContent=T.profile+" \xB7 "+T.width+" px \xB7 "+T.opacity+"% \xB7 "+T.material,R.append(C),S.append(E,R);let P=il("\xD7",()=>{confirm("Remove \u201C"+b+"\u201D from this sketch? Existing strokes will stay.")&&(s=s.filter((N,B)=>B!==A),_(),m({}))});P.title="Remove "+b,w.append(S,P),y.append(w)})}return Ee("presetForm").onsubmit=y=>{y.preventDefault();let b=Ee("presetName").value.trim()||r.profile+" "+(s.length+1);if(s.length>=64){t("Remove a preset first. Each sketch holds 64.");return}if(s.some(T=>T.name===b)){t("Choose a different preset name.");return}s=[{name:b,brush:{...r}},...s],Ee("presetName").value="",_(),m({})},{get:()=>r,hide:v,init(y){v(),r={...y.activeBrush||Xn},s=y.presets||[],a="Size",Ee("presetName").value="",_(),x()},color(y,b="color"){e(),m({[b]:y})},sampled(y,b){d("color"),u=b==="lightColor",h(y)},sample(y){if(!y)return;let b=Math.max(1,Math.min(100,Math.round(2*y.p[3]/Qt())));e(),r={},m(y.brush||{...Xn,color:y.color,width:b,pressure:"Off"}),t("Sampled "+r.profile+" \xB7 "+r.material)}}}function zd(n,e,t=""){return{name:n,folder:t,id:Vd(),modified:Date.now(),count:e.strokes.length+(e.images?.length||0)+(e.models?.length||0)}}function Vd(){return crypto.getRandomValues(new Uint32Array(4)).join("-")}function Lx(n,e){return new Promise((t,i)=>{let r=indexedDB.open("arcline",2);r.onblocked=e,r.onerror=()=>i(r.error),r.onupgradeneeded=s=>{let o=r.result,a=s.oldVersion?r.transaction.objectStore("docs"):o.createObjectStore("docs"),l=o.createObjectStore("library",{keyPath:"name"});if(o.createObjectStore("folders",{keyPath:"name"}),!s.oldVersion)a.add(n,"Cloud Racer"),l.add(zd("Cloud Racer",n));else{let c=a.openCursor();c.onsuccess=()=>{let u=c.result;u&&(l.add({...zd(u.key,u.value),modified:0}),u.continue())}}},r.onsuccess=()=>t(r.result)})}function Vr(n,e,t){return new Promise((i,r)=>{let s=n.transaction(e).objectStore(e),o=t===void 0?s.getAll():s.get(t);o.onsuccess=()=>i(o.result),o.onerror=()=>r(o.error)})}function rh(n,e){return new Promise((t,i)=>{let r=n.transaction(["docs","library","folders"],"readwrite"),s,o;r.oncomplete=()=>t(s),r.onabort=()=>i(o||new Error("Could not update the library. Check available storage."));function a(f,h){f.onsuccess=()=>{try{h(f.result)}catch(p){o=p,r.abort()}}}let[l,c,u]=["docs","library","folders"].map(f=>r.objectStore(f));e({docs:l,meta:c,folders:u,next:a,done:f=>{s=f}})})}function Hd(n,e,t,i=""){return rh(n,({docs:r,meta:s,folders:o,next:a,done:l})=>{a(o.getAllKeys(),c=>a(s.getAllKeys(),u=>{let f=new Set(u),h=e;for(let g=1;f.has(h);g++)h=e+" ("+g+")";let p=zd(h,t,c.includes(i)?i:"");r.add(t,h),s.add(p),l(p)}))})}function Dx(n,e){if(!e||n.id!==e.id)throw Error("This item changed in another window. Reopen the library.")}function Ux(n,e,t){return rh(n,({docs:i,meta:r,next:s})=>s(r.get(e.name),o=>{Dx(e,o),i.put(t,e.name),r.put({...o,modified:Date.now(),count:t.strokes.length+(t.images?.length||0)+(t.models?.length||0),preview:null})}))}function Nx(n,e,t){return rh(n,({meta:i,next:r})=>r(i.get(e.name),s=>{s?.id===e.id&&s.modified===e.modified&&i.put({...s,preview:t})}))}function Gd(n,e,t,i){return rh(n,({docs:r,meta:s,folders:o,next:a,done:l})=>{let c=e.folder===void 0,u=c?o:s;a(u.get(e.name),f=>{if(e.name&&Dx(e,f),t==="move"){a(o.getAllKeys(),h=>{if(i&&!h.includes(i))throw Error("Folder no longer exists.");s.put({...f,folder:i})});return}a(u.getAllKeys(),h=>{if(t==="duplicate"){a(r.get(e.name),g=>{let x=e.name+" copy";for(let m=2;h.includes(x);m++)x=e.name+" copy "+m;r.add(g,x),s.add({...f,name:x,id:Vd(),modified:Date.now()}),l(x)});return}let p=t==="delete";if(!p&&h.includes(i)&&i!==e.name)throw Error("That name is already in use.");if(!(i===e.name&&!p)){if(t==="new"){o.add({name:i,id:Vd()});return}u.delete(e.name),p||u.add({...f,name:i}),c?a(s.getAll(),g=>{for(let x of g)x.folder===e.name&&s.put({...x,folder:p?"":i})}):(p||a(r.get(e.name),g=>r.add(g,i)),r.delete(e.name))}})})})}var Ox=32*1024*1024,kx="Arcline",zx=1,Ts=n=>Number.isFinite(n)&&Math.abs(n)<=1e7,No=n=>Ts(n)&&n>0,Ii=(n,e=3)=>Array.isArray(n)&&n.length===e&&n.every(Ts);function Ke(n){if(!n)throw new Error("Invalid Arcline project. Choose an intact backup.")}function Vx({strokes:n,guide:e,camera:t,surfaces:i,presets:r,activeBrush:s,groups:o,activeGroup:a,solo:l,images:c,shots:u,environment:f,models:h}){Ke(Array.isArray(n));let p=new Set;o!==void 0&&(Ke(Array.isArray(o)&&o.length>0&&o.length<=512),o=o.map(v=>(Ke(Number.isSafeInteger(v?.id)&&v.id>0&&!p.has(v.id)&&typeof v.name=="string"&&v.name.trim()&&v.name.length<=64&&typeof v.hidden=="boolean"),p.add(v.id),{id:v.id,name:v.name,hidden:v.hidden})),Ke(p.has(a)&&(l==null||p.has(l))));let g=0,x=n.map(v=>{Ke(v&&typeof v.color=="string"&&/^#[0-9a-f]{6}$/i.test(v.color));let{color:M,p:_}=v;if(Ke(Array.isArray(_)&&_.length>=8&&_.length%4===0),g+=_.length/4,g>3e5)throw new Error("Project exceeds the 300,000 point limit.");Ke(_.every((b,T)=>T%4===3?No(b):Ts(b)));let y={color:M,p:_};return o&&(Ke(p.has(v.group)),y.group=v.group),v.brush!==void 0&&(Ke(fu(v.brush)&&M===v.brush.color&&Ii(v.normal)&&Math.abs(Math.hypot(...v.normal)-1)<.001),y.brush=du(v.brush),y.normal=v.normal,v.tone!==void 0&&(Ke(Ii(v.tone,_.length/4)&&v.tone.every(b=>b>=0&&b<=1)),y.tone=v.tone),v.flow!==void 0&&(Ke(Ii(v.flow,_.length/4)&&v.flow.every(b=>b>=0&&b<=1)),y.flow=v.flow)),y}),m=Bx(e),d={strokes:x,guide:m,camera:Fx(t)};if(f!==void 0&&(d.environment=g0(f,Ke)),u!==void 0&&(Ke(Array.isArray(u)&&u.length<=64),d.shots=u.map(v=>(Ke(typeof v?.name=="string"&&v.name.trim()&&v.name.length<=64),{name:v.name,camera:Fx(v.camera)}))),o&&Object.assign(d,{groups:o,activeGroup:a,...l!==void 0?{solo:l}:{}}),c!==void 0){Ke(Array.isArray(c)&&c.length<=2),d.images=c.map(v=>{Ke(v&&typeof v.name=="string"&&v.name.trim()&&v.name.length<=80);let{name:M,data:_,aspect:y,mode:b,matrix:T,opacity:A}=v;return Ke(typeof _=="string"&&_.length<=12*1024*1024&&/^data:image\/(webp|png);base64,[A-Za-z0-9+/]+=*$/.test(_)),Ke(No(y)&&["trace","view","hidden","board"].includes(b)),Ke(Number.isInteger(A)&&A>=0&&A<=100),Ke(Ii(T,16)&&T[3]===0&&T[7]===0&&T[11]===0&&T[15]===1),{name:M,data:_,aspect:y,mode:b,matrix:T,opacity:A}});for(let v of["trace","board"])Ke(c.filter(M=>M.mode===v).length<=1)}return h!==void 0&&(d.models=u0(h,Ke),Ke([...d.models,...d.images||[]].filter(v=>v.mode==="trace").length<=1)),s!==void 0&&(Ke(fu(s)),d.activeBrush=du(s)),r!==void 0&&(Ke(Array.isArray(r)&&r.length<=64),d.presets=r.map(v=>(Ke(typeof v?.name=="string"&&v.name.trim().length>0&&v.name.length<=48&&fu(v.brush)),{name:v.name,brush:du(v.brush)}))),i!==void 0&&(Ke(Array.isArray(i)&&i.length<=12&&i.every(Boolean)),d.surfaces=i.map(Bx)),d}function Fx(n){Ke(n);let{yaw:e,pitch:t,d:i,target:r,flat:s,focal:o,pin:a}=n;Ke(Ts(e)&&Ts(t)&&Math.abs(t)<=Math.PI/2&&No(i)&&Ii(r)&&typeof s=="boolean");let l={yaw:e,pitch:t,d:i,target:r,flat:s};return o!==void 0&&(Ke(Ts(o)&&o>=10&&o<=500),l.focal=o),a!==void 0&&(Ke(Ii(a)),l.pin=a),l}function Bx(n){let e=null;if(n?.kind==="Bend"||n?.kind==="Loft"){let{kind:t,pos:i,uv:r,ids:s}=n;Ke(Array.isArray(i)&&i.length>=9&&i.length<=18e4&&i.length%3===0&&i.every(Ts)),Ke(Ii(r,i.length/3*2)),Ke(Array.isArray(s)&&s.length>=3&&s.length<=36e4&&s.length%3===0),Ke(s.every(o=>Number.isInteger(o)&&o>=0&&o<i.length/3)),e={kind:t,pos:i,uv:r,ids:s}}else if(n?.matrix!==void 0){let{kind:t,size:i,segments:r,matrix:s}=n;Ke(["Cube","Pyramid","Tube","Sphere"].includes(t)&&No(i)),Ke(Number.isInteger(r)&&r>=1&&r<=64),Ke(Ii(s,16)&&s[3]===0&&s[7]===0&&s[11]===0&&s[15]===1),e={kind:t,size:i,segments:r,matrix:s}}else if(n!==null){Ke(n&&["Curve","Plane","Sphere"].includes(n.kind));let{kind:t,center:i,q:r,w:s,h:o,points:a}=n;Ke(Ii(i)&&Ii(r,4)&&Math.abs(Math.hypot(...r)-1)<.001&&No(s)&&No(o)),t==="Curve"&&Ke(Array.isArray(a)&&a.length>=2&&a.length<=1e5&&a.every(l=>Ii(l))),e={kind:t,center:i,q:r,w:s,h:o,points:t==="Curve"?a:void 0}}return e}function sh(n,e){let t=new Blob([JSON.stringify({format:kx,version:zx,name:n,...Vx(e)})],{type:"application/json"});if(t.size>Ox)throw new Error("Project exceeds the 32 MB backup limit.");let i=document.createElement("a");i.download=n.replace(/[^\p{L}\p{N} _()-]/gu,"-")+".arcline.json",i.href=URL.createObjectURL(t),document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),6e4)}async function Hx(n){if(n.size>Ox)throw new Error("Choose a project under 32 MB.");let e=await n.text(),t;try{t=JSON.parse(e)}catch{Ke(!1)}if(Ke(t?.format===kx),t.version!==zx)throw new Error("Unsupported backup version. Check for an Arcline update.");Ke(typeof t.name=="string"&&t.name.trim().length>0);let i=t.name.replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,"").trim().slice(0,80);Ke(i);let r=Vx(t);if(r.environment?.backdrop)try{await kr(r.environment.backdrop)}catch{Ke(!1)}if(r.images)try{await Promise.all(r.images.map(kr))}catch{Ke(!1)}return{name:i,data:r}}var Ve=n=>document.getElementById(n);function wn(n,e="",t=""){let i=document.createElement(n);return i.className=e,i.textContent=t,i}function rl(n,e,t=""){let i=wn("button",t,n);return i.onclick=e,i}function Gx(n,{open:e,start:t,toast:i,popup:r}){let s=[],o=[],a="",l=!1,c=0,u=Ve("manage"),f=Ve("entry"),h=Ve("destination"),p=y=>i(y.message,5e3);function g(y="",b=!1){a=y,l=b,Ve("query").value="",Ve("workspace").scrollTop=0,_()}async function x(){let y=++c;[s,o]=await Promise.all([Vr(n,"library"),Vr(n,"folders")]),o.some(b=>b.name===a)||(a=""),_();for(let b of s)if(!(b.preview||!b.count)){if(await new Promise(requestAnimationFrame),y!==c||Ve("library").hidden)return;try{let T=await Vr(n,"docs",b.name);if(y!==c||Ve("library").hidden)return;if(!T)continue;b.preview=await Ku(T);for(let A of document.querySelectorAll("#library img[data-key]"))A.dataset.key===b.id&&(A.src=b.preview);await Nx(n,b,b.preview)}catch(T){console.warn("Preview unavailable",T)}}}function m(){Ve("editor").hidden=!0,Ve("library").hidden=!1,Ve("menu").hidden=!0,Ve("query").value="",i(""),x().catch(p)}function d(y,b){let T=y.folder===void 0,A=b==="delete",w=b==="move";Ve("question").textContent=b==="new"?"New folder":w?"Move project":(A?"Delete ":"Rename ")+(T?"folder":"project"),Ve("explain").textContent=A?"\u201C"+y.name+"\u201D"+(T?" will be removed. Its projects will stay in All projects.":" will be permanently deleted from this device. This cannot be undone."):w?y.name:"",f.hidden=A||w,f.value=f.hidden?"":y.name,h.hidden=!w,w&&(h.replaceChildren(new Option("All projects (no folder)",""),...o.map(S=>new Option(S.name,S.name))),h.value=y.folder),Ve("warning").textContent="",Ve("confirm").classList.toggle("danger",A),Ve("confirm").textContent=A?"Delete":w?"Move":b==="new"?"Create":"Save",Ve("change").onsubmit=async S=>{S.preventDefault();let E=w?h.value:f.value.trim();if(!f.hidden&&!E){Ve("warning").textContent="Enter a name.";return}Ve("confirm").disabled=!0;try{await Gd(n,y,b,E),T&&a===y.name&&b!=="new"&&(a=A?"":E),b==="new"&&(l=!1,a=""),Ve("query").value="",u.close(),x().catch(p),w&&i(E?"Moved to "+E:"Removed from folder")}catch(R){Ve("warning").textContent=R.message}finally{Ve("confirm").disabled=!1}},u.showModal(),f.hidden||(f.focus(),f.select())}function v(y){let b=rl("\u2022\u2022\u2022",()=>{let T=[["Rename",()=>d(y,"rename")]];y.folder!==void 0&&T.push(["Duplicate",async()=>{try{let A=await Gd(n,y,"duplicate");Ve("query").value="",x().catch(p),i("Created "+A)}catch(A){p(A)}}],["Move to folder",()=>d(y,"move")],["Export project",async()=>{try{sh(y.name,await Vr(n,"docs",y.name))}catch(A){p(A)}}]),T.push(["Delete",()=>d(y,"delete")]),r(b,T)},"more");return b.setAttribute("aria-label","Options for "+y.name),b}function M(y){let b=wn("img");return b.alt="",b.dataset.key=y.id,y.preview&&(b.src=y.preview),b}function _(){let y=Ve("query").value.trim().toLowerCase();Ve("all").classList.toggle("on",!l&&!a),Ve("recent").classList.toggle("on",l),Ve("heading").textContent=a||(l?"Recent":"All projects"),Ve("sort").hidden=l,Ve("directories").replaceChildren(),Ve("folderGrid").replaceChildren(),Ve("folderGrid").hidden=!!(l||a||y||!o.length);let b=s.slice().sort((A,w)=>w.modified-A.modified||A.name.localeCompare(w.name));for(let A of o){let w=rl("",()=>g(A.name),a===A.name?"on":"");w.append(Ve("makeFolder").querySelector("svg").cloneNode(!0),wn("span","",A.name));let S=wn("div","dir");S.append(w,v(A)),Ve("directories").append(S);let E=b.filter(B=>B.folder===A.name),R=wn("article","folderTile"),C=rl("",()=>g(A.name)),P=wn("div","mosaic");for(let B=0;B<4;B++)P.append(E[B]?.count?M(E[B]):wn("span"));let N=wn("div","caption");N.append(wn("b","",A.name),wn("small","",E.length+" project"+(E.length===1?"":"s"))),C.append(P,N),R.append(C,v(A)),Ve("folderGrid").append(R)}let T=b.filter(A=>(!a||A.folder===a)&&A.name.toLowerCase().includes(y));l?T=T.slice(0,12):Ve("sort").value==="name"&&T.sort((A,w)=>A.name.localeCompare(w.name)),Ve("total").textContent=(y?"Results":"Sketches")+" \xB7 "+T.length,Ve("cards").replaceChildren(),T.length||Ve("cards").append(wn("p","empty",y?"No matching sketches.":"No sketches here yet."));for(let A of T){let w=wn("article","sketch"),S=rl("",()=>e(A.name).catch(p),"openSketch");S.setAttribute("aria-label","Open "+A.name);let E=wn("div","art");A.count?E.append(M(A)):E.append(wn("span","","Blank sketch"));let R=wn("div","caption"),C=A.modified?new Date(A.modified).toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"}):"On this device";R.append(wn("b","",A.name),wn("small","",[A.folder,C].filter(Boolean).join(" \xB7 "))),S.append(E,R),w.append(S,v(A)),Ve("cards").append(w)}y||Ve("cards").append(rl("\uFF0B  New sketch",()=>t(),"newTile"))}return Ve("abort").onclick=()=>u.close(),Ve("all").onclick=()=>g(),Ve("recent").onclick=()=>g("",!0),Ve("newFolder").onclick=Ve("makeFolder").onclick=()=>d({name:""},"new"),Ve("sort").onchange=Ve("query").oninput=_,Ve("start").onclick=()=>t(),Ve("bring").onclick=()=>Ve("backup").click(),Ve("learn").onclick=()=>Ve("intro").showModal(),Ve("workspace").onscroll=Ve("directories").onscroll=()=>Ve("menu").hidden=!0,{show:m,folder:()=>a}}function Wx(){let n=[],e="#202e42",t="#f24930",i="#ffefcf",r="#ffb42c",{sin:s,cos:o,sqrt:a,PI:l}=Math,c=l*2;function u(d,v,M){n.push({color:d,p:M.flatMap(_=>[..._,v])})}function f(d,v,M,_){u(d,v,Array.from({length:M+1},(y,b)=>_(b/M)))}function h(d,v,M){f(d,v,44,_=>M(_*c))}let p=(d,v,M=0)=>{let _=.12+.4*Math.pow(Math.max(0,1-((d-.48)/2.86)**2),1.2)+M;return[d,.03-.06*d+_*o(v),_*s(v)]};for(let d=0;d<80;d++)f(d>=16&&d<=19||d>=61&&d<=64?t:i,.026,32,v=>p(-2.36+3.99*v,d*c/80));for(let d of[0,1.15,1.6,2.1,l,-1.15,-1.6,-2.1])f(e,.012,35,v=>p(-2.36+4*v,d,.028));for(let d=0;d<22;d++)h(t,.03,v=>p(1.13+d*.025,v,.024));for(let d of[-2.32,-1.78,1.13,1.67])h(e,.02,v=>p(d,v,.053));for(let d=0;d<17;d++)h(e,.032,v=>[1.66,-.07+d*.026*s(v),d*.026*o(v)]);function g(d,v,M,_){let y=(b,T)=>[M+T*_*(1-.12*b*b)*a(Math.max(0,1-Math.pow(b,18))),d+.1*b*b+.06*(1-T*T),v*b];for(let b=0;b<=52;b++)f(b<4?r:t,_/46,64,T=>y(T*2-1,b/26-1));for(let b of[-1,1])f(e,.022,90,T=>{let A=y(T*2-1,b);return A[1]+=.014,A});for(let b of[-.93,-.9,-.87,-.68,-.46,-.24,0,.24,.46,.68,.87,.9,.93])f(Math.abs(b)>=.87?i:"#b43128",Math.abs(b)>=.87?.052:.009,16,T=>{let A=y(b,T*2-1);return A[1]+=.018,A})}g(-.24,3.16,.33,.68),g(1.12,3.3,.52,.71),g(.15,1.18,-1.97,.41);for(let d of[-1,1]){for(let M of[-.1,.83])u(e,.034,[[M,-.18,d*2.15],[M+.19,1.14,d*2.31]]),u(e,.032,[[M,.28,d*.29],[M+.12,1.14,d*.72]]),u(e,.009,[[M,-.18,d*2.15],[M+.12,1.14,d*.72]]),u(e,.009,[[M,-.18,d*.54],[M+.19,1.14,d*2.31]]);let v=d*.57;u(e,.042,[[-.18,-.34,d*.31],[.82,-.96,v],[1.23,-.27,d*.31]]);for(let M=1;M<=9;M++)h(M<4?r:e,.04,_=>[.82+M*.03*o(_),-.96+M*.03*s(_),v]);h(i,.018,M=>[.82+.14*o(M),-.96+.14*s(M),v+d*.04]);for(let M=0;M<3;M++)u(e,.026,[[.75+M*.095,.14,d*.526],[.71+M*.095,-.025,d*.56]])}let x=d=>[-2.08+.39*o(d)+.1*s(d),.23+.82*s(d),0];for(let d=0;d<28;d++)f(t,.024,30,v=>{let[M,_,y]=x(v*l);return[-2.08+(M+2.08)*d/27,_,y]});f(e,.024,40,d=>x(d*l));for(let d=0;d<18;d++)h(d<13?e:r,.024,v=>[-.65+.42*d/17*o(v),.449+.075*o(v),.25*d/17*s(v)]);for(let d=0;d<16;d++)f("#68c9e8",.018,24,v=>[-.31+.14*s(v*l)*d/15,.53+.26*s(v*l),.27*o(v*l)]);f(e,.02,24,d=>[-.31,.53+.26*s(d*l),.27*o(d*l)]);let m=(d,v)=>[1.86,-.07+v*o(d),v*s(d)];for(let d of[-.53,l-.53]){f(e,.078,16,v=>m(d,.1+v*1.03)),u(r,.079,[m(d,1),m(d,1.11)]);for(let v=0;v<2;v++)f("#677b8e",.009,20,M=>m(d+.2+v*.25+M*.86,1.18+v*.09))}for(let d=0;d<11;d++)h(r,.028,v=>[1.84+d*.019,-.07+.19*o(v)*a(1-d*d/101),.19*s(v)*a(1-d*d/101)]);for(let d=0;d<3;d++)f("#8fabb9",.013,22,v=>[-2.6-v*(.65+d*.28),.19+d*.14+.1*v*v,.1*d]);return n}var Pi=n=>document.getElementById(n),oh={X:new D(1,0,0),Y:new D(0,1,0),Z:new D(0,0,1)},Wd={Move:["View","X","Y","Z"],Rotate:["View","X","Y","Z","Free"],Scale:["All","X","Y","Z"]},Xd=new Ue;function Tw(n,e){let t=new at,i=new D;for(let{p:l}of n)for(let c=0;c<l.length;c+=4)t.expandByPoint(i.fromArray(l,c));let r=e||t.getCenter(new D),s=Ci(),o=-i.copy(r).applyMatrix4(s.matrixWorldInverse).z,a=Qt()*(de.flat?1:Math.max(.01,o)/de.d);return{pivot:r,unit:a,right:oh.X.clone().applyQuaternion(s.quaternion),up:oh.Y.clone().applyQuaternion(s.quaternion),normal:oh.Z.clone().applyQuaternion(s.quaternion)}}function Aw({pivot:n,unit:e,right:t,up:i,normal:r},s,o,a,l,c){let u=oh[o],f=Math.abs(a)>=Math.abs(l)?a:-l,h=new Ue,p,g=1;if(s==="Move"){c&&!u&&(Math.abs(a)>=Math.abs(l)?l=0:a=0);let x=u?u.clone().multiplyScalar(f*e):t.multiplyScalar(a*e).addScaledVector(i,-l*e);h.makeTranslation(x),p=(u?o+" "+f.toFixed(0):a.toFixed(0)+" / "+(-l).toFixed(0))+" px"}else{if(s==="Rotate"){let x=o==="Free",m=x?i.multiplyScalar(a).addScaledVector(t,l).normalize():u||r,d=(x?Math.hypot(a,l):f)*.6;c&&(d=Math.round(d/15)*15),d&&h.makeRotationAxis(m,zt.degToRad(d)),p=d.toFixed(1)+"\xB0"}else{let x=zt.clamp(2**(f/120),.05,20);u||(g=x),h.makeScale(...["X","Y","Z"].map(m=>!u||o===m?x:1)),p=Math.round(x*100)+"%"}h.premultiply(new Ue().makeTranslation(n)),h.multiply(new Ue().makeTranslation(-n.x,-n.y,-n.z))}return{matrix:h,radius:g,label:p}}function Ew(n,e,t){let i=new D;return new Map([...n].map(r=>{let s=r.p.slice();for(let a=0;a<s.length;a+=4)i.fromArray(s,a).applyMatrix4(e).toArray(s,a),s[a+3]*=t;let o={...r,p:s};return r.normal&&(o.normal=i.fromArray(r.normal).transformDirection(e).toArray()),[r,o]}))}function Xx({begin:n,finish:e,placement:t}){let i="Move",r="View",s=!1,o=null,a=Pi("transform"),l=Pi("pad"),c=Pi("readout"),u=Pi("stick");function f(){c.textContent=r==="View"&&i==="Move"||r==="Free"?"Drag in any direction":"Drag right or up to increase",u.style.transform=""}function h(){for(let m of Pi("modes").children)m.classList.toggle("on",m.dataset.mode===i);let x=Wd[i].map(m=>{let d=document.createElement("button");return d.textContent=m,d.dataset.dir=m,d.classList.toggle("on",m===r),d.onclick=()=>{r=m,h()},d});Pi("directions").replaceChildren(...x),u.replaceChildren(document.querySelector('[data-mode="'+i+'"] svg').cloneNode(!0)),Pi("snapEdit").disabled=i==="Scale",Pi("snapEdit").classList.toggle("on",s&&i!=="Scale"),f()}for(let x of Pi("modes").children)x.onclick=()=>{i=x.dataset.mode,Wd[i].includes(r)||(r=Wd[i][0]),h()};Pi("snapEdit").onclick=()=>{s=!s,h()},l.onpointerdown=x=>{if(o||x.button!==0)return;let m=t(),d=m?[]:n();!m&&!d?.size||(l.setPointerCapture(x.pointerId),o={id:x.pointerId,x:x.clientX,y:x.clientY,lines:d,target:m,frame:Tw(d,m?.center)},l.classList.add("held"))};function p(x){if(x.pointerId!==o?.id)return;let m=x.clientX-o.x,d=x.clientY-o.y;!o.track&&Math.hypot(m,d)>3&&(o.track=Math.abs(m)>=Math.abs(d)?"x":"y");let v=r!=="Free"&&!(i==="Move"&&r==="View"),M=v&&o.track==="y"?0:m,_=v&&o.track==="x"?0:d,y=Aw({...o.frame,right:o.frame.right.clone(),up:o.frame.up.clone()},i,r,M,_,s);c.textContent=y.label;let b=Math.min(1,24/(Math.hypot(m,d)||1));u.style.transform="translate("+m*b+"px,"+d*b+"px)",o.target?o.target.preview(y.matrix):Sd(y.matrix),o.result=y}function g(){o&&(o.target?o.target.preview(Xd):Sd(Xd),o=null,l.classList.remove("held"),f())}return l.onpointermove=p,l.onpointerup=x=>{if(x.pointerId!==o?.id)return;p(x);let{lines:m,result:d,track:v,target:M}=o;g(),v&&!d.matrix.equals(Xd)&&(M?M.commit(d.matrix):e(Ew(m,d.matrix,d.radius)))},l.onpointercancel=l.onlostpointercapture=x=>{x.pointerId===o?.id&&g()},l.oncontextmenu=x=>x.preventDefault(),h(),{busy:()=>!!o,cancel:g,reset(){i="Move",r="View",s=!1,h()},show(x){a.hidden=!x,Pi("count").textContent=typeof x=="string"?x:x+" selected"}}}var Pt=n=>document.getElementById(n);function qx(n,e,t,i,r){let s=Pt("amount"),o=Pt("guideTip"),a=Pt("guideType"),l=n==="Bend",c=n==="Loft",u=Hu.includes(n),f=[],h=null,p,g,x=!1,m=Qt()*Math.min(innerWidth,innerHeight)*.49;function d(b,T,A,w){Pt("param").textContent=b,s.min=T,s.max=A,s.value=w}function v(){let b=Number(s.value);Pt("measure").textContent=b+(u?"":"%");try{u?(h.segments=b,t.show(h.kind),Gi(h)):c?(o.textContent=f.length+" rails \xB7 Tap strokes in order",Pt("undoRail").disabled=!f.length,bn(e.strokes,new Set(f)),h=f.length<2?null:b0(f,b/100),Gi(h)):(h=g?w0(p,g,b/100):null,Gi(h||p.sheet,p.weights))}catch(T){h=null,Gi(l?p.sheet:null,p?.weights),r(T.message)}Pt("doneGuide").disabled=!h}function M(){let b=_0(a.value,m);h&&(b.matrix=h.matrix),h=b,d("Segments",h.kind==="Cube"?1:h.kind==="Sphere"?6:3,h.kind==="Cube"?24:64,h.segments),v()}function _(b){p=S0(e.guide,Ci(),b),x=b,Pt("bendAxis").textContent=b?"Direction \xB7 Down":"Direction \xB7 Across",v()}function y(b){b&&!h||(t.cancel(),Pt("editor").classList.remove("building"),Pt("builder").hidden=Pt("guideActions").hidden=!0,s.oninput=a.onchange=Pt("bendAxis").onclick=Pt("undoRail").onclick=null,Pt("cancelGuide").onclick=Pt("doneGuide").onclick=null,i(b?h:null))}return Pt("guideTitle").textContent=u?"Primitive shape":n,Pt("undoRail").hidden=!c,Pt("bendAxis").hidden=!l,a.hidden=!u,l?(o.textContent="Trace an arc from the orange edge. Drag the slider to adjust depth.",d("Bend depth",-200,200,100),_(!1)):c?(d("Tension",0,100,65),v()):(o.textContent="Use the pad to position the guide.",a.value=n,t.reset(),M()),s.oninput=v,a.onchange=M,Pt("bendAxis").onclick=()=>{try{_(!x)}catch(b){r(b.message)}},Pt("undoRail").onclick=()=>{f.pop(),v()},Pt("cancelGuide").onclick=()=>y(!1),Pt("doneGuide").onclick=()=>y(!0),Pt("editor").classList.add("building"),Pt("builder").hidden=Pt("guideActions").hidden=!1,{solid:u,isLoft:c,isBend:l,cancel:()=>y(!1),placement(){return!u||!h?null:{center:W0(),preview:X0,commit:b=>{h.matrix=new Ue().fromArray(h.matrix).premultiply(b).toArray(),v()}}},trace(b){if(b.length<3){r("Trace a longer arc.");return}g=b,v()},add(b){for(let T of b)if(!f.includes(T)){if(f.length>=32){r("A loft can use up to 32 rails.");break}f.push(T)}v()}}}var Se=n=>document.getElementById(n),qd=(n,e,t)=>Math.max(e,Math.min(t,n)),Cw={Front:[0,0],Back:[Math.PI,0],Left:[-Math.PI/2,0],Right:[Math.PI/2,0],Top:[0,Math.PI/2-1e-4],Bottom:[0,-Math.PI/2+1e-4]},ah=n=>qd(Do(n),10,500);function Yx({state:n,store:e,save:t,toast:i,prepare:r}){let s=Se("cameraPanel"),o=Se("shotList"),a=Se("timeline"),l=-1,c=0,u="Orbit",f=!1,h=!1,p=0,g=1,x=0,m=new Set,d=new WeakMap,v=()=>n().doc?.shots||[],M=()=>!s.hidden;function _(){if(!M())return;let{yaw:V,pitch:te,d:fe,flat:me,pin:re}=de,W=Math.round(ah(de));Se("perspective").classList.toggle("on",!me),Se("ortho").classList.toggle("on",me),Se("focalSlider").value=W,document.activeElement!==Se("focalNumber")&&(Se("focalNumber").value=W);for(let K of Se("lenses").children)K.classList.toggle("on",!me&&+K.textContent===W);for(let K of Se("cameraTools").children)K.classList.toggle("on",!f&&u===K.textContent);Se("pinCam").textContent=f?"Cancel":re?"Unpin":"Pick pivot",Se("pinCam").classList.toggle("on",f||!!re),Se("pinHint").textContent=f?"Tap a stroke or floor point on the canvas.":re?"Orbit is pinned. Hide the marker with Pivot below.":"Hold one finger on a stroke or the floor to pin the orbit center.";let G=Se("camStats");G.hidden=!Se("showStats").checked;let $=K=>Math.round(K*180/Math.PI);G.textContent="XYZ  "+Ci().position.toArray().map(K=>K.toFixed(2)).join("  ")+`
Yaw `+$(V)+"\xB0   Pitch "+$(te)+`\xB0
Distance `+fe.toFixed(2)+"   "+(me?"Ortho":W+" mm")}F0(_);function y(V=!1){h&&(h=!1,cancelAnimationFrame(p),Se("playShots").textContent="Play",V&&t())}function b(){M()&&(y(!0),f=!1,x++,s.hidden=Se("thirds").hidden=Se("camStats").hidden=!0,Se("editor").classList.remove("cameraMode"),o.replaceChildren(),m.clear())}function T(V){y(!0),f=!1,Se("navTab").classList.toggle("on",!V),Se("shotTab").classList.toggle("on",V),Se("navigation").hidden=V,Se("shots").hidden=!V,V?z():x++,_()}Se("openCamera").onclick=()=>{d=new WeakMap,r(),s.hidden=!1,Se("editor").classList.add("cameraMode"),Se("thirds").hidden=!Se("showThirds").checked,T(!1)},Se("closeCamera").onclick=b,Se("navTab").onclick=()=>T(!1),Se("shotTab").onclick=()=>T(!0),Se("showPivot").onchange=Bn,Se("showThirds").onchange=()=>{Se("thirds").hidden=!Se("showThirds").checked},Se("showStats").onchange=_;function A(){y(),Ka(n().name==="Cloud Racer"),t()}function w(V){y(),de.focal=qd(Math.round(V),10,500),de.flat=!1,Bn()}function S(V=!de.flat){y(),de.flat=V,Bn(),t()}Se("perspective").onclick=()=>S(!1),Se("ortho").onclick=()=>S(!0),Se("focalSlider").oninput=V=>w(+V.target.value),Se("focalSlider").onchange=t,Se("focalNumber").onchange=V=>{w(+V.target.value),V.target.value=de.focal,t()},Se("focalNumber").onkeydown=V=>{V.key==="Enter"&&V.target.blur()};for(let V of Se("lenses").children)V.onclick=()=>{w(+V.textContent),t()};for(let V of Se("cameraTools").children)V.onclick=()=>{u=V.textContent,f=!1,_()};for(let V of Se("cardinal").children)V.onclick=()=>{let[te,fe]=Cw[V.textContent];Object.assign(de,{yaw:te,pitch:fe,flat:!0}),de.pin&&de.target.fromArray(de.pin),Bn(),t()};Se("resetCam").onclick=A,Se("frameInk").onclick=()=>{let{ink:V,selected:te}=n();H0(te.size?[...te]:V)?t():i("No visible strokes to frame")};function E(){delete de.pin,Bn(),t(),i("Pivot released")}Se("pinCam").onclick=()=>{if(de.pin)return E();f=!f,_()};function R(V,te){let fe=V0(n().ink,V,te),me=f;f=!1,fe?(de.pin=fe.toArray(),de.target.copy(fe),Bn(),t(),i("Pivot pinned")):me?(_(),i("No ink or floor here")):de.pin?E():(A(),i("View reset"))}function C(){return m.size?[...m].sort((V,te)=>V-te):l<0?[]:[l]}function P(){let V=v().length,te=C();for(let[fe,me]of[...o.children].entries())me.classList.toggle("activeShot",fe===l),me.firstChild.checked=m.has(fe);Se("shotUp").disabled=!te.length||te[0]===0,Se("shotDown").disabled=!te.length||te.at(-1)===V-1,Se("renameShot").disabled=te.length!==1,Se("deleteShot").disabled=!te.length,Se("updateShot").disabled=l<0||m.size>0,Se("addShot").disabled=V>=64,Se("playShots").disabled=a.disabled=V<2,Se("prevShot").disabled=c<=0,Se("nextShot").disabled=c>=V-1,a.max=Math.max(1,V-1),a.value=c}function N(V){y(),v()[V]&&(m.clear(),l=V,c=V,Ss(v()[V].camera),P(),t(),o.children[V]?.scrollIntoView({block:"nearest"}))}function B(V){y(!0),m.delete(V)||m.add(V),P()}async function z(){let V=++x,te=v(),fe=n().doc;o.replaceChildren(),te.length||(o.textContent="Frame the drawing, then save your first view.");for(let[re,W]of te.entries()){let G=document.createElement("div"),$=document.createElement("input"),K=document.createElement("button"),oe=new Image,Fe=document.createElement("span"),it=document.createElement("small");$.type="checkbox",$.setAttribute("aria-label","Mark "+W.name),$.onchange=()=>B(re);let F=d.get(W.camera);F&&(oe.src=F),oe.alt="",Fe.textContent=W.name,it.textContent=W.camera.flat?"Ortho":Math.round(ah(W.camera))+" mm",K.append(oe,Fe,it),K.title=W.name,K.setAttribute("aria-label","Recall "+W.name);let qe,Ie;K.onpointerdown=()=>{Ie=!1,qe=setTimeout(()=>{Ie=!0,B(re)},480)},K.oncontextmenu=be=>be.preventDefault(),K.onpointercancel=K.onpointerup=K.onpointerleave=()=>clearTimeout(qe),K.onclick=()=>{Ie||(m.size?B(re):N(re)),Ie=!1},G.append($,K),o.append(G)}P(),o.children[l]?.scrollIntoView({block:"nearest"});let me=innerWidth/innerHeight;for(let[re,W]of te.entries())if(!d.has(W.camera)){if(await new Promise(requestAnimationFrame),V!==x)return;try{let G=await Ku({...fe,camera:W.camera},Math.round(160*Math.min(1,me)),Math.round(160/Math.max(1,me)));if(V!==x)return;d.set(W.camera,G),o.children[re].querySelector("img").src=G}catch{V===x&&(o.children[re].querySelector("img").alt="View")}}}function O(V,te){y(),m.clear(),l=te,c=Math.max(0,te),e(V),z()}Se("addShot").onclick=()=>{let V=v().slice(),te=l<0?V.length:l+1,fe=1;for(;V.some(me=>me.name==="View "+fe);)fe++;V.splice(te,0,{name:"View "+fe,camera:Hi()}),O(V,te)},Se("updateShot").onclick=()=>{let V=v().slice();confirm("Replace the camera in "+V[l].name+"?")&&(V[l]={...V[l],camera:Hi()},O(V,l))},Se("renameShot").onclick=()=>{let V=C()[0],te=v().slice(),fe=prompt("View name",te[V].name)?.trim().slice(0,64);fe&&(te[V]={...te[V],name:fe},O(te,l))},Se("deleteShot").onclick=()=>{let V=C();if(!confirm("Delete "+V.length+" saved view(s)?"))return;let te=v(),fe=te.filter((me,re)=>!V.includes(re));O(fe,fe.indexOf(te[l]))};function J(V){let te=v().slice(),fe=te[l],me=C(),re=m.size;for(let W of V>0?me.reverse():me)te.splice(W+V,0,te.splice(W,1)[0]);if(O(te,te.indexOf(fe)),re){for(let W of me)m.add(W+V);P()}}Se("shotUp").onclick=()=>J(-1),Se("shotDown").onclick=()=>J(1),Se("prevShot").onclick=()=>N(Math.ceil(c)-1),Se("nextShot").onclick=()=>N(Math.floor(c)+1);function ee(V){let te=v(),fe=Math.floor(V),me=te[fe].camera,re=te[fe+1]?.camera,W=V-fe,G=W*W*(3-2*W),$=(K,oe)=>K+(oe-K)*G;if(c=V,!re||W===0)Ss(me);else{let K=re.yaw-me.yaw;Ss({yaw:me.yaw+Math.atan2(Math.sin(K),Math.cos(K))*G,pitch:$(me.pitch,re.pitch),d:Math.exp($(Math.log(me.d),Math.log(re.d))),target:me.target.map((oe,Fe)=>$(oe,re.target[Fe])),focal:$(ah(me),ah(re)),flat:G<.5?me.flat:re.flat})}l=Math.round(c),P()}return a.oninput=()=>{y(),ee(+a.value)},a.onchange=t,Se("playShots").onclick=()=>{if(h)return y(!0);m.clear();let V=v().length-1;c>=V&&ee(0),h=!0,g=1,Se("playShots").textContent="Pause";let te=performance.now();function fe(me){if(!h)return;let re=qd(me-te,0,100);te=me;let W=c+g*re*Number(Se("shotSpeed").value)/1800;if(W>=V||W<0){let G=Se("repeatShots").value;if(G==="Once"){ee(W<0?0:V),y(!0);return}G==="Swing"?(g*=-1,W=W>=V?2*V-W:-W):(g=1,W=W>=V?W-V:0)}ee(W),p=requestAnimationFrame(fe)}p=requestAnimationFrame(fe)},{open:M,close:b,reset:A,lens:w,projection:S,pin:R,pause:y,resetProject(){b(),c=0,l=-1,u="Orbit"},get mode(){return f?"Pivot":u},get picking(){return f}}}var ol,xr,Re=null,se=n=>document.getElementById(n),Li=se("stage"),oi=se("menu"),Gt="pen",lh=!1,gr,ae,Gr=[],Bo=[],Zx,In,Jd=0,we=null,Yt=new Map,lt=null,pr=null,jx=0,yt=new Set,Kd="color",hh=()=>Gt==="drop"||Gt==="pixel"||Gt==="inject",Kn=Px({sampleColor(n,e){Kd=e,dn.close(),en.hide(),Lt(n),Le(n==="pixel"?"Drag to sample a visible pixel \xB7 Lift to use":"Sample active group ink or a reference board \xB7 Lift to use",0)},pen:()=>Lt("pen"),toast:Le,persist(n,e){ae={...ae,activeBrush:n,presets:e},$n()}}),mr=()=>Gt==="select"||Gt==="subtract",hn=[],kn=()=>ae?.models?.find(n=>n.mode==="trace")||ae?.images?.find(n=>n.mode==="trace"),$d=n=>n.map(e=>e.mode==="trace"?{...e,mode:"view"}:e),Qx=bx(ph,n=>{Gt==="drop"||Gt==="pixel"?Kn.sampled(n,Kd):Kn.color(n)},Le,()=>Gt==="drop"||Gt==="pixel"),jd=Cx({state:()=>({doc:ae,item:xr}),toast:Le,store(n,e){ae={...ae,environment:n},e&&$n()}}),dn=Ix({environment:jd,modelAction:np,imageAction:ph,state:()=>({doc:ae,selected:yt}),toast:Le,edit:Zt,activate(n){ae={...ae,...n},yr(),$n()},pick(n){Lt("select"),Wr(new Set(n))},saveGuide:oy,useGuide:n=>{if(kn())return tp();Zt({guide:n}),Lt("pen")},hideBrush:()=>Kn.hide()}),en=Ex(Le,()=>{dn.close(),Kn.hide()},q0),fn=Yx({state:()=>({doc:ae,name:gr,ink:hn,selected:yt}),save:$n,toast:Le,store(n){ae={...ae,shots:n},$n()},prepare(){dn.close(),en.hide(),Kn.hide(),ai.hidden=!0,Le("")}});for(let n of["openStage","brushes","color","size","alpha"])se(n).addEventListener("click",en.hide);se("reflect").onclick=()=>{let n=Od(yt,en.mask);if(!n.length)return Le("Selection lies on the mirror plane");Zt({strokes:ae.strokes.concat(n)},new Set(n))};var Yi=Xx({placement:()=>Re?.placement?.(),begin:()=>!we&&!lt&&mr()?Re?.liquid?Re.selection():yt:null,finish:n=>Re?.liquid?Re.transformed(n):Zt({strokes:ae.strokes.map(e=>n.get(e)||e)},new Set(n.values()))});function ll(n=yt){let e=mr();se("selection").hidden=!e,se("guideTools").hidden=Gt!=="guide",se("bend").disabled=!ae?.guide,se("surface").hidden=e,se("close").hidden=e||!ae?.guide&&!kn(),se("polarity").textContent=Gt==="subtract"?"Deselect":"Select",se("select").classList.toggle("on",e),se("editor").classList.toggle("selecting",e);for(let t of["clearPick","duplicate","removePick","reflect","liquify","restyle"])se(t).disabled=!n.size;Yi.show(e?n.size:0)}function Wr(n){yt=n,dn.refresh(),bn(hn,yt),ll()}se("restyle").onclick=()=>{!yt.size||Re||we||lt||(dn.close(),en.hide(),Kn.hide(),Le(""),Re=$0({selected:yt,ink:hn,presets:ae.presets,exit(n,e){Re=null,n.size?(Zt({strokes:ae.strokes.map(t=>n.get(t)||t)},e),Le("Style applied \xB7 Tap Clear to see true colors")):Wr(e)}}))};se("liquify").onclick=()=>{if(!yt.size||Re||we||lt)return;dn.close(),en.hide(),Le("");let n=ae.strokes.reduce((e,t)=>e+t.p.length/4,0);Re=j0({selected:yt,ink:hn,total:n,controls:Yi,exit(e,t){Re=null,t&&(yt=new Set,Lt("pen")),e?Zt({strokes:ae.strokes.map(i=>e.get(i)||i)}):yr()}})};se("pickAll").onclick=()=>Wr(new Set(hn));se("clearPick").onclick=()=>Wr(new Set);se("duplicate").onclick=()=>{if(!yt.size)return;let n=ae.strokes.filter(e=>yt.has(e)).map(e=>({...e,p:e.p.slice()}));Zt({strokes:ae.strokes.concat(n)},new Set(n)),Le(n.length+" copied in place \xB7 Drag Move to separate",2e3)};se("removePick").onclick=()=>{yt.size&&Zt({strokes:ae.strokes.filter(n=>!yt.has(n))})};function Le(n,e=2400){clearTimeout(Zx),se("toast").hidden=!n,se("toast").textContent=n,e&&(Zx=setTimeout(()=>Le("",0),e))}async function $n(){let n=++Jd;if(se("saved").textContent="Saving\u2026",!In)return se("saved").textContent="Session only",!1;try{return await Ux(In,xr,{...ae,camera:Hi()}),n===Jd&&(se("saved").textContent="Saved locally"),!0}catch(e){return se("saved").textContent="Save failed",Le(e.message+" Export a backup.",5e3),!1}}function yr(){if(hn=_s(ae),yt.size){let n=new Set(hn);yt=new Set([...yt].filter(e=>n.has(e)))}dn.refresh(),bn(hn,yt),Gi(kn()?null:ae.guide),Ja(ae.models),Za(ae.images),Qx(ae.images),se("surface").lastChild.textContent=kn()?.mesh?"Tracing model":kn()?"Tracing image":ae.guide?ae.guide.kind+" guide":"Add guide",se("close").hidden=!ae.guide,se("undo").disabled=!Gr.length,se("redo").disabled=!Bo.length,ll()}function Zt(n,e=new Set){Gr.push({doc:ae,selected:yt}),Gr.length>60&&Gr.shift(),yt=e,Bo=[],ae={...ae,...n},yr(),$n()}function ey(n,e){if(!n.length||we||Re)return;e.push({doc:ae,selected:yt}),dn.clear();let t=n.pop(),i=ae.shots,r=ae.environment;ae=ae.activeBrush?{...t.doc,activeBrush:ae.activeBrush,...ae.presets?{presets:ae.presets}:{}}:t.doc,i&&(ae={...ae,shots:i}),r&&(ae={...ae,environment:r}),yt=mr()?t.selected:new Set,yr(),$n()}async function Rw(n){let[e,t]=await Promise.all([Vr(In,"library",n),Vr(In,"docs",n)]);if(!e||!t)throw Error("Project unavailable. Refresh the library.");fh(e,t)}function fh(n,e){fn.resetProject(),Hr=pr=null,cl(),Jd++,yt=new Set,xr=n,gr=n.name,Gr=[],Bo=[],dn.close(),en.reset(),ae=y0(e),Kn.init(e),se("library").hidden=!0,se("editor").hidden=!1,$a(e.environment),Ss(e.camera),se("name").textContent=gr,Lt("pen"),yr(),se("saved").textContent=In?"Saved locally":"Session only",In&&localStorage.setItem("arcline-active",gr),Le(gr==="Cloud Racer"?"Drag to orbit \xB7 Pinch to zoom":"Draw with your pen \xB7 One finger orbits",3e3)}async function ty(){!In||we||await $n()&&(dn.close(),hn=[],ae=null,gr=null,Gr=[],Bo=[],yt=new Set,$a(),bn([]),Gi(null),Za(),Ja(),Qx(),ol.show())}se("backHome").onclick=ty;function Fo(n,e){let t=(typeof n=="string"?se(n):n).getBoundingClientRect();oi.replaceChildren();for(let[i,r]of e){let s=document.createElement("button");s.textContent=i,s.classList.toggle("danger",i==="Delete"),s.onclick=()=>{oi.hidden=!0,r()},oi.append(s)}oi.hidden=!1,oi.style.left=Math.max(6,Math.min(innerWidth-oi.offsetWidth-6,t.left))+"px",oi.style.top=Math.max(4,Math.min(innerHeight-oi.offsetHeight-4,t.top<innerHeight/2?t.bottom+10:t.top-oi.offsetHeight-10))+"px",oi.scrollTop=0}document.addEventListener("pointerdown",n=>{if(Yi.busy()||we&&n.target!==Li){n.preventDefault(),n.stopPropagation();return}oi.contains(n.target)||(oi.hidden=!0)},!0);se("files").onclick=()=>Fo("files",[["Project library",ty],["\uFF0B New sketch",Qd],["Export image",()=>_x(ae,gr,Le)],["Export 3D model",()=>Mx(ae,gr,Le)],["Export project",Iw],["Import project",()=>se("backup").click()]]);function Iw(){try{sh(gr,{...ae,camera:Hi()}),Le("Download requested \xB7 Check Downloads for your .arcline.json file")}catch(n){Le(n.message,5e3)}}se("backup").onchange=async n=>{let e=n.target.files[0];if(n.target.value="",!!e){if(!In){Le("Device storage unavailable. Enable storage to import.",5e3);return}try{let{name:t,data:i}=await Hx(e),r=await Hd(In,t,i,ol.folder());fh(r,i),Le("Imported as "+r.name,3500)}catch(t){Le(t.message,5e3)}}};async function Qd(){try{let n="Sketch "+new Date().toLocaleTimeString("en-GB"),e=Hi();Ka();let t={strokes:[],guide:Qu("Plane"),camera:Hi()};Ss(e);let i=In?await Hd(In,n,t,ol.folder()):{name:n};fh(i,t)}catch(n){Le(n.message,5e3)}}se("add").onclick=Qd;se("undo").onclick=()=>Re?.liquid?Re.step(!1):ey(Gr,Bo);se("redo").onclick=()=>Re?.liquid?Re.step(!0):ey(Bo,Gr);var ai=se("eraseCursor"),qi=se("eraseSize"),Xi=!1;try{let n=Number(localStorage.getItem("arcline-eraser"));n>=2&&n<=160&&(qi.value=n)}catch{}function ep(n,e){ai.style.left=n+"px",ai.style.top=e+"px",ai.hidden=!1}function dh(){let n=Gt==="erase";ai.hidden=!0,ai.style.width=ai.style.height=qi.value+"px",ai.classList.toggle("whole",Xi),se("editor").classList.toggle("erasing",n),se("eraseTools").hidden=!n,se("eraseValue").textContent=qi.value+" px",se("erase").lastChild.textContent=n&&Xi?"Vacuum":"Erase",se("eraseTip").textContent=Xi?"Remove entire strokes on contact.":"Cut through the center of a stroke.";for(let e of["partial","vacuum"]){let t=e==="vacuum"===Xi;se(e).classList.toggle("on",t),se(e).setAttribute("aria-pressed",String(t))}}qi.oninput=()=>{dh(),ep(innerWidth/2,innerHeight/2);try{localStorage.setItem("arcline-eraser",qi.value)}catch{}};qi.onchange=qi.onpointerup=qi.onblur=()=>{ai.hidden=!0};se("partial").onclick=()=>{Xi=!1,dh()};se("vacuum").onclick=()=>{Xi=!0,dh()};Li.onpointerleave=()=>{ai.hidden=!0,Re?.hide?.()};function Lt(n){if(n==="guide"&&kn())return tp();if(dn.clear(),!Re){n!=="pen"&&Kn.hide(),se("inject").classList.toggle("on",n==="inject"),se("color").classList.toggle("on",n==="drop"||n==="pixel"),!["select","subtract"].includes(n)&&yt.size&&Wr(new Set),Gt=n;for(let e of["pen","guide","erase"])se(e).classList.toggle("on",e===n);ll(),n==="erase"?en.hide():Xi=!1,dh(),Li.style.cursor=n==="erase"?"none":hh()?"copy":"crosshair",n==="guide"?Le("Trace a profile to make a curved sheet",0):Le("")}}for(let n of["pen","erase","guide"])se(n).onclick=()=>{n==="pen"&&Gt==="pen"?en.toggleCorrection():(n==="erase"&&(Xi=Gt==="erase"&&!Xi),Lt(n))};se("select").onclick=()=>{Lt(Gt==="select"?"subtract":"select"),Le(Gt==="select"?"Sweep across strokes to add \xB7 Tap Select again to subtract":"Sweep across strokes to remove",1900)};function tp(){Le("Tap \xD7 to stop tracing before making a guide.")}function ny(n,e){return f0(n,de.target,Qt(),e)}function ch(n,e){let t=e.mode==="trace"?$d(ae.models||[]):(ae.models||[]).slice();t[n]=e,Zt({models:t,...e.mode==="trace"&&ae.images?{images:$d(ae.images)}:{}})}function iy(n,e){dn.close(),en.hide(),Kn.hide(),Lt("pen"),Gi(null),Re=pd(e,n,ae.models||[],Yi,Ja,ny,t=>{Re=null,t?(ch(n,t),Le("Trace the model with your pen \xB7 Orbit to reach other faces")):yr()},Le)}function np(n,e,t){if(Re||we||!ae)return;let i=ae.models||[],r=i[e];if(n==="import"){if(i.length>=Ou)return Le("Up to four models per sketch.");se("meshFile").click();return}if(r){if(n==="place")return iy(e,r);if(n==="preview")return Ja(i.map((s,o)=>e===o?{...s,opacity:t}:s));if(n==="delete"){confirm("Remove "+r.name+"? Traced strokes will stay.")&&Zt({models:i.filter((s,o)=>e!==o)});return}if(n==="rename"){let s=prompt("Model name",r.name)?.trim().slice(0,80);s&&ch(e,{...r,name:s});return}if(n==="opacity")return ch(e,{...r,opacity:t});Lt("pen"),ch(e,{...r,mode:n}),n==="trace"&&dn.close()}}se("meshFile").onchange=async n=>{let e=n.target.files[0],t=xr,i=ae?.models,r=i||[];if(n.target.value="",!(!e||!ae))try{Le("Preparing mesh\u2026",0);let s=await h0(e,dd-r.reduce((o,a)=>o+a.mesh.faces,0));if(t!==xr||!ae)return;if(Re||we||r.length>=Ou||ae.models!==i)return Le("Finish the current action and try importing again.");iy(r.length,{...s,matrix:ny(s)})}catch(s){Le(s.message,4500)}};function ip(n){return d0(n,Ci(),de.target,Qt())}function uh(n,e){let t=(ae.images||[]).map(i=>i.mode===e.mode&&["trace","board"].includes(e.mode)?{...i,mode:"view"}:i);t[n]=e,Zt({images:t,...e.mode==="trace"&&ae.models?{models:$d(ae.models)}:{}})}function ry(n,e){dn.close(),en.hide(),Kn.hide(),Lt("pen"),Gi(null),Re=pd(e,n,ae.images||[],Yi,Za,ip,t=>{Re=null,t?(uh(n,t),Le(t.mode==="board"?"Drag the board handle to move \xB7 Pinch to zoom":"Trace inside the blue border \xB7 \xD7 stops tracing")):yr()})}function ph(n,e,t){if(Re||we||!ae)return;let i=ae.images||[],r=i[e];if(n==="import"){if(i.length>=2)return Le("Two images per sketch \xB7 Remove a reference to add another");se("photoFile").click();return}if(r){if(n==="place"){ry(e,{...r,mode:"trace",matrix:r.mode==="board"?ip(r):r.matrix});return}if(n==="preview"){r.mode==="board"?se("boardPhoto").style.opacity=t/100:Za(i.map((s,o)=>e===o?{...s,opacity:t}:s));return}if(n==="delete"){confirm("Remove "+r.name+"? Traced strokes will stay.")&&Zt({images:i.filter((s,o)=>e!==o)});return}if(n==="rename"){let s=prompt("Image name",r.name)?.trim().slice(0,80);s&&uh(e,{...r,name:s});return}if(n==="opacity"){uh(e,{...r,opacity:t});return}Lt("pen"),uh(e,{...r,mode:n}),(n==="trace"||n==="board")&&dn.close()}}se("photoFile").onchange=async n=>{let e=n.target.files[0],t=xr;if(n.target.value="",!!e)try{Le("Preparing reference\u2026",0);let i=await zu(e);if(!ae||t!==xr)return;let r=ae.images?.length||0;if(Re||we||r>=2)return Le("Finish the current action and try importing again.");ry(r,{...i,matrix:ip(i)})}catch(i){Le(i.message,4500)}};function al(n){if(!(Re||we)){if(kn())return tp();if(n==="Bend"&&!ae.guide){Le("Add a guide before bending.");return}if(n==="Loft"&&hn.length<2){Le("Draw at least two strokes before lofting.");return}en.hide(),dn.close(),Lt("guide"),Le("");try{Re=qx(n,{...ae,strokes:hn},Yi,e=>{Re=null,Lt("pen"),e?Zt({guide:e}):yr()},Le)}catch(e){Lt("pen"),yr(),Le(e.message)}}}var sy=Hu.map(n=>[n,()=>al(n)]);function oy(){let n=ae.surfaces||[];if(n.length>=12){Le("Remove a saved guide first. Each sketch holds 12.");return}Zt({surfaces:[...n,ae.guide],guide:null}),Lt("pen"),Le("Guide saved \xB7 Find it under Add guide")}function Pw(){Fo("surface",ae.surfaces.map((n,e)=>[String(e+1)+" \xB7 "+n.kind,()=>{Fo("surface",[["Use "+n.kind+" guide",()=>{Zt({guide:n}),Lt("pen")}],["Remove saved guide",()=>{Zt({surfaces:ae.surfaces.filter((t,i)=>i!==e)}),Le("Removed \xB7 Undo to restore")}]])}]))}se("bend").onclick=()=>al("Bend");se("loft").onclick=()=>al("Loft");se("shapes").onclick=()=>Fo("shapes",sy);se("surface").onclick=()=>kn()?dn.resources():Fo("surface",[["Import image",()=>ph("import")],["Import model",()=>np("import")],...ae.guide?[["Save guide",oy]]:[],...ae.surfaces?.length?[["Saved guides ("+ae.surfaces.length+")",Pw]]:[],["View-facing plane",()=>Lw("Plane")],["Draw a curved guide",()=>Lt("guide")],["Bend",()=>al("Bend")],["Loft",()=>al("Loft")],...sy,["Free ink at view depth",ay]]);function Lw(n){Zt({guide:Qu(n)}),Lt("pen")}function ay(){ae.guide&&Zt({guide:null}),Lt("pen"),Le("Free ink \xB7 strokes land at orbit depth")}se("close").onclick=()=>kn()?.mesh?np("view",ae.models.indexOf(kn())):kn()?ph("view",ae.images.indexOf(kn())):ay();se("home").onclick=fn.reset;se("axis").onclick=()=>{wd(),$n()};se("grid").onclick=jd.grid;se("grid").classList.add("on");se("projection").onclick=()=>fn.projection();se("finger").onclick=()=>{se("finger").classList.toggle("on",lh=!lh),Le(lh?"Finger ink on \xB7 Two fingers pan and zoom":"One finger orbits")};se("inject").onclick=()=>{let n=Gt!=="inject";Lt(n?"inject":"pen"),n&&Le("Drag over active group ink to sample its brush",0)};se("info").onclick=()=>se("intro").showModal();se("dismiss").onclick=()=>se("intro").close();function cl(){Yr(),Yi.cancel(),Re?.abort?.(),ai.hidden=!0,we=null,lt=null,Yt.clear(),Re?.liquid||Vi([]),ae&&!Re&&(bn(hn,yt),ll())}function rp(n){let e=n.clientX,t=n.clientY,i=we;if(i.liquid){Re.move(e,t);return}if(i.frame){if(i.tool==="pixel"){let o=i.frame.getContext("2d").getImageData(e,t,1,1).data;i.source={color:"#"+Array.from(o.slice(0,3),a=>a.toString(16).padStart(2,"0")).join("")}}else i.source=i.inject(e,t);let s=i.source?.stroke?.brush;pl(e,t,i.frame,e,t,i.source?.color,i.source?i.tool==="inject"&&s?s.profile+" \xB7 "+s.width+" px \xB7 "+s.opacity+"% \xB7 "+s.pressure+" pressure \xB7 "+s.material:i.tool==="pixel"?"Canvas pixel":i.tool==="inject"?"Round \xB7 Legacy ink":"Ink color":"Active group only");return}if(i.rails){let s=i.prev||{x:e,y:t},o=Math.max(1,Math.ceil(Math.hypot(e-s.x,t-s.y)/6));for(let a=1;a<=o;a++){let l=i.rails(s.x+(e-s.x)*a/o,s.y+(t-s.y)*a/o);l&&i.hits.add(l)}i.prev={x:e,y:t};return}if(i.pick){let s=i.prev?Math.max(1,Math.ceil(Math.hypot(e-i.prev.x,t-i.prev.y)/6)):1;for(let o=1;o<=s;o++){let a=i.pick(e+((i.prev?.x??e)-e)*(1-o/s),t+((i.prev?.y??t)-t)*(1-o/s));a&&i.working.has(a)!==(i.tool==="select")&&(i.tool==="select"?i.working.add(a):i.working.delete(a),i.dirty=!0)}i.prev={x:e,y:t};return}if(i.erase){ep(e,t),i.erase.sweep(e,t)&&(i.dirty=!0);return}let r={x:e,y:t,pressure:n.pointerType==="pen"?n.pressure:0};en.correct&&(Ax(i,r,s=>{we===i&&(Le(s==="Circle"?"Drag for radius":s==="Line"?"Move the endpoint":"Drag to bend the arc"),op())}),i.lock)||(i.filtered=ih(i.filtered,i.raw,r,en.smooth),i.raw=r,sp(i,i.filtered))}function sp(n,e){if(n.tool==="pen"&&kn()?.mesh){let t=n.screen;if(n.screen=e,t){let i=Math.ceil(Math.hypot(e.x-t.x,e.y-t.y)/2);for(let r=1;r<i;r++){let s=r/i;Yd(n,{x:t.x+(e.x-t.x)*s,y:t.y+(e.y-t.y)*s,pressure:t.pressure+(e.pressure-t.pressure)*s},!0)}}Yd(n,e,!0)}else Yd(n,e,!1)}function Yd(n,{x:e,y:t,pressure:i},r){let s=n.tool==="guide"?Ya(e,t):ju(e,t);if(!s){n.last=null;return}let o=Qt();n.last&&n.last.distanceTo(s)<o*(n.tool==="guide"?4:1.15)||((!n.last||n.tool!=="guide"&&n.last.distanceTo(s)>o*(r?10:100))&&(n.part=n.tool==="guide"?{color:"#1595bf",p:[]}:pu(Kn.get(),Ci().getWorldDirection(s.clone()).negate().toArray()),n.lines.push(n.part)),n.last=s,n.tool==="guide"?n.part.p.push(...s.toArray(),o*1.5):mu(n.part,s.toArray(),o,i))}function ly(n){let e=Tx(n.path,n.lock,n.tip);if(!e)return;let t={tool:n.tool,lines:[]};for(let i of e)sp(t,i);return t.lines}function cy(n){return en.mask?n.concat(Od(n,en.mask)):n}var Zd=!1;function op(){Zd||(Zd=!0,requestAnimationFrame(()=>{Zd=!1,Dw()}))}function Dw(){if(we){if(we.liquid){Re.preview();return}if(we.pick){we.dirty&&(I0(hn,we.working),ll(we.working),we.dirty=!1);return}if(we.erase)we.dirty&&(bn(we.erase.result(hn)),we.dirty=!1);else{let n=(we.lock?ly(we):we.lines).filter(e=>e.p.length>=8);Vi(we.tool==="pen"?cy(n):n)}}}function Uw(){let n=we;if(we=null,n.liquid){Re.finish();return}if(Vi([]),clearTimeout(n.timer),n.raw&&en.smooth&&!n.lock&&sp(n,n.raw),n.path&&(n.lines=ly(n)??n.lines),n.frame){Yr(),n.source?n.tool==="inject"?Kn.sample(n.source.stroke):Kn.sampled(n.source.color,Kd):Le("No ink here \xB7 Try another stroke in the active group");return}if(n.rails){Re.add(n.hits);return}if(n.pick){Wr(n.working);return}if(n.erase){ai.hidden=!0,n.erase.changed&&Zt({strokes:n.erase.result(ae.strokes)});return}if(n.tool==="guide"){let e=n.lines[0]?.p||[],t=[];for(let s=0;s<e.length;s+=4)t.push(e.slice(s,s+3));if(Re?.isBend){Re.trace(t);return}if(t.length<2){Le("Trace a longer profile");return}Zt({guide:Qu("Curve",t)}),Lt("pen");let i=t[0],r=t.at(-1);Td(-105,Math.abs(i[1]-r[1])<.45?85:35),$n(),Le("Guide ready \xB7 Draw on the blue sheet");return}if(!n.lines.length){Le(kn()?.mesh?"Draw on a model face":kn()?"Trace inside the image border":"Outside the guide \xB7 Draw on the blue area");return}for(let{p:e,flow:t,tone:i}of n.lines)e.length===4&&(e.push(e[0]+e[3]*.1,e[1],e[2],e[3]),t&&t.push(t[0]),i&&i.push(i[0]));for(let e of n.lines)e.group=ae.activeGroup;Zt({strokes:ae.strokes.concat(cy(n.lines))})}function uy(){let[n,e]=Yt.values();return{x:(n.x+e.x)/2,y:(n.y+e.y)/2,len:Math.max(1,Math.hypot(n.x-e.x,n.y-e.y))}}var Hr=null,Jx;function hy(){let n=0,e=0;for(let t of Yt.values())n+=t.x,e+=t.y;return{x:n/Yt.size,y:e/Yt.size}}function $x(n,e,t,i){let r=lt={x:n,y:e,id:t,tx:n,ty:e,lens:Do(),mode:fn.open()?fn.mode:"Orbit",start:i?performance.now():void 0};i&&!Re&&r.mode==="Orbit"&&setTimeout(()=>{lt!==r||r.moved||Yt.size!==1||(r.held=!0,pr=null,fn.pin(n,e))},520)}Li.oncontextmenu=n=>n.preventDefault();Li.onpointerdown=n=>{let e=n.clientX,t=n.clientY,i=n.pointerId;if(!(!we&&!lt&&jd.sample(e,t))){if(fn.pause(!0),Li.setPointerCapture(i),n.pointerType==="touch"){if(we?.type==="pen"||performance.now()<jx)return;if(ai.hidden=!0,Re?.hide?.(),Yt.set(i,{x:e,y:t}),Yt.size>=2){we?.type==="touch"&&(Yr(),we.liquid?Re.abort():(Vi([]),Re||Wr(yt)),we=null),lt?.blocked||lt?.triple?lt={blocked:!0}:Yt.size===3&&!Re?lt={triple:!0,start:performance.now(),...hy(),lens:Do()}:lt=Yt.size===2?{pair:uy()}:{blocked:!0},pr=null;return}if(!lh&&!hh()||Re?.solid||Re?.styling||fn.open())return $x(e,t,i,!0)}else if(n.pointerType==="pen")(we||lt)&&cl(),Yt.clear();else if(n.button!==0||n.shiftKey){lt={x:e,y:t,id:i,pan:n.button===1};return}if(!we){if(fn.open()||Re?.styling)return $x(e,t,i,!1);if(Re?.solid){lt={x:e,y:t,id:i};return}if(Re?.liquid){we={type:n.pointerType,id:i,liquid:!0},Re.begin(e,t);return}if(we={type:n.pointerType,id:i,tool:!Re&&n.button===5?"erase":Gt,lines:[]},we.tool==="erase"&&(we.erase=G0(hn,+qi.value/2,Xi)),we.tool==="pen"&&!Co(ae,ae.groups.find(r=>r.id===ae.activeGroup))){we=null,Le("Active group hidden \xB7 Show it in Stage before drawing");return}hh()&&we.tool===Gt&&(we.frame=L0(),Gt!=="pixel"&&(we.inject=Qa(hn.filter(r=>r.group===ae.activeGroup),!0,"sample"))),Re?.isLoft&&(we.rails=Qa(hn,!0),we.hits=new Set),mr()&&we.tool!=="erase"&&(we.pick=Qa(hn),we.working=new Set(yt)),rp(n),op()}}};Li.onpointermove=n=>{let e=n.pointerId,t=n.clientX,i=n.clientY;if(!we&&!lt&&Re?.liquid&&n.pointerType!=="touch"&&Re.cursorAt(t,i),!fn.open()&&!we&&!lt&&Gt==="erase"&&n.pointerType!=="touch"&&ep(t,i),we?.id===e){Yt.has(e)&&Yt.set(e,{x:t,y:i});let r=n.getCoalescedEvents?.();for(let s of r?.length?r:[n])rp(s);op();return}if(Yt.has(e)){if(Yt.set(e,{x:t,y:i}),lt?.triple&&Yt.size===3){let r=lt,s=hy();Math.hypot(s.x-r.x,s.y-r.y)>8&&(r.moved=!0),r.moved&&(fn.lens(r.lens*Math.exp((s.y-r.y)*.01)),fn.open()||Le(de.focal+" mm",700));return}if(Yt.size===2&&lt?.pair){let r=lt.pair,s=uy();ja(r.x,r.y,s.x,s.y,r.len/s.len),lt.pair=s;return}}if(lt?.id===e){let r=lt;if(r.held||r.mode==="Pivot"||!r.moved&&r.start!==void 0&&Math.hypot(t-r.tx,i-r.ty)<5)return;r.moved=!0,r.pan||r.mode==="Pan"?ja(r.x,r.y,t,i,1):r.mode==="Zoom"?ja(r.tx,r.ty,r.tx,r.ty,Math.exp((i-r.y)*.01)):r.mode==="Lens"?fn.lens(r.lens*Math.exp((i-r.ty)*.01)):Td(t-r.x,i-r.y),r.x=t,r.y=i}};Li.onpointerup=n=>{let e=n.pointerId;if(Yt.delete(e)&&(lt?.triple||lt?.blocked)){if(!Yt.size){let t=lt,i=performance.now();lt=null,t.triple&&!t.moved&&i-t.start<350?Hr&&i-Hr.time<450&&Math.hypot(t.x-Hr.x,t.y-Hr.y)<80?(fn.projection(),Hr=null):Hr={...t,time:i}:(Hr=null,$n())}return}if(we?.id===e&&(we.type==="pen"&&(jx=performance.now()+120),(we.frame||we.pick||we.rails||we.erase||we.liquid)&&rp(n),we.lock&&(we.tip={x:n.clientX,y:n.clientY,pressure:we.tip.pressure}),Uw()),lt?.id===e){let t=lt,i=performance.now();t.mode==="Pivot"?fn.pin(t.tx,t.ty):t.mode==="Orbit"&&!t.moved&&!t.held&&i-t.start<300&&(pr&&i-pr.time<320&&Math.hypot(t.x-pr.x,t.y-pr.y)<30?(wd(),pr=null):pr={x:t.x,y:t.y,time:i}),!t.held&&t.mode!=="Pivot"&&$n(),lt=null}lt?.pair&&Yt.size<2&&(lt=null,$n())};Li.onlostpointercapture=Li.onpointercancel=n=>{(we?.id===n.pointerId||lt?.id===n.pointerId||Yt.has(n.pointerId))&&cl()};Li.onwheel=n=>{if(n.preventDefault(),!we&&!Yi.busy()){fn.pause(),ja(n.clientX,n.clientY,n.clientX,n.clientY,Math.exp(n.deltaY*.001));let e=xr;clearTimeout(Jx),Jx=setTimeout(()=>{ae&&xr===e&&$n()},180)}};window.addEventListener("blur",cl);window.addEventListener("resize",()=>{oi.hidden=!0,cl()});window.onkeydown=n=>{if(Re?.styling){n.key==="Escape"?Re.cancel():(n.metaKey||n.ctrlKey)&&n.key.toLowerCase()==="z"&&n.target.tagName!=="INPUT"&&(n.preventDefault(),Re.step(n.shiftKey));return}if(!ae||se("intro").open||se("imageExport").open||se("modelExport").open||we||n.target.tagName==="INPUT"&&n.target!==qi&&!Re?.liquid)return;let e=n.key.toLowerCase();if(fn.open()){e==="escape"?fn.close():!se("shots").hidden&&n.target.tagName!=="SELECT"&&["arrowleft","arrowright"].includes(e)&&(n.preventDefault(),se(e==="arrowleft"?"prevShot":"nextShot").click());return}if(Yi.busy()){e==="escape"&&Yi.cancel();return}if(e==="escape"&&!se("stagePanel").hidden){dn.close();return}if(e==="escape"&&(!se("studio").hidden||hh())){Kn.hide(),Lt("pen");return}if(Re?.liquid){e==="escape"?Re.cancel():(n.metaKey||n.ctrlKey)&&e==="z"?(n.preventDefault(),Re.step(n.shiftKey)):e==="enter"&&!["BUTTON","SELECT"].includes(n.target.tagName)&&Re.apply();return}if(Re){e==="escape"?Re.cancel():e==="Enter"&&n.target.tagName!=="BUTTON"&&se("doneGuide").click();return}if(e==="escape"&&!se("assistPanel").hidden){en.hide();return}if(e==="x"&&n.shiftKey&&!n.ctrlKey&&!n.metaKey){n.preventDefault(),en.toggleMirror();return}if(mr()&&n.altKey&&n.shiftKey&&e==="d"){n.preventDefault(),en.mask&&se("reflect").click();return}if(mr()&&e==="escape"){Wr(new Set);return}if(mr()&&e==="a"&&(n.ctrlKey||n.metaKey)){n.preventDefault(),se("pickAll").click();return}if(mr()&&e==="d"&&n.shiftKey){n.preventDefault(),se("duplicate").click();return}if(mr()&&(e==="delete"||e==="backspace")){n.preventDefault(),se("removePick").click();return}if(!n.ctrlKey&&!n.metaKey&&(e==="w"||e==="v")){se("select").click();return}(n.metaKey||n.ctrlKey)&&e==="z"?(n.preventDefault(),se(n.shiftKey?"redo":"undo").click()):!n.ctrlKey&&!n.metaKey&&["p","e","g"].includes(e)&&(e==="e"?se("erase").click():Lt(e==="p"?"pen":"guide"))};Ka(!0);var Kx={strokes:Wx(),guide:null,camera:Hi()};try{In=await Lx(Kx,()=>Le("Close other Arcline tabs to finish the library upgrade.",0)),In.onversionchange=()=>{In.close(),Le("Reload Arcline to update the library.",0)},ol=Gx(In,{open:Rw,start:Qd,toast:Le,popup:Fo}),ol.show()}catch(n){console.error(n),In=null,fh({name:"Cloud Racer"},Kx),Le("Storage unavailable \xB7 Session only",0)}var sl=se("offline");sl.textContent="Offline mode unavailable. Use HTTPS in a supported browser.";"serviceWorker"in navigator&&isSecureContext&&(sl.textContent="Preparing offline files\u2026",navigator.serviceWorker.register("./sw.js").then(async n=>{let e=n.installing;e&&e.addEventListener("statechange",()=>{e.state==="redundant"&&!n.active&&(sl.textContent="Offline setup failed. Reopen online and try again.")}),await navigator.serviceWorker.ready,sl.textContent="Ready offline \xB7 Sketches stay on this device. Clearing site data removes them."}).catch(()=>{sl.textContent="Offline setup failed. Reopen online and try again."}));
/*!
fflate 0.8.2 — MIT License
Copyright (c) 2023 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.2
  *)
*/
