var Rs=n=>document.getElementById(n),ml=n=>Math.max(0,Math.min(1,n));function Tp(n,e=0){let[t,i,r]=n.slice(1).match(/../g).map(l=>parseInt(l,16)/255),s=Math.max(t,i,r),o=s-Math.min(t,i,r);return[o?((s===t?(i-r)/o:s===i?(r-t)/o+2:(t-i)/o+4)*60+360)%360:e,s?o/s:0,s]}function Th(n,e,t){return"#"+[5,3,1].map(i=>{let r=(i+n/60)%6;return Math.round(255*t*(1-e*Math.max(0,Math.min(r,4-r,1)))).toString(16).padStart(2,"0")}).join("")}function gl(n,e){let t=0,i=0,r=1,s=null,o,a=n.getContext("2d"),l=(g,x,m)=>{a.beginPath(),a.arc(g,x,m,0,Math.PI*2)},c=(g,x)=>{l(g,x,7),a.lineWidth=4,a.strokeStyle="#17273f",a.stroke(),a.lineWidth=2,a.strokeStyle="#fff",a.stroke()};function u(){a.setTransform(2,0,0,2,256,256),a.clearRect(-128,-128,256,256);let g=a.createConicGradient(-Math.PI/2,0,0);for(let v=0;v<=6;v++)g.addColorStop(v/6,"hsl("+v*60+" 100% 50%)");l(0,0,110),a.lineWidth=26,a.strokeStyle=g,a.stroke();let x=a.createLinearGradient(-64,0,64,0),m=a.createLinearGradient(0,-64,0,64);x.addColorStop(0,"white"),x.addColorStop(1,Th(t,1,1)),m.addColorStop(0,"transparent"),m.addColorStop(1,"black");for(let v of[x,m])a.fillStyle=v,a.fillRect(-64,-64,128,128);let d=t*Math.PI/180;c(110*Math.sin(d),-110*Math.cos(d)),c(i*128-64,64-r*128)}function h(g){o=Th(t,i,r),u(),e(o,g)}function f(g){let x=n.getBoundingClientRect();return[(g.clientX-x.left)*256/x.width-128,(g.clientY-x.top)*256/x.height-128]}function p(g,x=!1){if(g.pointerId!==s?.id)return;let[m,d]=f(g);s.ring?t=(Math.atan2(m,-d)*180/Math.PI+360)%360:(i=ml(m/128+.5),r=ml(.5-d/128)),h(x)}return n.onpointerdown=g=>{if(s||g.button)return;let[x,m]=f(g),d=Math.hypot(x,m)>92;!d&&Math.max(Math.abs(x),Math.abs(m))>70||(n.setPointerCapture(g.pointerId),s={id:g.pointerId,ring:d,start:[t,i,r]},p(g))},n.onpointermove=g=>p(g),n.onpointerup=g=>{g.pointerId===s?.id&&(p(g,!0),s=null)},n.onlostpointercapture=n.onpointercancel=g=>{s?.id===g.pointerId&&([t,i,r]=s.start,s=null,h(!0))},g=>{!g||o===g||(o=g,[t,i,r]=Tp(g,t),u())}}function Ap(n,e,t,i){let r;n.oncontextmenu=s=>s.preventDefault(),n.onpointerdown=s=>{if(s.button||r)return;n.setPointerCapture(s.pointerId);let[o,a,l]=Tp(e());r={id:s.pointerId,h:o,s:a,v:l,x:s.clientX,y:s.clientY,original:e(),start:performance.now()}},n.onpointermove=s=>{if(s.pointerId!==r?.id)return;let{h:o,s:a,v:l,x:c,y:u,start:h}=r;performance.now()-h<300||Math.hypot(s.clientX-c,s.clientY-u)<3&&!r.color||(r.color=Th(o,ml(a+(s.clientX-c)/150),ml(l+(u-s.clientY)/150)),t(r.color,!1))},n.onpointerup=s=>{if(s.pointerId!==r?.id)return;let o=r.color;r=null,o?t(o,!0):i()},n.onlostpointercapture=n.onpointercancel=s=>{if(r?.id===s.pointerId){let o=r.original;r=null,t(o,!1)}},n.onclick=s=>{s.detail||i()}}function xl(n,e,t,i,r,s,o=""){let a=Rs("sampleLens"),l=Rs("lensZoom"),c=l.getContext("2d");a.hidden=!1,a.style.left=Math.max(4,Math.min(innerWidth-a.offsetWidth-4,n-a.offsetWidth/2))+"px",a.style.top=(e>a.offsetHeight+35?e-a.offsetHeight-28:e+32)+"px",c.clearRect(0,0,180,180),c.imageSmoothingEnabled=!1,c.drawImage(t,Math.floor(i)-11,Math.floor(r)-11,23,23,0,0,180,180),c.lineWidth=5,c.strokeStyle="#142332",c.strokeRect(85,85,10,10),c.lineWidth=2,c.strokeStyle="white",c.strokeRect(85,85,10,10),Rs("sampleChip").style.background=s||"transparent",Rs("sampleHex").textContent=s?.toUpperCase()||"No ink",Rs("sampleDetails").textContent=o}function Zr(){Rs("sampleLens").hidden=!0}var om=0,pf=1,am=2;var mf=1,lm=2,Vi=3,Xn=0,Mn=1,Ht=2,or=0,ns=1,gf=2,xf=3,yf=4,xc=5,Cr=100,cm=101,um=102,hm=103,fm=104,yc=200,dm=201,pm=202,mm=203,Zl=204,Zs=205,gm=206,xm=207,ym=208,vm=209,_m=210,Mm=211,bm=212,Sm=213,wm=214,vc=0,_c=1,Mc=2,is=3,bc=4,Sc=5,wc=6,Tc=7,Ac=0,Tm=1,Am=2,ar=0,Em=1,Cm=2,Rm=3,Im=4,Pm=5,Lm=6,Dm=7;var vf=300,ls=301,cs=302,Ec=303,Cc=304,Ma=306,Jl=1e3,Er=1001,$l=1002,qn=1003,Um=1004;var ba=1005;var Ei=1006,Rc=1007;var Fr=1008;var Pi=1009,_f=1010,Mf=1011,ao=1012,Ic=1013,lr=1014,xi=1015,lo=1016,Pc=1017,Lc=1018,co=1020,bf=35902,Sf=35899,wf=1021,Tf=1022,Yn=1023,Js=1026,uo=1027,Af=1028,Sa=1029,Ef=1030,Dc=1031;var Uc=1033,wa=33776,Ta=33777,Aa=33778,Ea=33779,Nc=35840,Fc=35841,Bc=35842,Oc=35843,kc=36196,zc=37492,Vc=37496,Hc=37808,Gc=37809,Wc=37810,Xc=37811,qc=37812,Yc=37813,Zc=37814,Jc=37815,$c=37816,Kc=37817,jc=37818,Qc=37819,eu=37820,tu=37821,nu=36492,iu=36494,ru=36495,su=36283,ou=36284,au=36285,lu=36286;var Zo=2300,Kl=2301,Yl=2302,ef=2400,tf=2401,nf=2402;var Nm=3200,Fm=3201;var Cf=0,Bm=1,cr="",Qt="srgb",rs="srgb-linear",Jo="linear",vt="srgb";var ts=7680;var rf=519,Om=512,km=513,zm=514,Rf=515,Vm=516,Hm=517,Gm=518,Wm=519,sf=35044;var If="300 es",gi=2e3,$o=2001;var rr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ep=1234567,Xs=Math.PI/180,$s=180/Math.PI;function ho(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]).toLowerCase()}function tt(n,e,t){return Math.max(e,Math.min(t,n))}function Pf(n,e){return(n%e+e)%e}function Py(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Ly(n,e,t){return n!==e?(t-n)/(e-n):0}function Yo(n,e,t){return(1-t)*n+t*e}function Dy(n,e,t,i){return Yo(n,e,1-Math.exp(-t*i))}function Uy(n,e=1){return e-Math.abs(Pf(n,e*2)-e)}function Ny(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Fy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function By(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Oy(n,e){return n+Math.random()*(e-n)}function ky(n){return n*(.5-Math.random())}function zy(n){n!==void 0&&(Ep=n);let e=Ep+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vy(n){return n*Xs}function Hy(n){return n*$s}function Gy(n){return(n&n-1)===0&&n!==0}function Wy(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Xy(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function qy(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),h=s((e-i)/2),f=o((e-i)/2),p=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*h,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ws(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Fn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var It={DEG2RAD:Xs,RAD2DEG:$s,generateUUID:ho,clamp:tt,euclideanModulo:Pf,mapLinear:Py,inverseLerp:Ly,lerp:Yo,damp:Dy,pingpong:Uy,smoothstep:Ny,smootherstep:Fy,randInt:By,randFloat:Oy,randFloatSpread:ky,seededRandom:zy,degToRad:Vy,radToDeg:Hy,isPowerOfTwo:Gy,ceilPowerOfTwo:Wy,floorPowerOfTwo:Xy,setQuaternionFromProperEuler:qy,normalize:Fn,denormalize:Ws},Ke=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],f=s[o+0],p=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==f||c!==p||u!==g){let m=1-a,d=l*f+c*p+u*g+h*x,v=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){let y=Math.sqrt(b),_=Math.atan2(y,d*v);m=Math.sin(m*_)/y,a=Math.sin(a*_)/y}let M=a*v;if(l=l*m+f*M,c=c*m+p*M,u=u*m+g*M,h=h*m+x*M,m===1-a){let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],f=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*p-c*f,e[t+1]=l*g+u*f+c*h-a*p,e[t+2]=c*g+u*p+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),f=l(i/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"YZX":this._x=f*u*h+c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h-f*p*g;break;case"XZY":this._x=f*u*h-c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>h){let p=2*Math.sqrt(1+i-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-i-h);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ah.copy(this).projectOnVector(e),this.sub(Ah)}reflect(e){return this.sub(Ah.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ah=new U,Cp=new Ln,nt=class n{constructor(e,t,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],p=i[5],g=i[8],x=r[0],m=r[3],d=r[6],v=r[1],b=r[4],M=r[7],y=r[2],_=r[5],S=r[8];return s[0]=o*x+a*v+l*y,s[3]=o*m+a*b+l*_,s[6]=o*d+a*M+l*S,s[1]=c*x+u*v+h*y,s[4]=c*m+u*b+h*_,s[7]=c*d+u*M+h*S,s[2]=f*x+p*v+g*y,s[5]=f*m+p*b+g*_,s[8]=f*d+p*M+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,p=c*s-o*l,g=t*h+i*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(r*c-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=f*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Eh.makeScale(e,t)),this}rotate(e){return this.premultiply(Eh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Eh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Eh=new nt;function Lf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ko(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xm(){let n=Ko("canvas");return n.style.display="block",n}var Rp={};function Ks(n){n in Rp||(Rp[n]=!0,console.warn(n))}function qm(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Ip=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pp=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yy(){let n={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===vt&&(r.r=ir(r.r),r.g=ir(r.g),r.b=ir(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(r.r=qs(r.r),r.g=qs(r.g),r.b=qs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===cr?Jo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ks("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ks("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[rs]:{primaries:e,whitePoint:i,transfer:Jo,toXYZ:Ip,fromXYZ:Pp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:Ip,fromXYZ:Pp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),n}var lt=Yy();function ir(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function qs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Is,jl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Is===void 0&&(Is=Ko("canvas")),Is.width=e.width,Is.height=e.height;let r=Is.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Is}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ko("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ir(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ir(t[i]/255)*255):t[i]=ir(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Zy=0,js=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zy++}),this.uuid=ho(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ch(r[o].image)):s.push(Ch(r[o]))}else s=Ch(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Ch(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jy=0,Rh=new U,en=class n extends rr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Er,r=Er,s=Ei,o=Fr,a=Yn,l=Pi,c=n.DEFAULT_ANISOTROPY,u=cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jy++}),this.uuid=ho(),this.name="",this.source=new js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rh).x}get height(){return this.source.getSize(Rh).y}get depth(){return this.source.getSize(Rh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jl:e.x=e.x-Math.floor(e.x);break;case Er:e.x=e.x<0?0:1;break;case $l:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jl:e.y=e.y-Math.floor(e.y);break;case Er:e.y=e.y<0?0:1;break;case $l:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=vf;en.DEFAULT_ANISOTROPY=1;var Rt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(p+1)/2,y=(d+1)/2,_=(u+f)/4,S=(h+x)/4,A=(g+m)/4;return b>M&&b>y?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=_/i,s=S/i):M>y?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=_/r,s=A/r):y<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),i=S/s,r=A/s),this.set(i,r,s,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-x)/v,this.z=(f-u)/v,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ql=class extends rr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new en(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Ei,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new js(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yi=class extends Ql{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},jo=class extends en{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=qn,this.minFilter=qn,this.wrapR=Er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ec=class extends en{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=qn,this.minFilter=qn,this.wrapR=Er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ct=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,wi):wi.fromBufferAttribute(s,o),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yl.copy(i.boundingBox)),yl.applyMatrix4(e.matrixWorld),this.union(yl)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zo),vl.subVectors(this.max,zo),Ps.subVectors(e.a,zo),Ls.subVectors(e.b,zo),Ds.subVectors(e.c,zo),Mr.subVectors(Ls,Ps),br.subVectors(Ds,Ls),Jr.subVectors(Ps,Ds);let t=[0,-Mr.z,Mr.y,0,-br.z,br.y,0,-Jr.z,Jr.y,Mr.z,0,-Mr.x,br.z,0,-br.x,Jr.z,0,-Jr.x,-Mr.y,Mr.x,0,-br.y,br.x,0,-Jr.y,Jr.x,0];return!Ih(t,Ps,Ls,Ds,vl)||(t=[1,0,0,0,1,0,0,0,1],!Ih(t,Ps,Ls,Ds,vl))?!1:(_l.crossVectors(Mr,br),t=[_l.x,_l.y,_l.z],Ih(t,Ps,Ls,Ds,vl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ki=[new U,new U,new U,new U,new U,new U,new U,new U],wi=new U,yl=new ct,Ps=new U,Ls=new U,Ds=new U,Mr=new U,br=new U,Jr=new U,zo=new U,vl=new U,_l=new U,$r=new U;function Ih(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){$r.fromArray(n,s);let a=r.x*Math.abs($r.x)+r.y*Math.abs($r.y)+r.z*Math.abs($r.z),l=e.dot($r),c=t.dot($r),u=i.dot($r);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var $y=new ct,Vo=new U,Ph=new U,Bn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):$y.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vo.subVectors(e,this.center);let t=Vo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Vo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ph.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vo.copy(e.center).add(Ph)),this.expandByPoint(Vo.copy(e.center).sub(Ph))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ji=new U,Lh=new U,Ml=new U,Sr=new U,Dh=new U,bl=new U,Uh=new U,Rr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Lh.copy(e).add(t).multiplyScalar(.5),Ml.copy(t).sub(e).normalize(),Sr.copy(this.origin).sub(Lh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Ml),a=Sr.dot(this.direction),l=-Sr.dot(Ml),c=Sr.lengthSq(),u=Math.abs(1-o*o),h,f,p,g;if(u>0)if(h=o*l-a,f=o*a-l,g=s*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Lh).addScaledVector(Ml,f),p}intersectSphere(e,t){ji.subVectors(e.center,this.origin);let i=ji.dot(this.direction),r=ji.dot(ji)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,i,r,s){Dh.subVectors(t,e),bl.subVectors(i,e),Uh.crossVectors(Dh,bl);let o=this.direction.dot(Uh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Sr.subVectors(this.origin,e);let l=a*this.direction.dot(bl.crossVectors(Sr,bl));if(l<0)return null;let c=a*this.direction.dot(Dh.cross(Sr));if(c<0||l+c>o)return null;let u=-a*Sr.dot(Uh);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class n{constructor(e,t,i,r,s,o,a,l,c,u,h,f,p,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,h,f,p,g,x,m)}set(e,t,i,r,s,o,a,l,c,u,h,f,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Us.setFromMatrixColumn(e,0).length(),s=1/Us.setFromMatrixColumn(e,1).length(),o=1/Us.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,p=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,p=l*h,g=c*u,x=c*h;t[0]=f+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,p=l*h,g=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,p=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-p,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ky,e,jy)}lookAt(e,t,i){let r=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),wr.crossVectors(i,ii),wr.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),wr.crossVectors(i,ii)),wr.normalize(),Sl.crossVectors(ii,wr),r[0]=wr.x,r[4]=Sl.x,r[8]=ii.x,r[1]=wr.y,r[5]=Sl.y,r[9]=ii.y,r[2]=wr.z,r[6]=Sl.z,r[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],p=i[13],g=i[2],x=i[6],m=i[10],d=i[14],v=i[3],b=i[7],M=i[11],y=i[15],_=r[0],S=r[4],A=r[8],T=r[12],w=r[1],E=r[5],C=r[9],R=r[13],P=r[2],D=r[6],B=r[10],z=r[14],O=r[3],Z=r[7],te=r[11],H=r[15];return s[0]=o*_+a*w+l*P+c*O,s[4]=o*S+a*E+l*D+c*Z,s[8]=o*A+a*C+l*B+c*te,s[12]=o*T+a*R+l*z+c*H,s[1]=u*_+h*w+f*P+p*O,s[5]=u*S+h*E+f*D+p*Z,s[9]=u*A+h*C+f*B+p*te,s[13]=u*T+h*R+f*z+p*H,s[2]=g*_+x*w+m*P+d*O,s[6]=g*S+x*E+m*D+d*Z,s[10]=g*A+x*C+m*B+d*te,s[14]=g*T+x*R+m*z+d*H,s[3]=v*_+b*w+M*P+y*O,s[7]=v*S+b*E+M*D+y*Z,s[11]=v*A+b*C+M*B+y*te,s[15]=v*T+b*R+M*z+y*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+s*l*h-r*c*h-s*a*f+i*c*f+r*a*p-i*l*p)+x*(+t*l*p-t*c*f+s*o*f-r*o*p+r*c*u-s*l*u)+m*(+t*c*h-t*a*p-s*o*h+i*o*p+s*a*u-i*c*u)+d*(-r*a*u-t*l*h+t*a*f+r*o*h-i*o*f+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],v=h*m*c-x*f*c+x*l*p-a*m*p-h*l*d+a*f*d,b=g*f*c-u*m*c-g*l*p+o*m*p+u*l*d-o*f*d,M=u*x*c-g*h*c+g*a*p-o*x*p-u*a*d+o*h*d,y=g*h*l-u*x*l-g*a*f+o*x*f+u*a*m-o*h*m,_=t*v+i*b+r*M+s*y;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/_;return e[0]=v*S,e[1]=(x*f*s-h*m*s-x*r*p+i*m*p+h*r*d-i*f*d)*S,e[2]=(a*m*s-x*l*s+x*r*c-i*m*c-a*r*d+i*l*d)*S,e[3]=(h*l*s-a*f*s-h*r*c+i*f*c+a*r*p-i*l*p)*S,e[4]=b*S,e[5]=(u*m*s-g*f*s+g*r*p-t*m*p-u*r*d+t*f*d)*S,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*d-t*l*d)*S,e[7]=(o*f*s-u*l*s+u*r*c-t*f*c-o*r*p+t*l*p)*S,e[8]=M*S,e[9]=(g*h*s-u*x*s-g*i*p+t*x*p+u*i*d-t*h*d)*S,e[10]=(o*x*s-g*a*s+g*i*c-t*x*c-o*i*d+t*a*d)*S,e[11]=(u*a*s-o*h*s-u*i*c+t*h*c+o*i*p-t*a*p)*S,e[12]=y*S,e[13]=(u*x*r-g*h*r+g*i*f-t*x*f-u*i*m+t*h*m)*S,e[14]=(g*a*r-o*x*r-g*i*l+t*x*l+o*i*m-t*a*m)*S,e[15]=(o*h*r-u*a*r+u*i*l-t*h*l-o*i*f+t*a*f)*S,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,p=s*u,g=s*h,x=o*u,m=o*h,d=a*h,v=l*c,b=l*u,M=l*h,y=i.x,_=i.y,S=i.z;return r[0]=(1-(x+d))*y,r[1]=(p+M)*y,r[2]=(g-b)*y,r[3]=0,r[4]=(p-M)*_,r[5]=(1-(f+d))*_,r[6]=(m+v)*_,r[7]=0,r[8]=(g+b)*S,r[9]=(m-v)*S,r[10]=(1-(f+x))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Us.set(r[0],r[1],r[2]).length(),o=Us.set(r[4],r[5],r[6]).length(),a=Us.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ti.copy(this);let c=1/s,u=1/o,h=1/a;return Ti.elements[0]*=c,Ti.elements[1]*=c,Ti.elements[2]*=c,Ti.elements[4]*=u,Ti.elements[5]*=u,Ti.elements[6]*=u,Ti.elements[8]*=h,Ti.elements[9]*=h,Ti.elements[10]*=h,t.setFromRotationMatrix(Ti),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=gi,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r),g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===gi)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===$o)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=gi,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r),g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===gi)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===$o)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Us=new U,Ti=new Pe,Ky=new U(0,0,0),jy=new U(1,1,1),wr=new U,Sl=new U,ii=new U,Lp=new Pe,Dp=new Ln,si=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Lp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dp.setFromEuler(this),this.setFromQuaternion(Dp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var Qs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qy=0,Up=new U,Ns=new Ln,Qi=new Pe,wl=new U,Ho=new U,ev=new U,tv=new Ln,Np=new U(1,0,0),Fp=new U(0,1,0),Bp=new U(0,0,1),Op={type:"added"},nv={type:"removed"},Fs={type:"childadded",child:null},Nh={type:"childremoved",child:null},hn=class n extends rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qy++}),this.uuid=ho(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new si,i=new Ln,r=new U(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pe},normalMatrix:{value:new nt}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.premultiply(Ns),this}rotateX(e){return this.rotateOnAxis(Np,e)}rotateY(e){return this.rotateOnAxis(Fp,e)}rotateZ(e){return this.rotateOnAxis(Bp,e)}translateOnAxis(e,t){return Up.copy(e).applyQuaternion(this.quaternion),this.position.add(Up.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Np,e)}translateY(e){return this.translateOnAxis(Fp,e)}translateZ(e){return this.translateOnAxis(Bp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?wl.copy(e):wl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Ho,wl,this.up):Qi.lookAt(wl,Ho,this.up),this.quaternion.setFromRotationMatrix(Qi),r&&(Qi.extractRotation(r.matrixWorld),Ns.setFromRotationMatrix(Qi),this.quaternion.premultiply(Ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Op),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nv),Nh.child=e,this.dispatchEvent(Nh),Nh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Op),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,e,ev),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,tv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};hn.DEFAULT_UP=new U(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ai=new U,er=new U,Fh=new U,tr=new U,Bs=new U,Os=new U,kp=new U,Bh=new U,Oh=new U,kh=new U,zh=new Rt,Vh=new Rt,Hh=new Rt,vn=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ai.subVectors(e,t),r.cross(Ai);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ai.subVectors(r,t),er.subVectors(i,t),Fh.subVectors(e,t);let o=Ai.dot(Ai),a=Ai.dot(er),l=Ai.dot(Fh),c=er.dot(er),u=er.dot(Fh),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,p=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,tr)===null?!1:tr.x>=0&&tr.y>=0&&tr.x+tr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,tr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,tr.x),l.addScaledVector(o,tr.y),l.addScaledVector(a,tr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return zh.setScalar(0),Vh.setScalar(0),Hh.setScalar(0),zh.fromBufferAttribute(e,t),Vh.fromBufferAttribute(e,i),Hh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(zh,s.x),o.addScaledVector(Vh,s.y),o.addScaledVector(Hh,s.z),o}static isFrontFacing(e,t,i,r){return Ai.subVectors(i,t),er.subVectors(e,t),Ai.cross(er).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),er.subVectors(this.a,this.b),Ai.cross(er).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Bs.subVectors(r,i),Os.subVectors(s,i),Bh.subVectors(e,i);let l=Bs.dot(Bh),c=Os.dot(Bh);if(l<=0&&c<=0)return t.copy(i);Oh.subVectors(e,r);let u=Bs.dot(Oh),h=Os.dot(Oh);if(u>=0&&h<=u)return t.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Bs,o);kh.subVectors(e,s);let p=Bs.dot(kh),g=Os.dot(kh);if(g>=0&&p<=g)return t.copy(s);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Os,a);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return kp.subVectors(s,r),a=(h-u)/(h-u+(p-g)),t.copy(r).addScaledVector(kp,a);let d=1/(m+x+f);return o=x*d,a=f*d,t.copy(i).addScaledVector(Bs,o).addScaledVector(Os,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ym={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tr={h:0,s:0,l:0},Tl={h:0,s:0,l:0};function Gh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Be=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=lt.workingColorSpace){if(e=Pf(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Gh(o,s,e+1/3),this.g=Gh(o,s,e),this.b=Gh(o,s,e-1/3)}return lt.colorSpaceToWorking(this,r),this}setStyle(e,t=Qt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let i=Ym[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}copyLinearToSRGB(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return lt.workingToColorSpace(In.copy(this),e),Math.round(tt(In.r*255,0,255))*65536+Math.round(tt(In.g*255,0,255))*256+Math.round(tt(In.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(In.copy(this),t);let i=In.r,r=In.g,s=In.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=Qt){lt.workingToColorSpace(In.copy(this),e);let t=In.r,i=In.g,r=In.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Tr),this.setHSL(Tr.h+e,Tr.s+t,Tr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Tr),e.getHSL(Tl);let i=Yo(Tr.h,Tl.h,t),r=Yo(Tr.s,Tl.s,t),s=Yo(Tr.l,Tl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Be;Be.NAMES=Ym;var iv=0,sr=class extends rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iv++}),this.uuid=ho(),this.name="",this.type="Material",this.blending=ns,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zl,this.blendDst=Zs,this.blendEquation=Cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ns&&(i.blending=this.blending),this.side!==Xn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Zl&&(i.blendSrc=this.blendSrc),this.blendDst!==Zs&&(i.blendDst=this.blendDst),this.blendEquation!==Cr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ir=class extends sr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=Ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var jt=new U,Al=new Ke,rv=0,ut=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=sf,this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Al.fromBufferAttribute(this,t),Al.applyMatrix3(e),this.setXY(t,Al.x,Al.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ws(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Fn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ws(t,this.array)),t}setX(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ws(t,this.array)),t}setY(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ws(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ws(t,this.array)),t}setW(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),i=Fn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),i=Fn(i,this.array),r=Fn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),i=Fn(i,this.array),r=Fn(r,this.array),s=Fn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sf&&(e.usage=this.usage),e}};var Qo=class extends ut{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ea=class extends ut{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var yt=class extends ut{constructor(e,t,i){super(new Float32Array(e),t,i)}},sv=0,mi=new Pe,Wh=new hn,ks=new U,ri=new ct,Go=new ct,un=new U,bt=class n extends rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sv++}),this.uuid=ho(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lf(e)?ea:Qo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new nt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,t,i){return mi.makeTranslation(e,t,i),this.applyMatrix4(mi),this}scale(e,t,i){return mi.makeScale(e,t,i),this.applyMatrix4(mi),this}lookAt(e){return Wh.lookAt(e),Wh.updateMatrix(),this.applyMatrix4(Wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new yt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ct);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ri.setFromBufferAttribute(s),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Go.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(ri.min,Go.min),ri.expandByPoint(un),un.addVectors(ri.max,Go.max),ri.expandByPoint(un)):(ri.expandByPoint(Go.min),ri.expandByPoint(Go.max))}ri.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)un.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(un));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)un.fromBufferAttribute(a,c),l&&(ks.fromBufferAttribute(e,c),un.add(ks)),r=Math.max(r,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ut(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new U,l[A]=new U;let c=new U,u=new U,h=new U,f=new Ke,p=new Ke,g=new Ke,x=new U,m=new U;function d(A,T,w){c.fromBufferAttribute(i,A),u.fromBufferAttribute(i,T),h.fromBufferAttribute(i,w),f.fromBufferAttribute(s,A),p.fromBufferAttribute(s,T),g.fromBufferAttribute(s,w),u.sub(c),h.sub(c),p.sub(f),g.sub(f);let E=1/(p.x*g.y-g.x*p.y);isFinite(E)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(E),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(E),a[A].add(x),a[T].add(x),a[w].add(x),l[A].add(m),l[T].add(m),l[w].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let A=0,T=v.length;A<T;++A){let w=v[A],E=w.start,C=w.count;for(let R=E,P=E+C;R<P;R+=3)d(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let b=new U,M=new U,y=new U,_=new U;function S(A){y.fromBufferAttribute(r,A),_.copy(y);let T=a[A];b.copy(T),b.sub(y.multiplyScalar(y.dot(T))).normalize(),M.crossVectors(_,T);let E=M.dot(l[A])<0?-1:1;o.setXYZW(A,b.x,b.y,b.z,E)}for(let A=0,T=v.length;A<T;++A){let w=v[A],E=w.start,C=w.count;for(let R=E,P=E+C;R<P;R+=3)S(e.getX(R+0)),S(e.getX(R+1)),S(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let r=new U,s=new U,o=new U,a=new U,l=new U,c=new U,u=new U,h=new U;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*u;for(let d=0;d<u;d++)f[g++]=c[p++]}return new ut(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zp=new Pe,Kr=new Rr,El=new Bn,Vp=new U,Cl=new U,Rl=new U,Il=new U,Xh=new U,Pl=new U,Hp=new U,Ll=new U,pt=class extends hn{constructor(e=new bt,t=new Ir){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Pl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(Xh.fromBufferAttribute(h,e),o?Pl.addScaledVector(Xh,u):Pl.addScaledVector(Xh.sub(t),u))}t.add(Pl)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),El.copy(i.boundingSphere),El.applyMatrix4(s),Kr.copy(e.ray).recast(e.near),!(El.containsPoint(Kr.origin)===!1&&(Kr.intersectSphere(El,Vp)===null||Kr.origin.distanceToSquared(Vp)>(e.far-e.near)**2))&&(zp.copy(s).invert(),Kr.copy(e.ray).applyMatrix4(zp),!(i.boundingBox!==null&&Kr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Kr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],v=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,y=b;M<y;M+=3){let _=a.getX(M),S=a.getX(M+1),A=a.getX(M+2);r=Dl(this,d,e,i,c,u,h,_,S,A),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let v=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);r=Dl(this,o,e,i,c,u,h,v,b,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],v=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,y=b;M<y;M+=3){let _=M,S=M+1,A=M+2;r=Dl(this,d,e,i,c,u,h,_,S,A),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let v=m,b=m+1,M=m+2;r=Dl(this,o,e,i,c,u,h,v,b,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function ov(n,e,t,i,r,s,o,a){let l;if(e.side===Mn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Xn,a),l===null)return null;Ll.copy(a),Ll.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ll);return c<t.near||c>t.far?null:{distance:c,point:Ll.clone(),object:n}}function Dl(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Cl),n.getVertexPosition(l,Rl),n.getVertexPosition(c,Il);let u=ov(n,e,t,i,Cl,Rl,Il,Hp);if(u){let h=new U;vn.getBarycoord(Hp,Cl,Rl,Il,h),r&&(u.uv=vn.getInterpolatedAttribute(r,a,l,c,h,new Ke)),s&&(u.uv1=vn.getInterpolatedAttribute(s,a,l,c,h,new Ke)),o&&(u.normal=vn.getInterpolatedAttribute(o,a,l,c,h,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};vn.getNormal(Cl,Rl,Il,f.normal),u.face=f,u.barycoord=h}return u}var Pr=class n extends bt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(h,2));function g(x,m,d,v,b,M,y,_,S,A,T){let w=M/S,E=y/A,C=M/2,R=y/2,P=_/2,D=S+1,B=A+1,z=0,O=0,Z=new U;for(let te=0;te<B;te++){let H=te*E-R;for(let ne=0;ne<D;ne++){let de=ne*w-C;Z[x]=de*v,Z[m]=H*b,Z[d]=P,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[m]=0,Z[d]=_>0?1:-1,u.push(Z.x,Z.y,Z.z),h.push(ne/S),h.push(1-te/A),z+=1}}for(let te=0;te<A;te++)for(let H=0;H<S;H++){let ne=f+H+D*te,de=f+H+D*(te+1),ge=f+(H+1)+D*(te+1),ae=f+(H+1)+D*te;l.push(ne,de,ae),l.push(de,ge,ae),O+=6}a.addGroup(p,O,T),p+=O,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function us(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Dn(n){let e={};for(let t=0;t<n.length;t++){let i=us(n[t]);for(let r in i)e[r]=i[r]}return e}function av(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Df(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var Zm={clone:us,merge:Dn},lv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends sr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lv,this.fragmentShader=cv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=av(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ta=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ar=new U,Gp=new Ke,Wp=new Ke,xn=class extends ta{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $s*2*Math.atan(Math.tan(Xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z),Ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z)}getViewSize(e,t){return this.getViewBounds(e,Gp,Wp),t.subVectors(Wp,Gp)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},zs=-90,Vs=1,tc=class extends hn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new xn(zs,Vs,e,t);r.layers=this.layers,this.add(r);let s=new xn(zs,Vs,e,t);s.layers=this.layers,this.add(s);let o=new xn(zs,Vs,e,t);o.layers=this.layers,this.add(o);let a=new xn(zs,Vs,e,t);a.layers=this.layers,this.add(a);let l=new xn(zs,Vs,e,t);l.layers=this.layers,this.add(l);let c=new xn(zs,Vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===gi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$o)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},na=class extends en{constructor(e=[],t=ls,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nc=class extends yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new na(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Pr(5,5,5),s=new _n({name:"CubemapFromEquirect",uniforms:us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mn,blending:or});s.uniforms.tEquirect.value=t;let o=new pt(r,s),a=t.minFilter;return t.minFilter===Fr&&(t.minFilter=Ei),new tc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},nr=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},uv={type:"move"},eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(uv)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new nr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ia=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Be(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ci=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ys=class extends en{constructor(e=null,t=1,i=1,r,s,o,a,l,c=qn,u=qn,h,f){super(null,o,a,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qh=new U,hv=new U,fv=new nt,yn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=qh.subVectors(i,t).cross(hv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(qh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||fv.getNormalMatrix(e),r=this.coplanarPoint(qh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},jr=new Bn,dv=new Ke(.5,.5),Ul=new U,Lr=class{constructor(e=new yn,t=new yn,i=new yn,r=new yn,s=new yn,o=new yn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=gi,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],p=s[7],g=s[8],x=s[9],m=s[10],d=s[11],v=s[12],b=s[13],M=s[14],y=s[15];if(r[0].setComponents(c-o,p-u,d-g,y-v).normalize(),r[1].setComponents(c+o,p+u,d+g,y+v).normalize(),r[2].setComponents(c+a,p+h,d+x,y+b).normalize(),r[3].setComponents(c-a,p-h,d-x,y-b).normalize(),i)r[4].setComponents(l,f,m,M).normalize(),r[5].setComponents(c-l,p-f,d-m,y-M).normalize();else if(r[4].setComponents(c-l,p-f,d-m,y-M).normalize(),t===gi)r[5].setComponents(c+l,p+f,d+m,y+M).normalize();else if(t===$o)r[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(jr)}intersectsSprite(e){jr.center.set(0,0,0);let t=dv.distanceTo(e.center);return jr.radius=.7071067811865476+t,jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(jr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ul.x=r.normal.x>0?e.max.x:e.min.x,Ul.y=r.normal.y>0?e.max.y:e.min.y,Ul.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Oi=new Pe,ki=new Lr,ic=class n{constructor(){this.coordinateSystem=gi}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Oi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ki.setFromProjectionMatrix(Oi,r.coordinateSystem,r.reversedDepth),ki.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Oi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ki.setFromProjectionMatrix(Oi,r.coordinateSystem,r.reversedDepth),ki.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Oi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ki.setFromProjectionMatrix(Oi,r.coordinateSystem,r.reversedDepth),ki.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Oi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ki.setFromProjectionMatrix(Oi,r.coordinateSystem,r.reversedDepth),ki.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Oi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ki.setFromProjectionMatrix(Oi,r.coordinateSystem,r.reversedDepth),ki.containsPoint(e))return!0}return!1}clone(){return new n}};function Yh(n,e){return n-e}function pv(n,e){return n.z-e.z}function mv(n,e){return e.z-n.z}var of=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=i,a.index=r}reset(){this.list.length=0,this.index=0}},Wn=new Pe,gv=new Be(1,1,1),Xp=new Lr,xv=new ic,Nl=new ct,Qr=new Bn,Wo=new U,qp=new U,yv=new U,Zh=new of,Pn=new pt,Fl=[];function vv(n,e,t=0){let i=e.itemSize;if(n.isInterleavedBufferAttribute||n.array.constructor!==e.array.constructor){let r=n.count;for(let s=0;s<r;s++)for(let o=0;o<i;o++)e.setComponent(s+t,o,n.getComponent(s,o))}else e.array.set(n.array,t*i);e.needsUpdate=!0}function es(n,e){if(n.constructor!==e.constructor){let t=Math.min(n.length,e.length);for(let i=0;i<t;i++)e[i]=n[i]}else{let t=Math.min(n.length,e.length);e.set(new n.constructor(n.buffer,0,t))}}var ra=class extends pt{constructor(e,t,i=t*2,r){super(new bt,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),i=new Ys(t,e,e,Yn,xi);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),i=new Ys(t,e,e,Sa,lr);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),i=new Ys(t,e,e,Yn,xi);i.colorSpace=lt.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){let t=this.geometry,i=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in e.attributes){let o=e.getAttribute(s),{array:a,itemSize:l,normalized:c}=o,u=new a.constructor(i*l),h=new ut(u,l,c);t.setAttribute(s,h)}if(e.getIndex()!==null){let s=i>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new ut(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let r=e.getAttribute(i),s=t.getAttribute(i);if(r.itemSize!==s.itemSize||r.normalized!==s.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ct);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let s=t[i].geometryIndex;this.getMatrixAt(i,Wn),this.getBoundingBoxAt(s,Nl).applyMatrix4(Wn),e.union(Nl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let s=t[i].geometryIndex;this.getMatrixAt(i,Wn),this.getBoundingSphereAt(s,Qr).applyMatrix4(Wn),e.union(Qr)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let i={visible:!0,active:!0,geometryIndex:e},r=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Yh),r=this._availableInstanceIds.shift(),this._instanceInfo[r]=i):(r=this._instanceInfo.length,this._instanceInfo.push(i));let s=this._matricesTexture;Wn.identity().toArray(s.image.data,r*16),s.needsUpdate=!0;let o=this._colorsTexture;return o&&(gv.toArray(o.image.data,r*4),o.needsUpdate=!0),this._visibilityChanged=!0,r}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=i===-1?o.count:i),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Yh),l=this._availableGeometryIds.shift(),s[l]=r):(l=this._geometryCount,this._geometryCount++,s.push(r)),this.setGeometryAt(l,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let i=this.geometry,r=i.getIndex()!==null,s=i.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(r&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let u in i.attributes){let h=t.getAttribute(u),f=i.getAttribute(u);vv(h,f,l);let p=h.itemSize;for(let g=h.count,x=c;g<x;g++){let m=l+g;for(let d=0;d<p;d++)f.setComponent(m,d,0)}f.needsUpdate=!0,f.addUpdateRange(l*p,c*p)}if(r){let u=a.indexStart,h=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let f=0;f<o.count;f++)s.setX(u+f,l+o.getX(f));for(let f=o.count,p=h;f<p;f++)s.setX(u+f,l);s.needsUpdate=!0,s.addUpdateRange(u,a.reservedIndexCount)}return a.start=r?a.indexStart:a.vertexStart,a.count=r?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let i=this._instanceInfo;for(let r=0,s=i.length;r<s;r++)i[r].active&&i[r].geometryIndex===e&&this.deleteInstance(r);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,i=this._geometryInfo,r=i.map((o,a)=>a).sort((o,a)=>i[o].vertexStart-i[a].vertexStart),s=this.geometry;for(let o=0,a=i.length;o<a;o++){let l=r[o],c=i[l];if(c.active!==!1){if(s.index!==null){if(c.indexStart!==t){let{indexStart:u,vertexStart:h,reservedIndexCount:f}=c,p=s.index,g=p.array,x=e-h;for(let m=u;m<u+f;m++)g[m]=g[m]+x;p.array.copyWithin(t,u,u+f),p.addUpdateRange(t,f),c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:u,reservedVertexCount:h}=c,f=s.attributes;for(let p in f){let g=f[p],{array:x,itemSize:m}=g;x.copyWithin(e*m,u*m,(u+h)*m),g.addUpdateRange(e*m,h*m)}c.vertexStart=e}e+=c.reservedVertexCount,c.start=s.index?c.indexStart:c.vertexStart,this._nextIndexStart=s.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let s=new ct,o=i.index,a=i.attributes.position;for(let l=r.start,c=r.start+r.count;l<c;l++){let u=l;o&&(u=o.getX(u)),s.expandByPoint(Wo.fromBufferAttribute(a,u))}r.boundingBox=s}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let s=new Bn;this.getBoundingBoxAt(e,Nl),Nl.getCenter(s.center);let o=i.index,a=i.attributes.position,l=0;for(let c=r.start,u=r.start+r.count;c<u;c++){let h=c;o&&(h=o.getX(h)),Wo.fromBufferAttribute(a,h),l=Math.max(l,s.center.distanceToSquared(Wo))}s.radius=Math.sqrt(l),r.boundingSphere=s}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let i=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){let t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(Yh);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),s=new Int32Array(e);es(this._multiDrawCounts,r),es(this._multiDrawStarts,s),this._multiDrawCounts=r,this._multiDrawStarts=s,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,l=this._colorsTexture;o.dispose(),this._initIndirectTexture(),es(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),es(a.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),es(l.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let i=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...i.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new bt,this._initializeGeometry(s));let o=this.geometry;s.index&&es(s.index.array,o.index.array);for(let a in s.attributes)es(s.attributes[a].array,o.attributes[a].array)}raycast(e,t){let i=this._instanceInfo,r=this._geometryInfo,s=this.matrixWorld,o=this.geometry;Pn.material=this.material,Pn.geometry.index=o.index,Pn.geometry.attributes=o.attributes,Pn.geometry.boundingBox===null&&(Pn.geometry.boundingBox=new ct),Pn.geometry.boundingSphere===null&&(Pn.geometry.boundingSphere=new Bn);for(let a=0,l=i.length;a<l;a++){if(!i[a].visible||!i[a].active)continue;let c=i[a].geometryIndex,u=r[c];Pn.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,Pn.matrixWorld).premultiply(s),this.getBoundingBoxAt(c,Pn.geometry.boundingBox),this.getBoundingSphereAt(c,Pn.geometry.boundingSphere),Pn.raycast(e,Fl);for(let h=0,f=Fl.length;h<f;h++){let p=Fl[h];p.object=this,p.batchId=a,t.push(p)}Fl.length=0}Pn.material=null,Pn.geometry.index=null,Pn.geometry.attributes={},Pn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,i,r,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=r.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,u=this._multiDrawCounts,h=this._geometryInfo,f=this.perObjectFrustumCulled,p=this._indirectTexture,g=p.image.data,x=i.isArrayCamera?xv:Xp;f&&!i.isArrayCamera&&(Wn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),Xp.setFromProjectionMatrix(Wn,i.coordinateSystem,i.reversedDepth));let m=0;if(this.sortObjects){Wn.copy(this.matrixWorld).invert(),Wo.setFromMatrixPosition(i.matrixWorld).applyMatrix4(Wn),qp.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection(Wn);for(let b=0,M=l.length;b<M;b++)if(l[b].visible&&l[b].active){let y=l[b].geometryIndex;this.getMatrixAt(b,Wn),this.getBoundingSphereAt(y,Qr).applyMatrix4(Wn);let _=!1;if(f&&(_=!x.intersectsSphere(Qr,i)),!_){let S=h[y],A=yv.subVectors(Qr.center,Wo).dot(qp);Zh.push(S.start,S.count,A,b)}}let d=Zh.list,v=this.customSort;v===null?d.sort(s.transparent?mv:pv):v.call(this,d,i);for(let b=0,M=d.length;b<M;b++){let y=d[b];c[m]=y.start*a,u[m]=y.count,g[m]=y.index,m++}Zh.reset()}else for(let d=0,v=l.length;d<v;d++)if(l[d].visible&&l[d].active){let b=l[d].geometryIndex,M=!1;if(f&&(this.getMatrixAt(d,Wn),this.getBoundingSphereAt(b,Qr).applyMatrix4(Wn),M=!x.intersectsSphere(Qr,i)),!M){let y=h[b];c[m]=y.start*a,u[m]=y.count,g[m]=d,m++}}p.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(e,t,i,r,s,o){this.onBeforeRender(e,null,r,s,o)}},zi=class extends sr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},rc=new U,sc=new U,Yp=new Pe,Xo=new Rr,Bl=new Bn,Jh=new U,Zp=new U,sa=class extends hn{constructor(e=new bt,t=new zi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)rc.fromBufferAttribute(t,r-1),sc.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=rc.distanceTo(sc);e.setAttribute("lineDistance",new yt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bl.copy(i.boundingSphere),Bl.applyMatrix4(r),Bl.radius+=s,e.ray.intersectsSphere(Bl)===!1)return;Yp.copy(r).invert(),Xo.copy(e.ray).applyMatrix4(Yp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let d=u.getX(x),v=u.getX(x+1),b=Ol(this,e,Xo,l,d,v,x);b&&t.push(b)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(p),d=Ol(this,e,Xo,l,x,m,g-1);d&&t.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let d=Ol(this,e,Xo,l,x,x+1,x);d&&t.push(d)}if(this.isLineLoop){let x=Ol(this,e,Xo,l,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ol(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(rc.fromBufferAttribute(a,r),sc.fromBufferAttribute(a,s),t.distanceSqToSegment(rc,sc,Jh,Zp)>i)return;Jh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Jh);if(!(c<e.near||c>e.far))return{distance:c,point:Zp.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Jp=new U,$p=new U,Dr=class extends sa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Jp.fromBufferAttribute(t,r),$p.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Jp.distanceTo($p);e.setAttribute("lineDistance",new yt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ss=class extends en{constructor(e,t,i=lr,r,s,o,a=qn,l=qn,c,u=Js,h=1){if(u!==Js&&u!==uo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},oa=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var to=class n extends bt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],p=[],g=0,x=[],m=i/2,d=0;v(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new yt(h,3)),this.setAttribute("normal",new yt(f,3)),this.setAttribute("uv",new yt(p,2));function v(){let M=new U,y=new U,_=0,S=(t-e)/i;for(let A=0;A<=s;A++){let T=[],w=A/s,E=w*(t-e)+e;for(let C=0;C<=r;C++){let R=C/r,P=R*l+a,D=Math.sin(P),B=Math.cos(P);y.x=E*D,y.y=-w*i+m,y.z=E*B,h.push(y.x,y.y,y.z),M.set(D,S,B).normalize(),f.push(M.x,M.y,M.z),p.push(R,1-w),T.push(g++)}x.push(T)}for(let A=0;A<r;A++)for(let T=0;T<s;T++){let w=x[T][A],E=x[T+1][A],C=x[T+1][A+1],R=x[T][A+1];(e>0||T!==0)&&(u.push(w,E,R),_+=3),(t>0||T!==s-1)&&(u.push(E,C,R),_+=3)}c.addGroup(d,_,0),d+=_}function b(M){let y=g,_=new Ke,S=new U,A=0,T=M===!0?e:t,w=M===!0?1:-1;for(let C=1;C<=r;C++)h.push(0,m*w,0),f.push(0,w,0),p.push(.5,.5),g++;let E=g;for(let C=0;C<=r;C++){let P=C/r*l+a,D=Math.cos(P),B=Math.sin(P);S.x=T*B,S.y=m*w,S.z=T*D,h.push(S.x,S.y,S.z),f.push(0,w,0),_.x=D*.5+.5,_.y=B*.5*w+.5,p.push(_.x,_.y),g++}for(let C=0;C<r;C++){let R=y+C,P=E+C;M===!0?u.push(P,P+1,R):u.push(P+1,P,R),A+=3}c.addGroup(d,A,M===!0?1:2),d+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},no=class n extends to{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var kl=new U,zl=new U,$h=new U,Vl=new vn,aa=class extends bt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Xs*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),f={},p=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:x,b:m,c:d}=Vl;if(x.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),d.fromBufferAttribute(a,c[2]),Vl.getNormal($h),h[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,h[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,h[2]=`${Math.round(d.x*r)},${Math.round(d.y*r)},${Math.round(d.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let v=0;v<3;v++){let b=(v+1)%3,M=h[v],y=h[b],_=Vl[u[v]],S=Vl[u[b]],A=`${M}_${y}`,T=`${y}_${M}`;T in f&&f[T]?($h.dot(f[T].normal)<=s&&(p.push(_.x,_.y,_.z),p.push(S.x,S.y,S.z)),f[T]=null):A in f||(f[A]={index0:c[v],index1:c[b],normal:$h.clone()})}}for(let g in f)if(f[g]){let{index0:x,index1:m}=f[g];kl.fromBufferAttribute(a,x),zl.fromBufferAttribute(a,m),p.push(kl.x,kl.y,kl.z),p.push(zl.x,zl.y,zl.z)}this.setAttribute("position",new yt(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function _v(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=Jm(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=Tv(n,e,s,t)),n.length>80*t){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=t;f<r;f+=t){let p=n[f],g=n[f+1];p<a&&(a=p),g<l&&(l=g),p>u&&(u=p),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return la(s,o,t,a,l,c,0),o}function Jm(n,e,t,i,r){let s;if(r===Fv(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Kp(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Kp(o/i|0,n[o],n[o+1],s);return s&&io(s,s.next)&&(ua(s),s=s.next),s}function os(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(io(t,t.next)||Bt(t.prev,t,t.next)===0)){if(ua(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function la(n,e,t,i,r,s,o){if(!n)return;!o&&s&&Iv(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?bv(n,i,r,s):Mv(n)){e.push(l.i,n.i,c.i),ua(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Sv(os(n),e),la(n,e,t,i,r,s,2)):o===2&&wv(n,e,t,i,r,s):la(os(n),e,t,i,r,s,1);break}}}function Mv(n){let e=n.prev,t=n,i=n.next;if(Bt(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),h=Math.min(a,l,c),f=Math.max(r,s,o),p=Math.max(a,l,c),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=p&&qo(r,a,s,l,o,c,g.x,g.y)&&Bt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function bv(n,e,t,i){let r=n.prev,s=n,o=n.next;if(Bt(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,h=s.y,f=o.y,p=Math.min(a,l,c),g=Math.min(u,h,f),x=Math.max(a,l,c),m=Math.max(u,h,f),d=af(p,g,e,t,i),v=af(x,m,e,t,i),b=n.prevZ,M=n.nextZ;for(;b&&b.z>=d&&M&&M.z<=v;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==r&&b!==o&&qo(a,u,l,h,c,f,b.x,b.y)&&Bt(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&qo(a,u,l,h,c,f,M.x,M.y)&&Bt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=d;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==r&&b!==o&&qo(a,u,l,h,c,f,b.x,b.y)&&Bt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&qo(a,u,l,h,c,f,M.x,M.y)&&Bt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Sv(n,e){let t=n;do{let i=t.prev,r=t.next.next;!io(i,r)&&Km(i,t,t.next,r)&&ca(i,r)&&ca(r,i)&&(e.push(i.i,t.i,r.i),ua(t),ua(t.next),t=n=r),t=t.next}while(t!==n);return os(t)}function wv(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Dv(o,a)){let l=jm(o,a);o=os(o,o.next),l=os(l,l.next),la(o,e,t,i,r,s,0),la(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Tv(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=Jm(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(Lv(c))}r.sort(Av);for(let s=0;s<r.length;s++)t=Ev(r[s],t);return t}function Av(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function Ev(n,e){let t=Cv(n,e);if(!t)return e;let i=jm(t,n);return os(i,i.next),os(t,t.next)}function Cv(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(io(n,t))return t;do{if(io(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&$m(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let h=Math.abs(r-t.y)/(i-t.x);ca(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Rv(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Rv(n,e){return Bt(n.prev,n,e.prev)<0&&Bt(e.next,n,n.next)<0}function Iv(n,e,t,i){let r=n;do r.z===0&&(r.z=af(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Pv(r)}function Pv(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function af(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Lv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function $m(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function qo(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&$m(n,e,t,i,r,s,o,a)}function Dv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Uv(n,e)&&(ca(n,e)&&ca(e,n)&&Nv(n,e)&&(Bt(n.prev,n,e.prev)||Bt(n,e.prev,e))||io(n,e)&&Bt(n.prev,n,n.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function io(n,e){return n.x===e.x&&n.y===e.y}function Km(n,e,t,i){let r=Gl(Bt(n,e,t)),s=Gl(Bt(n,e,i)),o=Gl(Bt(t,i,n)),a=Gl(Bt(t,i,e));return!!(r!==s&&o!==a||r===0&&Hl(n,t,e)||s===0&&Hl(n,i,e)||o===0&&Hl(t,n,i)||a===0&&Hl(t,e,i))}function Hl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Gl(n){return n>0?1:n<0?-1:0}function Uv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Km(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ca(n,e){return Bt(n.prev,n,n.next)<0?Bt(n,e,n.next)>=0&&Bt(n,n.prev,e)>=0:Bt(n,e,n.prev)<0||Bt(n,n.next,e)<0}function Nv(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function jm(n,e){let t=lf(n.i,n.x,n.y),i=lf(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Kp(n,e,t,i){let r=lf(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ua(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function lf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fv(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var cf=class{static triangulate(e,t,i=2){return _v(e,t,i)}},ro=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];jp(e),Qp(i,e);let o=e.length;t.forEach(jp);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Qp(i,t[l]);let a=cf.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function jp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Qp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ri=class n extends bt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,p=[],g=[],x=[],m=[];for(let d=0;d<u;d++){let v=d*f-o;for(let b=0;b<c;b++){let M=b*h-s;g.push(M,-v,0),x.push(0,0,1),m.push(b/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<a;v++){let b=v+c*d,M=v+c*(d+1),y=v+1+c*(d+1),_=v+1+c*d;p.push(b,M,_),p.push(M,y,_)}this.setIndex(p),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(x,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var so=class n extends bt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new U,f=new U,p=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){let v=[],b=d/i,M=0;d===0&&o===0?M=.5/t:d===i&&l===Math.PI&&(M=-.5/t);for(let y=0;y<=t;y++){let _=y/t;h.x=-e*Math.cos(r+_*s)*Math.sin(o+b*a),h.y=e*Math.cos(o+b*a),h.z=e*Math.sin(r+_*s)*Math.sin(o+b*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(_+M,1-b),v.push(c++)}u.push(v)}for(let d=0;d<i;d++)for(let v=0;v<t;v++){let b=u[d][v+1],M=u[d][v],y=u[d+1][v],_=u[d+1][v+1];(d!==0||o>0)&&p.push(b,M,_),(d!==i-1||l<Math.PI)&&p.push(M,y,_)}this.setIndex(p),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(x,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ha=class extends sr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cf,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=Ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},oo=class extends sr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},oc=class extends sr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Bv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var as=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ac=class extends as{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ef,endingEnd:ef}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case tf:s=e,a=2*t-i;break;case nf:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case tf:o=e,l=2*i-t;break;case nf:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-t)/(r-t),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,b=(-1-p)*m+(1.5+p)*x+.5*g,M=p*m-p*x;for(let y=0;y!==a;++y)s[y]=d*o[u+y]+v*o[c+y]+b*o[l+y]+M*o[h+y];return s}},lc=class extends as{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},cc=class extends as{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},oi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wl(t,this.TimeBufferType),this.values=Wl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Wl(e.times,Array),values:Wl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ac(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Zo:t=this.InterpolantFactoryMethodDiscrete;break;case Kl:t=this.InterpolantFactoryMethodLinear;break;case Yl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zo;case this.InterpolantFactoryMethodLinear:return Kl;case this.InterpolantFactoryMethodSmooth:return Yl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Bv(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Yl,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*i,f=h-i,p=h+i;for(let g=0;g!==i;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let p=0;p!==i;++p)t[f+p]=t[h+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=Kl;var Ur=class extends oi{constructor(e,t,i){super(e,t,i)}};Ur.prototype.ValueTypeName="bool";Ur.prototype.ValueBufferType=Array;Ur.prototype.DefaultInterpolation=Zo;Ur.prototype.InterpolantFactoryMethodLinear=void 0;Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends oi{constructor(e,t,i,r){super(e,t,i,r)}};uc.prototype.ValueTypeName="color";var hc=class extends oi{constructor(e,t,i,r){super(e,t,i,r)}};hc.prototype.ValueTypeName="number";var fc=class extends as{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Ln.slerpFlat(s,0,o,c-a,o,c,l);return s}},fa=class extends oi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new fc(this.times,this.values,this.getValueSize(),e)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var Nr=class extends oi{constructor(e,t,i){super(e,t,i)}};Nr.prototype.ValueTypeName="string";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=Zo;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends oi{constructor(e,t,i,r){super(e,t,i,r)}};dc.prototype.ValueTypeName="vector";var pc=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Qm=new pc,mc=class{constructor(e){this.manager=e!==void 0?e:Qm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var da=class extends hn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},pa=class extends da{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Kh=new Pe,em=new U,tm=new U,uf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.mapType=Pi,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lr,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;em.setFromMatrixPosition(e.matrixWorld),t.position.copy(em),tm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tm),t.updateMatrixWorld(),Kh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Kh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ii=class extends ta{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hf=class extends uf{constructor(){super(new Ii(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ma=class extends da{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new hf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var gc=class extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Uf="\\[\\]\\.:\\/",Ov=new RegExp("["+Uf+"]","g"),Nf="[^"+Uf+"]",kv="[^"+Uf.replace("\\.","")+"]",zv=/((?:WC+[\/:])*)/.source.replace("WC",Nf),Vv=/(WCOD+)?/.source.replace("WCOD",kv),Hv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nf),Gv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nf),Wv=new RegExp("^"+zv+Vv+Hv+Gv+"$"),Xv=["material","materials","bones","map"],ff=class{constructor(e,t,i){let r=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ov,"")}static parseTrackName(e){let t=Wv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Xv.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=ff;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eT=new Float32Array(1);var nm=new Pe,ga=class{constructor(e,t,i=0,r=1/0){this.ray=new Rr(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return nm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nm),this}intersectObject(e,t=!0,i=[]){return df(e,this,i,t),i.sort(im),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)df(e[r],this,i,t);return i.sort(im),i}};function im(n,e){return n.distance-e.distance}function df(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)df(s[o],e,t,!0)}}var rm=new U,Xl=new U,Hs=new U,Gs=new U,jh=new U,qv=new U,Yv=new U,On=class{constructor(e=new U,t=new U){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){rm.subVectors(e,this.start),Xl.subVectors(this.end,this.start);let i=Xl.dot(Xl),s=Xl.dot(rm)/i;return t&&(s=tt(s,0,1)),s}closestPointToPoint(e,t,i){let r=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=qv,i=Yv){let r=10000000000000001e-32,s,o,a=this.start,l=e.start,c=this.end,u=e.end;Hs.subVectors(c,a),Gs.subVectors(u,l),jh.subVectors(a,l);let h=Hs.dot(Hs),f=Gs.dot(Gs),p=Gs.dot(jh);if(h<=r&&f<=r)return t.copy(a),i.copy(l),t.sub(i),t.dot(t);if(h<=r)s=0,o=p/f,o=tt(o,0,1);else{let g=Hs.dot(jh);if(f<=r)o=0,s=tt(-g/h,0,1);else{let x=Hs.dot(Gs),m=h*f-x*x;m!==0?s=tt((x*p-g*f)/m,0,1):s=0,o=(x*s+p)/f,o<0?(o=0,s=tt(-g/h,0,1)):o>1&&(o=1,s=tt((x-g)/h,0,1))}}return t.copy(a).add(Hs.multiplyScalar(s)),i.copy(l).add(Gs.multiplyScalar(o)),t.sub(i),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var xa=class extends Dr{constructor(e=10,t=10,i=4473924,r=8947848){i=new Be(i),r=new Be(r);let s=t/2,o=e/t,a=e/2,l=[],c=[];for(let f=0,p=0,g=-a;f<=t;f++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);let x=f===s?i:r;x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3}let u=new bt;u.setAttribute("position",new yt(l,3)),u.setAttribute("color",new yt(c,3));let h=new zi({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var ya=class extends Dr{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new bt;s.setIndex(new ut(i,1)),s.setAttribute("position",new yt(r,3)),super(s,new zi({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}};var sm=new U,ql,Qh,va=class extends hn{constructor(e=new U(0,0,1),t=new U(0,0,0),i=1,r=16776960,s=i*.2,o=s*.2){super(),this.type="ArrowHelper",ql===void 0&&(ql=new bt,ql.setAttribute("position",new yt([0,0,0,0,1,0],3)),Qh=new no(.5,1,5,1),Qh.translate(0,-.5,0)),this.position.copy(t),this.line=new sa(ql,new zi({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new pt(Qh,new Ir({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(i,s,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{sm.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(sm,t)}}setLength(e,t=e*.2,i=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(i,t,i),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},_a=class extends Dr{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new bt;r.setAttribute("position",new yt(t,3)),r.setAttribute("color",new yt(i,3));let s=new zi({vertexColors:!0,toneMapped:!1});super(r,s),this.type="AxesHelper"}setColors(e,t,i){let r=new Be,s=this.geometry.attributes.color.array;return r.set(e),r.toArray(s,0),r.toArray(s,3),r.set(t),r.toArray(s,6),r.toArray(s,9),r.set(i),r.toArray(s,12),r.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function Ff(n,e,t,i){let r=Zv(i);switch(t){case wf:return n*e;case Af:return n*e/r.components*r.byteLength;case Sa:return n*e/r.components*r.byteLength;case Ef:return n*e*2/r.components*r.byteLength;case Dc:return n*e*2/r.components*r.byteLength;case Tf:return n*e*3/r.components*r.byteLength;case Yn:return n*e*4/r.components*r.byteLength;case Uc:return n*e*4/r.components*r.byteLength;case wa:case Ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Aa:case Ea:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fc:case Oc:return Math.max(n,16)*Math.max(e,8)/4;case Nc:case Bc:return Math.max(n,8)*Math.max(e,8)/2;case kc:case zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Wc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case qc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case $c:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case jc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Qc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case eu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case tu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case nu:case iu:case ru:return Math.ceil(n/4)*Math.ceil(e/4)*16;case su:case ou:return Math.ceil(n/4)*Math.ceil(e/4)*8;case au:case lu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zv(n){switch(n){case Pi:case _f:return{byteLength:1,components:1};case ao:case Mf:case lo:return{byteLength:2,components:1};case Pc:case Lc:return{byteLength:2,components:4};case lr:case Ic:case xi:return{byteLength:4,components:1};case bf:case Sf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Sg(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Jv(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){let g=h[f],x=h[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){let x=h[p];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var $v=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kv=`#ifdef USE_ALPHAHASH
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
#endif`,jv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n_=`#ifdef USE_AOMAP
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
#endif`,i_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r_=`#ifdef USE_BATCHING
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
#endif`,s_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,c_=`#ifdef USE_IRIDESCENCE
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
#endif`,u_=`#ifdef USE_BUMPMAP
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
#endif`,h_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,g_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,x_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,y_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,v_=`#define PI 3.141592653589793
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
} // validated`,__=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,M_=`vec3 transformedNormal = objectNormal;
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
#endif`,b_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A_="gl_FragColor = linearToOutputTexel( gl_FragColor );",E_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C_=`#ifdef USE_ENVMAP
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
#endif`,R_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,I_=`#ifdef USE_ENVMAP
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
#endif`,P_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L_=`#ifdef USE_ENVMAP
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
#endif`,D_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,N_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,F_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B_=`#ifdef USE_GRADIENTMAP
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
}`,O_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V_=`uniform bool receiveShadow;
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
#endif`,H_=`#ifdef USE_ENVMAP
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
#endif`,G_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y_=`PhysicalMaterial material;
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
#endif`,Z_=`struct PhysicalMaterial {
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
}`,J_=`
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
#endif`,$_=`#if defined( RE_IndirectDiffuse )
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
#endif`,K_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sM=`#if defined( USE_POINTS_UV )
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
#endif`,oM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,aM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hM=`#ifdef USE_MORPHTARGETS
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
#endif`,fM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yM=`#ifdef USE_NORMALMAP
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
#endif`,vM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_M=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,MM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,SM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,TM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,AM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,EM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,CM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,RM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,IM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,PM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,LM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,DM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,UM=`float getShadowMask() {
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
}`,NM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,FM=`#ifdef USE_SKINNING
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
#endif`,BM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,OM=`#ifdef USE_SKINNING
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
#endif`,kM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,VM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,HM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,GM=`#ifdef USE_TRANSMISSION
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
#endif`,WM=`#ifdef USE_TRANSMISSION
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
#endif`,XM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,JM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$M=`uniform sampler2D t2D;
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
}`,KM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,QM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tb=`#include <common>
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
}`,nb=`#if DEPTH_PACKING == 3200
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
}`,ib=`#define DISTANCE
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
}`,rb=`#define DISTANCE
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
}`,sb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ob=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ab=`uniform float scale;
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
}`,lb=`uniform vec3 diffuse;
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
}`,cb=`#include <common>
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
}`,ub=`uniform vec3 diffuse;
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
}`,hb=`#define LAMBERT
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
}`,fb=`#define LAMBERT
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
}`,db=`#define MATCAP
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
}`,pb=`#define MATCAP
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
}`,mb=`#define NORMAL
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
}`,gb=`#define NORMAL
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
}`,xb=`#define PHONG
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
}`,yb=`#define PHONG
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
}`,vb=`#define STANDARD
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
}`,_b=`#define STANDARD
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
}`,Mb=`#define TOON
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
}`,bb=`#define TOON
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
}`,Sb=`uniform float size;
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
}`,wb=`uniform vec3 diffuse;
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
}`,Tb=`#include <common>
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
}`,Ab=`uniform vec3 color;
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
}`,Eb=`uniform float rotation;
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
}`,Cb=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:$v,alphahash_pars_fragment:Kv,alphamap_fragment:jv,alphamap_pars_fragment:Qv,alphatest_fragment:e_,alphatest_pars_fragment:t_,aomap_fragment:n_,aomap_pars_fragment:i_,batching_pars_vertex:r_,batching_vertex:s_,begin_vertex:o_,beginnormal_vertex:a_,bsdfs:l_,iridescence_fragment:c_,bumpmap_pars_fragment:u_,clipping_planes_fragment:h_,clipping_planes_pars_fragment:f_,clipping_planes_pars_vertex:d_,clipping_planes_vertex:p_,color_fragment:m_,color_pars_fragment:g_,color_pars_vertex:x_,color_vertex:y_,common:v_,cube_uv_reflection_fragment:__,defaultnormal_vertex:M_,displacementmap_pars_vertex:b_,displacementmap_vertex:S_,emissivemap_fragment:w_,emissivemap_pars_fragment:T_,colorspace_fragment:A_,colorspace_pars_fragment:E_,envmap_fragment:C_,envmap_common_pars_fragment:R_,envmap_pars_fragment:I_,envmap_pars_vertex:P_,envmap_physical_pars_fragment:H_,envmap_vertex:L_,fog_vertex:D_,fog_pars_vertex:U_,fog_fragment:N_,fog_pars_fragment:F_,gradientmap_pars_fragment:B_,lightmap_pars_fragment:O_,lights_lambert_fragment:k_,lights_lambert_pars_fragment:z_,lights_pars_begin:V_,lights_toon_fragment:G_,lights_toon_pars_fragment:W_,lights_phong_fragment:X_,lights_phong_pars_fragment:q_,lights_physical_fragment:Y_,lights_physical_pars_fragment:Z_,lights_fragment_begin:J_,lights_fragment_maps:$_,lights_fragment_end:K_,logdepthbuf_fragment:j_,logdepthbuf_pars_fragment:Q_,logdepthbuf_pars_vertex:eM,logdepthbuf_vertex:tM,map_fragment:nM,map_pars_fragment:iM,map_particle_fragment:rM,map_particle_pars_fragment:sM,metalnessmap_fragment:oM,metalnessmap_pars_fragment:aM,morphinstance_vertex:lM,morphcolor_vertex:cM,morphnormal_vertex:uM,morphtarget_pars_vertex:hM,morphtarget_vertex:fM,normal_fragment_begin:dM,normal_fragment_maps:pM,normal_pars_fragment:mM,normal_pars_vertex:gM,normal_vertex:xM,normalmap_pars_fragment:yM,clearcoat_normal_fragment_begin:vM,clearcoat_normal_fragment_maps:_M,clearcoat_pars_fragment:MM,iridescence_pars_fragment:bM,opaque_fragment:SM,packing:wM,premultiplied_alpha_fragment:TM,project_vertex:AM,dithering_fragment:EM,dithering_pars_fragment:CM,roughnessmap_fragment:RM,roughnessmap_pars_fragment:IM,shadowmap_pars_fragment:PM,shadowmap_pars_vertex:LM,shadowmap_vertex:DM,shadowmask_pars_fragment:UM,skinbase_vertex:NM,skinning_pars_vertex:FM,skinning_vertex:BM,skinnormal_vertex:OM,specularmap_fragment:kM,specularmap_pars_fragment:zM,tonemapping_fragment:VM,tonemapping_pars_fragment:HM,transmission_fragment:GM,transmission_pars_fragment:WM,uv_pars_fragment:XM,uv_pars_vertex:qM,uv_vertex:YM,worldpos_vertex:ZM,background_vert:JM,background_frag:$M,backgroundCube_vert:KM,backgroundCube_frag:jM,cube_vert:QM,cube_frag:eb,depth_vert:tb,depth_frag:nb,distanceRGBA_vert:ib,distanceRGBA_frag:rb,equirect_vert:sb,equirect_frag:ob,linedashed_vert:ab,linedashed_frag:lb,meshbasic_vert:cb,meshbasic_frag:ub,meshlambert_vert:hb,meshlambert_frag:fb,meshmatcap_vert:db,meshmatcap_frag:pb,meshnormal_vert:mb,meshnormal_frag:gb,meshphong_vert:xb,meshphong_frag:yb,meshphysical_vert:vb,meshphysical_frag:_b,meshtoon_vert:Mb,meshtoon_frag:bb,points_vert:Sb,points_frag:wb,shadow_vert:Tb,shadow_frag:Ab,sprite_vert:Eb,sprite_frag:Cb},ye={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Hi={basic:{uniforms:Dn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Dn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Be(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Dn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Dn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Dn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Be(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Dn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Dn([ye.points,ye.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Dn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Dn([ye.common,ye.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Dn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Dn([ye.sprite,ye.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:Dn([ye.common,ye.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:Dn([ye.lights,ye.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Hi.physical={uniforms:Dn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var cu={r:0,b:0,g:0},hs=new si,Rb=new Pe;function Ib(n,e,t,i,r,s,o){let a=new Be(0),l=s===!0?0:1,c,u,h=null,f=0,p=null;function g(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?t:e).get(M)),M}function x(b){let M=!1,y=g(b);y===null?d(a,l):y&&y.isColor&&(d(y,1),M=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,M){let y=g(M);y&&(y.isCubeTexture||y.mapping===Ma)?(u===void 0&&(u=new pt(new Pr(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:us(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(_,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),hs.copy(M.backgroundRotation),hs.x*=-1,hs.y*=-1,hs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Rb.makeRotationFromEuler(hs)),u.material.toneMapped=lt.getTransfer(y.colorSpace)!==vt,(h!==y||f!==y.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=y,f=y.version,p=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new pt(new Ri(2,2),new _n({name:"BackgroundMaterial",uniforms:us(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=lt.getTransfer(y.colorSpace)!==vt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,p=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function d(b,M){b.getRGB(cu,Df(n)),i.buffers.color.setClear(cu.r,cu.g,cu.b,M,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),l=M,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,d(a,l)},render:x,addToRenderList:m,dispose:v}}function Pb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(w,E,C,R,P){let D=!1,B=h(R,C,E);s!==B&&(s=B,c(s.object)),D=p(w,R,C,P),D&&g(w,R,C,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,M(w,E,C,R),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function u(w){return n.deleteVertexArray(w)}function h(w,E,C){let R=C.wireframe===!0,P=i[w.id];P===void 0&&(P={},i[w.id]=P);let D=P[E.id];D===void 0&&(D={},P[E.id]=D);let B=D[R];return B===void 0&&(B=f(l()),D[R]=B),B}function f(w){let E=[],C=[],R=[];for(let P=0;P<t;P++)E[P]=0,C[P]=0,R[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:C,attributeDivisors:R,object:w,attributes:{},index:null}}function p(w,E,C,R){let P=s.attributes,D=E.attributes,B=0,z=C.getAttributes();for(let O in z)if(z[O].location>=0){let te=P[O],H=D[O];if(H===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(H=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(H=w.instanceColor)),te===void 0||te.attribute!==H||H&&te.data!==H.data)return!0;B++}return s.attributesNum!==B||s.index!==R}function g(w,E,C,R){let P={},D=E.attributes,B=0,z=C.getAttributes();for(let O in z)if(z[O].location>=0){let te=D[O];te===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(te=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(te=w.instanceColor));let H={};H.attribute=te,te&&te.data&&(H.data=te.data),P[O]=H,B++}s.attributes=P,s.attributesNum=B,s.index=R}function x(){let w=s.newAttributes;for(let E=0,C=w.length;E<C;E++)w[E]=0}function m(w){d(w,0)}function d(w,E){let C=s.newAttributes,R=s.enabledAttributes,P=s.attributeDivisors;C[w]=1,R[w]===0&&(n.enableVertexAttribArray(w),R[w]=1),P[w]!==E&&(n.vertexAttribDivisor(w,E),P[w]=E)}function v(){let w=s.newAttributes,E=s.enabledAttributes;for(let C=0,R=E.length;C<R;C++)E[C]!==w[C]&&(n.disableVertexAttribArray(C),E[C]=0)}function b(w,E,C,R,P,D,B){B===!0?n.vertexAttribIPointer(w,E,C,P,D):n.vertexAttribPointer(w,E,C,R,P,D)}function M(w,E,C,R){x();let P=R.attributes,D=C.getAttributes(),B=E.defaultAttributeValues;for(let z in D){let O=D[z];if(O.location>=0){let Z=P[z];if(Z===void 0&&(z==="instanceMatrix"&&w.instanceMatrix&&(Z=w.instanceMatrix),z==="instanceColor"&&w.instanceColor&&(Z=w.instanceColor)),Z!==void 0){let te=Z.normalized,H=Z.itemSize,ne=e.get(Z);if(ne===void 0)continue;let de=ne.buffer,ge=ne.type,ae=ne.bytesPerElement,V=ge===n.INT||ge===n.UNSIGNED_INT||Z.gpuType===Ic;if(Z.isInterleavedBufferAttribute){let $=Z.data,J=$.stride,K=Z.offset;if($.isInstancedInterleavedBuffer){for(let ee=0;ee<O.locationSize;ee++)d(O.location+ee,$.meshPerAttribute);w.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ee=0;ee<O.locationSize;ee++)m(O.location+ee);n.bindBuffer(n.ARRAY_BUFFER,de);for(let ee=0;ee<O.locationSize;ee++)b(O.location+ee,H/O.locationSize,ge,te,J*ae,(K+H/O.locationSize*ee)*ae,V)}else{if(Z.isInstancedBufferAttribute){for(let $=0;$<O.locationSize;$++)d(O.location+$,Z.meshPerAttribute);w.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let $=0;$<O.locationSize;$++)m(O.location+$);n.bindBuffer(n.ARRAY_BUFFER,de);for(let $=0;$<O.locationSize;$++)b(O.location+$,H/O.locationSize,ge,te,H*ae,H/O.locationSize*$*ae,V)}}else if(B!==void 0){let te=B[z];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(O.location,te);break;case 3:n.vertexAttrib3fv(O.location,te);break;case 4:n.vertexAttrib4fv(O.location,te);break;default:n.vertexAttrib1fv(O.location,te)}}}}v()}function y(){A();for(let w in i){let E=i[w];for(let C in E){let R=E[C];for(let P in R)u(R[P].object),delete R[P];delete E[C]}delete i[w]}}function _(w){if(i[w.id]===void 0)return;let E=i[w.id];for(let C in E){let R=E[C];for(let P in R)u(R[P].object),delete R[P];delete E[C]}delete i[w.id]}function S(w){for(let E in i){let C=i[E];if(C[w.id]===void 0)continue;let R=C[w.id];for(let P in R)u(R[P].object),delete R[P];delete C[w.id]}}function A(){T(),o=!0,s!==r&&(s=r,c(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:T,dispose:y,releaseStatesOfGeometry:_,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Lb(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,i,1)}function l(c,u,h,f){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Db(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(S){return!(S!==Yn&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let A=S===lo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Pi&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==xi&&!A)}function l(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=g>0,_=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:y,maxSamples:_}}function Ub(n){let e=this,t=null,i=0,r=!1,s=!1,o=new yn,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||i!==0||r;return r=f,i=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,d=n.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{let v=s?0:i,b=v*4,M=d.clippingState||null;l.value=M,M=u(g,f,b,p);for(let y=0;y!==b;++y)M[y]=t[y];d.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,p,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=p+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,M=p;b!==x;++b,M+=4)o.copy(h[b]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Nb(n){let e=new WeakMap;function t(o,a){return a===Ec?o.mapping=ls:a===Cc&&(o.mapping=cs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ec||a===Cc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new nc(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var po=4,eg=[.125,.215,.35,.446,.526,.582],ps=20,Bf=new Ii,tg=new Be,Of=null,kf=0,zf=0,Vf=!1,ds=(1+Math.sqrt(5))/2,fo=1/ds,ng=[new U(-ds,fo,0),new U(ds,fo,0),new U(-fo,0,ds),new U(fo,0,ds),new U(0,ds,-fo),new U(0,ds,fo),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Fb=new U,fu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=Fb}=s;Of=this._renderer.getRenderTarget(),kf=this._renderer.getActiveCubeFace(),zf=this._renderer.getActiveMipmapLevel(),Vf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Of,kf,zf),this._renderer.xr.enabled=Vf,e.scissorTest=!1,uu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ls||e.mapping===cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Of=this._renderer.getRenderTarget(),kf=this._renderer.getActiveCubeFace(),zf=this._renderer.getActiveMipmapLevel(),Vf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ei,minFilter:Ei,generateMipmaps:!1,type:lo,format:Yn,colorSpace:rs,depthBuffer:!1},r=ig(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ig(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bb(s)),this._blurMaterial=Ob(s,e,t)}return r}_compileMaterial(e){let t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,Bf)}_sceneToCubeUV(e,t,i,r,s){let l=new xn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(tg),h.toneMapping=ar,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let x=new Ir({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),m=new pt(new Pr,x),d=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,d=!0):(x.color.copy(tg),d=!0);for(let b=0;b<6;b++){let M=b%3;M===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[b],s.y,s.z)):M===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[b]));let y=this._cubeSize;uu(r,M*y,b>2?y:0,y,y),h.setRenderTarget(r),d&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=f,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ls||e.mapping===cs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=sg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rg());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new pt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;uu(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Bf)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ng[(r-s-1)%ng.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new pt(this._lodPlanes[r],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*ps-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):ps;m>ps&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ps}`);let d=[],v=0;for(let S=0;S<ps;++S){let A=S/x,T=Math.exp(-A*A/2);d.push(T),S===0?v+=T:S<m&&(v+=2*T)}for(let S=0;S<d.length;S++)d[S]=d[S]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-i;let M=this._sizeLods[r],y=3*M*(r>b-po?r-b+po:0),_=4*(this._cubeSize-M);uu(t,y,_,3*M,2*M),l.setRenderTarget(t),l.render(h,Bf)}};function Bb(n){let e=[],t=[],i=[],r=n,s=n-po+1+eg.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>n-po?l=eg[o-n+po-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,x=3,m=2,d=1,v=new Float32Array(x*g*p),b=new Float32Array(m*g*p),M=new Float32Array(d*g*p);for(let _=0;_<p;_++){let S=_%3*2/3-1,A=_>2?0:-1,T=[S,A,0,S+2/3,A,0,S+2/3,A+1,0,S,A,0,S+2/3,A+1,0,S,A+1,0];v.set(T,x*g*_),b.set(f,m*g*_);let w=[_,_,_,_,_,_];M.set(w,d*g*_)}let y=new bt;y.setAttribute("position",new ut(v,x)),y.setAttribute("uv",new ut(b,m)),y.setAttribute("faceIndex",new ut(M,d)),e.push(y),r>po&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ig(n,e,t){let i=new yi(n,e,t);return i.texture.mapping=Ma,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function uu(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Ob(n,e,t){let i=new Float32Array(ps),r=new U(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:ps,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Kf(),fragmentShader:`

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
		`,blending:or,depthTest:!1,depthWrite:!1})}function rg(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kf(),fragmentShader:`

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
		`,blending:or,depthTest:!1,depthWrite:!1})}function sg(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:or,depthTest:!1,depthWrite:!1})}function Kf(){return`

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
	`}function kb(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ec||l===Cc,u=l===ls||l===cs;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new fu(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new fu(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function zb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Ks("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Vb(n,e,t,i){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let p=s.get(f);p&&(e.remove(p),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let p in f)e.update(f[p],n.ARRAY_BUFFER)}function c(h){let f=[],p=h.index,g=h.attributes.position,x=0;if(p!==null){let v=p.array;x=p.version;for(let b=0,M=v.length;b<M;b+=3){let y=v[b+0],_=v[b+1],S=v[b+2];f.push(y,_,_,S,S,y)}}else if(g!==void 0){let v=g.array;x=g.version;for(let b=0,M=v.length/3-1;b<M;b+=3){let y=b+0,_=b+1,S=b+2;f.push(y,_,_,S,S,y)}}else return;let m=new(Lf(f)?ea:Qo)(f,1);m.version=x;let d=s.get(h);d&&e.remove(d),s.set(h,m)}function u(h){let f=s.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Hb(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,p){n.drawElements(i,p,s,f*o),t.update(p,i,1)}function c(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,f*o,g),t.update(p,i,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,i,1)}function h(f,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,f,0,x,0,g);let d=0;for(let v=0;v<g;v++)d+=p[v]*x[v];t.update(d,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Gb(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Wb(n,e,t){let i=new WeakMap,r=new Rt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let T=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let M=a.attributes.position.count*b,y=1;M>e.maxTextureSize&&(y=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let _=new Float32Array(M*y*4*h),S=new jo(_,M,y,h);S.type=xi,S.needsUpdate=!0;let A=b*4;for(let w=0;w<h;w++){let E=m[w],C=d[w],R=v[w],P=M*y*4*w;for(let D=0;D<E.count;D++){let B=D*A;p===!0&&(r.fromBufferAttribute(E,D),_[P+B+0]=r.x,_[P+B+1]=r.y,_[P+B+2]=r.z,_[P+B+3]=0),g===!0&&(r.fromBufferAttribute(C,D),_[P+B+4]=r.x,_[P+B+5]=r.y,_[P+B+6]=r.z,_[P+B+7]=0),x===!0&&(r.fromBufferAttribute(R,D),_[P+B+8]=r.x,_[P+B+9]=r.y,_[P+B+10]=r.z,_[P+B+11]=R.itemSize===4?r.w:1)}}f={count:h,texture:S,size:new Ke(M,y)},i.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Xb(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var wg=new en,og=new ss(1,1),Tg=new jo,Ag=new ec,Eg=new na,ag=[],lg=[],cg=new Float32Array(16),ug=new Float32Array(9),hg=new Float32Array(4);function xo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=ag[r];if(s===void 0&&(s=new Float32Array(r),ag[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function nn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function rn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function pu(n,e){let t=lg[e];t===void 0&&(t=new Int32Array(e),lg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function qb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Yb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2fv(this.addr,e),rn(t,e)}}function Zb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;n.uniform3fv(this.addr,e),rn(t,e)}}function Jb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4fv(this.addr,e),rn(t,e)}}function $b(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,i))return;hg.set(i),n.uniformMatrix2fv(this.addr,!1,hg),rn(t,i)}}function Kb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,i))return;ug.set(i),n.uniformMatrix3fv(this.addr,!1,ug),rn(t,i)}}function jb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,i))return;cg.set(i),n.uniformMatrix4fv(this.addr,!1,cg),rn(t,i)}}function Qb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function eS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2iv(this.addr,e),rn(t,e)}}function tS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3iv(this.addr,e),rn(t,e)}}function nS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4iv(this.addr,e),rn(t,e)}}function iS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function rS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2uiv(this.addr,e),rn(t,e)}}function sS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3uiv(this.addr,e),rn(t,e)}}function oS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4uiv(this.addr,e),rn(t,e)}}function aS(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(og.compareFunction=Rf,s=og):s=wg,t.setTexture2D(e||s,r)}function lS(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Ag,r)}function cS(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Eg,r)}function uS(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Tg,r)}function hS(n){switch(n){case 5126:return qb;case 35664:return Yb;case 35665:return Zb;case 35666:return Jb;case 35674:return $b;case 35675:return Kb;case 35676:return jb;case 5124:case 35670:return Qb;case 35667:case 35671:return eS;case 35668:case 35672:return tS;case 35669:case 35673:return nS;case 5125:return iS;case 36294:return rS;case 36295:return sS;case 36296:return oS;case 35678:case 36198:case 36298:case 36306:case 35682:return aS;case 35679:case 36299:case 36307:return lS;case 35680:case 36300:case 36308:case 36293:return cS;case 36289:case 36303:case 36311:case 36292:return uS}}function fS(n,e){n.uniform1fv(this.addr,e)}function dS(n,e){let t=xo(e,this.size,2);n.uniform2fv(this.addr,t)}function pS(n,e){let t=xo(e,this.size,3);n.uniform3fv(this.addr,t)}function mS(n,e){let t=xo(e,this.size,4);n.uniform4fv(this.addr,t)}function gS(n,e){let t=xo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function xS(n,e){let t=xo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function yS(n,e){let t=xo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function vS(n,e){n.uniform1iv(this.addr,e)}function _S(n,e){n.uniform2iv(this.addr,e)}function MS(n,e){n.uniform3iv(this.addr,e)}function bS(n,e){n.uniform4iv(this.addr,e)}function SS(n,e){n.uniform1uiv(this.addr,e)}function wS(n,e){n.uniform2uiv(this.addr,e)}function TS(n,e){n.uniform3uiv(this.addr,e)}function AS(n,e){n.uniform4uiv(this.addr,e)}function ES(n,e,t){let i=this.cache,r=e.length,s=pu(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||wg,s[o])}function CS(n,e,t){let i=this.cache,r=e.length,s=pu(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Ag,s[o])}function RS(n,e,t){let i=this.cache,r=e.length,s=pu(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Eg,s[o])}function IS(n,e,t){let i=this.cache,r=e.length,s=pu(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Tg,s[o])}function PS(n){switch(n){case 5126:return fS;case 35664:return dS;case 35665:return pS;case 35666:return mS;case 35674:return gS;case 35675:return xS;case 35676:return yS;case 5124:case 35670:return vS;case 35667:case 35671:return _S;case 35668:case 35672:return MS;case 35669:case 35673:return bS;case 5125:return SS;case 36294:return wS;case 36295:return TS;case 36296:return AS;case 35678:case 36198:case 36298:case 36306:case 35682:return ES;case 35679:case 36299:case 36307:return CS;case 35680:case 36300:case 36308:case 36293:return RS;case 36289:case 36303:case 36311:case 36292:return IS}}var Gf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=hS(t.type)}},Wf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=PS(t.type)}},Xf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Hf=/(\w+)(\])?(\[|\.)?/g;function fg(n,e){n.seq.push(e),n.map[e.id]=e}function LS(n,e,t){let i=n.name,r=i.length;for(Hf.lastIndex=0;;){let s=Hf.exec(i),o=Hf.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){fg(t,c===void 0?new Gf(a,n,e):new Wf(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Xf(a),fg(t,h)),t=h}}}var mo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);LS(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function dg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var DS=37297,US=0;function NS(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var pg=new nt;function FS(n){lt._getMatrix(pg,lt.workingColorSpace,n);let e=`mat3( ${pg.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case Jo:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function mg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+NS(n.getShaderSource(e),a)}else return s}function BS(n,e){let t=FS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function OS(n,e){let t;switch(e){case Em:t="Linear";break;case Cm:t="Reinhard";break;case Rm:t="Cineon";break;case Im:t="ACESFilmic";break;case Lm:t="AgX";break;case Dm:t="Neutral";break;case Pm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hu=new U;function kS(){lt.getLuminanceCoefficients(hu);let n=hu.x.toFixed(4),e=hu.y.toFixed(4),t=hu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ca).join(`
`)}function VS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function HS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ca(n){return n!==""}function gg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var GS=/^[ \t]*#include +<([\w\d./]+)>/gm;function qf(n){return n.replace(GS,XS)}var WS=new Map;function XS(n,e){let t=rt[e];if(t===void 0){let i=WS.get(e);if(i!==void 0)t=rt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return qf(t)}var qS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yg(n){return n.replace(qS,YS)}function YS(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function vg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function ZS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===mf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===lm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Vi&&(e="SHADOWMAP_TYPE_VSM"),e}function JS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ls:case cs:e="ENVMAP_TYPE_CUBE";break;case Ma:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $S(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case cs:e="ENVMAP_MODE_REFRACTION";break}return e}function KS(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ac:e="ENVMAP_BLENDING_MULTIPLY";break;case Tm:e="ENVMAP_BLENDING_MIX";break;case Am:e="ENVMAP_BLENDING_ADD";break}return e}function jS(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function QS(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ZS(t),c=JS(t),u=$S(t),h=KS(t),f=jS(t),p=zS(t),g=VS(s),x=r.createProgram(),m,d,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ca).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ca).join(`
`),d.length>0&&(d+=`
`)):(m=[vg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),d=[vg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ar?"#define TONE_MAPPING":"",t.toneMapping!==ar?rt.tonemapping_pars_fragment:"",t.toneMapping!==ar?OS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,BS("linearToOutputTexel",t.outputColorSpace),kS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ca).join(`
`)),o=qf(o),o=gg(o,t),o=xg(o,t),a=qf(a),a=gg(a,t),a=xg(a,t),o=yg(o),a=yg(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===If?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===If?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=v+m+o,M=v+d+a,y=dg(r,r.VERTEX_SHADER,b),_=dg(r,r.FRAGMENT_SHADER,M);r.attachShader(x,y),r.attachShader(x,_),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function S(E){if(n.debug.checkShaderErrors){let C=r.getProgramInfoLog(x)||"",R=r.getShaderInfoLog(y)||"",P=r.getShaderInfoLog(_)||"",D=C.trim(),B=R.trim(),z=P.trim(),O=!0,Z=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,y,_);else{let te=mg(r,y,"vertex"),H=mg(r,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+te+`
`+H)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(B===""||z==="")&&(Z=!1);Z&&(E.diagnostics={runnable:O,programLog:D,vertexShader:{log:B,prefix:m},fragmentShader:{log:z,prefix:d}})}r.deleteShader(y),r.deleteShader(_),A=new mo(r,x),T=HS(r,x)}let A;this.getUniforms=function(){return A===void 0&&S(this),A};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(x,DS)),w},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=US++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=_,this}var e1=0,Yf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Zf(e),t.set(e,i)),i}},Zf=class{constructor(e){this.id=e1++,this.code=e,this.usedTimes=0}};function t1(n,e,t,i,r,s,o){let a=new Qs,l=new Yf,c=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,w,E,C,R){let P=C.fog,D=R.geometry,B=T.isMeshStandardMaterial?C.environment:null,z=(T.isMeshStandardMaterial?t:e).get(T.envMap||B),O=z&&z.mapping===Ma?z.image.height:null,Z=g[T.type];T.precision!==null&&(p=r.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let te=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,H=te!==void 0?te.length:0,ne=0;D.morphAttributes.position!==void 0&&(ne=1),D.morphAttributes.normal!==void 0&&(ne=2),D.morphAttributes.color!==void 0&&(ne=3);let de,ge,ae,V;if(Z){let xt=Hi[Z];de=xt.vertexShader,ge=xt.fragmentShader}else de=T.vertexShader,ge=T.fragmentShader,l.update(T),ae=l.getVertexShaderID(T),V=l.getFragmentShaderID(T);let $=n.getRenderTarget(),J=n.state.buffers.depth.getReversed(),K=R.isInstancedMesh===!0,ee=R.isBatchedMesh===!0,Ie=!!T.map,qe=!!T.matcap,F=!!z,Je=!!T.aoMap,Ce=!!T.lightMap,Se=!!T.bumpMap,pe=!!T.normalMap,Qe=!!T.displacementMap,_e=!!T.emissiveMap,Ee=!!T.metalnessMap,_t=!!T.roughnessMap,st=T.anisotropy>0,N=T.clearcoat>0,I=T.dispersion>0,X=T.iridescence>0,Q=T.sheen>0,se=T.transmission>0,j=st&&!!T.anisotropyMap,Ve=N&&!!T.clearcoatMap,me=N&&!!T.clearcoatNormalMap,Oe=N&&!!T.clearcoatRoughnessMap,ke=X&&!!T.iridescenceMap,he=X&&!!T.iridescenceThicknessMap,we=Q&&!!T.sheenColorMap,$e=Q&&!!T.sheenRoughnessMap,ze=!!T.specularMap,Me=!!T.specularColorMap,it=!!T.specularIntensityMap,k=se&&!!T.transmissionMap,fe=se&&!!T.thicknessMap,xe=!!T.gradientMap,De=!!T.alphaMap,le=T.alphaTest>0,ie=!!T.alphaHash,Fe=!!T.extensions,et=ar;T.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(et=n.toneMapping);let At={shaderID:Z,shaderType:T.type,shaderName:T.name,vertexShader:de,fragmentShader:ge,defines:T.defines,customVertexShaderID:ae,customFragmentShaderID:V,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:ee,batchingColor:ee&&R._colorsTexture!==null,instancing:K,instancingColor:K&&R.instanceColor!==null,instancingMorph:K&&R.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:rs,alphaToCoverage:!!T.alphaToCoverage,map:Ie,matcap:qe,envMap:F,envMapMode:F&&z.mapping,envMapCubeUVHeight:O,aoMap:Je,lightMap:Ce,bumpMap:Se,normalMap:pe,displacementMap:f&&Qe,emissiveMap:_e,normalMapObjectSpace:pe&&T.normalMapType===Bm,normalMapTangentSpace:pe&&T.normalMapType===Cf,metalnessMap:Ee,roughnessMap:_t,anisotropy:st,anisotropyMap:j,clearcoat:N,clearcoatMap:Ve,clearcoatNormalMap:me,clearcoatRoughnessMap:Oe,dispersion:I,iridescence:X,iridescenceMap:ke,iridescenceThicknessMap:he,sheen:Q,sheenColorMap:we,sheenRoughnessMap:$e,specularMap:ze,specularColorMap:Me,specularIntensityMap:it,transmission:se,transmissionMap:k,thicknessMap:fe,gradientMap:xe,opaque:T.transparent===!1&&T.blending===ns&&T.alphaToCoverage===!1,alphaMap:De,alphaTest:le,alphaHash:ie,combine:T.combine,mapUv:Ie&&x(T.map.channel),aoMapUv:Je&&x(T.aoMap.channel),lightMapUv:Ce&&x(T.lightMap.channel),bumpMapUv:Se&&x(T.bumpMap.channel),normalMapUv:pe&&x(T.normalMap.channel),displacementMapUv:Qe&&x(T.displacementMap.channel),emissiveMapUv:_e&&x(T.emissiveMap.channel),metalnessMapUv:Ee&&x(T.metalnessMap.channel),roughnessMapUv:_t&&x(T.roughnessMap.channel),anisotropyMapUv:j&&x(T.anisotropyMap.channel),clearcoatMapUv:Ve&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:me&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:he&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:we&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:$e&&x(T.sheenRoughnessMap.channel),specularMapUv:ze&&x(T.specularMap.channel),specularColorMapUv:Me&&x(T.specularColorMap.channel),specularIntensityMapUv:it&&x(T.specularIntensityMap.channel),transmissionMapUv:k&&x(T.transmissionMap.channel),thicknessMapUv:fe&&x(T.thicknessMap.channel),alphaMapUv:De&&x(T.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(pe||st),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!D.attributes.uv&&(Ie||De),fog:!!P,useFog:T.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:J,skinning:R.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:ne,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:et,decodeVideoTexture:Ie&&T.map.isVideoTexture===!0&&lt.getTransfer(T.map.colorSpace)===vt,decodeVideoTextureEmissive:_e&&T.emissiveMap.isVideoTexture===!0&&lt.getTransfer(T.emissiveMap.colorSpace)===vt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Ht,flipSided:T.side===Mn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Fe&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&T.extensions.multiDraw===!0||ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return At.vertexUv1s=c.has(1),At.vertexUv2s=c.has(2),At.vertexUv3s=c.has(3),c.clear(),At}function d(T){let w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(let E in T.defines)w.push(E),w.push(T.defines[E]);return T.isRawShaderMaterial===!1&&(v(w,T),b(w,T),w.push(n.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function v(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function b(T,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),T.push(a.mask)}function M(T){let w=g[T.type],E;if(w){let C=Hi[w];E=Zm.clone(C.uniforms)}else E=T.uniforms;return E}function y(T,w){let E;for(let C=0,R=u.length;C<R;C++){let P=u[C];if(P.cacheKey===w){E=P,++E.usedTimes;break}}return E===void 0&&(E=new QS(n,w,T,s),u.push(E)),E}function _(T){if(--T.usedTimes===0){let w=u.indexOf(T);u[w]=u[u.length-1],u.pop(),T.destroy()}}function S(T){l.remove(T)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:M,acquireProgram:y,releaseProgram:_,releaseShaderCache:S,programs:u,dispose:A}}function n1(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function i1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function _g(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Mg(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,f,p,g,x,m){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},n[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=x,d.group=m),e++,d}function a(h,f,p,g,x,m){let d=o(h,f,p,g,x,m);p.transmission>0?i.push(d):p.transparent===!0?r.push(d):t.push(d)}function l(h,f,p,g,x,m){let d=o(h,f,p,g,x,m);p.transmission>0?i.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function c(h,f){t.length>1&&t.sort(h||i1),i.length>1&&i.sort(f||_g),r.length>1&&r.sort(f||_g)}function u(){for(let h=e,f=n.length;h<f;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function r1(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Mg,n.set(i,[o])):r>=s.length?(o=new Mg,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function s1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Be};break;case"SpotLight":t={position:new U,direction:new U,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function o1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var a1=0;function l1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function c1(n){let e=new s1,t=o1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let r=new U,s=new Pe,o=new Pe;function a(c){let u=0,h=0,f=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,v=0,b=0,M=0,y=0,_=0,S=0;c.sort(l1);for(let T=0,w=c.length;T<w;T++){let E=c[T],C=E.color,R=E.intensity,P=E.distance,D=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=C.r*R,h+=C.g*R,f+=C.b*R;else if(E.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(E.sh.coefficients[B],R);S++}else if(E.isDirectionalLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let z=E.shadow,O=t.get(E);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,i.directionalShadow[p]=O,i.directionalShadowMap[p]=D,i.directionalShadowMatrix[p]=E.shadow.matrix,v++}i.directional[p]=B,p++}else if(E.isSpotLight){let B=e.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(C).multiplyScalar(R),B.distance=P,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,i.spot[x]=B;let z=E.shadow;if(E.map&&(i.spotLightMap[y]=E.map,y++,z.updateMatrices(E),E.castShadow&&_++),i.spotLightMatrix[x]=z.matrix,E.castShadow){let O=t.get(E);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,i.spotShadow[x]=O,i.spotShadowMap[x]=D,M++}x++}else if(E.isRectAreaLight){let B=e.get(E);B.color.copy(C).multiplyScalar(R),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),i.rectArea[m]=B,m++}else if(E.isPointLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){let z=E.shadow,O=t.get(E);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,O.shadowCameraNear=z.camera.near,O.shadowCameraFar=z.camera.far,i.pointShadow[g]=O,i.pointShadowMap[g]=D,i.pointShadowMatrix[g]=E.shadow.matrix,b++}i.point[g]=B,g++}else if(E.isHemisphereLight){let B=e.get(E);B.skyColor.copy(E.color).multiplyScalar(R),B.groundColor.copy(E.groundColor).multiplyScalar(R),i.hemi[d]=B,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let A=i.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==d||A.numDirectionalShadows!==v||A.numPointShadows!==b||A.numSpotShadows!==M||A.numSpotMaps!==y||A.numLightProbes!==S)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=M+y-_,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=S,A.directionalLength=p,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=d,A.numDirectionalShadows=v,A.numPointShadows=b,A.numSpotShadows=M,A.numSpotMaps=y,A.numLightProbes=S,i.version=a1++)}function l(c,u){let h=0,f=0,p=0,g=0,x=0,m=u.matrixWorldInverse;for(let d=0,v=c.length;d<v;d++){let b=c[d];if(b.isDirectionalLight){let M=i.directional[h];M.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),h++}else if(b.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),o.identity(),s.copy(b.matrixWorld),s.premultiply(m),o.extractRotation(s),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let M=i.hemi[x];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function bg(n){let e=new c1(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function u1(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new bg(n),e.set(r,[a])):s>=o.length?(a=new bg(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var h1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f1=`uniform sampler2D shadow_pass;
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
}`;function d1(n,e,t){let i=new Lr,r=new Ke,s=new Ke,o=new Rt,a=new oo({depthPacking:Fm}),l=new oc,c={},u=t.maxTextureSize,h={[Xn]:Mn,[Mn]:Xn,[Ht]:Ht},f=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:h1,fragmentShader:f1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new bt;g.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new pt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mf;let d=this.type;this.render=function(_,S,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;let T=n.getRenderTarget(),w=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),C=n.state;C.setBlending(or),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let R=d!==Vi&&this.type===Vi,P=d===Vi&&this.type!==Vi;for(let D=0,B=_.length;D<B;D++){let z=_[D],O=z.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let Z=O.getFrameExtents();if(r.multiply(Z),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Z.x),r.x=s.x*Z.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Z.y),r.y=s.y*Z.y,O.mapSize.y=s.y)),O.map===null||R===!0||P===!0){let H=this.type!==Vi?{minFilter:qn,magFilter:qn}:{};O.map!==null&&O.map.dispose(),O.map=new yi(r.x,r.y,H),O.map.texture.name=z.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let te=O.getViewportCount();for(let H=0;H<te;H++){let ne=O.getViewport(H);o.set(s.x*ne.x,s.y*ne.y,s.x*ne.z,s.y*ne.w),C.viewport(o),O.updateMatrices(z,H),i=O.getFrustum(),M(S,A,O.camera,z,this.type)}O.isPointLightShadow!==!0&&this.type===Vi&&v(O,A),O.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(T,w,E)};function v(_,S){let A=e.update(x);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new yi(r.x,r.y)),f.uniforms.shadow_pass.value=_.map.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(S,null,A,f,x,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(S,null,A,p,x,null)}function b(_,S,A,T){let w=null,E=A.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(E!==void 0)w=E;else if(w=A.isPointLight===!0?l:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let C=w.uuid,R=S.uuid,P=c[C];P===void 0&&(P={},c[C]=P);let D=P[R];D===void 0&&(D=w.clone(),P[R]=D,S.addEventListener("dispose",y)),w=D}if(w.visible=S.visible,w.wireframe=S.wireframe,T===Vi?w.side=S.shadowSide!==null?S.shadowSide:S.side:w.side=S.shadowSide!==null?S.shadowSide:h[S.side],w.alphaMap=S.alphaMap,w.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,w.map=S.map,w.clipShadows=S.clipShadows,w.clippingPlanes=S.clippingPlanes,w.clipIntersection=S.clipIntersection,w.displacementMap=S.displacementMap,w.displacementScale=S.displacementScale,w.displacementBias=S.displacementBias,w.wireframeLinewidth=S.wireframeLinewidth,w.linewidth=S.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let C=n.properties.get(w);C.light=A}return w}function M(_,S,A,T,w){if(_.visible===!1)return;if(_.layers.test(S.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&w===Vi)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,_.matrixWorld);let R=e.update(_),P=_.material;if(Array.isArray(P)){let D=R.groups;for(let B=0,z=D.length;B<z;B++){let O=D[B],Z=P[O.materialIndex];if(Z&&Z.visible){let te=b(_,Z,T,w);_.onBeforeShadow(n,_,S,A,R,te,O),n.renderBufferDirect(A,null,R,te,_,O),_.onAfterShadow(n,_,S,A,R,te,O)}}}else if(P.visible){let D=b(_,P,T,w);_.onBeforeShadow(n,_,S,A,R,D,null),n.renderBufferDirect(A,null,R,D,_,null),_.onAfterShadow(n,_,S,A,R,D,null)}}let C=_.children;for(let R=0,P=C.length;R<P;R++)M(C[R],S,A,T,w)}function y(_){_.target.removeEventListener("dispose",y);for(let A in c){let T=c[A],w=_.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}var p1={[vc]:_c,[Mc]:wc,[bc]:Tc,[is]:Sc,[_c]:vc,[wc]:Mc,[Tc]:bc,[Sc]:is};function m1(n,e){function t(){let k=!1,fe=new Rt,xe=null,De=new Rt(0,0,0,0);return{setMask:function(le){xe!==le&&!k&&(n.colorMask(le,le,le,le),xe=le)},setLocked:function(le){k=le},setClear:function(le,ie,Fe,et,At){At===!0&&(le*=et,ie*=et,Fe*=et),fe.set(le,ie,Fe,et),De.equals(fe)===!1&&(n.clearColor(le,ie,Fe,et),De.copy(fe))},reset:function(){k=!1,xe=null,De.set(-1,0,0,0)}}}function i(){let k=!1,fe=!1,xe=null,De=null,le=null;return{setReversed:function(ie){if(fe!==ie){let Fe=e.get("EXT_clip_control");ie?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),fe=ie;let et=le;le=null,this.setClear(et)}},getReversed:function(){return fe},setTest:function(ie){ie?$(n.DEPTH_TEST):J(n.DEPTH_TEST)},setMask:function(ie){xe!==ie&&!k&&(n.depthMask(ie),xe=ie)},setFunc:function(ie){if(fe&&(ie=p1[ie]),De!==ie){switch(ie){case vc:n.depthFunc(n.NEVER);break;case _c:n.depthFunc(n.ALWAYS);break;case Mc:n.depthFunc(n.LESS);break;case is:n.depthFunc(n.LEQUAL);break;case bc:n.depthFunc(n.EQUAL);break;case Sc:n.depthFunc(n.GEQUAL);break;case wc:n.depthFunc(n.GREATER);break;case Tc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}De=ie}},setLocked:function(ie){k=ie},setClear:function(ie){le!==ie&&(fe&&(ie=1-ie),n.clearDepth(ie),le=ie)},reset:function(){k=!1,xe=null,De=null,le=null,fe=!1}}}function r(){let k=!1,fe=null,xe=null,De=null,le=null,ie=null,Fe=null,et=null,At=null;return{setTest:function(xt){k||(xt?$(n.STENCIL_TEST):J(n.STENCIL_TEST))},setMask:function(xt){fe!==xt&&!k&&(n.stencilMask(xt),fe=xt)},setFunc:function(xt,$i,Bi){(xe!==xt||De!==$i||le!==Bi)&&(n.stencilFunc(xt,$i,Bi),xe=xt,De=$i,le=Bi)},setOp:function(xt,$i,Bi){(ie!==xt||Fe!==$i||et!==Bi)&&(n.stencilOp(xt,$i,Bi),ie=xt,Fe=$i,et=Bi)},setLocked:function(xt){k=xt},setClear:function(xt){At!==xt&&(n.clearStencil(xt),At=xt)},reset:function(){k=!1,fe=null,xe=null,De=null,le=null,ie=null,Fe=null,et=null,At=null}}}let s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,v=null,b=null,M=null,y=null,_=null,S=new Be(0,0,0),A=0,T=!1,w=null,E=null,C=null,R=null,P=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,z=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(O)[1]),B=z>=1):O.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),B=z>=2);let Z=null,te={},H=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),de=new Rt().fromArray(H),ge=new Rt().fromArray(ne);function ae(k,fe,xe,De){let le=new Uint8Array(4),ie=n.createTexture();n.bindTexture(k,ie),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<xe;Fe++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,De,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(fe+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return ie}let V={};V[n.TEXTURE_2D]=ae(n.TEXTURE_2D,n.TEXTURE_2D,1),V[n.TEXTURE_CUBE_MAP]=ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[n.TEXTURE_2D_ARRAY]=ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),V[n.TEXTURE_3D]=ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(n.DEPTH_TEST),o.setFunc(is),Se(!1),pe(pf),$(n.CULL_FACE),Je(or);function $(k){u[k]!==!0&&(n.enable(k),u[k]=!0)}function J(k){u[k]!==!1&&(n.disable(k),u[k]=!1)}function K(k,fe){return h[k]!==fe?(n.bindFramebuffer(k,fe),h[k]=fe,k===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=fe),k===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=fe),!0):!1}function ee(k,fe){let xe=p,De=!1;if(k){xe=f.get(fe),xe===void 0&&(xe=[],f.set(fe,xe));let le=k.textures;if(xe.length!==le.length||xe[0]!==n.COLOR_ATTACHMENT0){for(let ie=0,Fe=le.length;ie<Fe;ie++)xe[ie]=n.COLOR_ATTACHMENT0+ie;xe.length=le.length,De=!0}}else xe[0]!==n.BACK&&(xe[0]=n.BACK,De=!0);De&&n.drawBuffers(xe)}function Ie(k){return g!==k?(n.useProgram(k),g=k,!0):!1}let qe={[Cr]:n.FUNC_ADD,[cm]:n.FUNC_SUBTRACT,[um]:n.FUNC_REVERSE_SUBTRACT};qe[hm]=n.MIN,qe[fm]=n.MAX;let F={[yc]:n.ZERO,[dm]:n.ONE,[pm]:n.SRC_COLOR,[Zl]:n.SRC_ALPHA,[_m]:n.SRC_ALPHA_SATURATE,[ym]:n.DST_COLOR,[gm]:n.DST_ALPHA,[mm]:n.ONE_MINUS_SRC_COLOR,[Zs]:n.ONE_MINUS_SRC_ALPHA,[vm]:n.ONE_MINUS_DST_COLOR,[xm]:n.ONE_MINUS_DST_ALPHA,[Mm]:n.CONSTANT_COLOR,[bm]:n.ONE_MINUS_CONSTANT_COLOR,[Sm]:n.CONSTANT_ALPHA,[wm]:n.ONE_MINUS_CONSTANT_ALPHA};function Je(k,fe,xe,De,le,ie,Fe,et,At,xt){if(k===or){x===!0&&(J(n.BLEND),x=!1);return}if(x===!1&&($(n.BLEND),x=!0),k!==xc){if(k!==m||xt!==T){if((d!==Cr||M!==Cr)&&(n.blendEquation(n.FUNC_ADD),d=Cr,M=Cr),xt)switch(k){case ns:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gf:n.blendFunc(n.ONE,n.ONE);break;case xf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ns:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case xf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}v=null,b=null,y=null,_=null,S.set(0,0,0),A=0,m=k,T=xt}return}le=le||fe,ie=ie||xe,Fe=Fe||De,(fe!==d||le!==M)&&(n.blendEquationSeparate(qe[fe],qe[le]),d=fe,M=le),(xe!==v||De!==b||ie!==y||Fe!==_)&&(n.blendFuncSeparate(F[xe],F[De],F[ie],F[Fe]),v=xe,b=De,y=ie,_=Fe),(et.equals(S)===!1||At!==A)&&(n.blendColor(et.r,et.g,et.b,At),S.copy(et),A=At),m=k,T=!1}function Ce(k,fe){k.side===Ht?J(n.CULL_FACE):$(n.CULL_FACE);let xe=k.side===Mn;fe&&(xe=!xe),Se(xe),k.blending===ns&&k.transparent===!1?Je(or):Je(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);let De=k.stencilWrite;a.setTest(De),De&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),_e(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):J(n.SAMPLE_ALPHA_TO_COVERAGE)}function Se(k){w!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),w=k)}function pe(k){k!==om?($(n.CULL_FACE),k!==E&&(k===pf?n.cullFace(n.BACK):k===am?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):J(n.CULL_FACE),E=k}function Qe(k){k!==C&&(B&&n.lineWidth(k),C=k)}function _e(k,fe,xe){k?($(n.POLYGON_OFFSET_FILL),(R!==fe||P!==xe)&&(n.polygonOffset(fe,xe),R=fe,P=xe)):J(n.POLYGON_OFFSET_FILL)}function Ee(k){k?$(n.SCISSOR_TEST):J(n.SCISSOR_TEST)}function _t(k){k===void 0&&(k=n.TEXTURE0+D-1),Z!==k&&(n.activeTexture(k),Z=k)}function st(k,fe,xe){xe===void 0&&(Z===null?xe=n.TEXTURE0+D-1:xe=Z);let De=te[xe];De===void 0&&(De={type:void 0,texture:void 0},te[xe]=De),(De.type!==k||De.texture!==fe)&&(Z!==xe&&(n.activeTexture(xe),Z=xe),n.bindTexture(k,fe||V[k]),De.type=k,De.texture=fe)}function N(){let k=te[Z];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function I(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function se(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ve(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function me(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Oe(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ke(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function he(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function we(k){de.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),de.copy(k))}function $e(k){ge.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),ge.copy(k))}function ze(k,fe){let xe=c.get(fe);xe===void 0&&(xe=new WeakMap,c.set(fe,xe));let De=xe.get(k);De===void 0&&(De=n.getUniformBlockIndex(fe,k.name),xe.set(k,De))}function Me(k,fe){let De=c.get(fe).get(k);l.get(fe)!==De&&(n.uniformBlockBinding(fe,De,k.__bindingPointIndex),l.set(fe,De))}function it(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Z=null,te={},h={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,v=null,b=null,M=null,y=null,_=null,S=new Be(0,0,0),A=0,T=!1,w=null,E=null,C=null,R=null,P=null,de.set(0,0,n.canvas.width,n.canvas.height),ge.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:$,disable:J,bindFramebuffer:K,drawBuffers:ee,useProgram:Ie,setBlending:Je,setMaterial:Ce,setFlipSided:Se,setCullFace:pe,setLineWidth:Qe,setPolygonOffset:_e,setScissorTest:Ee,activeTexture:_t,bindTexture:st,unbindTexture:N,compressedTexImage2D:I,compressedTexImage3D:X,texImage2D:ke,texImage3D:he,updateUBOMapping:ze,uniformBlockBinding:Me,texStorage2D:me,texStorage3D:Oe,texSubImage2D:Q,texSubImage3D:se,compressedTexSubImage2D:j,compressedTexSubImage3D:Ve,scissor:we,viewport:$e,reset:it}}function g1(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ke,u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,I){return p?new OffscreenCanvas(N,I):Ko("canvas")}function x(N,I,X){let Q=1,se=st(N);if((se.width>X||se.height>X)&&(Q=X/Math.max(se.width,se.height)),Q<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let j=Math.floor(Q*se.width),Ve=Math.floor(Q*se.height);h===void 0&&(h=g(j,Ve));let me=I?g(j,Ve):h;return me.width=j,me.height=Ve,me.getContext("2d").drawImage(N,0,0,j,Ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+j+"x"+Ve+")."),me}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),N;return N}function m(N){return N.generateMipmaps}function d(N){n.generateMipmap(N)}function v(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(N,I,X,Q,se=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let j=I;if(I===n.RED&&(X===n.FLOAT&&(j=n.R32F),X===n.HALF_FLOAT&&(j=n.R16F),X===n.UNSIGNED_BYTE&&(j=n.R8)),I===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.R8UI),X===n.UNSIGNED_SHORT&&(j=n.R16UI),X===n.UNSIGNED_INT&&(j=n.R32UI),X===n.BYTE&&(j=n.R8I),X===n.SHORT&&(j=n.R16I),X===n.INT&&(j=n.R32I)),I===n.RG&&(X===n.FLOAT&&(j=n.RG32F),X===n.HALF_FLOAT&&(j=n.RG16F),X===n.UNSIGNED_BYTE&&(j=n.RG8)),I===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.RG8UI),X===n.UNSIGNED_SHORT&&(j=n.RG16UI),X===n.UNSIGNED_INT&&(j=n.RG32UI),X===n.BYTE&&(j=n.RG8I),X===n.SHORT&&(j=n.RG16I),X===n.INT&&(j=n.RG32I)),I===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.RGB8UI),X===n.UNSIGNED_SHORT&&(j=n.RGB16UI),X===n.UNSIGNED_INT&&(j=n.RGB32UI),X===n.BYTE&&(j=n.RGB8I),X===n.SHORT&&(j=n.RGB16I),X===n.INT&&(j=n.RGB32I)),I===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),X===n.UNSIGNED_INT&&(j=n.RGBA32UI),X===n.BYTE&&(j=n.RGBA8I),X===n.SHORT&&(j=n.RGBA16I),X===n.INT&&(j=n.RGBA32I)),I===n.RGB&&(X===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),I===n.RGBA){let Ve=se?Jo:lt.getTransfer(Q);X===n.FLOAT&&(j=n.RGBA32F),X===n.HALF_FLOAT&&(j=n.RGBA16F),X===n.UNSIGNED_BYTE&&(j=Ve===vt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function M(N,I){let X;return N?I===null||I===lr||I===co?X=n.DEPTH24_STENCIL8:I===xi?X=n.DEPTH32F_STENCIL8:I===ao&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===lr||I===co?X=n.DEPTH_COMPONENT24:I===xi?X=n.DEPTH_COMPONENT32F:I===ao&&(X=n.DEPTH_COMPONENT16),X}function y(N,I){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==qn&&N.minFilter!==Ei?Math.log2(Math.max(I.width,I.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?I.mipmaps.length:1}function _(N){let I=N.target;I.removeEventListener("dispose",_),A(I),I.isVideoTexture&&u.delete(I)}function S(N){let I=N.target;I.removeEventListener("dispose",S),w(I)}function A(N){let I=i.get(N);if(I.__webglInit===void 0)return;let X=N.source,Q=f.get(X);if(Q){let se=Q[I.__cacheKey];se.usedTimes--,se.usedTimes===0&&T(N),Object.keys(Q).length===0&&f.delete(X)}i.remove(N)}function T(N){let I=i.get(N);n.deleteTexture(I.__webglTexture);let X=N.source,Q=f.get(X);delete Q[I.__cacheKey],o.memory.textures--}function w(N){let I=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(I.__webglFramebuffer[Q]))for(let se=0;se<I.__webglFramebuffer[Q].length;se++)n.deleteFramebuffer(I.__webglFramebuffer[Q][se]);else n.deleteFramebuffer(I.__webglFramebuffer[Q]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[Q])}else{if(Array.isArray(I.__webglFramebuffer))for(let Q=0;Q<I.__webglFramebuffer.length;Q++)n.deleteFramebuffer(I.__webglFramebuffer[Q]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let Q=0;Q<I.__webglColorRenderbuffer.length;Q++)I.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[Q]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let X=N.textures;for(let Q=0,se=X.length;Q<se;Q++){let j=i.get(X[Q]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(X[Q])}i.remove(N)}let E=0;function C(){E=0}function R(){let N=E;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),E+=1,N}function P(N){let I=[];return I.push(N.wrapS),I.push(N.wrapT),I.push(N.wrapR||0),I.push(N.magFilter),I.push(N.minFilter),I.push(N.anisotropy),I.push(N.internalFormat),I.push(N.format),I.push(N.type),I.push(N.generateMipmaps),I.push(N.premultiplyAlpha),I.push(N.flipY),I.push(N.unpackAlignment),I.push(N.colorSpace),I.join()}function D(N,I){let X=i.get(N);if(N.isVideoTexture&&Ee(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&X.__version!==N.version){let Q=N.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(X,N,I);return}}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+I)}function B(N,I){let X=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){V(X,N,I);return}t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+I)}function z(N,I){let X=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){V(X,N,I);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+I)}function O(N,I){let X=i.get(N);if(N.version>0&&X.__version!==N.version){$(X,N,I);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+I)}let Z={[Jl]:n.REPEAT,[Er]:n.CLAMP_TO_EDGE,[$l]:n.MIRRORED_REPEAT},te={[qn]:n.NEAREST,[Um]:n.NEAREST_MIPMAP_NEAREST,[ba]:n.NEAREST_MIPMAP_LINEAR,[Ei]:n.LINEAR,[Rc]:n.LINEAR_MIPMAP_NEAREST,[Fr]:n.LINEAR_MIPMAP_LINEAR},H={[Om]:n.NEVER,[Wm]:n.ALWAYS,[km]:n.LESS,[Rf]:n.LEQUAL,[zm]:n.EQUAL,[Gm]:n.GEQUAL,[Vm]:n.GREATER,[Hm]:n.NOTEQUAL};function ne(N,I){if(I.type===xi&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===Ei||I.magFilter===Rc||I.magFilter===ba||I.magFilter===Fr||I.minFilter===Ei||I.minFilter===Rc||I.minFilter===ba||I.minFilter===Fr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,Z[I.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,Z[I.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,Z[I.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,te[I.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,te[I.minFilter]),I.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,H[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===qn||I.minFilter!==ba&&I.minFilter!==Fr||I.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,r.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function de(N,I){let X=!1;N.__webglInit===void 0&&(N.__webglInit=!0,I.addEventListener("dispose",_));let Q=I.source,se=f.get(Q);se===void 0&&(se={},f.set(Q,se));let j=P(I);if(j!==N.__cacheKey){se[j]===void 0&&(se[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),se[j].usedTimes++;let Ve=se[N.__cacheKey];Ve!==void 0&&(se[N.__cacheKey].usedTimes--,Ve.usedTimes===0&&T(I)),N.__cacheKey=j,N.__webglTexture=se[j].texture}return X}function ge(N,I,X){return Math.floor(Math.floor(N/X)/I)}function ae(N,I,X,Q){let j=N.updateRanges;if(j.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,X,Q,I.data);else{j.sort((he,we)=>he.start-we.start);let Ve=0;for(let he=1;he<j.length;he++){let we=j[Ve],$e=j[he],ze=we.start+we.count,Me=ge($e.start,I.width,4),it=ge(we.start,I.width,4);$e.start<=ze+1&&Me===it&&ge($e.start+$e.count-1,I.width,4)===Me?we.count=Math.max(we.count,$e.start+$e.count-we.start):(++Ve,j[Ve]=$e)}j.length=Ve+1;let me=n.getParameter(n.UNPACK_ROW_LENGTH),Oe=n.getParameter(n.UNPACK_SKIP_PIXELS),ke=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let he=0,we=j.length;he<we;he++){let $e=j[he],ze=Math.floor($e.start/4),Me=Math.ceil($e.count/4),it=ze%I.width,k=Math.floor(ze/I.width),fe=Me,xe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,it),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),t.texSubImage2D(n.TEXTURE_2D,0,it,k,fe,xe,X,Q,I.data)}N.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,me),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Oe),n.pixelStorei(n.UNPACK_SKIP_ROWS,ke)}}function V(N,I,X){let Q=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(Q=n.TEXTURE_3D);let se=de(N,I),j=I.source;t.bindTexture(Q,N.__webglTexture,n.TEXTURE0+X);let Ve=i.get(j);if(j.version!==Ve.__version||se===!0){t.activeTexture(n.TEXTURE0+X);let me=lt.getPrimaries(lt.workingColorSpace),Oe=I.colorSpace===cr?null:lt.getPrimaries(I.colorSpace),ke=I.colorSpace===cr||me===Oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let he=x(I.image,!1,r.maxTextureSize);he=_t(I,he);let we=s.convert(I.format,I.colorSpace),$e=s.convert(I.type),ze=b(I.internalFormat,we,$e,I.colorSpace,I.isVideoTexture);ne(Q,I);let Me,it=I.mipmaps,k=I.isVideoTexture!==!0,fe=Ve.__version===void 0||se===!0,xe=j.dataReady,De=y(I,he);if(I.isDepthTexture)ze=M(I.format===uo,I.type),fe&&(k?t.texStorage2D(n.TEXTURE_2D,1,ze,he.width,he.height):t.texImage2D(n.TEXTURE_2D,0,ze,he.width,he.height,0,we,$e,null));else if(I.isDataTexture)if(it.length>0){k&&fe&&t.texStorage2D(n.TEXTURE_2D,De,ze,it[0].width,it[0].height);for(let le=0,ie=it.length;le<ie;le++)Me=it[le],k?xe&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Me.width,Me.height,we,$e,Me.data):t.texImage2D(n.TEXTURE_2D,le,ze,Me.width,Me.height,0,we,$e,Me.data);I.generateMipmaps=!1}else k?(fe&&t.texStorage2D(n.TEXTURE_2D,De,ze,he.width,he.height),xe&&ae(I,he,we,$e)):t.texImage2D(n.TEXTURE_2D,0,ze,he.width,he.height,0,we,$e,he.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){k&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,De,ze,it[0].width,it[0].height,he.depth);for(let le=0,ie=it.length;le<ie;le++)if(Me=it[le],I.format!==Yn)if(we!==null)if(k){if(xe)if(I.layerUpdates.size>0){let Fe=Ff(Me.width,Me.height,I.format,I.type);for(let et of I.layerUpdates){let At=Me.data.subarray(et*Fe/Me.data.BYTES_PER_ELEMENT,(et+1)*Fe/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,et,Me.width,Me.height,1,we,At)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Me.width,Me.height,he.depth,we,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,ze,Me.width,Me.height,he.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?xe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Me.width,Me.height,he.depth,we,$e,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,ze,Me.width,Me.height,he.depth,0,we,$e,Me.data)}else{k&&fe&&t.texStorage2D(n.TEXTURE_2D,De,ze,it[0].width,it[0].height);for(let le=0,ie=it.length;le<ie;le++)Me=it[le],I.format!==Yn?we!==null?k?xe&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,Me.width,Me.height,we,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,le,ze,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?xe&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Me.width,Me.height,we,$e,Me.data):t.texImage2D(n.TEXTURE_2D,le,ze,Me.width,Me.height,0,we,$e,Me.data)}else if(I.isDataArrayTexture)if(k){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,De,ze,he.width,he.height,he.depth),xe)if(I.layerUpdates.size>0){let le=Ff(he.width,he.height,I.format,I.type);for(let ie of I.layerUpdates){let Fe=he.data.subarray(ie*le/he.data.BYTES_PER_ELEMENT,(ie+1)*le/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,he.width,he.height,1,we,$e,Fe)}I.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,we,$e,he.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ze,he.width,he.height,he.depth,0,we,$e,he.data);else if(I.isData3DTexture)k?(fe&&t.texStorage3D(n.TEXTURE_3D,De,ze,he.width,he.height,he.depth),xe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,we,$e,he.data)):t.texImage3D(n.TEXTURE_3D,0,ze,he.width,he.height,he.depth,0,we,$e,he.data);else if(I.isFramebufferTexture){if(fe)if(k)t.texStorage2D(n.TEXTURE_2D,De,ze,he.width,he.height);else{let le=he.width,ie=he.height;for(let Fe=0;Fe<De;Fe++)t.texImage2D(n.TEXTURE_2D,Fe,ze,le,ie,0,we,$e,null),le>>=1,ie>>=1}}else if(it.length>0){if(k&&fe){let le=st(it[0]);t.texStorage2D(n.TEXTURE_2D,De,ze,le.width,le.height)}for(let le=0,ie=it.length;le<ie;le++)Me=it[le],k?xe&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,we,$e,Me):t.texImage2D(n.TEXTURE_2D,le,ze,we,$e,Me);I.generateMipmaps=!1}else if(k){if(fe){let le=st(he);t.texStorage2D(n.TEXTURE_2D,De,ze,le.width,le.height)}xe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,$e,he)}else t.texImage2D(n.TEXTURE_2D,0,ze,we,$e,he);m(I)&&d(Q),Ve.__version=j.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function $(N,I,X){if(I.image.length!==6)return;let Q=de(N,I),se=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+X);let j=i.get(se);if(se.version!==j.__version||Q===!0){t.activeTexture(n.TEXTURE0+X);let Ve=lt.getPrimaries(lt.workingColorSpace),me=I.colorSpace===cr?null:lt.getPrimaries(I.colorSpace),Oe=I.colorSpace===cr||Ve===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let ke=I.isCompressedTexture||I.image[0].isCompressedTexture,he=I.image[0]&&I.image[0].isDataTexture,we=[];for(let ie=0;ie<6;ie++)!ke&&!he?we[ie]=x(I.image[ie],!0,r.maxCubemapSize):we[ie]=he?I.image[ie].image:I.image[ie],we[ie]=_t(I,we[ie]);let $e=we[0],ze=s.convert(I.format,I.colorSpace),Me=s.convert(I.type),it=b(I.internalFormat,ze,Me,I.colorSpace),k=I.isVideoTexture!==!0,fe=j.__version===void 0||Q===!0,xe=se.dataReady,De=y(I,$e);ne(n.TEXTURE_CUBE_MAP,I);let le;if(ke){k&&fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,De,it,$e.width,$e.height);for(let ie=0;ie<6;ie++){le=we[ie].mipmaps;for(let Fe=0;Fe<le.length;Fe++){let et=le[Fe];I.format!==Yn?ze!==null?k?xe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Fe,0,0,et.width,et.height,ze,et.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Fe,it,et.width,et.height,0,et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Fe,0,0,et.width,et.height,ze,Me,et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Fe,it,et.width,et.height,0,ze,Me,et.data)}}}else{if(le=I.mipmaps,k&&fe){le.length>0&&De++;let ie=st(we[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,De,it,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(he){k?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,we[ie].width,we[ie].height,ze,Me,we[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,it,we[ie].width,we[ie].height,0,ze,Me,we[ie].data);for(let Fe=0;Fe<le.length;Fe++){let At=le[Fe].image[ie].image;k?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Fe+1,0,0,At.width,At.height,ze,Me,At.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Fe+1,it,At.width,At.height,0,ze,Me,At.data)}}else{k?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ze,Me,we[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,it,ze,Me,we[ie]);for(let Fe=0;Fe<le.length;Fe++){let et=le[Fe];k?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Fe+1,0,0,ze,Me,et.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Fe+1,it,ze,Me,et.image[ie])}}}m(I)&&d(n.TEXTURE_CUBE_MAP),j.__version=se.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function J(N,I,X,Q,se,j){let Ve=s.convert(X.format,X.colorSpace),me=s.convert(X.type),Oe=b(X.internalFormat,Ve,me,X.colorSpace),ke=i.get(I),he=i.get(X);if(he.__renderTarget=I,!ke.__hasExternalTextures){let we=Math.max(1,I.width>>j),$e=Math.max(1,I.height>>j);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,j,Oe,we,$e,I.depth,0,Ve,me,null):t.texImage2D(se,j,Oe,we,$e,0,Ve,me,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),_e(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,se,he.__webglTexture,0,Qe(I)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,se,he.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function K(N,I,X){if(n.bindRenderbuffer(n.RENDERBUFFER,N),I.depthBuffer){let Q=I.depthTexture,se=Q&&Q.isDepthTexture?Q.type:null,j=M(I.stencilBuffer,se),Ve=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=Qe(I);_e(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me,j,I.width,I.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,me,j,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,j,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ve,n.RENDERBUFFER,N)}else{let Q=I.textures;for(let se=0;se<Q.length;se++){let j=Q[se],Ve=s.convert(j.format,j.colorSpace),me=s.convert(j.type),Oe=b(j.internalFormat,Ve,me,j.colorSpace),ke=Qe(I);X&&_e(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,Oe,I.width,I.height):_e(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke,Oe,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Oe,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ee(N,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(I.depthTexture);Q.__renderTarget=I,(!Q.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),D(I.depthTexture,0);let se=Q.__webglTexture,j=Qe(I);if(I.depthTexture.format===Js)_e(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0);else if(I.depthTexture.format===uo)_e(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Ie(N){let I=i.get(N),X=N.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==N.depthTexture){let Q=N.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),Q){let se=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,Q.removeEventListener("dispose",se)};Q.addEventListener("dispose",se),I.__depthDisposeCallback=se}I.__boundDepthTexture=Q}if(N.depthTexture&&!I.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let Q=N.texture.mipmaps;Q&&Q.length>0?ee(I.__webglFramebuffer[0],N):ee(I.__webglFramebuffer,N)}else if(X){I.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[Q]),I.__webglDepthbuffer[Q]===void 0)I.__webglDepthbuffer[Q]=n.createRenderbuffer(),K(I.__webglDepthbuffer[Q],N,!1);else{let se=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=I.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,j)}}else{let Q=N.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),K(I.__webglDepthbuffer,N,!1);else{let se=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,j)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(N,I,X){let Q=i.get(N);I!==void 0&&J(Q.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Ie(N)}function F(N){let I=N.texture,X=i.get(N),Q=i.get(I);N.addEventListener("dispose",S);let se=N.textures,j=N.isWebGLCubeRenderTarget===!0,Ve=se.length>1;if(Ve||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=I.version,o.memory.textures++),j){X.__webglFramebuffer=[];for(let me=0;me<6;me++)if(I.mipmaps&&I.mipmaps.length>0){X.__webglFramebuffer[me]=[];for(let Oe=0;Oe<I.mipmaps.length;Oe++)X.__webglFramebuffer[me][Oe]=n.createFramebuffer()}else X.__webglFramebuffer[me]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){X.__webglFramebuffer=[];for(let me=0;me<I.mipmaps.length;me++)X.__webglFramebuffer[me]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Ve)for(let me=0,Oe=se.length;me<Oe;me++){let ke=i.get(se[me]);ke.__webglTexture===void 0&&(ke.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&_e(N)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let me=0;me<se.length;me++){let Oe=se[me];X.__webglColorRenderbuffer[me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[me]);let ke=s.convert(Oe.format,Oe.colorSpace),he=s.convert(Oe.type),we=b(Oe.internalFormat,ke,he,Oe.colorSpace,N.isXRRenderTarget===!0),$e=Qe(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,$e,we,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,X.__webglColorRenderbuffer[me])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),K(X.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),ne(n.TEXTURE_CUBE_MAP,I);for(let me=0;me<6;me++)if(I.mipmaps&&I.mipmaps.length>0)for(let Oe=0;Oe<I.mipmaps.length;Oe++)J(X.__webglFramebuffer[me][Oe],N,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Oe);else J(X.__webglFramebuffer[me],N,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(I)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ve){for(let me=0,Oe=se.length;me<Oe;me++){let ke=se[me],he=i.get(ke),we=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(we=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(we,he.__webglTexture),ne(we,ke),J(X.__webglFramebuffer,N,ke,n.COLOR_ATTACHMENT0+me,we,0),m(ke)&&d(we)}t.unbindTexture()}else{let me=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(me=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,Q.__webglTexture),ne(me,I),I.mipmaps&&I.mipmaps.length>0)for(let Oe=0;Oe<I.mipmaps.length;Oe++)J(X.__webglFramebuffer[Oe],N,I,n.COLOR_ATTACHMENT0,me,Oe);else J(X.__webglFramebuffer,N,I,n.COLOR_ATTACHMENT0,me,0);m(I)&&d(me),t.unbindTexture()}N.depthBuffer&&Ie(N)}function Je(N){let I=N.textures;for(let X=0,Q=I.length;X<Q;X++){let se=I[X];if(m(se)){let j=v(N),Ve=i.get(se).__webglTexture;t.bindTexture(j,Ve),d(j),t.unbindTexture()}}}let Ce=[],Se=[];function pe(N){if(N.samples>0){if(_e(N)===!1){let I=N.textures,X=N.width,Q=N.height,se=n.COLOR_BUFFER_BIT,j=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ve=i.get(N),me=I.length>1;if(me)for(let ke=0;ke<I.length;ke++)t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer);let Oe=N.texture.mipmaps;Oe&&Oe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let ke=0;ke<I.length;ke++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ve.__webglColorRenderbuffer[ke]);let he=i.get(I[ke]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,he,0)}n.blitFramebuffer(0,0,X,Q,0,0,X,Q,se,n.NEAREST),l===!0&&(Ce.length=0,Se.length=0,Ce.push(n.COLOR_ATTACHMENT0+ke),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Ce.push(j),Se.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Se)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ce))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),me)for(let ke=0;ke<I.length;ke++){t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,Ve.__webglColorRenderbuffer[ke]);let he=i.get(I[ke]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,he,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let I=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function Qe(N){return Math.min(r.maxSamples,N.samples)}function _e(N){let I=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Ee(N){let I=o.render.frame;u.get(N)!==I&&(u.set(N,I),N.update())}function _t(N,I){let X=N.colorSpace,Q=N.format,se=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||X!==rs&&X!==cr&&(lt.getTransfer(X)===vt?(Q!==Yn||se!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),I}function st(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=C,this.setTexture2D=D,this.setTexture2DArray=B,this.setTexture3D=z,this.setTextureCube=O,this.rebindTextures=qe,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Je,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=J,this.useMultisampledRTT=_e}function x1(n,e){function t(i,r=cr){let s,o=lt.getTransfer(r);if(i===Pi)return n.UNSIGNED_BYTE;if(i===Pc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Lc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===_f)return n.BYTE;if(i===Mf)return n.SHORT;if(i===ao)return n.UNSIGNED_SHORT;if(i===Ic)return n.INT;if(i===lr)return n.UNSIGNED_INT;if(i===xi)return n.FLOAT;if(i===lo)return n.HALF_FLOAT;if(i===wf)return n.ALPHA;if(i===Tf)return n.RGB;if(i===Yn)return n.RGBA;if(i===Js)return n.DEPTH_COMPONENT;if(i===uo)return n.DEPTH_STENCIL;if(i===Af)return n.RED;if(i===Sa)return n.RED_INTEGER;if(i===Ef)return n.RG;if(i===Dc)return n.RG_INTEGER;if(i===Uc)return n.RGBA_INTEGER;if(i===wa||i===Ta||i===Aa||i===Ea)if(o===vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===wa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===wa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ta)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Aa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ea)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nc||i===Fc||i===Bc||i===Oc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Nc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===kc||i===zc||i===Vc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===kc||i===zc)return o===vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Vc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Hc||i===Gc||i===Wc||i===Xc||i===qc||i===Yc||i===Zc||i===Jc||i===$c||i===Kc||i===jc||i===Qc||i===eu||i===tu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Hc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$c)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===eu)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===tu)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===nu||i===iu||i===ru)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===nu)return o===vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===iu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ru)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===su||i===ou||i===au||i===lu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===su)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ou)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===au)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===co?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var y1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v1=`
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

}`,Jf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new oa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new _n({vertexShader:y1,fragmentShader:v1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new Ri(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$f=class extends rr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Jf,d={},v=t.getContextAttributes(),b=null,M=null,y=[],_=[],S=new Ke,A=null,T=new xn;T.viewport=new Rt;let w=new xn;w.viewport=new Rt;let E=[T,w],C=new gc,R=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let $=y[V];return $===void 0&&($=new eo,y[V]=$),$.getTargetRaySpace()},this.getControllerGrip=function(V){let $=y[V];return $===void 0&&($=new eo,y[V]=$),$.getGripSpace()},this.getHand=function(V){let $=y[V];return $===void 0&&($=new eo,y[V]=$),$.getHandSpace()};function D(V){let $=_.indexOf(V.inputSource);if($===-1)return;let J=y[$];J!==void 0&&(J.update(V.inputSource,V.frame,c||o),J.dispatchEvent({type:V.type,data:V.inputSource}))}function B(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",z);for(let V=0;V<y.length;V++){let $=_[V];$!==null&&(_[V]=null,y[V].disconnect($))}R=null,P=null,m.reset();for(let V in d)delete d[V];e.setRenderTarget(b),p=null,f=null,h=null,r=null,M=null,ae.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",B),r.addEventListener("inputsourceschange",z),v.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,K=null,ee=null;v.depth&&(ee=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=v.stencil?uo:Js,K=v.stencil?co:lr);let Ie={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Ie),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new yi(f.textureWidth,f.textureHeight,{format:Yn,type:Pi,depthTexture:new ss(f.textureWidth,f.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let J={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,J),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new yi(p.framebufferWidth,p.framebufferHeight,{format:Yn,type:Pi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ae.setContext(r),ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(V){for(let $=0;$<V.removed.length;$++){let J=V.removed[$],K=_.indexOf(J);K>=0&&(_[K]=null,y[K].disconnect(J))}for(let $=0;$<V.added.length;$++){let J=V.added[$],K=_.indexOf(J);if(K===-1){for(let Ie=0;Ie<y.length;Ie++)if(Ie>=_.length){_.push(J),K=Ie;break}else if(_[Ie]===null){_[Ie]=J,K=Ie;break}if(K===-1)break}let ee=y[K];ee&&ee.connect(J)}}let O=new U,Z=new U;function te(V,$,J){O.setFromMatrixPosition($.matrixWorld),Z.setFromMatrixPosition(J.matrixWorld);let K=O.distanceTo(Z),ee=$.projectionMatrix.elements,Ie=J.projectionMatrix.elements,qe=ee[14]/(ee[10]-1),F=ee[14]/(ee[10]+1),Je=(ee[9]+1)/ee[5],Ce=(ee[9]-1)/ee[5],Se=(ee[8]-1)/ee[0],pe=(Ie[8]+1)/Ie[0],Qe=qe*Se,_e=qe*pe,Ee=K/(-Se+pe),_t=Ee*-Se;if($.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(_t),V.translateZ(Ee),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),ee[10]===-1)V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let st=qe+Ee,N=F+Ee,I=Qe-_t,X=_e+(K-_t),Q=Je*F/N*st,se=Ce*F/N*st;V.projectionMatrix.makePerspective(I,X,Q,se,st,N),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function H(V,$){$===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices($.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let $=V.near,J=V.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(J=m.depthFar)),C.near=w.near=T.near=$,C.far=w.far=T.far=J,(R!==C.near||P!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),R=C.near,P=C.far),C.layers.mask=V.layers.mask|6,T.layers.mask=C.layers.mask&3,w.layers.mask=C.layers.mask&5;let K=V.parent,ee=C.cameras;H(C,K);for(let Ie=0;Ie<ee.length;Ie++)H(ee[Ie],K);ee.length===2?te(C,T,w):C.projectionMatrix.copy(T.projectionMatrix),ne(V,C,K)};function ne(V,$,J){J===null?V.matrix.copy($.matrixWorld):(V.matrix.copy(J.matrixWorld),V.matrix.invert(),V.matrix.multiply($.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=$s*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(V){l=V,f!==null&&(f.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(V){return d[V]};let de=null;function ge(V,$){if(u=$.getViewerPose(c||o),g=$,u!==null){let J=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let K=!1;J.length!==C.cameras.length&&(C.cameras.length=0,K=!0);for(let F=0;F<J.length;F++){let Je=J[F],Ce=null;if(p!==null)Ce=p.getViewport(Je);else{let pe=h.getViewSubImage(f,Je);Ce=pe.viewport,F===0&&(e.setRenderTargetTextures(M,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(M))}let Se=E[F];Se===void 0&&(Se=new xn,Se.layers.enable(F),Se.viewport=new Rt,E[F]=Se),Se.matrix.fromArray(Je.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(Je.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),F===0&&(C.matrix.copy(Se.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),K===!0&&C.cameras.push(Se)}let ee=r.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let F=h.getDepthInformation(J[0]);F&&F.isValid&&F.texture&&m.init(F,r.renderState)}if(ee&&ee.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let F=0;F<J.length;F++){let Je=J[F].camera;if(Je){let Ce=d[Je];Ce||(Ce=new oa,d[Je]=Ce);let Se=h.getCameraImage(Je);Ce.sourceTexture=Se}}}}for(let J=0;J<y.length;J++){let K=_[J],ee=y[J];K!==null&&ee!==void 0&&ee.update(K,$,c||o)}de&&de(V,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),g=null}let ae=new Sg;ae.setAnimationLoop(ge),this.setAnimationLoop=function(V){de=V},this.dispose=function(){}}},fs=new si,_1=new Pe;function M1(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Df(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,v,b,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),h(m,d)):d.isMeshPhongMaterial?(s(m,d),u(m,d)):d.isMeshStandardMaterial?(s(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,M)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),x(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,v,b):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Mn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Mn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=e.get(d),b=v.envMap,M=v.envMapRotation;b&&(m.envMap.value=b,fs.copy(M),fs.x*=-1,fs.y*=-1,fs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),m.envMapRotation.value.setFromMatrix4(_1.makeRotationFromEuler(fs)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,v,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=b*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,v){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Mn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let v=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function b1(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,b){let M=b.program;i.uniformBlockBinding(v,M)}function c(v,b){let M=r[v.id];M===void 0&&(g(v),M=u(v),r[v.id]=M,v.addEventListener("dispose",m));let y=b.program;i.updateUBOMapping(v,y);let _=e.render.frame;s[v.id]!==_&&(f(v),s[v.id]=_)}function u(v){let b=h();v.__bindingPointIndex=b;let M=n.createBuffer(),y=v.__size,_=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,y,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,M),M}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let b=r[v.id],M=v.uniforms,y=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let _=0,S=M.length;_<S;_++){let A=Array.isArray(M[_])?M[_]:[M[_]];for(let T=0,w=A.length;T<w;T++){let E=A[T];if(p(E,_,T,y)===!0){let C=E.__offset,R=Array.isArray(E.value)?E.value:[E.value],P=0;for(let D=0;D<R.length;D++){let B=R[D],z=x(B);typeof B=="number"||typeof B=="boolean"?(E.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,C+P,E.__data)):B.isMatrix3?(E.__data[0]=B.elements[0],E.__data[1]=B.elements[1],E.__data[2]=B.elements[2],E.__data[3]=0,E.__data[4]=B.elements[3],E.__data[5]=B.elements[4],E.__data[6]=B.elements[5],E.__data[7]=0,E.__data[8]=B.elements[6],E.__data[9]=B.elements[7],E.__data[10]=B.elements[8],E.__data[11]=0):(B.toArray(E.__data,P),P+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(v,b,M,y){let _=v.value,S=b+"_"+M;if(y[S]===void 0)return typeof _=="number"||typeof _=="boolean"?y[S]=_:y[S]=_.clone(),!0;{let A=y[S];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return y[S]=_,!0}else if(A.equals(_)===!1)return A.copy(_),!0}return!1}function g(v){let b=v.uniforms,M=0,y=16;for(let S=0,A=b.length;S<A;S++){let T=Array.isArray(b[S])?b[S]:[b[S]];for(let w=0,E=T.length;w<E;w++){let C=T[w],R=Array.isArray(C.value)?C.value:[C.value];for(let P=0,D=R.length;P<D;P++){let B=R[P],z=x(B),O=M%y,Z=O%z.boundary,te=O+Z;M+=Z,te!==0&&y-te<z.storage&&(M+=y-te),C.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=M,M+=z.storage}}}let _=M%y;return _>0&&(M+=y-_),v.__size=M,v.__cache={},this}function x(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),b}function m(v){let b=v.target;b.removeEventListener("dispose",m);let M=o.indexOf(b.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function d(){for(let v in r)n.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:l,update:c,dispose:d}}var du=class{constructor(e={}){let{canvas:t=Xm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,v=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ar,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,y=!1;this._outputColorSpace=Qt;let _=0,S=0,A=null,T=-1,w=null,E=new Rt,C=new Rt,R=null,P=new Be(0),D=0,B=t.width,z=t.height,O=1,Z=null,te=null,H=new Rt(0,0,B,z),ne=new Rt(0,0,B,z),de=!1,ge=new Lr,ae=!1,V=!1,$=new Pe,J=new U,K=new Rt,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function qe(){return A===null?O:1}let F=i;function Je(L,G){return t.getContext(L,G)}try{let L={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",le,!1),F===null){let G="webgl2";if(F=Je(G,L),F===null)throw Je(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Ce,Se,pe,Qe,_e,Ee,_t,st,N,I,X,Q,se,j,Ve,me,Oe,ke,he,we,$e,ze,Me,it;function k(){Ce=new zb(F),Ce.init(),ze=new x1(F,Ce),Se=new Db(F,Ce,e,ze),pe=new m1(F,Ce),Se.reversedDepthBuffer&&f&&pe.buffers.depth.setReversed(!0),Qe=new Gb(F),_e=new n1,Ee=new g1(F,Ce,pe,_e,Se,ze,Qe),_t=new Nb(M),st=new kb(M),N=new Jv(F),Me=new Pb(F,N),I=new Vb(F,N,Qe,Me),X=new Xb(F,I,N,Qe),he=new Wb(F,Se,Ee),me=new Ub(_e),Q=new t1(M,_t,st,Ce,Se,Me,me),se=new M1(M,_e),j=new r1,Ve=new u1(Ce),ke=new Ib(M,_t,st,pe,X,p,l),Oe=new d1(M,X,Se),it=new b1(F,Qe,Se,pe),we=new Lb(F,Ce,Qe),$e=new Hb(F,Ce,Qe),Qe.programs=Q.programs,M.capabilities=Se,M.extensions=Ce,M.properties=_e,M.renderLists=j,M.shadowMap=Oe,M.state=pe,M.info=Qe}k();let fe=new $f(M,F);this.xr=fe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let L=Ce.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Ce.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(L){L!==void 0&&(O=L,this.setSize(B,z,!1))},this.getSize=function(L){return L.set(B,z)},this.setSize=function(L,G,q=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=L,z=G,t.width=Math.floor(L*O),t.height=Math.floor(G*O),q===!0&&(t.style.width=L+"px",t.style.height=G+"px"),this.setViewport(0,0,L,G)},this.getDrawingBufferSize=function(L){return L.set(B*O,z*O).floor()},this.setDrawingBufferSize=function(L,G,q){B=L,z=G,O=q,t.width=Math.floor(L*q),t.height=Math.floor(G*q),this.setViewport(0,0,L,G)},this.getCurrentViewport=function(L){return L.copy(E)},this.getViewport=function(L){return L.copy(H)},this.setViewport=function(L,G,q,Y){L.isVector4?H.set(L.x,L.y,L.z,L.w):H.set(L,G,q,Y),pe.viewport(E.copy(H).multiplyScalar(O).round())},this.getScissor=function(L){return L.copy(ne)},this.setScissor=function(L,G,q,Y){L.isVector4?ne.set(L.x,L.y,L.z,L.w):ne.set(L,G,q,Y),pe.scissor(C.copy(ne).multiplyScalar(O).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(L){pe.setScissorTest(de=L)},this.setOpaqueSort=function(L){Z=L},this.setTransparentSort=function(L){te=L},this.getClearColor=function(L){return L.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(L=!0,G=!0,q=!0){let Y=0;if(L){let W=!1;if(A!==null){let ce=A.texture.format;W=ce===Uc||ce===Dc||ce===Sa}if(W){let ce=A.texture.type,be=ce===Pi||ce===lr||ce===ao||ce===co||ce===Pc||ce===Lc,Ne=ke.getClearColor(),Re=ke.getClearAlpha(),Ze=Ne.r,je=Ne.g,Ge=Ne.b;be?(g[0]=Ze,g[1]=je,g[2]=Ge,g[3]=Re,F.clearBufferuiv(F.COLOR,0,g)):(x[0]=Ze,x[1]=je,x[2]=Ge,x[3]=Re,F.clearBufferiv(F.COLOR,0,x))}else Y|=F.COLOR_BUFFER_BIT}G&&(Y|=F.DEPTH_BUFFER_BIT),q&&(Y|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",le,!1),ke.dispose(),j.dispose(),Ve.dispose(),_e.dispose(),_t.dispose(),st.dispose(),X.dispose(),Me.dispose(),it.dispose(),Q.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Bi),fe.removeEventListener("sessionend",vp),qr.stop()};function xe(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let L=Qe.autoReset,G=Oe.enabled,q=Oe.autoUpdate,Y=Oe.needsUpdate,W=Oe.type;k(),Qe.autoReset=L,Oe.enabled=G,Oe.autoUpdate=q,Oe.needsUpdate=Y,Oe.type=W}function le(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ie(L){let G=L.target;G.removeEventListener("dispose",ie),Fe(G)}function Fe(L){et(L),_e.remove(L)}function et(L){let G=_e.get(L).programs;G!==void 0&&(G.forEach(function(q){Q.releaseProgram(q)}),L.isShaderMaterial&&Q.releaseShaderCache(L))}this.renderBufferDirect=function(L,G,q,Y,W,ce){G===null&&(G=ee);let be=W.isMesh&&W.matrixWorld.determinant()<0,Ne=Ty(L,G,q,Y,W);pe.setMaterial(Y,be);let Re=q.index,Ze=1;if(Y.wireframe===!0){if(Re=I.getWireframeAttribute(q),Re===void 0)return;Ze=2}let je=q.drawRange,Ge=q.attributes.position,at=je.start*Ze,Mt=(je.start+je.count)*Ze;ce!==null&&(at=Math.max(at,ce.start*Ze),Mt=Math.min(Mt,(ce.start+ce.count)*Ze)),Re!==null?(at=Math.max(at,0),Mt=Math.min(Mt,Re.count)):Ge!=null&&(at=Math.max(at,0),Mt=Math.min(Mt,Ge.count));let Vt=Mt-at;if(Vt<0||Vt===1/0)return;Me.setup(W,Y,Ne,q,Re);let Et,St=we;if(Re!==null&&(Et=N.get(Re),St=$e,St.setIndex(Et)),W.isMesh)Y.wireframe===!0?(pe.setLineWidth(Y.wireframeLinewidth*qe()),St.setMode(F.LINES)):St.setMode(F.TRIANGLES);else if(W.isLine){let Xe=Y.linewidth;Xe===void 0&&(Xe=1),pe.setLineWidth(Xe*qe()),W.isLineSegments?St.setMode(F.LINES):W.isLineLoop?St.setMode(F.LINE_LOOP):St.setMode(F.LINE_STRIP)}else W.isPoints?St.setMode(F.POINTS):W.isSprite&&St.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Ks("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Ce.get("WEBGL_multi_draw"))St.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Xe=W._multiDrawStarts,Nt=W._multiDrawCounts,ft=W._multiDrawCount,ti=Re?N.get(Re).bytesPerElement:1,Cs=_e.get(Y).currentProgram.getUniforms();for(let ni=0;ni<ft;ni++)Cs.setValue(F,"_gl_DrawID",ni),St.render(Xe[ni]/ti,Nt[ni])}else if(W.isInstancedMesh)St.renderInstances(at,Vt,W.count);else if(q.isInstancedBufferGeometry){let Xe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Nt=Math.min(q.instanceCount,Xe);St.renderInstances(at,Vt,Nt)}else St.render(at,Vt)};function At(L,G,q){L.transparent===!0&&L.side===Ht&&L.forceSinglePass===!1?(L.side=Mn,L.needsUpdate=!0,pl(L,G,q),L.side=Xn,L.needsUpdate=!0,pl(L,G,q),L.side=Ht):pl(L,G,q)}this.compile=function(L,G,q=null){q===null&&(q=L),d=Ve.get(q),d.init(G),b.push(d),q.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),L!==q&&L.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),d.setupLights();let Y=new Set;return L.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ce=W.material;if(ce)if(Array.isArray(ce))for(let be=0;be<ce.length;be++){let Ne=ce[be];At(Ne,q,W),Y.add(Ne)}else At(ce,q,W),Y.add(ce)}),d=b.pop(),Y},this.compileAsync=function(L,G,q=null){let Y=this.compile(L,G,q);return new Promise(W=>{function ce(){if(Y.forEach(function(be){_e.get(be).currentProgram.isReady()&&Y.delete(be)}),Y.size===0){W(L);return}setTimeout(ce,10)}Ce.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let xt=null;function $i(L){xt&&xt(L)}function Bi(){qr.stop()}function vp(){qr.start()}let qr=new Sg;qr.setAnimationLoop($i),typeof self<"u"&&qr.setContext(self),this.setAnimationLoop=function(L){xt=L,fe.setAnimationLoop(L),L===null?qr.stop():qr.start()},fe.addEventListener("sessionstart",Bi),fe.addEventListener("sessionend",vp),this.render=function(L,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(G),G=fe.getCamera()),L.isScene===!0&&L.onBeforeRender(M,L,G,A),d=Ve.get(L,b.length),d.init(G),b.push(d),$.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),ge.setFromProjectionMatrix($,gi,G.reversedDepth),V=this.localClippingEnabled,ae=me.init(this.clippingPlanes,V),m=j.get(L,v.length),m.init(),v.push(m),fe.enabled===!0&&fe.isPresenting===!0){let ce=M.xr.getDepthSensingMesh();ce!==null&&Sh(ce,G,-1/0,M.sortObjects)}Sh(L,G,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(Z,te),Ie=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Ie&&ke.addToRenderList(m,L),this.info.render.frame++,ae===!0&&me.beginShadows();let q=d.state.shadowsArray;Oe.render(q,L,G),ae===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,W=m.transmissive;if(d.setupLights(),G.isArrayCamera){let ce=G.cameras;if(W.length>0)for(let be=0,Ne=ce.length;be<Ne;be++){let Re=ce[be];Mp(Y,W,L,Re)}Ie&&ke.render(L);for(let be=0,Ne=ce.length;be<Ne;be++){let Re=ce[be];_p(m,L,Re,Re.viewport)}}else W.length>0&&Mp(Y,W,L,G),Ie&&ke.render(L),_p(m,L,G);A!==null&&S===0&&(Ee.updateMultisampleRenderTarget(A),Ee.updateRenderTargetMipmap(A)),L.isScene===!0&&L.onAfterRender(M,L,G),Me.resetDefaultState(),T=-1,w=null,b.pop(),b.length>0?(d=b[b.length-1],ae===!0&&me.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Sh(L,G,q,Y){if(L.visible===!1)return;if(L.layers.test(G.layers)){if(L.isGroup)q=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(G);else if(L.isLight)d.pushLight(L),L.castShadow&&d.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||ge.intersectsSprite(L)){Y&&K.setFromMatrixPosition(L.matrixWorld).applyMatrix4($);let be=X.update(L),Ne=L.material;Ne.visible&&m.push(L,be,Ne,q,K.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||ge.intersectsObject(L))){let be=X.update(L),Ne=L.material;if(Y&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),K.copy(L.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),K.copy(be.boundingSphere.center)),K.applyMatrix4(L.matrixWorld).applyMatrix4($)),Array.isArray(Ne)){let Re=be.groups;for(let Ze=0,je=Re.length;Ze<je;Ze++){let Ge=Re[Ze],at=Ne[Ge.materialIndex];at&&at.visible&&m.push(L,be,at,q,K.z,Ge)}}else Ne.visible&&m.push(L,be,Ne,q,K.z,null)}}let ce=L.children;for(let be=0,Ne=ce.length;be<Ne;be++)Sh(ce[be],G,q,Y)}function _p(L,G,q,Y){let W=L.opaque,ce=L.transmissive,be=L.transparent;d.setupLightsView(q),ae===!0&&me.setGlobalState(M.clippingPlanes,q),Y&&pe.viewport(E.copy(Y)),W.length>0&&dl(W,G,q),ce.length>0&&dl(ce,G,q),be.length>0&&dl(be,G,q),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Mp(L,G,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Y.id]===void 0&&(d.state.transmissionRenderTarget[Y.id]=new yi(1,1,{generateMipmaps:!0,type:Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float")?lo:Pi,minFilter:Fr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let ce=d.state.transmissionRenderTarget[Y.id],be=Y.viewport||E;ce.setSize(be.z*M.transmissionResolutionScale,be.w*M.transmissionResolutionScale);let Ne=M.getRenderTarget(),Re=M.getActiveCubeFace(),Ze=M.getActiveMipmapLevel();M.setRenderTarget(ce),M.getClearColor(P),D=M.getClearAlpha(),D<1&&M.setClearColor(16777215,.5),M.clear(),Ie&&ke.render(q);let je=M.toneMapping;M.toneMapping=ar;let Ge=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),d.setupLightsView(Y),ae===!0&&me.setGlobalState(M.clippingPlanes,Y),dl(L,q,Y),Ee.updateMultisampleRenderTarget(ce),Ee.updateRenderTargetMipmap(ce),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let Mt=0,Vt=G.length;Mt<Vt;Mt++){let Et=G[Mt],St=Et.object,Xe=Et.geometry,Nt=Et.material,ft=Et.group;if(Nt.side===Ht&&St.layers.test(Y.layers)){let ti=Nt.side;Nt.side=Mn,Nt.needsUpdate=!0,bp(St,q,Y,Xe,Nt,ft),Nt.side=ti,Nt.needsUpdate=!0,at=!0}}at===!0&&(Ee.updateMultisampleRenderTarget(ce),Ee.updateRenderTargetMipmap(ce))}M.setRenderTarget(Ne,Re,Ze),M.setClearColor(P,D),Ge!==void 0&&(Y.viewport=Ge),M.toneMapping=je}function dl(L,G,q){let Y=G.isScene===!0?G.overrideMaterial:null;for(let W=0,ce=L.length;W<ce;W++){let be=L[W],Ne=be.object,Re=be.geometry,Ze=be.group,je=be.material;je.allowOverride===!0&&Y!==null&&(je=Y),Ne.layers.test(q.layers)&&bp(Ne,G,q,Re,je,Ze)}}function bp(L,G,q,Y,W,ce){L.onBeforeRender(M,G,q,Y,W,ce),L.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),W.onBeforeRender(M,G,q,Y,L,ce),W.transparent===!0&&W.side===Ht&&W.forceSinglePass===!1?(W.side=Mn,W.needsUpdate=!0,M.renderBufferDirect(q,G,Y,W,L,ce),W.side=Xn,W.needsUpdate=!0,M.renderBufferDirect(q,G,Y,W,L,ce),W.side=Ht):M.renderBufferDirect(q,G,Y,W,L,ce),L.onAfterRender(M,G,q,Y,W,ce)}function pl(L,G,q){G.isScene!==!0&&(G=ee);let Y=_e.get(L),W=d.state.lights,ce=d.state.shadowsArray,be=W.state.version,Ne=Q.getParameters(L,W.state,ce,G,q),Re=Q.getProgramCacheKey(Ne),Ze=Y.programs;Y.environment=L.isMeshStandardMaterial?G.environment:null,Y.fog=G.fog,Y.envMap=(L.isMeshStandardMaterial?st:_t).get(L.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&L.envMap===null?G.environmentRotation:L.envMapRotation,Ze===void 0&&(L.addEventListener("dispose",ie),Ze=new Map,Y.programs=Ze);let je=Ze.get(Re);if(je!==void 0){if(Y.currentProgram===je&&Y.lightsStateVersion===be)return wp(L,Ne),je}else Ne.uniforms=Q.getUniforms(L),L.onBeforeCompile(Ne,M),je=Q.acquireProgram(Ne,Re),Ze.set(Re,je),Y.uniforms=Ne.uniforms;let Ge=Y.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ge.clippingPlanes=me.uniform),wp(L,Ne),Y.needsLights=Ey(L),Y.lightsStateVersion=be,Y.needsLights&&(Ge.ambientLightColor.value=W.state.ambient,Ge.lightProbe.value=W.state.probe,Ge.directionalLights.value=W.state.directional,Ge.directionalLightShadows.value=W.state.directionalShadow,Ge.spotLights.value=W.state.spot,Ge.spotLightShadows.value=W.state.spotShadow,Ge.rectAreaLights.value=W.state.rectArea,Ge.ltc_1.value=W.state.rectAreaLTC1,Ge.ltc_2.value=W.state.rectAreaLTC2,Ge.pointLights.value=W.state.point,Ge.pointLightShadows.value=W.state.pointShadow,Ge.hemisphereLights.value=W.state.hemi,Ge.directionalShadowMap.value=W.state.directionalShadowMap,Ge.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ge.spotShadowMap.value=W.state.spotShadowMap,Ge.spotLightMatrix.value=W.state.spotLightMatrix,Ge.spotLightMap.value=W.state.spotLightMap,Ge.pointShadowMap.value=W.state.pointShadowMap,Ge.pointShadowMatrix.value=W.state.pointShadowMatrix),Y.currentProgram=je,Y.uniformsList=null,je}function Sp(L){if(L.uniformsList===null){let G=L.currentProgram.getUniforms();L.uniformsList=mo.seqWithValue(G.seq,L.uniforms)}return L.uniformsList}function wp(L,G){let q=_e.get(L);q.outputColorSpace=G.outputColorSpace,q.batching=G.batching,q.batchingColor=G.batchingColor,q.instancing=G.instancing,q.instancingColor=G.instancingColor,q.instancingMorph=G.instancingMorph,q.skinning=G.skinning,q.morphTargets=G.morphTargets,q.morphNormals=G.morphNormals,q.morphColors=G.morphColors,q.morphTargetsCount=G.morphTargetsCount,q.numClippingPlanes=G.numClippingPlanes,q.numIntersection=G.numClipIntersection,q.vertexAlphas=G.vertexAlphas,q.vertexTangents=G.vertexTangents,q.toneMapping=G.toneMapping}function Ty(L,G,q,Y,W){G.isScene!==!0&&(G=ee),Ee.resetTextureUnits();let ce=G.fog,be=Y.isMeshStandardMaterial?G.environment:null,Ne=A===null?M.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:rs,Re=(Y.isMeshStandardMaterial?st:_t).get(Y.envMap||be),Ze=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,je=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ge=!!q.morphAttributes.position,at=!!q.morphAttributes.normal,Mt=!!q.morphAttributes.color,Vt=ar;Y.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Vt=M.toneMapping);let Et=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,St=Et!==void 0?Et.length:0,Xe=_e.get(Y),Nt=d.state.lights;if(ae===!0&&(V===!0||L!==w)){let Nn=L===w&&Y.id===T;me.setState(Y,L,Nn)}let ft=!1;Y.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Nt.state.version||Xe.outputColorSpace!==Ne||W.isBatchedMesh&&Xe.batching===!1||!W.isBatchedMesh&&Xe.batching===!0||W.isBatchedMesh&&Xe.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Xe.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Xe.instancing===!1||!W.isInstancedMesh&&Xe.instancing===!0||W.isSkinnedMesh&&Xe.skinning===!1||!W.isSkinnedMesh&&Xe.skinning===!0||W.isInstancedMesh&&Xe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Xe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Xe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Xe.instancingMorph===!1&&W.morphTexture!==null||Xe.envMap!==Re||Y.fog===!0&&Xe.fog!==ce||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==me.numPlanes||Xe.numIntersection!==me.numIntersection)||Xe.vertexAlphas!==Ze||Xe.vertexTangents!==je||Xe.morphTargets!==Ge||Xe.morphNormals!==at||Xe.morphColors!==Mt||Xe.toneMapping!==Vt||Xe.morphTargetsCount!==St)&&(ft=!0):(ft=!0,Xe.__version=Y.version);let ti=Xe.currentProgram;ft===!0&&(ti=pl(Y,G,W));let Cs=!1,ni=!1,ko=!1,Ft=ti.getUniforms(),di=Xe.uniforms;if(pe.useProgram(ti.program)&&(Cs=!0,ni=!0,ko=!0),Y.id!==T&&(T=Y.id,ni=!0),Cs||w!==L){pe.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Ft.setValue(F,"projectionMatrix",L.projectionMatrix),Ft.setValue(F,"viewMatrix",L.matrixWorldInverse);let Gn=Ft.map.cameraPosition;Gn!==void 0&&Gn.setValue(F,J.setFromMatrixPosition(L.matrixWorld)),Se.logarithmicDepthBuffer&&Ft.setValue(F,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ft.setValue(F,"isOrthographic",L.isOrthographicCamera===!0),w!==L&&(w=L,ni=!0,ko=!0)}if(W.isSkinnedMesh){Ft.setOptional(F,W,"bindMatrix"),Ft.setOptional(F,W,"bindMatrixInverse");let Nn=W.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),Ft.setValue(F,"boneTexture",Nn.boneTexture,Ee))}W.isBatchedMesh&&(Ft.setOptional(F,W,"batchingTexture"),Ft.setValue(F,"batchingTexture",W._matricesTexture,Ee),Ft.setOptional(F,W,"batchingIdTexture"),Ft.setValue(F,"batchingIdTexture",W._indirectTexture,Ee),Ft.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&Ft.setValue(F,"batchingColorTexture",W._colorsTexture,Ee));let pi=q.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&he.update(W,q,ti),(ni||Xe.receiveShadow!==W.receiveShadow)&&(Xe.receiveShadow=W.receiveShadow,Ft.setValue(F,"receiveShadow",W.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(di.envMap.value=Re,di.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&G.environment!==null&&(di.envMapIntensity.value=G.environmentIntensity),ni&&(Ft.setValue(F,"toneMappingExposure",M.toneMappingExposure),Xe.needsLights&&Ay(di,ko),ce&&Y.fog===!0&&se.refreshFogUniforms(di,ce),se.refreshMaterialUniforms(di,Y,O,z,d.state.transmissionRenderTarget[L.id]),mo.upload(F,Sp(Xe),di,Ee)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(mo.upload(F,Sp(Xe),di,Ee),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ft.setValue(F,"center",W.center),Ft.setValue(F,"modelViewMatrix",W.modelViewMatrix),Ft.setValue(F,"normalMatrix",W.normalMatrix),Ft.setValue(F,"modelMatrix",W.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Nn=Y.uniformsGroups;for(let Gn=0,wh=Nn.length;Gn<wh;Gn++){let Yr=Nn[Gn];it.update(Yr,ti),it.bind(Yr,ti)}}return ti}function Ay(L,G){L.ambientLightColor.needsUpdate=G,L.lightProbe.needsUpdate=G,L.directionalLights.needsUpdate=G,L.directionalLightShadows.needsUpdate=G,L.pointLights.needsUpdate=G,L.pointLightShadows.needsUpdate=G,L.spotLights.needsUpdate=G,L.spotLightShadows.needsUpdate=G,L.rectAreaLights.needsUpdate=G,L.hemisphereLights.needsUpdate=G}function Ey(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(L,G,q){let Y=_e.get(L);Y.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),_e.get(L.texture).__webglTexture=G,_e.get(L.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,G){let q=_e.get(L);q.__webglFramebuffer=G,q.__useDefaultFramebuffer=G===void 0};let Cy=F.createFramebuffer();this.setRenderTarget=function(L,G=0,q=0){A=L,_=G,S=q;let Y=!0,W=null,ce=!1,be=!1;if(L){let Re=_e.get(L);if(Re.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(F.FRAMEBUFFER,null),Y=!1;else if(Re.__webglFramebuffer===void 0)Ee.setupRenderTarget(L);else if(Re.__hasExternalTextures)Ee.rebindTextures(L,_e.get(L.texture).__webglTexture,_e.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Ge=L.depthTexture;if(Re.__boundDepthTexture!==Ge){if(Ge!==null&&_e.has(Ge)&&(L.width!==Ge.image.width||L.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ee.setupDepthRenderbuffer(L)}}let Ze=L.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(be=!0);let je=_e.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(je[G])?W=je[G][q]:W=je[G],ce=!0):L.samples>0&&Ee.useMultisampledRTT(L)===!1?W=_e.get(L).__webglMultisampledFramebuffer:Array.isArray(je)?W=je[q]:W=je,E.copy(L.viewport),C.copy(L.scissor),R=L.scissorTest}else E.copy(H).multiplyScalar(O).floor(),C.copy(ne).multiplyScalar(O).floor(),R=de;if(q!==0&&(W=Cy),pe.bindFramebuffer(F.FRAMEBUFFER,W)&&Y&&pe.drawBuffers(L,W),pe.viewport(E),pe.scissor(C),pe.setScissorTest(R),ce){let Re=_e.get(L.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+G,Re.__webglTexture,q)}else if(be){let Re=G;for(let Ze=0;Ze<L.textures.length;Ze++){let je=_e.get(L.textures[Ze]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ze,je.__webglTexture,q,Re)}}else if(L!==null&&q!==0){let Re=_e.get(L.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Re.__webglTexture,q)}T=-1},this.readRenderTargetPixels=function(L,G,q,Y,W,ce,be,Ne=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=_e.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&be!==void 0&&(Re=Re[be]),Re){pe.bindFramebuffer(F.FRAMEBUFFER,Re);try{let Ze=L.textures[Ne],je=Ze.format,Ge=Ze.type;if(!Se.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=L.width-Y&&q>=0&&q<=L.height-W&&(L.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ne),F.readPixels(G,q,Y,W,ze.convert(je),ze.convert(Ge),ce))}finally{let Ze=A!==null?_e.get(A).__webglFramebuffer:null;pe.bindFramebuffer(F.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(L,G,q,Y,W,ce,be,Ne=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=_e.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&be!==void 0&&(Re=Re[be]),Re)if(G>=0&&G<=L.width-Y&&q>=0&&q<=L.height-W){pe.bindFramebuffer(F.FRAMEBUFFER,Re);let Ze=L.textures[Ne],je=Ze.format,Ge=Ze.type;if(!Se.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,at),F.bufferData(F.PIXEL_PACK_BUFFER,ce.byteLength,F.STREAM_READ),L.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ne),F.readPixels(G,q,Y,W,ze.convert(je),ze.convert(Ge),0);let Mt=A!==null?_e.get(A).__webglFramebuffer:null;pe.bindFramebuffer(F.FRAMEBUFFER,Mt);let Vt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await qm(F,Vt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,at),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ce),F.deleteBuffer(at),F.deleteSync(Vt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,G=null,q=0){let Y=Math.pow(2,-q),W=Math.floor(L.image.width*Y),ce=Math.floor(L.image.height*Y),be=G!==null?G.x:0,Ne=G!==null?G.y:0;Ee.setTexture2D(L,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,be,Ne,W,ce),pe.unbindTexture()};let Ry=F.createFramebuffer(),Iy=F.createFramebuffer();this.copyTextureToTexture=function(L,G,q=null,Y=null,W=0,ce=null){ce===null&&(W!==0?(Ks("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=W,W=0):ce=0);let be,Ne,Re,Ze,je,Ge,at,Mt,Vt,Et=L.isCompressedTexture?L.mipmaps[ce]:L.image;if(q!==null)be=q.max.x-q.min.x,Ne=q.max.y-q.min.y,Re=q.isBox3?q.max.z-q.min.z:1,Ze=q.min.x,je=q.min.y,Ge=q.isBox3?q.min.z:0;else{let pi=Math.pow(2,-W);be=Math.floor(Et.width*pi),Ne=Math.floor(Et.height*pi),L.isDataArrayTexture?Re=Et.depth:L.isData3DTexture?Re=Math.floor(Et.depth*pi):Re=1,Ze=0,je=0,Ge=0}Y!==null?(at=Y.x,Mt=Y.y,Vt=Y.z):(at=0,Mt=0,Vt=0);let St=ze.convert(G.format),Xe=ze.convert(G.type),Nt;G.isData3DTexture?(Ee.setTexture3D(G,0),Nt=F.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ee.setTexture2DArray(G,0),Nt=F.TEXTURE_2D_ARRAY):(Ee.setTexture2D(G,0),Nt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);let ft=F.getParameter(F.UNPACK_ROW_LENGTH),ti=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Cs=F.getParameter(F.UNPACK_SKIP_PIXELS),ni=F.getParameter(F.UNPACK_SKIP_ROWS),ko=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Et.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Et.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ze),F.pixelStorei(F.UNPACK_SKIP_ROWS,je),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ge);let Ft=L.isDataArrayTexture||L.isData3DTexture,di=G.isDataArrayTexture||G.isData3DTexture;if(L.isDepthTexture){let pi=_e.get(L),Nn=_e.get(G),Gn=_e.get(pi.__renderTarget),wh=_e.get(Nn.__renderTarget);pe.bindFramebuffer(F.READ_FRAMEBUFFER,Gn.__webglFramebuffer),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,wh.__webglFramebuffer);for(let Yr=0;Yr<Re;Yr++)Ft&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,_e.get(L).__webglTexture,W,Ge+Yr),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,_e.get(G).__webglTexture,ce,Vt+Yr)),F.blitFramebuffer(Ze,je,be,Ne,at,Mt,be,Ne,F.DEPTH_BUFFER_BIT,F.NEAREST);pe.bindFramebuffer(F.READ_FRAMEBUFFER,null),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||L.isRenderTargetTexture||_e.has(L)){let pi=_e.get(L),Nn=_e.get(G);pe.bindFramebuffer(F.READ_FRAMEBUFFER,Ry),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Iy);for(let Gn=0;Gn<Re;Gn++)Ft?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pi.__webglTexture,W,Ge+Gn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pi.__webglTexture,W),di?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Nn.__webglTexture,ce,Vt+Gn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Nn.__webglTexture,ce),W!==0?F.blitFramebuffer(Ze,je,be,Ne,at,Mt,be,Ne,F.COLOR_BUFFER_BIT,F.NEAREST):di?F.copyTexSubImage3D(Nt,ce,at,Mt,Vt+Gn,Ze,je,be,Ne):F.copyTexSubImage2D(Nt,ce,at,Mt,Ze,je,be,Ne);pe.bindFramebuffer(F.READ_FRAMEBUFFER,null),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else di?L.isDataTexture||L.isData3DTexture?F.texSubImage3D(Nt,ce,at,Mt,Vt,be,Ne,Re,St,Xe,Et.data):G.isCompressedArrayTexture?F.compressedTexSubImage3D(Nt,ce,at,Mt,Vt,be,Ne,Re,St,Et.data):F.texSubImage3D(Nt,ce,at,Mt,Vt,be,Ne,Re,St,Xe,Et):L.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ce,at,Mt,be,Ne,St,Xe,Et.data):L.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ce,at,Mt,Et.width,Et.height,St,Et.data):F.texSubImage2D(F.TEXTURE_2D,ce,at,Mt,be,Ne,St,Xe,Et);F.pixelStorei(F.UNPACK_ROW_LENGTH,ft),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ti),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Cs),F.pixelStorei(F.UNPACK_SKIP_ROWS,ni),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ko),ce===0&&G.generateMipmaps&&F.generateMipmap(Nt),pe.unbindTexture()},this.initRenderTarget=function(L){_e.get(L).__webglFramebuffer===void 0&&Ee.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Ee.setTextureCube(L,0):L.isData3DTexture?Ee.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Ee.setTexture2DArray(L,0):Ee.setTexture2D(L,0),pe.unbindTexture()},this.resetState=function(){_=0,S=0,A=null,pe.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var ur=["Round","Marker","Chisel","Ribbon","Taper","Pencil"],ms=["Shadeless","Shaded","Glow","Cutout"],gs=["None","Dots","Lines","Cross","Terrazzo","Stipple"],S1=["Off","Size","Opacity","Both","Color","All"],Zn={profile:"Round",color:"#202e42",width:5,opacity:100,pressure:"Size",response:100,material:"Shadeless",glow:65,pattern:"None",intensity:70,angle:0,contrast:60},Ra={width:[1,100],opacity:[0,100],response:[10,200],glow:[0,100],intensity:[0,100],angle:[0,180],contrast:[0,100]};function mu(n){return n?.lightColor!==void 0&&(typeof n.lightColor!="string"||!/^#[0-9a-f]{6}$/i.test(n.lightColor))||!n||!ur.includes(n.profile)||!ms.includes(n.material)||!gs.includes(n.pattern)||!S1.includes(n.pressure)||typeof n.color!="string"||!/^#[0-9a-f]{6}$/i.test(n.color)?!1:Object.entries(Ra).every(([e,[t,i]])=>Number.isInteger(n[e])&&n[e]>=t&&n[e]<=i)}function gu(n){let e=Object.fromEntries(Object.keys(Zn).map(t=>[t,n[t]]));return n.lightColor&&(e.lightColor=n.lightColor),e}function Ia(n){return n.pressure==="Color"||n.pressure==="All"}function xs(n){let e=new Be(n.color);if(!n.tone)return()=>e;let t=new Be(n.brush.lightColor||"#ffffff"),i=new Be;return(r,s=0)=>i.lerpColors(t,e,n.tone[r]*(1-s)+(n.tone[r+1]??n.tone[r])*s)}function xu(n,e){let t={color:n.color,p:[],brush:{...n},normal:e};return["Opacity","Both","All"].includes(n.pressure)&&(t.flow=[]),Ia(n)&&(t.tone=[]),t}function yu(n,e,t,i){let r=n.brush,s=i>0?Math.pow(Math.min(1,i),100/r.response):null,o=s!==null&&["Size","Both","All"].includes(r.pressure)?.25+s*1.35:1;n.p.push(...e,t*r.width*.5*o),n.tone&&n.tone.push(s??1),n.flow&&n.flow.push(s===null?1:.08+.92*s)}var Cg=Math.pow(2,-24),vu=Symbol("SKIP_GENERATION");function w1(n){return n.index?n.index.count:n.attributes.position.count}function Jn(n){return w1(n)/3}function T1(n,e=ArrayBuffer){return n>65535?new Uint32Array(new e(4*n)):new Uint16Array(new e(2*n))}function Rg(n,e){if(!n.index){let t=n.attributes.position.count,i=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,r=T1(t,i);n.setIndex(new ut(r,1));for(let s=0;s<t;s++)r[s]=s}}function jf(n,e){let t=Jn(n),i=e||n.drawRange,r=i.start/3,s=(i.start+i.count)/3,o=Math.max(0,r),a=Math.min(t,s)-o;return[{offset:Math.floor(o),count:Math.floor(a)}]}function Qf(n,e){if(!n.groups||!n.groups.length)return jf(n,e);let t=[],i=new Set,r=e||n.drawRange,s=r.start/3,o=(r.start+r.count)/3;for(let l of n.groups){let c=l.start/3,u=(l.start+l.count)/3;i.add(Math.max(s,c)),i.add(Math.min(o,u))}let a=Array.from(i.values()).sort((l,c)=>l-c);for(let l=0;l<a.length-1;l++){let c=a[l],u=a[l+1];t.push({offset:Math.floor(c),count:Math.floor(u-c)})}return t}function Ig(n,e){let t=Jn(n),i=Qf(n,e).sort((o,a)=>o.offset-a.offset),r=i[i.length-1];r.count=Math.min(t-r.offset,r.count);let s=0;return i.forEach(({count:o})=>s+=o),t!==s}function _u(n,e,t,i,r){let s=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,u=-1/0,h=1/0,f=1/0,p=1/0,g=-1/0,x=-1/0,m=-1/0;for(let d=e*6,v=(e+t)*6;d<v;d+=6){let b=n[d+0],M=n[d+1],y=b-M,_=b+M;y<s&&(s=y),_>l&&(l=_),b<h&&(h=b),b>g&&(g=b);let S=n[d+2],A=n[d+3],T=S-A,w=S+A;T<o&&(o=T),w>c&&(c=w),S<f&&(f=S),S>x&&(x=S);let E=n[d+4],C=n[d+5],R=E-C,P=E+C;R<a&&(a=R),P>u&&(u=P),E<p&&(p=E),E>m&&(m=E)}i[0]=s,i[1]=o,i[2]=a,i[3]=l,i[4]=c,i[5]=u,r[0]=h,r[1]=f,r[2]=p,r[3]=g,r[4]=x,r[5]=m}function Pg(n,e=null,t=null,i=null){let r=n.attributes.position,s=n.index?n.index.array:null,o=Jn(n),a=r.normalized,l;e===null?l=new Float32Array(o*6):l=e,t=t||0,i=i||o;let c=r.array,u=r.offset||0,h=3;r.isInterleavedBufferAttribute&&(h=r.data.stride);let f=["getX","getY","getZ"];for(let p=t;p<t+i;p++){let g=p*3,x=p*6,m=g+0,d=g+1,v=g+2;s&&(m=s[m],d=s[d],v=s[v]),a||(m=m*h+u,d=d*h+u,v=v*h+u);for(let b=0;b<3;b++){let M,y,_;a?(M=r[f[b]](m),y=r[f[b]](d),_=r[f[b]](v)):(M=c[m+b],y=c[d+b],_=c[v+b]);let S=M;y<S&&(S=y),_<S&&(S=_);let A=M;y>A&&(A=y),_>A&&(A=_);let T=(A-S)/2,w=b*2;l[x+w+0]=S+T,l[x+w+1]=T+(Math.abs(S)+T)*Cg}}return l}function wt(n,e,t){return t.min.x=e[n],t.min.y=e[n+1],t.min.z=e[n+2],t.max.x=e[n+3],t.max.y=e[n+4],t.max.z=e[n+5],t}function ed(n){let e=-1,t=-1/0;for(let i=0;i<3;i++){let r=n[i+3]-n[i];r>t&&(t=r,e=i)}return e}function td(n,e){e.set(n)}function nd(n,e,t){let i,r;for(let s=0;s<3;s++){let o=s+3;i=n[s],r=e[s],t[s]=i<r?i:r,i=n[o],r=e[o],t[o]=i>r?i:r}}function Pa(n,e,t){for(let i=0;i<3;i++){let r=e[n+2*i],s=e[n+2*i+1],o=r-s,a=r+s;o<t[i]&&(t[i]=o),a>t[i+3]&&(t[i+3]=a)}}function vo(n){let e=n[3]-n[0],t=n[4]-n[1],i=n[5]-n[2];return 2*(e*t+t*i+i*e)}var hr=32,E1=(n,e)=>n.candidate-e.candidate,Br=new Array(hr).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),Mu=new Float32Array(6);function Ug(n,e,t,i,r,s){let o=-1,a=0;if(s===0)o=ed(e),o!==-1&&(a=(e[o]+e[o+3])/2);else if(s===1)o=ed(n),o!==-1&&(a=C1(t,i,r,o));else if(s===2){let l=vo(n),c=1.25*r,u=i*6,h=(i+r)*6;for(let f=0;f<3;f++){let p=e[f],m=(e[f+3]-p)/hr;if(r<hr/4){let d=[...Br];d.length=r;let v=0;for(let M=u;M<h;M+=6,v++){let y=d[v];y.candidate=t[M+2*f],y.count=0;let{bounds:_,leftCacheBounds:S,rightCacheBounds:A}=y;for(let T=0;T<3;T++)A[T]=1/0,A[T+3]=-1/0,S[T]=1/0,S[T+3]=-1/0,_[T]=1/0,_[T+3]=-1/0;Pa(M,t,_)}d.sort(E1);let b=r;for(let M=0;M<b;M++){let y=d[M];for(;M+1<b&&d[M+1].candidate===y.candidate;)d.splice(M+1,1),b--}for(let M=u;M<h;M+=6){let y=t[M+2*f];for(let _=0;_<b;_++){let S=d[_];y>=S.candidate?Pa(M,t,S.rightCacheBounds):(Pa(M,t,S.leftCacheBounds),S.count++)}}for(let M=0;M<b;M++){let y=d[M],_=y.count,S=r-y.count,A=y.leftCacheBounds,T=y.rightCacheBounds,w=0;_!==0&&(w=vo(A)/l);let E=0;S!==0&&(E=vo(T)/l);let C=1+1.25*(w*_+E*S);C<c&&(o=f,c=C,a=y.candidate)}}else{for(let b=0;b<hr;b++){let M=Br[b];M.count=0,M.candidate=p+m+b*m;let y=M.bounds;for(let _=0;_<3;_++)y[_]=1/0,y[_+3]=-1/0}for(let b=u;b<h;b+=6){let _=~~((t[b+2*f]-p)/m);_>=hr&&(_=hr-1);let S=Br[_];S.count++,Pa(b,t,S.bounds)}let d=Br[hr-1];td(d.bounds,d.rightCacheBounds);for(let b=hr-2;b>=0;b--){let M=Br[b],y=Br[b+1];nd(M.bounds,y.rightCacheBounds,M.rightCacheBounds)}let v=0;for(let b=0;b<hr-1;b++){let M=Br[b],y=M.count,_=M.bounds,A=Br[b+1].rightCacheBounds;y!==0&&(v===0?td(_,Mu):nd(_,Mu,Mu)),v+=y;let T=0,w=0;v!==0&&(T=vo(Mu)/l);let E=r-v;E!==0&&(w=vo(A)/l);let C=1+1.25*(T*v+w*E);C<c&&(o=f,c=C,a=M.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${s} used.`);return{axis:o,pos:a}}function C1(n,e,t,i){let r=0;for(let s=e,o=e+t;s<o;s++)r+=n[s*6+i*2];return r/t}var _o=class{constructor(){this.boundingData=new Float32Array(6)}};function Ng(n,e,t,i,r,s){let o=i,a=i+r-1,l=s.pos,c=s.axis*2;for(;;){for(;o<=a&&t[o*6+c]<l;)o++;for(;o<=a&&t[a*6+c]>=l;)a--;if(o<a){for(let u=0;u<3;u++){let h=e[o*3+u];e[o*3+u]=e[a*3+u],e[a*3+u]=h}for(let u=0;u<6;u++){let h=t[o*6+u];t[o*6+u]=t[a*6+u],t[a*6+u]=h}o++,a--}else return o}}function Fg(n,e,t,i,r,s){let o=i,a=i+r-1,l=s.pos,c=s.axis*2;for(;;){for(;o<=a&&t[o*6+c]<l;)o++;for(;o<=a&&t[a*6+c]>=l;)a--;if(o<a){let u=n[o];n[o]=n[a],n[a]=u;for(let h=0;h<6;h++){let f=t[o*6+h];t[o*6+h]=t[a*6+h],t[a*6+h]=f}o++,a--}else return o}}function Ot(n,e){return e[n+15]===65535}function Yt(n,e){return e[n+6]}function tn(n,e){return e[n+14]}function fn(n){return n+8}function dn(n,e){return e[n+6]}function bu(n,e){return e[n+7]}var Bg,La,Su,Og,R1=Math.pow(2,32);function wu(n){return"count"in n?1:1+wu(n.left)+wu(n.right)}function kg(n,e,t){return Bg=new Float32Array(t),La=new Uint32Array(t),Su=new Uint16Array(t),Og=new Uint8Array(t),id(n,e)}function id(n,e){let t=n/4,i=n/2,r="count"in e,s=e.boundingData;for(let o=0;o<6;o++)Bg[t+o]=s[o];if(r)if(e.buffer){let o=e.buffer;Og.set(new Uint8Array(o),n);for(let a=n,l=n+o.byteLength;a<l;a+=32){let c=a/2;Ot(c,Su)||(La[a/4+6]+=t)}return n+o.byteLength}else{let o=e.offset,a=e.count;return La[t+6]=o,Su[i+14]=a,Su[i+15]=65535,n+32}else{let o=e.left,a=e.right,l=e.splitAxis,c;if(c=id(n+32,o),c/4>R1)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return La[t+6]=c/4,c=id(c,a),La[t+7]=l,c}}function I1(n,e){let t=(n.index?n.index.count:n.attributes.position.count)/3,i=t>2**16,r=i?4:2,s=e?new SharedArrayBuffer(t*r):new ArrayBuffer(t*r),o=i?new Uint32Array(s):new Uint16Array(s);for(let a=0,l=o.length;a<l;a++)o[a]=a;return o}function P1(n,e,t,i,r){let{maxDepth:s,verbose:o,maxLeafTris:a,strategy:l,onProgress:c,indirect:u}=r,h=n._indirectBuffer,f=n.geometry,p=f.index?f.index.array:null,g=u?Fg:Ng,x=Jn(f),m=new Float32Array(6),d=!1,v=new _o;return _u(e,t,i,v.boundingData,m),M(v,t,i,m),v;function b(y){c&&c(y/x)}function M(y,_,S,A=null,T=0){if(!d&&T>=s&&(d=!0,o&&(console.warn(`MeshBVH: Max depth of ${s} reached when generating BVH. Consider increasing maxDepth.`),console.warn(f))),S<=a||T>=s)return b(_+S),y.offset=_,y.count=S,y;let w=Ug(y.boundingData,A,e,_,S,l);if(w.axis===-1)return b(_+S),y.offset=_,y.count=S,y;let E=g(h,p,e,_,S,w);if(E===_||E===_+S)b(_+S),y.offset=_,y.count=S;else{y.splitAxis=w.axis;let C=new _o,R=_,P=E-_;y.left=C,_u(e,R,P,C.boundingData,m),M(C,R,P,m,T+1);let D=new _o,B=E,z=S-P;y.right=D,_u(e,B,z,D.boundingData,m),M(D,B,z,m,T+1)}return y}}function zg(n,e){let t=n.geometry;e.indirect&&(n._indirectBuffer=I1(t,e.useSharedArrayBuffer),Ig(t,e.range)&&!e.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),n._indirectBuffer||Rg(t,e);let i=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,r=jf(t,e.range),s=Pg(t,null,r[0].offset,r[0].count),o=e.indirect?r:Qf(t,e.range);n._roots=o.map(a=>{let l=P1(n,s,a.offset,a.count,e),c=wu(l),u=new i(32*c);return kg(0,l,u),u})}var $n=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let i=1/0,r=-1/0;for(let s=0,o=e.length;s<o;s++){let l=e[s][t];i=l<i?l:i,r=l>r?l:r}this.min=i,this.max=r}setFromPoints(e,t){let i=1/0,r=-1/0;for(let s=0,o=t.length;s<o;s++){let a=t[s],l=e.dot(a);i=l<i?l:i,r=l>r?l:r}this.min=i,this.max=r}isSeparated(e){return this.min>e.max||e.min>this.max}};$n.prototype.setFromBox=(function(){let n=new U;return function(t,i){let r=i.min,s=i.max,o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let u=0;u<=1;u++){n.x=r.x*l+s.x*(1-l),n.y=r.y*c+s.y*(1-c),n.z=r.z*u+s.z*(1-u);let h=t.dot(n);o=Math.min(h,o),a=Math.max(h,a)}this.min=o,this.max=a}})();var VC=(function(){let n=new $n;return function(t,i){let r=t.points,s=t.satAxes,o=t.satBounds,a=i.points,l=i.satAxes,c=i.satBounds;for(let u=0;u<3;u++){let h=o[u],f=s[u];if(n.setFromPoints(f,a),h.isSeparated(n))return!1}for(let u=0;u<3;u++){let h=c[u],f=l[u];if(n.setFromPoints(f,r),h.isSeparated(n))return!1}}})();var L1=(function(){let n=new U,e=new U,t=new U;return function(r,s,o){let a=r.start,l=n,c=s.start,u=e;t.subVectors(a,c),n.subVectors(r.end,r.start),e.subVectors(s.end,s.start);let h=t.dot(u),f=u.dot(l),p=u.dot(u),g=t.dot(l),m=l.dot(l)*p-f*f,d,v;m!==0?d=(h*f-g*p)/m:d=0,v=(h+d*f)/p,o.x=d,o.y=v}})(),Ua=(function(){let n=new Ke,e=new U,t=new U;return function(r,s,o,a){L1(r,s,n);let l=n.x,c=n.y;if(l>=0&&l<=1&&c>=0&&c<=1){r.at(l,o),s.at(c,a);return}else if(l>=0&&l<=1){c<0?s.at(0,a):s.at(1,a),r.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?r.at(0,o):r.at(1,o),s.closestPointToPoint(o,!0,a);return}else{let u;l<0?u=r.start:u=r.end;let h;c<0?h=s.start:h=s.end;let f=e,p=t;if(r.closestPointToPoint(h,!0,e),s.closestPointToPoint(u,!0,t),f.distanceToSquared(h)<=p.distanceToSquared(u)){o.copy(f),a.copy(h);return}else{o.copy(u),a.copy(p);return}}}})(),Vg=(function(){let n=new U,e=new U,t=new yn,i=new On;return function(s,o){let{radius:a,center:l}=s,{a:c,b:u,c:h}=o;if(i.start=c,i.end=u,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a||(i.start=c,i.end=h,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a)||(i.start=u,i.end=h,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a))return!0;let x=o.getPlane(t);if(Math.abs(x.distanceToPoint(l))<=a){let d=x.projectPoint(l,e);if(o.containsPoint(d))return!0}return!1}})();var D1=["x","y","z"],fr=1e-15,Hg=fr*fr;function vi(n){return Math.abs(n)<fr}var bn=class extends vn{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new U),this.satBounds=new Array(4).fill().map(()=>new $n),this.points=[this.a,this.b,this.c],this.plane=new yn,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new On,this.needsUpdate=!0}intersectsSphere(e){return Vg(e,this)}update(){let e=this.a,t=this.b,i=this.c,r=this.points,s=this.satAxes,o=this.satBounds,a=s[0],l=o[0];this.getNormal(a),l.setFromPoints(a,r);let c=s[1],u=o[1];c.subVectors(e,t),u.setFromPoints(c,r);let h=s[2],f=o[2];h.subVectors(t,i),f.setFromPoints(h,r);let p=s[3],g=o[3];p.subVectors(i,e),g.setFromPoints(p,r);let x=c.length(),m=h.length(),d=p.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,x<fr?m<fr||d<fr?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(i)):m<fr?d<fr?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):d<fr&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(i),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(a,e),this.needsUpdate=!1}};bn.prototype.closestPointToSegment=(function(){let n=new U,e=new U,t=new On;return function(r,s=null,o=null){let{start:a,end:l}=r,c=this.points,u,h=1/0;for(let f=0;f<3;f++){let p=(f+1)%3;t.start.copy(c[f]),t.end.copy(c[p]),Ua(t,r,n,e),u=n.distanceToSquared(e),u<h&&(h=u,s&&s.copy(n),o&&o.copy(e))}return this.closestPointToPoint(a,n),u=a.distanceToSquared(n),u<h&&(h=u,s&&s.copy(n),o&&o.copy(a)),this.closestPointToPoint(l,n),u=l.distanceToSquared(n),u<h&&(h=u,s&&s.copy(n),o&&o.copy(l)),Math.sqrt(h)}})();bn.prototype.intersectsTriangle=(function(){let n=new bn,e=new $n,t=new $n,i=new U,r=new U,s=new U,o=new U,a=new On,l=new On,c=new U,u=new Ke,h=new Ke;function f(b,M,y,_){let S=i;!b.isDegenerateIntoPoint&&!b.isDegenerateIntoSegment?S.copy(b.plane.normal):S.copy(M.plane.normal);let A=b.satBounds,T=b.satAxes;for(let C=1;C<4;C++){let R=A[C],P=T[C];if(e.setFromPoints(P,M.points),R.isSeparated(e)||(o.copy(S).cross(P),e.setFromPoints(o,b.points),t.setFromPoints(o,M.points),e.isSeparated(t)))return!1}let w=M.satBounds,E=M.satAxes;for(let C=1;C<4;C++){let R=w[C],P=E[C];if(e.setFromPoints(P,b.points),R.isSeparated(e)||(o.crossVectors(S,P),e.setFromPoints(o,b.points),t.setFromPoints(o,M.points),e.isSeparated(t)))return!1}return y&&(_||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),y.start.set(0,0,0),y.end.set(0,0,0)),!0}function p(b,M,y,_,S,A,T,w,E,C,R){let P=T/(T-w);C.x=_+(S-_)*P,R.start.subVectors(M,b).multiplyScalar(P).add(b),P=T/(T-E),C.y=_+(A-_)*P,R.end.subVectors(y,b).multiplyScalar(P).add(b)}function g(b,M,y,_,S,A,T,w,E,C,R){if(S>0)p(b.c,b.a,b.b,_,M,y,E,T,w,C,R);else if(A>0)p(b.b,b.a,b.c,y,M,_,w,T,E,C,R);else if(w*E>0||T!=0)p(b.a,b.b,b.c,M,y,_,T,w,E,C,R);else if(w!=0)p(b.b,b.a,b.c,y,M,_,w,T,E,C,R);else if(E!=0)p(b.c,b.a,b.b,_,M,y,E,T,w,C,R);else return!0;return!1}function x(b,M,y,_){let S=M.degenerateSegment,A=b.plane.distanceToPoint(S.start),T=b.plane.distanceToPoint(S.end);return vi(A)?vi(T)?f(b,M,y,_):(y&&(y.start.copy(S.start),y.end.copy(S.start)),b.containsPoint(S.start)):vi(T)?(y&&(y.start.copy(S.end),y.end.copy(S.end)),b.containsPoint(S.end)):b.plane.intersectLine(S,i)!=null?(y&&(y.start.copy(i),y.end.copy(i)),b.containsPoint(i)):!1}function m(b,M,y){let _=M.a;return vi(b.plane.distanceToPoint(_))&&b.containsPoint(_)?(y&&(y.start.copy(_),y.end.copy(_)),!0):!1}function d(b,M,y){let _=b.degenerateSegment,S=M.a;return _.closestPointToPoint(S,!0,i),S.distanceToSquared(i)<Hg?(y&&(y.start.copy(S),y.end.copy(S)),!0):!1}function v(b,M,y,_){if(b.isDegenerateIntoSegment)if(M.isDegenerateIntoSegment){let S=b.degenerateSegment,A=M.degenerateSegment,T=r,w=s;S.delta(T),A.delta(w);let E=i.subVectors(A.start,S.start),C=T.x*w.y-T.y*w.x;if(vi(C))return!1;let R=(E.x*w.y-E.y*w.x)/C,P=-(T.x*E.y-T.y*E.x)/C;if(R<0||R>1||P<0||P>1)return!1;let D=S.start.z+T.z*R,B=A.start.z+w.z*P;return vi(D-B)?(y&&(y.start.copy(S.start).addScaledVector(T,R),y.end.copy(S.start).addScaledVector(T,R)),!0):!1}else return M.isDegenerateIntoPoint?d(b,M,y):x(M,b,y,_);else{if(b.isDegenerateIntoPoint)return M.isDegenerateIntoPoint?M.a.distanceToSquared(b.a)<Hg?(y&&(y.start.copy(b.a),y.end.copy(b.a)),!0):!1:M.isDegenerateIntoSegment?d(M,b,y):m(M,b,y);if(M.isDegenerateIntoPoint)return m(b,M,y);if(M.isDegenerateIntoSegment)return x(b,M,y,_)}}return function(M,y=null,_=!1){this.needsUpdate&&this.update(),M.isExtendedTriangle?M.needsUpdate&&M.update():(n.copy(M),n.update(),M=n);let S=v(this,M,y,_);if(S!==void 0)return S;let A=this.plane,T=M.plane,w=T.distanceToPoint(this.a),E=T.distanceToPoint(this.b),C=T.distanceToPoint(this.c);vi(w)&&(w=0),vi(E)&&(E=0),vi(C)&&(C=0);let R=w*E,P=w*C;if(R>0&&P>0)return!1;let D=A.distanceToPoint(M.a),B=A.distanceToPoint(M.b),z=A.distanceToPoint(M.c);vi(D)&&(D=0),vi(B)&&(B=0),vi(z)&&(z=0);let O=D*B,Z=D*z;if(O>0&&Z>0)return!1;r.copy(A.normal),s.copy(T.normal);let te=r.cross(s),H=0,ne=Math.abs(te.x),de=Math.abs(te.y);de>ne&&(ne=de,H=1),Math.abs(te.z)>ne&&(H=2);let ae=D1[H],V=this.a[ae],$=this.b[ae],J=this.c[ae],K=M.a[ae],ee=M.b[ae],Ie=M.c[ae];if(g(this,V,$,J,R,P,w,E,C,u,a))return f(this,M,y,_);if(g(M,K,ee,Ie,O,Z,D,B,z,h,l))return f(this,M,y,_);if(u.y<u.x){let qe=u.y;u.y=u.x,u.x=qe,c.copy(a.start),a.start.copy(a.end),a.end.copy(c)}if(h.y<h.x){let qe=h.y;h.y=h.x,h.x=qe,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return u.y<h.x||h.y<u.x?!1:(y&&(h.x>u.x?y.start.copy(l.start):y.start.copy(a.start),h.y<u.y?y.end.copy(l.end):y.end.copy(a.end)),!0)}})();bn.prototype.distanceToPoint=(function(){let n=new U;return function(t){return this.closestPointToPoint(t,n),t.distanceTo(n)}})();bn.prototype.distanceToTriangle=(function(){let n=new U,e=new U,t=["a","b","c"],i=new On,r=new On;return function(o,a=null,l=null){let c=a||l?i:null;if(this.intersectsTriangle(o,c))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let u=1/0;for(let h=0;h<3;h++){let f,p=t[h],g=o[p];this.closestPointToPoint(g,n),f=g.distanceToSquared(n),f<u&&(u=f,a&&a.copy(n),l&&l.copy(g));let x=this[p];o.closestPointToPoint(x,n),f=x.distanceToSquared(n),f<u&&(u=f,a&&a.copy(x),l&&l.copy(n))}for(let h=0;h<3;h++){let f=t[h],p=t[(h+1)%3];i.set(this[f],this[p]);for(let g=0;g<3;g++){let x=t[g],m=t[(g+1)%3];r.set(o[x],o[m]),Ua(i,r,n,e);let d=n.distanceToSquared(e);d<u&&(u=d,a&&a.copy(n),l&&l.copy(e))}}return Math.sqrt(u)}})();var Gt=class{constructor(e,t,i){this.isOrientedBox=!0,this.min=new U,this.max=new U,this.matrix=new Pe,this.invMatrix=new Pe,this.points=new Array(8).fill().map(()=>new U),this.satAxes=new Array(3).fill().map(()=>new U),this.satBounds=new Array(3).fill().map(()=>new $n),this.alignedSatBounds=new Array(3).fill().map(()=>new $n),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),i&&this.matrix.copy(i)}set(e,t,i){this.min.copy(e),this.max.copy(t),this.matrix.copy(i),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};Gt.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,i=this.max,r=this.points;for(let c=0;c<=1;c++)for(let u=0;u<=1;u++)for(let h=0;h<=1;h++){let f=1*c|2*u|4*h,p=r[f];p.x=c?i.x:t.x,p.y=u?i.y:t.y,p.z=h?i.z:t.z,p.applyMatrix4(e)}let s=this.satBounds,o=this.satAxes,a=r[0];for(let c=0;c<3;c++){let u=o[c],h=s[c],f=1<<c,p=r[f];u.subVectors(a,p),h.setFromPoints(u,r)}let l=this.alignedSatBounds;l[0].setFromPointsField(r,"x"),l[1].setFromPointsField(r,"y"),l[2].setFromPointsField(r,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Gt.prototype.intersectsBox=(function(){let n=new $n;return function(t){this.needsUpdate&&this.update();let i=t.min,r=t.max,s=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(n.min=i.x,n.max=r.x,a[0].isSeparated(n)||(n.min=i.y,n.max=r.y,a[1].isSeparated(n))||(n.min=i.z,n.max=r.z,a[2].isSeparated(n)))return!1;for(let l=0;l<3;l++){let c=o[l],u=s[l];if(n.setFromBox(c,t),u.isSeparated(n))return!1}return!0}})();Gt.prototype.intersectsTriangle=(function(){let n=new bn,e=new Array(3),t=new $n,i=new $n,r=new U;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(n.copy(o),n.update(),o=n);let a=this.satBounds,l=this.satAxes;e[0]=o.a,e[1]=o.b,e[2]=o.c;for(let f=0;f<3;f++){let p=a[f],g=l[f];if(t.setFromPoints(g,e),p.isSeparated(t))return!1}let c=o.satBounds,u=o.satAxes,h=this.points;for(let f=0;f<3;f++){let p=c[f],g=u[f];if(t.setFromPoints(g,h),p.isSeparated(t))return!1}for(let f=0;f<3;f++){let p=l[f];for(let g=0;g<4;g++){let x=u[g];if(r.crossVectors(p,x),t.setFromPoints(r,e),i.setFromPoints(r,h),t.isSeparated(i))return!1}}return!0}})();Gt.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();Gt.prototype.distanceToPoint=(function(){let n=new U;return function(t){return this.closestPointToPoint(t,n),t.distanceTo(n)}})();Gt.prototype.distanceToBox=(function(){let n=["x","y","z"],e=new Array(12).fill().map(()=>new On),t=new Array(12).fill().map(()=>new On),i=new U,r=new U;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(r),this.closestPointToPoint(r,i),o.closestPointToPoint(i,r),l&&l.copy(i),c&&c.copy(r)),0;let u=a*a,h=o.min,f=o.max,p=this.points,g=1/0;for(let m=0;m<8;m++){let d=p[m];r.copy(d).clamp(h,f);let v=d.distanceToSquared(r);if(v<g&&(g=v,l&&l.copy(d),c&&c.copy(r),v<u))return Math.sqrt(v)}let x=0;for(let m=0;m<3;m++)for(let d=0;d<=1;d++)for(let v=0;v<=1;v++){let b=(m+1)%3,M=(m+2)%3,y=d<<b|v<<M,_=1<<m|d<<b|v<<M,S=p[y],A=p[_];e[x].set(S,A);let w=n[m],E=n[b],C=n[M],R=t[x],P=R.start,D=R.end;P[w]=h[w],P[E]=d?h[E]:f[E],P[C]=v?h[C]:f[E],D[w]=f[w],D[E]=d?h[E]:f[E],D[C]=v?h[C]:f[E],x++}for(let m=0;m<=1;m++)for(let d=0;d<=1;d++)for(let v=0;v<=1;v++){r.x=m?f.x:h.x,r.y=d?f.y:h.y,r.z=v?f.z:h.z,this.closestPointToPoint(r,i);let b=r.distanceToSquared(i);if(b<g&&(g=b,l&&l.copy(i),c&&c.copy(r),b<u))return Math.sqrt(b)}for(let m=0;m<12;m++){let d=e[m];for(let v=0;v<12;v++){let b=t[v];Ua(d,b,i,r);let M=i.distanceToSquared(r);if(M<g&&(g=M,l&&l.copy(i),c&&c.copy(r),M<u))return Math.sqrt(M)}}return Math.sqrt(g)}})();var Or=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}};var rd=class extends Or{constructor(){super(()=>new bn)}},kn=new rd;var sd=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=i=>{t&&e.push(t),t=i,this.float32Array=new Float32Array(i),this.uint16Array=new Uint16Array(i),this.uint32Array=new Uint32Array(i)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},ht=new sd;var kr,bo,Mo=[],Au=new Or(()=>new ct);function Gg(n,e,t,i,r,s){kr=Au.getPrimitive(),bo=Au.getPrimitive(),Mo.push(kr,bo),ht.setBuffer(n._roots[e]);let o=od(0,n.geometry,t,i,r,s);ht.clearBuffer(),Au.releasePrimitive(kr),Au.releasePrimitive(bo),Mo.pop(),Mo.pop();let a=Mo.length;return a>0&&(bo=Mo[a-1],kr=Mo[a-2]),o}function od(n,e,t,i,r=null,s=0,o=0){let{float32Array:a,uint16Array:l,uint32Array:c}=ht,u=n*2;if(Ot(u,l)){let f=Yt(n,c),p=tn(u,l);return wt(n,a,kr),i(f,p,!1,o,s+n,kr)}else{let w=function(C){let{uint16Array:R,uint32Array:P}=ht,D=C*2;for(;!Ot(D,R);)C=fn(C),D=C*2;return Yt(C,P)},E=function(C){let{uint16Array:R,uint32Array:P}=ht,D=C*2;for(;!Ot(D,R);)C=dn(C,P),D=C*2;return Yt(C,P)+tn(D,R)},f=fn(n),p=dn(n,c),g=f,x=p,m,d,v,b;if(r&&(v=kr,b=bo,wt(g,a,v),wt(x,a,b),m=r(v),d=r(b),d<m)){g=p,x=f;let C=m;m=d,d=C,v=b}v||(v=kr,wt(g,a,v));let M=Ot(g*2,l),y=t(v,M,m,o+1,s+g),_;if(y===2){let C=w(g),P=E(g)-C;_=i(C,P,!0,o+1,s+g,v)}else _=y&&od(g,e,t,i,r,s,o+1);if(_)return!0;b=bo,wt(x,a,b);let S=Ot(x*2,l),A=t(b,S,d,o+1,s+x),T;if(A===2){let C=w(x),P=E(x)-C;T=i(C,P,!0,o+1,s+x,b)}else T=A&&od(x,e,t,i,r,s,o+1);return!!T}}var Na=new U,ld=new U;function Wg(n,e,t={},i=0,r=1/0){let s=i*i,o=r*r,a=1/0,l=null;if(n.shapecast({boundsTraverseOrder:u=>(Na.copy(e).clamp(u.min,u.max),Na.distanceToSquared(e)),intersectsBounds:(u,h,f)=>f<a&&f<o,intersectsTriangle:(u,h)=>{u.closestPointToPoint(e,Na);let f=e.distanceToSquared(Na);return f<a&&(ld.copy(Na),a=f,l=h),f<s}}),a===1/0)return null;let c=Math.sqrt(a);return t.point?t.point.copy(ld):t.point=ld.clone(),t.distance=c,t.faceIndex=l,t}var Eu=parseInt("180")>=169,N1=parseInt("180")<=161,ys=new U,vs=new U,_s=new U,Cu=new Ke,Ru=new Ke,Iu=new Ke,Xg=new U,qg=new U,Yg=new U,Fa=new U;function F1(n,e,t,i,r,s,o,a){let l;if(s===Mn?l=n.intersectTriangle(i,t,e,!0,r):l=n.intersectTriangle(e,t,i,s!==Ht,r),l===null)return null;let c=n.origin.distanceTo(r);return c<o||c>a?null:{distance:c,point:r.clone()}}function B1(n,e,t,i,r,s,o,a,l,c,u){ys.fromBufferAttribute(e,s),vs.fromBufferAttribute(e,o),_s.fromBufferAttribute(e,a);let h=F1(n,ys,vs,_s,Fa,l,c,u);if(h){if(i){Cu.fromBufferAttribute(i,s),Ru.fromBufferAttribute(i,o),Iu.fromBufferAttribute(i,a),h.uv=new Ke;let p=vn.getInterpolation(Fa,ys,vs,_s,Cu,Ru,Iu,h.uv);Eu||(h.uv=p)}if(r){Cu.fromBufferAttribute(r,s),Ru.fromBufferAttribute(r,o),Iu.fromBufferAttribute(r,a),h.uv1=new Ke;let p=vn.getInterpolation(Fa,ys,vs,_s,Cu,Ru,Iu,h.uv1);Eu||(h.uv1=p),N1&&(h.uv2=h.uv1)}if(t){Xg.fromBufferAttribute(t,s),qg.fromBufferAttribute(t,o),Yg.fromBufferAttribute(t,a),h.normal=new U;let p=vn.getInterpolation(Fa,ys,vs,_s,Xg,qg,Yg,h.normal);h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1),Eu||(h.normal=p)}let f={a:s,b:o,c:a,normal:new U,materialIndex:0};if(vn.getNormal(ys,vs,_s,f.normal),h.face=f,h.faceIndex=s,Eu){let p=new U;vn.getBarycoord(Fa,ys,vs,_s,p),h.barycoord=p}}return h}function So(n,e,t,i,r,s,o){let a=i*3,l=a+0,c=a+1,u=a+2,h=n.index;n.index&&(l=h.getX(l),c=h.getX(c),u=h.getX(u));let{position:f,normal:p,uv:g,uv1:x}=n.attributes,m=B1(t,f,p,g,x,l,c,u,e,s,o);return m?(m.faceIndex=i,r&&r.push(m),m):null}function Tt(n,e,t,i){let r=n.a,s=n.b,o=n.c,a=e,l=e+1,c=e+2;t&&(a=t.getX(a),l=t.getX(l),c=t.getX(c)),r.x=i.getX(a),r.y=i.getY(a),r.z=i.getZ(a),s.x=i.getX(l),s.y=i.getY(l),s.z=i.getZ(l),o.x=i.getX(c),o.y=i.getY(c),o.z=i.getZ(c)}function Zg(n,e,t,i,r,s,o,a){let{geometry:l,_indirectBuffer:c}=n;for(let u=i,h=i+r;u<h;u++)So(l,e,t,u,s,o,a)}function Jg(n,e,t,i,r,s,o){let{geometry:a,_indirectBuffer:l}=n,c=1/0,u=null;for(let h=i,f=i+r;h<f;h++){let p;p=So(a,e,t,h,null,s,o),p&&p.distance<c&&(u=p,c=p.distance)}return u}function $g(n,e,t,i,r,s,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let u=n,h=e+n;u<h;u++){let f;if(f=u,Tt(o,f*3,l,c),o.needsUpdate=!0,i(o,f,r,s))return!0}return!1}function Kg(n,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=n.geometry,i=t.index?t.index.array:null,r=t.attributes.position,s,o,a,l,c=0,u=n._roots;for(let f=0,p=u.length;f<p;f++)s=u[f],o=new Uint32Array(s),a=new Uint16Array(s),l=new Float32Array(s),h(0,c),c+=s.byteLength;function h(f,p,g=!1){let x=f*2;if(a[x+15]===65535){let d=o[f+6],v=a[x+14],b=1/0,M=1/0,y=1/0,_=-1/0,S=-1/0,A=-1/0;for(let T=3*d,w=3*(d+v);T<w;T++){let E=i[T],C=r.getX(E),R=r.getY(E),P=r.getZ(E);C<b&&(b=C),C>_&&(_=C),R<M&&(M=R),R>S&&(S=R),P<y&&(y=P),P>A&&(A=P)}return l[f+0]!==b||l[f+1]!==M||l[f+2]!==y||l[f+3]!==_||l[f+4]!==S||l[f+5]!==A?(l[f+0]=b,l[f+1]=M,l[f+2]=y,l[f+3]=_,l[f+4]=S,l[f+5]=A,!0):!1}else{let d=f+8,v=o[f+6],b=d+p,M=v+p,y=g,_=!1,S=!1;e?y||(_=e.has(b),S=e.has(M),y=!_&&!S):(_=!0,S=!0);let A=y||_,T=y||S,w=!1;A&&(w=h(d,p,y));let E=!1;T&&(E=h(v,p,y));let C=w||E;if(C)for(let R=0;R<3;R++){let P=d+R,D=v+R,B=l[P],z=l[P+3],O=l[D],Z=l[D+3];l[f+R]=B<O?B:O,l[f+R+3]=z>Z?z:Z}return C}}}function _i(n,e,t,i,r){let s,o,a,l,c,u,h=1/t.direction.x,f=1/t.direction.y,p=1/t.direction.z,g=t.origin.x,x=t.origin.y,m=t.origin.z,d=e[n],v=e[n+3],b=e[n+1],M=e[n+3+1],y=e[n+2],_=e[n+3+2];return h>=0?(s=(d-g)*h,o=(v-g)*h):(s=(v-g)*h,o=(d-g)*h),f>=0?(a=(b-x)*f,l=(M-x)*f):(a=(M-x)*f,l=(b-x)*f),s>l||a>o||((a>s||isNaN(s))&&(s=a),(l<o||isNaN(o))&&(o=l),p>=0?(c=(y-m)*p,u=(_-m)*p):(c=(_-m)*p,u=(y-m)*p),s>u||c>o)?!1:((c>s||s!==s)&&(s=c),(u<o||o!==o)&&(o=u),s<=r&&o>=i)}function jg(n,e,t,i,r,s,o,a){let{geometry:l,_indirectBuffer:c}=n;for(let u=i,h=i+r;u<h;u++){let f=c?c[u]:u;So(l,e,t,f,s,o,a)}}function Qg(n,e,t,i,r,s,o){let{geometry:a,_indirectBuffer:l}=n,c=1/0,u=null;for(let h=i,f=i+r;h<f;h++){let p;p=So(a,e,t,l?l[h]:h,null,s,o),p&&p.distance<c&&(u=p,c=p.distance)}return u}function e0(n,e,t,i,r,s,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let u=n,h=e+n;u<h;u++){let f;if(f=t.resolveTriangleIndex(u),Tt(o,f*3,l,c),o.needsUpdate=!0,i(o,f,r,s))return!0}return!1}function t0(n,e,t,i,r,s,o){ht.setBuffer(n._roots[e]),cd(0,n,t,i,r,s,o),ht.clearBuffer()}function cd(n,e,t,i,r,s,o){let{float32Array:a,uint16Array:l,uint32Array:c}=ht,u=n*2;if(Ot(u,l)){let f=Yt(n,c),p=tn(u,l);Zg(e,t,i,f,p,r,s,o)}else{let f=fn(n);_i(f,a,i,s,o)&&cd(f,e,t,i,r,s,o);let p=dn(n,c);_i(p,a,i,s,o)&&cd(p,e,t,i,r,s,o)}}var O1=["x","y","z"];function n0(n,e,t,i,r,s){ht.setBuffer(n._roots[e]);let o=ud(0,n,t,i,r,s);return ht.clearBuffer(),o}function ud(n,e,t,i,r,s){let{float32Array:o,uint16Array:a,uint32Array:l}=ht,c=n*2;if(Ot(c,a)){let h=Yt(n,l),f=tn(c,a);return Jg(e,t,i,h,f,r,s)}else{let h=bu(n,l),f=O1[h],g=i.direction[f]>=0,x,m;g?(x=fn(n),m=dn(n,l)):(x=dn(n,l),m=fn(n));let v=_i(x,o,i,r,s)?ud(x,e,t,i,r,s):null;if(v){let y=v.point[f];if(g?y<=o[m+h]:y>=o[m+h+3])return v}let M=_i(m,o,i,r,s)?ud(m,e,t,i,r,s):null;return v&&M?v.distance<=M.distance?v:M:v||M||null}}var Pu=new ct,wo=new bn,To=new bn,Ba=new Pe,i0=new Gt,Lu=new Gt;function r0(n,e,t,i){ht.setBuffer(n._roots[e]);let r=hd(0,n,t,i);return ht.clearBuffer(),r}function hd(n,e,t,i,r=null){let{float32Array:s,uint16Array:o,uint32Array:a}=ht,l=n*2;if(r===null&&(t.boundingBox||t.computeBoundingBox(),i0.set(t.boundingBox.min,t.boundingBox.max,i),r=i0),Ot(l,o)){let u=e.geometry,h=u.index,f=u.attributes.position,p=t.index,g=t.attributes.position,x=Yt(n,a),m=tn(l,o);if(Ba.copy(i).invert(),t.boundsTree)return wt(n,s,Lu),Lu.matrix.copy(Ba),Lu.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:v=>Lu.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(i),v.b.applyMatrix4(i),v.c.applyMatrix4(i),v.needsUpdate=!0;for(let b=x*3,M=(m+x)*3;b<M;b+=3)if(Tt(To,b,h,f),To.needsUpdate=!0,v.intersectsTriangle(To))return!0;return!1}});{let d=Jn(t);for(let v=x*3,b=(m+x)*3;v<b;v+=3){Tt(wo,v,h,f),wo.a.applyMatrix4(Ba),wo.b.applyMatrix4(Ba),wo.c.applyMatrix4(Ba),wo.needsUpdate=!0;for(let M=0,y=d*3;M<y;M+=3)if(Tt(To,M,p,g),To.needsUpdate=!0,wo.intersectsTriangle(To))return!0}}}else{let u=n+8,h=a[n+6];return wt(u,s,Pu),!!(r.intersectsBox(Pu)&&hd(u,e,t,i,r)||(wt(h,s,Pu),r.intersectsBox(Pu)&&hd(h,e,t,i,r)))}}var Du=new Pe,fd=new Gt,Oa=new Gt,k1=new U,z1=new U,V1=new U,H1=new U;function s0(n,e,t,i={},r={},s=0,o=1/0){e.boundingBox||e.computeBoundingBox(),fd.set(e.boundingBox.min,e.boundingBox.max,t),fd.needsUpdate=!0;let a=n.geometry,l=a.attributes.position,c=a.index,u=e.attributes.position,h=e.index,f=kn.getPrimitive(),p=kn.getPrimitive(),g=k1,x=z1,m=null,d=null;r&&(m=V1,d=H1);let v=1/0,b=null,M=null;return Du.copy(t).invert(),Oa.matrix.copy(Du),n.shapecast({boundsTraverseOrder:y=>fd.distanceToBox(y),intersectsBounds:(y,_,S)=>S<v&&S<o?(_&&(Oa.min.copy(y.min),Oa.max.copy(y.max),Oa.needsUpdate=!0),!0):!1,intersectsRange:(y,_)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:A=>Oa.distanceToBox(A),intersectsBounds:(A,T,w)=>w<v&&w<o,intersectsRange:(A,T)=>{for(let w=A,E=A+T;w<E;w++){Tt(p,3*w,h,u),p.a.applyMatrix4(t),p.b.applyMatrix4(t),p.c.applyMatrix4(t),p.needsUpdate=!0;for(let C=y,R=y+_;C<R;C++){Tt(f,3*C,c,l),f.needsUpdate=!0;let P=f.distanceToTriangle(p,g,m);if(P<v&&(x.copy(g),d&&d.copy(m),v=P,b=C,M=w),P<s)return!0}}}});{let S=Jn(e);for(let A=0,T=S;A<T;A++){Tt(p,3*A,h,u),p.a.applyMatrix4(t),p.b.applyMatrix4(t),p.c.applyMatrix4(t),p.needsUpdate=!0;for(let w=y,E=y+_;w<E;w++){Tt(f,3*w,c,l),f.needsUpdate=!0;let C=f.distanceToTriangle(p,g,m);if(C<v&&(x.copy(g),d&&d.copy(m),v=C,b=w,M=A),C<s)return!0}}}}}),kn.releasePrimitive(f),kn.releasePrimitive(p),v===1/0?null:(i.point?i.point.copy(x):i.point=x.clone(),i.distance=v,i.faceIndex=b,r&&(r.point?r.point.copy(d):r.point=d.clone(),r.point.applyMatrix4(Du),x.applyMatrix4(Du),r.distance=x.sub(r.point).length(),r.faceIndex=M),i)}function o0(n,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=n.geometry,i=t.index?t.index.array:null,r=t.attributes.position,s,o,a,l,c=0,u=n._roots;for(let f=0,p=u.length;f<p;f++)s=u[f],o=new Uint32Array(s),a=new Uint16Array(s),l=new Float32Array(s),h(0,c),c+=s.byteLength;function h(f,p,g=!1){let x=f*2;if(a[x+15]===65535){let d=o[f+6],v=a[x+14],b=1/0,M=1/0,y=1/0,_=-1/0,S=-1/0,A=-1/0;for(let T=d,w=d+v;T<w;T++){let E=3*n.resolveTriangleIndex(T);for(let C=0;C<3;C++){let R=E+C;R=i?i[R]:R;let P=r.getX(R),D=r.getY(R),B=r.getZ(R);P<b&&(b=P),P>_&&(_=P),D<M&&(M=D),D>S&&(S=D),B<y&&(y=B),B>A&&(A=B)}}return l[f+0]!==b||l[f+1]!==M||l[f+2]!==y||l[f+3]!==_||l[f+4]!==S||l[f+5]!==A?(l[f+0]=b,l[f+1]=M,l[f+2]=y,l[f+3]=_,l[f+4]=S,l[f+5]=A,!0):!1}else{let d=f+8,v=o[f+6],b=d+p,M=v+p,y=g,_=!1,S=!1;e?y||(_=e.has(b),S=e.has(M),y=!_&&!S):(_=!0,S=!0);let A=y||_,T=y||S,w=!1;A&&(w=h(d,p,y));let E=!1;T&&(E=h(v,p,y));let C=w||E;if(C)for(let R=0;R<3;R++){let P=d+R,D=v+R,B=l[P],z=l[P+3],O=l[D],Z=l[D+3];l[f+R]=B<O?B:O,l[f+R+3]=z>Z?z:Z}return C}}}function a0(n,e,t,i,r,s,o){ht.setBuffer(n._roots[e]),dd(0,n,t,i,r,s,o),ht.clearBuffer()}function dd(n,e,t,i,r,s,o){let{float32Array:a,uint16Array:l,uint32Array:c}=ht,u=n*2;if(Ot(u,l)){let f=Yt(n,c),p=tn(u,l);jg(e,t,i,f,p,r,s,o)}else{let f=fn(n);_i(f,a,i,s,o)&&dd(f,e,t,i,r,s,o);let p=dn(n,c);_i(p,a,i,s,o)&&dd(p,e,t,i,r,s,o)}}var G1=["x","y","z"];function l0(n,e,t,i,r,s){ht.setBuffer(n._roots[e]);let o=pd(0,n,t,i,r,s);return ht.clearBuffer(),o}function pd(n,e,t,i,r,s){let{float32Array:o,uint16Array:a,uint32Array:l}=ht,c=n*2;if(Ot(c,a)){let h=Yt(n,l),f=tn(c,a);return Qg(e,t,i,h,f,r,s)}else{let h=bu(n,l),f=G1[h],g=i.direction[f]>=0,x,m;g?(x=fn(n),m=dn(n,l)):(x=dn(n,l),m=fn(n));let v=_i(x,o,i,r,s)?pd(x,e,t,i,r,s):null;if(v){let y=v.point[f];if(g?y<=o[m+h]:y>=o[m+h+3])return v}let M=_i(m,o,i,r,s)?pd(m,e,t,i,r,s):null;return v&&M?v.distance<=M.distance?v:M:v||M||null}}var Uu=new ct,Ao=new bn,Eo=new bn,ka=new Pe,c0=new Gt,Nu=new Gt;function u0(n,e,t,i){ht.setBuffer(n._roots[e]);let r=md(0,n,t,i);return ht.clearBuffer(),r}function md(n,e,t,i,r=null){let{float32Array:s,uint16Array:o,uint32Array:a}=ht,l=n*2;if(r===null&&(t.boundingBox||t.computeBoundingBox(),c0.set(t.boundingBox.min,t.boundingBox.max,i),r=c0),Ot(l,o)){let u=e.geometry,h=u.index,f=u.attributes.position,p=t.index,g=t.attributes.position,x=Yt(n,a),m=tn(l,o);if(ka.copy(i).invert(),t.boundsTree)return wt(n,s,Nu),Nu.matrix.copy(ka),Nu.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:v=>Nu.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(i),v.b.applyMatrix4(i),v.c.applyMatrix4(i),v.needsUpdate=!0;for(let b=x,M=m+x;b<M;b++)if(Tt(Eo,3*e.resolveTriangleIndex(b),h,f),Eo.needsUpdate=!0,v.intersectsTriangle(Eo))return!0;return!1}});{let d=Jn(t);for(let v=x,b=m+x;v<b;v++){let M=e.resolveTriangleIndex(v);Tt(Ao,3*M,h,f),Ao.a.applyMatrix4(ka),Ao.b.applyMatrix4(ka),Ao.c.applyMatrix4(ka),Ao.needsUpdate=!0;for(let y=0,_=d*3;y<_;y+=3)if(Tt(Eo,y,p,g),Eo.needsUpdate=!0,Ao.intersectsTriangle(Eo))return!0}}}else{let u=n+8,h=a[n+6];return wt(u,s,Uu),!!(r.intersectsBox(Uu)&&md(u,e,t,i,r)||(wt(h,s,Uu),r.intersectsBox(Uu)&&md(h,e,t,i,r)))}}var Fu=new Pe,gd=new Gt,za=new Gt,W1=new U,X1=new U,q1=new U,Y1=new U;function h0(n,e,t,i={},r={},s=0,o=1/0){e.boundingBox||e.computeBoundingBox(),gd.set(e.boundingBox.min,e.boundingBox.max,t),gd.needsUpdate=!0;let a=n.geometry,l=a.attributes.position,c=a.index,u=e.attributes.position,h=e.index,f=kn.getPrimitive(),p=kn.getPrimitive(),g=W1,x=X1,m=null,d=null;r&&(m=q1,d=Y1);let v=1/0,b=null,M=null;return Fu.copy(t).invert(),za.matrix.copy(Fu),n.shapecast({boundsTraverseOrder:y=>gd.distanceToBox(y),intersectsBounds:(y,_,S)=>S<v&&S<o?(_&&(za.min.copy(y.min),za.max.copy(y.max),za.needsUpdate=!0),!0):!1,intersectsRange:(y,_)=>{if(e.boundsTree){let S=e.boundsTree;return S.shapecast({boundsTraverseOrder:A=>za.distanceToBox(A),intersectsBounds:(A,T,w)=>w<v&&w<o,intersectsRange:(A,T)=>{for(let w=A,E=A+T;w<E;w++){let C=S.resolveTriangleIndex(w);Tt(p,3*C,h,u),p.a.applyMatrix4(t),p.b.applyMatrix4(t),p.c.applyMatrix4(t),p.needsUpdate=!0;for(let R=y,P=y+_;R<P;R++){let D=n.resolveTriangleIndex(R);Tt(f,3*D,c,l),f.needsUpdate=!0;let B=f.distanceToTriangle(p,g,m);if(B<v&&(x.copy(g),d&&d.copy(m),v=B,b=R,M=w),B<s)return!0}}}})}else{let S=Jn(e);for(let A=0,T=S;A<T;A++){Tt(p,3*A,h,u),p.a.applyMatrix4(t),p.b.applyMatrix4(t),p.c.applyMatrix4(t),p.needsUpdate=!0;for(let w=y,E=y+_;w<E;w++){let C=n.resolveTriangleIndex(w);Tt(f,3*C,c,l),f.needsUpdate=!0;let R=f.distanceToTriangle(p,g,m);if(R<v&&(x.copy(g),d&&d.copy(m),v=R,b=w,M=A),R<s)return!0}}}}}),kn.releasePrimitive(f),kn.releasePrimitive(p),v===1/0?null:(i.point?i.point.copy(x):i.point=x.clone(),i.distance=v,i.faceIndex=b,r&&(r.point?r.point.copy(d):r.point=d.clone(),r.point.applyMatrix4(Fu),x.applyMatrix4(Fu),r.distance=x.sub(r.point).length(),r.faceIndex=M),i)}function f0(){return typeof SharedArrayBuffer<"u"}var Va=new ht.constructor,Bu=new ht.constructor,zr=new Or(()=>new ct),Co=new ct,Ro=new ct,xd=new ct,yd=new ct,vd=!1;function d0(n,e,t,i){if(vd)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");vd=!0;let r=n._roots,s=e._roots,o,a=0,l=0,c=new Pe().copy(t).invert();for(let u=0,h=r.length;u<h;u++){Va.setBuffer(r[u]),l=0;let f=zr.getPrimitive();wt(0,Va.float32Array,f),f.applyMatrix4(c);for(let p=0,g=s.length;p<g&&(Bu.setBuffer(s[p]),o=Li(0,0,t,c,i,a,l,0,0,f),Bu.clearBuffer(),l+=s[p].length,!o);p++);if(zr.releasePrimitive(f),Va.clearBuffer(),a+=r[u].length,o)break}return vd=!1,o}function Li(n,e,t,i,r,s=0,o=0,a=0,l=0,c=null,u=!1){let h,f;u?(h=Bu,f=Va):(h=Va,f=Bu);let p=h.float32Array,g=h.uint32Array,x=h.uint16Array,m=f.float32Array,d=f.uint32Array,v=f.uint16Array,b=n*2,M=e*2,y=Ot(b,x),_=Ot(M,v),S=!1;if(_&&y)u?S=r(Yt(e,d),tn(e*2,v),Yt(n,g),tn(n*2,x),l,o+e,a,s+n):S=r(Yt(n,g),tn(n*2,x),Yt(e,d),tn(e*2,v),a,s+n,l,o+e);else if(_){let A=zr.getPrimitive();wt(e,m,A),A.applyMatrix4(t);let T=fn(n),w=dn(n,g);wt(T,p,Co),wt(w,p,Ro);let E=A.intersectsBox(Co),C=A.intersectsBox(Ro);S=E&&Li(e,T,i,t,r,o,s,l,a+1,A,!u)||C&&Li(e,w,i,t,r,o,s,l,a+1,A,!u),zr.releasePrimitive(A)}else{let A=fn(e),T=dn(e,d);wt(A,m,xd),wt(T,m,yd);let w=c.intersectsBox(xd),E=c.intersectsBox(yd);if(w&&E)S=Li(n,A,t,i,r,s,o,a,l+1,c,u)||Li(n,T,t,i,r,s,o,a,l+1,c,u);else if(w)if(y)S=Li(n,A,t,i,r,s,o,a,l+1,c,u);else{let C=zr.getPrimitive();C.copy(xd).applyMatrix4(t);let R=fn(n),P=dn(n,g);wt(R,p,Co),wt(P,p,Ro);let D=C.intersectsBox(Co),B=C.intersectsBox(Ro);S=D&&Li(A,R,i,t,r,o,s,l,a+1,C,!u)||B&&Li(A,P,i,t,r,o,s,l,a+1,C,!u),zr.releasePrimitive(C)}else if(E)if(y)S=Li(n,T,t,i,r,s,o,a,l+1,c,u);else{let C=zr.getPrimitive();C.copy(yd).applyMatrix4(t);let R=fn(n),P=dn(n,g);wt(R,p,Co),wt(P,p,Ro);let D=C.intersectsBox(Co),B=C.intersectsBox(Ro);S=D&&Li(T,R,i,t,r,o,s,l,a+1,C,!u)||B&&Li(T,P,i,t,r,o,s,l,a+1,C,!u),zr.releasePrimitive(C)}}return S}var Ou=new Gt,p0=new ct,Z1={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},Ha=class n{static serialize(e,t={}){t={cloneBuffers:!0,...t};let i=e.geometry,r=e._roots,s=e._indirectBuffer,o=i.getIndex(),a;return t.cloneBuffers?a={roots:r.map(l=>l.slice()),index:o?o.array.slice():null,indirectBuffer:s?s.slice():null}:a={roots:r,index:o?o.array:null,indirectBuffer:s},a}static deserialize(e,t,i={}){i={setIndex:!0,indirect:!!e.indirectBuffer,...i};let{index:r,roots:s,indirectBuffer:o}=e,a=new n(t,{...i,[vu]:!0});if(a._roots=s,a._indirectBuffer=o||null,i.setIndex){let l=t.getIndex();if(l===null){let c=new ut(e.index,1,!1);t.setIndex(c)}else l.array!==r&&(l.array.set(r),l.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(t=Object.assign({...Z1,[vu]:!1},t),t.useSharedArrayBuffer&&!f0())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=e,this._roots=null,this._indirectBuffer=null,t[vu]||(zg(this,t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new ct))),this.resolveTriangleIndex=t.indirect?i=>this._indirectBuffer[i]:i=>i}refit(e=null){return(this.indirect?o0:Kg)(this,e)}traverse(e,t=0){let i=this._roots[t],r=new Uint32Array(i),s=new Uint16Array(i);o(0);function o(a,l=0){let c=a*2,u=s[c+15]===65535;if(u){let h=r[a+6],f=s[c+14];e(l,u,new Float32Array(i,a*4,6),h,f)}else{let h=a+32/4,f=r[a+6],p=r[a+7];e(l,u,new Float32Array(i,a*4,6),p)||(o(h,l+1),o(f,l+1))}}}raycast(e,t=Xn,i=0,r=1/0){let s=this._roots,o=this.geometry,a=[],l=t.isMaterial,c=Array.isArray(t),u=o.groups,h=l?t.side:t,f=this.indirect?a0:t0;for(let p=0,g=s.length;p<g;p++){let x=c?t[u[p].materialIndex].side:h,m=a.length;if(f(this,p,x,e,a,i,r),c){let d=u[p].materialIndex;for(let v=m,b=a.length;v<b;v++)a[v].face.materialIndex=d}}return a}raycastFirst(e,t=Xn,i=0,r=1/0){let s=this._roots,o=this.geometry,a=t.isMaterial,l=Array.isArray(t),c=null,u=o.groups,h=a?t.side:t,f=this.indirect?l0:n0;for(let p=0,g=s.length;p<g;p++){let x=l?t[u[p].materialIndex].side:h,m=f(this,p,x,e,i,r);m!=null&&(c==null||m.distance<c.distance)&&(c=m,l&&(m.face.materialIndex=u[p].materialIndex))}return c}intersectsGeometry(e,t){let i=!1,r=this._roots,s=this.indirect?u0:r0;for(let o=0,a=r.length;o<a&&(i=s(this,o,e,t),!i);o++);return i}shapecast(e){let t=kn.getPrimitive(),i=this.indirect?e0:$g,{boundsTraverseOrder:r,intersectsBounds:s,intersectsRange:o,intersectsTriangle:a}=e;if(o&&a){let h=o;o=(f,p,g,x,m)=>h(f,p,g,x,m)?!0:i(f,p,this,a,g,x,t)}else o||(a?o=(h,f,p,g)=>i(h,f,this,a,p,g,t):o=(h,f,p)=>p);let l=!1,c=0,u=this._roots;for(let h=0,f=u.length;h<f;h++){let p=u[h];if(l=Gg(this,h,s,o,r,c),l)break;c+=p.byteLength}return kn.releasePrimitive(t),l}bvhcast(e,t,i){let{intersectsRanges:r,intersectsTriangles:s}=i,o=kn.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=this.indirect?g=>{let x=this.resolveTriangleIndex(g);Tt(o,x*3,a,l)}:g=>{Tt(o,g*3,a,l)},u=kn.getPrimitive(),h=e.geometry.index,f=e.geometry.attributes.position,p=e.indirect?g=>{let x=e.resolveTriangleIndex(g);Tt(u,x*3,h,f)}:g=>{Tt(u,g*3,h,f)};if(s){let g=(x,m,d,v,b,M,y,_)=>{for(let S=d,A=d+v;S<A;S++){p(S),u.a.applyMatrix4(t),u.b.applyMatrix4(t),u.c.applyMatrix4(t),u.needsUpdate=!0;for(let T=x,w=x+m;T<w;T++)if(c(T),o.needsUpdate=!0,s(o,u,T,S,b,M,y,_))return!0}return!1};if(r){let x=r;r=function(m,d,v,b,M,y,_,S){return x(m,d,v,b,M,y,_,S)?!0:g(m,d,v,b,M,y,_,S)}}else r=g}return d0(this,e,t,r)}intersectsBox(e,t){return Ou.set(e.min,e.max,t),Ou.needsUpdate=!0,this.shapecast({intersectsBounds:i=>Ou.intersectsBox(i),intersectsTriangle:i=>Ou.intersectsTriangle(i)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,i={},r={},s=0,o=1/0){return(this.indirect?h0:s0)(this,e,t,i,r,s,o)}closestPointToPoint(e,t={},i=0,r=1/0){return Wg(this,e,t,i,r)}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(i=>{wt(0,new Float32Array(i),p0),e.union(p0)}),e}};function _d(n,e,t){return n===null?null:(n.point.applyMatrix4(e.matrixWorld),n.distance=n.point.distanceTo(t.ray.origin),n.object=e,n)}var tI=parseInt("180")>=166,ku=new Rr,m0=new U,g0=new Pe,J1=pt.prototype.raycast,$1=ra.prototype.raycast,x0=new U,Sn=new pt,zu=[];function y0(n,e){this.isBatchedMesh?K1.call(this,n,e):j1.call(this,n,e)}function K1(n,e){if(this.boundsTrees){let t=this.boundsTrees,i=this._drawInfo||this._instanceInfo,r=this._drawRanges||this._geometryInfo,s=this.matrixWorld;Sn.material=this.material,Sn.geometry=this.geometry;let o=Sn.geometry.boundsTree,a=Sn.geometry.drawRange;Sn.geometry.boundingSphere===null&&(Sn.geometry.boundingSphere=new Bn);for(let l=0,c=i.length;l<c;l++){if(!this.getVisibleAt(l))continue;let u=i[l].geometryIndex;if(Sn.geometry.boundsTree=t[u],this.getMatrixAt(l,Sn.matrixWorld).premultiply(s),!Sn.geometry.boundsTree){this.getBoundingBoxAt(u,Sn.geometry.boundingBox),this.getBoundingSphereAt(u,Sn.geometry.boundingSphere);let h=r[u];Sn.geometry.setDrawRange(h.start,h.count)}Sn.raycast(n,zu);for(let h=0,f=zu.length;h<f;h++){let p=zu[h];p.object=this,p.batchId=l,e.push(p)}zu.length=0}Sn.geometry.boundsTree=o,Sn.geometry.drawRange=a,Sn.material=null,Sn.geometry=null}else $1.call(this,n,e)}function j1(n,e){if(this.geometry.boundsTree){if(this.material===void 0)return;g0.copy(this.matrixWorld).invert(),ku.copy(n.ray).applyMatrix4(g0),x0.setFromMatrixScale(this.matrixWorld),m0.copy(ku.direction).multiply(x0);let t=m0.length(),i=n.near/t,r=n.far/t,s=this.geometry.boundsTree;if(n.firstHitOnly===!0){let o=_d(s.raycastFirst(ku,this.material,i,r),this,n);o&&e.push(o)}else{let o=s.raycast(ku,this.material,i,r);for(let a=0,l=o.length;a<l;a++){let c=_d(o[a],this,n);c&&e.push(c)}}}else J1.call(this,n,e)}var v0=`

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
`;var _0=`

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
`;var aI=`
	${v0}
	${_0}
`;var Md=12e4,Vu=4;function Zt(n,e="Invalid or unsupported mesh data."){if(!n)throw Error(e)}function M0(n){let e="";for(let t=0;t<n.length;t+=24576)e+=btoa(String.fromCharCode(...n.subarray(t,t+24576)));return e}function Ga(n){let e=atob(n),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);return t}function b0(n,e){e(Array.isArray(n)&&n.length<=Vu);let t=0;return n.map(i=>{e(i&&typeof i.name=="string"&&i.name.trim()&&i.name.length<=80);let{name:r,mesh:s,mode:o,matrix:a,opacity:l}=i;e(["trace","view","hidden"].includes(o)&&Number.isInteger(l)&&l>=0&&l<=100),e(Array.isArray(a)&&a.length===16&&a.every(p=>Number.isFinite(p)&&Math.abs(p)<1e7)&&a[3]===0&&a[7]===0&&a[11]===0&&a[15]===1&&new Pe().fromArray(a).determinant()>0),e(s&&Number.isInteger(s.faces)&&s.faces>0&&(t+=s.faces)<=Md);let{faces:c,size:u,positions:h,colors:f}=s;e(Number.isFinite(u)&&u>0&&u<1e10),e(typeof h=="string"&&h.length===48*c&&typeof f=="string"&&f.length===12*c);try{let p=new Float32Array(Ga(h).buffer);e(p.length===c*9&&p.every(g=>Number.isFinite(g)&&Math.abs(g)<=.501)&&Ga(f).length===c*9)}catch{e(!1)}return{name:r,mode:o,matrix:a,opacity:l,mesh:{faces:c,size:u,positions:h,colors:f}}})}var ew=[.58,.65,.73];function tw(n,e){let t=[];for(let i of n.split(`
`)){let r=i.split("#",1)[0].trim();if(!/^(v|f)\s/.test(r))continue;Zt(r.length<65536);let[s,...o]=r.split(/\s+/);if(s==="v"){Zt(t.length<5e5&&o.length>=3);let a=new U().fromArray(o.slice(0,3).map(Number)),l=o.length>=6?new Be().fromArray(o.slice(3,6).map(Number)).convertSRGBToLinear().toArray():ew;t.push({pos:a,rgb:l})}else{Zt(o.length>=3&&o.length<=512,"Use OBJ polygons with 3\u2013512 corners.");let a=o.map(g=>{let x=Number(g.split("/",1)[0]);return Zt(Number.isInteger(x)&&x!==0&&x<=t.length&&x>=-t.length,"Invalid OBJ face index."),t[x<0?t.length+x:x-1]});if(a.length===3){e(...a);continue}let l=new U,c=new U;a.forEach(({pos:g},x)=>l.add(c.crossVectors(g,a[(x+1)%a.length].pos)));let u=[Math.abs(l.x),Math.abs(l.y),Math.abs(l.z)],h=u.indexOf(Math.max(...u)),f=a.map(({pos:g})=>new Ke(g.getComponent((h+1)%3),g.getComponent((h+2)%3))),p=ro.isClockWise(f);for(let[g,x,m]of ro.triangulateShape(f,[]))e(a[g],a[p?m:x],a[p?x:m])}}}function nw(n,e){let t=new DataView(n),i=h=>t.getUint32(h,!0);Zt(t.byteLength>=28&&i(0)===1179937895&&i(4)===2&&i(8)===t.byteLength&&i(16)===1313821514,"Choose a GLB 2.0 file.");let r=20+i(12),s=r+8;Zt(s<=t.byteLength&&i(r+4)===5130562&&s+i(r)<=t.byteLength);let o=JSON.parse(new TextDecoder().decode(new Uint8Array(n,20,r-20)));Zt(o.asset?.version==="2.0"&&o.buffers?.length===1&&!o.buffers[0].uri,"Use a self-contained GLB 2.0 model.");let a=h=>{let f=o.accessors?.[h],p=o.bufferViews?.[f?.bufferView];Zt(f&&p&&p.buffer===0&&!f.sparse&&!p.extensions?.EXT_meshopt_compression,"Use uncompressed mesh data without sparse accessors.");let g={5120:[1,"getInt8"],5121:[1,"getUint8"],5122:[2,"getInt16"],5123:[2,"getUint16"],5125:[4,"getUint32"],5126:[4,"getFloat32"]}[f.componentType],x={VEC3:3,VEC4:4,SCALAR:1}[f.type];Zt(g&&x&&Number.isInteger(f.count)&&f.count>0);let[m,d]=g,v=p.byteStride??m*x,b=f.byteOffset??0,M=p.byteOffset??0;Zt([v,b,M,p.byteLength].every(S=>Number.isSafeInteger(S)&&S>=0)&&v>=m*x&&b+v*(f.count-1)+m*x<=p.byteLength&&M+p.byteLength<=i(r));let y=[5120,5122].includes(f.componentType),_=f.normalized?2**(m*8-(y?1:0))-1:1;return{count:f.count,lanes:x,type:f.componentType,get(S,A=0){Zt(Number.isInteger(S)&&S>=0&&S<f.count);let T=t[d](s+M+b+S*v+A*m,!0)/_;return f.normalized?Math.max(-1,T):T}}};function l(h,f){let p=h.mode??4;if(p<4)return;Zt([4,5,6].includes(p)&&!h.extensions?.KHR_draco_mesh_compression,"Export uncompressed GLB triangles without Draco.");let g=a(h.attributes.POSITION),x=h.indices!=null?a(h.indices):null,m=h.attributes.COLOR_0!=null?a(h.attributes.COLOR_0):null;Zt(g.lanes===3&&(!m||m.lanes>=3)&&(!x||x.lanes===1&&[5121,5123,5125].includes(x.type)));let d=o.materials?.[h.material]?.pbrMetallicRoughness?.baseColorFactor||[1,1,1];function v(M){let y=x?x.get(M):M;return{pos:new U(g.get(y),g.get(y,1),g.get(y,2)).applyMatrix4(f),rgb:[0,1,2].map(S=>d[S]*(m?m.get(y,S):1))}}let b=x?.count??g.count;Zt(b>=3&&(p!==4||b%3===0));for(let M=2;M<b;M+=p===4?3:1){let y=p===5&&M%2;e(v(p===6?0:y?M-1:M-2),v(y?M-2:M-1),v(M))}}let c=new Set;function u(h,f,p){let g=o.nodes?.[h];Zt(g&&p<128&&!c.has(h)&&c.size<2e4),c.add(h),Zt(g.skin==null&&!g.extensions?.EXT_mesh_gpu_instancing,"Bake skinned or instanced meshes before importing.");let x=new Pe;g.matrix?x.fromArray(g.matrix):x.compose(new U(...g.translation||[0,0,0]),new Ln(...g.rotation||[0,0,0,1]),new U(...g.scale||[1,1,1]));let m=f.clone().multiply(x);if(g.mesh!=null)for(let d of o.meshes[g.mesh].primitives)l(d,m);for(let d of g.children||[])u(d,m,p+1)}for(let h of o.scenes?.[o.scene??0]?.nodes||[])u(h,new Pe,0)}async function S0(n,e){Zt(n.size>0&&n.size<=32*1024*1024,"Choose a nonempty OBJ or GLB file up to 32 MB.");let t=new Float64Array(e*9),i=new Uint8Array(e*9),r=new ct,s=0;function o(u,h,f){Zt(s<t.length,"This sketch supports 120,000 triangles in total. Simplify the model first.");for(let{pos:p,rgb:g}of[u,h,f]){Zt([p.x,p.y,p.z,...g].every(Number.isFinite)),p.toArray(t,s),r.expandByPoint(p);for(let x of g)i[s++]=Math.round(255*It.clamp(x,0,1))}}try{if(/\.obj$/i.test(n.name))tw(await n.text(),o);else if(/\.glb$/i.test(n.name))nw(await n.arrayBuffer(),o);else throw Error("Choose an OBJ or GLB file.")}catch(u){throw u instanceof TypeError||u instanceof SyntaxError||u instanceof RangeError?Error("Invalid model. Check the original file."):u}let a=Math.max(...r.getSize(new U).toArray());Zt(s&&Number.isFinite(a)&&a>0&&a<1e10,"No usable triangle surfaces found.");let l=r.getCenter(new U).toArray(),c=new Float32Array(s);for(let u=0;u<s;u++)c[u]=(t[u]-l[u%3])/a,Zt(Math.abs(c[u])<=.501,"Center the model closer to its origin before importing.");return{name:n.name.trim().slice(0,80)||"Model",mode:"trace",opacity:85,mesh:{size:a,faces:s/9,positions:M0(new Uint8Array(c.buffer)),colors:M0(i.subarray(0,s))}}}function Hu(n,e){let t=new Map,i=null,r=new ma(16777215,2.1);r.position.set(-3,6,5);let s=new pa(16777215,12635889,1.65);function o(l){let c=new bt;c.setAttribute("position",new ut(new Float32Array(Ga(l.positions).buffer),3)),c.setAttribute("color",new ut(Ga(l.colors),3,!0)),c.computeVertexNormals();let u=new ha({vertexColors:!0,side:Ht,transparent:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),h=new pt(c,u);return h.matrixAutoUpdate=!1,h.renderOrder=-1,h.raycast=y0,n.add(h),t.set(l,h),h}function a(l=[],c=-1){i=null;let u=new Set;for(let[h,f]of l.entries()){if(f.mode==="hidden")continue;let p=t.get(f.mesh)||o(f.mesh);u.add(f.mesh),p.matrix.fromArray(f.matrix),p.updateMatrixWorld(!0),p.material.opacity=f.opacity/100,p.visible=f.opacity>0,f.mode==="trace"&&c===-1&&(p.geometry.boundsTree||(p.geometry.boundsTree=new Ha(p.geometry)),i=p)}for(let[h,f]of t)u.has(h)||(n.remove(f),f.geometry.dispose(),f.material.dispose(),t.delete(h));t.size&&!r.parent&&n.add(r,s),!t.size&&r.parent&&n.remove(r,s),e()}return{sync:a,get target(){return i}}}function w0(n,e,t,i="fit"){let r=i==="fit"?t*Math.min(innerWidth,innerHeight)*.62:n.mesh.size*Number(i),s=It.clamp(r,1e-5,1e6);return new Pe().makeScale(s,s,s).setPosition(i==="fit"?e:new U).toArray()}async function Gu(n){if(!n||n.size>32*1024*1024)throw Error("Choose an image under 32 MB.");if(!["image/png","image/jpeg","image/webp"].includes(n.type))throw Error("Choose a PNG, JPEG or WebP image.");let e=await createImageBitmap(n).catch(()=>null);if(!e)throw Error("Unable to decode that image.");let t=document.createElement("canvas"),i=Math.min(1,2048/Math.max(e.width,e.height));t.width=Math.max(1,Math.round(e.width*i)),t.height=Math.max(1,Math.round(e.height*i));try{t.getContext("2d").drawImage(e,0,0,t.width,t.height)}finally{e.close()}let r=t.toDataURL("image/webp",.94);if(!r.startsWith("data:image/")||r.length>12*1024*1024)throw Error("Choose a smaller image.");return{name:n.name.trim().slice(0,80)||"Reference",data:r,opacity:70,mode:"trace",aspect:t.width/t.height}}function T0(n,e,t,i){let r=i*Math.min(innerHeight*.61,innerWidth*.58/n.aspect);return new Pe().compose(t,e.quaternion,new U(r*n.aspect,r,1)).toArray()}function Vr(n){let e=new Image;return e.src=n.data,e.decode().then(()=>{if(!e.naturalHeight||Math.max(e.naturalWidth,e.naturalHeight)>2048||Math.abs(e.naturalWidth/e.naturalHeight-n.aspect)>1e-6)throw Error("Invalid image dimensions.");return e})}function Wu(n,e){let t=new Map,i=null;function r(o=[],a=-1){i=null;let l=new Set;o.forEach((c,u)=>{if(c.mode==="hidden"||c.mode==="board")return;l.add(u);let h=t.get(u);if(h&&h.data!==c.data&&s(u),!t.has(u)){let g=new en;g.colorSpace=Qt;let x=new Ir({map:g,transparent:!0,side:Ht,depthWrite:!1,toneMapped:!1});x.forceSinglePass=!0;let m=new pt(new Ri,x);m.matrixAutoUpdate=!1,m.renderOrder=-2;let d=new Dr(new aa(m.geometry),new zi({color:1414591,transparent:!0,depthWrite:!1}));d.renderOrder=-1,m.add(d);let v=Vr(c).then(b=>{t.get(u)?.mesh===m&&(g.image=b,g.needsUpdate=!0,e())}).catch(()=>{t.get(u)?.mesh===m&&(m.visible=!1)});t.set(u,{data:c.data,mesh:m,border:d,ready:v}),n.add(m)}let{mesh:f,border:p}=t.get(u);f.material.opacity=c.opacity/100,f.matrix.fromArray(c.matrix),f.updateMatrixWorld(!0),p.visible=a===u||c.mode==="trace"&&a===-1,p.material.color.setHex(a===u?1091436:1414591),c.mode==="trace"&&(i=f)});for(let c of t.keys())l.has(c)||s(c);e()}function s(o){let{mesh:a,border:l}=t.get(o);n.remove(a),a.geometry.dispose(),a.material.map.dispose(),a.material.dispose(),l.geometry.dispose(),l.material.dispose(),t.delete(o)}return{sync:r,get target(){return i},ready:()=>Promise.all([...t.values()].map(o=>o.ready))}}function bd(n,e,t,i,r,s,o,a){let l=x=>document.getElementById(x),c=new Pe().fromArray(n.matrix),u=l("imageAlpha"),h=!!n.mesh,f=l("meshScale");l("placementTitle").textContent=h?"Place model":"Place image",l("meshUnits").hidden=l("meshSize").hidden=!h,l("pinImage").hidden=h,l("fitImage").textContent=h?"Reset and fit view":"Face current view",f.value="fit",f.onchange=()=>{c.fromArray(s(n,f.value)),p()};function p(x=c){l("imagePercent").textContent=u.value+"%",h&&(l("meshSize").textContent=n.mesh.faces.toLocaleString()+" triangles \xB7 "+n.mesh.size.toPrecision(4)+" source units. Choosing units resets placement at the origin.");let m=t.slice();m[e]={...n,mode:"view",matrix:x.toArray(),opacity:+u.value},r(m,e),i.refresh()}l("fitImage").onclick=()=>{f.value="fit",c.fromArray(s(n)),p()},l("pinImage").onclick=()=>g(!0,"board");function g(x,m="trace"){i.cancel(),f.onchange=null,l("editor").classList.remove("building"),l("imagePlacement").hidden=l("guideActions").hidden=!0,l("pinImage").onclick=l("fitImage").onclick=l("doneGuide").onclick=l("cancelGuide").onclick=u.oninput=null,o(x?{...n,mode:m,matrix:c.toArray().map(d=>d===0?0:d),opacity:+u.value}:null)}return l("editor").classList.add("building"),l("imagePlacement").hidden=l("guideActions").hidden=!1,l("imageTitle").textContent=n.name,u.value=n.opacity,u.oninput=()=>p(),l("doneGuide").onclick=()=>g(!0),l("cancelGuide").onclick=()=>g(!1),i.reset(),i.show(h?"Model":"Image"),p(),{solid:!0,cancel:()=>g(!1),placement:()=>({center:new U().setFromMatrixPosition(c),preview:x=>p(c.clone().premultiply(x)),commit:x=>{let m=c.clone().premultiply(x);if(h&&(!m.elements.every(d=>Number.isFinite(d)&&Math.abs(d)<1e7)||m.determinant()<1e-18)){a("Scale outside supported range \xB7 Try Reset and fit view");return}c=m,p()}})}}var A0={sunDir:{value:new U},sunLight:{value:new Be},hazeColor:{value:new Be},haze:{value:0},shadowAlpha:{value:.16},haloSize:{value:1},bands:{value:!1},lit:{value:!0}};function E0(n,e=!1){let t=A0,i=t.sunDir.value;i.setFromSphericalCoords(1,It.degToRad(90-n.altitude),It.degToRad(n.heading)),t.sunLight.value.set(n.tint).multiplyScalar(n.sun/100),t.hazeColor.value.set(n.world),t.haze.value=n.render&&n.fog&&!e?n.density/100:0,t.lit.value=n.render,t.bands.value=n.toon,t.shadowAlpha.value=n.opacity/100,t.haloSize.value=n.spread/100,Hr[2].visible=n.render&&n.shadows&&i.y>.001&&n.opacity>0&&n.sun>0&&!e,Hr[3].visible=n.render&&n.glow&&!e}var iw=`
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
 }`,rw=`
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
 }`;function Wa(n={},e={}){return new _n({uniforms:A0,vertexShader:iw,fragmentShader:rw,vertexColors:!0,defines:n,transparent:!0,depthWrite:!1,side:Xn,...e})}var Hr=[Wa({},{transparent:!1,depthWrite:!0,side:Ht}),Wa(),Wa({SHADOW:1}),Wa({HALO:1}),Wa({CUTOUT:1},{blending:xc,blendSrc:yc,blendDst:Zs})];function Sd(n,e){let t=new Ci,i=new oo({colorWrite:!1,side:Ht}),r=new pt(new bt,[void 0,i,void 0,void 0,void 0]);r.matrixAutoUpdate=!1,t.add(r);let s=new Ci,o=new Ii(-1,1,1,-1,0,1),a,l,c,u;function h(m){return c===m||(c=m,l?.dispose(),l=null,u=m?Vr(m).then(d=>{c===m&&(l=new en(d),l.colorSpace=Qt,l.needsUpdate=!0,e())}):null),u}let f={};for(let m of["layer","depthMap","imageMap","size","offset","full","scale","paper","imageRatio","kind","focus","clip","ortho","radius","block","noise"])f[m]={value:null};let p=new _n({uniforms:f,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
  }`}),g=new pt(new Ri(2,2),p);g.frustumCulled=!1,s.add(g);function x(m,d,v,b,M,y,{x:_=0,y:S=0,fw:A=M,fh:T=y,background:w="studio",color:E,texture:C=l}={}){let R=w==="transparent",P=v.render&&!R;if(E0(v,R),R||!(P&&(v.grain||v.pixels||v.blur))&&(w!=="studio"||v.background==="Studio")){n.render(m,d);return}a||(a=new yi(M,y,{depthTexture:new ss(M,y),colorSpace:Qt})),a.setSize(M,y);let D=n.autoClear;try{if(n.setRenderTarget(a),n.render(m,d),v.render&&v.blur){n.autoClear=!1;for(let te of m.children)!te.visible||!te.isMesh||!Array.isArray(te.material)||!te.geometry.groups.some(H=>H.materialIndex===1)||(r.geometry=te.geometry,r.matrix.copy(te.matrixWorld),r.matrixWorldNeedsUpdate=!0,n.render(t,d))}}finally{n.autoClear=D,n.setRenderTarget(null)}let B=w==="solid"?"Color":v.background,z=A/innerWidth,O=b.pin?-new U().fromArray(b.pin).applyMatrix4(d.matrixWorldInverse).z:b.d,Z={layer:a.texture,depthMap:a.depthTexture,imageMap:C||null,size:[M,y],offset:[_,T-S-y],full:[A,T],scale:z,clip:[d.near,d.far],ortho:!!d.isOrthographicCamera,kind:B==="Studio"?1:B==="Photo"&&C?3:2,paper:new Be(w==="solid"?E:v.world),imageRatio:v.backdrop?.aspect||1,focus:Math.max(.01,O),radius:P&&v.blur?Math.min(24,160/v.aperture*z):0,block:P&&v.pixels?Math.max(1,Math.round(v.block*z)):1,noise:P&&v.grain?v.noise/100:0};for(let te in Z)f[te].value=Z[te];n.render(s,o)}return{load:h,draw:x,release(){a?.dispose(),a=null}}}var Gi={render:!0,axes:!1,grid:!0,world:"#eaf0f5",background:"Studio",backdrop:null,fog:!1,density:5,heading:-55,altitude:61,tint:"#ffffff",sun:100,shadows:!0,opacity:16,toon:!1,glow:!0,spread:100,blur:!1,aperture:28,grain:!1,noise:10,pixels:!1,block:6},Xa={density:[1,40],heading:[-180,180],altitude:[-90,90],sun:[0,300],opacity:[0,100],spread:[1,250],aperture:[10,220],noise:[1,100],block:[2,32]};function C0(n,e){e(n&&typeof n=="object"&&!Array.isArray(n));let t={...Gi};for(let[i,r]of Object.entries(n))if(Object.hasOwn(Gi,i)){if(i==="backdrop"){if(r===null)continue;e(r&&typeof r.data=="string"&&r.data.length<=12*1024*1024&&/^data:image\/(webp|png);base64,[A-Za-z0-9+/]+=*$/.test(r.data)&&Number.isFinite(r.aspect)&&r.aspect>0),t[i]={data:r.data,aspect:r.aspect};continue}i==="background"?e(["Studio","Color","Photo"].includes(r)):i==="world"||i==="tint"?e(typeof r=="string"&&/^#[a-f0-9]{6}$/i.test(r)):Xa[i]?e(Number.isInteger(r)&&r>=Xa[i][0]&&r<=Xa[i][1]):e(typeof r=="boolean"),t[i]=r}return e(t.background!=="Photo"||t.backdrop),t}function sw(n,e,t,i,r,s){let o=t*t+i*i,a=1,l=0;function c(u,h){let f=u-n,p=h-e;if(!o){f*f+p*p<=s*s&&(a=0,l=1);return}let g=f*i-p*t,x=s*s*o-g*g;if(x<0)return;let m=f*t+p*i,d=Math.sqrt(x);a=Math.min(a,(m-d)/o),l=Math.max(l,(m+d)/o)}if(c(r.x,r.y),r.length){let f=function(x,m,d,v){if(Math.abs(m)<1e-10)return x>=d&&x<=v;let b=(d-x)/m,M=(v-x)/m;return u=Math.max(u,Math.min(b,M)),h=Math.min(h,Math.max(b,M)),u<=h};c(r.endX,r.endY);let u=0,h=1,p=n-r.x,g=e-r.y;f(p*r.cos+g*r.sin,t*r.cos+i*r.sin,0,r.length)&&f(g*r.cos-p*r.sin,i*r.cos-t*r.sin,-s,s)&&(a=Math.min(a,u),l=Math.max(l,h))}if(a=Math.max(0,a),l=Math.min(1,l),l>a)return[a,l]}function ow(n,e,t){if(t-e<1e-8)return!1;let i=0;for(;i<n.length&&n[i][1]<e;)i++;if(i<n.length&&n[i][0]<=e&&n[i][1]>=t)return!1;let r=i;for(;r<n.length&&n[r][0]<=t;)e=Math.min(e,n[r][0]),t=Math.max(t,n[r][1]),r++;return n.splice(i,r-i,[e,t]),!0}function aw(n,e){let t=[],{p:i,flow:r}=n;function s(a,l){if(l-a<1e-6)return;let c={...n,p:[]};n.tone&&(c.tone=[]),r&&(c.flow=[]);function u(h){let f=Math.floor(h),p=Math.min(f+1,i.length/4-1),g=h-f;for(let x=0;x<4;x++)c.p.push(i[f*4+x]*(1-g)+i[p*4+x]*g);n.tone&&c.tone.push(n.tone[f]*(1-g)+n.tone[p]*g),r&&c.flow.push(r[f]*(1-g)+r[p]*g)}u(a);for(let h=Math.floor(a)+1;h<l;h++)u(h);u(l),t.push(c)}let o=0;for(let[a,l]of e)s(o,a),o=l;return s(o,i.length/4-1),t}function R0(n,{radius:e,vacuum:t,flat:i,near:r,far:s,shield:o}){let a=new Map,l;function c(h,f){let{x:p,y:g}=l||{x:h,y:f};l={x:h,y:f};let x=Math.hypot(h-p,f-g),m={x:p,y:g,endX:h,endY:f,length:x,cos:(h-p)/(x||1),sin:(f-g)/(x||1)},d=Math.min(p,h)-e,v=Math.max(p,h)+e,b=Math.min(g,f)-e,M=Math.max(g,f)+e,y=!1;for(let _ of n){if(_.removed||_.left>v||_.right<d||_.top>M||_.bottom<b)continue;let S=_.screen;for(let A=4;A<S.length;A+=4){let T=S[A-4],w=S[A-3],E=S[A],C=S[A+1],R=S[A-2],P=S[A+2];if(R<r||P<r||Math.min(R,P)>s)continue;let D=t?Math.max(S[A-1],S[A+3]):0;if(Math.max(T,E)+D<d||Math.min(T,E)-D>v||Math.max(w,C)+D<b||Math.min(w,C)-D>M)continue;let B=E-T,z=C-w,O=sw(T,w,B,z,m,e+D);if(!O)continue;let[Z,te]=O,H=de=>i?de:de*R/((1-de)*P+de*R),ne=o?Math.min(512,Math.max(1,Math.ceil((te-Z)*Math.hypot(B,z)/3))):1;for(let de=0;de<ne;de++){let ge=Z+(te-Z)*de/ne,ae=Z+(te-Z)*(de+1)/ne,V=(ge+ae)*.5,$=R+(P-R)*H(V);if($>s||o?.(T+V*B,w+V*z,$))continue;if(t){_.removed=!0;break}let J=A/4-1;ow(_.cuts??=[],J+H(ge),J+H(ae))&&(_.pieces=null,y=!0,a.set(_.stroke,_))}if(_.removed){y=!0,a.set(_.stroke,_);break}}}return y}function u(h){let f=[];for(let p of h){let g=a.get(p);if(!g)f.push(p);else if(!g.removed){g.pieces??=aw(p,g.cuts);for(let x of g.pieces)f.push(x)}}return f}return{sweep:c,result:u,get changed(){return a.size>0}}}function I0(n){return n.groups?n:{...n,groups:[{id:1,name:"Group 1",hidden:!1}],activeGroup:1,strokes:n.strokes.map(e=>({...e,group:1}))}}function Io(n,e){return n.solo!=null?n.solo===e.id:!e.hidden}function Ms(n){if(!n.groups)return n.strokes;let e=new Set(n.groups.filter(t=>Io(n,t)).map(t=>t.id));return e.size===n.groups.length?n.strokes:n.strokes.filter(t=>e.has(t.group))}var Di=U,Xu=["Cube","Pyramid","Sphere","Tube"];function L0(n,e){return{kind:n,size:e,segments:{Cube:4,Pyramid:4,Sphere:32,Tube:24}[n],matrix:new Pe().toArray()}}function wd(n,e){let t=[0];for(let s=1;s<n.length;s++)t.push(t[s-1]+n[s].distanceTo(n[s-1]));let i=t.at(-1);if(!(i>1e-6))throw Error("Use a longer stroke.");let r=1;return Array.from({length:e},(s,o)=>{let a=i*o/(e-1);for(;r<n.length-1&&t[r]<a;)r++;return n[r-1].clone().lerp(n[r],(a-t[r-1])/(t[r]-t[r-1]||1))})}function P0(n,e,t){let i=new bt;return i.setAttribute("position",new yt(n,3)),i.setAttribute("uv",new yt(e,2)),i.setIndex(t),i}function D0(n){let e=[],t=[],i=[],r=n[0].length;return n.forEach((s,o)=>s.forEach((a,l)=>{let c=o*r+l;e.push(a.x,a.y,a.z),t.push(l/(r-1),o/(n.length-1)),l&&o&&i.push(c-r-1,c-r,c,c-r-1,c,c-1)})),{pos:e,uv:t,ids:i}}function Td(n){let e=lw(n);return n.pose?e.applyMatrix4(new Pe().fromArray(n.pose)):e}function lw(n){if(n.pos)return P0(n.pos,n.uv,n.ids);if(n.matrix){let i=n.segments,r=n.size,s=r/2,o;switch(n.kind){case"Cube":o=new Pr(r,r,r,i,i,i);break;case"Sphere":o=new so(s,i,Math.max(3,Math.ceil(i/2)));break;case"Tube":o=new to(s,s,r,i,12,!0);break;case"Pyramid":o=new no(s,r,i,12,!1,Math.PI/4);break}return o.applyMatrix4(new Pe().fromArray(n.matrix))}let e=new Ln().fromArray(n.q);if(n.kind==="Curve"){let i=new Di(0,0,n.h*.4).applyQuaternion(e),r=[],s=[],o=[];return n.points.forEach((a,l)=>{let c=new Di(...a),u=l*2,h=l/(n.points.length-1);r.push(...c.clone().sub(i).toArray(),...c.add(i).toArray()),s.push(h,0,h,1),l&&o.push(u-2,u-1,u,u,u-1,u+1)}),P0(r,s,o)}return(n.kind==="Sphere"?new so(Math.min(n.w,n.h)*.42,64,40):new Ri(n.w,n.h)).applyQuaternion(e).translate(...n.center)}function U0(n,e){let t=[];for(let s of n){let o=[];for(let c=0;c<s.p.length;c+=4)o.push(new Di().fromArray(s.p,c));let a=wd(o,65),l=t.at(-1);if(l){let c=h=>l.reduce((f,p,g)=>f+p.distanceToSquared(h[g]),0),u=a.slice().reverse();if(c(u)<c(a)&&a.reverse(),c(a)<1e-10)throw Error("Choose a different stroke. These rails overlap.")}t.push(a)}let i=[],r=Math.max(4,Math.min(24,Math.floor(160/(t.length-1))));for(let s=0;s<t.length-1;s++){let o=t[s],a=t[s+1],l=t[s-1]||o,c=t[s+2]||a;for(let u=0;u<r;u++){let h=u/r,f=1-h;i.push(o.map((p,g)=>{let x=a[g].clone().sub(l[g]).multiplyScalar(.5),m=c[g].clone().sub(o[g]).multiplyScalar(.5),d=p.clone().multiplyScalar(f*f*(1+2*h)).addScaledVector(a[g],h*h*(3-2*h)).addScaledVector(x,f*f*h).addScaledVector(m,-f*h*h);if(t.length===2&&g>0&&g<o.length-1){let v=Math.min(8,g,o.length-1-g),b=o[g-v].clone().lerp(a[g-v],h).add(o[g+v].clone().lerp(a[g+v],h)).multiplyScalar(.5);d.lerp(b,3*f*h)}return p.clone().lerp(a[g],h).lerp(d,e)}))}}return i.push(t.at(-1)),{kind:"Loft",...D0(i)}}function N0(n,e,t){let i,r,s;if(n.kind==="Curve"){let f=wd(n.points.map(g=>new Di(...g)),129),p=new Di(0,0,n.h*.4).applyQuaternion(new Ln().fromArray(n.q));if({pos:i,uv:r,ids:s}=D0(Array.from({length:33},(g,x)=>f.map(m=>m.clone().addScaledVector(p,x/16-1)))),n.pose){let g=new Pe().fromArray(n.pose),x=new Di;for(let m=0;m<i.length;m+=3)x.fromArray(i,m).applyMatrix4(g).toArray(i,m)}}else{let f=Td(n);for(i=Array.from(f.attributes.position.array),r=Array.from(f.attributes.uv.array),s=Array.from(f.index.array),f.dispose();s.length<3600;){let x=function(m,d){let v=Math.min(m,d)*1e5+Math.max(m,d);if(p.has(v))return p.get(v);let b=i.length/3;for(let M=0;M<3;M++)i.push((i[m*3+M]+i[d*3+M])/2);for(let M=0;M<2;M++)r.push((r[m*2+M]+r[d*2+M])/2);return p.set(v,b),b},p=new Map,g=[];for(let m=0;m<s.length;m+=3){let d=s[m],v=s[m+1],b=s[m+2],M=x(d,v),y=x(v,b),_=x(b,d);g.push(d,M,_,M,v,y,_,y,b,M,y,_)}s=g}}let o=(t?new Di(0,-1,0):new Di(1,0,0)).applyQuaternion(e.quaternion),a=new Di(0,0,1).applyQuaternion(e.quaternion),l=[],c=new Di,u=1/0,h=-1/0;for(let f=0;f<i.length;f+=3){let p=c.fromArray(i,f).dot(o);u=Math.min(u,p),h=Math.max(h,p),l.push(p)}if(h-u<1e-5)throw Error("Orbit to see the surface, then try Bend again.");return{sheet:{kind:"Bend",pos:i,uv:r,ids:s},normal:a,weights:l.map(f=>(f-u)/(h-u))}}function F0(n,e,t){let i=wd(e.map(u=>new Di(...u)),129),r=i.at(-1).clone().sub(i[0]);if(r.length()<1e-5)throw Error("Draw an open arc with distinct endpoints.");let s=n.normal.clone().cross(r).normalize(),o=i[0].clone(),a=i.map(u=>u.sub(o).dot(s)),l=n.sheet.pos.slice(),c=n.normal;return n.weights.forEach((u,h)=>{let f=u*128,p=Math.min(127,Math.floor(f)),g=(a[p]+(a[p+1]-a[p])*(f-p))*t;l[h*3]+=c.x*g,l[h*3+1]+=c.y*g,l[h*3+2]+=c.z*g}),{...n.sheet,pos:l}}var sn=U,jn=new Ci,Po=new ga,z0=new sn(0,1,0),kt=document.querySelector("#stage"),cw=document.querySelector("#axis"),Ju=Wu(jn,Qn),Ja=Ju.sync,$u=Hu(jn,Qn),$a=$u.sync;Po.firstHitOnly=!0;var Tn;try{Tn=new du({canvas:kt,alpha:!0,antialias:!0})}catch(n){throw document.querySelector("#toast").textContent="WebGL 2 is unavailable. Try Chrome with hardware acceleration enabled.",n}var{instance:{exports:Yu}}=await WebAssembly.instantiate(await(await fetch("./tubes.wasm")).arrayBuffer(),{env:{abort(){throw Error("Geometry error")}}}),Lo=65536,bs=8;function Rd(n,e,t,i,r,s){let o=t.length/4,a=Lo+t.length*4,l=Yu.memory,c=a+o*s*12-l.buffer.byteLength;c>0&&l.grow(Math.ceil(c/65536)),new Float32Array(l.buffer,Lo,t.length).set(t),Yu.tube(Lo,a,o,s,i,...r),n.set(new Float32Array(l.buffer,a,o*s*3),e)}function Id(n,e,t,i,r){for(let s=0;s<i;s++)for(let o=0;o<r;o++,t++){if(s<i-1){let a=o===r-1?t-o:t+1;n[e++]=t,n[e++]=a,n[e++]=t+r,n[e++]=a,n[e++]=a+r,n[e++]=t+r}(s===0||s===i-1)&&o>0&&o<r-1&&(n[e++]=t-o,n[e++]=s?t:t+1,n[e++]=s?t+1:t)}return e}function Ku(n){let e=0;for(let g of n)e+=g.p.length/4;let t=new Float32Array(e*bs*3),i=new Float32Array(t.length),r=new Uint32Array(e*bs*6),s=new Float32Array(t.length),o=new Float32Array(e*bs*4),a=new Uint8Array(o.length),l=Hr.map(()=>[]),c=0,u=0;for(let g of n){let{p:x,brush:m=Zn,normal:d=[0,0,1],flow:v}=g,b=u,M=ur.indexOf(m.profile),y=ms.indexOf(m.material),_=gs.indexOf(m.pattern),S=x.length/4;Rd(t,c*3,x,M,d,bs),u=Id(r,u,c,S,bs);let A=xs(g),T;for(let E=0;E<S;E++)for(let C=0;C<bs;C++){if(C||(T=A(E)),T.toArray(i,c*3),y===3)s[3*c]=x[4*E+3];else for(let R=0;R<3;R++)s[3*c+R]=t[3*c+R]-x[4*E+R];o[4*c]=m.opacity*.01*(v?.[E]??1),o[4*c+1]=y,o[4*c+2]=_,o[4*c+3]=m.intensity*.01,a[4*c]=Math.round(m.angle*255/180),a[4*c+1]=Math.round(m.contrast*2.55),a[4*c+2]=M===5?255:0,a[4*c+3]=Math.round(m.glow*2.55),c++}let w=r.subarray(b,u);l[y===3?4:m.opacity<100||v||M===5?1:0].push(w),y===1&&l[2].push(w),y===2&&m.glow&&l[3].push(w)}let h=new bt;h.setAttribute("position",new ut(t,3)),h.setAttribute("color",new ut(i,3)),h.setAttribute("radial",new ut(s,3)),h.setAttribute("surface",new ut(o,4)),h.setAttribute("detail",new ut(a,4,!0));let f=new Uint32Array(l.reduce((g,x)=>x.reduce((m,d)=>m+d.length,g),0)),p=0;for(let g of[0,2,1,3,4]){let x=p;for(let m of l[g])f.set(m,p),p+=m.length;p>x&&h.addGroup(x,p-x,g)}return h.setIndex(new ut(f,1)),h}var Ss,B0,wn,Kn,Zu;function V0(n){let e=new Be(n.color),t=.19+.81*(.25*e.r+.65*e.g+.1*e.b);return new Be(.012*t,.91*t,.47*t)}var Do=new ya(new ct,1085802);Do.material.transparent=!0;Do.material.opacity=.6;Do.material.fog=!1;function Ed(n,e){if(n&&(jn.remove(n),n.geometry.dispose()),!e.length)return;let t=new pt(Ku(e),Hr);return jn.add(t),t}function An(n,e){Zu=null,Kn&&Kn.remove(Do);let t=e?.size>0;Ss=Ed(Ss,t?n.filter(i=>!e.has(i)):n),Kn=Ed(Kn,t?[...e].map(i=>({...i,color:V0(i),brush:{...Zn,profile:i.brush?.profile||"Round"},flow:null,tone:null})):[]),Kn&&(Kn.geometry.computeBoundingBox(),Do.box.copy(Kn.geometry.boundingBox),Kn.add(Do),Kn.matrixAutoUpdate=!1,Kn.renderOrder=1),Qn()}function H0(n,e){if(Zu!==n&&(An(n),Zu=n),!Ss)return;let t=Ss.geometry.attributes.color,i=0;for(let r of n){let s=xs(r),o=e.has(r)?V0(r):null;for(let a=0;a<r.p.length/4;a++){let l=o||s(a);for(let c=0;c<bs;c++)t.setXYZ(i++,l.r,l.g,l.b)}}t.needsUpdate=!0,Qn()}function Pd(n){Kn&&(Kn.matrix.copy(n),Kn.matrixWorldNeedsUpdate=!0,Qn())}function ai(){return Pt}function Wi(n){B0=Ed(B0,n),Qn()}var dr=new xa(80,80,8559533,10071226);dr.renderOrder=-3;dr.position.y=-1.38;dr.material.transparent=!0;dr.material.opacity=.29;dr.material.depthWrite=!1;jn.add(dr);jn.fog=new ia(15397109,.05);var ju=new _a(40);ju.setColors(15293259,2402170,3704796);ju.visible=!1;jn.add(ju);var Cd=Sd(Tn,Qn),qa=Sd(Tn,()=>{}),G0=Gi;function Uo(){Cd.draw(jn,Pt,G0,ue,kt.width,kt.height)}function Ka(n=Gi){G0=n,ju.visible=n.axes,dr.visible=n.grid,document.getElementById("editor").classList.toggle("customWorld",n.background!=="Studio"),document.getElementById("grid").classList.toggle("on",n.grid),jn.fog.color.set(n.world),jn.fog.density=n.render&&n.fog?n.density/100:.05,dr.material.fog=!0,Cd.load(n.background==="Photo"?n.backdrop:null)?.catch(()=>{}),n.background==="Studio"&&!(n.render&&(n.blur||n.grain||n.pixels))&&Cd.release(),Qn()}function W0(){Uo();let n=document.createElement("canvas"),e=n.width=innerWidth,t=n.height=innerHeight,i=n.getContext("2d",{willReadFrequently:!0});i.save(),i.translate(e*.48,t*.38),i.scale(e*.7354,t*.8768);let r=i.createRadialGradient(0,0,0,0,0,1);return r.addColorStop(0,"#fbfcfd"),r.addColorStop(.68,"#edf2f5"),r.addColorStop(1,"#e0e8ef"),i.fillStyle=r,i.fillRect(-2,-2,4,4),i.restore(),i.drawImage(kt,0,0,e,t),n}function X0(n,e){Uo();let t=document.createElement("canvas"),i=t.getContext("2d"),r=n/innerWidth,s=e/innerHeight,o=i.createRadialGradient(0,0,0,0,0,1);return o.addColorStop(0,"#fbfcfd"),o.addColorStop(.68,"#edf2f5"),o.addColorStop(1,"#e0e8ef"),i.save(),i.translate(.5-(r-.48)/.7354,.5-(s-.38)/.8768),i.fillStyle=o,i.fillRect(-2,-2,4,4),i.restore(),i.drawImage(kt,Math.floor(r*kt.width),Math.floor(s*kt.height),1,1,0,0,1,1),"#"+Array.from(i.getImageData(0,0,1,1).data.slice(0,3),a=>a.toString(16).padStart(2,"0")).join("")}function q0(){return{heading:Math.round(It.radToDeg(Math.atan2(Math.sin(ue.yaw),Math.cos(ue.yaw)))),altitude:Math.round(It.radToDeg(ue.pitch))}}var O0=new Ii(-1,1,1,-1,.01,500),qu=new xn(36,1,.01,500),Pt=qu,Ad=!1,Y0=new Set;function Qu(n){Y0.add(n)}var ue={yaw:0,pitch:0,d:10,target:new sn,flat:!1};function eh(n,e){return n.focal?18/(n.focal*e):Math.tan(Math.PI/10)}function No(n=ue){return n.focal??18/(innerWidth/innerHeight*Math.tan(Math.PI/10))}function Z0(){delete ue.focal,delete ue.pin}function ja(n=!1){Z0(),Object.assign(ue,{yaw:n?.79:0,pitch:n?.35:0,d:Math.max(9.4,8.9*innerHeight/innerWidth),target:new sn,flat:!1}),zn()}function ws(n){n&&(Z0(),Object.assign(ue,n,{target:new sn().fromArray(n.target)}),zn())}function Xi(){return{...ue,target:ue.target.toArray()}}function J0(n,e){let t=new Ci,i=new pt(Ku(e),Hr),r=new Ii(-3,3,.78,-.78,.01,20);r.position.z=5,t.add(i);let s=n.getContext("2d"),o=Math.min(kt.width/n.width,kt.height/n.height,1),a=Math.floor(n.width*o),l=Math.floor(n.height*o),c=Tn.getPixelRatio();try{Tn.setViewport(0,0,a/c,l/c),Tn.render(t,r),s.clearRect(0,0,n.width,n.height),s.drawImage(kt,0,kt.height-l,a,l,0,0,n.width,n.height)}finally{i.geometry.dispose(),Tn.setViewport(0,0,innerWidth,innerHeight),Uo()}}async function th(n,e=480,t=320){let i=new Ci,r=Wu(i,()=>{});r.sync(n.images,-2),await r.ready();let s=n.environment||Gi,o=s.background==="Photo"?new en(await Vr(s.backdrop)):null;o&&(o.colorSpace=Qt,o.needsUpdate=!0);let a=Hu(i,()=>{});a.sync(n.models,-2);let{yaw:l,pitch:c,d:u,target:h,flat:f}=n.camera,p=e/t,g=eh(n.camera,p),x=u*g,m=f?new Ii(-x*p,x*p,x,-x,.01,500):new xn(It.radToDeg(2*Math.atan(g)),p,.01,500),d=new sn().fromArray(h);m.position.setFromSphericalCoords(u,Math.PI/2-c,l).add(d),m.lookAt(d);let v=new pt(Ku(Ms(n)),Hr);i.add(v);let b=document.createElement("canvas");b.width=e,b.height=t;let M=b.getContext("2d"),y=Math.min(kt.width/e,kt.height/t,1),_=Math.floor(e*y),S=Math.floor(t*y),A=Tn.getPixelRatio();try{return Tn.setViewport(0,0,_/A,S/A),qa.draw(i,m,s,n.camera,_,S,{texture:o}),M.drawImage(kt,0,kt.height-S,_,S,0,0,e,t),b.toDataURL("image/webp",.9)}finally{Tn.setViewport(0,0,innerWidth,innerHeight),v.geometry.dispose(),r.sync(),a.sync(),o?.dispose(),Uo()}}function Ld(){ue.pin&&ue.target.fromArray(ue.pin);let n=Math.max(Math.abs(Math.cos(ue.yaw)),Math.abs(Math.sin(ue.yaw)));Math.abs(Math.tan(ue.pitch))>n?(ue.pitch=Math.sign(ue.pitch)*(Math.PI/2-1e-4),ue.yaw=0):(ue.pitch=0,ue.yaw=Math.round(ue.yaw/(Math.PI/2))*Math.PI/2),ue.flat=!0,zn()}function Dd(n,e){let t=ue.yaw-n*.006,i=It.clamp(ue.pitch+e*.006,-1.5707,1.5707);if(ue.pin){let r=new sn().fromArray(ue.pin),s=new Ln().setFromEuler(new si(-i,t,0,"YXZ"));ue.target.sub(r).applyQuaternion(Pt.quaternion.clone().invert()).applyQuaternion(s).add(r)}ue.yaw=t,ue.pitch=i,zn()}function uw(){let n=cw.getContext("2d");n.clearRect(0,0,180,180);let e=Pt.quaternion.clone().invert(),i=[new sn(1,0,0),z0.clone(),new sn(0,0,1)].flatMap((r,s)=>[1,-1].map(o=>({v:r.clone().multiplyScalar(o).applyQuaternion(e),s:o,i:s})));for(let{v:r,s,i:o}of i.sort((a,l)=>a.v.z-l.v.z)){let a=90+r.x*64,l=90-r.y*64;n.globalAlpha=s>0?1:.45,n.strokeStyle=n.fillStyle=["#e95b4b","#24a77a","#3887dc"][o],n.lineWidth=4,n.beginPath(),n.moveTo(90,90),n.lineTo(a,l),n.stroke(),n.beginPath(),n.arc(a,l,s>0?18:8,0,7),n.fill(),s>0&&(n.fillStyle="white",n.font="bold 21px Arial",n.textAlign="center",n.fillText("XYZ"[o],a,l+7))}}function zn(){let n=innerWidth/innerHeight,e=eh(ue,n),t=ue.d*e;qu.fov=It.radToDeg(2*Math.atan(e)),Pt=ue.flat?O0:qu,Object.assign(O0,{left:-t*n,right:t*n,top:t,bottom:-t}),qu.aspect=n,Pt.position.setFromSphericalCoords(ue.d,Math.PI/2-ue.pitch,ue.yaw).add(ue.target),Pt.lookAt(ue.target),Pt.updateProjectionMatrix(),Pt.updateMatrixWorld(),document.querySelector("#lens").textContent=ue.flat?"Orthographic":"Perspective \xB7 "+Math.round(No())+" mm";let i=document.getElementById("pivotMarker");if(i.hidden=!ue.pin||!document.getElementById("showPivot").checked,!i.hidden){let r=new sn().fromArray(ue.pin).project(Pt);i.hidden=Math.abs(r.z)>1,i.style.left=(r.x+1)*50+"%",i.style.top=(1-r.y)*50+"%"}for(let r of Y0)r();document.querySelector("#projection").classList.toggle("on",ue.flat),uw(),Qn()}function Qn(){Ad||(Ad=!0,requestAnimationFrame(()=>{Ad=!1,Uo()}))}function $0(){Tn.setPixelRatio(Math.min(2,devicePixelRatio)),Tn.setSize(innerWidth,innerHeight,!1),zn()}window.addEventListener("resize",$0);$0();function Ud(n,e){Po.setFromCamera({x:n/innerWidth*2-1,y:1-e/innerHeight*2},Pt);let t=Po.ray.direction,i=Pt.matrixWorldInverse.elements,r=-(i[2]*t.x+i[6]*t.y+i[10]*t.z);return Po.near=Pt.near/r,Po.far=Pt.far/r,Po}function Za(n,e){return Ud(n,e).ray.intersectPlane(new yn().setFromNormalAndCoplanarPoint(Pt.getWorldDirection(new sn),ue.target),new sn)}function Qa(n,e,t,i,r){let s=Za(n,e);ue.d=It.clamp(ue.d*r,.45,400),zn(),ue.target.add(s.sub(Za(t,i))),zn()}function el(n,e){let t=$u.target||Ju.target||wn;return t?Ud(n,e).intersectObject(t,!1)[0]?.point:Za(n,e)}function Wt(){return 2*ue.d*eh(ue,innerWidth/innerHeight)/innerHeight}function K0(n,e){let t=new sn,i=Wt();return n.map(r=>{let{p:s}=r,o=new Float64Array(s.length),a=1/0,l=1/0,c=-1/0,u=-1/0;for(let h=0;h<s.length;h+=4){t.fromArray(s,h).applyMatrix4(Pt.matrixWorldInverse);let f=-t.z,p=e+s[h+3]/i*(ue.flat?1:ue.d/Math.max(.01,f));t.applyMatrix4(Pt.projectionMatrix);let g=(t.x+1)*innerWidth/2,x=(1-t.y)*innerHeight/2;o[h]=g,o[h+1]=x,o[h+2]=f,o[h+3]=p,a=Math.min(a,g-p),c=Math.max(c,g+p),l=Math.min(l,x-p),u=Math.max(u,x+p)}return{stroke:r,screen:o,left:a,right:c,top:l,bottom:u}})}function tl(n,e=!1,t=!1){let i=K0(n,8),r=Wt();return(s,o)=>{let a,l=1/0,c=1/0;for(let{stroke:u,screen:h,left:f,right:p,top:g,bottom:x}of i)if(!(s<f||s>p||o<g||o>x))for(let m=4;m<h.length;m+=4){let d=h[m-4],v=h[m-3],b=h[m]-d,M=h[m+1]-v,y=It.clamp(((s-d)*b+(o-v)*M)/(b*b+M*M||1),0,1),_=d+b*y,S=v+M*y,A=It.lerp(h[m-2],h[m+2],y),T=Math.hypot(_-s,S-o)-It.lerp(h[m-1],h[m+3],y);if(!(A<Pt.near||A>Pt.far||T>0||T>l+.1||Math.abs(T-l)<.1&&A>c)){if((wn||Ju.target||$u.target)&&!e){let w=el(_,S);if(w&&-w.applyMatrix4(Pt.matrixWorldInverse).z+r*2<A)continue}if(a=u,t){let w=ue.flat?y:y*h[m-2]/((1-y)*h[m+2]+y*h[m-2]);a=t==="sample"?{stroke:u,color:"#"+xs(u)(m/4-1,w).getHexString()}:new sn().fromArray(u.p,m-4).lerp(new sn().fromArray(u.p,m),w)}l=T,c=A}}return a}}function j0(n,e,t){let i=tl(n,!0,!0)(e,t);if(i)return i;if(!dr.visible)return null;let r=Ud(e,t).ray.intersectPlane(new yn(z0,1.38),new sn);return r&&Math.max(Math.abs(r.x),Math.abs(r.z))<=40?r:null}function Q0(n){if(!n.length)return!1;let e=new ct,t=new sn,i=0;for(let{p:o}of n)for(let a=0;a<o.length;a+=4)e.expandByPoint(t.fromArray(o,a)),i=Math.max(i,o[a+3]);let r=e.expandByScalar(i).getBoundingSphere(new Bn),s=eh(ue,innerWidth/innerHeight)*Math.min(1,innerWidth/innerHeight);return ue.target.copy(r.center),delete ue.pin,ue.d=It.clamp(r.radius*1.12/(ue.flat?s:Math.sin(Math.atan(s))),.45,400),zn(),!0}function ex(n,e,t){let i=Wt()*2,r=wn||Ju.target||$u.target?(s,o,a)=>{let l=el(s,o);return l&&-l.applyMatrix4(Pt.matrixWorldInverse).z+i<a}:null;return R0(K0(n,0),{radius:e,vacuum:t,shield:r,flat:ue.flat,near:Pt.near,far:Pt.far})}function nh(n,e){return{kind:n,center:ue.target.toArray(),q:Pt.quaternion.toArray(),w:Wt()*innerWidth*.76,h:Wt()*innerHeight*.72,points:e}}function ih(){return wn.geometry.computeBoundingBox(),wn.geometry.boundingBox.getCenter(new sn)}function rh(n){wn.matrixAutoUpdate=!1,wn.matrix.copy(n),wn.matrixWorldNeedsUpdate=!0,Qn()}function sh(n){wn&&(wn.material.uniforms.alpha.value=n/100,Qn())}function li(n,e=null,t=!1){if(wn&&(jn.remove(wn),wn.traverse(l=>{l.geometry.dispose(),l.material.dispose()}),wn=null),Qn(),!n)return;let i=Td(n),r=e||Array.from({length:i.attributes.position.count},()=>1);i.setAttribute("progress",new yt(r,1));let s=n.matrix?n.segments:n.kind==="Sphere"?24:n.kind==="Plane"?Math.max(4,Math.round(12*n.w/n.h)):12,o=n.kind==="Cube"?n.segments:12,a=new _n({transparent:!0,side:Ht,depthWrite:!1,uniforms:{scale:{value:new Ke(s,o)},alpha:{value:(n.opacity??9)/100},editing:{value:t}},vertexShader:"attribute float progress;varying float start;varying vec2 v;void main(){start=progress;v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float start;varying vec2 v;uniform vec2 scale;uniform float alpha;uniform bool editing;
 void main(){vec2 t=v*scale; vec2 grid=abs(fract(t-.5)-.5)/max(fwidth(t),vec2(.0001));
 float l=1.-smoothstep(.0,1.,min(grid.x,grid.y));
 vec2 e=min(v,1.-v)/max(fwidth(v),vec2(.00001));
 float edge=1.-smoothstep(.4,1.8,min(e.x,e.y));
 gl_FragColor=start<max(.012,2.*fwidth(start))?vec4(1.,.38,.05,.97):vec4(editing?vec3(.05,.75,.39):vec3(.15,.61,.8),
 min(.98,alpha+(.19*l+.45*edge)*min(1.,alpha/.09)+(editing?.8*edge:0.)));}`});wn=new pt(i,a),wn.updateMatrixWorld(),jn.add(wn)}var k0,Ya=new nr;for(let n=0;n<3;n++){let e=new sn().setComponent(n,1);Ya.add(new va(e,new sn,1,[15293259,2402170,3704796][n]))}function tx(n){clearTimeout(k0),Ya.children.forEach((e,t)=>{e.visible=!!(n&1<<t)}),Ya.scale.setScalar(Wt()*135),jn.add(Ya),Qn(),k0=setTimeout(()=>{jn.remove(Ya),Qn()},1200)}function nx(n){let e=Pt.clone(),t=innerWidth/innerHeight,i=new Ci,r=Wu(i,()=>{}),o=Ss&&!Kn&&!Zu?Ss.geometry:Ku(Ms(n)),a=new pt(o,Hr),l=n.environment||Gi,c=Xi(),u=qa.load(l.background==="Photo"?l.backdrop:null);i.add(a);let h=Hu(i,()=>{}),f=(n.models||[]).filter(d=>d.mode!=="hidden"),p=(n.images||[]).filter(d=>d.mode==="trace"||d.mode==="view"),g=!1,x=!1;async function m(d,{background:v,color:b,include:M},y){let _=M&&p.length+f.length>0;if(_!==g&&(h.sync(_?f:[],-2),r.sync(_?p:[],-2),g=_),_&&await r.ready(),await u,x)return;let{width:S,height:A}=d,T=d.getContext("2d");if(!T)throw Error("Canvas unavailable. Choose a lower resolution.");let w=Math.max(S,A*t),E=w/t,C=(w-S)/2,R=(E-A)/2;if(T.clearRect(0,0,S,A),v==="studio"){T.save(),T.translate(w*.48-C,E*.38-R),T.scale(w*.52*Math.SQRT2,E*.62*Math.SQRT2);let Z=T.createRadialGradient(0,0,0,0,0,1);Z.addColorStop(0,"#fbfcfd"),Z.addColorStop(.68,"#edf2f5"),Z.addColorStop(1,"#e0e8ef"),T.fillStyle=Z,T.fillRect(-2,-2,4,4),T.restore()}else v==="solid"&&(T.fillStyle=b,T.fillRect(0,0,S,A));let P=l.render&&v!=="transparent"?Math.min(Math.floor(Math.min(kt.width,kt.height)/4),(l.blur?25:0)+(l.pixels?Math.ceil(l.block*w/innerWidth/2)+1:0)):0,D=Math.min(kt.width-2*P,1536),B=Math.min(kt.height-2*P,1536);if(!D||!B)throw Error("Reopen the drawing and try again.");let z=Math.ceil(S/D)*Math.ceil(A/B),O=0;for(let Z=0;Z<A;Z+=B)for(let te=0;te<S;te+=D){let H=Math.min(D,S-te),ne=Math.min(B,A-Z),de=Tn.getPixelRatio();if(kt.width<H||kt.height<ne||Tn.getContext().isContextLost())throw Error("Display changed. Reopen Export image and try again.");let ge=C+te-P,ae=R+Z-P,V=H+2*P,$=ne+2*P;e.setViewOffset(w,E,ge,ae,V,$);let J=Tn.getViewport(new Rt);try{Tn.setViewport(0,0,V/de,$/de),qa.draw(i,e,l,c,V,$,{background:v,color:b,x:ge,y:ae,fw:w,fh:E}),T.drawImage(kt,P,kt.height-ne-P,H,ne,te,Z,H,ne)}finally{Tn.setViewport(J),Uo()}y&&++O<z&&await y(O/z)}}return{draw:m,aspect:t,hasInk:o.index.count>0,planes:p.length+f.length,flat:e.isOrthographicCamera,dispose(){x=!0,r.sync(),h.sync(),Ss?.geometry!==o&&o.dispose(),qa.load(null),qa.release()}}}function ix(n,e,{mode:t,radius:i,inner:r,strength:s}){let o=Yu.memory,a=Lo+n.byteLength-o.buffer.byteLength;a>0&&o.grow(Math.ceil(a/65536));let l=new Float64Array(o.buffer,Lo,n.length);l.set(n);let c=!1;for(let[u,h,f,p]of e)Yu.deform(Lo,n.length/3,t,u,h,f,p,i,r,s)&&(c=!0);return c&&n.set(l),c}var We=n=>document.getElementById(n),rx=(n,e)=>{let t=document.createElement("button");return t.textContent=n,t.onclick=e,t};function hw(n,e){if(n.brush)return n.brush;let t=Math.max(1,Math.min(100,Math.round(2*n.p[3]/e)));return{...Zn,color:n.color,width:t,pressure:"Off"}}function fw(n,e,t){if(!Object.keys(t).some(s=>e[s]!==t[s]))return n;if(!n.brush&&Object.keys(t).every(s=>s==="color"))return{...n,color:t.color};let i={...e,...t},r={...n,brush:i,color:i.color,normal:n.normal||[0,0,1]};if(i.width!==e.width){let s=i.width/e.width;r.p=n.p.slice();for(let o=3;o<r.p.length;o+=4)r.p[o]*=s}return r}function sx({selected:n,ink:e,presets:t=[],exit:i}){let r=We("stylePanel"),s=Wt(),o=new Map(e.map(R=>[R,hw(R,s)])),a={},l=[],c=[];We("restyleWheel").open=!1;let u=gl(We("selectedWheel"),(R,P)=>{P?A({color:R}):(We("inkHex").value=R,We("inkColor").value=R,y({color:R}))}),h=n,f={},p=null,g=0,x=!1,m=!1,d=(R,P)=>P==="group"?R.group:o.get(R)[P];function v(R){if(R in f)return f[R];let P=d(h.values().next().value,R);for(let D of h)if(d(D,R)!==P)return null;return P}function b(R){let P=new Map;for(let D of h){let B=fw(D,o.get(D),R);B!==D&&P.set(D,B)}return P}function M(){if(g=0,m)return An(e,h);if(x)return An(e);let R=b(p||f);An(e.map(P=>R.get(P)||P))}function y(R){p={...f,...R},g||(g=requestAnimationFrame(M))}function _(){p=null,We("styleCount").textContent=h.size+(h.size===1?" stroke":" strokes"),We("styleUndo").disabled=!l.length,We("styleRedo").disabled=!c.length;let R=Object.keys(f).length>0;We("styleApply").disabled=!R&&h===n;for(let z of We("styleMatch").children)z.disabled=R||h.size===e.length;We("matchHint").textContent=R?"Undo style changes to expand the selection.":h.size===e.length?"All visible ink selected.":"Matches visible strokes across groups.";let P=v("color"),D=v("material"),B=v("profile");We("inkHex").value=P?.toUpperCase()||"",We("inkHex").placeholder="Mixed",We("inkColor").value=P||o.get(h.values().next().value).color,u(We("inkColor").value),We("styleProfile").textContent=B||"Mixed",We("styleMaterial").textContent=D||"Mixed";for(let[z,O]of[["inkProfiles",B],["inkMaterials",D],["inkSwatches",P]])for(let Z of We(z).children){let te=Z.value===O;Z.classList.toggle("on",te),Z.setAttribute("aria-pressed",String(te))}for(let[z,{slider:O,number:Z}]of Object.entries(a)){let te=v(z);O.value=te??o.get(h.values().next().value)[z],Z.value=te??"",Z.placeholder="Mix",O.setAttribute("aria-valuetext",te===null?"Mixed":String(te))}We("inkGlow").hidden=D!=="Glow",We("inkPatternRow").hidden=!["Shaded","Shadeless"].includes(D),We("inkPattern").value=v("pattern")||"",We("inkPreset").value="",g||(g=requestAnimationFrame(M))}function S(R,P=h){l.push({targets:h,patch:f}),l.length>60&&l.shift(),c.length=0,f=R,h=P,_()}function A(R){let P={...f,...R};for(let D of Object.keys(R)){let B=!0;for(let z of h)if(d(z,D)!==R[D]){B=!1;break}B&&delete P[D]}if(Object.keys(R).every(D=>f[D]===P[D]))return _();S(P)}function T(R){let P=R?c:l;if(!P.length)return;let D=P.pop();(R?l:c).push({targets:h,patch:f}),h=D.targets,f=D.patch,_()}for(let R of We("styleMatch").children)R.onclick=()=>{let P=R.dataset.match,D=new Set([...h].map(z=>d(z,P))),B=new Set(e.filter(z=>D.has(d(z,P))));B.size>h.size?S({},B):We("matchHint").textContent="No additional matches."};function w(R,P,D){let B=document.createElement("div"),z=document.createElement("input"),O=document.createElement("input");B.className="brushRange",B.textContent=D,z.type="range",O.type="number",O.inputMode="numeric";for(let Z of[z,O]){let[te,H]=Ra[P];Z.min=te,Z.max=H,Z.setAttribute("aria-label","Selected "+P+(Z===O?" value":""))}z.oninput=()=>{O.value=z.value,z.setAttribute("aria-valuetext",z.value),y({[P]:+z.value})},z.onchange=()=>A({[P]:+z.value}),z.onpointercancel=_,O.onchange=()=>O.value&&O.validity.valid?A({[P]:+O.value}):_(),O.onkeydown=Z=>{Z.key==="Enter"&&O.blur()},a[P]={slider:z,number:O},B.append(z,O),We(R).append(B)}We("styleRanges").replaceChildren(),We("inkGlow").replaceChildren(),w("styleRanges","width","Width \xB7 px"),w("styleRanges","opacity","Opacity %"),w("inkGlow","glow","Glow %");for(let[R,P,D]of[["inkProfiles","profile",ur],["inkMaterials","material",ms]])We(R).replaceChildren(...D.map((B,z)=>{let O=rx(B,()=>A({[P]:B}));return O.value=B,P==="profile"&&O.prepend(We("profiles").children[z].querySelector("svg").cloneNode(!0)),O}));We("inkSwatches").replaceChildren(...[...We("colors").children].map(R=>{let P=R.title,D=rx("",()=>A({color:P})),B=document.createElement("i");return D.title=D.value=P,B.style.background=P,D.append(B),D})),We("inkColor").oninput=R=>{y({color:R.target.value}),We("inkHex").value=R.target.value},We("inkColor").onchange=R=>A({color:R.target.value}),We("inkHex").onchange=R=>{let P=R.target.value.trim().replace(/^#/,"").toLowerCase();/^[a-f0-9]{6}$/.test(P)?A({color:"#"+P}):_()},We("inkHex").onkeydown=R=>{R.key==="Enter"&&R.target.blur()},We("inkPattern").replaceChildren(new Option("Mixed",""),...gs.map(R=>new Option(R,R))),We("inkPattern").options[0].disabled=!0,We("inkPattern").onchange=R=>A({pattern:R.target.value}),We("inkPresetRow").hidden=!t.length,We("inkPreset").replaceChildren(new Option("Apply preset\u2026",""),...t.map((R,P)=>new Option(R.name,P))),We("inkPreset").onchange=R=>{let P=t[R.target.value];if(!P)return;let{pressure:D,response:B,...z}=P.brush;A(z)};function E(R){cancelAnimationFrame(g);for(let D of r.querySelectorAll("button,input,select"))D.onclick=D.oninput=D.onchange=D.onkeydown=D.oncontextmenu=null,D.onpointercancel=D.onpointerdown=D.onlostpointercapture=null;We("selectedWheel").replaceWith(We("selectedWheel").cloneNode(!1)),r.hidden=!0,We("editor").classList.remove("restyling");let P=R?b(f):new Map;i(P,R?new Set([...h].map(D=>P.get(D)||D)):n)}We("styleUndo").onclick=()=>T(!1),We("styleRedo").onclick=()=>T(!0),We("styleApply").onclick=()=>E(!0),We("styleCancel").onclick=()=>E(!1);function C(R,P){let D=We(R);function B(z){D.classList.toggle("on",z),P(z),g||(g=requestAnimationFrame(M))}D.classList.remove("on"),D.oncontextmenu=z=>z.preventDefault(),D.onpointerdown=z=>{D.setPointerCapture(z.pointerId),B(!0)},D.onlostpointercapture=()=>B(!1)}return C("styleCompare",R=>x=R),C("styleLocate",R=>m=R),r.hidden=!1,We("editor").classList.add("restyling"),We("styleBody").scrollTop=0,_(),{styling:!0,step:T,cancel:()=>E(!1)}}var dt=n=>document.getElementById(n),dw=["Push","Pinch","Comb"],Nd=["Size","Range","Strength"];function ox(){let n=+dt("liqSize").value/2;return{mode:dw.indexOf(dt("liqMode").value),radius:n,inner:n*dt("liqRange").value/100,strength:dt("liqStrength").value/100}}function pw(n,e,t,i){let r=ox(),s=ai(),o=new U,a=new U(1,0,0).applyQuaternion(s.quaternion),l=new U(0,1,0).applyQuaternion(s.quaternion),c=Wt();function u(v){let b=[],M=1/0,y=1/0,_=-1/0,S=-1/0,A=v.p;for(let T=0;T<A.length;T+=4){o.fromArray(A,T).applyMatrix4(s.matrixWorldInverse);let w=-o.z;o.applyMatrix4(s.projectionMatrix);let E=(o.x+1)*innerWidth/2,C=(1-o.y)*innerHeight/2,R=w>=s.near&&w<=s.far?c*(ue.flat?1:w/ue.d):0;b.push(E,C,R),R&&(M=Math.min(M,E),_=Math.max(_,E),y=Math.min(y,C),S=Math.max(S,C))}return{line:v,coords:new Float64Array(b),left:M,top:y,right:_,bottom:S}}function h(v){if(r.mode===2||e<=0)return v;let{coords:b,line:M}=v,{p:y,flow:_}=M,S=Math.max(8,r.radius*.4),A,T=0;for(let w=3,E=4;w<b.length;w+=3,E+=4){let C=Math.hypot(b[w]-b[w-3],b[w+1]-b[w-2]),R=b[w+2]&&b[w-1]?Math.min(64,Math.ceil(C/S),e-T+1):1;R>1&&!A&&(A={...M,p:y.slice(0,E)},M.tone&&(A.tone=M.tone.slice(0,E/4)),_&&(A.flow=_.slice(0,E/4)));for(let P=1;P<R;P++){let D=P/R,B=D*b[w-1]/((1-D)*b[w+2]+D*b[w-1]);for(let z=0;z<4;z++)A.p.push(y[E+z-4]*(1-B)+y[E+z]*B);M.tone&&A.tone.push(M.tone[E/4-1]*(1-B)+M.tone[E/4]*B),_&&A.flow.push(_[E/4-1]*(1-B)+_[E/4]*B),T++}A&&(A.p.push(y[E],y[E+1],y[E+2],y[E+3]),M.tone&&A.tone.push(M.tone[E/4]),_&&A.flow.push(_[E/4]))}return A?{...u(A),added:T}:v}let f=n.map(u),p=n.slice(),g=[],x=!1;function m(v,b){let M=Math.hypot(v-t,b-i);if(M<.35)return;let y=Math.ceil(M/Math.min(6,r.radius*.18)),_=(v-t)/y,S=(b-i)/y;for(let A=0;A<y;A++)g.push([t+(A+.5)*_,i+(A+.5)*S,_,S]);t=v,i=b}function d(){if(!g.length||!r.strength)return!1;let v=!1,b=1/0,M=1/0,y=-1/0,_=-1/0;for(let[S,A]of g)b=Math.min(b,S-r.radius),y=Math.max(y,S+r.radius),M=Math.min(M,A-r.radius),_=Math.max(_,A+r.radius);for(let S=0;S<f.length;S++){let A=f[S];if(A.left>y||A.right<b||A.top>_||A.bottom<M)continue;A.base||(A=h(A),A.base=A.coords.slice());let{coords:T,base:w,line:E}=A;if(ix(T,g,r)){A.edited||(e-=A.added||0,A.edited={...E,p:E.p.slice()},f[S]=A,p[S]=A.edited);for(let C=0,R=0;C<T.length;C+=3,R+=4){let P=T[C+2];if(!P)continue;let D=(T[C]-w[C])*P,B=(w[C+1]-T[C+1])*P;o.fromArray(E.p,R).addScaledVector(a,D).addScaledVector(l,B).toArray(A.edited.p,R)}A.left=Math.min(A.left,b),A.right=Math.max(A.right,y),A.top=Math.min(A.top,M),A.bottom=Math.max(A.bottom,_),v=x=!0}}return g.length=0,v}return{move:m,flush:d,next:p,get changed(){return x}}}function ax({selected:n,ink:e,total:t,controls:i,exit:r}){let s=[...n],o=e.filter(C=>!n.has(C)),a=dt("liqPanel"),l=dt("liqCursor"),c=dt("liqMode"),u=s,h=null,f=!1,p=!1,g=[],x=[],m=3e5-t+s.reduce((C,R)=>C+R.p.length/4,0),d=["Drag to move nearby points.","Pull points toward the brush center.","Rub over uneven lines to smooth them."];dt("editor").classList.add("liquifying"),dt("liqActions").hidden=!1,dt("liqCount").textContent=s.length+" selected";function v(C,R){l.style.left=C+"px",l.style.top=R+"px",l.hidden=p||f}function b(){l.hidden=!0}function M(){let{radius:C,inner:R,mode:P}=ox();l.style.width=l.style.height=2*C+"px",dt("liqCore").style.width=dt("liqCore").style.height=2*R+"px",l.dataset.mode=c.value,dt("liqHint").textContent=d[P];for(let D of Nd)dt("liq"+D+"Out").textContent=dt("liq"+D).value+(D==="Size"?" px":"%")}function y(){b(),dt("undo").disabled=!g.length||f,dt("redo").disabled=!x.length||f,dt("liqReset").disabled=dt("liqCompare").disabled=u===s,dt("liqApply").disabled=f,dt("liqCompare").classList.toggle("on",f),dt("liqSwitch").textContent=p?"Liquify":"Transform",a.hidden=p,i.show(p?u.length:0,p&&!f?u:null),p?(Wi([]),An(o,new Set(f?s:u))):Wi(f?s:u)}function _(C){g.push(u),g.length>60&&g.shift(),x.length=0,u=C,y()}function S(C){if(f||h)return;let R=C?x:g;R.length&&((C?g:x).push(u),u=R.pop(),y())}function A(){b(),(h||f)&&(h=null,f=!1,y())}function T(C){i.cancel(),A(),dt("editor").classList.remove("liquifying"),a.hidden=dt("liqActions").hidden=!0,Wi([]);for(let R of["liqGrip","liqCompare","liqSwitch","liqReset","liqCancel","liqApply",...Nd.map(P=>"liq"+P),"liqMode"]){let P=dt(R);P.onclick=P.oninput=P.onpointerdown=P.onpointermove=P.onpointerup=P.onpointercancel=P.onlostpointercapture=P.onkeydown=P.onkeyup=P.onblur=null}r(C&&u!==s?new Map(s.map((R,P)=>[R,u[P]])):null,C)}c.oninput=M;let w=dt("liqGrip");w.onpointerdown=C=>{w.setPointerCapture(C.pointerId);let R=c.selectedIndex;w.onpointermove=P=>{w.hasPointerCapture(P.pointerId)&&(c.selectedIndex=Math.min(2,Math.max(0,R+Math.round((P.clientY-C.clientY)/30))),M())}};for(let C of Nd){let R=dt("liq"+C);R.oninput=()=>{M(),v(innerWidth/2,innerHeight/2)},R.onpointerup=R.onpointercancel=R.onblur=b}dt("liqReset").onclick=()=>{u!==s&&_(s)},dt("liqSwitch").onclick=()=>{p=!p,p||An(o),y()};let E=dt("liqCompare");return E.onpointerdown=C=>{E.setPointerCapture(C.pointerId),f=!0,y()},E.onpointerup=E.onpointercancel=E.onlostpointercapture=E.onblur=()=>{f&&(f=!1,y())},E.onkeydown=C=>{(C.key===" "||C.key==="Enter")&&(C.preventDefault(),f=!0,y())},E.onkeyup=E.onblur,dt("liqApply").onclick=()=>T(!0),dt("liqCancel").onclick=()=>T(!1),An(o),M(),y(),{liquid:!0,step:S,hide:b,abort:A,cancel:()=>T(!1),apply:()=>T(!0),get solid(){return p||f},selection:()=>p&&!f?new Set(u):null,transformed:C=>_(u.map(R=>C.get(R)||R)),cursorAt:v,begin(C,R){let P=m-u.reduce((D,B)=>D+B.p.length/4,0);h=pw(u,P,C,R),v(C,R)},move(C,R){v(C,R),h.move(C,R)},preview(){h?.flush()&&Wi(h.next)},finish(){h.flush();let C=h.changed?h.next:null;h=null,b(),C&&_(C)}}}var on=Uint8Array,ci=Uint16Array,zd=Int32Array,Vd=new on([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Hd=new on([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),lx=new on([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),gx=function(n,e){for(var t=new ci(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new zd(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},xx=gx(Vd,2),mw=xx.b,Bd=xx.r;mw[28]=258,Bd[258]=28;var yx=gx(Hd,0),WI=yx.b,cx=yx.r,Od=new ci(32768);for(mt=0;mt<32768;++mt)pr=(mt&43690)>>1|(mt&21845)<<1,pr=(pr&52428)>>2|(pr&13107)<<2,pr=(pr&61680)>>4|(pr&3855)<<4,Od[mt]=((pr&65280)>>8|(pr&255)<<8)>>1;var pr,mt,rl=(function(n,e,t){for(var i=n.length,r=0,s=new ci(e);r<i;++r)n[r]&&++s[n[r]-1];var o=new ci(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(t){a=new ci(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],u=e-n[r],h=o[n[r]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)a[Od[h]>>l]=c}else for(a=new ci(i),r=0;r<i;++r)n[r]&&(a[r]=Od[o[n[r]-1]++]>>15-n[r]);return a}),As=new on(288);for(mt=0;mt<144;++mt)As[mt]=8;var mt;for(mt=144;mt<256;++mt)As[mt]=9;var mt;for(mt=256;mt<280;++mt)As[mt]=7;var mt;for(mt=280;mt<288;++mt)As[mt]=8;var mt,ah=new on(32);for(mt=0;mt<32;++mt)ah[mt]=5;var mt,gw=rl(As,9,0);var xw=rl(ah,5,0);var vx=function(n){return(n+7)/8|0},_x=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new on(n.subarray(e,t))};var yw=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Mi=function(n,e,t){var i=new Error(e||yw[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Mi),!t)throw i;return i};var mr=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8},nl=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8,n[i+2]|=t>>16},Fd=function(n,e){for(var t=[],i=0;i<n.length;++i)n[i]&&t.push({s:i,f:n[i]});var r=t.length,s=t.slice();if(!r)return{t:bx,l:0};if(r==1){var o=new on(t[0].s+1);return o[t[0].s]=1,{t:o,l:1}}t.sort(function(y,_){return y.f-_.f}),t.push({s:-1,f:25001});var a=t[0],l=t[1],c=0,u=1,h=2;for(t[0]={s:-1,f:a.f+l.f,l:a,r:l};u!=r-1;)a=t[t[c].f<t[h].f?c++:h++],l=t[c!=u&&t[c].f<t[h].f?c++:h++],t[u++]={s:-1,f:a.f+l.f,l:a,r:l};for(var f=s[0].s,i=1;i<r;++i)s[i].s>f&&(f=s[i].s);var p=new ci(f+1),g=kd(t[u-1],p,0);if(g>e){var i=0,x=0,m=g-e,d=1<<m;for(s.sort(function(_,S){return p[S.s]-p[_.s]||_.f-S.f});i<r;++i){var v=s[i].s;if(p[v]>e)x+=d-(1<<g-p[v]),p[v]=e;else break}for(x>>=m;x>0;){var b=s[i].s;p[b]<e?x-=1<<e-p[b]++-1:++i}for(;i>=0&&x;--i){var M=s[i].s;p[M]==e&&(--p[M],++x)}g=e}return{t:new on(p),l:g}},kd=function(n,e,t){return n.s==-1?Math.max(kd(n.l,e,t+1),kd(n.r,e,t+1)):e[n.s]=t},ux=function(n){for(var e=n.length;e&&!n[--e];);for(var t=new ci(++e),i=0,r=n[0],s=1,o=function(l){t[i++]=l},a=1;a<=e;++a)if(n[a]==r&&a!=e)++s;else{if(!r&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(r),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(r);s=1,r=n[a]}return{c:t.subarray(0,i),n:e}},il=function(n,e){for(var t=0,i=0;i<e.length;++i)t+=n[i]*e[i];return t},Mx=function(n,e,t){var i=t.length,r=vx(e+2);n[r]=i&255,n[r+1]=i>>8,n[r+2]=n[r]^255,n[r+3]=n[r+1]^255;for(var s=0;s<i;++s)n[r+s+4]=t[s];return(r+4+i)*8},hx=function(n,e,t,i,r,s,o,a,l,c,u){mr(e,u++,t),++r[256];for(var h=Fd(r,15),f=h.t,p=h.l,g=Fd(s,15),x=g.t,m=g.l,d=ux(f),v=d.c,b=d.n,M=ux(x),y=M.c,_=M.n,S=new ci(19),A=0;A<v.length;++A)++S[v[A]&31];for(var A=0;A<y.length;++A)++S[y[A]&31];for(var T=Fd(S,7),w=T.t,E=T.l,C=19;C>4&&!w[lx[C-1]];--C);var R=c+5<<3,P=il(r,As)+il(s,ah)+o,D=il(r,f)+il(s,x)+o+14+3*C+il(S,w)+2*S[16]+3*S[17]+7*S[18];if(l>=0&&R<=P&&R<=D)return Mx(e,u,n.subarray(l,l+c));var B,z,O,Z;if(mr(e,u,1+(D<P)),u+=2,D<P){B=rl(f,p,0),z=f,O=rl(x,m,0),Z=x;var te=rl(w,E,0);mr(e,u,b-257),mr(e,u+5,_-1),mr(e,u+10,C-4),u+=14;for(var A=0;A<C;++A)mr(e,u+3*A,w[lx[A]]);u+=3*C;for(var H=[v,y],ne=0;ne<2;++ne)for(var de=H[ne],A=0;A<de.length;++A){var ge=de[A]&31;mr(e,u,te[ge]),u+=w[ge],ge>15&&(mr(e,u,de[A]>>5&127),u+=de[A]>>12)}}else B=gw,z=As,O=xw,Z=ah;for(var A=0;A<a;++A){var ae=i[A];if(ae>255){var ge=ae>>18&31;nl(e,u,B[ge+257]),u+=z[ge+257],ge>7&&(mr(e,u,ae>>23&31),u+=Vd[ge]);var V=ae&31;nl(e,u,O[V]),u+=Z[V],V>3&&(nl(e,u,ae>>5&8191),u+=Hd[V])}else nl(e,u,B[ae]),u+=z[ae]}return nl(e,u,B[256]),u+z[256]},vw=new zd([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),bx=new on(0),_w=function(n,e,t,i,r,s){var o=s.z||n.length,a=new on(i+o+5*(1+Math.ceil(o/7e3))+r),l=a.subarray(i,a.length-r),c=s.l,u=(s.r||0)&7;if(e){u&&(l[0]=s.r>>3);for(var h=vw[e-1],f=h>>13,p=h&8191,g=(1<<t)-1,x=s.p||new ci(32768),m=s.h||new ci(g+1),d=Math.ceil(t/3),v=2*d,b=function(Je){return(n[Je]^n[Je+1]<<d^n[Je+2]<<v)&g},M=new zd(25e3),y=new ci(288),_=new ci(32),S=0,A=0,T=s.i||0,w=0,E=s.w||0,C=0;T+2<o;++T){var R=b(T),P=T&32767,D=m[R];if(x[P]=D,m[R]=P,E<=T){var B=o-T;if((S>7e3||w>24576)&&(B>423||!c)){u=hx(n,l,0,M,y,_,A,w,C,T-C,u),w=S=A=0,C=T;for(var z=0;z<286;++z)y[z]=0;for(var z=0;z<30;++z)_[z]=0}var O=2,Z=0,te=p,H=P-D&32767;if(B>2&&R==b(T-H))for(var ne=Math.min(f,B)-1,de=Math.min(32767,T),ge=Math.min(258,B);H<=de&&--te&&P!=D;){if(n[T+O]==n[T+O-H]){for(var ae=0;ae<ge&&n[T+ae]==n[T+ae-H];++ae);if(ae>O){if(O=ae,Z=H,ae>ne)break;for(var V=Math.min(H,ae-2),$=0,z=0;z<V;++z){var J=T-H+z&32767,K=x[J],ee=J-K&32767;ee>$&&($=ee,D=J)}}}P=D,D=x[P],H+=P-D&32767}if(Z){M[w++]=268435456|Bd[O]<<18|cx[Z];var Ie=Bd[O]&31,qe=cx[Z]&31;A+=Vd[Ie]+Hd[qe],++y[257+Ie],++_[qe],E=T+O,++S}else M[w++]=n[T],++y[n[T]]}}for(T=Math.max(T,E);T<o;++T)M[w++]=n[T],++y[n[T]];u=hx(n,l,c,M,y,_,A,w,C,T-C,u),c||(s.r=u&7|l[u/8|0]<<3,u-=7,s.h=m,s.p=x,s.i=T,s.w=E)}else{for(var T=s.w||0;T<o+c;T+=65535){var F=T+65535;F>=o&&(l[u/8|0]=c,F=o),u=Mx(l,u+1,n.subarray(T,F))}s.i=o}return _x(a,0,i+vx(u)+r)},Mw=(function(){for(var n=new Int32Array(256),e=0;e<256;++e){for(var t=e,i=9;--i;)t=(t&1&&-306674912)^t>>>1;n[e]=t}return n})(),bw=function(){var n=-1;return{p:function(e){for(var t=n,i=0;i<e.length;++i)t=Mw[t&255^e[i]]^t>>>8;n=t},d:function(){return~n}}};var Sw=function(n,e,t,i,r){if(!r&&(r={l:1},e.dictionary)){var s=e.dictionary.subarray(-32768),o=new on(s.length+n.length);o.set(s),o.set(n,s.length),n=o,r.w=s.length}return _w(n,e.level==null?6:e.level,e.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+e.mem,t,i,r)},ww=function(n,e){var t={};for(var i in n)t[i]=n[i];for(var i in e)t[i]=e[i];return t};var Jt=function(n,e,t){for(;t;++e)n[e]=t,t>>>=8};var Tw=(function(){function n(e,t){if(typeof e=="function"&&(t=e,e={}),this.ondata=t,this.o=e||{},this.s={l:0,i:32768,w:32768,z:32768},this.b=new on(98304),this.o.dictionary){var i=this.o.dictionary.subarray(-32768);this.b.set(i,32768-i.length),this.s.i=32768-i.length}}return n.prototype.p=function(e,t){this.ondata(Sw(e,this.o,0,0,this.s),t)},n.prototype.push=function(e,t){this.ondata||Mi(5),this.s.l&&Mi(4);var i=e.length+this.s.z;if(i>this.b.length){if(i>2*this.b.length-32768){var r=new on(i&-32768);r.set(this.b.subarray(0,this.s.z)),this.b=r}var s=this.b.length-this.s.z;this.b.set(e.subarray(0,s),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(e.subarray(s),32768),this.s.z=e.length-s+32768,this.s.i=32766,this.s.w=32768}else this.b.set(e,this.s.z),this.s.z+=e.length;this.s.l=t&1,(this.s.z>this.s.w+8191||t)&&(this.p(this.b,t||!1),this.s.w=this.s.i,this.s.i-=2)},n.prototype.flush=function(){this.ondata||Mi(5),this.s.l&&Mi(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2},n})();var fx=typeof TextEncoder<"u"&&new TextEncoder,Aw=typeof TextDecoder<"u"&&new TextDecoder,Ew=0;try{Aw.decode(bx,{stream:!0}),Ew=1}catch{}function dx(n,e){if(e){for(var t=new on(n.length),i=0;i<n.length;++i)t[i]=n.charCodeAt(i);return t}if(fx)return fx.encode(n);for(var r=n.length,s=new on(n.length+(n.length>>1)),o=0,a=function(u){s[o++]=u},i=0;i<r;++i){if(o+5>s.length){var l=new on(o+8+(r-i<<1));l.set(s),s=l}var c=n.charCodeAt(i);c<128||e?a(c):c<2048?(a(192|c>>6),a(128|c&63)):c>55295&&c<57344?(c=65536+(c&1047552)|n.charCodeAt(++i)&1023,a(240|c>>18),a(128|c>>12&63),a(128|c>>6&63),a(128|c&63)):(a(224|c>>12),a(128|c>>6&63),a(128|c&63))}return _x(s,0,o)}var Cw=function(n){return n==1?3:n<6?2:n==9?1:0};var oh=function(n){var e=0;if(n)for(var t in n){var i=n[t].length;i>65535&&Mi(9),e+=i+4}return e},px=function(n,e,t,i,r,s,o,a){var l=i.length,c=t.extra,u=a&&a.length,h=oh(c);Jt(n,e,o!=null?33639248:67324752),e+=4,o!=null&&(n[e++]=20,n[e++]=t.os),n[e]=20,e+=2,n[e++]=t.flag<<1|(s<0&&8),n[e++]=r&&8,n[e++]=t.compression&255,n[e++]=t.compression>>8;var f=new Date(t.mtime==null?Date.now():t.mtime),p=f.getFullYear()-1980;if((p<0||p>119)&&Mi(10),Jt(n,e,p<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),e+=4,s!=-1&&(Jt(n,e,t.crc),Jt(n,e+4,s<0?-s-2:s),Jt(n,e+8,t.size)),Jt(n,e+12,l),Jt(n,e+14,h),e+=16,o!=null&&(Jt(n,e,u),Jt(n,e+6,t.attrs),Jt(n,e+10,o),e+=14),n.set(i,e),e+=l,h)for(var g in c){var x=c[g],m=x.length;Jt(n,e,+g),Jt(n,e+2,m),n.set(x,e+4),e+=4+m}return u&&(n.set(a,e),e+=u),e},Rw=function(n,e,t,i,r){Jt(n,e,101010256),Jt(n,e+8,t),Jt(n,e+10,t),Jt(n,e+12,i),Jt(n,e+16,r)},mx=(function(){function n(e){this.filename=e,this.c=bw(),this.size=0,this.compression=0}return n.prototype.process=function(e,t){this.ondata(null,e,t)},n.prototype.push=function(e,t){this.ondata||Mi(5),this.c.p(e),this.size+=e.length,t&&(this.crc=this.c.d()),this.process(e,t||!1)},n})();var Gd=(function(){function n(e,t){var i=this;t||(t={}),mx.call(this,e),this.d=new Tw(t,function(r,s){i.ondata(null,r,s)}),this.compression=8,this.flag=Cw(t.level)}return n.prototype.process=function(e,t){try{this.d.push(e,t)}catch(i){this.ondata(i,null,t)}},n.prototype.push=function(e,t){mx.prototype.push.call(this,e,t)},n})();var Sx=(function(){function n(e){this.ondata=e,this.u=[],this.d=1}return n.prototype.add=function(e){var t=this;if(this.ondata||Mi(5),this.d&2)this.ondata(Mi(4+(this.d&1)*8,0,1),null,!1);else{var i=dx(e.filename),r=i.length,s=e.comment,o=s&&dx(s),a=r!=e.filename.length||o&&s.length!=o.length,l=r+oh(e.extra)+30;r>65535&&this.ondata(Mi(11,0,1),null,!1);var c=new on(l);px(c,0,e,i,a,-1);var u=[c],h=function(){for(var m=0,d=u;m<d.length;m++){var v=d[m];t.ondata(null,v,!1)}u=[]},f=this.d;this.d=0;var p=this.u.length,g=ww(e,{f:i,u:a,o,t:function(){e.terminate&&e.terminate()},r:function(){if(h(),f){var m=t.u[p+1];m?m.r():t.d=1}f=1}}),x=0;e.ondata=function(m,d,v){if(m)t.ondata(m,d,v),t.terminate();else if(x+=d.length,u.push(d),v){var b=new on(16);Jt(b,0,134695760),Jt(b,4,e.crc),Jt(b,8,x),Jt(b,12,e.size),u.push(b),g.c=x,g.b=l+x+16,g.crc=e.crc,g.size=e.size,f&&g.r(),f=1}else f&&h()},this.u.push(g)}},n.prototype.end=function(){var e=this;if(this.d&2){this.ondata(Mi(4+(this.d&1)*8,0,1),null,!0);return}this.d?this.e():this.u.push({r:function(){e.d&1&&(e.u.splice(-1,1),e.e())},t:function(){}}),this.d=3},n.prototype.e=function(){for(var e=0,t=0,i=0,r=0,s=this.u;r<s.length;r++){var o=s[r];i+=46+o.f.length+oh(o.extra)+(o.o?o.o.length:0)}for(var a=new on(i+22),l=0,c=this.u;l<c.length;l++){var o=c[l];px(a,e,o,o.f,o.u,-o.c-2,t,o.o),e+=46+o.f.length+oh(o.extra)+(o.o?o.o.length:0),t+=o.b}Rw(a,e,this.u.length,i,t),this.ondata(null,a,!0),this.d=2},n.prototype.terminate=function(){for(var e=0,t=this.u;e<t.length;e++){var i=t[e];i.t()}this.d=2},n})();function wx(n,e,t){let i=new Map(n.groups.map(a=>[a.id,{name:a.name,parts:new Map}])),r=0,s=0,o=0;for(let a of Ms(n)){let l=a.brush||Zn;if(!l.opacity||a.flow?.every(g=>!g))continue;if(l.material==="Cutout"&&!t){o++;continue}let c=i.get(a.group),u=[l.material,a.color,l.opacity,l.material==="Glow"?l.glow:0,!!a.flow].join("_");c.parts.has(u)||c.parts.set(u,[]);let h=c.parts.get(u),f=h.at(-1),p=a.p.length/4*e;(!f||f.vertices+p>64e3)&&(f={lines:[],vertices:0,brush:l,color:a.color},h.push(f)),f.lines.push(a),f.vertices+=p,r++,s+=p}return{groups:[...i.values()].filter(a=>a.parts.size),sides:e,strokes:r,skipped:o,vertices:s,triangles:2*s-4*r}}function Iw(n,e,t){let{lines:i,vertices:r}=n,s=new Float32Array(r*3),o=t?new Float32Array(r*4):null,a=new(r>65535?Uint32Array:Uint16Array)((2*r-4*i.length)*3),l=0,c=0;for(let f of i){let p=f.brush||Zn,g=f.p.length/4;if(Rd(s,3*l,f.p,ur.indexOf(p.profile),f.normal||[0,0,1],e),c=Id(a,c,l,g,e),o){let x=xs(f),m;for(let d=0;d<g;d++)for(let v=0;v<e;v++,l++)v||(m=x(d)),m.toArray(o,4*l),o[4*l+3]=f.flow?.[d]??1}else l+=g*e}let u=new bt;u.setAttribute("position",new ut(s,3)),u.setIndex(new ut(a,1)),u.computeVertexNormals();let h=u.attributes.normal.array;for(let f=0;f<h.length;f+=3)!h[f]&&!h[f+1]&&!h[f+2]&&(h[f+1]=1);return u.computeBoundingBox(),{pos:s,colors:o,normals:h,indices:a,bounds:u.boundingBox}}var Wd=n=>new TextEncoder().encode(n),lh=n=>new Be(n).convertLinearToSRGB().toArray().map(e=>+e.toFixed(7)).join(" ");function Tx(n){let{brush:e,color:t}=n;return{name:e.material+"_"+t.slice(1),lit:e.material==="Shaded",glow:e.material==="Glow"?e.glow/100:0,alpha:e.opacity/100}}function Pw(){let n={asset:{version:"2.0",generator:"Arcline"},scene:0,scenes:[{nodes:[]}],nodes:[],meshes:[],materials:[],accessors:[],bufferViews:[]},e=[],t=new Map,i=0,r;function s(a,l,c,u){let h=l==="SCALAR"?34963:34962,f=n.bufferViews.push({buffer:0,byteOffset:i,byteLength:a.byteLength,target:h})-1,p=a instanceof Float32Array?5126:a instanceof Uint16Array?5123:5125;e.push(new Blob([a])),i+=a.byteLength;let g=(4-i%4)%4;g&&(e.push(new Uint8Array(g)),i+=g);let x={bufferView:f,componentType:p,count:a.length/c,type:l};return u&&(x.min=u.min.toArray(),x.max=u.max.toArray()),n.accessors.push(x)-1}function o(a){let{name:l,lit:c,alpha:u,glow:h}=Tx(a),f=u<1||!!a.lines[0].flow,p=[l,u,h,f].join("_");if(t.has(p))return t.get(p);let g={name:l,pbrMetallicRoughness:{baseColorFactor:[1,1,1,u],metallicFactor:0,roughnessFactor:.78}};f&&(g.alphaMode="BLEND"),a.brush.material==="Glow"?g.emissiveFactor=new Be(a.color).multiplyScalar(h).toArray():c||(g.extensions={KHR_materials_unlit:{}},n.extensionsUsed=["KHR_materials_unlit"]);let x=n.materials.push(g)-1;return t.set(p,x),x}return{group(a){r=[];let l=n.meshes.push({name:a,primitives:r})-1;n.scenes[0].nodes.push(n.nodes.push({name:a,mesh:l})-1)},add(a,{pos:l,normals:c,colors:u,indices:h,bounds:f}){let p={POSITION:s(l,"VEC3",3,f),NORMAL:s(c,"VEC3",3),COLOR_0:s(u,"VEC4",4)};r.push({attributes:p,indices:s(h,"SCALAR",1),material:o(a)})},end(){n.buffers=[{byteLength:i}];let a=Wd(JSON.stringify(n)),l=new Uint8Array((4-a.length%4)%4).fill(32),c=a.length+l.length,u=new Uint32Array([1179937895,2,28+c+i,c,1313821514]);return new Blob([u,a,l,new Uint32Array([i,5130562]),...e],{type:"model/gltf-binary"})}}}function Lw(n){let e=[],t=new Map,i=1,r=`# Arcline, Y up
`,s="",o,a=0,l=n?new Sx((f,p)=>{f?o=f:e.push(p)}):null,c=n?new Gd("model.obj",{level:1}):null;n&&(l.add(c),r+=`mtllib model.mtl
`);function u(f=!1){if(n?c.push(Wd(r),f):e.push(new Blob([r])),r="",o)throw o}function h(f,p){let{name:g,lit:x,alpha:m,glow:d}=Tx(f),v=m*(p.flow?p.flow.reduce((M,y)=>M+y,0)/p.flow.length:1),b=[g,v,d].join("_");if(!t.has(b)){let M=g+"_"+(t.size+1);t.set(b,M),s+="newmtl "+M+`
Kd `+lh(p.color)+`
d `+v+`
illum `+(x?2:0)+`
`,x&&(s+=`Ks 0.12 0.12 0.12
Ns 18
`),d&&(s+="Ke "+new Be(p.color).multiplyScalar(d).convertLinearToSRGB().toArray().join(" ")+`
`),s+=`
`}return t.get(b)}return{group(f){r+="o "+ ++a+"_"+f.replace(/[^\p{L}\p{N}_.-]/gu,"_")+`
`},add(f,{pos:p,normals:g,indices:x},m){let d=n?"":" "+lh(f.color),v=0,b=0,M=0,y;for(let A=0;A<p.length;A+=3){if(!n&&A===b){let T=f.lines[M++];v=A,b+=T.p.length/4*m*3,y=T.tone?xs(T):null,y||(d=" "+lh(T.color))}y&&(A-v)%(3*m)===0&&(d=" "+lh(y((A-v)/(3*m)))),r+="v "+p[A]+" "+p[A+1]+" "+p[A+2]+d+`
`,r+="vn "+g[A]+" "+g[A+1]+" "+g[A+2]+`
`,r.length>262144&&u()}let _=0,S;for(let A of f.lines){let T=_+(A.p.length/4*m*2-4)*3;if(n){let w=h(f,A);w!==S&&(r+="usemtl "+w+`
`),S=w}for(let w=_;w<T;w+=3){let E=i+x[w],C=i+x[w+1],R=i+x[w+2];r+="f "+E+"//"+E+" "+C+"//"+C+" "+R+"//"+R+`
`,r.length>262144&&u()}_=T}i+=p.length/3},end(){if(u(!0),n){let f=new Gd("model.mtl",{level:1});if(l.add(f),f.push(Wd(s),!0),l.end(),o)throw o}return new Blob(e,{type:n?"application/zip":"model/obj"})}}}async function Ax(n,e,t){let i=e==="glb",r=i?Pw():Lw(e==="zip"),s=0,o=performance.now();for(let a of n.groups){r.group(a.name);for(let l of a.parts.values())for(let c of l)r.add(c,Iw(c,n.sides,i),n.sides),s+=c.vertices,performance.now()-o>40&&(await t(s/n.vertices),o=performance.now())}return r.end()}var Xt=n=>document.getElementById(n),Ex=()=>new Promise(n=>requestAnimationFrame(n));function Cx(n,e){return n>=1?[e,Math.max(1,Math.round(e/n))]:[Math.max(1,Math.round(e*n)),e]}function Xd(n,e,t){let i=document.createElement("a");i.href=URL.createObjectURL(n),i.download=(e.replace(/[^\p{L}\p{N} _()-]/gu,"-").trim()||"Arcline")+"."+t,document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),6e4)}function Rx(n,e,t){let i=Xt("imageExport"),r=Xt("exportSettings"),s=Xt("saveImage"),o=Xt("exportPreview"),a=Xt("exportStatus"),l=Xt("exportSize"),c=Xt("exportFormat"),u=Xt("exportBackground"),h=Xt("exportPlanes"),f=Xt("exportRatio"),p=Xt("exportCustom");if(i.open)return;n.environment&&(u.value="studio");let g;try{g=nx(n)}catch{t("Unable to prepare image. Try hiding some groups.");return}let x=0,m=!1,d=!1,v,b=Math.min(4096,Math.max(Xt("stage").width,Xt("stage").height));Xt("exportCamera").textContent=g.flat?"Orthographic":"Perspective",Xt("planeRow").hidden=!g.planes,h.checked=!1,f.value="view",r.disabled=!1;function M(_,S=!1){a.textContent=_,a.classList.toggle("error",S)}async function y(){if(m||d)return;let _=++x;s.disabled=!0;let S=c.value==="png";u.querySelector("[value=transparent]").disabled=!S,!S&&u.value==="transparent"&&(u.value="solid"),s.textContent=S?"Download PNG":"Download JPEG",Xt("solidRow").hidden=u.value!=="solid",Xt("customRow").hidden=l.value!=="custom";let A=l.value==="custom"?+p.value:l.value==="screen"?b:+l.value;if(!Number.isInteger(A)||A<64||A>4096){Xt("exportPixels").textContent="\u2014",M("Choose a whole number from 64 to 4096.",!0);return}let[T,w]=f.value.split(":").map(Number),E=f.value==="view"?g.aspect:T/w,[C,R]=Cx(E,A);if(Xt("exportPixels").textContent=C+" \xD7 "+R+" px",Xt("exportHint").textContent=(f.value==="view"?"Full camera view. ":"Centered crop. ")+(u.value==="transparent"?"Checkerboard indicates transparency. Glow halos and floor shadows are off.":"Guides, grid and editor controls are omitted."),v={width:C,height:R,background:u.value,color:Xt("exportColor").value,include:h.checked,format:c.value},M("Preparing preview\u2026"),await Ex(),d||x!==_)return;let[P,D]=Cx(E,640);o.width=P,o.height=D;try{if(await g.draw(o,v),d||x!==_)return;M(h.checked?"Includes visible reference images and models.":g.hasInk?"":"No visible strokes to export."),s.disabled=!1}catch(B){!d&&x===_&&M(B.message,!0)}}r.oninput=y,Xt("closeExport").onclick=()=>i.close(),i.onclose=()=>{d=!0,x++,g.dispose(),r.oninput=s.onclick=i.onclose=null},s.onclick=async()=>{if(m||s.disabled)return;m=!0,r.disabled=s.disabled=!0;let _=document.createElement("canvas");_.width=v.width,_.height=v.height;let S=async A=>{if(M("Rendering "+Math.round(100*A)+"%"),await Ex(),d||!i.open)throw Error("Cancelled")};try{await S(0),await g.draw(_,v,S),M("Encoding image\u2026");let A="image/"+v.format,T=await new Promise(w=>_.toBlob(w,A,.95));if(d||!i.open)return;if(!T||T.type!==A)throw Error("Image too large for this device. Choose a lower resolution.");Xd(T,e,v.format==="jpeg"?"jpg":"png"),i.close(),t("Download requested \xB7 "+_.width+" \xD7 "+_.height+" px")}catch(A){d||M(A.message,!0)}finally{_.width=_.height=1,d||(m=!1,r.disabled=s.disabled=!1)}},i.showModal(),y()}var bi=n=>document.getElementById(n),Dw={glb:"One file with vertex colors, pressure opacity and unlit, shaded or emissive materials.",zip:"Extract both files together and open model.obj beside model.mtl. Each stroke uses its firm color and average pressure opacity.",obj:"One OBJ with RGB vertices. Requires a viewer with vertex color support. Choose ZIP for materials and opacity."};function Ix(n,e,t){let i=bi("modelExport"),r=bi("modelSettings"),s=bi("saveModel"),o=bi("modelFormat"),a=bi("modelDetail"),l=bi("modelCutters"),c=bi("modelStatus"),u,h=!1;l.checked=!1,r.disabled=!1;function f(x,m=!1){c.textContent=x,c.classList.toggle("error",m)}function p(){u=wx(n,+a.value,l.checked);let{strokes:x,groups:m,triangles:d,vertices:v,skipped:b}=u;bi("modelGroups").textContent=m.length+" visible "+(m.length===1?"group":"groups")+" \xB7 "+x+" "+(x===1?"stroke":"strokes"),bi("modelCount").textContent=v.toLocaleString()+" vertices \xB7 "+d.toLocaleString()+" triangles",bi("modelHint").textContent=Dw[o.value],bi("cutterRow").hidden=!l.checked&&!b,s.textContent="Download "+o.value.toUpperCase(),s.disabled=!x,x?v>5e5?f("Large model. Try Light detail or Solo on tablets."):f(b?b+" Cutout skipped":"Y up \xB7 World scale"):f("No exportable strokes visible.",!0)}r.oninput=p,bi("closeModel").onclick=()=>i.close(),i.onclose=()=>{h=!0,r.oninput=s.onclick=i.onclose=null};async function g(x){if(f("Building "+Math.round(100*x)+"%"),await new Promise(m=>requestAnimationFrame(m)),h||!i.open)throw Error("Cancelled")}s.onclick=async()=>{if(s.disabled)return;let x=o.value;r.disabled=s.disabled=!0;try{await g(0);let m=await Ax(u,x,g);await g(1),Xd(m,e,x),i.close(),t(x==="zip"?"Extract model.obj and model.mtl together":"Download requested \xB7 "+x.toUpperCase())}catch(m){if(h)return;console.error(m),f("Export failed. Try Light detail or fewer groups.",!0),r.disabled=s.disabled=!1}},p(),i.showModal()}var Ui=n=>document.getElementById(n);function Px(n,e,t,i){let r,s=Ui("board"),o=Ui("boardFrame"),a=Ui("boardPhoto"),l=Ui("boardAlpha"),c=Ui("boardPick"),u=new Map,h,f,p=!1,g=!1,x=1,m=0,d=0,v;function b(w,E,C){return Math.max(E,Math.min(w,C))}function M(){s.hidden||(s.style.left=b(s.offsetLeft,4,innerWidth-s.offsetWidth-4)+"px",s.style.top=b(s.offsetTop,4,innerHeight-s.offsetHeight-4)+"px")}function y(){let w=o.clientWidth*x*.5,E=o.clientHeight*x*.5;m=b(m,-w,w),d=b(d,-E,E),a.style.transform="translate("+m+"px,"+d+"px) scale("+x+")"}function _(w){g=w,c.classList.toggle("on",w)}function S(w){p=w,Ui("lockBoard").textContent=w?"Unlock":"Lock";for(let E of["gripBoard","boardResize","boardPick","boardAlpha","boardPlace","hideBoard"])Ui(E).disabled=w;_(!1),u.clear()}Ui("lockBoard").onclick=()=>S(!p),Ui("hideBoard").onclick=()=>n("hidden",h),Ui("boardPlace").onclick=()=>n("place",h),l.oninput=()=>{a.style.opacity=l.value/100},l.onchange=()=>n("opacity",h,+l.value),c.onclick=()=>_(!g);for(let w of["gripBoard","boardResize"]){let E=Ui(w);E.onpointerdown=C=>{if(p)return;E.setPointerCapture(C.pointerId);let R=s.offsetLeft,P=s.offsetTop,D=s.offsetWidth,B=s.offsetHeight;E.onpointermove=z=>{if(!E.hasPointerCapture(z.pointerId))return;let O=z.clientX-C.clientX,Z=z.clientY-C.clientY;w==="gripBoard"?(s.style.left=R+O+"px",s.style.top=P+Z+"px"):(s.style.width=b(D+O,236,innerWidth-R-4)+"px",s.style.height=b(B+Z,230,innerHeight-P-4)+"px",y()),M()}}}function A(){let[w,E]=u.values();return w?E?{x:(w.x+E.x)/2,y:(w.y+E.y)/2,len:Math.max(1,Math.hypot(w.x-E.x,w.y-E.y))}:w:null}function T(w){let E=a.getBoundingClientRect(),C=Math.min(E.width/a.naturalWidth,E.height/a.naturalHeight),R=Math.floor((w.clientX-E.left-E.width/2)/C+a.naturalWidth/2),P=Math.floor((w.clientY-E.top-E.height/2)/C+a.naturalHeight/2);if(r.hex=null,!(R>=0&&R<a.naturalWidth&&P>=0&&P<a.naturalHeight)){Zr();return}let D=document.createElement("canvas").getContext("2d");D.drawImage(a,R,P,1,1,0,0,1,1);let B=D.getImageData(0,0,1,1).data.slice(0,3),z="#"+Array.from(B,O=>O.toString(16).padStart(2,"0")).join("");r.hex=z,xl(w.clientX,w.clientY,a,R,P,z,"Reference image")}return o.onpointerdown=w=>{if(!(p||r)){if(g||i()){o.setPointerCapture(w.pointerId),r={id:w.pointerId},T(w);return}o.setPointerCapture(w.pointerId),u.set(w.pointerId,{x:w.clientX,y:w.clientY}),v=A()}},o.onpointermove=w=>{if(r?.id===w.pointerId)return T(w);if(!u.has(w.pointerId))return;u.set(w.pointerId,{x:w.clientX,y:w.clientY});let E=A();m+=E.x-v.x,d+=E.y-v.y,E.len&&v.len&&(x=b(x*E.len/v.len,1,12)),v=E,y()},o.onpointercancel=o.onlostpointercapture=o.onpointerup=w=>{if(r?.id===w.pointerId){let E=r.hex;r=null,Zr(),E&&w.type==="pointerup"&&(e(E),_(!1),t("Sampled "+E))}u.delete(w.pointerId),v=A()},o.onwheel=w=>{p||(w.preventDefault(),x=b(x*Math.exp(-w.deltaY*.002),1,12),y())},o.ondblclick=()=>{p||(m=d=0,x=1,y())},window.addEventListener("resize",M),(w=[])=>{h=w.findIndex(C=>C.mode==="board");let E=w[h];if(s.hidden=!E,!E){f=null,a.removeAttribute("src"),u.clear();return}f!==E.data&&(f=E.data,a.src=f,m=d=0,x=1,S(!1),y()),l.value=E.opacity,a.style.opacity=E.opacity/100,M()}}var qi=(n,e)=>Math.hypot(n.x-e.x,n.y-e.y),Uw=2*Math.PI;function ch(n,e,t,i){if(!i||!n)return t;let r=1-Math.exp(-qi(e,t)/(i*.24));return{...t,x:n.x+(t.x-n.x)*r,y:n.y+(t.y-n.y)*r}}function Lx(n){let e=n[0],t=n.at(-1),i=qi(e,t),r=e.x,s=e.x,o=e.y,a=e.y,l=0,c=e;for(let _ of n)r=Math.min(r,_.x),s=Math.max(s,_.x),o=Math.min(o,_.y),a=Math.max(a,_.y),l+=qi(c,_),c=_;let u={x:(r+s)/2,y:(o+a)/2},h=(s-r+a-o)/4;if(h>4&&i<h*.65&&l>h*4.6&&l<h*9&&n.every(_=>Math.abs(qi(u,_)-h)<h*.32)){let _=0;for(let S of n)_+=(c.x-u.x)*(S.y-u.y)-(c.y-u.y)*(S.x-u.x),c=S;return{kind:"Circle",center:u,r:h,start:e,sign:Math.sign(_)||1}}if(i<7||l>i*2.15)return null;let f=(t.x-e.x)/i,p=(t.y-e.y)/i,g=_=>(_.y-e.y)*f-(_.x-e.x)*p,x=0,m=0;for(let _ of n){let S=g(_);m=Math.min(m,S),x=Math.max(x,S)}let d=Math.max(4,i*.045);if(Math.max(x,-m)<d)return{kind:"Line",a:e,b:t};if(Math.min(x,-m)>d)return null;let v=x>-m?x:m,b={x:(e.x+t.x)/2,y:(e.y+t.y)/2},M={kind:"Arc",a:e,b:t,mid:b,dx:f,dy:p,h:v,length:i},y=Dx(M);return n.some(_=>Math.abs(qi(_,y.center)-y.r)>Math.max(6,i*.09))?null:M}function Dx({length:n,h:e,dx:t,dy:i,mid:r}){let s=e/2-n*n/(8*e);return{center:{x:r.x-i*s,y:r.y+t*s},r:Math.abs(e-s),sweep:-4*Math.atan(2*e/n)}}function Ux(n,e,t){let i=e?.shape||Lx(n);if(!i)return;let{kind:r,a:s,b:o}=i,a,l;if(r==="Line"||r==="Arc"&&Math.abs(i.h)<.1){let u=r==="Line"&&e?t:o;a=qi(s,u)/3,l=h=>({x:s.x+(u.x-s.x)*h,y:s.y+(u.y-s.y)*h})}else{let u=r==="Circle",{center:h,r:f,sweep:p}=u?{...i,sweep:Uw*(i.sign||1)}:Dx(i),g=u?i.start:s,x=Math.atan2(g.y-h.y,g.x-h.x);a=Math.max(u?32:8,Math.abs(p)*f/3),l=m=>({x:h.x+f*Math.cos(x+p*m),y:h.y+f*Math.sin(x+p*m)})}let c=Math.min(2048,Math.max(2,Math.ceil(a)));return Array.from({length:c+1},(u,h)=>{let f=h/c,p=f*(n.length-1),g=Math.floor(p),x=n[g],m=n[g+1]||x;return{...l(f),pressure:x.pressure+(m.pressure-x.pressure)*(p-g)}})}function Nx(n,e,t){if(n.path||(n.path=[]),n.tip=e,n.lock){let{shape:i,anchor:r,h:s}=n.lock;i.kind==="Circle"&&(i.r=qi(e,i.center),i.start=e),i.kind==="Arc"&&(i.h=s+(e.y-r.y)*i.dx-(e.x-r.x)*i.dy);return}n.path.length&&qi(n.path.at(-1),e)<1||(n.path.push(e),!(n.anchor&&qi(n.anchor,e)<5)&&(n.anchor=e,clearTimeout(n.timer),n.timer=setTimeout(()=>{let i=n.path[0],r=n.path.every(s=>qi(i,s)<6)?{kind:"Circle",center:i,start:i,r:0}:Lx(n.path);r&&(n.lock={shape:r,anchor:n.tip,h:r.h},t(r.kind))},450)))}function qd(n,e){let t=[];if(!e)return t;for(let i of n){let r=0;for(let s=0;s<i.p.length;s+=4){for(let o=0;o<3;o++)Math.abs(i.p[s+o])>1e-7&&(r|=1<<o);if((r&e)===e)break}for(let s=1;s<=7;s++){if((r&e&s)!==s)continue;let o=(l,c)=>s&1<<c%4?-l:l,a={...i,p:i.p.map(o)};i.normal&&(a.normal=i.normal.map(o)),t.push(a)}}return t}var an=n=>document.getElementById(n);function Fx(n,e,t){let i=an("assistPanel"),r=an("smoothQuick"),s=an("scratch"),o=s.getContext("2d"),a=[...an("planes").children],l=0,c=40,u=!1,h=!1,f=1,p,g,x;try{let y=JSON.parse(localStorage.getItem("arcline-stabilization"));y?.memory>0&&y.memory<=100&&(c=Number(y.memory),l=y.on?c:0)}catch{}function m(){i.hidden=!0}function d(){an("smooth").value=l,an("strength").textContent=r.textContent=l+"%",r.classList.toggle("on",!!l),an("pen").classList.toggle("ruler",u),an("aids").classList.toggle("on",u||h),an("aids").lastChild.textContent=h?"XYZ".split("").filter((_,S)=>f&1<<S).join(""):"Assist",an("reflect").hidden=!h;function y(_,S){_.classList.toggle("on",S),_.setAttribute("aria-pressed",String(S))}y(an("correct"),u),y(an("mirror"),h),a.forEach((_,S)=>y(_,h&&!!(f&1<<S)))}function v(y){l=Math.min(100,Math.max(0,Math.round(y))),l&&(c=l);try{localStorage.setItem("arcline-stabilization",JSON.stringify({on:!!l,memory:c}))}catch{}d()}an("smooth").oninput=y=>v(+y.target.value),r.onpointerdown=y=>{r.setPointerCapture(y.pointerId),p={y:y.clientY,start:l}},r.onpointermove=y=>{if(!p)return;let _=p.y-y.clientY;Math.abs(_)>4&&(p.moved=!0),p.moved&&v(p.start+_)},r.onpointerup=()=>{p&&!p.moved&&v(l?0:c),p=null},r.onpointercancel=()=>{p=null},r.onclick=y=>{y.detail||v(l?0:c)};function b(){u=!u,d(),n(u?"Correction on \xB7 Line, arc or circle":"Freehand")}function M(){h=!h,d(),h&&t(f),n(h?"Mirror \xB7 "+an("aids").lastChild.textContent:"Mirror off")}return an("correct").onclick=b,an("mirror").onclick=M,a.forEach((y,_)=>y.onclick=()=>{let S=h?f^1<<_:1<<_;S&&(f=S),h=!!S,d(),h&&t(f),n(h?"Mirror \xB7 "+an("aids").lastChild.textContent:"Mirror off")}),an("aids").onclick=()=>{if(!i.hidden)return m();e(),i.hidden=!1,o.clearRect(0,0,540,144),o.fillStyle="#567084",o.font="25px system-ui",o.fillText("Try a stroke here",166,82)},an("closeAids").onclick=m,s.onpointerdown=y=>{s.setPointerCapture(y.pointerId),o.clearRect(0,0,540,144),o.beginPath(),o.strokeStyle="#203044",o.lineWidth=5,o.lineCap="round",g=x=null,s.onpointermove(y)},s.onpointermove=y=>{if(!s.hasPointerCapture(y.pointerId))return;let _=s.getBoundingClientRect(),S={x:y.clientX-_.left,y:y.clientY-_.top},A=ch(g,x,S,l);o.lineTo(A.x*540/_.width,A.y*144/_.height),o.stroke(),g=A,x=S},d(),{hide:m,toggleCorrection:b,toggleMirror:M,get smooth(){return l},get correct(){return u},get mask(){return h?f:0},reset(){m(),h=u=!1,d()}}}var Vn=n=>document.getElementById(n);function Bx({state:n,store:e,toast:t}){let i="World",r=null,s,o=()=>n().doc?.environment||Gi;function a(p,g=!0){let x={...o(),...p};Ka(x),e(x,g),l(x)}function l(p){if(!s?.isConnected)return;for(let x of s.querySelectorAll("[data-field]")){let m=x.dataset.field,d=p[m];if(x.type==="checkbox")x.checked=d;else if(x.tagName==="BUTTON")x.classList.toggle("on",x.dataset.choice===d);else if(x.tagName==="OUTPUT"){let v=x.dataset.unit;x.textContent=m==="aperture"?"\u0192/"+(d/10).toFixed(1):d+v}else(x!==document.activeElement||x.type!=="text")&&(x.value=d)}for(let x of s.querySelectorAll("[data-when]"))x.hidden=!p[x.dataset.when];!p.render&&r==="tint"&&(r=null,s.querySelector("[data-pick]").textContent="Pick");let g=s.querySelector("fieldset");if(g.disabled=!p.render,s.querySelector(".envOff").hidden=p.render,i==="World")Vn("envPhoto").disabled=!p.backdrop,Vn("removeBackdrop").hidden=!p.backdrop,Vn("photoImport").textContent=p.backdrop?"Replace photo":"Import photo";else if(i==="Lighting"){let x=Vn("lightPad"),m=p.heading*Math.PI/180,d=p.altitude*Math.PI/180;x.style.setProperty("--x",50+43*Math.sin(m)*Math.cos(d)+"%"),x.style.setProperty("--y",50-43*Math.sin(d)+"%"),x.style.setProperty("--tint",p.tint),Vn("sunInfo").textContent=p.altitude<=0?"Light is below the horizon. Floor shadows are off.":"Drag the sphere to aim the sun. Use Shaded ink for shadows."}}function c(p,g,x=g){return'<label title="'+x+'"><input type="checkbox" id="env-'+p+'" data-field="'+p+'">'+g+"</label>"}function u(p,g,x="%",m=""){let[d,v]=Xa[p];return'<label class="envRange" '+(m?'data-when="'+m+'"':"")+">"+g+'<output data-field="'+p+'" data-unit="'+x+'"></output><input type="range" id="env-'+p+'" data-field="'+p+'" min="'+d+'" max="'+v+'"></label>'}function h(p,g){return'<div class="envLine"><b>'+g+'</b><input type="color" aria-label="'+g+'" data-field="'+p+'"><input type="text" aria-label="'+g+' hex" maxlength="7" data-field="'+p+'"><button data-pick="'+p+'" title="Sample '+g+'">Pick</button></div>'}function f(p){r=null,s=document.createElement("article"),s.className="environment",p.append(s);let g=["World","Lighting","Effects"].map(d=>'<button data-tab="'+d+'" class="'+(d===i?"on":"")+'">'+d+"</button>").join(""),x="",m="";i==="World"?(x='<div class="envLine">'+c("grid","Grid","Floor grid")+c("axes","XYZ axes")+'<button id="envReset">Reset all</button></div><div class="envLine envTypes">'+["Studio","Color","Photo"].map(d=>'<button id="env'+d+'" data-field="background" data-choice="'+d+'">'+d+"</button>").join("")+"</div>"+h("world","World color")+'<div class="envLine"><button id="photoImport"></button><button id="removeBackdrop">Remove photo</button></div><small>Photos stay fixed as you orbit. Fog uses the world color.</small>',m=c("fog","Fog")+u("density","Density","%","fog")):i==="Lighting"?m='<div class="envLine"><div id="lightPad"></div><div><button id="envAlign">Align to camera</button><small id="sunInfo"></small></div></div>'+u("heading","Heading","\xB0")+u("altitude","Altitude","\xB0")+h("tint","Light tint")+u("sun","Sun intensity")+'<div class="envLine">'+c("shadows","Ground shadows")+c("toon","Toon")+"</div>"+u("opacity","Shadow opacity","%","shadows"):m=c("glow","Glow halos")+u("spread","Spread","%","glow")+c("blur","Depth of field")+u("aperture","Aperture","","blur")+'<small data-when="blur">Focus follows the camera pivot. Lower \u0192 values increase blur.</small>'+c("grain","Film grain")+u("noise","Amount","%","grain")+c("pixels","Pixelation")+u("block","Block size"," px","pixels"),s.innerHTML='<div class="envLine">'+c("render","Rendering")+'<button id="envProjection">Projection</button><button id="envHome">Reset view</button></div><nav>'+g+"</nav>"+x+'<small class="envOff">Enable Rendering to adjust lighting and effects.</small><fieldset>'+m+"</fieldset>";for(let d of s.querySelectorAll("[data-tab]"))d.onclick=()=>{i=d.dataset.tab,s.remove(),f(p),p.scrollTop=0};Vn("envProjection").onclick=()=>Vn("projection").click(),Vn("envHome").onclick=()=>Vn("home").click();for(let d of s.querySelectorAll("[data-choice]"))d.onclick=()=>a({background:d.dataset.choice});for(let d of s.querySelectorAll("[data-pick]"))d.onclick=()=>{!o().render&&i==="Lighting"||(r=r?null:d.dataset.pick,d.textContent=r?"Cancel":"Pick",t(r?"Tap a color on the canvas":""))};for(let d of s.querySelectorAll("input")){let v=d.dataset.field,b=M=>{let y=d.value;if(d.type==="text"||d.type==="color"){if(!/^#?[a-f0-9]{6}$/i.test(y)){d.value=o()[v];return}y.startsWith("#")||(y="#"+y),d.value=y}else y=d.type==="checkbox"?d.checked:+y;a({[v]:y,...v==="world"&&o().background==="Studio"?{background:"Color"}:{}},M)};(d.type==="range"||d.type==="color")&&(d.oninput=()=>b(!1)),d.type==="text"&&(d.onkeydown=M=>{M.key==="Enter"&&d.blur()}),d.onchange=()=>b(!0),d.onpointercancel=()=>a({})}if(i==="World")Vn("envReset").onclick=()=>{confirm("Reset this environment and remove its backdrop?")&&a(Gi)},Vn("removeBackdrop").onclick=()=>a({backdrop:null,background:o().background==="Photo"?"Color":o().background}),Vn("photoImport").onclick=()=>{let d=document.createElement("input"),v=n().item;d.type="file",d.accept="image/png,image/jpeg,image/webp",d.onchange=async()=>{if(d.files[0])try{let{data:b,aspect:M}=await Gu(d.files[0]);v===n().item&&a({backdrop:{data:b,aspect:M},background:"Photo"})}catch(b){t(b.message)}},d.click()};else if(i==="Lighting"){Vn("envAlign").onclick=()=>a(q0());let d=Vn("lightPad"),v;d.onpointerdown=b=>{!o().render||v||(d.setPointerCapture(b.pointerId),v={id:b.pointerId,x:b.clientX,y:b.clientY,...o()})},d.onpointermove=b=>{if(v?.id!==b.pointerId)return;let M=Math.round(v.heading+2*(b.clientX-v.x));a({heading:((M+180)%360+360)%360-180,altitude:Math.max(-90,Math.min(90,Math.round(v.altitude+v.y-b.clientY)))},!1)},d.onlostpointercapture=()=>{v&&(v=null,a({}))}}l(o())}return{mount:f,reset(){r=null,i="World"},grid(){a({grid:!o().grid})},sample(p,g){if(!r||!s?.isConnected||Vn("stagePanel").hidden)return!1;let x=X0(p,g);return a({[r]:x,...r==="world"?{background:"Color"}:{}}),s.querySelector("[data-pick]").textContent="Pick",r=null,t(x),!0}}}var $t=n=>document.getElementById(n);function Ox(n,e,t,i){let r=n,s=$t("amount");$t("guideTitle").textContent=(e?"Saved \xB7 ":"Active \xB7 ")+(r.name||r.kind),$t("guideTip").textContent=e?"Done updates this saved surface. Use it from Resources to draw.":"Move, rotate or scale the green surface. Existing ink stays in place.",$t("guideType").hidden=$t("bendAxis").hidden=$t("undoRail").hidden=!0,$t("param").textContent="Opacity",s.min=0,s.max=95,s.value=r.opacity??9,$t("measure").textContent=s.value+"%",s.oninput=()=>{r={...r,opacity:Number(s.value)},$t("measure").textContent=s.value+"%",sh(r.opacity)};function o(a){t.cancel(),$t("editor").classList.remove("building"),$t("builder").hidden=$t("guideActions").hidden=!0,s.oninput=$t("cancelGuide").onclick=$t("doneGuide").onclick=null,i(a?r:null)}return $t("doneGuide").disabled=!1,$t("cancelGuide").onclick=()=>o(!1),$t("doneGuide").onclick=()=>o(!0),$t("editor").classList.add("building"),$t("builder").hidden=$t("guideActions").hidden=!1,li(r,null,!0),t.reset(),t.show("Guide"),{solid:!0,cancel:()=>o(!1),placement:()=>({center:ih(),preview:rh,commit:a=>{let l=r.matrix?"matrix":"pose",c=r[l]?new Pe().fromArray(r[l]):new Pe;r={...r,[l]:c.premultiply(a).toArray()},li(r,null,!0),t.refresh()}})}}function kx(n,e,t,i){let r=$t("close"),s,o=!1;r.oncontextmenu=l=>l.preventDefault(),r.addEventListener("click",l=>{o&&l.detail&&(l.preventDefault(),l.stopImmediatePropagation())},!0),r.onpointerdown=l=>{if(s||l.button)return;o=!1;let c=n();c&&(r.setPointerCapture(l.pointerId),s={id:l.pointerId,x:l.clientX,y:l.clientY,guide:c})};function a(l){if(l.pointerId!==s?.id)return;let c=l.clientX-s.x,u=l.clientY-s.y;if(!s.axis){if(Math.hypot(c,u)<7)return;s.axis=Math.abs(c)>Math.abs(u)?"fade":"save",o=!0}n()===s.guide&&(s.axis==="fade"?(s.value=Math.max(0,Math.min(95,Math.round((s.guide.opacity??9)+c/2))),sh(s.value),i("Guide opacity \xB7 "+s.value+"%",0)):(s.ready=u<-40,i(s.ready?"Release to save guide":"Slide up to save",0)))}r.onpointermove=a,r.onpointercancel=r.onlostpointercapture=r.onpointerup=l=>{if(l.pointerId!==s?.id)return;let c=l.type==="pointerup";c&&a(l);let{guide:u,axis:h,value:f,ready:p}=s;s=null,h&&(i(""),n()===u&&(c?p?t():h==="fade"&&f!==(u.opacity??9)&&e({...u,opacity:f}):sh(u.opacity??9)))}}var Nw={camera:"M3 6h4l2-3h6l2 3h4v14H3zM8 13a4 4 0 1 0 8 0 4 4 0 1 0-8 0",liquify:"M3 7c6 0 5-4 11-4a7 7 0 0 1 0 14c-6 0-5-4-11-4M3 10h11a2 2 0 1 0-2-2M3 17c5 0 6 4 11 4",check:"M4 12l5 5L20 6",vacuum:"M4 20h16l-2-5H6zM9 15V9a3 3 0 0 1 3-3h4a2 2 0 0 0 2-2V2M13 15v-4a1 1 0 0 1 1-1h2a6 6 0 0 0 6-6V2M8 18h8",assist:"M3 19 18 4l3 3L6 22zM15 7l2 2M11 11l2 2M7 15l2 2M4 3v6M1 6h6",mirror:"M12 2v20M9 5 2 17h7zM15 5l7 12h-7z",layers:"M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",eye:"M2 12Q12 -3 22 12Q12 27 2 12ZM9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0",grip:"M6 9h12M6 15h12",send:"M3 12h16M13 6l6 6-6 6M22 5v14",brush:"M9 14 18 3q2-2 3 1L11 16M10 15C3 11 7 20 2 20q10 3 9-4z",sample:"M14 5l5 5m-6-4 5 5-9 9H4v-5zM15 7l4-4a2 2 0 0 1 3 3l-4 4",select:"M4 3l16 8-7 2 5 7-3 2-5-7-4 5z",copy:"M9 9h12v12H9zM15 6V3H3v12h3",trash:"M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7",move:"M3 12h18M12 3v18M6 9l-3 3 3 3M18 9l3 3-3 3M9 6l3-3 3 3M9 18l3 3 3-3",rotate:"M4 10a8 8 0 1 1 1 7M4 4v6h6",scale:"M4 14v6h6m-6 0L20 4m-6 0h6v6",frame:"M3 9V4h5M16 4h5v5M21 15v5h-5M8 20H3v-5M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",folder:"M2 7V5h7l3 3h10v12H2zM2 10h20",library:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",recent:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2",import:"M12 16V3m-5 5 5-5 5 5M3 14v6h18v-6",search:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6",pen:"M4 20l5-1L21 7a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0L5 15zM14 6l4 4M5 15l4 4",down:"M7 10l5 5 5-5",guide:"M3 18c7 0 3-12 10-12h8c-7 0-3 12-10 12zM3 18V6h10M21 6v12H11",erase:"M9 20l-6-6L15 2l7 7-11 11H9zm-1-11 7 7M10 20h11",undo:"M9 5l-6 6 6 6M3 11h11q6 0 6 7",redo:"M15 5l6 6-6 6m6-6H10q-6 0-6 7",plus:"M12 5v14M5 12h14",force:"M12 2 4 14l4 7h8l4-7zM12 2v10m0 0a2 2 0 1 1-.01 0",home:"M3 10l9-8 9 8v10h-6v-6H9v6H3z",grid:"M6 4h12l4 16H2zM10 4 9 20m5-16 1 16M5 9h14M4 14h16",cube:"M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5m-9 5v10",finger:"M8 13V5a1.7 1.7 0 0 1 3.4 0v7-3a1.7 1.7 0 0 1 3.4 0v3-2a1.7 1.7 0 0 1 3.4 0v3-1a1.6 1.6 0 0 1 3.2 0v4l-3 6H10L3 14q-1-3 2-2l3 3z",plane:"M2 12l10-6 10 6-10 6zM12 6v12M7 9l10 6M7 15l10-6",x:"M6 6l12 12M6 18 18 6"};for(let n of document.querySelectorAll("[data-i]"))Yd(n);function Yd(n){n.insertAdjacentHTML("afterbegin",'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+Nw[n.dataset.i]+'"/></svg>'),n.title&&n.setAttribute("aria-label",n.title)}var En=n=>document.getElementById(n);function pn(n,e,t=n,i){let r=document.createElement("button");return r.textContent=n,r.onclick=e,r.title=t,r.setAttribute("aria-label",t),i&&(r.dataset.i=i,Yd(r)),r}function Zd(n,e){let t,i,r;n.oncontextmenu=s=>s.preventDefault(),n.onpointerdown=s=>{s.button||(i=s.clientX,r=s.clientY,t=setTimeout(e,480))},n.onpointermove=s=>{Math.hypot(i-s.clientX,r-s.clientY)>9&&clearTimeout(t)},n.onpointerup=n.onpointercancel=n.onpointerleave=()=>clearTimeout(t)}function Fw(n,e,t){n.onpointerdown=i=>{if(i.button)return;n.setPointerCapture(i.pointerId);let r=En("rows"),s=n.parentElement,o=e;n.onpointermove=a=>{let l=r.getBoundingClientRect();a.clientY<l.top+22&&(r.scrollTop-=15),a.clientY>l.bottom-22&&(r.scrollTop+=15),o=Math.max(0,Math.min(r.children.length-1,Math.floor((a.clientY-l.top+r.scrollTop)/s.offsetHeight))),r.querySelector(".drop")?.classList.remove("drop"),o!==e&&r.children[o].classList.add("drop")},n.onpointercancel=n.onpointerup=a=>{n.onpointermove=null,r.querySelector(".drop")?.classList.remove("drop"),a.type==="pointerup"&&o!==e&&t(e,o)}}}function zx({environment:n,modelAction:e,state:t,edit:i,activate:r,toast:s,pick:o,editGuide:a,saveGuide:l,useGuide:c,hideBrush:u,imageAction:h}){let f=En("stagePanel"),p=En("rows"),g=En("groupActions"),x=[...En("stageTabs").children],m=new Set,d=0,v=null;function b(){f.hidden=!0,En("openStage").classList.remove("on"),m.clear(),v=null,d=0,n.reset()}function M(){m.clear(),v=null,_()}En("closeStage").onclick=b,En("openStage").onclick=()=>{if(!f.hidden)return b();u(),f.hidden=!1,En("openStage").classList.add("on"),_()};for(let S of["brushes","size","alpha","color"])En(S).addEventListener("click",b);x.forEach((S,A)=>S.onclick=()=>{d=A,M()});function y(S){v=null,m.delete(S)||m.add(S),_()}function _(){if(f.hidden)return;let{doc:S,selected:A}=t(),{groups:T,activeGroup:w,solo:E,strokes:C}=S,R=T.findIndex(J=>J.id===w),P=T.filter(J=>m.size?m.has(J.id):J.id===w),D=new Set(P.map(J=>J.id)),B=p.scrollTop;if(p.replaceChildren(),g.replaceChildren(),x.forEach((J,K)=>J.classList.toggle("on",K===d)),En("newGroup").hidden=d!==0,En("importMesh").hidden=En("importImage").hidden=d!==1,En("importMesh").onclick=()=>e("import"),En("importImage").onclick=()=>h("import"),d===1){for(let K of[!0,!1]){let ee=K?S.models:S.images;for(let[Ie,qe]of(ee||[]).entries()){let F=document.createElement("article");F.className="resource";let Je=document.createElement("header"),Ce=new Image;K?F.classList.add("modelResource"):(Ce.src=qe.data,Ce.alt="");let Se=(st,N)=>(K?e:h)(st,Ie,N),pe=pn(qe.name,()=>Se("rename"),"Rename "+qe.name);K||Je.append(Ce),Je.append(pe,pn("",()=>Se("delete"),"Remove "+qe.name,"trash"));let Qe=document.createElement("div");for(let[st,N]of[["trace","Trace"],["view","View"],["hidden","Hide"],["board","Board"],["place","Place"]]){if(K&&st==="board")continue;let I=pn(N,()=>Se(st));I.classList.toggle("on",qe.mode===st),Qe.append(I)}let _e=document.createElement("label"),Ee=document.createElement("input"),_t=document.createElement("output");Ee.type="range",Ee.min=0,Ee.max=100,Ee.value=qe.opacity,Ee.setAttribute("aria-label","Opacity of "+qe.name),_t.textContent=qe.opacity+"%",Ee.oninput=()=>{_t.textContent=Ee.value+"%",Se("preview",+Ee.value)},Ee.onchange=()=>Se("opacity",+Ee.value),Ee.onpointercancel=()=>Se("preview",qe.opacity),_e.append("Opacity",Ee,_t),F.append(Je,Qe,_e),p.append(F)}}let J=S.surfaces||[];if(S.guide&&p.append(pn("Edit guide",()=>a()),pn("Save "+S.guide.kind+" guide",l)),J.length){let K=document.createElement("h4");K.textContent="Saved surfaces \xB7 "+J.length+"/12",p.append(K)}for(let[K,ee]of J.entries()){let Je=function(){let _e=prompt("Surface name",qe)?.trim().slice(0,64);_e&&_e!==qe&&i({surfaces:J.map((Ee,_t)=>_t===K?{...Ee,name:_e}:Ee)})},Ce=function(_e){let Ee=J.slice();Ee.splice(K+_e,0,...Ee.splice(K,1)),i({surfaces:Ee})},Ie=document.createElement("article"),qe=ee.name||ee.kind;Ie.className="surfaceRow";let F=pn("Use "+(K+1)+" \xB7 "+qe,()=>c(ee));Zd(F,()=>a(K));let Se=pn("Duplicate",()=>i({surfaces:[...J,{...ee,name:qe.slice(0,59)+" copy"}]})),pe=pn("\u2191",()=>Ce(-1),"Move surface up"),Qe=pn("\u2193",()=>Ce(1),"Move surface down");pe.disabled=K===0,Qe.disabled=K===J.length-1,Se.disabled=J.length>=12,Ie.append(F,pn("Edit",()=>a(K)),pn("",()=>i({surfaces:J.filter((_e,Ee)=>Ee!==K)}),"Remove saved guide","trash"),pn("Rename",Je),Se,pe,Qe),p.append(Ie)}!S.images?.length&&!S.models?.length&&p.append("Add a photo or a static OBJ or GLB to trace in 3D. Models use geometry and colors only."),p.scrollTop=B;return}if(d===2){n.mount(p),p.scrollTop=B;return}function z(J,K=A){m.clear(),v=null,i(J,K)}function O(J){let K=J==="copy",ee=J==="merge";if(!ee&&T.length+(K?P.length:1)>512)return s("This sketch holds up to 512 groups.");let Ie=1,qe=new Set(T.map(pe=>pe.id));function F(pe){for(;qe.has(Ie);)Ie++;return{id:Ie++,name:pe,hidden:!1}}let Je=K?P.map(pe=>F(pe.name.slice(0,59)+" copy")):[F(ee?"Merged group":"Group "+(T.length+1))],Ce=Je[0].id,Se={activeGroup:Ce,solo:E?Ce:null};if(K){let pe=new Map(P.map((Qe,_e)=>[Qe.id,Je[_e].id]));Se.groups=Je.concat(T),Se.strokes=C.concat(C.filter(Qe=>D.has(Qe.group)).map(Qe=>({...Qe,group:pe.get(Qe.group),p:Qe.p.slice()})))}else ee?(Se.groups=Je.concat(T.filter(pe=>!D.has(pe.id))),Se.strokes=C.map(pe=>D.has(pe.group)?{...pe,group:Ce}:pe)):(Se.groups=T.slice(),Se.groups.splice(R,0,...Je));z(Se,ee?new Set:A),p.querySelector(".activeGroup")?.scrollIntoView({block:"nearest"}),K&&s("Copied in place \xB7 Select ink to move the copy")}En("newGroup").onclick=()=>O("new");function Z(J){let K=prompt("Group name",J.name)?.trim();if(!(!K||K===J.name)){if(K.length>64)return s("Use up to 64 characters");z({groups:T.map(ee=>ee===J?{...ee,name:K}:ee)})}}function te(J,K){if(K<0||K>=T.length)return;let ee=T.slice();ee.splice(K,0,...ee.splice(J,1)),i({groups:ee},A),p.children[K].scrollIntoView({block:"nearest"})}function H(){if(!confirm("Delete "+P.length+" group(s) and their strokes?"))return;let J=T.filter(K=>!D.has(K.id));J.length||J.push({id:1,name:"Group 1",hidden:!1}),z({groups:J,strokes:C.filter(K=>!D.has(K.group)),activeGroup:D.has(w)?J[0].id:w,solo:D.has(E)?null:E})}let ne=new Map,de=new Map;for(let J of C)ne.set(J.group,(ne.get(J.group)||0)+1);for(let J of A)de.set(J.group,(de.get(J.group)||0)+1);for(let[J,K]of T.entries()){let{id:ee,name:Ie}=K,qe=Io(S,K),F=ne.get(ee)||0,Je=de.get(ee)||0,Ce=document.createElement("div");Ce.classList.toggle("activeGroup",J===R),Ce.classList.toggle("marked",m.has(ee));let Se=pn("",null,"Reorder "+Ie,"grip");Se.className="grip",Fw(Se,J,te);let pe=pn(m.has(ee)?"\u2713":"",()=>y(ee),"Mark "+Ie);pe.className="markGroup",pe.setAttribute("aria-pressed",m.has(ee));let Qe=pn("",()=>{if(m.size)return y(ee);let st=performance.now();if(v?.id===ee&&st-v.time<410){v=null,Z(K);return}v={id:ee,time:st},w!==ee&&r({activeGroup:ee,solo:E?ee:null})},Ie);Zd(Qe,()=>y(ee)),Qe.className="groupName";let _e=document.createElement("span"),Ee=document.createElement("small");if(_e.textContent=Ie,Ee.textContent=(qe?"":"Hidden \xB7 ")+(Je?Je+" of ":"")+F+(F===1?" stroke":" strokes"),Je&&(Ee.className=Je===F?"full":"partial"),Qe.append(_e,Ee),Ce.append(Se,pe,Qe),A.size){let st=pn("",()=>{let N=C.map(I=>A.has(I)?{...I,group:ee}:I);z({strokes:N},new Set),s("Moved to "+Ie+(qe?"":" \xB7 Destination hidden"))},"Move strokes to "+Ie,"send");st.className="transfer",Ce.append(st)}let _t=pn("",()=>{E?z({solo:E===ee?null:ee,activeGroup:ee}):i({groups:T.map(st=>st===K?{...st,hidden:!st.hidden}:st)},A)},(qe?"Hide ":"Show ")+Ie,"eye");_t.classList.toggle("offEye",!qe),Zd(_t,()=>z({solo:E===ee?null:ee,activeGroup:ee})),Ce.append(_t),p.append(Ce)}p.scrollTop=B;let ge=P.length===1,ae=T.indexOf(P[0]);function V(J,K,ee=!1,Ie=J,qe){let F=pn(J,K,Ie,qe);F.disabled=ee,g.append(F)}m.size&&V("Clear "+m.size,M),E?V("End solo",()=>z({solo:null})):V("Solo",()=>z({solo:P[0].id,activeGroup:P[0].id}),!ge),V("Rename",()=>Z(P[0]),!ge),V("Select ink",()=>{let J=new Set(P.filter(ee=>Io(S,ee)).map(ee=>ee.id)),K=C.filter(ee=>J.has(ee.group));if(!K.length)return s("No visible strokes in these groups");o(K)}),V("\u2191",()=>te(ae,ae-1),!ge||ae===0,"Move group up"),V("\u2193",()=>te(ae,ae+1),!ge||ae===T.length-1,"Move group down"),V("Merge",()=>O("merge"),ge),V("",()=>O("copy"),!1,"Duplicate groups","copy"),V("",H,!1,"Delete groups","trash");let $=document.createElement("small");$.textContent=A.size?"Tap \u2192 to move "+A.size+" selected. Close Stage to transform.":m.size?"Checked groups are ready to copy, merge or delete.":"Hold an eye to isolate \xB7 Check rows for batch edits",g.append($)}return{close:b,clear:M,refresh:_,resources(){f.hidden&&En("openStage").click(),d=1,M()}}}var Le=n=>document.getElementById(n),Bw={Shadeless:"Flat ink that keeps its color as you orbit.",Shaded:"Sunlight shapes the stroke. Adjust the lighting and shadows in Stage.",Glow:"A luminous core surrounded by a soft halo.",Cutout:"Reveals the background through ink behind this stroke. Previewed on a dark stripe."},Ow=["M4 13 Q20 3 48 10","M4 14 Q25 4 48 10","M4 16 L44 5","M4 13 Q14 -2 26 10 T48 6","M2 14 Q22 1 50 10 Q22 8 2 14","M3 13 Q25 2 48 10"],sl=(n,e)=>{let t=document.createElement("button");return t.textContent=n,t.type="button",t.onclick=e,t};function Vx({persist:n,pen:e,toast:t,sampleColor:i}){let r={...Zn},s=[],o=!1,a="Size",l=Le("studio"),c={},u=!1,h=()=>u&&Ia(r)?"lightColor":"color",f=(y,_=!0)=>m({[h()]:y},_),p=gl(Le("hueWheel"),f);Le("softEnd").onclick=()=>{u=!0,x()},Le("firmEnd").onclick=()=>{u=!1,x()},Le("editRamp").onclick=()=>{d("color"),u=!0,x()},Le("inkDrop").onclick=()=>i("drop",h()),Le("screenDrop").onclick=()=>i("pixel",h()),Ap(Le("color"),()=>r[h()]||"#ffffff",f,()=>{!l.hidden&&!Le("hueWheel").parentElement.hidden?v():d("color")});function g(){o||l.hidden||(o=!0,requestAnimationFrame(()=>{if(o=!1,l.hidden)return;let y=xu(r,[0,0,1]),_=[];r.material==="Cutout"&&_.push({color:"#273750",p:[-2.6,0,-.8,.59,2.6,0,-.8,.59]});for(let S=0;S<100;S++){let A=S/99;yu(y,[5*A-2.5,Math.sin(A*6.28-.6)*.25,0],.008,.12+.88*Math.sin(A*Math.PI))}_.push(y),J0(Le("brushPreview"),_)}))}function x(){let y=r;Le("value").textContent=y.width+" px",Le("dot").style.width=Le("dot").style.height=Math.min(24,y.width+2)+"px",Le("alpha").textContent=y.opacity+"%",Le("pressure").classList.toggle("on",y.pressure!=="Off"),y.pressure!=="Off"&&(a=y.pressure),Ia(y)||(u=!1);let _=y.lightColor||"#ffffff",S=u?_:y.color;Le("studioColor").value=S,Le("colorCaption").textContent=u?"Light":"Color",Le("colorEnds").hidden=Le("editRamp").hidden=!Ia(y),Le("softEnd").classList.toggle("on",u),Le("firmEnd").classList.toggle("on",!u),Le("softEnd").style.setProperty("--end",_),Le("firmEnd").style.setProperty("--end",y.color),Le("editRamp").firstElementChild.style.background="linear-gradient(90deg,"+_+","+y.color+")",p(S),Le("color").style.setProperty("--color",S),Le("hex").value=S.toUpperCase(),Le("dynamics").value=y.pressure,Le("texture").value=y.pattern;for(let A of Le("colors").children)A.classList.toggle("selected",A.title===S);for(let A of Le("profiles").children)A.classList.toggle("on",A.dataset.profile===y.profile);for(let A of Le("materials").children)A.classList.toggle("on",A.textContent===y.material);for(let[A,{slider:T,number:w}]of Object.entries(c))T.value=w.value=y[A];Le("responseRange").hidden=y.pressure==="Off",Le("glowRange").hidden=y.material!=="Glow",Le("textureRow").hidden=y.material==="Cutout"||y.material==="Glow",Le("textureRanges").hidden=Le("textureRow").hidden||y.pattern==="None",Le("materialHint").textContent=Bw[y.material],Le("brushPreview").classList.toggle("dark",y.material==="Glow"||parseInt(y.color.slice(1,3),16)>210&&parseInt(y.color.slice(3,5),16)>210),g()}function m(y,_=!0){r={...r,...y},x(),_&&n({...r},s)}function d(y){e(),u=!1,l.hidden=!1,Le("brushes").classList.add("on");for(let _ of Le("brushTabs").children)_.classList.toggle("on",_.dataset.tab===y);for(let _ of l.querySelectorAll("[data-pane]"))_.hidden=_.dataset.pane!==y;l.scrollTop=0,x()}function v(){l.hidden=!0,Le("brushes").classList.remove("on"),u&&(u=!1,x())}function b(y,_,S){let[A,T]=Ra[_],w=document.createElement("label");w.className="brushRange",w.textContent=S;let E=document.createElement("input"),C=document.createElement("input");E.type="range",C.type="number",C.inputMode="numeric";for(let R of[E,C])R.min=A,R.max=T,R.setAttribute("aria-label",S+(R===C?" value":""));E.oninput=()=>m({[_]:Number(E.value)},!1),E.onchange=()=>m({[_]:Number(E.value)}),C.onchange=()=>{if(!C.value||!C.validity.valid){C.value=r[_];return}m({[_]:Number(C.value)})},C.onkeydown=R=>{R.key==="Enter"&&C.blur()},c[_]={slider:E,number:C},w.append(E,C),Le(y).append(w)}b("sizeRanges","width","Width \xB7 px"),b("sizeRanges","opacity","Opacity %"),b("responseRange","response","Response %"),b("glowRange","glow","Glow %"),b("textureRanges","intensity","Intensity %"),b("textureRanges","angle","Angle \xB0"),b("textureRanges","contrast","Contrast %");for(let[y,_]of ur.entries()){let S=sl(_,()=>m({profile:_}));S.dataset.profile=_,S.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 52 20" aria-hidden="true"><path d="'+Ow[y]+'" style="stroke-width:'+[5,8,7,3,1,3][y]+";stroke-linecap:"+(y===2?"square":"round")+";fill:"+(y===4?"currentColor":"none")+";stroke-dasharray:"+(y===5?"1 3":"none")+'"/></svg>'),Le("profiles").append(S)}for(let y of ms)Le("materials").append(sl(y,()=>m({material:y})));for(let y of gs)Le("texture").add(new Option(y,y));Le("texture").onchange=y=>m({pattern:y.target.value}),Le("dynamics").onchange=y=>m({pressure:y.target.value});for(let y of Le("brushTabs").children)y.onclick=()=>d(y.dataset.tab);Le("brushes").onclick=()=>l.hidden?d("brush"):v(),Le("size").onclick=Le("alpha").onclick=()=>d("brush"),Le("pressure").onclick=()=>{m({pressure:r.pressure==="Off"?a:"Off"}),t("Pressure \xB7 "+r.pressure)},Le("closeBrush").onclick=v,Le("resetBrush").onclick=()=>{r={},m(Zn)};for(let y of["#202e42","#f24930","#ffb42c","#1ca689","#317ce2","#9354d8","#ffffff"]){let _=sl("",()=>{e(),f(y)});_.append(document.createElement("span")),_.title=y,_.style.setProperty("--sw",y),Le("colors").append(_)}Le("studioColor").oninput=y=>f(y.target.value,!1),Le("studioColor").onchange=y=>f(y.target.value),Le("hex").onchange=y=>{let _=y.target.value.replace(/^#/,"");/^[0-9a-f]{6}$/i.test(_)?f("#"+_.toLowerCase()):x()},Le("hex").onkeydown=y=>{y.key==="Enter"&&y.target.blur()};function M(){let y=Le("presets");y.replaceChildren(),s.length||(y.textContent="Save this brush to use again in this sketch."),s.forEach(({name:_,brush:S},A)=>{let T=document.createElement("div"),w=sl("",()=>{r={},m(S),d("brush")});w.title="Load "+_;let E=document.createElement("i");E.style.background=S.color;let C=document.createElement("span"),R=document.createElement("small");C.textContent=_,R.textContent=S.profile+" \xB7 "+S.width+" px \xB7 "+S.opacity+"% \xB7 "+S.material,C.append(R),w.append(E,C);let P=sl("\xD7",()=>{confirm("Remove \u201C"+_+"\u201D from this sketch? Existing strokes will stay.")&&(s=s.filter((D,B)=>B!==A),M(),m({}))});P.title="Remove "+_,T.append(w,P),y.append(T)})}return Le("presetForm").onsubmit=y=>{y.preventDefault();let _=Le("presetName").value.trim()||r.profile+" "+(s.length+1);if(s.length>=64){t("Remove a preset first. Each sketch holds 64.");return}if(s.some(S=>S.name===_)){t("Choose a different preset name.");return}s=[{name:_,brush:{...r}},...s],Le("presetName").value="",M(),m({})},{get:()=>r,hide:v,init(y){v(),r={...y.activeBrush||Zn},s=y.presets||[],a="Size",Le("presetName").value="",M(),x()},color(y,_="color"){e(),m({[_]:y})},sampled(y,_){d("color"),u=_==="lightColor",f(y)},sample(y){if(!y)return;let _=Math.max(1,Math.min(100,Math.round(2*y.p[3]/Wt())));e(),r={},m(y.brush||{...Zn,color:y.color,width:_,pressure:"Off"}),t("Sampled "+r.profile+" \xB7 "+r.material)}}}function Jd(n,e,t=""){return{name:n,folder:t,id:$d(),modified:Date.now(),count:e.strokes.length+(e.images?.length||0)+(e.models?.length||0)}}function $d(){return crypto.getRandomValues(new Uint32Array(4)).join("-")}function Hx(n,e){return new Promise((t,i)=>{let r=indexedDB.open("arcline",2);r.onblocked=e,r.onerror=()=>i(r.error),r.onupgradeneeded=s=>{let o=r.result,a=s.oldVersion?r.transaction.objectStore("docs"):o.createObjectStore("docs"),l=o.createObjectStore("library",{keyPath:"name"});if(o.createObjectStore("folders",{keyPath:"name"}),!s.oldVersion)a.add(n,"Cloud Racer"),l.add(Jd("Cloud Racer",n));else{let c=a.openCursor();c.onsuccess=()=>{let u=c.result;u&&(l.add({...Jd(u.key,u.value),modified:0}),u.continue())}}},r.onsuccess=()=>t(r.result)})}function Gr(n,e,t){return new Promise((i,r)=>{let s=n.transaction(e).objectStore(e),o=t===void 0?s.getAll():s.get(t);o.onsuccess=()=>i(o.result),o.onerror=()=>r(o.error)})}function uh(n,e){return new Promise((t,i)=>{let r=n.transaction(["docs","library","folders"],"readwrite"),s,o;r.oncomplete=()=>t(s),r.onabort=()=>i(o||new Error("Could not update the library. Check available storage."));function a(h,f){h.onsuccess=()=>{try{f(h.result)}catch(p){o=p,r.abort()}}}let[l,c,u]=["docs","library","folders"].map(h=>r.objectStore(h));e({docs:l,meta:c,folders:u,next:a,done:h=>{s=h}})})}function Kd(n,e,t,i=""){return uh(n,({docs:r,meta:s,folders:o,next:a,done:l})=>{a(o.getAllKeys(),c=>a(s.getAllKeys(),u=>{let h=new Set(u),f=e;for(let g=1;h.has(f);g++)f=e+" ("+g+")";let p=Jd(f,t,c.includes(i)?i:"");r.add(t,f),s.add(p),l(p)}))})}function Gx(n,e){if(!e||n.id!==e.id)throw Error("This item changed in another window. Reopen the library.")}function Wx(n,e,t){return uh(n,({docs:i,meta:r,next:s})=>s(r.get(e.name),o=>{Gx(e,o),i.put(t,e.name),r.put({...o,modified:Date.now(),count:t.strokes.length+(t.images?.length||0)+(t.models?.length||0),preview:null})}))}function Xx(n,e,t){return uh(n,({meta:i,next:r})=>r(i.get(e.name),s=>{s?.id===e.id&&s.modified===e.modified&&i.put({...s,preview:t})}))}function jd(n,e,t,i){return uh(n,({docs:r,meta:s,folders:o,next:a,done:l})=>{let c=e.folder===void 0,u=c?o:s;a(u.get(e.name),h=>{if(e.name&&Gx(e,h),t==="move"){a(o.getAllKeys(),f=>{if(i&&!f.includes(i))throw Error("Folder no longer exists.");s.put({...h,folder:i})});return}a(u.getAllKeys(),f=>{if(t==="duplicate"){a(r.get(e.name),g=>{let x=e.name+" copy";for(let m=2;f.includes(x);m++)x=e.name+" copy "+m;r.add(g,x),s.add({...h,name:x,id:$d(),modified:Date.now()}),l(x)});return}let p=t==="delete";if(!p&&f.includes(i)&&i!==e.name)throw Error("That name is already in use.");if(!(i===e.name&&!p)){if(t==="new"){o.add({name:i,id:$d()});return}u.delete(e.name),p||u.add({...h,name:i}),c?a(s.getAll(),g=>{for(let x of g)x.folder===e.name&&s.put({...x,folder:p?"":i})}):(p||a(r.get(e.name),g=>r.add(g,i)),r.delete(e.name))}})})})}var Zx=32*1024*1024,Jx="Arcline",$x=1,Es=n=>Number.isFinite(n)&&Math.abs(n)<=1e7,Fo=n=>Es(n)&&n>0,Si=(n,e=3)=>Array.isArray(n)&&n.length===e&&n.every(Es);function Ye(n){if(!n)throw new Error("Invalid Arcline project. Choose an intact backup.")}function Kx({strokes:n,guide:e,camera:t,surfaces:i,presets:r,activeBrush:s,groups:o,activeGroup:a,solo:l,images:c,shots:u,environment:h,models:f}){Ye(Array.isArray(n));let p=new Set;o!==void 0&&(Ye(Array.isArray(o)&&o.length>0&&o.length<=512),o=o.map(v=>(Ye(Number.isSafeInteger(v?.id)&&v.id>0&&!p.has(v.id)&&typeof v.name=="string"&&v.name.trim()&&v.name.length<=64&&typeof v.hidden=="boolean"),p.add(v.id),{id:v.id,name:v.name,hidden:v.hidden})),Ye(p.has(a)&&(l==null||p.has(l))));let g=0,x=n.map(v=>{Ye(v&&typeof v.color=="string"&&/^#[0-9a-f]{6}$/i.test(v.color));let{color:b,p:M}=v;if(Ye(Array.isArray(M)&&M.length>=8&&M.length%4===0),g+=M.length/4,g>3e5)throw new Error("Project exceeds the 300,000 point limit.");Ye(M.every((_,S)=>S%4===3?Fo(_):Es(_)));let y={color:b,p:M};return o&&(Ye(p.has(v.group)),y.group=v.group),v.brush!==void 0&&(Ye(mu(v.brush)&&b===v.brush.color&&Si(v.normal)&&Math.abs(Math.hypot(...v.normal)-1)<.001),y.brush=gu(v.brush),y.normal=v.normal,v.tone!==void 0&&(Ye(Si(v.tone,M.length/4)&&v.tone.every(_=>_>=0&&_<=1)),y.tone=v.tone),v.flow!==void 0&&(Ye(Si(v.flow,M.length/4)&&v.flow.every(_=>_>=0&&_<=1)),y.flow=v.flow)),y}),m=Yx(e),d={strokes:x,guide:m,camera:qx(t)};if(h!==void 0&&(d.environment=C0(h,Ye)),u!==void 0&&(Ye(Array.isArray(u)&&u.length<=64),d.shots=u.map(v=>(Ye(typeof v?.name=="string"&&v.name.trim()&&v.name.length<=64),{name:v.name,camera:qx(v.camera)}))),o&&Object.assign(d,{groups:o,activeGroup:a,...l!==void 0?{solo:l}:{}}),c!==void 0){Ye(Array.isArray(c)&&c.length<=2),d.images=c.map(v=>{Ye(v&&typeof v.name=="string"&&v.name.trim()&&v.name.length<=80);let{name:b,data:M,aspect:y,mode:_,matrix:S,opacity:A}=v;return Ye(typeof M=="string"&&M.length<=12*1024*1024&&/^data:image\/(webp|png);base64,[A-Za-z0-9+/]+=*$/.test(M)),Ye(Fo(y)&&["trace","view","hidden","board"].includes(_)),Ye(Number.isInteger(A)&&A>=0&&A<=100),Ye(Si(S,16)&&S[3]===0&&S[7]===0&&S[11]===0&&S[15]===1),{name:b,data:M,aspect:y,mode:_,matrix:S,opacity:A}});for(let v of["trace","board"])Ye(c.filter(b=>b.mode===v).length<=1)}return f!==void 0&&(d.models=b0(f,Ye),Ye([...d.models,...d.images||[]].filter(v=>v.mode==="trace").length<=1)),s!==void 0&&(Ye(mu(s)),d.activeBrush=gu(s)),r!==void 0&&(Ye(Array.isArray(r)&&r.length<=64),d.presets=r.map(v=>(Ye(typeof v?.name=="string"&&v.name.trim().length>0&&v.name.length<=48&&mu(v.brush)),{name:v.name,brush:gu(v.brush)}))),i!==void 0&&(Ye(Array.isArray(i)&&i.length<=12&&i.every(Boolean)),d.surfaces=i.map(Yx)),d}function qx(n){Ye(n);let{yaw:e,pitch:t,d:i,target:r,flat:s,focal:o,pin:a}=n;Ye(Es(e)&&Es(t)&&Math.abs(t)<=Math.PI/2&&Fo(i)&&Si(r)&&typeof s=="boolean");let l={yaw:e,pitch:t,d:i,target:r,flat:s};return o!==void 0&&(Ye(Es(o)&&o>=10&&o<=500),l.focal=o),a!==void 0&&(Ye(Si(a)),l.pin=a),l}function Yx(n){let e=null;if(n?.kind==="Bend"||n?.kind==="Loft"){let{kind:t,pos:i,uv:r,ids:s}=n;Ye(Array.isArray(i)&&i.length>=9&&i.length<=18e4&&i.length%3===0&&i.every(Es)),Ye(Si(r,i.length/3*2)),Ye(Array.isArray(s)&&s.length>=3&&s.length<=36e4&&s.length%3===0),Ye(s.every(o=>Number.isInteger(o)&&o>=0&&o<i.length/3)),e={kind:t,pos:i,uv:r,ids:s}}else if(n?.matrix!==void 0){let{kind:t,size:i,segments:r,matrix:s}=n;Ye(["Cube","Pyramid","Tube","Sphere"].includes(t)&&Fo(i)),Ye(Number.isInteger(r)&&r>=1&&r<=64),Ye(Si(s,16)&&s[3]===0&&s[7]===0&&s[11]===0&&s[15]===1),e={kind:t,size:i,segments:r,matrix:s}}else if(n!==null){Ye(n&&["Curve","Plane","Sphere"].includes(n.kind));let{kind:t,center:i,q:r,w:s,h:o,points:a}=n;Ye(Si(i)&&Si(r,4)&&Math.abs(Math.hypot(...r)-1)<.001&&Fo(s)&&Fo(o)),t==="Curve"&&Ye(Array.isArray(a)&&a.length>=2&&a.length<=1e5&&a.every(l=>Si(l))),e={kind:t,center:i,q:r,w:s,h:o,points:t==="Curve"?a:void 0}}if(e){let{opacity:t,pose:i,name:r}=n;t!==void 0&&(Ye(Number.isInteger(t)&&t>=0&&t<=95),e.opacity=t),r!==void 0&&(Ye(typeof r=="string"&&r.trim()&&r.length<=64),e.name=r),i!==void 0&&(Ye(!e.matrix&&Si(i,16)&&i[3]===0&&i[7]===0&&i[11]===0&&i[15]===1),e.pose=i)}return e}function hh(n,e){let t=new Blob([JSON.stringify({format:Jx,version:$x,name:n,...Kx(e)})],{type:"application/json"});if(t.size>Zx)throw new Error("Project exceeds the 32 MB backup limit.");let i=document.createElement("a");i.download=n.replace(/[^\p{L}\p{N} _()-]/gu,"-")+".arcline.json",i.href=URL.createObjectURL(t),document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),6e4)}async function jx(n){if(n.size>Zx)throw new Error("Choose a project under 32 MB.");let e=await n.text(),t;try{t=JSON.parse(e)}catch{Ye(!1)}if(Ye(t?.format===Jx),t.version!==$x)throw new Error("Unsupported backup version. Check for an Arcline update.");Ye(typeof t.name=="string"&&t.name.trim().length>0);let i=t.name.replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,"").trim().slice(0,80);Ye(i);let r=Kx(t);if(r.environment?.backdrop)try{await Vr(r.environment.backdrop)}catch{Ye(!1)}if(r.images)try{await Promise.all(r.images.map(Vr))}catch{Ye(!1)}return{name:i,data:r}}var He=n=>document.getElementById(n);function Cn(n,e="",t=""){let i=document.createElement(n);return i.className=e,i.textContent=t,i}function ol(n,e,t=""){let i=Cn("button",t,n);return i.onclick=e,i}function Qx(n,{open:e,start:t,toast:i,popup:r}){let s=[],o=[],a="",l=!1,c=0,u=He("manage"),h=He("entry"),f=He("destination"),p=y=>i(y.message,5e3);function g(y="",_=!1){a=y,l=_,He("query").value="",He("workspace").scrollTop=0,M()}async function x(){let y=++c;[s,o]=await Promise.all([Gr(n,"library"),Gr(n,"folders")]),o.some(_=>_.name===a)||(a=""),M();for(let _ of s)if(!(_.preview||!_.count)){if(await new Promise(requestAnimationFrame),y!==c||He("library").hidden)return;try{let S=await Gr(n,"docs",_.name);if(y!==c||He("library").hidden)return;if(!S)continue;_.preview=await th(S);for(let A of document.querySelectorAll("#library img[data-key]"))A.dataset.key===_.id&&(A.src=_.preview);await Xx(n,_,_.preview)}catch(S){console.warn("Preview unavailable",S)}}}function m(){He("editor").hidden=!0,He("library").hidden=!1,He("menu").hidden=!0,He("query").value="",i(""),x().catch(p)}function d(y,_){let S=y.folder===void 0,A=_==="delete",T=_==="move";He("question").textContent=_==="new"?"New folder":T?"Move project":(A?"Delete ":"Rename ")+(S?"folder":"project"),He("explain").textContent=A?"\u201C"+y.name+"\u201D"+(S?" will be removed. Its projects will stay in All projects.":" will be permanently deleted from this device. This cannot be undone."):T?y.name:"",h.hidden=A||T,h.value=h.hidden?"":y.name,f.hidden=!T,T&&(f.replaceChildren(new Option("All projects (no folder)",""),...o.map(w=>new Option(w.name,w.name))),f.value=y.folder),He("warning").textContent="",He("confirm").classList.toggle("danger",A),He("confirm").textContent=A?"Delete":T?"Move":_==="new"?"Create":"Save",He("change").onsubmit=async w=>{w.preventDefault();let E=T?f.value:h.value.trim();if(!h.hidden&&!E){He("warning").textContent="Enter a name.";return}He("confirm").disabled=!0;try{await jd(n,y,_,E),S&&a===y.name&&_!=="new"&&(a=A?"":E),_==="new"&&(l=!1,a=""),He("query").value="",u.close(),x().catch(p),T&&i(E?"Moved to "+E:"Removed from folder")}catch(C){He("warning").textContent=C.message}finally{He("confirm").disabled=!1}},u.showModal(),h.hidden||(h.focus(),h.select())}function v(y){let _=ol("\u2022\u2022\u2022",()=>{let S=[["Rename",()=>d(y,"rename")]];y.folder!==void 0&&S.push(["Duplicate",async()=>{try{let A=await jd(n,y,"duplicate");He("query").value="",x().catch(p),i("Created "+A)}catch(A){p(A)}}],["Move to folder",()=>d(y,"move")],["Export project",async()=>{try{hh(y.name,await Gr(n,"docs",y.name))}catch(A){p(A)}}]),S.push(["Delete",()=>d(y,"delete")]),r(_,S)},"more");return _.setAttribute("aria-label","Options for "+y.name),_}function b(y){let _=Cn("img");return _.alt="",_.dataset.key=y.id,y.preview&&(_.src=y.preview),_}function M(){let y=He("query").value.trim().toLowerCase();He("all").classList.toggle("on",!l&&!a),He("recent").classList.toggle("on",l),He("heading").textContent=a||(l?"Recent":"All projects"),He("sort").hidden=l,He("directories").replaceChildren(),He("folderGrid").replaceChildren(),He("folderGrid").hidden=!!(l||a||y||!o.length);let _=s.slice().sort((A,T)=>T.modified-A.modified||A.name.localeCompare(T.name));for(let A of o){let T=ol("",()=>g(A.name),a===A.name?"on":"");T.append(He("makeFolder").querySelector("svg").cloneNode(!0),Cn("span","",A.name));let w=Cn("div","dir");w.append(T,v(A)),He("directories").append(w);let E=_.filter(B=>B.folder===A.name),C=Cn("article","folderTile"),R=ol("",()=>g(A.name)),P=Cn("div","mosaic");for(let B=0;B<4;B++)P.append(E[B]?.count?b(E[B]):Cn("span"));let D=Cn("div","caption");D.append(Cn("b","",A.name),Cn("small","",E.length+" project"+(E.length===1?"":"s"))),R.append(P,D),C.append(R,v(A)),He("folderGrid").append(C)}let S=_.filter(A=>(!a||A.folder===a)&&A.name.toLowerCase().includes(y));l?S=S.slice(0,12):He("sort").value==="name"&&S.sort((A,T)=>A.name.localeCompare(T.name)),He("total").textContent=(y?"Results":"Sketches")+" \xB7 "+S.length,He("cards").replaceChildren(),S.length||He("cards").append(Cn("p","empty",y?"No matching sketches.":"No sketches here yet."));for(let A of S){let T=Cn("article","sketch"),w=ol("",()=>e(A.name).catch(p),"openSketch");w.setAttribute("aria-label","Open "+A.name);let E=Cn("div","art");A.count?E.append(b(A)):E.append(Cn("span","","Blank sketch"));let C=Cn("div","caption"),R=A.modified?new Date(A.modified).toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"}):"On this device";C.append(Cn("b","",A.name),Cn("small","",[A.folder,R].filter(Boolean).join(" \xB7 "))),w.append(E,C),T.append(w,v(A)),He("cards").append(T)}y||He("cards").append(ol("\uFF0B  New sketch",()=>t(),"newTile"))}return He("abort").onclick=()=>u.close(),He("all").onclick=()=>g(),He("recent").onclick=()=>g("",!0),He("newFolder").onclick=He("makeFolder").onclick=()=>d({name:""},"new"),He("sort").onchange=He("query").oninput=M,He("start").onclick=()=>t(),He("bring").onclick=()=>He("backup").click(),He("learn").onclick=()=>He("intro").showModal(),He("workspace").onscroll=He("directories").onscroll=()=>He("menu").hidden=!0,{show:m,folder:()=>a}}function ey(){let n=[],e="#202e42",t="#f24930",i="#ffefcf",r="#ffb42c",{sin:s,cos:o,sqrt:a,PI:l}=Math,c=l*2;function u(d,v,b){n.push({color:d,p:b.flatMap(M=>[...M,v])})}function h(d,v,b,M){u(d,v,Array.from({length:b+1},(y,_)=>M(_/b)))}function f(d,v,b){h(d,v,44,M=>b(M*c))}let p=(d,v,b=0)=>{let M=.12+.4*Math.pow(Math.max(0,1-((d-.48)/2.86)**2),1.2)+b;return[d,.03-.06*d+M*o(v),M*s(v)]};for(let d=0;d<80;d++)h(d>=16&&d<=19||d>=61&&d<=64?t:i,.026,32,v=>p(-2.36+3.99*v,d*c/80));for(let d of[0,1.15,1.6,2.1,l,-1.15,-1.6,-2.1])h(e,.012,35,v=>p(-2.36+4*v,d,.028));for(let d=0;d<22;d++)f(t,.03,v=>p(1.13+d*.025,v,.024));for(let d of[-2.32,-1.78,1.13,1.67])f(e,.02,v=>p(d,v,.053));for(let d=0;d<17;d++)f(e,.032,v=>[1.66,-.07+d*.026*s(v),d*.026*o(v)]);function g(d,v,b,M){let y=(_,S)=>[b+S*M*(1-.12*_*_)*a(Math.max(0,1-Math.pow(_,18))),d+.1*_*_+.06*(1-S*S),v*_];for(let _=0;_<=52;_++)h(_<4?r:t,M/46,64,S=>y(S*2-1,_/26-1));for(let _ of[-1,1])h(e,.022,90,S=>{let A=y(S*2-1,_);return A[1]+=.014,A});for(let _ of[-.93,-.9,-.87,-.68,-.46,-.24,0,.24,.46,.68,.87,.9,.93])h(Math.abs(_)>=.87?i:"#b43128",Math.abs(_)>=.87?.052:.009,16,S=>{let A=y(_,S*2-1);return A[1]+=.018,A})}g(-.24,3.16,.33,.68),g(1.12,3.3,.52,.71),g(.15,1.18,-1.97,.41);for(let d of[-1,1]){for(let b of[-.1,.83])u(e,.034,[[b,-.18,d*2.15],[b+.19,1.14,d*2.31]]),u(e,.032,[[b,.28,d*.29],[b+.12,1.14,d*.72]]),u(e,.009,[[b,-.18,d*2.15],[b+.12,1.14,d*.72]]),u(e,.009,[[b,-.18,d*.54],[b+.19,1.14,d*2.31]]);let v=d*.57;u(e,.042,[[-.18,-.34,d*.31],[.82,-.96,v],[1.23,-.27,d*.31]]);for(let b=1;b<=9;b++)f(b<4?r:e,.04,M=>[.82+b*.03*o(M),-.96+b*.03*s(M),v]);f(i,.018,b=>[.82+.14*o(b),-.96+.14*s(b),v+d*.04]);for(let b=0;b<3;b++)u(e,.026,[[.75+b*.095,.14,d*.526],[.71+b*.095,-.025,d*.56]])}let x=d=>[-2.08+.39*o(d)+.1*s(d),.23+.82*s(d),0];for(let d=0;d<28;d++)h(t,.024,30,v=>{let[b,M,y]=x(v*l);return[-2.08+(b+2.08)*d/27,M,y]});h(e,.024,40,d=>x(d*l));for(let d=0;d<18;d++)f(d<13?e:r,.024,v=>[-.65+.42*d/17*o(v),.449+.075*o(v),.25*d/17*s(v)]);for(let d=0;d<16;d++)h("#68c9e8",.018,24,v=>[-.31+.14*s(v*l)*d/15,.53+.26*s(v*l),.27*o(v*l)]);h(e,.02,24,d=>[-.31,.53+.26*s(d*l),.27*o(d*l)]);let m=(d,v)=>[1.86,-.07+v*o(d),v*s(d)];for(let d of[-.53,l-.53]){h(e,.078,16,v=>m(d,.1+v*1.03)),u(r,.079,[m(d,1),m(d,1.11)]);for(let v=0;v<2;v++)h("#677b8e",.009,20,b=>m(d+.2+v*.25+b*.86,1.18+v*.09))}for(let d=0;d<11;d++)f(r,.028,v=>[1.84+d*.019,-.07+.19*o(v)*a(1-d*d/101),.19*s(v)*a(1-d*d/101)]);for(let d=0;d<3;d++)h("#8fabb9",.013,22,v=>[-2.6-v*(.65+d*.28),.19+d*.14+.1*v*v,.1*d]);return n}var tp=["X","Y","Z"],kw=["#e24739","#099565","#2773e0"],zw=tp.map((n,e)=>new U().setComponent(e,1)),fh=n=>n.x.toFixed(2)+","+n.y.toFixed(2),Vw=2*Math.PI;function ty(n){let e=ai(),t=-n.clone().applyMatrix4(e.matrixWorldInverse).z;if(t<e.near||t>e.far)return null;let i=n.clone().project(e),r=(1+i.x)*innerWidth/2,s=(1-i.y)*innerHeight/2,o=ue.flat?0:Wt()/ue.d,a=e.quaternion.clone().invert(),l=zw.map(c=>{let u=c.clone().applyQuaternion(a);return{x:u.x+(r-innerWidth/2)*o*u.z,y:-u.y+(s-innerHeight/2)*o*u.z,z:u.z}});return{x:r,y:s,axes:l,factor:o}}function Hw(n,e,t){let r=Math.hypot(n.z,e.z)<.001?0:Math.atan2(e.z,n.z)-Math.PI/2,s=[];for(let o=0;o<=80;o++){let a=r+Vw*o/80,l=t*Math.cos(a),c=t*Math.sin(a);s.push(fh({x:n.x*l+e.x*c,y:n.y*l+e.y*c}))}return["M"+s.slice(0,41).join("L"),"M"+s.slice(40).join("L")]}function Qd(n,e,t){return'<path d="'+n+'" stroke="white" stroke-width="'+(e+3)+'"/><path d="'+n+'" stroke="'+t+'" stroke-width="'+e+'"/>'}function ep(n){return'<path class="grabAxis" d="'+n+'" stroke="transparent" stroke-width="26"/>'}function Gw(n,e,t,i){return'<text x="'+e+'" y="'+t+'" fill="'+i+'">'+n+"</text>"}function ny(n,e,t,i){let r=e&&ty(e);if(n.toggleAttribute("hidden",!r),!r)return;let{x:s,y:o,axes:a}=r,l=It.clamp(Math.min(innerWidth,innerHeight)*.15,76,108),c=[],u=[],h=[];for(let g=0;g<3;g++){let x=tp[g],m=kw[g],d=a[g],v='<g data-handle="'+x+'" aria-label="'+t+" "+x+'" opacity="'+(!i||i===x?1:.35)+'"><title>'+t+" "+x+"</title>",b=i===x?6:4;if(t==="Rotate"){let[R,P]=Hw(a[(g+1)%3],a[(g+2)%3],l*.85);c.push(v+'<g opacity=".54" stroke-dasharray="6 6">'+Qd(P,b,m)+"</g>"+ep(P)+"</g>"),u.push(v+Qd(R,b,m)+ep(R)+"</g>");continue}let M=Math.hypot(d.x,d.y);if(M<.18)continue;let y=d.x/M,_=d.y/M,S=h.some(R=>y*R.x+_*R.y>.95);S&&(y=-y,_=-_),h.push({x:y,y:_});let A=l*Math.max(.6,Math.min(1,M)),T=A-(t==="Move"?14:0),w="M0,0L"+fh({x:y*T,y:_*T}),E="translate("+fh({x:A*y,y:A*_})+")",C=t==="Move"?'<g transform="rotate('+Math.atan2(_,y)*180/Math.PI+')"><path d="M7 0L-18 -10Q-14 0 -18 10Z" fill="'+m+'" stroke="white" stroke-width="2"/><path d="M4 0L-15 0 -17 8Z" fill="#162844" opacity=".22" stroke="none"/></g>':'<rect x="-10" y="-10" width="20" height="20" rx="3" fill="'+m+'" stroke="white" stroke-width="2"/><path d="M-8 -8H8L4 -4H-4V4L-8 8Z" fill="white" opacity=".32" stroke="none"/>';c.push(v+Qd(w,b,m)+ep(w)+"</g>"),u.push(v+'<g transform="'+E+'">'+C+Gw((S?"\u2212":"")+x,y*22,_*22,m)+'<circle class="grabTip" r="20" fill="transparent"/></g></g>')}let f=t==="Move"?"View":t==="Rotate"?"Free":"All",p=t==="Scale"?'<rect x="-12" y="-12" width="24" height="24" rx="5"/>':'<circle r="14"/>';n.innerHTML='<defs><radialGradient id="pivotBall" cx=".35" cy=".28" r=".75"><stop stop-color="#fff"/><stop offset=".42" stop-color="#c5d5e5"/><stop offset="1" stop-color="#435873"/></radialGradient></defs><g transform="translate('+fh(r)+')" stroke-linecap="round" stroke-linejoin="round">'+c.join("")+u.join("")+'<g data-handle="'+f+'" aria-label="'+t+" "+f+'" fill="url(#pivotBall)" stroke="white" stroke-width="2"><title>'+t+" "+f+"</title>"+p+'<circle class="grabTip" r="20" fill="transparent" stroke="none"/></g></g>'}function iy(n,e,t,i){let{x:r,y:s,axes:o,factor:a}=ty(n),l=tp.indexOf(t),c=i.clientX-r,u=i.clientY-s;if(l<0)return(g,x)=>e==="Scale"?[g-x,0]:[g,x];let h=o[l];if(e==="Rotate"){let g=o[(l+1)%3],x=o[(l+2)%3],m=g.x*x.y-g.y*x.x;if(Math.abs(m)<.12){let M=x.x*g.z-g.x*x.z,y=x.y*g.z-g.y*x.z;return(_,S)=>[_*M+S*y,0]}let d=(M,y)=>Math.atan2(g.x*y-g.y*M,x.y*M-x.x*y),v=d(c,u),b=0;return(M,y)=>{let _=c+M,S=u+y;if(Math.hypot(_,S)>8){let A=d(_,S);b+=Math.atan2(Math.sin(A-v),Math.cos(A-v)),v=A}return[It.radToDeg(b)/.6,0]}}let f=Math.hypot(h.x,h.y),p=c*h.x+u*h.y<0?-1:1;return(g,x)=>{let m=(g*h.x+x*h.y)/f;if(e==="Scale")return[p*m,0];let d=m/f;return[d/Math.max(.1,1+d*h.z*a),0]}}var ui=n=>document.getElementById(n),dh={X:new U(1,0,0),Y:new U(0,1,0),Z:new U(0,0,1)},np={Move:["View","X","Y","Z"],Rotate:["View","X","Y","Z","Free"],Scale:["All","X","Y","Z"]},ip=new Pe;function ry(n,e){let t=new ct,i=new U;for(let{p:l}of n)for(let c=0;c<l.length;c+=4)t.expandByPoint(i.fromArray(l,c));let r=e||t.getCenter(new U),s=ai(),o=-i.copy(r).applyMatrix4(s.matrixWorldInverse).z,a=Wt()*(ue.flat?1:Math.max(.01,o)/ue.d);return{pivot:r,unit:a,right:dh.X.clone().applyQuaternion(s.quaternion),up:dh.Y.clone().applyQuaternion(s.quaternion),normal:dh.Z.clone().applyQuaternion(s.quaternion)}}function Ww({pivot:n,unit:e,right:t,up:i,normal:r},s,o,a,l,c){let u=dh[o],h=Math.abs(a)>=Math.abs(l)?a:-l,f=new Pe,p,g=1;if(s==="Move"){c&&!u&&(Math.abs(a)>=Math.abs(l)?l=0:a=0);let x=u?u.clone().multiplyScalar(h*e):t.multiplyScalar(a*e).addScaledVector(i,-l*e);f.makeTranslation(x),p=(u?o+" "+h.toFixed(0):a.toFixed(0)+" / "+(-l).toFixed(0))+" px"}else{if(s==="Rotate"){let x=o==="Free",m=x?i.multiplyScalar(a).addScaledVector(t,l).normalize():u||r,d=(x?Math.hypot(a,l):h)*.6;c&&(d=Math.round(d/15)*15),d&&f.makeRotationAxis(m,It.degToRad(d)),p=d.toFixed(1)+"\xB0"}else{let x=It.clamp(2**(h/120),.05,20);u||(g=x),f.makeScale(...["X","Y","Z"].map(m=>!u||o===m?x:1)),p=Math.round(x*100)+"%"}f.premultiply(new Pe().makeTranslation(n)),f.multiply(new Pe().makeTranslation(-n.x,-n.y,-n.z))}return{matrix:f,radius:g,label:p}}function Xw(n,e,t){let i=new U;return new Map([...n].map(r=>{let s=r.p.slice();for(let a=0;a<s.length;a+=4)i.fromArray(s,a).applyMatrix4(e).toArray(s,a),s[a+3]*=t;let o={...r,p:s};return r.normal&&(o.normal=i.fromArray(r.normal).transformDirection(e).toArray()),[r,o]}))}function sy({begin:n,finish:e,placement:t}){let i="Move",r="View",s=!1,o=null,a=ui("transform"),l=ui("pad"),c=ui("readout"),u=ui("stick"),h=ui("gizmo"),f=ui("toggleGizmo"),p=!0,g=null,x=!1;function m(){x||(x=!0,requestAnimationFrame(()=>{if(x=!1,!p||a.hidden){h.setAttribute("hidden","");return}let _=o?o.frame.pivot.clone():g||t()?.center;o?.result&&_?.applyMatrix4(o.result.matrix),ny(h,_,i,o?r:null)}))}Qu(m),f.onclick=()=>{p=!p,f.setAttribute("aria-pressed",String(p)),f.classList.toggle("on",p),m()};function d(){c.textContent=r==="View"&&i==="Move"||r==="Free"?"Drag in any direction":"Drag right or up to increase",u.style.transform="",m()}function v(){for(let S of ui("modes").children)S.classList.toggle("on",S.dataset.mode===i);let _=np[i].map(S=>{let A=document.createElement("button");return A.textContent=S,A.dataset.dir=S,A.classList.toggle("on",S===r),A.onclick=()=>{r=S,v()},A});ui("directions").replaceChildren(..._),u.replaceChildren(document.querySelector('[data-mode="'+i+'"] svg').cloneNode(!0)),ui("snapEdit").disabled=i==="Scale",ui("snapEdit").classList.toggle("on",s&&i!=="Scale"),d()}for(let _ of ui("modes").children)_.onclick=()=>{i=_.dataset.mode,np[i].includes(r)||(r=np[i][0]),v()};ui("snapEdit").onclick=()=>{s=!s,v()};function b(_,S){if(o||_.button!==0)return;let A=t(),T=A?[]:n();if(!A&&!T?.size)return;let w=ry(T,A?.center);S?(r=S,v(),h.setPointerCapture(_.pointerId)):l.setPointerCapture(_.pointerId),o={id:_.pointerId,x:_.clientX,y:_.clientY,lines:T,target:A,frame:w,map:S?iy(w.pivot,i,S,_):null},m(),l.classList.add("held")}l.onpointerdown=_=>b(_),h.onpointerdown=_=>{let S=_.target.closest("[data-handle]")?.dataset.handle;S&&p&&!a.hidden&&b(_,S)};function M(_){if(_.pointerId!==o?.id)return;let S=_.clientX-o.x,A=_.clientY-o.y;!o.track&&Math.hypot(S,A)>3&&(o.track=Math.abs(S)>=Math.abs(A)?"x":"y");let T=r!=="Free"&&!(i==="Move"&&r==="View"),w=T&&o.track==="y"?0:S,E=T&&o.track==="x"?0:A,[C,R]=o.map?o.map(S,A):[w,E],P=Ww({...o.frame,right:o.frame.right.clone(),up:o.frame.up.clone()},i,r,C,R,s);c.textContent=P.label;let D=Math.min(1,24/(Math.hypot(S,A)||1));u.style.transform="translate("+S*D+"px,"+A*D+"px)",o.target?o.target.preview(P.matrix):Pd(P.matrix),o.result=P,m()}function y(){o&&(o.target?o.target.preview(ip):Pd(ip),o=null,l.classList.remove("held"),d())}return h.onpointermove=l.onpointermove=M,h.onpointerup=l.onpointerup=_=>{if(_.pointerId!==o?.id)return;M(_);let{lines:S,result:A,track:T,target:w}=o;y(),T&&!A.matrix.equals(ip)&&(w?w.commit(A.matrix):e(Xw(S,A.matrix,A.radius)))},l.onpointercancel=l.onlostpointercapture=_=>{_.pointerId===o?.id&&y()},h.onpointercancel=h.onlostpointercapture=l.onpointercancel,h.oncontextmenu=l.oncontextmenu=_=>_.preventDefault(),v(),{busy:()=>!!o,cancel:y,refresh:m,reset(){i="Move",r="View",s=!1,v()},show(_,S){g=_&&S?ry(S).pivot:null,a.hidden=!_,m(),ui("count").textContent=typeof _=="string"?_:_+" selected"}}}var Lt=n=>document.getElementById(n);function oy(n,e,t,i,r){let s=Lt("amount"),o=Lt("guideTip"),a=Lt("guideType"),l=n==="Bend",c=n==="Loft",u=Xu.includes(n),h=[],f=null,p,g,x=!1,m=Wt()*Math.min(innerWidth,innerHeight)*.49;function d(_,S,A,T){Lt("param").textContent=_,s.min=S,s.max=A,s.value=T}function v(){let _=Number(s.value);Lt("measure").textContent=_+(u?"":"%");try{u?(f.segments=_,t.show(f.kind),li(f)):c?(o.textContent=h.length+" rails \xB7 Tap strokes in order",Lt("undoRail").disabled=!h.length,An(e.strokes,new Set(h)),f=h.length<2?null:U0(h,_/100),li(f)):(f=g?F0(p,g,_/100):null,li(f||p.sheet,p.weights))}catch(S){f=null,li(l?p.sheet:null,p?.weights),r(S.message)}Lt("doneGuide").disabled=!f}function b(){let _=L0(a.value,m);f&&(_.matrix=f.matrix),f=_,d("Segments",f.kind==="Cube"?1:f.kind==="Sphere"?6:3,f.kind==="Cube"?24:64,f.segments),v()}function M(_){p=N0(e.guide,ai(),_),x=_,Lt("bendAxis").textContent=_?"Direction \xB7 Down":"Direction \xB7 Across",v()}function y(_){_&&!f||(t.cancel(),Lt("editor").classList.remove("building"),Lt("builder").hidden=Lt("guideActions").hidden=!0,s.oninput=a.onchange=Lt("bendAxis").onclick=Lt("undoRail").onclick=null,Lt("cancelGuide").onclick=Lt("doneGuide").onclick=null,i(_?f:null))}return Lt("guideTitle").textContent=u?"Primitive shape":n,Lt("undoRail").hidden=!c,Lt("bendAxis").hidden=!l,a.hidden=!u,l?(o.textContent="Trace an arc from the orange edge. Drag the slider to adjust depth.",d("Bend depth",-200,200,100),M(!1)):c?(d("Tension",0,100,65),v()):(o.textContent="Use the pad to position the guide.",a.value=n,t.reset(),b()),s.oninput=v,a.onchange=b,Lt("bendAxis").onclick=()=>{try{M(!x)}catch(_){r(_.message)}},Lt("undoRail").onclick=()=>{h.pop(),v()},Lt("cancelGuide").onclick=()=>y(!1),Lt("doneGuide").onclick=()=>y(!0),Lt("editor").classList.add("building"),Lt("builder").hidden=Lt("guideActions").hidden=!1,{solid:u,isLoft:c,isBend:l,cancel:()=>y(!1),placement(){return!u||!f?null:{center:ih(),preview:rh,commit:_=>{f.matrix=new Pe().fromArray(f.matrix).premultiply(_).toArray(),v()}}},trace(_){if(_.length<3){r("Trace a longer arc.");return}g=_,v()},add(_){for(let S of _)if(!h.includes(S)){if(h.length>=32){r("A loft can use up to 32 rails.");break}h.push(S)}v()}}}var Ae=n=>document.getElementById(n),rp=(n,e,t)=>Math.max(e,Math.min(t,n)),qw={Front:[0,0],Back:[Math.PI,0],Left:[-Math.PI/2,0],Right:[Math.PI/2,0],Top:[0,Math.PI/2-1e-4],Bottom:[0,-Math.PI/2+1e-4]},ph=n=>rp(No(n),10,500);function ay({state:n,store:e,save:t,toast:i,prepare:r}){let s=Ae("cameraPanel"),o=Ae("shotList"),a=Ae("timeline"),l=-1,c=0,u="Orbit",h=!1,f=!1,p=0,g=1,x=0,m=new Set,d=new WeakMap,v=()=>n().doc?.shots||[],b=()=>!s.hidden;function M(){if(!b())return;let{yaw:H,pitch:ne,d:de,flat:ge,pin:ae}=ue,V=Math.round(ph(ue));Ae("perspective").classList.toggle("on",!ge),Ae("ortho").classList.toggle("on",ge),Ae("focalSlider").value=V,document.activeElement!==Ae("focalNumber")&&(Ae("focalNumber").value=V);for(let K of Ae("lenses").children)K.classList.toggle("on",!ge&&+K.textContent===V);for(let K of Ae("cameraTools").children)K.classList.toggle("on",!h&&u===K.textContent);Ae("pinCam").textContent=h?"Cancel":ae?"Unpin":"Pick pivot",Ae("pinCam").classList.toggle("on",h||!!ae),Ae("pinHint").textContent=h?"Tap a stroke or floor point on the canvas.":ae?"Orbit is pinned. Hide the marker with Pivot below.":"Hold one finger on a stroke or the floor to pin the orbit center.";let $=Ae("camStats");$.hidden=!Ae("showStats").checked;let J=K=>Math.round(K*180/Math.PI);$.textContent="XYZ  "+ai().position.toArray().map(K=>K.toFixed(2)).join("  ")+`
Yaw `+J(H)+"\xB0   Pitch "+J(ne)+`\xB0
Distance `+de.toFixed(2)+"   "+(ge?"Ortho":V+" mm")}Qu(M);function y(H=!1){f&&(f=!1,cancelAnimationFrame(p),Ae("playShots").textContent="Play",H&&t())}function _(){b()&&(y(!0),h=!1,x++,s.hidden=Ae("thirds").hidden=Ae("camStats").hidden=!0,Ae("editor").classList.remove("cameraMode"),o.replaceChildren(),m.clear())}function S(H){y(!0),h=!1,Ae("navTab").classList.toggle("on",!H),Ae("shotTab").classList.toggle("on",H),Ae("navigation").hidden=H,Ae("shots").hidden=!H,H?z():x++,M()}Ae("openCamera").onclick=()=>{d=new WeakMap,r(),s.hidden=!1,Ae("editor").classList.add("cameraMode"),Ae("thirds").hidden=!Ae("showThirds").checked,S(!1)},Ae("closeCamera").onclick=_,Ae("navTab").onclick=()=>S(!1),Ae("shotTab").onclick=()=>S(!0),Ae("showPivot").onchange=zn,Ae("showThirds").onchange=()=>{Ae("thirds").hidden=!Ae("showThirds").checked},Ae("showStats").onchange=M;function A(){y(),ja(n().name==="Cloud Racer"),t()}function T(H){y(),ue.focal=rp(Math.round(H),10,500),ue.flat=!1,zn()}function w(H=!ue.flat){y(),ue.flat=H,zn(),t()}Ae("perspective").onclick=()=>w(!1),Ae("ortho").onclick=()=>w(!0),Ae("focalSlider").oninput=H=>T(+H.target.value),Ae("focalSlider").onchange=t,Ae("focalNumber").onchange=H=>{T(+H.target.value),H.target.value=ue.focal,t()},Ae("focalNumber").onkeydown=H=>{H.key==="Enter"&&H.target.blur()};for(let H of Ae("lenses").children)H.onclick=()=>{T(+H.textContent),t()};for(let H of Ae("cameraTools").children)H.onclick=()=>{u=H.textContent,h=!1,M()};for(let H of Ae("cardinal").children)H.onclick=()=>{let[ne,de]=qw[H.textContent];Object.assign(ue,{yaw:ne,pitch:de,flat:!0}),ue.pin&&ue.target.fromArray(ue.pin),zn(),t()};Ae("resetCam").onclick=A,Ae("frameInk").onclick=()=>{let{ink:H,selected:ne}=n();Q0(ne.size?[...ne]:H)?t():i("No visible strokes to frame")};function E(){delete ue.pin,zn(),t(),i("Pivot released")}Ae("pinCam").onclick=()=>{if(ue.pin)return E();h=!h,M()};function C(H,ne){let de=j0(n().ink,H,ne),ge=h;h=!1,de?(ue.pin=de.toArray(),ue.target.copy(de),zn(),t(),i("Pivot pinned")):ge?(M(),i("No ink or floor here")):ue.pin?E():(A(),i("View reset"))}function R(){return m.size?[...m].sort((H,ne)=>H-ne):l<0?[]:[l]}function P(){let H=v().length,ne=R();for(let[de,ge]of[...o.children].entries())ge.classList.toggle("activeShot",de===l),ge.firstChild.checked=m.has(de);Ae("shotUp").disabled=!ne.length||ne[0]===0,Ae("shotDown").disabled=!ne.length||ne.at(-1)===H-1,Ae("renameShot").disabled=ne.length!==1,Ae("deleteShot").disabled=!ne.length,Ae("updateShot").disabled=l<0||m.size>0,Ae("addShot").disabled=H>=64,Ae("playShots").disabled=a.disabled=H<2,Ae("prevShot").disabled=c<=0,Ae("nextShot").disabled=c>=H-1,a.max=Math.max(1,H-1),a.value=c}function D(H){y(),v()[H]&&(m.clear(),l=H,c=H,ws(v()[H].camera),P(),t(),o.children[H]?.scrollIntoView({block:"nearest"}))}function B(H){y(!0),m.delete(H)||m.add(H),P()}async function z(){let H=++x,ne=v(),de=n().doc;o.replaceChildren(),ne.length||(o.textContent="Frame the drawing, then save your first view.");for(let[ae,V]of ne.entries()){let $=document.createElement("div"),J=document.createElement("input"),K=document.createElement("button"),ee=new Image,Ie=document.createElement("span"),qe=document.createElement("small");J.type="checkbox",J.setAttribute("aria-label","Mark "+V.name),J.onchange=()=>B(ae);let F=d.get(V.camera);F&&(ee.src=F),ee.alt="",Ie.textContent=V.name,qe.textContent=V.camera.flat?"Ortho":Math.round(ph(V.camera))+" mm",K.append(ee,Ie,qe),K.title=V.name,K.setAttribute("aria-label","Recall "+V.name);let Je,Ce;K.onpointerdown=()=>{Ce=!1,Je=setTimeout(()=>{Ce=!0,B(ae)},480)},K.oncontextmenu=Se=>Se.preventDefault(),K.onpointercancel=K.onpointerup=K.onpointerleave=()=>clearTimeout(Je),K.onclick=()=>{Ce||(m.size?B(ae):D(ae)),Ce=!1},$.append(J,K),o.append($)}P(),o.children[l]?.scrollIntoView({block:"nearest"});let ge=innerWidth/innerHeight;for(let[ae,V]of ne.entries())if(!d.has(V.camera)){if(await new Promise(requestAnimationFrame),H!==x)return;try{let $=await th({...de,camera:V.camera},Math.round(160*Math.min(1,ge)),Math.round(160/Math.max(1,ge)));if(H!==x)return;d.set(V.camera,$),o.children[ae].querySelector("img").src=$}catch{H===x&&(o.children[ae].querySelector("img").alt="View")}}}function O(H,ne){y(),m.clear(),l=ne,c=Math.max(0,ne),e(H),z()}Ae("addShot").onclick=()=>{let H=v().slice(),ne=l<0?H.length:l+1,de=1;for(;H.some(ge=>ge.name==="View "+de);)de++;H.splice(ne,0,{name:"View "+de,camera:Xi()}),O(H,ne)},Ae("updateShot").onclick=()=>{let H=v().slice();confirm("Replace the camera in "+H[l].name+"?")&&(H[l]={...H[l],camera:Xi()},O(H,l))},Ae("renameShot").onclick=()=>{let H=R()[0],ne=v().slice(),de=prompt("View name",ne[H].name)?.trim().slice(0,64);de&&(ne[H]={...ne[H],name:de},O(ne,l))},Ae("deleteShot").onclick=()=>{let H=R();if(!confirm("Delete "+H.length+" saved view(s)?"))return;let ne=v(),de=ne.filter((ge,ae)=>!H.includes(ae));O(de,de.indexOf(ne[l]))};function Z(H){let ne=v().slice(),de=ne[l],ge=R(),ae=m.size;for(let V of H>0?ge.reverse():ge)ne.splice(V+H,0,ne.splice(V,1)[0]);if(O(ne,ne.indexOf(de)),ae){for(let V of ge)m.add(V+H);P()}}Ae("shotUp").onclick=()=>Z(-1),Ae("shotDown").onclick=()=>Z(1),Ae("prevShot").onclick=()=>D(Math.ceil(c)-1),Ae("nextShot").onclick=()=>D(Math.floor(c)+1);function te(H){let ne=v(),de=Math.floor(H),ge=ne[de].camera,ae=ne[de+1]?.camera,V=H-de,$=V*V*(3-2*V),J=(K,ee)=>K+(ee-K)*$;if(c=H,!ae||V===0)ws(ge);else{let K=ae.yaw-ge.yaw;ws({yaw:ge.yaw+Math.atan2(Math.sin(K),Math.cos(K))*$,pitch:J(ge.pitch,ae.pitch),d:Math.exp(J(Math.log(ge.d),Math.log(ae.d))),target:ge.target.map((ee,Ie)=>J(ee,ae.target[Ie])),focal:J(ph(ge),ph(ae)),flat:$<.5?ge.flat:ae.flat})}l=Math.round(c),P()}return a.oninput=()=>{y(),te(+a.value)},a.onchange=t,Ae("playShots").onclick=()=>{if(f)return y(!0);m.clear();let H=v().length-1;c>=H&&te(0),f=!0,g=1,Ae("playShots").textContent="Pause";let ne=performance.now();function de(ge){if(!f)return;let ae=rp(ge-ne,0,100);ne=ge;let V=c+g*ae*Number(Ae("shotSpeed").value)/1800;if(V>=H||V<0){let $=Ae("repeatShots").value;if($==="Once"){te(V<0?0:H),y(!0);return}$==="Swing"?(g*=-1,V=V>=H?2*H-V:-V):(g=1,V=V>=H?V-H:0)}te(V),p=requestAnimationFrame(de)}p=requestAnimationFrame(de)},{open:b,close:_,reset:A,lens:T,projection:w,pin:C,pause:y,resetProject(){_(),c=0,l=-1,u="Orbit"},get mode(){return h?"Pivot":u},get picking(){return h}}}var ll,vr,Te=null,oe=n=>document.getElementById(n),Ni=oe("stage"),hi=oe("menu"),zt="pen",mh=!1,yr,re,Xr=[],Oo=[],ly,Un,ap=0,ve=null,qt=new Map,ot=null,gr=null,fy=0,gt=new Set,cp="color",yh=()=>zt==="drop"||zt==="pixel"||zt==="inject",Hn=Vx({sampleColor(n,e){cp=e,cn.close(),Kt.hide(),Dt(n),Ue(n==="pixel"?"Drag to sample a visible pixel \xB7 Lift to use":"Sample active group ink or a reference board \xB7 Lift to use",0)},pen:()=>Dt("pen"),toast:Ue,persist(n,e){re={...re,activeBrush:n,presets:e},ei()}}),xr=()=>zt==="select"||zt==="subtract",mn=[],ln=()=>re?.models?.find(n=>n.mode==="trace")||re?.images?.find(n=>n.mode==="trace"),lp=n=>n.map(e=>e.mode==="trace"?{...e,mode:"view"}:e),dy=Px(Mh,n=>{zt==="drop"||zt==="pixel"?Hn.sampled(n,cp):Hn.color(n)},Ue,()=>zt==="drop"||zt==="pixel"),up=Bx({state:()=>({doc:re,item:vr}),toast:Ue,store(n,e){re={...re,environment:n},e&&ei()}}),cn=zx({environment:up,modelAction:dp,imageAction:Mh,state:()=>({doc:re,selected:gt}),toast:Ue,edit:Ut,activate(n){re={...re,...n},Ji(),ei()},pick(n){Dt("select"),_r(new Set(n))},editGuide:bh,saveGuide:mp,useGuide:n=>{if(!Te){if(ln())return hl();Ut({guide:n}),Dt("pen")}},hideBrush:()=>Hn.hide()}),Kt=Fx(Ue,()=>{cn.close(),Hn.hide()},tx),gn=ay({state:()=>({doc:re,name:yr,ink:mn,selected:gt}),save:ei,toast:Ue,store(n){re={...re,shots:n},ei()},prepare(){cn.close(),Kt.hide(),Hn.hide(),fi.hidden=!0,Ue("")}});for(let n of["openStage","brushes","color","size","alpha"])oe(n).addEventListener("click",Kt.hide);oe("reflect").onclick=()=>{let n=qd(gt,Kt.mask);if(!n.length)return Ue("Selection lies on the mirror plane");Ut({strokes:re.strokes.concat(n)},new Set(n))};var Fi=sy({placement:()=>Te?.placement?.(),begin:()=>!ve&&!ot&&xr()?Te?.liquid?Te.selection():gt:null,finish:n=>Te?.liquid?Te.transformed(n):Ut({strokes:re.strokes.map(e=>n.get(e)||e)},new Set(n.values()))});function ul(n=gt){let e=xr();oe("selection").hidden=!e,oe("guideTools").hidden=zt!=="guide",oe("bend").disabled=!re?.guide,oe("surface").hidden=e,oe("close").hidden=e||!re?.guide&&!ln(),oe("polarity").textContent=zt==="subtract"?"Deselect":"Select",oe("select").classList.toggle("on",e),oe("editor").classList.toggle("selecting",e);for(let t of["clearPick","duplicate","removePick","reflect","liquify","restyle"])oe(t).disabled=!n.size;Fi.show(e?n.size:0,e&&!ve?n:null)}function _r(n){gt=n,cn.refresh(),An(mn,gt),ul()}oe("restyle").onclick=()=>{!gt.size||Te||ve||ot||(cn.close(),Kt.hide(),Hn.hide(),Ue(""),Te=sx({selected:gt,ink:mn,presets:re.presets,exit(n,e){Te=null,n.size?(Ut({strokes:re.strokes.map(t=>n.get(t)||t)},e),Ue("Style applied \xB7 Tap Clear to see true colors")):_r(e)}}))};oe("liquify").onclick=()=>{if(!gt.size||Te||ve||ot)return;cn.close(),Kt.hide(),Ue("");let n=re.strokes.reduce((e,t)=>e+t.p.length/4,0);Te=ax({selected:gt,ink:mn,total:n,controls:Fi,exit(e,t){Te=null,t&&(gt=new Set,Dt("pen")),e?Ut({strokes:re.strokes.map(i=>e.get(i)||i)}):Ji()}})};oe("pickAll").onclick=()=>_r(new Set(mn));oe("clearPick").onclick=()=>_r(new Set);oe("duplicate").onclick=()=>{if(!gt.size)return;let n=re.strokes.filter(e=>gt.has(e)).map(e=>({...e,p:e.p.slice()}));Ut({strokes:re.strokes.concat(n)},new Set(n)),Ue(n.length+" copied in place \xB7 Drag Move to separate",2e3)};oe("removePick").onclick=()=>{gt.size&&Ut({strokes:re.strokes.filter(n=>!gt.has(n))})};function Ue(n,e=2400){clearTimeout(ly),oe("toast").hidden=!n,oe("toast").textContent=n,e&&(ly=setTimeout(()=>Ue("",0),e))}async function ei(){let n=++ap;if(oe("saved").textContent="Saving\u2026",!Un)return oe("saved").textContent="Session only",!1;try{return await Wx(Un,vr,{...re,camera:Xi()}),n===ap&&(oe("saved").textContent="Saved locally"),!0}catch(e){return oe("saved").textContent="Save failed",Ue(e.message+" Export a backup.",5e3),!1}}function Ji(){if(mn=Ms(re),gt.size){let n=new Set(mn);gt=new Set([...gt].filter(e=>n.has(e)))}cn.refresh(),An(mn,gt),li(ln()?null:re.guide),$a(re.models),Ja(re.images),dy(re.images),oe("surface").lastChild.textContent=ln()?.mesh?"Tracing model":ln()?"Tracing image":re.guide?re.guide.kind+" guide":"Add guide",oe("close").hidden=!re.guide,oe("undo").disabled=!Xr.length,oe("redo").disabled=!Oo.length,ul()}function Ut(n,e=new Set){Xr.push({doc:re,selected:gt}),Xr.length>60&&Xr.shift(),gt=e,Oo=[],re={...re,...n},Ji(),ei()}function py(n,e){if(!n.length||ve||Te)return;e.push({doc:re,selected:gt}),cn.clear();let t=n.pop(),i=re.shots,r=re.environment;re=re.activeBrush?{...t.doc,activeBrush:re.activeBrush,...re.presets?{presets:re.presets}:{}}:t.doc,i&&(re={...re,shots:i}),r&&(re={...re,environment:r}),gt=xr()?t.selected:new Set,Ji(),ei()}async function Yw(n){let[e,t]=await Promise.all([Gr(Un,"library",n),Gr(Un,"docs",n)]);if(!e||!t)throw Error("Project unavailable. Refresh the library.");vh(e,t)}function vh(n,e){gn.resetProject(),Wr=gr=null,fl(),ap++,gt=new Set,vr=n,yr=n.name,Xr=[],Oo=[],cn.close(),Kt.reset(),re=I0(e),Hn.init(e),oe("library").hidden=!0,oe("editor").hidden=!1,Ka(e.environment),ws(e.camera),oe("name").textContent=yr,Dt("pen"),Ji(),oe("saved").textContent=Un?"Saved locally":"Session only",Un&&localStorage.setItem("arcline-active",yr),Ue(yr==="Cloud Racer"?"Drag to orbit \xB7 Pinch to zoom":"Draw with your pen \xB7 One finger orbits",3e3)}async function my(){!Un||ve||await ei()&&(cn.close(),mn=[],re=null,yr=null,Xr=[],Oo=[],gt=new Set,Ka(),An([]),li(null),Ja(),$a(),dy(),ll.show())}oe("backHome").onclick=my;function Bo(n,e){let t=(typeof n=="string"?oe(n):n).getBoundingClientRect();hi.replaceChildren();for(let[i,r]of e){let s=document.createElement("button");s.textContent=i,s.classList.toggle("danger",i==="Delete"),s.onclick=()=>{hi.hidden=!0,r()},hi.append(s)}hi.hidden=!1,hi.style.left=Math.max(6,Math.min(innerWidth-hi.offsetWidth-6,t.left))+"px",hi.style.top=Math.max(4,Math.min(innerHeight-hi.offsetHeight-4,t.top<innerHeight/2?t.bottom+10:t.top-hi.offsetHeight-10))+"px",hi.scrollTop=0}document.addEventListener("pointerdown",n=>{if(Fi.busy()||ve&&n.target!==Ni||ot&&n.target.closest?.("#gizmo")){n.preventDefault(),n.stopPropagation();return}hi.contains(n.target)||(hi.hidden=!0)},!0);oe("files").onclick=()=>Bo("files",[["Project library",my],["\uFF0B New sketch",hp],["Export image",()=>Rx(re,yr,Ue)],["Export 3D model",()=>Ix(re,yr,Ue)],["Export project",Zw],["Import project",()=>oe("backup").click()]]);function Zw(){try{hh(yr,{...re,camera:Xi()}),Ue("Download requested \xB7 Check Downloads for your .arcline.json file")}catch(n){Ue(n.message,5e3)}}oe("backup").onchange=async n=>{let e=n.target.files[0];if(n.target.value="",!!e){if(!Un){Ue("Device storage unavailable. Enable storage to import.",5e3);return}try{let{name:t,data:i}=await jx(e),r=await Kd(Un,t,i,ll.folder());vh(r,i),Ue("Imported as "+r.name,3500)}catch(t){Ue(t.message,5e3)}}};async function hp(){try{let n="Sketch "+new Date().toLocaleTimeString("en-GB"),e=Xi();ja();let t={strokes:[],guide:nh("Plane"),camera:Xi()};ws(e);let i=Un?await Kd(Un,n,t,ll.folder()):{name:n};vh(i,t)}catch(n){Ue(n.message,5e3)}}oe("add").onclick=hp;oe("undo").onclick=()=>Te?.liquid?Te.step(!1):py(Xr,Oo);oe("redo").onclick=()=>Te?.liquid?Te.step(!0):py(Oo,Xr);var fi=oe("eraseCursor"),Zi=oe("eraseSize"),Yi=!1;try{let n=Number(localStorage.getItem("arcline-eraser"));n>=2&&n<=160&&(Zi.value=n)}catch{}function fp(n,e){fi.style.left=n+"px",fi.style.top=e+"px",fi.hidden=!1}function _h(){let n=zt==="erase";fi.hidden=!0,fi.style.width=fi.style.height=Zi.value+"px",fi.classList.toggle("whole",Yi),oe("editor").classList.toggle("erasing",n),oe("eraseTools").hidden=!n,oe("eraseValue").textContent=Zi.value+" px",oe("erase").lastChild.textContent=n&&Yi?"Vacuum":"Erase",oe("eraseTip").textContent=Yi?"Remove entire strokes on contact.":"Cut through the center of a stroke.";for(let e of["partial","vacuum"]){let t=e==="vacuum"===Yi;oe(e).classList.toggle("on",t),oe(e).setAttribute("aria-pressed",String(t))}}Zi.oninput=()=>{_h(),fp(innerWidth/2,innerHeight/2);try{localStorage.setItem("arcline-eraser",Zi.value)}catch{}};Zi.onchange=Zi.onpointerup=Zi.onblur=()=>{fi.hidden=!0};oe("partial").onclick=()=>{Yi=!1,_h()};oe("vacuum").onclick=()=>{Yi=!0,_h()};Ni.onpointerleave=()=>{fi.hidden=!0,Te?.hide?.()};function Dt(n){if(n==="guide"&&ln())return hl();if(cn.clear(),!Te){n!=="pen"&&Hn.hide(),oe("inject").classList.toggle("on",n==="inject"),oe("color").classList.toggle("on",n==="drop"||n==="pixel"),!["select","subtract"].includes(n)&&gt.size&&_r(new Set),zt=n;for(let e of["pen","guide","erase"])oe(e).classList.toggle("on",e===n);ul(),n==="erase"?Kt.hide():Yi=!1,_h(),Ni.style.cursor=n==="erase"?"none":yh()?"copy":"crosshair",n==="guide"?Ue("Trace a profile to make a curved sheet",0):Ue("")}}for(let n of["pen","erase","guide"])oe(n).onclick=()=>{n==="pen"&&zt==="pen"?Kt.toggleCorrection():(n==="erase"&&(Yi=zt==="erase"&&!Yi),Dt(n))};oe("select").onclick=()=>{Dt(zt==="select"?"subtract":"select"),Ue(zt==="select"?"Sweep across strokes to add \xB7 Tap Select again to subtract":"Sweep across strokes to remove",1900)};function hl(){Ue("Tap \xD7 to stop tracing before making a guide.")}function gy(n,e){return w0(n,ue.target,Wt(),e)}function gh(n,e){let t=e.mode==="trace"?lp(re.models||[]):(re.models||[]).slice();t[n]=e,Ut({models:t,...e.mode==="trace"&&re.images?{images:lp(re.images)}:{}})}function xy(n,e){cn.close(),Kt.hide(),Hn.hide(),Dt("pen"),li(null),Te=bd(e,n,re.models||[],Fi,$a,gy,t=>{Te=null,t?(gh(n,t),Ue("Trace the model with your pen \xB7 Orbit to reach other faces")):Ji()},Ue)}function dp(n,e,t){if(Te||ve||!re)return;let i=re.models||[],r=i[e];if(n==="import"){if(i.length>=Vu)return Ue("Up to four models per sketch.");oe("meshFile").click();return}if(r){if(n==="place")return xy(e,r);if(n==="preview")return $a(i.map((s,o)=>e===o?{...s,opacity:t}:s));if(n==="delete"){confirm("Remove "+r.name+"? Traced strokes will stay.")&&Ut({models:i.filter((s,o)=>e!==o)});return}if(n==="rename"){let s=prompt("Model name",r.name)?.trim().slice(0,80);s&&gh(e,{...r,name:s});return}if(n==="opacity")return gh(e,{...r,opacity:t});Dt("pen"),gh(e,{...r,mode:n}),n==="trace"&&cn.close()}}oe("meshFile").onchange=async n=>{let e=n.target.files[0],t=vr,i=re?.models,r=i||[];if(n.target.value="",!(!e||!re))try{Ue("Preparing mesh\u2026",0);let s=await S0(e,Md-r.reduce((o,a)=>o+a.mesh.faces,0));if(t!==vr||!re)return;if(Te||ve||r.length>=Vu||re.models!==i)return Ue("Finish the current action and try importing again.");xy(r.length,{...s,matrix:gy(s)})}catch(s){Ue(s.message,4500)}};function pp(n){return T0(n,ai(),ue.target,Wt())}function xh(n,e){let t=(re.images||[]).map(i=>i.mode===e.mode&&["trace","board"].includes(e.mode)?{...i,mode:"view"}:i);t[n]=e,Ut({images:t,...e.mode==="trace"&&re.models?{models:lp(re.models)}:{}})}function yy(n,e){cn.close(),Kt.hide(),Hn.hide(),Dt("pen"),li(null),Te=bd(e,n,re.images||[],Fi,Ja,pp,t=>{Te=null,t?(xh(n,t),Ue(t.mode==="board"?"Drag the board handle to move \xB7 Pinch to zoom":"Trace inside the blue border \xB7 \xD7 stops tracing")):Ji()})}function Mh(n,e,t){if(Te||ve||!re)return;let i=re.images||[],r=i[e];if(n==="import"){if(i.length>=2)return Ue("Two images per sketch \xB7 Remove a reference to add another");oe("photoFile").click();return}if(r){if(n==="place"){yy(e,{...r,mode:"trace",matrix:r.mode==="board"?pp(r):r.matrix});return}if(n==="preview"){r.mode==="board"?oe("boardPhoto").style.opacity=t/100:Ja(i.map((s,o)=>e===o?{...s,opacity:t}:s));return}if(n==="delete"){confirm("Remove "+r.name+"? Traced strokes will stay.")&&Ut({images:i.filter((s,o)=>e!==o)});return}if(n==="rename"){let s=prompt("Image name",r.name)?.trim().slice(0,80);s&&xh(e,{...r,name:s});return}if(n==="opacity"){xh(e,{...r,opacity:t});return}Dt("pen"),xh(e,{...r,mode:n}),(n==="trace"||n==="board")&&cn.close()}}oe("photoFile").onchange=async n=>{let e=n.target.files[0],t=vr;if(n.target.value="",!!e)try{Ue("Preparing reference\u2026",0);let i=await Gu(e);if(!re||t!==vr)return;let r=re.images?.length||0;if(Te||ve||r>=2)return Ue("Finish the current action and try importing again.");yy(r,{...i,matrix:pp(i)})}catch(i){Ue(i.message,4500)}};function cl(n){if(!(Te||ve)){if(ln())return hl();if(n==="Bend"&&!re.guide){Ue("Add a guide before bending.");return}if(n==="Loft"&&mn.length<2){Ue("Draw at least two strokes before lofting.");return}Kt.hide(),cn.close(),Dt("guide"),Ue("");try{Te=oy(n,{...re,strokes:mn},Fi,e=>{Te=null,Dt("pen"),e?Ut({guide:n==="Bend"&&re.guide.opacity!==void 0?{...e,opacity:re.guide.opacity}:e}):Ji()},Ue)}catch(e){Dt("pen"),Ji(),Ue(e.message)}}}var vy=Xu.map(n=>[n,()=>cl(n)]);function bh(n=-1){if(Te||ve||ot)return;if(ln())return hl();let e=n<0?re.guide:re.surfaces[n];e&&(cn.close(),Kt.hide(),Hn.hide(),Dt("pen"),Te=Ox(e,n>=0,Fi,t=>{Te=null,!t||t===e?Ji():n<0?Ut({guide:t}):Ut({surfaces:re.surfaces.map((i,r)=>r===n?t:i)})}))}kx(()=>!Te&&!ve&&!ot&&!ln()?re?.guide:null,n=>Ut({guide:n}),mp,Ue);function mp(){if(!re.guide||Te||ve)return;if(ln())return hl();let n=re.surfaces||[];if(n.length>=12){Ue("Remove a saved guide first. Each sketch holds 12.");return}Ut({surfaces:[...n,re.guide],guide:null}),Dt("pen"),Ue("Guide saved \xB7 Find it under Add guide")}function Jw(){Bo("surface",re.surfaces.map((n,e)=>[String(e+1)+" \xB7 "+(n.name||n.kind),()=>{Bo("surface",[["Use "+n.kind+" guide",()=>{Ut({guide:n}),Dt("pen")}],["Edit saved guide",()=>bh(e)],["Remove saved guide",()=>{Ut({surfaces:re.surfaces.filter((t,i)=>i!==e)}),Ue("Removed \xB7 Undo to restore")}]])}]))}oe("bend").onclick=()=>cl("Bend");oe("loft").onclick=()=>cl("Loft");oe("shapes").onclick=()=>Bo("shapes",vy);oe("surface").onclick=()=>ln()?cn.resources():Bo("surface",[["Import image",()=>Mh("import")],["Import model",()=>dp("import")],...re.guide?[["Edit guide",()=>bh()],["Save guide",mp]]:[],...re.surfaces?.length?[["Saved guides ("+re.surfaces.length+")",Jw]]:[],["View-facing plane",()=>$w("Plane")],["Draw a curved guide",()=>Dt("guide")],["Bend",()=>cl("Bend")],["Loft",()=>cl("Loft")],...vy,["Free ink at view depth",_y]]);function $w(n){Ut({guide:nh(n)}),Dt("pen")}function _y(){re.guide&&Ut({guide:null}),Dt("pen"),Ue("Free ink \xB7 strokes land at orbit depth")}oe("close").onclick=()=>ln()?.mesh?dp("view",re.models.indexOf(ln())):ln()?Mh("view",re.images.indexOf(ln())):_y();oe("home").onclick=gn.reset;oe("axis").onclick=()=>{Ld(),ei()};oe("grid").onclick=up.grid;oe("grid").classList.add("on");oe("projection").onclick=()=>gn.projection();oe("finger").onclick=()=>{oe("finger").classList.toggle("on",mh=!mh),Ue(mh?"Finger ink on \xB7 Two fingers pan and zoom":"One finger orbits")};oe("inject").onclick=()=>{let n=zt!=="inject";Dt(n?"inject":"pen"),n&&Ue("Drag over active group ink to sample its brush",0)};oe("info").onclick=()=>oe("intro").showModal();oe("dismiss").onclick=()=>oe("intro").close();function fl(){Zr(),Fi.cancel(),Te?.abort?.(),fi.hidden=!0,ve=null,ot=null,qt.clear(),Te?.liquid||Wi([]),re&&!Te&&(An(mn,gt),ul())}function gp(n){let e=n.clientX,t=n.clientY,i=ve;if(i.liquid){Te.move(e,t);return}if(i.frame){if(i.tool==="pixel"){let o=i.frame.getContext("2d").getImageData(e,t,1,1).data;i.source={color:"#"+Array.from(o.slice(0,3),a=>a.toString(16).padStart(2,"0")).join("")}}else i.source=i.inject(e,t);let s=i.source?.stroke?.brush;xl(e,t,i.frame,e,t,i.source?.color,i.source?i.tool==="inject"&&s?s.profile+" \xB7 "+s.width+" px \xB7 "+s.opacity+"% \xB7 "+s.pressure+" pressure \xB7 "+s.material:i.tool==="pixel"?"Canvas pixel":i.tool==="inject"?"Round \xB7 Legacy ink":"Ink color":"Active group only");return}if(i.rails){let s=i.prev||{x:e,y:t},o=Math.max(1,Math.ceil(Math.hypot(e-s.x,t-s.y)/6));for(let a=1;a<=o;a++){let l=i.rails(s.x+(e-s.x)*a/o,s.y+(t-s.y)*a/o);l&&i.hits.add(l)}i.prev={x:e,y:t};return}if(i.pick){i.hold&&Math.hypot(e-i.hold.x,t-i.hold.y)>8&&(i.hold=null);let s=i.prev?Math.max(1,Math.ceil(Math.hypot(e-i.prev.x,t-i.prev.y)/6)):1;for(let o=1;o<=s;o++){let a=i.pick(e+((i.prev?.x??e)-e)*(1-o/s),t+((i.prev?.y??t)-t)*(1-o/s));a&&i.working.has(a)!==(i.tool==="select")&&(i.tool==="select"?i.working.add(a):i.working.delete(a),i.dirty=!0)}i.prev={x:e,y:t};return}if(i.erase){fp(e,t),i.erase.sweep(e,t)&&(i.dirty=!0);return}let r={x:e,y:t,pressure:n.pointerType==="pen"?n.pressure:0};Kt.correct&&(Nx(i,r,s=>{ve===i&&(Ue(s==="Circle"?"Drag for radius":s==="Line"?"Move the endpoint":"Drag to bend the arc"),yp())}),i.lock)||(i.filtered=ch(i.filtered,i.raw,r,Kt.smooth),i.raw=r,xp(i,i.filtered))}function xp(n,e){if(n.tool==="pen"&&ln()?.mesh){let t=n.screen;if(n.screen=e,t){let i=Math.ceil(Math.hypot(e.x-t.x,e.y-t.y)/2);for(let r=1;r<i;r++){let s=r/i;sp(n,{x:t.x+(e.x-t.x)*s,y:t.y+(e.y-t.y)*s,pressure:t.pressure+(e.pressure-t.pressure)*s},!0)}}sp(n,e,!0)}else sp(n,e,!1)}function sp(n,{x:e,y:t,pressure:i},r){let s=n.tool==="guide"?Za(e,t):el(e,t);if(!s){n.last=null;return}let o=Wt();n.last&&n.last.distanceTo(s)<o*(n.tool==="guide"?4:1.15)||((!n.last||n.tool!=="guide"&&n.last.distanceTo(s)>o*(r?10:100))&&(n.part=n.tool==="guide"?{color:"#1595bf",p:[]}:xu(Hn.get(),ai().getWorldDirection(s.clone()).negate().toArray()),n.lines.push(n.part)),n.last=s,n.tool==="guide"?n.part.p.push(...s.toArray(),o*1.5):yu(n.part,s.toArray(),o,i))}function My(n){let e=Ux(n.path,n.lock,n.tip);if(!e)return;let t={tool:n.tool,lines:[]};for(let i of e)xp(t,i);return t.lines}function by(n){return Kt.mask?n.concat(qd(n,Kt.mask)):n}var op=!1;function yp(){op||(op=!0,requestAnimationFrame(()=>{op=!1,Kw()}))}function Kw(){if(ve){if(ve.liquid){Te.preview();return}if(ve.pick){ve.dirty&&(H0(mn,ve.working),ul(ve.working),ve.dirty=!1);return}if(ve.erase)ve.dirty&&(An(ve.erase.result(mn)),ve.dirty=!1);else{let n=(ve.lock?My(ve):ve.lines).filter(e=>e.p.length>=8);Wi(ve.tool==="pen"?by(n):n)}}}function jw(){let n=ve;if(ve=null,n.liquid){Te.finish();return}if(Wi([]),clearTimeout(n.timer),n.raw&&Kt.smooth&&!n.lock&&xp(n,n.raw),n.path&&(n.lines=My(n)??n.lines),n.frame){Zr(),n.source?n.tool==="inject"?Hn.sample(n.source.stroke):Hn.sampled(n.source.color,cp):Ue("No ink here \xB7 Try another stroke in the active group");return}if(n.rails){Te.add(n.hits);return}if(n.pick){_r(n.working);return}if(n.erase){fi.hidden=!0,n.erase.changed&&Ut({strokes:n.erase.result(re.strokes)});return}if(n.tool==="guide"){let e=n.lines[0]?.p||[],t=[];for(let s=0;s<e.length;s+=4)t.push(e.slice(s,s+3));if(Te?.isBend){Te.trace(t);return}if(t.length<2){Ue("Trace a longer profile");return}Ut({guide:nh("Curve",t)}),Dt("pen");let i=t[0],r=t.at(-1);Dd(-105,Math.abs(i[1]-r[1])<.45?85:35),ei(),Ue("Guide ready \xB7 Draw on the blue sheet");return}if(!n.lines.length){Ue(ln()?.mesh?"Draw on a model face":ln()?"Trace inside the image border":"Outside the guide \xB7 Draw on the blue area");return}for(let{p:e,flow:t,tone:i}of n.lines)e.length===4&&(e.push(e[0]+e[3]*.1,e[1],e[2],e[3]),t&&t.push(t[0]),i&&i.push(i[0]));for(let e of n.lines)e.group=re.activeGroup;Ut({strokes:re.strokes.concat(by(n.lines))})}function Sy(){let[n,e]=qt.values();return{x:(n.x+e.x)/2,y:(n.y+e.y)/2,len:Math.max(1,Math.hypot(n.x-e.x,n.y-e.y))}}var Wr=null,cy;function wy(){let n=0,e=0;for(let t of qt.values())n+=t.x,e+=t.y;return{x:n/qt.size,y:e/qt.size}}function uy(n,e,t,i){let r=ot={x:n,y:e,id:t,tx:n,ty:e,lens:No(),mode:gn.open()?gn.mode:"Orbit",start:i?performance.now():void 0};i&&!Te&&r.mode==="Orbit"&&setTimeout(()=>{ot!==r||r.moved||qt.size!==1||(r.held=!0,gr=null,gn.pin(n,e))},520)}Ni.oncontextmenu=n=>n.preventDefault();Ni.onpointerdown=n=>{let e=n.clientX,t=n.clientY,i=n.pointerId;if(!(!ve&&!ot&&up.sample(e,t))){if(gn.pause(!0),Ni.setPointerCapture(i),n.pointerType==="touch"){if(ve?.type==="pen"||performance.now()<fy)return;if(fi.hidden=!0,Te?.hide?.(),qt.set(i,{x:e,y:t}),qt.size>=2){ve?.type==="touch"&&(Zr(),ve.liquid?Te.abort():(Wi([]),Te||_r(gt)),ve=null),ot?.blocked||ot?.triple?ot={blocked:!0}:qt.size===3&&!Te?ot={triple:!0,start:performance.now(),...wy(),lens:No()}:ot=qt.size===2?{pair:Sy()}:{blocked:!0},gr=null;return}if(!mh&&!yh()||Te?.solid||Te?.styling||gn.open())return uy(e,t,i,!0)}else if(n.pointerType==="pen")(ve||ot)&&fl(),qt.clear();else if(n.button!==0||n.shiftKey){ot={x:e,y:t,id:i,pan:n.button===1};return}if(!ve){if(gn.open()||Te?.styling)return uy(e,t,i,!1);if(Te?.solid){ot={x:e,y:t,id:i};return}if(Te?.liquid){ve={type:n.pointerType,id:i,liquid:!0},Te.begin(e,t);return}if(ve={type:n.pointerType,id:i,tool:!Te&&n.button===5?"erase":zt,lines:[]},ve.tool==="erase"&&(ve.erase=ex(mn,+Zi.value/2,Yi)),ve.tool==="pen"&&!Io(re,re.groups.find(r=>r.id===re.activeGroup))){ve=null,Ue("Active group hidden \xB7 Show it in Stage before drawing");return}if(yh()&&ve.tool===zt&&(ve.frame=W0(),zt!=="pixel"&&(ve.inject=tl(mn.filter(r=>r.group===re.activeGroup),!0,"sample"))),Te?.isLoft&&(ve.rails=tl(mn,!0),ve.hits=new Set),xr()&&ve.tool!=="erase"&&(ve.pick=tl(mn),ve.working=new Set(gt),zt==="select"&&re.guide&&!ln()&&el(e,t))){let r=ve;r.hold={x:e,y:t},setTimeout(()=>{ve!==r||!r.hold||(ve=null,qt.delete(i),_r(gt),bh())},520)}gp(n),yp()}}};Ni.onpointermove=n=>{let e=n.pointerId,t=n.clientX,i=n.clientY;if(!ve&&!ot&&Te?.liquid&&n.pointerType!=="touch"&&Te.cursorAt(t,i),!gn.open()&&!ve&&!ot&&zt==="erase"&&n.pointerType!=="touch"&&fp(t,i),ve?.id===e){qt.has(e)&&qt.set(e,{x:t,y:i});let r=n.getCoalescedEvents?.();for(let s of r?.length?r:[n])gp(s);yp();return}if(qt.has(e)){if(qt.set(e,{x:t,y:i}),ot?.triple&&qt.size===3){let r=ot,s=wy();Math.hypot(s.x-r.x,s.y-r.y)>8&&(r.moved=!0),r.moved&&(gn.lens(r.lens*Math.exp((s.y-r.y)*.01)),gn.open()||Ue(ue.focal+" mm",700));return}if(qt.size===2&&ot?.pair){let r=ot.pair,s=Sy();Qa(r.x,r.y,s.x,s.y,r.len/s.len),ot.pair=s;return}}if(ot?.id===e){let r=ot;if(r.held||r.mode==="Pivot"||!r.moved&&r.start!==void 0&&Math.hypot(t-r.tx,i-r.ty)<5)return;r.moved=!0,r.pan||r.mode==="Pan"?Qa(r.x,r.y,t,i,1):r.mode==="Zoom"?Qa(r.tx,r.ty,r.tx,r.ty,Math.exp((i-r.y)*.01)):r.mode==="Lens"?gn.lens(r.lens*Math.exp((i-r.ty)*.01)):Dd(t-r.x,i-r.y),r.x=t,r.y=i}};Ni.onpointerup=n=>{let e=n.pointerId;if(qt.delete(e)&&(ot?.triple||ot?.blocked)){if(!qt.size){let t=ot,i=performance.now();ot=null,t.triple&&!t.moved&&i-t.start<350?Wr&&i-Wr.time<450&&Math.hypot(t.x-Wr.x,t.y-Wr.y)<80?(gn.projection(),Wr=null):Wr={...t,time:i}:(Wr=null,ei())}return}if(ve?.id===e&&(ve.type==="pen"&&(fy=performance.now()+120),(ve.frame||ve.pick||ve.rails||ve.erase||ve.liquid)&&gp(n),ve.lock&&(ve.tip={x:n.clientX,y:n.clientY,pressure:ve.tip.pressure}),jw()),ot?.id===e){let t=ot,i=performance.now();t.mode==="Pivot"?gn.pin(t.tx,t.ty):t.mode==="Orbit"&&!t.moved&&!t.held&&i-t.start<300&&(gr&&i-gr.time<320&&Math.hypot(t.x-gr.x,t.y-gr.y)<30?(Ld(),gr=null):gr={x:t.x,y:t.y,time:i}),!t.held&&t.mode!=="Pivot"&&ei(),ot=null}ot?.pair&&qt.size<2&&(ot=null,ei())};Ni.onlostpointercapture=Ni.onpointercancel=n=>{(ve?.id===n.pointerId||ot?.id===n.pointerId||qt.has(n.pointerId))&&fl()};Ni.onwheel=n=>{if(n.preventDefault(),!ve&&!Fi.busy()){gn.pause(),Qa(n.clientX,n.clientY,n.clientX,n.clientY,Math.exp(n.deltaY*.001));let e=vr;clearTimeout(cy),cy=setTimeout(()=>{re&&vr===e&&ei()},180)}};window.addEventListener("blur",fl);window.addEventListener("resize",()=>{hi.hidden=!0,fl()});window.onkeydown=n=>{if(Te?.styling){n.key==="Escape"?Te.cancel():(n.metaKey||n.ctrlKey)&&n.key.toLowerCase()==="z"&&n.target.tagName!=="INPUT"&&(n.preventDefault(),Te.step(n.shiftKey));return}if(!re||oe("intro").open||oe("imageExport").open||oe("modelExport").open||ve||n.target.tagName==="INPUT"&&n.target!==Zi&&!Te?.liquid)return;let e=n.key.toLowerCase();if(gn.open()){e==="escape"?gn.close():!oe("shots").hidden&&n.target.tagName!=="SELECT"&&["arrowleft","arrowright"].includes(e)&&(n.preventDefault(),oe(e==="arrowleft"?"prevShot":"nextShot").click());return}if(Fi.busy()){e==="escape"&&Fi.cancel();return}if(e==="escape"&&!oe("stagePanel").hidden){cn.close();return}if(e==="escape"&&(!oe("studio").hidden||yh())){Hn.hide(),Dt("pen");return}if(Te?.liquid){e==="escape"?Te.cancel():(n.metaKey||n.ctrlKey)&&e==="z"?(n.preventDefault(),Te.step(n.shiftKey)):e==="enter"&&!["BUTTON","SELECT"].includes(n.target.tagName)&&Te.apply();return}if(Te){e==="escape"?Te.cancel():e==="Enter"&&n.target.tagName!=="BUTTON"&&oe("doneGuide").click();return}if(e==="escape"&&!oe("assistPanel").hidden){Kt.hide();return}if(e==="x"&&n.shiftKey&&!n.ctrlKey&&!n.metaKey){n.preventDefault(),Kt.toggleMirror();return}if(xr()&&n.altKey&&n.shiftKey&&e==="d"){n.preventDefault(),Kt.mask&&oe("reflect").click();return}if(xr()&&e==="escape"){_r(new Set);return}if(xr()&&e==="a"&&(n.ctrlKey||n.metaKey)){n.preventDefault(),oe("pickAll").click();return}if(xr()&&e==="d"&&n.shiftKey){n.preventDefault(),oe("duplicate").click();return}if(xr()&&(e==="delete"||e==="backspace")){n.preventDefault(),oe("removePick").click();return}if(!n.ctrlKey&&!n.metaKey&&(e==="w"||e==="v")){oe("select").click();return}(n.metaKey||n.ctrlKey)&&e==="z"?(n.preventDefault(),oe(n.shiftKey?"redo":"undo").click()):!n.ctrlKey&&!n.metaKey&&["p","e","g"].includes(e)&&(e==="e"?oe("erase").click():Dt(e==="p"?"pen":"guide"))};ja(!0);var hy={strokes:ey(),guide:null,camera:Xi()};try{Un=await Hx(hy,()=>Ue("Close other Arcline tabs to finish the library upgrade.",0)),Un.onversionchange=()=>{Un.close(),Ue("Reload Arcline to update the library.",0)},ll=Qx(Un,{open:Yw,start:hp,toast:Ue,popup:Bo}),ll.show()}catch(n){console.error(n),Un=null,vh({name:"Cloud Racer"},hy),Ue("Storage unavailable \xB7 Session only",0)}var al=oe("offline");al.textContent="Offline mode unavailable. Use HTTPS in a supported browser.";"serviceWorker"in navigator&&isSecureContext&&(al.textContent="Preparing offline files\u2026",navigator.serviceWorker.register("./sw.js").then(async n=>{let e=n.installing;e&&e.addEventListener("statechange",()=>{e.state==="redundant"&&!n.active&&(al.textContent="Offline setup failed. Reopen online and try again.")}),await navigator.serviceWorker.ready,al.textContent="Ready offline \xB7 Sketches stay on this device. Clearing site data removes them."}).catch(()=>{al.textContent="Offline setup failed. Reopen online and try again."}));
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
