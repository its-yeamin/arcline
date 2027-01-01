var Ji=["Round","Marker","Chisel","Ribbon","Taper","Pencil"],Yr=["Shadeless","Shaded","Glow","Cutout"],Zr=["None","Dots","Lines","Cross","Terrazzo","Stipple"],sy=["Off","Size","Opacity","Both"],zn={profile:"Round",color:"#202e42",width:5,opacity:100,pressure:"Size",response:100,material:"Shadeless",glow:65,pattern:"None",intensity:70,angle:0,contrast:60},No={width:[1,100],opacity:[0,100],response:[10,200],glow:[0,100],intensity:[0,100],angle:[0,180],contrast:[0,100]};function cc(n){return!n||!Ji.includes(n.profile)||!Yr.includes(n.material)||!Zr.includes(n.pattern)||!sy.includes(n.pressure)||typeof n.color!="string"||!/^#[0-9a-f]{6}$/i.test(n.color)?!1:Object.entries(No).every(([e,[t,i]])=>Number.isInteger(n[e])&&n[e]>=t&&n[e]<=i)}function lc(n){return Object.fromEntries(Object.keys(zn).map(e=>[e,n[e]]))}function uc(n,e){let t={color:n.color,p:[],brush:{...n},normal:e};return["Opacity","Both"].includes(n.pressure)&&(t.flow=[]),t}function hc(n,e,t,i){let r=n.brush,s=i>0?Math.pow(Math.min(1,i),100/r.response):null,o=s!==null&&["Size","Both"].includes(r.pressure)?.25+s*1.35:1;n.p.push(...e,t*r.width*.5*o),n.flow&&n.flow.push(s===null?1:.08+.92*s)}var Np=0,Jh=1,Fp=2;var $h=1,Bp=2,Fi=3,Hn=0,gn=1,Ot=2,sr=0,ns=1,Kh=2,jh=3,Qh=4,hl=5,Ar=100,Op=101,kp=102,zp=103,Vp=104,fl=200,Hp=201,Gp=202,Wp=203,Hc=204,Gs=205,Xp=206,qp=207,Yp=208,Zp=209,Jp=210,$p=211,Kp=212,jp=213,Qp=214,dl=0,pl=1,ml=2,is=3,gl=4,xl=5,yl=6,vl=7,_l=0,em=1,tm=2,or=0,nm=1,im=2,rm=3,sm=4,om=5,am=6,cm=7;var ef=300,cs=301,ls=302,Ml=303,bl=304,xa=306,Gc=1e3,Tr=1001,Wc=1002,Gn=1003,lm=1004;var ya=1005;var bi=1006,Sl=1007;var Ur=1008;var Ai=1009,tf=1010,nf=1011,no=1012,wl=1013,ar=1014,hi=1015,io=1016,Tl=1017,Al=1018,ro=1020,rf=35902,sf=35899,of=1021,af=1022,Wn=1023,Ws=1026,so=1027,cf=1028,va=1029,lf=1030,El=1031;var Cl=1033,_a=33776,Ma=33777,ba=33778,Sa=33779,Rl=35840,Il=35841,Pl=35842,Ll=35843,Dl=36196,Ul=37492,Nl=37496,Fl=37808,Bl=37809,Ol=37810,kl=37811,zl=37812,Vl=37813,Hl=37814,Gl=37815,Wl=37816,Xl=37817,ql=37818,Yl=37819,Zl=37820,Jl=37821,$l=36492,Kl=36494,jl=36495,Ql=36283,eu=36284,tu=36285,nu=36286;var Wo=2300,Xc=2301,Vc=2302,Fh=2400,Bh=2401,Oh=2402;var um=3200,hm=3201;var uf=0,fm=1,cr="",Jt="srgb",rs="srgb-linear",Xo="linear",vt="srgb";var ts=7680;var kh=519,dm=512,pm=513,mm=514,hf=515,gm=516,xm=517,ym=518,vm=519,zh=35044;var ff="300 es",ui=2e3,qo=2001;var ir=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],np=1234567,zs=Math.PI/180,Xs=180/Math.PI;function oo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function df(n,e){return(n%e+e)%e}function oy(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function ay(n,e,t){return n!==e?(t-n)/(e-n):0}function Go(n,e,t){return(1-t)*n+t*e}function cy(n,e,t,i){return Go(n,e,1-Math.exp(-t*i))}function ly(n,e=1){return e-Math.abs(df(n,e*2)-e)}function uy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function hy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function fy(n,e){return n+Math.floor(Math.random()*(e-n+1))}function dy(n,e){return n+Math.random()*(e-n)}function py(n){return n*(.5-Math.random())}function my(n){n!==void 0&&(np=n);let e=np+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gy(n){return n*zs}function xy(n){return n*Xs}function yy(n){return(n&n-1)===0&&n!==0}function vy(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function _y(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function My(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),u=o((e+i)/2),h=s((e-i)/2),f=o((e-i)/2),p=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*u,c*h,c*f,a*l);break;case"YZY":n.set(c*f,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*f,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*p,a*l);break;case"YXY":n.set(c*p,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ks(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Pn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var kt={DEG2RAD:zs,RAD2DEG:Xs,generateUUID:oo,clamp:et,euclideanModulo:df,mapLinear:oy,inverseLerp:ay,lerp:Go,damp:cy,pingpong:ly,smoothstep:uy,smootherstep:hy,randInt:fy,randFloat:dy,randFloatSpread:py,seededRandom:my,degToRad:gy,radToDeg:xy,isPowerOfTwo:yy,ceilPowerOfTwo:vy,floorPowerOfTwo:_y,setQuaternionFromProperEuler:My,normalize:Pn,denormalize:ks},Ze=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},En=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],h=i[r+3],f=s[o+0],p=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(h!==x||c!==f||l!==p||u!==g){let m=1-a,d=c*f+l*p+u*g+h*x,y=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let M=Math.sqrt(_),b=Math.atan2(M,d*y);m=Math.sin(m*b)/M,a=Math.sin(a*b)/M}let v=a*y;if(c=c*m+f*v,l=l*m+p*v,u=u*m+g*v,h=h*m+x*v,m===1-a){let M=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=M,l*=M,u*=M,h*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],h=s[o],f=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+u*h+c*p-l*f,e[t+1]=c*g+u*f+l*h-a*p,e[t+2]=l*g+u*p+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),h=a(s/2),f=c(i/2),p=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=f*u*h+l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h+f*p*g;break;case"YZX":this._x=f*u*h+l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h-f*p*g;break;case"XZY":this._x=f*u*h-l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(i>a&&i>h){let p=2*Math.sqrt(1+i-a-h);this._w=(u-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>h){let p=2*Math.sqrt(1+a-i-h);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ip.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ip.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ch.copy(this).projectOnVector(e),this.sub(ch)}reflect(e){return this.sub(ch.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ch=new D,ip=new En,tt=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],p=i[5],g=i[8],x=r[0],m=r[3],d=r[6],y=r[1],_=r[4],v=r[7],M=r[2],b=r[5],S=r[8];return s[0]=o*x+a*y+c*M,s[3]=o*m+a*_+c*b,s[6]=o*d+a*v+c*S,s[1]=l*x+u*y+h*M,s[4]=l*m+u*_+h*b,s[7]=l*d+u*v+h*S,s[2]=f*x+p*y+g*M,s[5]=f*m+p*_+g*b,s[8]=f*d+p*v+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*s,p=l*s-o*c,g=t*h+i*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(r*l-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=f*x,e[4]=(u*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=p*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(lh.makeScale(e,t)),this}rotate(e){return this.premultiply(lh.makeRotation(-e)),this}translate(e,t){return this.premultiply(lh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lh=new tt;function pf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Yo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function _m(){let n=Yo("canvas");return n.style.display="block",n}var rp={};function qs(n){n in rp||(rp[n]=!0,console.warn(n))}function Mm(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var sp=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),op=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function by(){let n={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===vt&&(r.r=nr(r.r),r.g=nr(r.g),r.b=nr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(r.r=Vs(r.r),r.g=Vs(r.g),r.b=Vs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===cr?Xo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return qs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return qs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[rs]:{primaries:e,whitePoint:i,transfer:Xo,toXYZ:sp,fromXYZ:op,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:sp,fromXYZ:op,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),n}var ot=by();function nr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ts,qc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ts===void 0&&(Ts=Yo("canvas")),Ts.width=e.width,Ts.height=e.height;let r=Ts.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ts}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Yo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=nr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(nr(t[i]/255)*255):t[i]=nr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sy=0,Ys=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sy++}),this.uuid=oo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(uh(r[o].image)):s.push(uh(r[o]))}else s=uh(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function uh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?qc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wy=0,hh=new D,$t=class n extends ir{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Tr,r=Tr,s=bi,o=Ur,a=Wn,c=Ai,l=n.DEFAULT_ANISOTROPY,u=cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wy++}),this.uuid=oo(),this.name="",this.source=new Ys(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(hh).x}get height(){return this.source.getSize(hh).y}get depth(){return this.source.getSize(hh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ef)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gc:e.x=e.x-Math.floor(e.x);break;case Tr:e.x=e.x<0?0:1;break;case Wc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gc:e.y=e.y-Math.floor(e.y);break;case Tr:e.y=e.y<0?0:1;break;case Wc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=ef;$t.DEFAULT_ANISOTROPY=1;var Rt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],p=c[5],g=c[9],x=c[2],m=c[6],d=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,v=(p+1)/2,M=(d+1)/2,b=(u+f)/4,S=(h+x)/4,T=(g+m)/4;return _>v&&_>M?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=b/i,s=S/i):v>M?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=b/r,s=T/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=S/s,r=T/s),this.set(i,r,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-x)/y,this.z=(f-u)/y,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yc=class extends ir{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new $t(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:bi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ys(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends Yc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Zo=class extends $t{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zc=class extends $t{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var at=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vi):vi.fromBufferAttribute(s,o),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fc.copy(i.boundingBox)),fc.applyMatrix4(e.matrixWorld),this.union(fc)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fo),dc.subVectors(this.max,Fo),As.subVectors(e.a,Fo),Es.subVectors(e.b,Fo),Cs.subVectors(e.c,Fo),vr.subVectors(Es,As),_r.subVectors(Cs,Es),Jr.subVectors(As,Cs);let t=[0,-vr.z,vr.y,0,-_r.z,_r.y,0,-Jr.z,Jr.y,vr.z,0,-vr.x,_r.z,0,-_r.x,Jr.z,0,-Jr.x,-vr.y,vr.x,0,-_r.y,_r.x,0,-Jr.y,Jr.x,0];return!fh(t,As,Es,Cs,dc)||(t=[1,0,0,0,1,0,0,0,1],!fh(t,As,Es,Cs,dc))?!1:(pc.crossVectors(vr,_r),t=[pc.x,pc.y,pc.z],fh(t,As,Es,Cs,dc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new D,new D,new D,new D,new D,new D,new D,new D],vi=new D,fc=new at,As=new D,Es=new D,Cs=new D,vr=new D,_r=new D,Jr=new D,Fo=new D,dc=new D,pc=new D,$r=new D;function fh(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){$r.fromArray(n,s);let a=r.x*Math.abs($r.x)+r.y*Math.abs($r.y)+r.z*Math.abs($r.z),c=e.dot($r),l=t.dot($r),u=i.dot($r);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Ty=new at,Bo=new D,dh=new D,Ln=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ty.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bo.subVectors(e,this.center);let t=Bo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Bo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bo.copy(e.center).add(dh)),this.expandByPoint(Bo.copy(e.center).sub(dh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ki=new D,ph=new D,mc=new D,Mr=new D,mh=new D,gc=new D,gh=new D,Er=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ph.copy(e).add(t).multiplyScalar(.5),mc.copy(t).sub(e).normalize(),Mr.copy(this.origin).sub(ph);let s=e.distanceTo(t)*.5,o=-this.direction.dot(mc),a=Mr.dot(this.direction),c=-Mr.dot(mc),l=Mr.lengthSq(),u=Math.abs(1-o*o),h,f,p,g;if(u>0)if(h=o*c-a,f=o*a-c,g=s*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,p=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-c),s),p=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-s,-c),s),p=f*(f+2*c)+l):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-c),s),p=-h*h+f*(f+2*c)+l);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(ph).addScaledVector(mc,f),p}intersectSphere(e,t){Ki.subVectors(e.center,this.origin);let i=Ki.dot(this.direction),r=Ki.dot(Ki)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,i,r,s){mh.subVectors(t,e),gc.subVectors(i,e),gh.crossVectors(mh,gc);let o=this.direction.dot(gh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mr.subVectors(this.origin,e);let c=a*this.direction.dot(gc.crossVectors(Mr,gc));if(c<0)return null;let l=a*this.direction.dot(mh.cross(Mr));if(l<0||c+l>o)return null;let u=-a*Mr.dot(gh);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class n{constructor(e,t,i,r,s,o,a,c,l,u,h,f,p,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,h,f,p,g,x,m)}set(e,t,i,r,s,o,a,c,l,u,h,f,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Rs.setFromMatrixColumn(e,0).length(),s=1/Rs.setFromMatrixColumn(e,1).length(),o=1/Rs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,p=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,p=c*h,g=l*u,x=l*h;t[0]=f+x*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,p=c*h,g=l*u,x=l*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,p=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=g*l-p,t[8]=f*l+x,t[1]=c*h,t[5]=x*l+f,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,p=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-f*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*c,p=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+x,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ay,e,Ey)}lookAt(e,t,i){let r=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),br.crossVectors(i,Qn),br.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),br.crossVectors(i,Qn)),br.normalize(),xc.crossVectors(Qn,br),r[0]=br.x,r[4]=xc.x,r[8]=Qn.x,r[1]=br.y,r[5]=xc.y,r[9]=Qn.y,r[2]=br.z,r[6]=xc.z,r[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],p=i[13],g=i[2],x=i[6],m=i[10],d=i[14],y=i[3],_=i[7],v=i[11],M=i[15],b=r[0],S=r[4],T=r[8],w=r[12],A=r[1],C=r[5],E=r[9],R=r[13],P=r[2],B=r[6],N=r[10],X=r[14],k=r[3],J=r[7],ne=r[11],z=r[15];return s[0]=o*b+a*A+c*P+l*k,s[4]=o*S+a*C+c*B+l*J,s[8]=o*T+a*E+c*N+l*ne,s[12]=o*w+a*R+c*X+l*z,s[1]=u*b+h*A+f*P+p*k,s[5]=u*S+h*C+f*B+p*J,s[9]=u*T+h*E+f*N+p*ne,s[13]=u*w+h*R+f*X+p*z,s[2]=g*b+x*A+m*P+d*k,s[6]=g*S+x*C+m*B+d*J,s[10]=g*T+x*E+m*N+d*ne,s[14]=g*w+x*R+m*X+d*z,s[3]=y*b+_*A+v*P+M*k,s[7]=y*S+_*C+v*B+M*J,s[11]=y*T+_*E+v*N+M*ne,s[15]=y*w+_*R+v*X+M*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+s*c*h-r*l*h-s*a*f+i*l*f+r*a*p-i*c*p)+x*(+t*c*p-t*l*f+s*o*f-r*o*p+r*l*u-s*c*u)+m*(+t*l*h-t*a*p-s*o*h+i*o*p+s*a*u-i*l*u)+d*(-r*a*u-t*c*h+t*a*f+r*o*h-i*o*f+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],y=h*m*l-x*f*l+x*c*p-a*m*p-h*c*d+a*f*d,_=g*f*l-u*m*l-g*c*p+o*m*p+u*c*d-o*f*d,v=u*x*l-g*h*l+g*a*p-o*x*p-u*a*d+o*h*d,M=g*h*c-u*x*c-g*a*f+o*x*f+u*a*m-o*h*m,b=t*y+i*_+r*v+s*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/b;return e[0]=y*S,e[1]=(x*f*s-h*m*s-x*r*p+i*m*p+h*r*d-i*f*d)*S,e[2]=(a*m*s-x*c*s+x*r*l-i*m*l-a*r*d+i*c*d)*S,e[3]=(h*c*s-a*f*s-h*r*l+i*f*l+a*r*p-i*c*p)*S,e[4]=_*S,e[5]=(u*m*s-g*f*s+g*r*p-t*m*p-u*r*d+t*f*d)*S,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*d-t*c*d)*S,e[7]=(o*f*s-u*c*s+u*r*l-t*f*l-o*r*p+t*c*p)*S,e[8]=v*S,e[9]=(g*h*s-u*x*s-g*i*p+t*x*p+u*i*d-t*h*d)*S,e[10]=(o*x*s-g*a*s+g*i*l-t*x*l-o*i*d+t*a*d)*S,e[11]=(u*a*s-o*h*s-u*i*l+t*h*l+o*i*p-t*a*p)*S,e[12]=M*S,e[13]=(u*x*r-g*h*r+g*i*f-t*x*f-u*i*m+t*h*m)*S,e[14]=(g*a*r-o*x*r-g*i*c+t*x*c+o*i*m-t*a*m)*S,e[15]=(o*h*r-u*a*r+u*i*c-t*h*c-o*i*f+t*a*f)*S,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,f=s*l,p=s*u,g=s*h,x=o*u,m=o*h,d=a*h,y=c*l,_=c*u,v=c*h,M=i.x,b=i.y,S=i.z;return r[0]=(1-(x+d))*M,r[1]=(p+v)*M,r[2]=(g-_)*M,r[3]=0,r[4]=(p-v)*b,r[5]=(1-(f+d))*b,r[6]=(m+y)*b,r[7]=0,r[8]=(g+_)*S,r[9]=(m-y)*S,r[10]=(1-(f+x))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Rs.set(r[0],r[1],r[2]).length(),o=Rs.set(r[4],r[5],r[6]).length(),a=Rs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],_i.copy(this);let l=1/s,u=1/o,h=1/a;return _i.elements[0]*=l,_i.elements[1]*=l,_i.elements[2]*=l,_i.elements[4]*=u,_i.elements[5]*=u,_i.elements[6]*=u,_i.elements[8]*=h,_i.elements[9]*=h,_i.elements[10]*=h,t.setFromRotationMatrix(_i),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=ui,c=!1){let l=this.elements,u=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r),g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===ui)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===qo)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=ui,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r),g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===ui)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===qo)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Rs=new D,_i=new De,Ay=new D(0,0,0),Ey=new D(1,1,1),br=new D,xc=new D,Qn=new D,ap=new De,cp=new En,ti=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ap.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ap,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cp.setFromEuler(this),this.setFromQuaternion(cp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var Zs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cy=0,lp=new D,Is=new En,ji=new De,yc=new D,Oo=new D,Ry=new D,Iy=new En,up=new D(1,0,0),hp=new D(0,1,0),fp=new D(0,0,1),dp={type:"added"},Py={type:"removed"},Ps={type:"childadded",child:null},xh={type:"childremoved",child:null},an=class n extends ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cy++}),this.uuid=oo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new ti,i=new En,r=new D(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new De},normalMatrix:{value:new tt}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(up,e)}rotateY(e){return this.rotateOnAxis(hp,e)}rotateZ(e){return this.rotateOnAxis(fp,e)}translateOnAxis(e,t){return lp.copy(e).applyQuaternion(this.quaternion),this.position.add(lp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(up,e)}translateY(e){return this.translateOnAxis(hp,e)}translateZ(e){return this.translateOnAxis(fp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?yc.copy(e):yc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(Oo,yc,this.up):ji.lookAt(yc,Oo,this.up),this.quaternion.setFromRotationMatrix(ji),r&&(ji.extractRotation(r.matrixWorld),Is.setFromRotationMatrix(ji),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dp),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Py),xh.child=e,this.dispatchEvent(xh),xh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dp),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,e,Ry),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,Iy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};an.DEFAULT_UP=new D(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mi=new D,Qi=new D,yh=new D,er=new D,Ls=new D,Ds=new D,pp=new D,vh=new D,_h=new D,Mh=new D,bh=new Rt,Sh=new Rt,wh=new Rt,pn=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Mi.subVectors(e,t),r.cross(Mi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Mi.subVectors(r,t),Qi.subVectors(i,t),yh.subVectors(e,t);let o=Mi.dot(Mi),a=Mi.dot(Qi),c=Mi.dot(yh),l=Qi.dot(Qi),u=Qi.dot(yh),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,p=(l*c-a*u)*f,g=(o*u-a*c)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,er)===null?!1:er.x>=0&&er.y>=0&&er.x+er.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,er)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,er.x),c.addScaledVector(o,er.y),c.addScaledVector(a,er.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return bh.setScalar(0),Sh.setScalar(0),wh.setScalar(0),bh.fromBufferAttribute(e,t),Sh.fromBufferAttribute(e,i),wh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(bh,s.x),o.addScaledVector(Sh,s.y),o.addScaledVector(wh,s.z),o}static isFrontFacing(e,t,i,r){return Mi.subVectors(i,t),Qi.subVectors(e,t),Mi.cross(Qi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),Mi.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Ls.subVectors(r,i),Ds.subVectors(s,i),vh.subVectors(e,i);let c=Ls.dot(vh),l=Ds.dot(vh);if(c<=0&&l<=0)return t.copy(i);_h.subVectors(e,r);let u=Ls.dot(_h),h=Ds.dot(_h);if(u>=0&&h<=u)return t.copy(r);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Ls,o);Mh.subVectors(e,s);let p=Ls.dot(Mh),g=Ds.dot(Mh);if(g>=0&&p<=g)return t.copy(s);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Ds,a);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return pp.subVectors(s,r),a=(h-u)/(h-u+(p-g)),t.copy(r).addScaledVector(pp,a);let d=1/(m+x+f);return o=x*d,a=f*d,t.copy(i).addScaledVector(Ls,o).addScaledVector(Ds,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},vc={h:0,s:0,l:0};function Th(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Fe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ot.workingColorSpace){if(e=df(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Th(o,s,e+1/3),this.g=Th(o,s,e),this.b=Th(o,s,e-1/3)}return ot.colorSpaceToWorking(this,r),this}setStyle(e,t=Jt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let i=bm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}copyLinearToSRGB(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return ot.workingToColorSpace(Tn.copy(this),e),Math.round(et(Tn.r*255,0,255))*65536+Math.round(et(Tn.g*255,0,255))*256+Math.round(et(Tn.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Tn.copy(this),t);let i=Tn.r,r=Tn.g,s=Tn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=Jt){ot.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,i=Tn.g,r=Tn.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Sr),this.setHSL(Sr.h+e,Sr.s+t,Sr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Sr),e.getHSL(vc);let i=Go(Sr.h,vc.h,t),r=Go(Sr.s,vc.s,t),s=Go(Sr.l,vc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Fe;Fe.NAMES=bm;var Ly=0,rr=class extends ir{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ly++}),this.uuid=oo(),this.name="",this.type="Material",this.blending=ns,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hc,this.blendDst=Gs,this.blendEquation=Ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ns&&(i.blending=this.blending),this.side!==Hn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Hc&&(i.blendSrc=this.blendSrc),this.blendDst!==Gs&&(i.blendDst=this.blendDst),this.blendEquation!==Ar&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Cr=class extends rr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=_l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Zt=new D,_c=new Ze,Dy=0,ut=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=zh,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)_c.fromBufferAttribute(this,t),_c.applyMatrix3(e),this.setXY(t,_c.x,_c.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ks(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Pn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ks(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ks(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ks(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ks(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Pn(t,this.array),i=Pn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Pn(t,this.array),i=Pn(i,this.array),r=Pn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Pn(t,this.array),i=Pn(i,this.array),r=Pn(r,this.array),s=Pn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zh&&(e.usage=this.usage),e}};var Jo=class extends ut{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var $o=class extends ut{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var xt=class extends ut{constructor(e,t,i){super(new Float32Array(e),t,i)}},Uy=0,li=new De,Ah=new an,Us=new D,ei=new at,ko=new at,on=new D,Mt=class n extends ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uy++}),this.uuid=oo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pf(e)?$o:Jo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new tt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,i){return li.makeTranslation(e,t,i),this.applyMatrix4(li),this}scale(e,t,i){return li.makeScale(e,t,i),this.applyMatrix4(li),this}lookAt(e){return Ah.lookAt(e),Ah.updateMatrix(),this.applyMatrix4(Ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new at);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ei.setFromBufferAttribute(s),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ko.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(ei.min,ko.min),ei.expandByPoint(on),on.addVectors(ei.max,ko.max),ei.expandByPoint(on)):(ei.expandByPoint(ko.min),ei.expandByPoint(ko.max))}ei.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)on.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(on));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)on.fromBufferAttribute(a,l),c&&(Us.fromBufferAttribute(e,l),on.add(Us)),r=Math.max(r,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ut(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<i.count;T++)a[T]=new D,c[T]=new D;let l=new D,u=new D,h=new D,f=new Ze,p=new Ze,g=new Ze,x=new D,m=new D;function d(T,w,A){l.fromBufferAttribute(i,T),u.fromBufferAttribute(i,w),h.fromBufferAttribute(i,A),f.fromBufferAttribute(s,T),p.fromBufferAttribute(s,w),g.fromBufferAttribute(s,A),u.sub(l),h.sub(l),p.sub(f),g.sub(f);let C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(C),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(C),a[T].add(x),a[w].add(x),a[A].add(x),c[T].add(m),c[w].add(m),c[A].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let T=0,w=y.length;T<w;++T){let A=y[T],C=A.start,E=A.count;for(let R=C,P=C+E;R<P;R+=3)d(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let _=new D,v=new D,M=new D,b=new D;function S(T){M.fromBufferAttribute(r,T),b.copy(M);let w=a[T];_.copy(w),_.sub(M.multiplyScalar(M.dot(w))).normalize(),v.crossVectors(b,w);let C=v.dot(c[T])<0?-1:1;o.setXYZW(T,_.x,_.y,_.z,C)}for(let T=0,w=y.length;T<w;++T){let A=y[T],C=A.start,E=A.count;for(let R=C,P=C+E;R<P;R+=3)S(e.getX(R+0)),S(e.getX(R+1)),S(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let r=new D,s=new D,o=new D,a=new D,c=new D,l=new D,u=new D,h=new D;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),p=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*u;for(let d=0;d<u;d++)f[g++]=l[p++]}return new ut(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],p=e(f,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mp=new De,Kr=new Er,Mc=new Ln,gp=new D,bc=new D,Sc=new D,wc=new D,Eh=new D,Tc=new D,xp=new D,Ac=new D,pt=class extends an{constructor(e=new Mt,t=new Cr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Tc.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],h=s[c];u!==0&&(Eh.fromBufferAttribute(h,e),o?Tc.addScaledVector(Eh,u):Tc.addScaledVector(Eh.sub(t),u))}t.add(Tc)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Mc.copy(i.boundingSphere),Mc.applyMatrix4(s),Kr.copy(e.ray).recast(e.near),!(Mc.containsPoint(Kr.origin)===!1&&(Kr.intersectSphere(Mc,gp)===null||Kr.origin.distanceToSquared(gp)>(e.far-e.near)**2))&&(mp.copy(s).invert(),Kr.copy(e.ray).applyMatrix4(mp),!(i.boundingBox!==null&&Kr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Kr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,M=_;v<M;v+=3){let b=a.getX(v),S=a.getX(v+1),T=a.getX(v+2);r=Ec(this,d,e,i,l,u,h,b,S,T),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let y=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);r=Ec(this,o,e,i,l,u,h,y,_,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,M=_;v<M;v+=3){let b=v,S=v+1,T=v+2;r=Ec(this,d,e,i,l,u,h,b,S,T),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let y=m,_=m+1,v=m+2;r=Ec(this,o,e,i,l,u,h,y,_,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Ny(n,e,t,i,r,s,o,a){let c;if(e.side===gn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Hn,a),c===null)return null;Ac.copy(a),Ac.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ac);return l<t.near||l>t.far?null:{distance:l,point:Ac.clone(),object:n}}function Ec(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,bc),n.getVertexPosition(c,Sc),n.getVertexPosition(l,wc);let u=Ny(n,e,t,i,bc,Sc,wc,xp);if(u){let h=new D;pn.getBarycoord(xp,bc,Sc,wc,h),r&&(u.uv=pn.getInterpolatedAttribute(r,a,c,l,h,new Ze)),s&&(u.uv1=pn.getInterpolatedAttribute(s,a,c,l,h,new Ze)),o&&(u.normal=pn.getInterpolatedAttribute(o,a,c,l,h,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new D,materialIndex:0};pn.getNormal(bc,Sc,wc,f.normal),u.face=f,u.barycoord=h}return u}var Rr=class n extends Mt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(h,2));function g(x,m,d,y,_,v,M,b,S,T,w){let A=v/S,C=M/T,E=v/2,R=M/2,P=b/2,B=S+1,N=T+1,X=0,k=0,J=new D;for(let ne=0;ne<N;ne++){let z=ne*C-R;for(let ee=0;ee<B;ee++){let fe=ee*A-E;J[x]=fe*y,J[m]=z*_,J[d]=P,l.push(J.x,J.y,J.z),J[x]=0,J[m]=0,J[d]=b>0?1:-1,u.push(J.x,J.y,J.z),h.push(ee/S),h.push(1-ne/T),X+=1}}for(let ne=0;ne<T;ne++)for(let z=0;z<S;z++){let ee=f+z+B*ne,fe=f+z+B*(ne+1),me=f+(z+1)+B*(ne+1),re=f+(z+1)+B*ne;c.push(ee,fe,re),c.push(fe,me,re),k+=6}a.addGroup(p,k,w),p+=k,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function us(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Cn(n){let e={};for(let t=0;t<n.length;t++){let i=us(n[t]);for(let r in i)e[r]=i[r]}return e}function Fy(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function mf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Sm={clone:us,merge:Cn},By=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Oy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends rr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=By,this.fragmentShader=Oy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=Fy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ko=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wr=new D,yp=new Ze,vp=new Ze,fn=class extends Ko{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){wr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wr.x,wr.y).multiplyScalar(-e/wr.z),wr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wr.x,wr.y).multiplyScalar(-e/wr.z)}getViewSize(e,t){return this.getViewBounds(e,yp,vp),t.subVectors(vp,yp)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ns=-90,Fs=1,Jc=class extends an{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fn(Ns,Fs,e,t);r.layers=this.layers,this.add(r);let s=new fn(Ns,Fs,e,t);s.layers=this.layers,this.add(s);let o=new fn(Ns,Fs,e,t);o.layers=this.layers,this.add(o);let a=new fn(Ns,Fs,e,t);a.layers=this.layers,this.add(a);let c=new fn(Ns,Fs,e,t);c.layers=this.layers,this.add(c);let l=new fn(Ns,Fs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===ui)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===qo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},jo=class extends $t{constructor(e=[],t=cs,i,r,s,o,a,c,l,u){super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$c=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new jo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Rr(5,5,5),s=new mn({name:"CubemapFromEquirect",uniforms:us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:sr});s.uniforms.tEquirect.value=t;let o=new pt(r,s),a=t.minFilter;return t.minFilter===Ur&&(t.minFilter=bi),new Jc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},tr=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},ky={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),d=this._getHandJoint(l,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ky)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new tr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Qo=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Fe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Si=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Hs=class extends $t{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Gn,u=Gn,h,f){super(null,o,a,c,l,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ch=new D,zy=new D,Vy=new tt,dn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Ch.subVectors(i,t).cross(zy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ch),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Vy.getNormalMatrix(e),r=this.coplanarPoint(Ch).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},jr=new Ln,Hy=new Ze(.5,.5),Cc=new D,Ir=class{constructor(e=new dn,t=new dn,i=new dn,r=new dn,s=new dn,o=new dn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ui,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],f=s[6],p=s[7],g=s[8],x=s[9],m=s[10],d=s[11],y=s[12],_=s[13],v=s[14],M=s[15];if(r[0].setComponents(l-o,p-u,d-g,M-y).normalize(),r[1].setComponents(l+o,p+u,d+g,M+y).normalize(),r[2].setComponents(l+a,p+h,d+x,M+_).normalize(),r[3].setComponents(l-a,p-h,d-x,M-_).normalize(),i)r[4].setComponents(c,f,m,v).normalize(),r[5].setComponents(l-c,p-f,d-m,M-v).normalize();else if(r[4].setComponents(l-c,p-f,d-m,M-v).normalize(),t===ui)r[5].setComponents(l+c,p+f,d+m,M+v).normalize();else if(t===qo)r[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(jr)}intersectsSprite(e){jr.center.set(0,0,0);let t=Hy.distanceTo(e.center);return jr.radius=.7071067811865476+t,jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(jr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Cc.x=r.normal.x>0?e.max.x:e.min.x,Cc.y=r.normal.y>0?e.max.y:e.min.y,Cc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Cc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Di=new De,Ui=new Ir,Kc=class n{constructor(){this.coordinateSystem=ui}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Di.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ui.setFromProjectionMatrix(Di,r.coordinateSystem,r.reversedDepth),Ui.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Di.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ui.setFromProjectionMatrix(Di,r.coordinateSystem,r.reversedDepth),Ui.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Di.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ui.setFromProjectionMatrix(Di,r.coordinateSystem,r.reversedDepth),Ui.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Di.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ui.setFromProjectionMatrix(Di,r.coordinateSystem,r.reversedDepth),Ui.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Di.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ui.setFromProjectionMatrix(Di,r.coordinateSystem,r.reversedDepth),Ui.containsPoint(e))return!0}return!1}clone(){return new n}};function Rh(n,e){return n-e}function Gy(n,e){return n.z-e.z}function Wy(n,e){return e.z-n.z}var Vh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=i,a.index=r}reset(){this.list.length=0,this.index=0}},Vn=new De,Xy=new Fe(1,1,1),_p=new Ir,qy=new Kc,Rc=new at,Qr=new Ln,zo=new D,Mp=new D,Yy=new D,Ih=new Vh,An=new pt,Ic=[];function Zy(n,e,t=0){let i=e.itemSize;if(n.isInterleavedBufferAttribute||n.array.constructor!==e.array.constructor){let r=n.count;for(let s=0;s<r;s++)for(let o=0;o<i;o++)e.setComponent(s+t,o,n.getComponent(s,o))}else e.array.set(n.array,t*i);e.needsUpdate=!0}function es(n,e){if(n.constructor!==e.constructor){let t=Math.min(n.length,e.length);for(let i=0;i<t;i++)e[i]=n[i]}else{let t=Math.min(n.length,e.length);e.set(new n.constructor(n.buffer,0,t))}}var ea=class extends pt{constructor(e,t,i=t*2,r){super(new Mt,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),i=new Hs(t,e,e,Wn,hi);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),i=new Hs(t,e,e,va,ar);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),i=new Hs(t,e,e,Wn,hi);i.colorSpace=ot.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){let t=this.geometry,i=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in e.attributes){let o=e.getAttribute(s),{array:a,itemSize:c,normalized:l}=o,u=new a.constructor(i*c),h=new ut(u,c,l);t.setAttribute(s,h)}if(e.getIndex()!==null){let s=i>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new ut(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let r=e.getAttribute(i),s=t.getAttribute(i);if(r.itemSize!==s.itemSize||r.normalized!==s.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new at);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let s=t[i].geometryIndex;this.getMatrixAt(i,Vn),this.getBoundingBoxAt(s,Rc).applyMatrix4(Vn),e.union(Rc)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let s=t[i].geometryIndex;this.getMatrixAt(i,Vn),this.getBoundingSphereAt(s,Qr).applyMatrix4(Vn),e.union(Qr)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let i={visible:!0,active:!0,geometryIndex:e},r=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Rh),r=this._availableInstanceIds.shift(),this._instanceInfo[r]=i):(r=this._instanceInfo.length,this._instanceInfo.push(i));let s=this._matricesTexture;Vn.identity().toArray(s.image.data,r*16),s.needsUpdate=!0;let o=this._colorsTexture;return o&&(Xy.toArray(o.image.data,r*4),o.needsUpdate=!0),this._visibilityChanged=!0,r}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=i===-1?o.count:i),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Rh),c=this._availableGeometryIds.shift(),s[c]=r):(c=this._geometryCount,this._geometryCount++,s.push(r)),this.setGeometryAt(c,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let i=this.geometry,r=i.getIndex()!==null,s=i.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(r&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let u in i.attributes){let h=t.getAttribute(u),f=i.getAttribute(u);Zy(h,f,c);let p=h.itemSize;for(let g=h.count,x=l;g<x;g++){let m=c+g;for(let d=0;d<p;d++)f.setComponent(m,d,0)}f.needsUpdate=!0,f.addUpdateRange(c*p,l*p)}if(r){let u=a.indexStart,h=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let f=0;f<o.count;f++)s.setX(u+f,c+o.getX(f));for(let f=o.count,p=h;f<p;f++)s.setX(u+f,c);s.needsUpdate=!0,s.addUpdateRange(u,a.reservedIndexCount)}return a.start=r?a.indexStart:a.vertexStart,a.count=r?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let i=this._instanceInfo;for(let r=0,s=i.length;r<s;r++)i[r].active&&i[r].geometryIndex===e&&this.deleteInstance(r);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,i=this._geometryInfo,r=i.map((o,a)=>a).sort((o,a)=>i[o].vertexStart-i[a].vertexStart),s=this.geometry;for(let o=0,a=i.length;o<a;o++){let c=r[o],l=i[c];if(l.active!==!1){if(s.index!==null){if(l.indexStart!==t){let{indexStart:u,vertexStart:h,reservedIndexCount:f}=l,p=s.index,g=p.array,x=e-h;for(let m=u;m<u+f;m++)g[m]=g[m]+x;p.array.copyWithin(t,u,u+f),p.addUpdateRange(t,f),l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:u,reservedVertexCount:h}=l,f=s.attributes;for(let p in f){let g=f[p],{array:x,itemSize:m}=g;x.copyWithin(e*m,u*m,(u+h)*m),g.addUpdateRange(e*m,h*m)}l.vertexStart=e}e+=l.reservedVertexCount,l.start=s.index?l.indexStart:l.vertexStart,this._nextIndexStart=s.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let s=new at,o=i.index,a=i.attributes.position;for(let c=r.start,l=r.start+r.count;c<l;c++){let u=c;o&&(u=o.getX(u)),s.expandByPoint(zo.fromBufferAttribute(a,u))}r.boundingBox=s}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let s=new Ln;this.getBoundingBoxAt(e,Rc),Rc.getCenter(s.center);let o=i.index,a=i.attributes.position,c=0;for(let l=r.start,u=r.start+r.count;l<u;l++){let h=l;o&&(h=o.getX(h)),zo.fromBufferAttribute(a,h),c=Math.max(c,s.center.distanceToSquared(zo))}s.radius=Math.sqrt(c),r.boundingSphere=s}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let i=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){let t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(Rh);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),s=new Int32Array(e);es(this._multiDrawCounts,r),es(this._multiDrawStarts,s),this._multiDrawCounts=r,this._multiDrawStarts=s,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),es(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),es(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),es(c.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let i=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...i.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Mt,this._initializeGeometry(s));let o=this.geometry;s.index&&es(s.index.array,o.index.array);for(let a in s.attributes)es(s.attributes[a].array,o.attributes[a].array)}raycast(e,t){let i=this._instanceInfo,r=this._geometryInfo,s=this.matrixWorld,o=this.geometry;An.material=this.material,An.geometry.index=o.index,An.geometry.attributes=o.attributes,An.geometry.boundingBox===null&&(An.geometry.boundingBox=new at),An.geometry.boundingSphere===null&&(An.geometry.boundingSphere=new Ln);for(let a=0,c=i.length;a<c;a++){if(!i[a].visible||!i[a].active)continue;let l=i[a].geometryIndex,u=r[l];An.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,An.matrixWorld).premultiply(s),this.getBoundingBoxAt(l,An.geometry.boundingBox),this.getBoundingSphereAt(l,An.geometry.boundingSphere),An.raycast(e,Ic);for(let h=0,f=Ic.length;h<f;h++){let p=Ic[h];p.object=this,p.batchId=a,t.push(p)}Ic.length=0}An.material=null,An.geometry.index=null,An.geometry.attributes={},An.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,i,r,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=r.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,u=this._multiDrawCounts,h=this._geometryInfo,f=this.perObjectFrustumCulled,p=this._indirectTexture,g=p.image.data,x=i.isArrayCamera?qy:_p;f&&!i.isArrayCamera&&(Vn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),_p.setFromProjectionMatrix(Vn,i.coordinateSystem,i.reversedDepth));let m=0;if(this.sortObjects){Vn.copy(this.matrixWorld).invert(),zo.setFromMatrixPosition(i.matrixWorld).applyMatrix4(Vn),Mp.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection(Vn);for(let _=0,v=c.length;_<v;_++)if(c[_].visible&&c[_].active){let M=c[_].geometryIndex;this.getMatrixAt(_,Vn),this.getBoundingSphereAt(M,Qr).applyMatrix4(Vn);let b=!1;if(f&&(b=!x.intersectsSphere(Qr,i)),!b){let S=h[M],T=Yy.subVectors(Qr.center,zo).dot(Mp);Ih.push(S.start,S.count,T,_)}}let d=Ih.list,y=this.customSort;y===null?d.sort(s.transparent?Wy:Gy):y.call(this,d,i);for(let _=0,v=d.length;_<v;_++){let M=d[_];l[m]=M.start*a,u[m]=M.count,g[m]=M.index,m++}Ih.reset()}else for(let d=0,y=c.length;d<y;d++)if(c[d].visible&&c[d].active){let _=c[d].geometryIndex,v=!1;if(f&&(this.getMatrixAt(d,Vn),this.getBoundingSphereAt(_,Qr).applyMatrix4(Vn),v=!x.intersectsSphere(Qr,i)),!v){let M=h[_];l[m]=M.start*a,u[m]=M.count,g[m]=d,m++}}p.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(e,t,i,r,s,o){this.onBeforeRender(e,null,r,s,o)}},Ni=class extends rr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},jc=new D,Qc=new D,bp=new De,Vo=new Er,Pc=new Ln,Ph=new D,Sp=new D,ta=class extends an{constructor(e=new Mt,t=new Ni){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)jc.fromBufferAttribute(t,r-1),Qc.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=jc.distanceTo(Qc);e.setAttribute("lineDistance",new xt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pc.copy(i.boundingSphere),Pc.applyMatrix4(r),Pc.radius+=s,e.ray.intersectsSphere(Pc)===!1)return;bp.copy(r).invert(),Vo.copy(e.ray).applyMatrix4(bp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=l){let d=u.getX(x),y=u.getX(x+1),_=Lc(this,e,Vo,c,d,y,x);_&&t.push(_)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(p),d=Lc(this,e,Vo,c,x,m,g-1);d&&t.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=l){let d=Lc(this,e,Vo,c,x,x+1,x);d&&t.push(d)}if(this.isLineLoop){let x=Lc(this,e,Vo,c,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Lc(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(jc.fromBufferAttribute(a,r),Qc.fromBufferAttribute(a,s),t.distanceSqToSegment(jc,Qc,Ph,Sp)>i)return;Ph.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Ph);if(!(l<e.near||l>e.far))return{distance:l,point:Sp.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var wp=new D,Tp=new D,Pr=class extends ta{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)wp.fromBufferAttribute(t,r),Tp.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+wp.distanceTo(Tp);e.setAttribute("lineDistance",new xt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ss=class extends $t{constructor(e,t,i=ar,r,s,o,a=Gn,c=Gn,l,u=Ws,h=1){if(u!==Ws&&u!==so)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ys(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},na=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var $s=class n extends Mt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],p=[],g=0,x=[],m=i/2,d=0;y(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new xt(h,3)),this.setAttribute("normal",new xt(f,3)),this.setAttribute("uv",new xt(p,2));function y(){let v=new D,M=new D,b=0,S=(t-e)/i;for(let T=0;T<=s;T++){let w=[],A=T/s,C=A*(t-e)+e;for(let E=0;E<=r;E++){let R=E/r,P=R*c+a,B=Math.sin(P),N=Math.cos(P);M.x=C*B,M.y=-A*i+m,M.z=C*N,h.push(M.x,M.y,M.z),v.set(B,S,N).normalize(),f.push(v.x,v.y,v.z),p.push(R,1-A),w.push(g++)}x.push(w)}for(let T=0;T<r;T++)for(let w=0;w<s;w++){let A=x[w][T],C=x[w+1][T],E=x[w+1][T+1],R=x[w][T+1];(e>0||w!==0)&&(u.push(A,C,R),b+=3),(t>0||w!==s-1)&&(u.push(C,E,R),b+=3)}l.addGroup(d,b,0),d+=b}function _(v){let M=g,b=new Ze,S=new D,T=0,w=v===!0?e:t,A=v===!0?1:-1;for(let E=1;E<=r;E++)h.push(0,m*A,0),f.push(0,A,0),p.push(.5,.5),g++;let C=g;for(let E=0;E<=r;E++){let P=E/r*c+a,B=Math.cos(P),N=Math.sin(P);S.x=w*N,S.y=m*A,S.z=w*B,h.push(S.x,S.y,S.z),f.push(0,A,0),b.x=B*.5+.5,b.y=N*.5*A+.5,p.push(b.x,b.y),g++}for(let E=0;E<r;E++){let R=M+E,P=C+E;v===!0?u.push(P,P+1,R):u.push(P+1,P,R),T+=3}l.addGroup(d,T,v===!0?1:2),d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ks=class n extends $s{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Dc=new D,Uc=new D,Lh=new D,Nc=new pn,ia=class extends Mt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(zs*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),f={},p=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:x,b:m,c:d}=Nc;if(x.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),d.fromBufferAttribute(a,l[2]),Nc.getNormal(Lh),h[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,h[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,h[2]=`${Math.round(d.x*r)},${Math.round(d.y*r)},${Math.round(d.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let y=0;y<3;y++){let _=(y+1)%3,v=h[y],M=h[_],b=Nc[u[y]],S=Nc[u[_]],T=`${v}_${M}`,w=`${M}_${v}`;w in f&&f[w]?(Lh.dot(f[w].normal)<=s&&(p.push(b.x,b.y,b.z),p.push(S.x,S.y,S.z)),f[w]=null):T in f||(f[T]={index0:l[y],index1:l[_],normal:Lh.clone()})}}for(let g in f)if(f[g]){let{index0:x,index1:m}=f[g];Dc.fromBufferAttribute(a,x),Uc.fromBufferAttribute(a,m),p.push(Dc.x,Dc.y,Dc.z),p.push(Uc.x,Uc.y,Uc.z)}this.setAttribute("position",new xt(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Jy(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=wm(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=ev(n,e,s,t)),n.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=t;f<r;f+=t){let p=n[f],g=n[f+1];p<a&&(a=p),g<c&&(c=g),p>u&&(u=p),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return ra(s,o,t,a,c,l,0),o}function wm(n,e,t,i,r){let s;if(r===hv(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Ap(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Ap(o/i|0,n[o],n[o+1],s);return s&&js(s,s.next)&&(oa(s),s=s.next),s}function os(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(js(t,t.next)||Ut(t.prev,t,t.next)===0)){if(oa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ra(n,e,t,i,r,s,o){if(!n)return;!o&&s&&sv(n,i,r,s);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?Ky(n,i,r,s):$y(n)){e.push(c.i,n.i,l.i),oa(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=jy(os(n),e),ra(n,e,t,i,r,s,2)):o===2&&Qy(n,e,t,i,r,s):ra(os(n),e,t,i,r,s,1);break}}}function $y(n){let e=n.prev,t=n,i=n.next;if(Ut(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(r,s,o),h=Math.min(a,c,l),f=Math.max(r,s,o),p=Math.max(a,c,l),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=p&&Ho(r,a,s,c,o,l,g.x,g.y)&&Ut(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ky(n,e,t,i){let r=n.prev,s=n,o=n.next;if(Ut(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,f=o.y,p=Math.min(a,c,l),g=Math.min(u,h,f),x=Math.max(a,c,l),m=Math.max(u,h,f),d=Hh(p,g,e,t,i),y=Hh(x,m,e,t,i),_=n.prevZ,v=n.nextZ;for(;_&&_.z>=d&&v&&v.z<=y;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&Ho(a,u,c,h,l,f,_.x,_.y)&&Ut(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&Ho(a,u,c,h,l,f,v.x,v.y)&&Ut(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=d;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&Ho(a,u,c,h,l,f,_.x,_.y)&&Ut(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&Ho(a,u,c,h,l,f,v.x,v.y)&&Ut(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function jy(n,e){let t=n;do{let i=t.prev,r=t.next.next;!js(i,r)&&Am(i,t,t.next,r)&&sa(i,r)&&sa(r,i)&&(e.push(i.i,t.i,r.i),oa(t),oa(t.next),t=n=r),t=t.next}while(t!==n);return os(t)}function Qy(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&cv(o,a)){let c=Em(o,a);o=os(o,o.next),c=os(c,c.next),ra(o,e,t,i,r,s,0),ra(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function ev(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=wm(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(av(l))}r.sort(tv);for(let s=0;s<r.length;s++)t=nv(r[s],t);return t}function tv(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function nv(n,e){let t=iv(n,e);if(!t)return e;let i=Em(t,n);return os(i,i.next),os(t,t.next)}function iv(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(js(n,t))return t;do{if(js(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Tm(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){let h=Math.abs(r-t.y)/(i-t.x);sa(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&rv(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function rv(n,e){return Ut(n.prev,n,e.prev)<0&&Ut(e.next,n,n.next)<0}function sv(n,e,t,i){let r=n;do r.z===0&&(r.z=Hh(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,ov(r)}function ov(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Hh(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function av(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Tm(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Ho(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Tm(n,e,t,i,r,s,o,a)}function cv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!lv(n,e)&&(sa(n,e)&&sa(e,n)&&uv(n,e)&&(Ut(n.prev,n,e.prev)||Ut(n,e.prev,e))||js(n,e)&&Ut(n.prev,n,n.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function js(n,e){return n.x===e.x&&n.y===e.y}function Am(n,e,t,i){let r=Bc(Ut(n,e,t)),s=Bc(Ut(n,e,i)),o=Bc(Ut(t,i,n)),a=Bc(Ut(t,i,e));return!!(r!==s&&o!==a||r===0&&Fc(n,t,e)||s===0&&Fc(n,i,e)||o===0&&Fc(t,n,i)||a===0&&Fc(t,e,i))}function Fc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Bc(n){return n>0?1:n<0?-1:0}function lv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Am(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function sa(n,e){return Ut(n.prev,n,n.next)<0?Ut(n,e,n.next)>=0&&Ut(n,n.prev,e)>=0:Ut(n,e,n.prev)<0||Ut(n,n.next,e)<0}function uv(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Em(n,e){let t=Gh(n.i,n.x,n.y),i=Gh(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Ap(n,e,t,i){let r=Gh(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function oa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Gh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hv(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var Wh=class{static triangulate(e,t,i=2){return Jy(e,t,i)}},Qs=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Ep(e),Cp(i,e);let o=e.length;t.forEach(Ep);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,Cp(i,t[c]);let a=Wh.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function Ep(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Cp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var wi=class n extends Mt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,h=e/a,f=t/c,p=[],g=[],x=[],m=[];for(let d=0;d<u;d++){let y=d*f-o;for(let _=0;_<l;_++){let v=_*h-s;g.push(v,-y,0),x.push(0,0,1),m.push(_/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<a;y++){let _=y+l*d,v=y+l*(d+1),M=y+1+l*(d+1),b=y+1+l*d;p.push(_,v,b),p.push(v,M,b)}this.setIndex(p),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var eo=class n extends Mt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new D,f=new D,p=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){let y=[],_=d/i,v=0;d===0&&o===0?v=.5/t:d===i&&c===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){let b=M/t;h.x=-e*Math.cos(r+b*s)*Math.sin(o+_*a),h.y=e*Math.cos(o+_*a),h.z=e*Math.sin(r+b*s)*Math.sin(o+_*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(b+v,1-_),y.push(l++)}u.push(y)}for(let d=0;d<i;d++)for(let y=0;y<t;y++){let _=u[d][y+1],v=u[d][y],M=u[d+1][y],b=u[d+1][y+1];(d!==0||o>0)&&p.push(_,v,b),(d!==i-1||c<Math.PI)&&p.push(v,M,b)}this.setIndex(p),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var aa=class extends rr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uf,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=_l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},to=class extends rr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=um,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},el=class extends rr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Oc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function fv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var as=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},tl=class extends as{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fh,endingEnd:Fh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bh:s=e,a=2*t-i;break;case Oh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Bh:o=e,c=2*i-t;break;case Oh:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-t)/(r-t),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-p)*m+(1.5+p)*x+.5*g,v=p*m-p*x;for(let M=0;M!==a;++M)s[M]=d*o[u+M]+y*o[l+M]+_*o[c+M]+v*o[h+M];return s}},nl=class extends as{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[l+f]*h+o[c+f]*u;return s}},il=class extends as{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ni=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Oc(t,this.TimeBufferType),this.values=Oc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Oc(e.times,Array),values:Oc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Wo:t=this.InterpolantFactoryMethodDiscrete;break;case Xc:t=this.InterpolantFactoryMethodLinear;break;case Vc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wo;case this.InterpolantFactoryMethodLinear:return Xc;case this.InterpolantFactoryMethodSmooth:return Vc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&fv(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Vc,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*i,f=h-i,p=h+i;for(let g=0;g!==i;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let p=0;p!==i;++p)t[f+p]=t[h+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Xc;var Lr=class extends ni{constructor(e,t,i){super(e,t,i)}};Lr.prototype.ValueTypeName="bool";Lr.prototype.ValueBufferType=Array;Lr.prototype.DefaultInterpolation=Wo;Lr.prototype.InterpolantFactoryMethodLinear=void 0;Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends ni{constructor(e,t,i,r){super(e,t,i,r)}};rl.prototype.ValueTypeName="color";var sl=class extends ni{constructor(e,t,i,r){super(e,t,i,r)}};sl.prototype.ValueTypeName="number";var ol=class extends as{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)En.slerpFlat(s,0,o,l-a,o,l,c);return s}},ca=class extends ni{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new ol(this.times,this.values,this.getValueSize(),e)}};ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Dr=class extends ni{constructor(e,t,i){super(e,t,i)}};Dr.prototype.ValueTypeName="string";Dr.prototype.ValueBufferType=Array;Dr.prototype.DefaultInterpolation=Wo;Dr.prototype.InterpolantFactoryMethodLinear=void 0;Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends ni{constructor(e,t,i,r){super(e,t,i,r)}};al.prototype.ValueTypeName="vector";var cl=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Cm=new cl,ll=class{constructor(e){this.manager=e!==void 0?e:Cm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var la=class extends an{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ua=class extends la{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Dh=new De,Rp=new D,Ip=new D,Xh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=Ai,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Rp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rp),Ip.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ip),t.updateMatrixWorld(),Dh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Dh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ti=class extends Ko{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qh=class extends Xh{constructor(){super(new Ti(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ha=class extends la{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new qh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ul=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var gf="\\[\\]\\.:\\/",dv=new RegExp("["+gf+"]","g"),xf="[^"+gf+"]",pv="[^"+gf.replace("\\.","")+"]",mv=/((?:WC+[\/:])*)/.source.replace("WC",xf),gv=/(WCOD+)?/.source.replace("WCOD",pv),xv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xf),yv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xf),vv=new RegExp("^"+mv+gv+xv+yv+"$"),_v=["material","materials","bones","map"],Yh=class{constructor(e,t,i){let r=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dv,"")}static parseTrackName(e){let t=vv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);_v.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=Yh;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var S1=new Float32Array(1);var Pp=new De,fa=class{constructor(e,t,i=0,r=1/0){this.ray=new Er(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Zs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Pp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pp),this}intersectObject(e,t=!0,i=[]){return Zh(e,this,i,t),i.sort(Lp),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Zh(e[r],this,i,t);return i.sort(Lp),i}};function Lp(n,e){return n.distance-e.distance}function Zh(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)Zh(s[o],e,t,!0)}}var Dp=new D,kc=new D,Bs=new D,Os=new D,Uh=new D,Mv=new D,bv=new D,Dn=class{constructor(e=new D,t=new D){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Dp.subVectors(e,this.start),kc.subVectors(this.end,this.start);let i=kc.dot(kc),s=kc.dot(Dp)/i;return t&&(s=et(s,0,1)),s}closestPointToPoint(e,t,i){let r=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=Mv,i=bv){let r=10000000000000001e-32,s,o,a=this.start,c=e.start,l=this.end,u=e.end;Bs.subVectors(l,a),Os.subVectors(u,c),Uh.subVectors(a,c);let h=Bs.dot(Bs),f=Os.dot(Os),p=Os.dot(Uh);if(h<=r&&f<=r)return t.copy(a),i.copy(c),t.sub(i),t.dot(t);if(h<=r)s=0,o=p/f,o=et(o,0,1);else{let g=Bs.dot(Uh);if(f<=r)o=0,s=et(-g/h,0,1);else{let x=Bs.dot(Os),m=h*f-x*x;m!==0?s=et((x*p-g*f)/m,0,1):s=0,o=(x*s+p)/f,o<0?(o=0,s=et(-g/h,0,1)):o>1&&(o=1,s=et((x-g)/h,0,1))}}return t.copy(a).add(Bs.multiplyScalar(s)),i.copy(c).add(Os.multiplyScalar(o)),t.sub(i),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var da=class extends Pr{constructor(e=10,t=10,i=4473924,r=8947848){i=new Fe(i),r=new Fe(r);let s=t/2,o=e/t,a=e/2,c=[],l=[];for(let f=0,p=0,g=-a;f<=t;f++,g+=o){c.push(-a,0,g,a,0,g),c.push(g,0,-a,g,0,a);let x=f===s?i:r;x.toArray(l,p),p+=3,x.toArray(l,p),p+=3,x.toArray(l,p),p+=3,x.toArray(l,p),p+=3}let u=new Mt;u.setAttribute("position",new xt(c,3)),u.setAttribute("color",new xt(l,3));let h=new Ni({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var pa=class extends Pr{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new Mt;s.setIndex(new ut(i,1)),s.setAttribute("position",new xt(r,3)),super(s,new Ni({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}};var Up=new D,zc,Nh,ma=class extends an{constructor(e=new D(0,0,1),t=new D(0,0,0),i=1,r=16776960,s=i*.2,o=s*.2){super(),this.type="ArrowHelper",zc===void 0&&(zc=new Mt,zc.setAttribute("position",new xt([0,0,0,0,1,0],3)),Nh=new Ks(.5,1,5,1),Nh.translate(0,-.5,0)),this.position.copy(t),this.line=new ta(zc,new Ni({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new pt(Nh,new Cr({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(i,s,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Up.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Up,t)}}setLength(e,t=e*.2,i=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(i,t,i),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},ga=class extends Pr{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new Mt;r.setAttribute("position",new xt(t,3)),r.setAttribute("color",new xt(i,3));let s=new Ni({vertexColors:!0,toneMapped:!1});super(r,s),this.type="AxesHelper"}setColors(e,t,i){let r=new Fe,s=this.geometry.attributes.color.array;return r.set(e),r.toArray(s,0),r.toArray(s,3),r.set(t),r.toArray(s,6),r.toArray(s,9),r.set(i),r.toArray(s,12),r.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function yf(n,e,t,i){let r=Sv(i);switch(t){case of:return n*e;case cf:return n*e/r.components*r.byteLength;case va:return n*e/r.components*r.byteLength;case lf:return n*e*2/r.components*r.byteLength;case El:return n*e*2/r.components*r.byteLength;case af:return n*e*3/r.components*r.byteLength;case Wn:return n*e*4/r.components*r.byteLength;case Cl:return n*e*4/r.components*r.byteLength;case _a:case Ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ba:case Sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Il:case Ll:return Math.max(n,16)*Math.max(e,8)/4;case Rl:case Pl:return Math.max(n,8)*Math.max(e,8)/2;case Dl:case Ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case kl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case zl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ql:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case $l:case Kl:case jl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ql:case eu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case tu:case nu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sv(n){switch(n){case Ai:case tf:return{byteLength:1,components:1};case no:case nf:case io:return{byteLength:2,components:1};case Tl:case Al:return{byteLength:2,components:4};case ar:case wl:case hi:return{byteLength:4,components:1};case rf:case sf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function jm(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function wv(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){let g=h[f],x=h[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){let x=h[p];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Tv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Av=`#ifdef USE_ALPHAHASH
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
#endif`,Ev=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Iv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pv=`#ifdef USE_AOMAP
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
#endif`,Lv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dv=`#ifdef USE_BATCHING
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
#endif`,Uv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ov=`#ifdef USE_IRIDESCENCE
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
#endif`,kv=`#ifdef USE_BUMPMAP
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
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zv=`#define PI 3.141592653589793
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
} // validated`,Jv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$v=`vec3 transformedNormal = objectNormal;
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
#endif`,Kv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t_="gl_FragColor = linearToOutputTexel( gl_FragColor );",n_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i_=`#ifdef USE_ENVMAP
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
#endif`,r_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,s_=`#ifdef USE_ENVMAP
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
#endif`,o_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a_=`#ifdef USE_ENVMAP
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
#endif`,c_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f_=`#ifdef USE_GRADIENTMAP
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
}`,d_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g_=`uniform bool receiveShadow;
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
#endif`,x_=`#ifdef USE_ENVMAP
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
#endif`,y_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,__=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b_=`PhysicalMaterial material;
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
#endif`,S_=`struct PhysicalMaterial {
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
}`,w_=`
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
#endif`,T_=`#if defined( RE_IndirectDiffuse )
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
#endif`,A_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,L_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,U_=`#if defined( USE_POINTS_UV )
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
#endif`,N_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,B_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,O_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,k_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z_=`#ifdef USE_MORPHTARGETS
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
#endif`,V_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Y_=`#ifdef USE_NORMALMAP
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
#endif`,Z_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,iM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,oM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,aM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lM=`float getShadowMask() {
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
}`,uM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hM=`#ifdef USE_SKINNING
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
#endif`,fM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dM=`#ifdef USE_SKINNING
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
#endif`,pM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yM=`#ifdef USE_TRANSMISSION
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
#endif`,vM=`#ifdef USE_TRANSMISSION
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
#endif`,_M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,TM=`uniform sampler2D t2D;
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
}`,AM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,EM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,CM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IM=`#include <common>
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
}`,PM=`#if DEPTH_PACKING == 3200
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
}`,LM=`#define DISTANCE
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
}`,DM=`#define DISTANCE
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
}`,UM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,NM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FM=`uniform float scale;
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
}`,BM=`uniform vec3 diffuse;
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
}`,OM=`#include <common>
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
}`,kM=`uniform vec3 diffuse;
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
}`,zM=`#define LAMBERT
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
}`,VM=`#define LAMBERT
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
}`,HM=`#define MATCAP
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
}`,GM=`#define MATCAP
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
}`,WM=`#define NORMAL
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
}`,XM=`#define NORMAL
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
}`,qM=`#define PHONG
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
}`,YM=`#define PHONG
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
}`,ZM=`#define STANDARD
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
}`,JM=`#define STANDARD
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
}`,$M=`#define TOON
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
}`,KM=`#define TOON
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
}`,jM=`uniform float size;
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
}`,QM=`uniform vec3 diffuse;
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
}`,eb=`#include <common>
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
}`,tb=`uniform vec3 color;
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
}`,nb=`uniform float rotation;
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
}`,ib=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:Tv,alphahash_pars_fragment:Av,alphamap_fragment:Ev,alphamap_pars_fragment:Cv,alphatest_fragment:Rv,alphatest_pars_fragment:Iv,aomap_fragment:Pv,aomap_pars_fragment:Lv,batching_pars_vertex:Dv,batching_vertex:Uv,begin_vertex:Nv,beginnormal_vertex:Fv,bsdfs:Bv,iridescence_fragment:Ov,bumpmap_pars_fragment:kv,clipping_planes_fragment:zv,clipping_planes_pars_fragment:Vv,clipping_planes_pars_vertex:Hv,clipping_planes_vertex:Gv,color_fragment:Wv,color_pars_fragment:Xv,color_pars_vertex:qv,color_vertex:Yv,common:Zv,cube_uv_reflection_fragment:Jv,defaultnormal_vertex:$v,displacementmap_pars_vertex:Kv,displacementmap_vertex:jv,emissivemap_fragment:Qv,emissivemap_pars_fragment:e_,colorspace_fragment:t_,colorspace_pars_fragment:n_,envmap_fragment:i_,envmap_common_pars_fragment:r_,envmap_pars_fragment:s_,envmap_pars_vertex:o_,envmap_physical_pars_fragment:x_,envmap_vertex:a_,fog_vertex:c_,fog_pars_vertex:l_,fog_fragment:u_,fog_pars_fragment:h_,gradientmap_pars_fragment:f_,lightmap_pars_fragment:d_,lights_lambert_fragment:p_,lights_lambert_pars_fragment:m_,lights_pars_begin:g_,lights_toon_fragment:y_,lights_toon_pars_fragment:v_,lights_phong_fragment:__,lights_phong_pars_fragment:M_,lights_physical_fragment:b_,lights_physical_pars_fragment:S_,lights_fragment_begin:w_,lights_fragment_maps:T_,lights_fragment_end:A_,logdepthbuf_fragment:E_,logdepthbuf_pars_fragment:C_,logdepthbuf_pars_vertex:R_,logdepthbuf_vertex:I_,map_fragment:P_,map_pars_fragment:L_,map_particle_fragment:D_,map_particle_pars_fragment:U_,metalnessmap_fragment:N_,metalnessmap_pars_fragment:F_,morphinstance_vertex:B_,morphcolor_vertex:O_,morphnormal_vertex:k_,morphtarget_pars_vertex:z_,morphtarget_vertex:V_,normal_fragment_begin:H_,normal_fragment_maps:G_,normal_pars_fragment:W_,normal_pars_vertex:X_,normal_vertex:q_,normalmap_pars_fragment:Y_,clearcoat_normal_fragment_begin:Z_,clearcoat_normal_fragment_maps:J_,clearcoat_pars_fragment:$_,iridescence_pars_fragment:K_,opaque_fragment:j_,packing:Q_,premultiplied_alpha_fragment:eM,project_vertex:tM,dithering_fragment:nM,dithering_pars_fragment:iM,roughnessmap_fragment:rM,roughnessmap_pars_fragment:sM,shadowmap_pars_fragment:oM,shadowmap_pars_vertex:aM,shadowmap_vertex:cM,shadowmask_pars_fragment:lM,skinbase_vertex:uM,skinning_pars_vertex:hM,skinning_vertex:fM,skinnormal_vertex:dM,specularmap_fragment:pM,specularmap_pars_fragment:mM,tonemapping_fragment:gM,tonemapping_pars_fragment:xM,transmission_fragment:yM,transmission_pars_fragment:vM,uv_pars_fragment:_M,uv_pars_vertex:MM,uv_vertex:bM,worldpos_vertex:SM,background_vert:wM,background_frag:TM,backgroundCube_vert:AM,backgroundCube_frag:EM,cube_vert:CM,cube_frag:RM,depth_vert:IM,depth_frag:PM,distanceRGBA_vert:LM,distanceRGBA_frag:DM,equirect_vert:UM,equirect_frag:NM,linedashed_vert:FM,linedashed_frag:BM,meshbasic_vert:OM,meshbasic_frag:kM,meshlambert_vert:zM,meshlambert_frag:VM,meshmatcap_vert:HM,meshmatcap_frag:GM,meshnormal_vert:WM,meshnormal_frag:XM,meshphong_vert:qM,meshphong_frag:YM,meshphysical_vert:ZM,meshphysical_frag:JM,meshtoon_vert:$M,meshtoon_frag:KM,points_vert:jM,points_frag:QM,shadow_vert:eb,shadow_frag:tb,sprite_vert:nb,sprite_frag:ib},ye={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Bi={basic:{uniforms:Cn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Cn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Fe(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Cn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Cn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Cn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Fe(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Cn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Cn([ye.points,ye.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Cn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Cn([ye.common,ye.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Cn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Cn([ye.sprite,ye.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:Cn([ye.common,ye.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:Cn([ye.lights,ye.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Bi.physical={uniforms:Cn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var iu={r:0,b:0,g:0},hs=new ti,rb=new De;function sb(n,e,t,i,r,s,o){let a=new Fe(0),c=s===!0?0:1,l,u,h=null,f=0,p=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function x(_){let v=!1,M=g(_);M===null?d(a,c):M&&M.isColor&&(d(M,1),v=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,v){let M=g(v);M&&(M.isCubeTexture||M.mapping===xa)?(u===void 0&&(u=new pt(new Rr(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:us(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),hs.copy(v.backgroundRotation),hs.x*=-1,hs.y*=-1,hs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(rb.makeRotationFromEuler(hs)),u.material.toneMapped=ot.getTransfer(M.colorSpace)!==vt,(h!==M||f!==M.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=M,f=M.version,p=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new pt(new wi(2,2),new mn({name:"BackgroundMaterial",uniforms:us(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ot.getTransfer(M.colorSpace)!==vt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,p=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function d(_,v){_.getRGB(iu,mf(n)),i.buffers.color.setClear(iu.r,iu.g,iu.b,v,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),c=v,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,d(a,c)},render:x,addToRenderList:m,dispose:y}}function ob(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(A,C,E,R,P){let B=!1,N=h(R,E,C);s!==N&&(s=N,l(s.object)),B=p(A,R,E,P),B&&g(A,R,E,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(A,C,E,R),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return n.createVertexArray()}function l(A){return n.bindVertexArray(A)}function u(A){return n.deleteVertexArray(A)}function h(A,C,E){let R=E.wireframe===!0,P=i[A.id];P===void 0&&(P={},i[A.id]=P);let B=P[C.id];B===void 0&&(B={},P[C.id]=B);let N=B[R];return N===void 0&&(N=f(c()),B[R]=N),N}function f(A){let C=[],E=[],R=[];for(let P=0;P<t;P++)C[P]=0,E[P]=0,R[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:E,attributeDivisors:R,object:A,attributes:{},index:null}}function p(A,C,E,R){let P=s.attributes,B=C.attributes,N=0,X=E.getAttributes();for(let k in X)if(X[k].location>=0){let ne=P[k],z=B[k];if(z===void 0&&(k==="instanceMatrix"&&A.instanceMatrix&&(z=A.instanceMatrix),k==="instanceColor"&&A.instanceColor&&(z=A.instanceColor)),ne===void 0||ne.attribute!==z||z&&ne.data!==z.data)return!0;N++}return s.attributesNum!==N||s.index!==R}function g(A,C,E,R){let P={},B=C.attributes,N=0,X=E.getAttributes();for(let k in X)if(X[k].location>=0){let ne=B[k];ne===void 0&&(k==="instanceMatrix"&&A.instanceMatrix&&(ne=A.instanceMatrix),k==="instanceColor"&&A.instanceColor&&(ne=A.instanceColor));let z={};z.attribute=ne,ne&&ne.data&&(z.data=ne.data),P[k]=z,N++}s.attributes=P,s.attributesNum=N,s.index=R}function x(){let A=s.newAttributes;for(let C=0,E=A.length;C<E;C++)A[C]=0}function m(A){d(A,0)}function d(A,C){let E=s.newAttributes,R=s.enabledAttributes,P=s.attributeDivisors;E[A]=1,R[A]===0&&(n.enableVertexAttribArray(A),R[A]=1),P[A]!==C&&(n.vertexAttribDivisor(A,C),P[A]=C)}function y(){let A=s.newAttributes,C=s.enabledAttributes;for(let E=0,R=C.length;E<R;E++)C[E]!==A[E]&&(n.disableVertexAttribArray(E),C[E]=0)}function _(A,C,E,R,P,B,N){N===!0?n.vertexAttribIPointer(A,C,E,P,B):n.vertexAttribPointer(A,C,E,R,P,B)}function v(A,C,E,R){x();let P=R.attributes,B=E.getAttributes(),N=C.defaultAttributeValues;for(let X in B){let k=B[X];if(k.location>=0){let J=P[X];if(J===void 0&&(X==="instanceMatrix"&&A.instanceMatrix&&(J=A.instanceMatrix),X==="instanceColor"&&A.instanceColor&&(J=A.instanceColor)),J!==void 0){let ne=J.normalized,z=J.itemSize,ee=e.get(J);if(ee===void 0)continue;let fe=ee.buffer,me=ee.type,re=ee.bytesPerElement,G=me===n.INT||me===n.UNSIGNED_INT||J.gpuType===wl;if(J.isInterleavedBufferAttribute){let H=J.data,$=H.stride,K=J.offset;if(H.isInstancedInterleavedBuffer){for(let oe=0;oe<k.locationSize;oe++)d(k.location+oe,H.meshPerAttribute);A.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let oe=0;oe<k.locationSize;oe++)m(k.location+oe);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let oe=0;oe<k.locationSize;oe++)_(k.location+oe,z/k.locationSize,me,ne,$*re,(K+z/k.locationSize*oe)*re,G)}else{if(J.isInstancedBufferAttribute){for(let H=0;H<k.locationSize;H++)d(k.location+H,J.meshPerAttribute);A.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let H=0;H<k.locationSize;H++)m(k.location+H);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let H=0;H<k.locationSize;H++)_(k.location+H,z/k.locationSize,me,ne,z*re,z/k.locationSize*H*re,G)}}else if(N!==void 0){let ne=N[X];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(k.location,ne);break;case 3:n.vertexAttrib3fv(k.location,ne);break;case 4:n.vertexAttrib4fv(k.location,ne);break;default:n.vertexAttrib1fv(k.location,ne)}}}}y()}function M(){T();for(let A in i){let C=i[A];for(let E in C){let R=C[E];for(let P in R)u(R[P].object),delete R[P];delete C[E]}delete i[A]}}function b(A){if(i[A.id]===void 0)return;let C=i[A.id];for(let E in C){let R=C[E];for(let P in R)u(R[P].object),delete R[P];delete C[E]}delete i[A.id]}function S(A){for(let C in i){let E=i[C];if(E[A.id]===void 0)continue;let R=E[A.id];for(let P in R)u(R[P].object),delete R[P];delete E[A.id]}}function T(){w(),o=!0,s!==r&&(s=r,l(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function ab(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,i,1)}function c(l,u,h,f){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function cb(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(S){return!(S!==Wn&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let T=S===io&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Ai&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==hi&&!T)}function c(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:M,maxSamples:b}}function lb(n){let e=this,t=null,i=0,r=!1,s=!1,o=new dn,a=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||i!==0||r;return r=f,i=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,d=n.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{let y=s?0:i,_=y*4,v=d.clippingState||null;c.value=v,v=u(g,f,_,p);for(let M=0;M!==_;++M)v[M]=t[M];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,p,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let d=p+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,v=p;_!==x;++_,v+=4)o.copy(h[_]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function ub(n){let e=new WeakMap;function t(o,a){return a===Ml?o.mapping=cs:a===bl&&(o.mapping=ls),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ml||a===bl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new $c(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var co=4,Rm=[.125,.215,.35,.446,.526,.582],ps=20,vf=new Ti,Im=new Fe,_f=null,Mf=0,bf=0,Sf=!1,ds=(1+Math.sqrt(5))/2,ao=1/ds,Pm=[new D(-ds,ao,0),new D(ds,ao,0),new D(-ao,0,ds),new D(ao,0,ds),new D(0,ds,-ao),new D(0,ds,ao),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],hb=new D,ou=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=hb}=s;_f=this._renderer.getRenderTarget(),Mf=this._renderer.getActiveCubeFace(),bf=this._renderer.getActiveMipmapLevel(),Sf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Um(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_f,Mf,bf),this._renderer.xr.enabled=Sf,e.scissorTest=!1,ru(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cs||e.mapping===ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_f=this._renderer.getRenderTarget(),Mf=this._renderer.getActiveCubeFace(),bf=this._renderer.getActiveMipmapLevel(),Sf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:bi,minFilter:bi,generateMipmaps:!1,type:io,format:Wn,colorSpace:rs,depthBuffer:!1},r=Lm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lm(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fb(s)),this._blurMaterial=db(s,e,t)}return r}_compileMaterial(e){let t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,vf)}_sceneToCubeUV(e,t,i,r,s){let c=new fn(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(Im),h.toneMapping=or,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let x=new Cr({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),m=new pt(new Rr,x),d=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,d=!0):(x.color.copy(Im),d=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[_],s.y,s.z)):v===1?(c.up.set(0,0,l[_]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[_],s.z)):(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[_]));let M=this._cubeSize;ru(r,v*M,_>2?M:0,M,M),h.setRenderTarget(r),d&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=f,e.background=y}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===cs||e.mapping===ls;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Um()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dm());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new pt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;ru(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,vf)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Pm[(r-s-1)%Pm.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new pt(this._lodPlanes[r],l),f=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*ps-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):ps;m>ps&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ps}`);let d=[],y=0;for(let S=0;S<ps;++S){let T=S/x,w=Math.exp(-T*T/2);d.push(w),S===0?y+=w:S<m&&(y+=2*w)}for(let S=0;S<d.length;S++)d[S]=d[S]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-i;let v=this._sizeLods[r],M=3*v*(r>_-co?r-_+co:0),b=4*(this._cubeSize-v);ru(t,M,b,3*v,2*v),c.setRenderTarget(t),c.render(h,vf)}};function fb(n){let e=[],t=[],i=[],r=n,s=n-co+1+Rm.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-co?c=Rm[o-n+co-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,x=3,m=2,d=1,y=new Float32Array(x*g*p),_=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let b=0;b<p;b++){let S=b%3*2/3-1,T=b>2?0:-1,w=[S,T,0,S+2/3,T,0,S+2/3,T+1,0,S,T,0,S+2/3,T+1,0,S,T+1,0];y.set(w,x*g*b),_.set(f,m*g*b);let A=[b,b,b,b,b,b];v.set(A,d*g*b)}let M=new Mt;M.setAttribute("position",new ut(y,x)),M.setAttribute("uv",new ut(_,m)),M.setAttribute("faceIndex",new ut(v,d)),e.push(M),r>co&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Lm(n,e,t){let i=new fi(n,e,t);return i.texture.mapping=xa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ru(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function db(n,e,t){let i=new Float32Array(ps),r=new D(0,1,0);return new mn({name:"SphericalGaussianBlur",defines:{n:ps,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Df(),fragmentShader:`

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
		`,blending:sr,depthTest:!1,depthWrite:!1})}function Dm(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Df(),fragmentShader:`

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
		`,blending:sr,depthTest:!1,depthWrite:!1})}function Um(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Df(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:sr,depthTest:!1,depthWrite:!1})}function Df(){return`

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
	`}function pb(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ml||c===bl,u=c===cs||c===ls;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new ou(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new ou(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function mb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&qs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function gb(n,e,t,i){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let p=s.get(f);p&&(e.remove(p),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let p in f)e.update(f[p],n.ARRAY_BUFFER)}function l(h){let f=[],p=h.index,g=h.attributes.position,x=0;if(p!==null){let y=p.array;x=p.version;for(let _=0,v=y.length;_<v;_+=3){let M=y[_+0],b=y[_+1],S=y[_+2];f.push(M,b,b,S,S,M)}}else if(g!==void 0){let y=g.array;x=g.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let M=_+0,b=_+1,S=_+2;f.push(M,b,b,S,S,M)}}else return;let m=new(pf(f)?$o:Jo)(f,1);m.version=x;let d=s.get(h);d&&e.remove(d),s.set(h,m)}function u(h){let f=s.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function xb(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,p){n.drawElements(i,p,s,f*o),t.update(p,i,1)}function l(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,f*o,g),t.update(p,i,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,i,1)}function h(f,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/o,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,f,0,x,0,g);let d=0;for(let y=0;y<g;y++)d+=p[y]*x[y];t.update(d,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function yb(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function vb(n,e,t){let i=new WeakMap,r=new Rt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let w=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,M=1;v>e.maxTextureSize&&(M=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*M*4*h),S=new Zo(b,v,M,h);S.type=hi,S.needsUpdate=!0;let T=_*4;for(let A=0;A<h;A++){let C=m[A],E=d[A],R=y[A],P=v*M*4*A;for(let B=0;B<C.count;B++){let N=B*T;p===!0&&(r.fromBufferAttribute(C,B),b[P+N+0]=r.x,b[P+N+1]=r.y,b[P+N+2]=r.z,b[P+N+3]=0),g===!0&&(r.fromBufferAttribute(E,B),b[P+N+4]=r.x,b[P+N+5]=r.y,b[P+N+6]=r.z,b[P+N+7]=0),x===!0&&(r.fromBufferAttribute(R,B),b[P+N+8]=r.x,b[P+N+9]=r.y,b[P+N+10]=r.z,b[P+N+11]=R.itemSize===4?r.w:1)}}f={count:h,texture:S,size:new Ze(v,M)},i.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function _b(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var Qm=new $t,Nm=new ss(1,1),eg=new Zo,tg=new Zc,ng=new jo,Fm=[],Bm=[],Om=new Float32Array(16),km=new Float32Array(9),zm=new Float32Array(4);function ho(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Fm[r];if(s===void 0&&(s=new Float32Array(r),Fm[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function cu(n,e){let t=Bm[e];t===void 0&&(t=new Int32Array(e),Bm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Mb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function bb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function Sb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function wb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function Tb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;zm.set(i),n.uniformMatrix2fv(this.addr,!1,zm),en(t,i)}}function Ab(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;km.set(i),n.uniformMatrix3fv(this.addr,!1,km),en(t,i)}}function Eb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Om.set(i),n.uniformMatrix4fv(this.addr,!1,Om),en(t,i)}}function Cb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Rb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function Ib(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function Pb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function Lb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Db(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function Ub(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function Nb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function Fb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Nm.compareFunction=hf,s=Nm):s=Qm,t.setTexture2D(e||s,r)}function Bb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||tg,r)}function Ob(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||ng,r)}function kb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||eg,r)}function zb(n){switch(n){case 5126:return Mb;case 35664:return bb;case 35665:return Sb;case 35666:return wb;case 35674:return Tb;case 35675:return Ab;case 35676:return Eb;case 5124:case 35670:return Cb;case 35667:case 35671:return Rb;case 35668:case 35672:return Ib;case 35669:case 35673:return Pb;case 5125:return Lb;case 36294:return Db;case 36295:return Ub;case 36296:return Nb;case 35678:case 36198:case 36298:case 36306:case 35682:return Fb;case 35679:case 36299:case 36307:return Bb;case 35680:case 36300:case 36308:case 36293:return Ob;case 36289:case 36303:case 36311:case 36292:return kb}}function Vb(n,e){n.uniform1fv(this.addr,e)}function Hb(n,e){let t=ho(e,this.size,2);n.uniform2fv(this.addr,t)}function Gb(n,e){let t=ho(e,this.size,3);n.uniform3fv(this.addr,t)}function Wb(n,e){let t=ho(e,this.size,4);n.uniform4fv(this.addr,t)}function Xb(n,e){let t=ho(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function qb(n,e){let t=ho(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Yb(n,e){let t=ho(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Zb(n,e){n.uniform1iv(this.addr,e)}function Jb(n,e){n.uniform2iv(this.addr,e)}function $b(n,e){n.uniform3iv(this.addr,e)}function Kb(n,e){n.uniform4iv(this.addr,e)}function jb(n,e){n.uniform1uiv(this.addr,e)}function Qb(n,e){n.uniform2uiv(this.addr,e)}function eS(n,e){n.uniform3uiv(this.addr,e)}function tS(n,e){n.uniform4uiv(this.addr,e)}function nS(n,e,t){let i=this.cache,r=e.length,s=cu(t,r);Qt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Qm,s[o])}function iS(n,e,t){let i=this.cache,r=e.length,s=cu(t,r);Qt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||tg,s[o])}function rS(n,e,t){let i=this.cache,r=e.length,s=cu(t,r);Qt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||ng,s[o])}function sS(n,e,t){let i=this.cache,r=e.length,s=cu(t,r);Qt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||eg,s[o])}function oS(n){switch(n){case 5126:return Vb;case 35664:return Hb;case 35665:return Gb;case 35666:return Wb;case 35674:return Xb;case 35675:return qb;case 35676:return Yb;case 5124:case 35670:return Zb;case 35667:case 35671:return Jb;case 35668:case 35672:return $b;case 35669:case 35673:return Kb;case 5125:return jb;case 36294:return Qb;case 36295:return eS;case 36296:return tS;case 35678:case 36198:case 36298:case 36306:case 35682:return nS;case 35679:case 36299:case 36307:return iS;case 35680:case 36300:case 36308:case 36293:return rS;case 36289:case 36303:case 36311:case 36292:return sS}}var Tf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=zb(t.type)}},Af=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=oS(t.type)}},Ef=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},wf=/(\w+)(\])?(\[|\.)?/g;function Vm(n,e){n.seq.push(e),n.map[e.id]=e}function aS(n,e,t){let i=n.name,r=i.length;for(wf.lastIndex=0;;){let s=wf.exec(i),o=wf.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Vm(t,l===void 0?new Tf(a,n,e):new Af(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Ef(a),Vm(t,h)),t=h}}}var lo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);aS(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Hm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var cS=37297,lS=0;function uS(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Gm=new tt;function hS(n){ot._getMatrix(Gm,ot.workingColorSpace,n);let e=`mat3( ${Gm.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case Xo:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Wm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+uS(n.getShaderSource(e),a)}else return s}function fS(n,e){let t=hS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function dS(n,e){let t;switch(e){case nm:t="Linear";break;case im:t="Reinhard";break;case rm:t="Cineon";break;case sm:t="ACESFilmic";break;case am:t="AgX";break;case cm:t="Neutral";break;case om:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var su=new D;function pS(){ot.getLuminanceCoefficients(su);let n=su.x.toFixed(4),e=su.y.toFixed(4),t=su.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wa).join(`
`)}function gS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function xS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function wa(n){return n!==""}function Xm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cf(n){return n.replace(yS,_S)}var vS=new Map;function _S(n,e){let t=rt[e];if(t===void 0){let i=vS.get(e);if(i!==void 0)t=rt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Cf(t)}var MS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ym(n){return n.replace(MS,bS)}function bS(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Zm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function SS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===$h?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Bp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Fi&&(e="SHADOWMAP_TYPE_VSM"),e}function wS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case cs:case ls:e="ENVMAP_TYPE_CUBE";break;case xa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function TS(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ls:e="ENVMAP_MODE_REFRACTION";break}return e}function AS(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case _l:e="ENVMAP_BLENDING_MULTIPLY";break;case em:e="ENVMAP_BLENDING_MIX";break;case tm:e="ENVMAP_BLENDING_ADD";break}return e}function ES(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function CS(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=SS(t),l=wS(t),u=TS(t),h=AS(t),f=ES(t),p=mS(t),g=gS(s),x=r.createProgram(),m,d,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(wa).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(wa).join(`
`),d.length>0&&(d+=`
`)):(m=[Zm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wa).join(`
`),d=[Zm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==or?"#define TONE_MAPPING":"",t.toneMapping!==or?rt.tonemapping_pars_fragment:"",t.toneMapping!==or?dS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,fS("linearToOutputTexel",t.outputColorSpace),pS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wa).join(`
`)),o=Cf(o),o=Xm(o,t),o=qm(o,t),a=Cf(a),a=Xm(a,t),a=qm(a,t),o=Ym(o),a=Ym(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===ff?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ff?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=y+m+o,v=y+d+a,M=Hm(r,r.VERTEX_SHADER,_),b=Hm(r,r.FRAGMENT_SHADER,v);r.attachShader(x,M),r.attachShader(x,b),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function S(C){if(n.debug.checkShaderErrors){let E=r.getProgramInfoLog(x)||"",R=r.getShaderInfoLog(M)||"",P=r.getShaderInfoLog(b)||"",B=E.trim(),N=R.trim(),X=P.trim(),k=!0,J=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,M,b);else{let ne=Wm(r,M,"vertex"),z=Wm(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+ne+`
`+z)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(N===""||X==="")&&(J=!1);J&&(C.diagnostics={runnable:k,programLog:B,vertexShader:{log:N,prefix:m},fragmentShader:{log:X,prefix:d}})}r.deleteShader(M),r.deleteShader(b),T=new lo(r,x),w=xS(r,x)}let T;this.getUniforms=function(){return T===void 0&&S(this),T};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=r.getProgramParameter(x,cS)),A},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lS++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=b,this}var RS=0,Rf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new If(e),t.set(e,i)),i}},If=class{constructor(e){this.id=RS++,this.code=e,this.usedTimes=0}};function IS(n,e,t,i,r,s,o){let a=new Zs,c=new Rf,l=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,A,C,E,R){let P=E.fog,B=R.geometry,N=w.isMeshStandardMaterial?E.environment:null,X=(w.isMeshStandardMaterial?t:e).get(w.envMap||N),k=X&&X.mapping===xa?X.image.height:null,J=g[w.type];w.precision!==null&&(p=r.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let ne=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,z=ne!==void 0?ne.length:0,ee=0;B.morphAttributes.position!==void 0&&(ee=1),B.morphAttributes.normal!==void 0&&(ee=2),B.morphAttributes.color!==void 0&&(ee=3);let fe,me,re,G;if(J){let gt=Bi[J];fe=gt.vertexShader,me=gt.fragmentShader}else fe=w.vertexShader,me=w.fragmentShader,c.update(w),re=c.getVertexShaderID(w),G=c.getFragmentShaderID(w);let H=n.getRenderTarget(),$=n.state.buffers.depth.getReversed(),K=R.isInstancedMesh===!0,oe=R.isBatchedMesh===!0,Ue=!!w.map,it=!!w.matcap,F=!!X,We=!!w.aoMap,Re=!!w.lightMap,be=!!w.bumpMap,xe=!!w.normalMap,Qe=!!w.displacementMap,we=!!w.emissiveMap,Ge=!!w.metalnessMap,lt=!!w.roughnessMap,Tt=w.anisotropy>0,U=w.clearcoat>0,I=w.dispersion>0,q=w.iridescence>0,Q=w.sheen>0,ie=w.transmission>0,j=Tt&&!!w.anisotropyMap,ke=U&&!!w.clearcoatMap,pe=U&&!!w.clearcoatNormalMap,Ne=U&&!!w.clearcoatRoughnessMap,Be=q&&!!w.iridescenceMap,ue=q&&!!w.iridescenceThicknessMap,Me=Q&&!!w.sheenColorMap,Ye=Q&&!!w.sheenRoughnessMap,Oe=!!w.specularMap,ve=!!w.specularColorMap,nt=!!w.specularIntensityMap,O=ie&&!!w.transmissionMap,he=ie&&!!w.thicknessMap,ge=!!w.gradientMap,Ee=!!w.alphaMap,ce=w.alphaTest>0,te=!!w.alphaHash,Pe=!!w.extensions,je=or;w.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(je=n.toneMapping);let At={shaderID:J,shaderType:w.type,shaderName:w.name,vertexShader:fe,fragmentShader:me,defines:w.defines,customVertexShaderID:re,customFragmentShaderID:G,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:oe,batchingColor:oe&&R._colorsTexture!==null,instancing:K,instancingColor:K&&R.instanceColor!==null,instancingMorph:K&&R.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:H===null?n.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:rs,alphaToCoverage:!!w.alphaToCoverage,map:Ue,matcap:it,envMap:F,envMapMode:F&&X.mapping,envMapCubeUVHeight:k,aoMap:We,lightMap:Re,bumpMap:be,normalMap:xe,displacementMap:f&&Qe,emissiveMap:we,normalMapObjectSpace:xe&&w.normalMapType===fm,normalMapTangentSpace:xe&&w.normalMapType===uf,metalnessMap:Ge,roughnessMap:lt,anisotropy:Tt,anisotropyMap:j,clearcoat:U,clearcoatMap:ke,clearcoatNormalMap:pe,clearcoatRoughnessMap:Ne,dispersion:I,iridescence:q,iridescenceMap:Be,iridescenceThicknessMap:ue,sheen:Q,sheenColorMap:Me,sheenRoughnessMap:Ye,specularMap:Oe,specularColorMap:ve,specularIntensityMap:nt,transmission:ie,transmissionMap:O,thicknessMap:he,gradientMap:ge,opaque:w.transparent===!1&&w.blending===ns&&w.alphaToCoverage===!1,alphaMap:Ee,alphaTest:ce,alphaHash:te,combine:w.combine,mapUv:Ue&&x(w.map.channel),aoMapUv:We&&x(w.aoMap.channel),lightMapUv:Re&&x(w.lightMap.channel),bumpMapUv:be&&x(w.bumpMap.channel),normalMapUv:xe&&x(w.normalMap.channel),displacementMapUv:Qe&&x(w.displacementMap.channel),emissiveMapUv:we&&x(w.emissiveMap.channel),metalnessMapUv:Ge&&x(w.metalnessMap.channel),roughnessMapUv:lt&&x(w.roughnessMap.channel),anisotropyMapUv:j&&x(w.anisotropyMap.channel),clearcoatMapUv:ke&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:pe&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&x(w.sheenRoughnessMap.channel),specularMapUv:Oe&&x(w.specularMap.channel),specularColorMapUv:ve&&x(w.specularColorMap.channel),specularIntensityMapUv:nt&&x(w.specularIntensityMap.channel),transmissionMapUv:O&&x(w.transmissionMap.channel),thicknessMapUv:he&&x(w.thicknessMap.channel),alphaMapUv:Ee&&x(w.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(xe||Tt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!B.attributes.uv&&(Ue||Ee),fog:!!P,useFog:w.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:$,skinning:R.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:ee,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:je,decodeVideoTexture:Ue&&w.map.isVideoTexture===!0&&ot.getTransfer(w.map.colorSpace)===vt,decodeVideoTextureEmissive:we&&w.emissiveMap.isVideoTexture===!0&&ot.getTransfer(w.emissiveMap.colorSpace)===vt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ot,flipSided:w.side===gn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Pe&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&w.extensions.multiDraw===!0||oe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function d(w){let A=[];if(w.shaderID?A.push(w.shaderID):(A.push(w.customVertexShaderID),A.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)A.push(C),A.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(y(A,w),_(A,w),A.push(n.outputColorSpace)),A.push(w.customProgramCacheKey),A.join()}function y(w,A){w.push(A.precision),w.push(A.outputColorSpace),w.push(A.envMapMode),w.push(A.envMapCubeUVHeight),w.push(A.mapUv),w.push(A.alphaMapUv),w.push(A.lightMapUv),w.push(A.aoMapUv),w.push(A.bumpMapUv),w.push(A.normalMapUv),w.push(A.displacementMapUv),w.push(A.emissiveMapUv),w.push(A.metalnessMapUv),w.push(A.roughnessMapUv),w.push(A.anisotropyMapUv),w.push(A.clearcoatMapUv),w.push(A.clearcoatNormalMapUv),w.push(A.clearcoatRoughnessMapUv),w.push(A.iridescenceMapUv),w.push(A.iridescenceThicknessMapUv),w.push(A.sheenColorMapUv),w.push(A.sheenRoughnessMapUv),w.push(A.specularMapUv),w.push(A.specularColorMapUv),w.push(A.specularIntensityMapUv),w.push(A.transmissionMapUv),w.push(A.thicknessMapUv),w.push(A.combine),w.push(A.fogExp2),w.push(A.sizeAttenuation),w.push(A.morphTargetsCount),w.push(A.morphAttributeCount),w.push(A.numDirLights),w.push(A.numPointLights),w.push(A.numSpotLights),w.push(A.numSpotLightMaps),w.push(A.numHemiLights),w.push(A.numRectAreaLights),w.push(A.numDirLightShadows),w.push(A.numPointLightShadows),w.push(A.numSpotLightShadows),w.push(A.numSpotLightShadowsWithMaps),w.push(A.numLightProbes),w.push(A.shadowMapType),w.push(A.toneMapping),w.push(A.numClippingPlanes),w.push(A.numClipIntersection),w.push(A.depthPacking)}function _(w,A){a.disableAll(),A.supportsVertexTextures&&a.enable(0),A.instancing&&a.enable(1),A.instancingColor&&a.enable(2),A.instancingMorph&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),A.dispersion&&a.enable(20),A.batchingColor&&a.enable(21),A.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let A=g[w.type],C;if(A){let E=Bi[A];C=Sm.clone(E.uniforms)}else C=w.uniforms;return C}function M(w,A){let C;for(let E=0,R=u.length;E<R;E++){let P=u[E];if(P.cacheKey===A){C=P,++C.usedTimes;break}}return C===void 0&&(C=new CS(n,A,w,s),u.push(C)),C}function b(w){if(--w.usedTimes===0){let A=u.indexOf(w);u[A]=u[u.length-1],u.pop(),w.destroy()}}function S(w){c.remove(w)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:M,releaseProgram:b,releaseShaderCache:S,programs:u,dispose:T}}function PS(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function LS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Jm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function $m(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,f,p,g,x,m){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},n[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=x,d.group=m),e++,d}function a(h,f,p,g,x,m){let d=o(h,f,p,g,x,m);p.transmission>0?i.push(d):p.transparent===!0?r.push(d):t.push(d)}function c(h,f,p,g,x,m){let d=o(h,f,p,g,x,m);p.transmission>0?i.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function l(h,f){t.length>1&&t.sort(h||LS),i.length>1&&i.sort(f||Jm),r.length>1&&r.sort(f||Jm)}function u(){for(let h=e,f=n.length;h<f;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function DS(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new $m,n.set(i,[o])):r>=s.length?(o=new $m,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function US(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Fe};break;case"SpotLight":t={position:new D,direction:new D,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function NS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var FS=0;function BS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function OS(n){let e=new US,t=NS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);let r=new D,s=new De,o=new De;function a(l){let u=0,h=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,y=0,_=0,v=0,M=0,b=0,S=0;l.sort(BS);for(let w=0,A=l.length;w<A;w++){let C=l[w],E=C.color,R=C.intensity,P=C.distance,B=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=E.r*R,h+=E.g*R,f+=E.b*R;else if(C.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(C.sh.coefficients[N],R);S++}else if(C.isDirectionalLight){let N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let X=C.shadow,k=t.get(C);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,i.directionalShadow[p]=k,i.directionalShadowMap[p]=B,i.directionalShadowMatrix[p]=C.shadow.matrix,y++}i.directional[p]=N,p++}else if(C.isSpotLight){let N=e.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(E).multiplyScalar(R),N.distance=P,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,i.spot[x]=N;let X=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,X.updateMatrices(C),C.castShadow&&b++),i.spotLightMatrix[x]=X.matrix,C.castShadow){let k=t.get(C);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,i.spotShadow[x]=k,i.spotShadowMap[x]=B,v++}x++}else if(C.isRectAreaLight){let N=e.get(C);N.color.copy(E).multiplyScalar(R),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=N,m++}else if(C.isPointLight){let N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){let X=C.shadow,k=t.get(C);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,k.shadowCameraNear=X.camera.near,k.shadowCameraFar=X.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=C.shadow.matrix,_++}i.point[g]=N,g++}else if(C.isHemisphereLight){let N=e.get(C);N.skyColor.copy(C.color).multiplyScalar(R),N.groundColor.copy(C.groundColor).multiplyScalar(R),i.hemi[d]=N,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let T=i.hash;(T.directionalLength!==p||T.pointLength!==g||T.spotLength!==x||T.rectAreaLength!==m||T.hemiLength!==d||T.numDirectionalShadows!==y||T.numPointShadows!==_||T.numSpotShadows!==v||T.numSpotMaps!==M||T.numLightProbes!==S)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+M-b,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=S,T.directionalLength=p,T.pointLength=g,T.spotLength=x,T.rectAreaLength=m,T.hemiLength=d,T.numDirectionalShadows=y,T.numPointShadows=_,T.numSpotShadows=v,T.numSpotMaps=M,T.numLightProbes=S,i.version=FS++)}function c(l,u){let h=0,f=0,p=0,g=0,x=0,m=u.matrixWorldInverse;for(let d=0,y=l.length;d<y;d++){let _=l[d];if(_.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),h++}else if(_.isSpotLight){let v=i.spot[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(_.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function Km(n){let e=new OS(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function kS(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Km(n),e.set(r,[a])):s>=o.length?(a=new Km(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var zS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VS=`uniform sampler2D shadow_pass;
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
}`;function HS(n,e,t){let i=new Ir,r=new Ze,s=new Ze,o=new Rt,a=new to({depthPacking:hm}),c=new el,l={},u=t.maxTextureSize,h={[Hn]:gn,[gn]:Hn,[Ot]:Ot},f=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:zS,fragmentShader:VS}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Mt;g.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new pt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$h;let d=this.type;this.render=function(b,S,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let w=n.getRenderTarget(),A=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),E=n.state;E.setBlending(sr),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let R=d!==Fi&&this.type===Fi,P=d===Fi&&this.type!==Fi;for(let B=0,N=b.length;B<N;B++){let X=b[B],k=X.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let J=k.getFrameExtents();if(r.multiply(J),s.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/J.x),r.x=s.x*J.x,k.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/J.y),r.y=s.y*J.y,k.mapSize.y=s.y)),k.map===null||R===!0||P===!0){let z=this.type!==Fi?{minFilter:Gn,magFilter:Gn}:{};k.map!==null&&k.map.dispose(),k.map=new fi(r.x,r.y,z),k.map.texture.name=X.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let ne=k.getViewportCount();for(let z=0;z<ne;z++){let ee=k.getViewport(z);o.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),E.viewport(o),k.updateMatrices(X,z),i=k.getFrustum(),v(S,T,k.camera,X,this.type)}k.isPointLightShadow!==!0&&this.type===Fi&&y(k,T),k.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(w,A,C)};function y(b,S){let T=e.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new fi(r.x,r.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(S,null,T,f,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(S,null,T,p,x,null)}function _(b,S,T,w){let A=null,C=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)A=C;else if(A=T.isPointLight===!0?c:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let E=A.uuid,R=S.uuid,P=l[E];P===void 0&&(P={},l[E]=P);let B=P[R];B===void 0&&(B=A.clone(),P[R]=B,S.addEventListener("dispose",M)),A=B}if(A.visible=S.visible,A.wireframe=S.wireframe,w===Fi?A.side=S.shadowSide!==null?S.shadowSide:S.side:A.side=S.shadowSide!==null?S.shadowSide:h[S.side],A.alphaMap=S.alphaMap,A.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,A.map=S.map,A.clipShadows=S.clipShadows,A.clippingPlanes=S.clippingPlanes,A.clipIntersection=S.clipIntersection,A.displacementMap=S.displacementMap,A.displacementScale=S.displacementScale,A.displacementBias=S.displacementBias,A.wireframeLinewidth=S.wireframeLinewidth,A.linewidth=S.linewidth,T.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let E=n.properties.get(A);E.light=T}return A}function v(b,S,T,w,A){if(b.visible===!1)return;if(b.layers.test(S.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&A===Fi)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let R=e.update(b),P=b.material;if(Array.isArray(P)){let B=R.groups;for(let N=0,X=B.length;N<X;N++){let k=B[N],J=P[k.materialIndex];if(J&&J.visible){let ne=_(b,J,w,A);b.onBeforeShadow(n,b,S,T,R,ne,k),n.renderBufferDirect(T,null,R,ne,b,k),b.onAfterShadow(n,b,S,T,R,ne,k)}}}else if(P.visible){let B=_(b,P,w,A);b.onBeforeShadow(n,b,S,T,R,B,null),n.renderBufferDirect(T,null,R,B,b,null),b.onAfterShadow(n,b,S,T,R,B,null)}}let E=b.children;for(let R=0,P=E.length;R<P;R++)v(E[R],S,T,w,A)}function M(b){b.target.removeEventListener("dispose",M);for(let T in l){let w=l[T],A=b.target.uuid;A in w&&(w[A].dispose(),delete w[A])}}}var GS={[dl]:pl,[ml]:yl,[gl]:vl,[is]:xl,[pl]:dl,[yl]:ml,[vl]:gl,[xl]:is};function WS(n,e){function t(){let O=!1,he=new Rt,ge=null,Ee=new Rt(0,0,0,0);return{setMask:function(ce){ge!==ce&&!O&&(n.colorMask(ce,ce,ce,ce),ge=ce)},setLocked:function(ce){O=ce},setClear:function(ce,te,Pe,je,At){At===!0&&(ce*=je,te*=je,Pe*=je),he.set(ce,te,Pe,je),Ee.equals(he)===!1&&(n.clearColor(ce,te,Pe,je),Ee.copy(he))},reset:function(){O=!1,ge=null,Ee.set(-1,0,0,0)}}}function i(){let O=!1,he=!1,ge=null,Ee=null,ce=null;return{setReversed:function(te){if(he!==te){let Pe=e.get("EXT_clip_control");te?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),he=te;let je=ce;ce=null,this.setClear(je)}},getReversed:function(){return he},setTest:function(te){te?H(n.DEPTH_TEST):$(n.DEPTH_TEST)},setMask:function(te){ge!==te&&!O&&(n.depthMask(te),ge=te)},setFunc:function(te){if(he&&(te=GS[te]),Ee!==te){switch(te){case dl:n.depthFunc(n.NEVER);break;case pl:n.depthFunc(n.ALWAYS);break;case ml:n.depthFunc(n.LESS);break;case is:n.depthFunc(n.LEQUAL);break;case gl:n.depthFunc(n.EQUAL);break;case xl:n.depthFunc(n.GEQUAL);break;case yl:n.depthFunc(n.GREATER);break;case vl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ee=te}},setLocked:function(te){O=te},setClear:function(te){ce!==te&&(he&&(te=1-te),n.clearDepth(te),ce=te)},reset:function(){O=!1,ge=null,Ee=null,ce=null,he=!1}}}function r(){let O=!1,he=null,ge=null,Ee=null,ce=null,te=null,Pe=null,je=null,At=null;return{setTest:function(gt){O||(gt?H(n.STENCIL_TEST):$(n.STENCIL_TEST))},setMask:function(gt){he!==gt&&!O&&(n.stencilMask(gt),he=gt)},setFunc:function(gt,Zi,Li){(ge!==gt||Ee!==Zi||ce!==Li)&&(n.stencilFunc(gt,Zi,Li),ge=gt,Ee=Zi,ce=Li)},setOp:function(gt,Zi,Li){(te!==gt||Pe!==Zi||je!==Li)&&(n.stencilOp(gt,Zi,Li),te=gt,Pe=Zi,je=Li)},setLocked:function(gt){O=gt},setClear:function(gt){At!==gt&&(n.clearStencil(gt),At=gt)},reset:function(){O=!1,he=null,ge=null,Ee=null,ce=null,te=null,Pe=null,je=null,At=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,y=null,_=null,v=null,M=null,b=null,S=new Fe(0,0,0),T=0,w=!1,A=null,C=null,E=null,R=null,P=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,X=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(k)[1]),N=X>=1):k.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),N=X>=2);let J=null,ne={},z=n.getParameter(n.SCISSOR_BOX),ee=n.getParameter(n.VIEWPORT),fe=new Rt().fromArray(z),me=new Rt().fromArray(ee);function re(O,he,ge,Ee){let ce=new Uint8Array(4),te=n.createTexture();n.bindTexture(O,te),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<ge;Pe++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,Ee,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(he+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return te}let G={};G[n.TEXTURE_2D]=re(n.TEXTURE_2D,n.TEXTURE_2D,1),G[n.TEXTURE_CUBE_MAP]=re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[n.TEXTURE_2D_ARRAY]=re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),G[n.TEXTURE_3D]=re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(n.DEPTH_TEST),o.setFunc(is),be(!1),xe(Jh),H(n.CULL_FACE),We(sr);function H(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function $(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function K(O,he){return h[O]!==he?(n.bindFramebuffer(O,he),h[O]=he,O===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=he),O===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=he),!0):!1}function oe(O,he){let ge=p,Ee=!1;if(O){ge=f.get(he),ge===void 0&&(ge=[],f.set(he,ge));let ce=O.textures;if(ge.length!==ce.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let te=0,Pe=ce.length;te<Pe;te++)ge[te]=n.COLOR_ATTACHMENT0+te;ge.length=ce.length,Ee=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,Ee=!0);Ee&&n.drawBuffers(ge)}function Ue(O){return g!==O?(n.useProgram(O),g=O,!0):!1}let it={[Ar]:n.FUNC_ADD,[Op]:n.FUNC_SUBTRACT,[kp]:n.FUNC_REVERSE_SUBTRACT};it[zp]=n.MIN,it[Vp]=n.MAX;let F={[fl]:n.ZERO,[Hp]:n.ONE,[Gp]:n.SRC_COLOR,[Hc]:n.SRC_ALPHA,[Jp]:n.SRC_ALPHA_SATURATE,[Yp]:n.DST_COLOR,[Xp]:n.DST_ALPHA,[Wp]:n.ONE_MINUS_SRC_COLOR,[Gs]:n.ONE_MINUS_SRC_ALPHA,[Zp]:n.ONE_MINUS_DST_COLOR,[qp]:n.ONE_MINUS_DST_ALPHA,[$p]:n.CONSTANT_COLOR,[Kp]:n.ONE_MINUS_CONSTANT_COLOR,[jp]:n.CONSTANT_ALPHA,[Qp]:n.ONE_MINUS_CONSTANT_ALPHA};function We(O,he,ge,Ee,ce,te,Pe,je,At,gt){if(O===sr){x===!0&&($(n.BLEND),x=!1);return}if(x===!1&&(H(n.BLEND),x=!0),O!==hl){if(O!==m||gt!==w){if((d!==Ar||v!==Ar)&&(n.blendEquation(n.FUNC_ADD),d=Ar,v=Ar),gt)switch(O){case ns:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kh:n.blendFunc(n.ONE,n.ONE);break;case jh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ns:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case jh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,_=null,M=null,b=null,S.set(0,0,0),T=0,m=O,w=gt}return}ce=ce||he,te=te||ge,Pe=Pe||Ee,(he!==d||ce!==v)&&(n.blendEquationSeparate(it[he],it[ce]),d=he,v=ce),(ge!==y||Ee!==_||te!==M||Pe!==b)&&(n.blendFuncSeparate(F[ge],F[Ee],F[te],F[Pe]),y=ge,_=Ee,M=te,b=Pe),(je.equals(S)===!1||At!==T)&&(n.blendColor(je.r,je.g,je.b,At),S.copy(je),T=At),m=O,w=!1}function Re(O,he){O.side===Ot?$(n.CULL_FACE):H(n.CULL_FACE);let ge=O.side===gn;he&&(ge=!ge),be(ge),O.blending===ns&&O.transparent===!1?We(sr):We(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);let Ee=O.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),we(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?H(n.SAMPLE_ALPHA_TO_COVERAGE):$(n.SAMPLE_ALPHA_TO_COVERAGE)}function be(O){A!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),A=O)}function xe(O){O!==Np?(H(n.CULL_FACE),O!==C&&(O===Jh?n.cullFace(n.BACK):O===Fp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$(n.CULL_FACE),C=O}function Qe(O){O!==E&&(N&&n.lineWidth(O),E=O)}function we(O,he,ge){O?(H(n.POLYGON_OFFSET_FILL),(R!==he||P!==ge)&&(n.polygonOffset(he,ge),R=he,P=ge)):$(n.POLYGON_OFFSET_FILL)}function Ge(O){O?H(n.SCISSOR_TEST):$(n.SCISSOR_TEST)}function lt(O){O===void 0&&(O=n.TEXTURE0+B-1),J!==O&&(n.activeTexture(O),J=O)}function Tt(O,he,ge){ge===void 0&&(J===null?ge=n.TEXTURE0+B-1:ge=J);let Ee=ne[ge];Ee===void 0&&(Ee={type:void 0,texture:void 0},ne[ge]=Ee),(Ee.type!==O||Ee.texture!==he)&&(J!==ge&&(n.activeTexture(ge),J=ge),n.bindTexture(O,he||G[O]),Ee.type=O,Ee.texture=he)}function U(){let O=ne[J];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function I(){try{n.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function q(){try{n.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{n.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ie(){try{n.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ke(){try{n.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pe(){try{n.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ne(){try{n.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Be(){try{n.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ue(){try{n.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Me(O){fe.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),fe.copy(O))}function Ye(O){me.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),me.copy(O))}function Oe(O,he){let ge=l.get(he);ge===void 0&&(ge=new WeakMap,l.set(he,ge));let Ee=ge.get(O);Ee===void 0&&(Ee=n.getUniformBlockIndex(he,O.name),ge.set(O,Ee))}function ve(O,he){let Ee=l.get(he).get(O);c.get(he)!==Ee&&(n.uniformBlockBinding(he,Ee,O.__bindingPointIndex),c.set(he,Ee))}function nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},J=null,ne={},h={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,y=null,_=null,v=null,M=null,b=null,S=new Fe(0,0,0),T=0,w=!1,A=null,C=null,E=null,R=null,P=null,fe.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:H,disable:$,bindFramebuffer:K,drawBuffers:oe,useProgram:Ue,setBlending:We,setMaterial:Re,setFlipSided:be,setCullFace:xe,setLineWidth:Qe,setPolygonOffset:we,setScissorTest:Ge,activeTexture:lt,bindTexture:Tt,unbindTexture:U,compressedTexImage2D:I,compressedTexImage3D:q,texImage2D:Be,texImage3D:ue,updateUBOMapping:Oe,uniformBlockBinding:ve,texStorage2D:pe,texStorage3D:Ne,texSubImage2D:Q,texSubImage3D:ie,compressedTexSubImage2D:j,compressedTexSubImage3D:ke,scissor:Me,viewport:Ye,reset:nt}}function XS(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ze,u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,I){return p?new OffscreenCanvas(U,I):Yo("canvas")}function x(U,I,q){let Q=1,ie=Tt(U);if((ie.width>q||ie.height>q)&&(Q=q/Math.max(ie.width,ie.height)),Q<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let j=Math.floor(Q*ie.width),ke=Math.floor(Q*ie.height);h===void 0&&(h=g(j,ke));let pe=I?g(j,ke):h;return pe.width=j,pe.height=ke,pe.getContext("2d").drawImage(U,0,0,j,ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+j+"x"+ke+")."),pe}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),U;return U}function m(U){return U.generateMipmaps}function d(U){n.generateMipmap(U)}function y(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(U,I,q,Q,ie=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let j=I;if(I===n.RED&&(q===n.FLOAT&&(j=n.R32F),q===n.HALF_FLOAT&&(j=n.R16F),q===n.UNSIGNED_BYTE&&(j=n.R8)),I===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(j=n.R8UI),q===n.UNSIGNED_SHORT&&(j=n.R16UI),q===n.UNSIGNED_INT&&(j=n.R32UI),q===n.BYTE&&(j=n.R8I),q===n.SHORT&&(j=n.R16I),q===n.INT&&(j=n.R32I)),I===n.RG&&(q===n.FLOAT&&(j=n.RG32F),q===n.HALF_FLOAT&&(j=n.RG16F),q===n.UNSIGNED_BYTE&&(j=n.RG8)),I===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(j=n.RG8UI),q===n.UNSIGNED_SHORT&&(j=n.RG16UI),q===n.UNSIGNED_INT&&(j=n.RG32UI),q===n.BYTE&&(j=n.RG8I),q===n.SHORT&&(j=n.RG16I),q===n.INT&&(j=n.RG32I)),I===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(j=n.RGB8UI),q===n.UNSIGNED_SHORT&&(j=n.RGB16UI),q===n.UNSIGNED_INT&&(j=n.RGB32UI),q===n.BYTE&&(j=n.RGB8I),q===n.SHORT&&(j=n.RGB16I),q===n.INT&&(j=n.RGB32I)),I===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),q===n.UNSIGNED_INT&&(j=n.RGBA32UI),q===n.BYTE&&(j=n.RGBA8I),q===n.SHORT&&(j=n.RGBA16I),q===n.INT&&(j=n.RGBA32I)),I===n.RGB&&(q===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),I===n.RGBA){let ke=ie?Xo:ot.getTransfer(Q);q===n.FLOAT&&(j=n.RGBA32F),q===n.HALF_FLOAT&&(j=n.RGBA16F),q===n.UNSIGNED_BYTE&&(j=ke===vt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function v(U,I){let q;return U?I===null||I===ar||I===ro?q=n.DEPTH24_STENCIL8:I===hi?q=n.DEPTH32F_STENCIL8:I===no&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===ar||I===ro?q=n.DEPTH_COMPONENT24:I===hi?q=n.DEPTH_COMPONENT32F:I===no&&(q=n.DEPTH_COMPONENT16),q}function M(U,I){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==Gn&&U.minFilter!==bi?Math.log2(Math.max(I.width,I.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?I.mipmaps.length:1}function b(U){let I=U.target;I.removeEventListener("dispose",b),T(I),I.isVideoTexture&&u.delete(I)}function S(U){let I=U.target;I.removeEventListener("dispose",S),A(I)}function T(U){let I=i.get(U);if(I.__webglInit===void 0)return;let q=U.source,Q=f.get(q);if(Q){let ie=Q[I.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&w(U),Object.keys(Q).length===0&&f.delete(q)}i.remove(U)}function w(U){let I=i.get(U);n.deleteTexture(I.__webglTexture);let q=U.source,Q=f.get(q);delete Q[I.__cacheKey],o.memory.textures--}function A(U){let I=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(I.__webglFramebuffer[Q]))for(let ie=0;ie<I.__webglFramebuffer[Q].length;ie++)n.deleteFramebuffer(I.__webglFramebuffer[Q][ie]);else n.deleteFramebuffer(I.__webglFramebuffer[Q]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[Q])}else{if(Array.isArray(I.__webglFramebuffer))for(let Q=0;Q<I.__webglFramebuffer.length;Q++)n.deleteFramebuffer(I.__webglFramebuffer[Q]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let Q=0;Q<I.__webglColorRenderbuffer.length;Q++)I.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[Q]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let q=U.textures;for(let Q=0,ie=q.length;Q<ie;Q++){let j=i.get(q[Q]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(q[Q])}i.remove(U)}let C=0;function E(){C=0}function R(){let U=C;return U>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+r.maxTextures),C+=1,U}function P(U){let I=[];return I.push(U.wrapS),I.push(U.wrapT),I.push(U.wrapR||0),I.push(U.magFilter),I.push(U.minFilter),I.push(U.anisotropy),I.push(U.internalFormat),I.push(U.format),I.push(U.type),I.push(U.generateMipmaps),I.push(U.premultiplyAlpha),I.push(U.flipY),I.push(U.unpackAlignment),I.push(U.colorSpace),I.join()}function B(U,I){let q=i.get(U);if(U.isVideoTexture&&Ge(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&q.__version!==U.version){let Q=U.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(q,U,I);return}}else U.isExternalTexture&&(q.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+I)}function N(U,I){let q=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&q.__version!==U.version){G(q,U,I);return}t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+I)}function X(U,I){let q=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&q.__version!==U.version){G(q,U,I);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+I)}function k(U,I){let q=i.get(U);if(U.version>0&&q.__version!==U.version){H(q,U,I);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+I)}let J={[Gc]:n.REPEAT,[Tr]:n.CLAMP_TO_EDGE,[Wc]:n.MIRRORED_REPEAT},ne={[Gn]:n.NEAREST,[lm]:n.NEAREST_MIPMAP_NEAREST,[ya]:n.NEAREST_MIPMAP_LINEAR,[bi]:n.LINEAR,[Sl]:n.LINEAR_MIPMAP_NEAREST,[Ur]:n.LINEAR_MIPMAP_LINEAR},z={[dm]:n.NEVER,[vm]:n.ALWAYS,[pm]:n.LESS,[hf]:n.LEQUAL,[mm]:n.EQUAL,[ym]:n.GEQUAL,[gm]:n.GREATER,[xm]:n.NOTEQUAL};function ee(U,I){if(I.type===hi&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===bi||I.magFilter===Sl||I.magFilter===ya||I.magFilter===Ur||I.minFilter===bi||I.minFilter===Sl||I.minFilter===ya||I.minFilter===Ur)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,J[I.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,J[I.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,J[I.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,ne[I.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,ne[I.minFilter]),I.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,z[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Gn||I.minFilter!==ya&&I.minFilter!==Ur||I.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,r.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function fe(U,I){let q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,I.addEventListener("dispose",b));let Q=I.source,ie=f.get(Q);ie===void 0&&(ie={},f.set(Q,ie));let j=P(I);if(j!==U.__cacheKey){ie[j]===void 0&&(ie[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ie[j].usedTimes++;let ke=ie[U.__cacheKey];ke!==void 0&&(ie[U.__cacheKey].usedTimes--,ke.usedTimes===0&&w(I)),U.__cacheKey=j,U.__webglTexture=ie[j].texture}return q}function me(U,I,q){return Math.floor(Math.floor(U/q)/I)}function re(U,I,q,Q){let j=U.updateRanges;if(j.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,q,Q,I.data);else{j.sort((ue,Me)=>ue.start-Me.start);let ke=0;for(let ue=1;ue<j.length;ue++){let Me=j[ke],Ye=j[ue],Oe=Me.start+Me.count,ve=me(Ye.start,I.width,4),nt=me(Me.start,I.width,4);Ye.start<=Oe+1&&ve===nt&&me(Ye.start+Ye.count-1,I.width,4)===ve?Me.count=Math.max(Me.count,Ye.start+Ye.count-Me.start):(++ke,j[ke]=Ye)}j.length=ke+1;let pe=n.getParameter(n.UNPACK_ROW_LENGTH),Ne=n.getParameter(n.UNPACK_SKIP_PIXELS),Be=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let ue=0,Me=j.length;ue<Me;ue++){let Ye=j[ue],Oe=Math.floor(Ye.start/4),ve=Math.ceil(Ye.count/4),nt=Oe%I.width,O=Math.floor(Oe/I.width),he=ve,ge=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),n.pixelStorei(n.UNPACK_SKIP_ROWS,O),t.texSubImage2D(n.TEXTURE_2D,0,nt,O,he,ge,q,Q,I.data)}U.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,pe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ne),n.pixelStorei(n.UNPACK_SKIP_ROWS,Be)}}function G(U,I,q){let Q=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(Q=n.TEXTURE_3D);let ie=fe(U,I),j=I.source;t.bindTexture(Q,U.__webglTexture,n.TEXTURE0+q);let ke=i.get(j);if(j.version!==ke.__version||ie===!0){t.activeTexture(n.TEXTURE0+q);let pe=ot.getPrimaries(ot.workingColorSpace),Ne=I.colorSpace===cr?null:ot.getPrimaries(I.colorSpace),Be=I.colorSpace===cr||pe===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let ue=x(I.image,!1,r.maxTextureSize);ue=lt(I,ue);let Me=s.convert(I.format,I.colorSpace),Ye=s.convert(I.type),Oe=_(I.internalFormat,Me,Ye,I.colorSpace,I.isVideoTexture);ee(Q,I);let ve,nt=I.mipmaps,O=I.isVideoTexture!==!0,he=ke.__version===void 0||ie===!0,ge=j.dataReady,Ee=M(I,ue);if(I.isDepthTexture)Oe=v(I.format===so,I.type),he&&(O?t.texStorage2D(n.TEXTURE_2D,1,Oe,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,Oe,ue.width,ue.height,0,Me,Ye,null));else if(I.isDataTexture)if(nt.length>0){O&&he&&t.texStorage2D(n.TEXTURE_2D,Ee,Oe,nt[0].width,nt[0].height);for(let ce=0,te=nt.length;ce<te;ce++)ve=nt[ce],O?ge&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ve.width,ve.height,Me,Ye,ve.data):t.texImage2D(n.TEXTURE_2D,ce,Oe,ve.width,ve.height,0,Me,Ye,ve.data);I.generateMipmaps=!1}else O?(he&&t.texStorage2D(n.TEXTURE_2D,Ee,Oe,ue.width,ue.height),ge&&re(I,ue,Me,Ye)):t.texImage2D(n.TEXTURE_2D,0,Oe,ue.width,ue.height,0,Me,Ye,ue.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){O&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,Oe,nt[0].width,nt[0].height,ue.depth);for(let ce=0,te=nt.length;ce<te;ce++)if(ve=nt[ce],I.format!==Wn)if(Me!==null)if(O){if(ge)if(I.layerUpdates.size>0){let Pe=yf(ve.width,ve.height,I.format,I.type);for(let je of I.layerUpdates){let At=ve.data.subarray(je*Pe/ve.data.BYTES_PER_ELEMENT,(je+1)*Pe/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,je,ve.width,ve.height,1,Me,At)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,ve.width,ve.height,ue.depth,Me,ve.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,Oe,ve.width,ve.height,ue.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,ve.width,ve.height,ue.depth,Me,Ye,ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,Oe,ve.width,ve.height,ue.depth,0,Me,Ye,ve.data)}else{O&&he&&t.texStorage2D(n.TEXTURE_2D,Ee,Oe,nt[0].width,nt[0].height);for(let ce=0,te=nt.length;ce<te;ce++)ve=nt[ce],I.format!==Wn?Me!==null?O?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,ve.width,ve.height,Me,ve.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,Oe,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?ge&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ve.width,ve.height,Me,Ye,ve.data):t.texImage2D(n.TEXTURE_2D,ce,Oe,ve.width,ve.height,0,Me,Ye,ve.data)}else if(I.isDataArrayTexture)if(O){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,Oe,ue.width,ue.height,ue.depth),ge)if(I.layerUpdates.size>0){let ce=yf(ue.width,ue.height,I.format,I.type);for(let te of I.layerUpdates){let Pe=ue.data.subarray(te*ce/ue.data.BYTES_PER_ELEMENT,(te+1)*ce/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,ue.width,ue.height,1,Me,Ye,Pe)}I.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Me,Ye,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Oe,ue.width,ue.height,ue.depth,0,Me,Ye,ue.data);else if(I.isData3DTexture)O?(he&&t.texStorage3D(n.TEXTURE_3D,Ee,Oe,ue.width,ue.height,ue.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Me,Ye,ue.data)):t.texImage3D(n.TEXTURE_3D,0,Oe,ue.width,ue.height,ue.depth,0,Me,Ye,ue.data);else if(I.isFramebufferTexture){if(he)if(O)t.texStorage2D(n.TEXTURE_2D,Ee,Oe,ue.width,ue.height);else{let ce=ue.width,te=ue.height;for(let Pe=0;Pe<Ee;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,Oe,ce,te,0,Me,Ye,null),ce>>=1,te>>=1}}else if(nt.length>0){if(O&&he){let ce=Tt(nt[0]);t.texStorage2D(n.TEXTURE_2D,Ee,Oe,ce.width,ce.height)}for(let ce=0,te=nt.length;ce<te;ce++)ve=nt[ce],O?ge&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Me,Ye,ve):t.texImage2D(n.TEXTURE_2D,ce,Oe,Me,Ye,ve);I.generateMipmaps=!1}else if(O){if(he){let ce=Tt(ue);t.texStorage2D(n.TEXTURE_2D,Ee,Oe,ce.width,ce.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,Ye,ue)}else t.texImage2D(n.TEXTURE_2D,0,Oe,Me,Ye,ue);m(I)&&d(Q),ke.__version=j.version,I.onUpdate&&I.onUpdate(I)}U.__version=I.version}function H(U,I,q){if(I.image.length!==6)return;let Q=fe(U,I),ie=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+q);let j=i.get(ie);if(ie.version!==j.__version||Q===!0){t.activeTexture(n.TEXTURE0+q);let ke=ot.getPrimaries(ot.workingColorSpace),pe=I.colorSpace===cr?null:ot.getPrimaries(I.colorSpace),Ne=I.colorSpace===cr||ke===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let Be=I.isCompressedTexture||I.image[0].isCompressedTexture,ue=I.image[0]&&I.image[0].isDataTexture,Me=[];for(let te=0;te<6;te++)!Be&&!ue?Me[te]=x(I.image[te],!0,r.maxCubemapSize):Me[te]=ue?I.image[te].image:I.image[te],Me[te]=lt(I,Me[te]);let Ye=Me[0],Oe=s.convert(I.format,I.colorSpace),ve=s.convert(I.type),nt=_(I.internalFormat,Oe,ve,I.colorSpace),O=I.isVideoTexture!==!0,he=j.__version===void 0||Q===!0,ge=ie.dataReady,Ee=M(I,Ye);ee(n.TEXTURE_CUBE_MAP,I);let ce;if(Be){O&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,nt,Ye.width,Ye.height);for(let te=0;te<6;te++){ce=Me[te].mipmaps;for(let Pe=0;Pe<ce.length;Pe++){let je=ce[Pe];I.format!==Wn?Oe!==null?O?ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe,0,0,je.width,je.height,Oe,je.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe,nt,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe,0,0,je.width,je.height,Oe,ve,je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe,nt,je.width,je.height,0,Oe,ve,je.data)}}}else{if(ce=I.mipmaps,O&&he){ce.length>0&&Ee++;let te=Tt(Me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,nt,te.width,te.height)}for(let te=0;te<6;te++)if(ue){O?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Me[te].width,Me[te].height,Oe,ve,Me[te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,nt,Me[te].width,Me[te].height,0,Oe,ve,Me[te].data);for(let Pe=0;Pe<ce.length;Pe++){let At=ce[Pe].image[te].image;O?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe+1,0,0,At.width,At.height,Oe,ve,At.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe+1,nt,At.width,At.height,0,Oe,ve,At.data)}}else{O?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Oe,ve,Me[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,nt,Oe,ve,Me[te]);for(let Pe=0;Pe<ce.length;Pe++){let je=ce[Pe];O?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe+1,0,0,Oe,ve,je.image[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe+1,nt,Oe,ve,je.image[te])}}}m(I)&&d(n.TEXTURE_CUBE_MAP),j.__version=ie.version,I.onUpdate&&I.onUpdate(I)}U.__version=I.version}function $(U,I,q,Q,ie,j){let ke=s.convert(q.format,q.colorSpace),pe=s.convert(q.type),Ne=_(q.internalFormat,ke,pe,q.colorSpace),Be=i.get(I),ue=i.get(q);if(ue.__renderTarget=I,!Be.__hasExternalTextures){let Me=Math.max(1,I.width>>j),Ye=Math.max(1,I.height>>j);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,j,Ne,Me,Ye,I.depth,0,ke,pe,null):t.texImage2D(ie,j,Ne,Me,Ye,0,ke,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),we(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,ie,ue.__webglTexture,0,Qe(I)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,ie,ue.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function K(U,I,q){if(n.bindRenderbuffer(n.RENDERBUFFER,U),I.depthBuffer){let Q=I.depthTexture,ie=Q&&Q.isDepthTexture?Q.type:null,j=v(I.stencilBuffer,ie),ke=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=Qe(I);we(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,j,I.width,I.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,j,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,j,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ke,n.RENDERBUFFER,U)}else{let Q=I.textures;for(let ie=0;ie<Q.length;ie++){let j=Q[ie],ke=s.convert(j.format,j.colorSpace),pe=s.convert(j.type),Ne=_(j.internalFormat,ke,pe,j.colorSpace),Be=Qe(I);q&&we(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,Ne,I.width,I.height):we(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be,Ne,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Ne,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function oe(U,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(I.depthTexture);Q.__renderTarget=I,(!Q.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),B(I.depthTexture,0);let ie=Q.__webglTexture,j=Qe(I);if(I.depthTexture.format===Ws)we(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(I.depthTexture.format===so)we(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Ue(U){let I=i.get(U),q=U.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==U.depthTexture){let Q=U.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),Q){let ie=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,Q.removeEventListener("dispose",ie)};Q.addEventListener("dispose",ie),I.__depthDisposeCallback=ie}I.__boundDepthTexture=Q}if(U.depthTexture&&!I.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let Q=U.texture.mipmaps;Q&&Q.length>0?oe(I.__webglFramebuffer[0],U):oe(I.__webglFramebuffer,U)}else if(q){I.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[Q]),I.__webglDepthbuffer[Q]===void 0)I.__webglDepthbuffer[Q]=n.createRenderbuffer(),K(I.__webglDepthbuffer[Q],U,!1);else{let ie=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=I.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,j)}}else{let Q=U.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),K(I.__webglDepthbuffer,U,!1);else{let ie=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,j)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function it(U,I,q){let Q=i.get(U);I!==void 0&&$(Q.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Ue(U)}function F(U){let I=U.texture,q=i.get(U),Q=i.get(I);U.addEventListener("dispose",S);let ie=U.textures,j=U.isWebGLCubeRenderTarget===!0,ke=ie.length>1;if(ke||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=I.version,o.memory.textures++),j){q.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(I.mipmaps&&I.mipmaps.length>0){q.__webglFramebuffer[pe]=[];for(let Ne=0;Ne<I.mipmaps.length;Ne++)q.__webglFramebuffer[pe][Ne]=n.createFramebuffer()}else q.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){q.__webglFramebuffer=[];for(let pe=0;pe<I.mipmaps.length;pe++)q.__webglFramebuffer[pe]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(ke)for(let pe=0,Ne=ie.length;pe<Ne;pe++){let Be=i.get(ie[pe]);Be.__webglTexture===void 0&&(Be.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&we(U)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let pe=0;pe<ie.length;pe++){let Ne=ie[pe];q.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[pe]);let Be=s.convert(Ne.format,Ne.colorSpace),ue=s.convert(Ne.type),Me=_(Ne.internalFormat,Be,ue,Ne.colorSpace,U.isXRRenderTarget===!0),Ye=Qe(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye,Me,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,q.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),K(q.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),ee(n.TEXTURE_CUBE_MAP,I);for(let pe=0;pe<6;pe++)if(I.mipmaps&&I.mipmaps.length>0)for(let Ne=0;Ne<I.mipmaps.length;Ne++)$(q.__webglFramebuffer[pe][Ne],U,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne);else $(q.__webglFramebuffer[pe],U,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(I)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ke){for(let pe=0,Ne=ie.length;pe<Ne;pe++){let Be=ie[pe],ue=i.get(Be),Me=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Me=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,ue.__webglTexture),ee(Me,Be),$(q.__webglFramebuffer,U,Be,n.COLOR_ATTACHMENT0+pe,Me,0),m(Be)&&d(Me)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(pe=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,Q.__webglTexture),ee(pe,I),I.mipmaps&&I.mipmaps.length>0)for(let Ne=0;Ne<I.mipmaps.length;Ne++)$(q.__webglFramebuffer[Ne],U,I,n.COLOR_ATTACHMENT0,pe,Ne);else $(q.__webglFramebuffer,U,I,n.COLOR_ATTACHMENT0,pe,0);m(I)&&d(pe),t.unbindTexture()}U.depthBuffer&&Ue(U)}function We(U){let I=U.textures;for(let q=0,Q=I.length;q<Q;q++){let ie=I[q];if(m(ie)){let j=y(U),ke=i.get(ie).__webglTexture;t.bindTexture(j,ke),d(j),t.unbindTexture()}}}let Re=[],be=[];function xe(U){if(U.samples>0){if(we(U)===!1){let I=U.textures,q=U.width,Q=U.height,ie=n.COLOR_BUFFER_BIT,j=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ke=i.get(U),pe=I.length>1;if(pe)for(let Be=0;Be<I.length;Be++)t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer);let Ne=U.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let Be=0;Be<I.length;Be++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ke.__webglColorRenderbuffer[Be]);let ue=i.get(I[Be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ue,0)}n.blitFramebuffer(0,0,q,Q,0,0,q,Q,ie,n.NEAREST),c===!0&&(Re.length=0,be.length=0,Re.push(n.COLOR_ATTACHMENT0+Be),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Re.push(j),be.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,be)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Re))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let Be=0;Be<I.length;Be++){t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,ke.__webglColorRenderbuffer[Be]);let ue=i.get(I[Be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,ue,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){let I=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function Qe(U){return Math.min(r.maxSamples,U.samples)}function we(U){let I=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Ge(U){let I=o.render.frame;u.get(U)!==I&&(u.set(U,I),U.update())}function lt(U,I){let q=U.colorSpace,Q=U.format,ie=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||q!==rs&&q!==cr&&(ot.getTransfer(q)===vt?(Q!==Wn||ie!==Ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),I}function Tt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=E,this.setTexture2D=B,this.setTexture2DArray=N,this.setTexture3D=X,this.setTextureCube=k,this.rebindTextures=it,this.setupRenderTarget=F,this.updateRenderTargetMipmap=We,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=$,this.useMultisampledRTT=we}function qS(n,e){function t(i,r=cr){let s,o=ot.getTransfer(r);if(i===Ai)return n.UNSIGNED_BYTE;if(i===Tl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Al)return n.UNSIGNED_SHORT_5_5_5_1;if(i===rf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===sf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===tf)return n.BYTE;if(i===nf)return n.SHORT;if(i===no)return n.UNSIGNED_SHORT;if(i===wl)return n.INT;if(i===ar)return n.UNSIGNED_INT;if(i===hi)return n.FLOAT;if(i===io)return n.HALF_FLOAT;if(i===of)return n.ALPHA;if(i===af)return n.RGB;if(i===Wn)return n.RGBA;if(i===Ws)return n.DEPTH_COMPONENT;if(i===so)return n.DEPTH_STENCIL;if(i===cf)return n.RED;if(i===va)return n.RED_INTEGER;if(i===lf)return n.RG;if(i===El)return n.RG_INTEGER;if(i===Cl)return n.RGBA_INTEGER;if(i===_a||i===Ma||i===ba||i===Sa)if(o===vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===_a)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===_a)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ma)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ba)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rl||i===Il||i===Pl||i===Ll)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Rl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Il)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ll)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Dl||i===Ul||i===Nl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Dl||i===Ul)return o===vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Nl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Fl||i===Bl||i===Ol||i===kl||i===zl||i===Vl||i===Hl||i===Gl||i===Wl||i===Xl||i===ql||i===Yl||i===Zl||i===Jl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Fl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ol)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ql)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Zl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$l||i===Kl||i===jl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===$l)return o===vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ql||i===eu||i===tu||i===nu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ql)return s.COMPRESSED_RED_RGTC1_EXT;if(i===eu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===tu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ro?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var YS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ZS=`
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

}`,Pf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new na(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new mn({vertexShader:YS,fragmentShader:ZS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lf=class extends ir{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Pf,d={},y=t.getContextAttributes(),_=null,v=null,M=[],b=[],S=new Ze,T=null,w=new fn;w.viewport=new Rt;let A=new fn;A.viewport=new Rt;let C=[w,A],E=new ul,R=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let H=M[G];return H===void 0&&(H=new Js,M[G]=H),H.getTargetRaySpace()},this.getControllerGrip=function(G){let H=M[G];return H===void 0&&(H=new Js,M[G]=H),H.getGripSpace()},this.getHand=function(G){let H=M[G];return H===void 0&&(H=new Js,M[G]=H),H.getHandSpace()};function B(G){let H=b.indexOf(G.inputSource);if(H===-1)return;let $=M[H];$!==void 0&&($.update(G.inputSource,G.frame,l||o),$.dispatchEvent({type:G.type,data:G.inputSource}))}function N(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",X);for(let G=0;G<M.length;G++){let H=b[G];H!==null&&(b[G]=null,M[G].disconnect(H))}R=null,P=null,m.reset();for(let G in d)delete d[G];e.setRenderTarget(_),p=null,f=null,h=null,r=null,v=null,re.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",N),r.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,K=null,oe=null;y.depth&&(oe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=y.stencil?so:Ws,K=y.stencil?ro:ar);let Ue={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Ue),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new fi(f.textureWidth,f.textureHeight,{format:Wn,type:Ai,depthTexture:new ss(f.textureWidth,f.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let $={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,$),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new fi(p.framebufferWidth,p.framebufferHeight,{format:Wn,type:Ai,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),re.setContext(r),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(G){for(let H=0;H<G.removed.length;H++){let $=G.removed[H],K=b.indexOf($);K>=0&&(b[K]=null,M[K].disconnect($))}for(let H=0;H<G.added.length;H++){let $=G.added[H],K=b.indexOf($);if(K===-1){for(let Ue=0;Ue<M.length;Ue++)if(Ue>=b.length){b.push($),K=Ue;break}else if(b[Ue]===null){b[Ue]=$,K=Ue;break}if(K===-1)break}let oe=M[K];oe&&oe.connect($)}}let k=new D,J=new D;function ne(G,H,$){k.setFromMatrixPosition(H.matrixWorld),J.setFromMatrixPosition($.matrixWorld);let K=k.distanceTo(J),oe=H.projectionMatrix.elements,Ue=$.projectionMatrix.elements,it=oe[14]/(oe[10]-1),F=oe[14]/(oe[10]+1),We=(oe[9]+1)/oe[5],Re=(oe[9]-1)/oe[5],be=(oe[8]-1)/oe[0],xe=(Ue[8]+1)/Ue[0],Qe=it*be,we=it*xe,Ge=K/(-be+xe),lt=Ge*-be;if(H.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(lt),G.translateZ(Ge),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),oe[10]===-1)G.projectionMatrix.copy(H.projectionMatrix),G.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let Tt=it+Ge,U=F+Ge,I=Qe-lt,q=we+(K-lt),Q=We*F/U*Tt,ie=Re*F/U*Tt;G.projectionMatrix.makePerspective(I,q,Q,ie,Tt,U),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function z(G,H){H===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(H.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let H=G.near,$=G.far;m.texture!==null&&(m.depthNear>0&&(H=m.depthNear),m.depthFar>0&&($=m.depthFar)),E.near=A.near=w.near=H,E.far=A.far=w.far=$,(R!==E.near||P!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),R=E.near,P=E.far),E.layers.mask=G.layers.mask|6,w.layers.mask=E.layers.mask&3,A.layers.mask=E.layers.mask&5;let K=G.parent,oe=E.cameras;z(E,K);for(let Ue=0;Ue<oe.length;Ue++)z(oe[Ue],K);oe.length===2?ne(E,w,A):E.projectionMatrix.copy(w.projectionMatrix),ee(G,E,K)};function ee(G,H,$){$===null?G.matrix.copy(H.matrixWorld):(G.matrix.copy($.matrixWorld),G.matrix.invert(),G.matrix.multiply(H.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(H.projectionMatrix),G.projectionMatrixInverse.copy(H.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Xs*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(G){c=G,f!==null&&(f.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(G){return d[G]};let fe=null;function me(G,H){if(u=H.getViewerPose(l||o),g=H,u!==null){let $=u.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let K=!1;$.length!==E.cameras.length&&(E.cameras.length=0,K=!0);for(let F=0;F<$.length;F++){let We=$[F],Re=null;if(p!==null)Re=p.getViewport(We);else{let xe=h.getViewSubImage(f,We);Re=xe.viewport,F===0&&(e.setRenderTargetTextures(v,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(v))}let be=C[F];be===void 0&&(be=new fn,be.layers.enable(F),be.viewport=new Rt,C[F]=be),be.matrix.fromArray(We.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(We.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Re.x,Re.y,Re.width,Re.height),F===0&&(E.matrix.copy(be.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),K===!0&&E.cameras.push(be)}let oe=r.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let F=h.getDepthInformation($[0]);F&&F.isValid&&F.texture&&m.init(F,r.renderState)}if(oe&&oe.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let F=0;F<$.length;F++){let We=$[F].camera;if(We){let Re=d[We];Re||(Re=new na,d[We]=Re);let be=h.getCameraImage(We);Re.sourceTexture=be}}}}for(let $=0;$<M.length;$++){let K=b[$],oe=M[$];K!==null&&oe!==void 0&&oe.update(K,H,l||o)}fe&&fe(G,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),g=null}let re=new jm;re.setAnimationLoop(me),this.setAnimationLoop=function(G){fe=G},this.dispose=function(){}}},fs=new ti,JS=new De;function $S(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,mf(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,y,_,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),h(m,d)):d.isMeshPhongMaterial?(s(m,d),u(m,d)):d.isMeshStandardMaterial?(s(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),x(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,y,_):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===gn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===gn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=e.get(d),_=y.envMap,v=y.envMapRotation;_&&(m.envMap.value=_,fs.copy(v),fs.x*=-1,fs.y*=-1,fs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),m.envMapRotation.value.setFromMatrix4(JS.makeRotationFromEuler(fs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,y,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=_*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===gn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let y=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function KS(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){let v=_.program;i.uniformBlockBinding(y,v)}function l(y,_){let v=r[y.id];v===void 0&&(g(y),v=u(y),r[y.id]=v,y.addEventListener("dispose",m));let M=_.program;i.updateUBOMapping(y,M);let b=e.render.frame;s[y.id]!==b&&(f(y),s[y.id]=b)}function u(y){let _=h();y.__bindingPointIndex=_;let v=n.createBuffer(),M=y.__size,b=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,M,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,v),v}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=r[y.id],v=y.uniforms,M=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let b=0,S=v.length;b<S;b++){let T=Array.isArray(v[b])?v[b]:[v[b]];for(let w=0,A=T.length;w<A;w++){let C=T[w];if(p(C,b,w,M)===!0){let E=C.__offset,R=Array.isArray(C.value)?C.value:[C.value],P=0;for(let B=0;B<R.length;B++){let N=R[B],X=x(N);typeof N=="number"||typeof N=="boolean"?(C.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,E+P,C.__data)):N.isMatrix3?(C.__data[0]=N.elements[0],C.__data[1]=N.elements[1],C.__data[2]=N.elements[2],C.__data[3]=0,C.__data[4]=N.elements[3],C.__data[5]=N.elements[4],C.__data[6]=N.elements[5],C.__data[7]=0,C.__data[8]=N.elements[6],C.__data[9]=N.elements[7],C.__data[10]=N.elements[8],C.__data[11]=0):(N.toArray(C.__data,P),P+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,E,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,_,v,M){let b=y.value,S=_+"_"+v;if(M[S]===void 0)return typeof b=="number"||typeof b=="boolean"?M[S]=b:M[S]=b.clone(),!0;{let T=M[S];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return M[S]=b,!0}else if(T.equals(b)===!1)return T.copy(b),!0}return!1}function g(y){let _=y.uniforms,v=0,M=16;for(let S=0,T=_.length;S<T;S++){let w=Array.isArray(_[S])?_[S]:[_[S]];for(let A=0,C=w.length;A<C;A++){let E=w[A],R=Array.isArray(E.value)?E.value:[E.value];for(let P=0,B=R.length;P<B;P++){let N=R[P],X=x(N),k=v%M,J=k%X.boundary,ne=k+J;v+=J,ne!==0&&M-ne<X.storage&&(v+=M-ne),E.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=v,v+=X.storage}}}let b=v%M;return b>0&&(v+=M-b),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function d(){for(let y in r)n.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:c,update:l,dispose:d}}var au=class{constructor(e={}){let{canvas:t=_m(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=or,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,M=!1;this._outputColorSpace=Jt;let b=0,S=0,T=null,w=-1,A=null,C=new Rt,E=new Rt,R=null,P=new Fe(0),B=0,N=t.width,X=t.height,k=1,J=null,ne=null,z=new Rt(0,0,N,X),ee=new Rt(0,0,N,X),fe=!1,me=new Ir,re=!1,G=!1,H=new De,$=new D,K=new Rt,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ue=!1;function it(){return T===null?k:1}let F=i;function We(L,V){return t.getContext(L,V)}try{let L={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",ce,!1),F===null){let V="webgl2";if(F=We(V,L),F===null)throw We(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Re,be,xe,Qe,we,Ge,lt,Tt,U,I,q,Q,ie,j,ke,pe,Ne,Be,ue,Me,Ye,Oe,ve,nt;function O(){Re=new mb(F),Re.init(),Oe=new qS(F,Re),be=new cb(F,Re,e,Oe),xe=new WS(F,Re),be.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),Qe=new yb(F),we=new PS,Ge=new XS(F,Re,xe,we,be,Oe,Qe),lt=new ub(v),Tt=new pb(v),U=new wv(F),ve=new ob(F,U),I=new gb(F,U,Qe,ve),q=new _b(F,I,U,Qe),ue=new vb(F,be,Ge),pe=new lb(we),Q=new IS(v,lt,Tt,Re,be,ve,pe),ie=new $S(v,we),j=new DS,ke=new kS(Re),Be=new sb(v,lt,Tt,xe,q,p,c),Ne=new HS(v,q,be),nt=new KS(F,Qe,be,xe),Me=new ab(F,Re,Qe),Ye=new xb(F,Re,Qe),Qe.programs=Q.programs,v.capabilities=be,v.extensions=Re,v.properties=we,v.renderLists=j,v.shadowMap=Ne,v.state=xe,v.info=Qe}O();let he=new Lf(v,F);this.xr=he,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let L=Re.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Re.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(L){L!==void 0&&(k=L,this.setSize(N,X,!1))},this.getSize=function(L){return L.set(N,X)},this.setSize=function(L,V,Y=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=L,X=V,t.width=Math.floor(L*k),t.height=Math.floor(V*k),Y===!0&&(t.style.width=L+"px",t.style.height=V+"px"),this.setViewport(0,0,L,V)},this.getDrawingBufferSize=function(L){return L.set(N*k,X*k).floor()},this.setDrawingBufferSize=function(L,V,Y){N=L,X=V,k=Y,t.width=Math.floor(L*Y),t.height=Math.floor(V*Y),this.setViewport(0,0,L,V)},this.getCurrentViewport=function(L){return L.copy(C)},this.getViewport=function(L){return L.copy(z)},this.setViewport=function(L,V,Y,Z){L.isVector4?z.set(L.x,L.y,L.z,L.w):z.set(L,V,Y,Z),xe.viewport(C.copy(z).multiplyScalar(k).round())},this.getScissor=function(L){return L.copy(ee)},this.setScissor=function(L,V,Y,Z){L.isVector4?ee.set(L.x,L.y,L.z,L.w):ee.set(L,V,Y,Z),xe.scissor(E.copy(ee).multiplyScalar(k).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(L){xe.setScissorTest(fe=L)},this.setOpaqueSort=function(L){J=L},this.setTransparentSort=function(L){ne=L},this.getClearColor=function(L){return L.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(L=!0,V=!0,Y=!0){let Z=0;if(L){let W=!1;if(T!==null){let le=T.texture.format;W=le===Cl||le===El||le===va}if(W){let le=T.texture.type,_e=le===Ai||le===ar||le===no||le===ro||le===Tl||le===Al,Ie=Be.getClearColor(),Ae=Be.getClearAlpha(),Xe=Ie.r,Je=Ie.g,Ve=Ie.b;_e?(g[0]=Xe,g[1]=Je,g[2]=Ve,g[3]=Ae,F.clearBufferuiv(F.COLOR,0,g)):(x[0]=Xe,x[1]=Je,x[2]=Ve,x[3]=Ae,F.clearBufferiv(F.COLOR,0,x))}else Z|=F.COLOR_BUFFER_BIT}V&&(Z|=F.DEPTH_BUFFER_BIT),Y&&(Z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Be.dispose(),j.dispose(),ke.dispose(),we.dispose(),lt.dispose(),Tt.dispose(),q.dispose(),ve.dispose(),nt.dispose(),Q.dispose(),he.dispose(),he.removeEventListener("sessionstart",Li),he.removeEventListener("sessionend",$d),Xr.stop()};function ge(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let L=Qe.autoReset,V=Ne.enabled,Y=Ne.autoUpdate,Z=Ne.needsUpdate,W=Ne.type;O(),Qe.autoReset=L,Ne.enabled=V,Ne.autoUpdate=Y,Ne.needsUpdate=Z,Ne.type=W}function ce(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function te(L){let V=L.target;V.removeEventListener("dispose",te),Pe(V)}function Pe(L){je(L),we.remove(L)}function je(L){let V=we.get(L).programs;V!==void 0&&(V.forEach(function(Y){Q.releaseProgram(Y)}),L.isShaderMaterial&&Q.releaseShaderCache(L))}this.renderBufferDirect=function(L,V,Y,Z,W,le){V===null&&(V=oe);let _e=W.isMesh&&W.matrixWorld.determinant()<0,Ie=Qx(L,V,Y,Z,W);xe.setMaterial(Z,_e);let Ae=Y.index,Xe=1;if(Z.wireframe===!0){if(Ae=I.getWireframeAttribute(Y),Ae===void 0)return;Xe=2}let Je=Y.drawRange,Ve=Y.attributes.position,st=Je.start*Xe,_t=(Je.start+Je.count)*Xe;le!==null&&(st=Math.max(st,le.start*Xe),_t=Math.min(_t,(le.start+le.count)*Xe)),Ae!==null?(st=Math.max(st,0),_t=Math.min(_t,Ae.count)):Ve!=null&&(st=Math.max(st,0),_t=Math.min(_t,Ve.count));let Bt=_t-st;if(Bt<0||Bt===1/0)return;ve.setup(W,Z,Ie,Y,Ae);let Et,bt=Me;if(Ae!==null&&(Et=U.get(Ae),bt=Ye,bt.setIndex(Et)),W.isMesh)Z.wireframe===!0?(xe.setLineWidth(Z.wireframeLinewidth*it()),bt.setMode(F.LINES)):bt.setMode(F.TRIANGLES);else if(W.isLine){let He=Z.linewidth;He===void 0&&(He=1),xe.setLineWidth(He*it()),W.isLineSegments?bt.setMode(F.LINES):W.isLineLoop?bt.setMode(F.LINE_LOOP):bt.setMode(F.LINE_STRIP)}else W.isPoints?bt.setMode(F.POINTS):W.isSprite&&bt.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)qs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Re.get("WEBGL_multi_draw"))bt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let He=W._multiDrawStarts,Lt=W._multiDrawCounts,ft=W._multiDrawCount,Kn=Ae?U.get(Ae).bytesPerElement:1,ws=we.get(Z).currentProgram.getUniforms();for(let jn=0;jn<ft;jn++)ws.setValue(F,"_gl_DrawID",jn),bt.render(He[jn]/Kn,Lt[jn])}else if(W.isInstancedMesh)bt.renderInstances(st,Bt,W.count);else if(Y.isInstancedBufferGeometry){let He=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Lt=Math.min(Y.instanceCount,He);bt.renderInstances(st,Bt,Lt)}else bt.render(st,Bt)};function At(L,V,Y){L.transparent===!0&&L.side===Ot&&L.forceSinglePass===!1?(L.side=gn,L.needsUpdate=!0,ac(L,V,Y),L.side=Hn,L.needsUpdate=!0,ac(L,V,Y),L.side=Ot):ac(L,V,Y)}this.compile=function(L,V,Y=null){Y===null&&(Y=L),d=ke.get(Y),d.init(V),_.push(d),Y.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),L!==Y&&L.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),d.setupLights();let Z=new Set;return L.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let le=W.material;if(le)if(Array.isArray(le))for(let _e=0;_e<le.length;_e++){let Ie=le[_e];At(Ie,Y,W),Z.add(Ie)}else At(le,Y,W),Z.add(le)}),d=_.pop(),Z},this.compileAsync=function(L,V,Y=null){let Z=this.compile(L,V,Y);return new Promise(W=>{function le(){if(Z.forEach(function(_e){we.get(_e).currentProgram.isReady()&&Z.delete(_e)}),Z.size===0){W(L);return}setTimeout(le,10)}Re.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let gt=null;function Zi(L){gt&&gt(L)}function Li(){Xr.stop()}function $d(){Xr.start()}let Xr=new jm;Xr.setAnimationLoop(Zi),typeof self<"u"&&Xr.setContext(self),this.setAnimationLoop=function(L){gt=L,he.setAnimationLoop(L),L===null?Xr.stop():Xr.start()},he.addEventListener("sessionstart",Li),he.addEventListener("sessionend",$d),this.render=function(L,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(V),V=he.getCamera()),L.isScene===!0&&L.onBeforeRender(v,L,V,T),d=ke.get(L,_.length),d.init(V),_.push(d),H.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),me.setFromProjectionMatrix(H,ui,V.reversedDepth),G=this.localClippingEnabled,re=pe.init(this.clippingPlanes,G),m=j.get(L,y.length),m.init(),y.push(m),he.enabled===!0&&he.isPresenting===!0){let le=v.xr.getDepthSensingMesh();le!==null&&oh(le,V,-1/0,v.sortObjects)}oh(L,V,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(J,ne),Ue=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Ue&&Be.addToRenderList(m,L),this.info.render.frame++,re===!0&&pe.beginShadows();let Y=d.state.shadowsArray;Ne.render(Y,L,V),re===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,W=m.transmissive;if(d.setupLights(),V.isArrayCamera){let le=V.cameras;if(W.length>0)for(let _e=0,Ie=le.length;_e<Ie;_e++){let Ae=le[_e];jd(Z,W,L,Ae)}Ue&&Be.render(L);for(let _e=0,Ie=le.length;_e<Ie;_e++){let Ae=le[_e];Kd(m,L,Ae,Ae.viewport)}}else W.length>0&&jd(Z,W,L,V),Ue&&Be.render(L),Kd(m,L,V);T!==null&&S===0&&(Ge.updateMultisampleRenderTarget(T),Ge.updateRenderTargetMipmap(T)),L.isScene===!0&&L.onAfterRender(v,L,V),ve.resetDefaultState(),w=-1,A=null,_.pop(),_.length>0?(d=_[_.length-1],re===!0&&pe.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function oh(L,V,Y,Z){if(L.visible===!1)return;if(L.layers.test(V.layers)){if(L.isGroup)Y=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(V);else if(L.isLight)d.pushLight(L),L.castShadow&&d.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||me.intersectsSprite(L)){Z&&K.setFromMatrixPosition(L.matrixWorld).applyMatrix4(H);let _e=q.update(L),Ie=L.material;Ie.visible&&m.push(L,_e,Ie,Y,K.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||me.intersectsObject(L))){let _e=q.update(L),Ie=L.material;if(Z&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),K.copy(L.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),K.copy(_e.boundingSphere.center)),K.applyMatrix4(L.matrixWorld).applyMatrix4(H)),Array.isArray(Ie)){let Ae=_e.groups;for(let Xe=0,Je=Ae.length;Xe<Je;Xe++){let Ve=Ae[Xe],st=Ie[Ve.materialIndex];st&&st.visible&&m.push(L,_e,st,Y,K.z,Ve)}}else Ie.visible&&m.push(L,_e,Ie,Y,K.z,null)}}let le=L.children;for(let _e=0,Ie=le.length;_e<Ie;_e++)oh(le[_e],V,Y,Z)}function Kd(L,V,Y,Z){let W=L.opaque,le=L.transmissive,_e=L.transparent;d.setupLightsView(Y),re===!0&&pe.setGlobalState(v.clippingPlanes,Y),Z&&xe.viewport(C.copy(Z)),W.length>0&&oc(W,V,Y),le.length>0&&oc(le,V,Y),_e.length>0&&oc(_e,V,Y),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function jd(L,V,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Z.id]===void 0&&(d.state.transmissionRenderTarget[Z.id]=new fi(1,1,{generateMipmaps:!0,type:Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float")?io:Ai,minFilter:Ur,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let le=d.state.transmissionRenderTarget[Z.id],_e=Z.viewport||C;le.setSize(_e.z*v.transmissionResolutionScale,_e.w*v.transmissionResolutionScale);let Ie=v.getRenderTarget(),Ae=v.getActiveCubeFace(),Xe=v.getActiveMipmapLevel();v.setRenderTarget(le),v.getClearColor(P),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),Ue&&Be.render(Y);let Je=v.toneMapping;v.toneMapping=or;let Ve=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),d.setupLightsView(Z),re===!0&&pe.setGlobalState(v.clippingPlanes,Z),oc(L,Y,Z),Ge.updateMultisampleRenderTarget(le),Ge.updateRenderTargetMipmap(le),Re.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let _t=0,Bt=V.length;_t<Bt;_t++){let Et=V[_t],bt=Et.object,He=Et.geometry,Lt=Et.material,ft=Et.group;if(Lt.side===Ot&&bt.layers.test(Z.layers)){let Kn=Lt.side;Lt.side=gn,Lt.needsUpdate=!0,Qd(bt,Y,Z,He,Lt,ft),Lt.side=Kn,Lt.needsUpdate=!0,st=!0}}st===!0&&(Ge.updateMultisampleRenderTarget(le),Ge.updateRenderTargetMipmap(le))}v.setRenderTarget(Ie,Ae,Xe),v.setClearColor(P,B),Ve!==void 0&&(Z.viewport=Ve),v.toneMapping=Je}function oc(L,V,Y){let Z=V.isScene===!0?V.overrideMaterial:null;for(let W=0,le=L.length;W<le;W++){let _e=L[W],Ie=_e.object,Ae=_e.geometry,Xe=_e.group,Je=_e.material;Je.allowOverride===!0&&Z!==null&&(Je=Z),Ie.layers.test(Y.layers)&&Qd(Ie,V,Y,Ae,Je,Xe)}}function Qd(L,V,Y,Z,W,le){L.onBeforeRender(v,V,Y,Z,W,le),L.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),W.onBeforeRender(v,V,Y,Z,L,le),W.transparent===!0&&W.side===Ot&&W.forceSinglePass===!1?(W.side=gn,W.needsUpdate=!0,v.renderBufferDirect(Y,V,Z,W,L,le),W.side=Hn,W.needsUpdate=!0,v.renderBufferDirect(Y,V,Z,W,L,le),W.side=Ot):v.renderBufferDirect(Y,V,Z,W,L,le),L.onAfterRender(v,V,Y,Z,W,le)}function ac(L,V,Y){V.isScene!==!0&&(V=oe);let Z=we.get(L),W=d.state.lights,le=d.state.shadowsArray,_e=W.state.version,Ie=Q.getParameters(L,W.state,le,V,Y),Ae=Q.getProgramCacheKey(Ie),Xe=Z.programs;Z.environment=L.isMeshStandardMaterial?V.environment:null,Z.fog=V.fog,Z.envMap=(L.isMeshStandardMaterial?Tt:lt).get(L.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&L.envMap===null?V.environmentRotation:L.envMapRotation,Xe===void 0&&(L.addEventListener("dispose",te),Xe=new Map,Z.programs=Xe);let Je=Xe.get(Ae);if(Je!==void 0){if(Z.currentProgram===Je&&Z.lightsStateVersion===_e)return tp(L,Ie),Je}else Ie.uniforms=Q.getUniforms(L),L.onBeforeCompile(Ie,v),Je=Q.acquireProgram(Ie,Ae),Xe.set(Ae,Je),Z.uniforms=Ie.uniforms;let Ve=Z.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ve.clippingPlanes=pe.uniform),tp(L,Ie),Z.needsLights=ty(L),Z.lightsStateVersion=_e,Z.needsLights&&(Ve.ambientLightColor.value=W.state.ambient,Ve.lightProbe.value=W.state.probe,Ve.directionalLights.value=W.state.directional,Ve.directionalLightShadows.value=W.state.directionalShadow,Ve.spotLights.value=W.state.spot,Ve.spotLightShadows.value=W.state.spotShadow,Ve.rectAreaLights.value=W.state.rectArea,Ve.ltc_1.value=W.state.rectAreaLTC1,Ve.ltc_2.value=W.state.rectAreaLTC2,Ve.pointLights.value=W.state.point,Ve.pointLightShadows.value=W.state.pointShadow,Ve.hemisphereLights.value=W.state.hemi,Ve.directionalShadowMap.value=W.state.directionalShadowMap,Ve.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ve.spotShadowMap.value=W.state.spotShadowMap,Ve.spotLightMatrix.value=W.state.spotLightMatrix,Ve.spotLightMap.value=W.state.spotLightMap,Ve.pointShadowMap.value=W.state.pointShadowMap,Ve.pointShadowMatrix.value=W.state.pointShadowMatrix),Z.currentProgram=Je,Z.uniformsList=null,Je}function ep(L){if(L.uniformsList===null){let V=L.currentProgram.getUniforms();L.uniformsList=lo.seqWithValue(V.seq,L.uniforms)}return L.uniformsList}function tp(L,V){let Y=we.get(L);Y.outputColorSpace=V.outputColorSpace,Y.batching=V.batching,Y.batchingColor=V.batchingColor,Y.instancing=V.instancing,Y.instancingColor=V.instancingColor,Y.instancingMorph=V.instancingMorph,Y.skinning=V.skinning,Y.morphTargets=V.morphTargets,Y.morphNormals=V.morphNormals,Y.morphColors=V.morphColors,Y.morphTargetsCount=V.morphTargetsCount,Y.numClippingPlanes=V.numClippingPlanes,Y.numIntersection=V.numClipIntersection,Y.vertexAlphas=V.vertexAlphas,Y.vertexTangents=V.vertexTangents,Y.toneMapping=V.toneMapping}function Qx(L,V,Y,Z,W){V.isScene!==!0&&(V=oe),Ge.resetTextureUnits();let le=V.fog,_e=Z.isMeshStandardMaterial?V.environment:null,Ie=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:rs,Ae=(Z.isMeshStandardMaterial?Tt:lt).get(Z.envMap||_e),Xe=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Je=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ve=!!Y.morphAttributes.position,st=!!Y.morphAttributes.normal,_t=!!Y.morphAttributes.color,Bt=or;Z.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Bt=v.toneMapping);let Et=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,bt=Et!==void 0?Et.length:0,He=we.get(Z),Lt=d.state.lights;if(re===!0&&(G===!0||L!==A)){let In=L===A&&Z.id===w;pe.setState(Z,L,In)}let ft=!1;Z.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Lt.state.version||He.outputColorSpace!==Ie||W.isBatchedMesh&&He.batching===!1||!W.isBatchedMesh&&He.batching===!0||W.isBatchedMesh&&He.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&He.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&He.instancing===!1||!W.isInstancedMesh&&He.instancing===!0||W.isSkinnedMesh&&He.skinning===!1||!W.isSkinnedMesh&&He.skinning===!0||W.isInstancedMesh&&He.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&He.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&He.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&He.instancingMorph===!1&&W.morphTexture!==null||He.envMap!==Ae||Z.fog===!0&&He.fog!==le||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==pe.numPlanes||He.numIntersection!==pe.numIntersection)||He.vertexAlphas!==Xe||He.vertexTangents!==Je||He.morphTargets!==Ve||He.morphNormals!==st||He.morphColors!==_t||He.toneMapping!==Bt||He.morphTargetsCount!==bt)&&(ft=!0):(ft=!0,He.__version=Z.version);let Kn=He.currentProgram;ft===!0&&(Kn=ac(Z,V,W));let ws=!1,jn=!1,Uo=!1,Dt=Kn.getUniforms(),ai=He.uniforms;if(xe.useProgram(Kn.program)&&(ws=!0,jn=!0,Uo=!0),Z.id!==w&&(w=Z.id,jn=!0),ws||A!==L){xe.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Dt.setValue(F,"projectionMatrix",L.projectionMatrix),Dt.setValue(F,"viewMatrix",L.matrixWorldInverse);let kn=Dt.map.cameraPosition;kn!==void 0&&kn.setValue(F,$.setFromMatrixPosition(L.matrixWorld)),be.logarithmicDepthBuffer&&Dt.setValue(F,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Dt.setValue(F,"isOrthographic",L.isOrthographicCamera===!0),A!==L&&(A=L,jn=!0,Uo=!0)}if(W.isSkinnedMesh){Dt.setOptional(F,W,"bindMatrix"),Dt.setOptional(F,W,"bindMatrixInverse");let In=W.skeleton;In&&(In.boneTexture===null&&In.computeBoneTexture(),Dt.setValue(F,"boneTexture",In.boneTexture,Ge))}W.isBatchedMesh&&(Dt.setOptional(F,W,"batchingTexture"),Dt.setValue(F,"batchingTexture",W._matricesTexture,Ge),Dt.setOptional(F,W,"batchingIdTexture"),Dt.setValue(F,"batchingIdTexture",W._indirectTexture,Ge),Dt.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&Dt.setValue(F,"batchingColorTexture",W._colorsTexture,Ge));let ci=Y.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&ue.update(W,Y,Kn),(jn||He.receiveShadow!==W.receiveShadow)&&(He.receiveShadow=W.receiveShadow,Dt.setValue(F,"receiveShadow",W.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(ai.envMap.value=Ae,ai.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&V.environment!==null&&(ai.envMapIntensity.value=V.environmentIntensity),jn&&(Dt.setValue(F,"toneMappingExposure",v.toneMappingExposure),He.needsLights&&ey(ai,Uo),le&&Z.fog===!0&&ie.refreshFogUniforms(ai,le),ie.refreshMaterialUniforms(ai,Z,k,X,d.state.transmissionRenderTarget[L.id]),lo.upload(F,ep(He),ai,Ge)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(lo.upload(F,ep(He),ai,Ge),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Dt.setValue(F,"center",W.center),Dt.setValue(F,"modelViewMatrix",W.modelViewMatrix),Dt.setValue(F,"normalMatrix",W.normalMatrix),Dt.setValue(F,"modelMatrix",W.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let In=Z.uniformsGroups;for(let kn=0,ah=In.length;kn<ah;kn++){let qr=In[kn];nt.update(qr,Kn),nt.bind(qr,Kn)}}return Kn}function ey(L,V){L.ambientLightColor.needsUpdate=V,L.lightProbe.needsUpdate=V,L.directionalLights.needsUpdate=V,L.directionalLightShadows.needsUpdate=V,L.pointLights.needsUpdate=V,L.pointLightShadows.needsUpdate=V,L.spotLights.needsUpdate=V,L.spotLightShadows.needsUpdate=V,L.rectAreaLights.needsUpdate=V,L.hemisphereLights.needsUpdate=V}function ty(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(L,V,Y){let Z=we.get(L);Z.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),we.get(L.texture).__webglTexture=V,we.get(L.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,V){let Y=we.get(L);Y.__webglFramebuffer=V,Y.__useDefaultFramebuffer=V===void 0};let ny=F.createFramebuffer();this.setRenderTarget=function(L,V=0,Y=0){T=L,b=V,S=Y;let Z=!0,W=null,le=!1,_e=!1;if(L){let Ae=we.get(L);if(Ae.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(F.FRAMEBUFFER,null),Z=!1;else if(Ae.__webglFramebuffer===void 0)Ge.setupRenderTarget(L);else if(Ae.__hasExternalTextures)Ge.rebindTextures(L,we.get(L.texture).__webglTexture,we.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Ve=L.depthTexture;if(Ae.__boundDepthTexture!==Ve){if(Ve!==null&&we.has(Ve)&&(L.width!==Ve.image.width||L.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(L)}}let Xe=L.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(_e=!0);let Je=we.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Je[V])?W=Je[V][Y]:W=Je[V],le=!0):L.samples>0&&Ge.useMultisampledRTT(L)===!1?W=we.get(L).__webglMultisampledFramebuffer:Array.isArray(Je)?W=Je[Y]:W=Je,C.copy(L.viewport),E.copy(L.scissor),R=L.scissorTest}else C.copy(z).multiplyScalar(k).floor(),E.copy(ee).multiplyScalar(k).floor(),R=fe;if(Y!==0&&(W=ny),xe.bindFramebuffer(F.FRAMEBUFFER,W)&&Z&&xe.drawBuffers(L,W),xe.viewport(C),xe.scissor(E),xe.setScissorTest(R),le){let Ae=we.get(L.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ae.__webglTexture,Y)}else if(_e){let Ae=V;for(let Xe=0;Xe<L.textures.length;Xe++){let Je=we.get(L.textures[Xe]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Xe,Je.__webglTexture,Y,Ae)}}else if(L!==null&&Y!==0){let Ae=we.get(L.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ae.__webglTexture,Y)}w=-1},this.readRenderTargetPixels=function(L,V,Y,Z,W,le,_e,Ie=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=we.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&_e!==void 0&&(Ae=Ae[_e]),Ae){xe.bindFramebuffer(F.FRAMEBUFFER,Ae);try{let Xe=L.textures[Ie],Je=Xe.format,Ve=Xe.type;if(!be.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=L.width-Z&&Y>=0&&Y<=L.height-W&&(L.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ie),F.readPixels(V,Y,Z,W,Oe.convert(Je),Oe.convert(Ve),le))}finally{let Xe=T!==null?we.get(T).__webglFramebuffer:null;xe.bindFramebuffer(F.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(L,V,Y,Z,W,le,_e,Ie=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=we.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&_e!==void 0&&(Ae=Ae[_e]),Ae)if(V>=0&&V<=L.width-Z&&Y>=0&&Y<=L.height-W){xe.bindFramebuffer(F.FRAMEBUFFER,Ae);let Xe=L.textures[Ie],Je=Xe.format,Ve=Xe.type;if(!be.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,st),F.bufferData(F.PIXEL_PACK_BUFFER,le.byteLength,F.STREAM_READ),L.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ie),F.readPixels(V,Y,Z,W,Oe.convert(Je),Oe.convert(Ve),0);let _t=T!==null?we.get(T).__webglFramebuffer:null;xe.bindFramebuffer(F.FRAMEBUFFER,_t);let Bt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Mm(F,Bt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,st),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,le),F.deleteBuffer(st),F.deleteSync(Bt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,V=null,Y=0){let Z=Math.pow(2,-Y),W=Math.floor(L.image.width*Z),le=Math.floor(L.image.height*Z),_e=V!==null?V.x:0,Ie=V!==null?V.y:0;Ge.setTexture2D(L,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,_e,Ie,W,le),xe.unbindTexture()};let iy=F.createFramebuffer(),ry=F.createFramebuffer();this.copyTextureToTexture=function(L,V,Y=null,Z=null,W=0,le=null){le===null&&(W!==0?(qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=W,W=0):le=0);let _e,Ie,Ae,Xe,Je,Ve,st,_t,Bt,Et=L.isCompressedTexture?L.mipmaps[le]:L.image;if(Y!==null)_e=Y.max.x-Y.min.x,Ie=Y.max.y-Y.min.y,Ae=Y.isBox3?Y.max.z-Y.min.z:1,Xe=Y.min.x,Je=Y.min.y,Ve=Y.isBox3?Y.min.z:0;else{let ci=Math.pow(2,-W);_e=Math.floor(Et.width*ci),Ie=Math.floor(Et.height*ci),L.isDataArrayTexture?Ae=Et.depth:L.isData3DTexture?Ae=Math.floor(Et.depth*ci):Ae=1,Xe=0,Je=0,Ve=0}Z!==null?(st=Z.x,_t=Z.y,Bt=Z.z):(st=0,_t=0,Bt=0);let bt=Oe.convert(V.format),He=Oe.convert(V.type),Lt;V.isData3DTexture?(Ge.setTexture3D(V,0),Lt=F.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ge.setTexture2DArray(V,0),Lt=F.TEXTURE_2D_ARRAY):(Ge.setTexture2D(V,0),Lt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,V.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,V.unpackAlignment);let ft=F.getParameter(F.UNPACK_ROW_LENGTH),Kn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),ws=F.getParameter(F.UNPACK_SKIP_PIXELS),jn=F.getParameter(F.UNPACK_SKIP_ROWS),Uo=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Et.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Et.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Xe),F.pixelStorei(F.UNPACK_SKIP_ROWS,Je),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ve);let Dt=L.isDataArrayTexture||L.isData3DTexture,ai=V.isDataArrayTexture||V.isData3DTexture;if(L.isDepthTexture){let ci=we.get(L),In=we.get(V),kn=we.get(ci.__renderTarget),ah=we.get(In.__renderTarget);xe.bindFramebuffer(F.READ_FRAMEBUFFER,kn.__webglFramebuffer),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,ah.__webglFramebuffer);for(let qr=0;qr<Ae;qr++)Dt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,we.get(L).__webglTexture,W,Ve+qr),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,we.get(V).__webglTexture,le,Bt+qr)),F.blitFramebuffer(Xe,Je,_e,Ie,st,_t,_e,Ie,F.DEPTH_BUFFER_BIT,F.NEAREST);xe.bindFramebuffer(F.READ_FRAMEBUFFER,null),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||L.isRenderTargetTexture||we.has(L)){let ci=we.get(L),In=we.get(V);xe.bindFramebuffer(F.READ_FRAMEBUFFER,iy),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,ry);for(let kn=0;kn<Ae;kn++)Dt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ci.__webglTexture,W,Ve+kn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ci.__webglTexture,W),ai?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,In.__webglTexture,le,Bt+kn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,In.__webglTexture,le),W!==0?F.blitFramebuffer(Xe,Je,_e,Ie,st,_t,_e,Ie,F.COLOR_BUFFER_BIT,F.NEAREST):ai?F.copyTexSubImage3D(Lt,le,st,_t,Bt+kn,Xe,Je,_e,Ie):F.copyTexSubImage2D(Lt,le,st,_t,Xe,Je,_e,Ie);xe.bindFramebuffer(F.READ_FRAMEBUFFER,null),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ai?L.isDataTexture||L.isData3DTexture?F.texSubImage3D(Lt,le,st,_t,Bt,_e,Ie,Ae,bt,He,Et.data):V.isCompressedArrayTexture?F.compressedTexSubImage3D(Lt,le,st,_t,Bt,_e,Ie,Ae,bt,Et.data):F.texSubImage3D(Lt,le,st,_t,Bt,_e,Ie,Ae,bt,He,Et):L.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,le,st,_t,_e,Ie,bt,He,Et.data):L.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,le,st,_t,Et.width,Et.height,bt,Et.data):F.texSubImage2D(F.TEXTURE_2D,le,st,_t,_e,Ie,bt,He,Et);F.pixelStorei(F.UNPACK_ROW_LENGTH,ft),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Kn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ws),F.pixelStorei(F.UNPACK_SKIP_ROWS,jn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Uo),le===0&&V.generateMipmaps&&F.generateMipmap(Lt),xe.unbindTexture()},this.initRenderTarget=function(L){we.get(L).__webglFramebuffer===void 0&&Ge.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Ge.setTextureCube(L,0):L.isData3DTexture?Ge.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Ge.setTexture2DArray(L,0):Ge.setTexture2D(L,0),xe.unbindTexture()},this.resetState=function(){b=0,S=0,T=null,xe.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var ig=Math.pow(2,-24),lu=Symbol("SKIP_GENERATION");function jS(n){return n.index?n.index.count:n.attributes.position.count}function Xn(n){return jS(n)/3}function QS(n,e=ArrayBuffer){return n>65535?new Uint32Array(new e(4*n)):new Uint16Array(new e(2*n))}function rg(n,e){if(!n.index){let t=n.attributes.position.count,i=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,r=QS(t,i);n.setIndex(new ut(r,1));for(let s=0;s<t;s++)r[s]=s}}function Uf(n,e){let t=Xn(n),i=e||n.drawRange,r=i.start/3,s=(i.start+i.count)/3,o=Math.max(0,r),a=Math.min(t,s)-o;return[{offset:Math.floor(o),count:Math.floor(a)}]}function Nf(n,e){if(!n.groups||!n.groups.length)return Uf(n,e);let t=[],i=new Set,r=e||n.drawRange,s=r.start/3,o=(r.start+r.count)/3;for(let c of n.groups){let l=c.start/3,u=(c.start+c.count)/3;i.add(Math.max(s,l)),i.add(Math.min(o,u))}let a=Array.from(i.values()).sort((c,l)=>c-l);for(let c=0;c<a.length-1;c++){let l=a[c],u=a[c+1];t.push({offset:Math.floor(l),count:Math.floor(u-l)})}return t}function sg(n,e){let t=Xn(n),i=Nf(n,e).sort((o,a)=>o.offset-a.offset),r=i[i.length-1];r.count=Math.min(t-r.offset,r.count);let s=0;return i.forEach(({count:o})=>s+=o),t!==s}function uu(n,e,t,i,r){let s=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,u=-1/0,h=1/0,f=1/0,p=1/0,g=-1/0,x=-1/0,m=-1/0;for(let d=e*6,y=(e+t)*6;d<y;d+=6){let _=n[d+0],v=n[d+1],M=_-v,b=_+v;M<s&&(s=M),b>c&&(c=b),_<h&&(h=_),_>g&&(g=_);let S=n[d+2],T=n[d+3],w=S-T,A=S+T;w<o&&(o=w),A>l&&(l=A),S<f&&(f=S),S>x&&(x=S);let C=n[d+4],E=n[d+5],R=C-E,P=C+E;R<a&&(a=R),P>u&&(u=P),C<p&&(p=C),C>m&&(m=C)}i[0]=s,i[1]=o,i[2]=a,i[3]=c,i[4]=l,i[5]=u,r[0]=h,r[1]=f,r[2]=p,r[3]=g,r[4]=x,r[5]=m}function og(n,e=null,t=null,i=null){let r=n.attributes.position,s=n.index?n.index.array:null,o=Xn(n),a=r.normalized,c;e===null?c=new Float32Array(o*6):c=e,t=t||0,i=i||o;let l=r.array,u=r.offset||0,h=3;r.isInterleavedBufferAttribute&&(h=r.data.stride);let f=["getX","getY","getZ"];for(let p=t;p<t+i;p++){let g=p*3,x=p*6,m=g+0,d=g+1,y=g+2;s&&(m=s[m],d=s[d],y=s[y]),a||(m=m*h+u,d=d*h+u,y=y*h+u);for(let _=0;_<3;_++){let v,M,b;a?(v=r[f[_]](m),M=r[f[_]](d),b=r[f[_]](y)):(v=l[m+_],M=l[d+_],b=l[y+_]);let S=v;M<S&&(S=M),b<S&&(S=b);let T=v;M>T&&(T=M),b>T&&(T=b);let w=(T-S)/2,A=_*2;c[x+A+0]=S+w,c[x+A+1]=w+(Math.abs(S)+w)*ig}}return c}function St(n,e,t){return t.min.x=e[n],t.min.y=e[n+1],t.min.z=e[n+2],t.max.x=e[n+3],t.max.y=e[n+4],t.max.z=e[n+5],t}function Ff(n){let e=-1,t=-1/0;for(let i=0;i<3;i++){let r=n[i+3]-n[i];r>t&&(t=r,e=i)}return e}function Bf(n,e){e.set(n)}function Of(n,e,t){let i,r;for(let s=0;s<3;s++){let o=s+3;i=n[s],r=e[s],t[s]=i<r?i:r,i=n[o],r=e[o],t[o]=i>r?i:r}}function Ta(n,e,t){for(let i=0;i<3;i++){let r=e[n+2*i],s=e[n+2*i+1],o=r-s,a=r+s;o<t[i]&&(t[i]=o),a>t[i+3]&&(t[i+3]=a)}}function po(n){let e=n[3]-n[0],t=n[4]-n[1],i=n[5]-n[2];return 2*(e*t+t*i+i*e)}var lr=32,tw=(n,e)=>n.candidate-e.candidate,Nr=new Array(lr).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),hu=new Float32Array(6);function lg(n,e,t,i,r,s){let o=-1,a=0;if(s===0)o=Ff(e),o!==-1&&(a=(e[o]+e[o+3])/2);else if(s===1)o=Ff(n),o!==-1&&(a=nw(t,i,r,o));else if(s===2){let c=po(n),l=1.25*r,u=i*6,h=(i+r)*6;for(let f=0;f<3;f++){let p=e[f],m=(e[f+3]-p)/lr;if(r<lr/4){let d=[...Nr];d.length=r;let y=0;for(let v=u;v<h;v+=6,y++){let M=d[y];M.candidate=t[v+2*f],M.count=0;let{bounds:b,leftCacheBounds:S,rightCacheBounds:T}=M;for(let w=0;w<3;w++)T[w]=1/0,T[w+3]=-1/0,S[w]=1/0,S[w+3]=-1/0,b[w]=1/0,b[w+3]=-1/0;Ta(v,t,b)}d.sort(tw);let _=r;for(let v=0;v<_;v++){let M=d[v];for(;v+1<_&&d[v+1].candidate===M.candidate;)d.splice(v+1,1),_--}for(let v=u;v<h;v+=6){let M=t[v+2*f];for(let b=0;b<_;b++){let S=d[b];M>=S.candidate?Ta(v,t,S.rightCacheBounds):(Ta(v,t,S.leftCacheBounds),S.count++)}}for(let v=0;v<_;v++){let M=d[v],b=M.count,S=r-M.count,T=M.leftCacheBounds,w=M.rightCacheBounds,A=0;b!==0&&(A=po(T)/c);let C=0;S!==0&&(C=po(w)/c);let E=1+1.25*(A*b+C*S);E<l&&(o=f,l=E,a=M.candidate)}}else{for(let _=0;_<lr;_++){let v=Nr[_];v.count=0,v.candidate=p+m+_*m;let M=v.bounds;for(let b=0;b<3;b++)M[b]=1/0,M[b+3]=-1/0}for(let _=u;_<h;_+=6){let b=~~((t[_+2*f]-p)/m);b>=lr&&(b=lr-1);let S=Nr[b];S.count++,Ta(_,t,S.bounds)}let d=Nr[lr-1];Bf(d.bounds,d.rightCacheBounds);for(let _=lr-2;_>=0;_--){let v=Nr[_],M=Nr[_+1];Of(v.bounds,M.rightCacheBounds,v.rightCacheBounds)}let y=0;for(let _=0;_<lr-1;_++){let v=Nr[_],M=v.count,b=v.bounds,T=Nr[_+1].rightCacheBounds;M!==0&&(y===0?Bf(b,hu):Of(b,hu,hu)),y+=M;let w=0,A=0;y!==0&&(w=po(hu)/c);let C=r-y;C!==0&&(A=po(T)/c);let E=1+1.25*(w*y+A*C);E<l&&(o=f,l=E,a=v.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${s} used.`);return{axis:o,pos:a}}function nw(n,e,t,i){let r=0;for(let s=e,o=e+t;s<o;s++)r+=n[s*6+i*2];return r/t}var mo=class{constructor(){this.boundingData=new Float32Array(6)}};function ug(n,e,t,i,r,s){let o=i,a=i+r-1,c=s.pos,l=s.axis*2;for(;;){for(;o<=a&&t[o*6+l]<c;)o++;for(;o<=a&&t[a*6+l]>=c;)a--;if(o<a){for(let u=0;u<3;u++){let h=e[o*3+u];e[o*3+u]=e[a*3+u],e[a*3+u]=h}for(let u=0;u<6;u++){let h=t[o*6+u];t[o*6+u]=t[a*6+u],t[a*6+u]=h}o++,a--}else return o}}function hg(n,e,t,i,r,s){let o=i,a=i+r-1,c=s.pos,l=s.axis*2;for(;;){for(;o<=a&&t[o*6+l]<c;)o++;for(;o<=a&&t[a*6+l]>=c;)a--;if(o<a){let u=n[o];n[o]=n[a],n[a]=u;for(let h=0;h<6;h++){let f=t[o*6+h];t[o*6+h]=t[a*6+h],t[a*6+h]=f}o++,a--}else return o}}function Nt(n,e){return e[n+15]===65535}function Gt(n,e){return e[n+6]}function Kt(n,e){return e[n+14]}function cn(n){return n+8}function ln(n,e){return e[n+6]}function fu(n,e){return e[n+7]}var fg,Aa,du,dg,iw=Math.pow(2,32);function pu(n){return"count"in n?1:1+pu(n.left)+pu(n.right)}function pg(n,e,t){return fg=new Float32Array(t),Aa=new Uint32Array(t),du=new Uint16Array(t),dg=new Uint8Array(t),kf(n,e)}function kf(n,e){let t=n/4,i=n/2,r="count"in e,s=e.boundingData;for(let o=0;o<6;o++)fg[t+o]=s[o];if(r)if(e.buffer){let o=e.buffer;dg.set(new Uint8Array(o),n);for(let a=n,c=n+o.byteLength;a<c;a+=32){let l=a/2;Nt(l,du)||(Aa[a/4+6]+=t)}return n+o.byteLength}else{let o=e.offset,a=e.count;return Aa[t+6]=o,du[i+14]=a,du[i+15]=65535,n+32}else{let o=e.left,a=e.right,c=e.splitAxis,l;if(l=kf(n+32,o),l/4>iw)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return Aa[t+6]=l/4,l=kf(l,a),Aa[t+7]=c,l}}function rw(n,e){let t=(n.index?n.index.count:n.attributes.position.count)/3,i=t>2**16,r=i?4:2,s=e?new SharedArrayBuffer(t*r):new ArrayBuffer(t*r),o=i?new Uint32Array(s):new Uint16Array(s);for(let a=0,c=o.length;a<c;a++)o[a]=a;return o}function sw(n,e,t,i,r){let{maxDepth:s,verbose:o,maxLeafTris:a,strategy:c,onProgress:l,indirect:u}=r,h=n._indirectBuffer,f=n.geometry,p=f.index?f.index.array:null,g=u?hg:ug,x=Xn(f),m=new Float32Array(6),d=!1,y=new mo;return uu(e,t,i,y.boundingData,m),v(y,t,i,m),y;function _(M){l&&l(M/x)}function v(M,b,S,T=null,w=0){if(!d&&w>=s&&(d=!0,o&&(console.warn(`MeshBVH: Max depth of ${s} reached when generating BVH. Consider increasing maxDepth.`),console.warn(f))),S<=a||w>=s)return _(b+S),M.offset=b,M.count=S,M;let A=lg(M.boundingData,T,e,b,S,c);if(A.axis===-1)return _(b+S),M.offset=b,M.count=S,M;let C=g(h,p,e,b,S,A);if(C===b||C===b+S)_(b+S),M.offset=b,M.count=S;else{M.splitAxis=A.axis;let E=new mo,R=b,P=C-b;M.left=E,uu(e,R,P,E.boundingData,m),v(E,R,P,m,w+1);let B=new mo,N=C,X=S-P;M.right=B,uu(e,N,X,B.boundingData,m),v(B,N,X,m,w+1)}return M}}function mg(n,e){let t=n.geometry;e.indirect&&(n._indirectBuffer=rw(t,e.useSharedArrayBuffer),sg(t,e.range)&&!e.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),n._indirectBuffer||rg(t,e);let i=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,r=Uf(t,e.range),s=og(t,null,r[0].offset,r[0].count),o=e.indirect?r:Nf(t,e.range);n._roots=o.map(a=>{let c=sw(n,s,a.offset,a.count,e),l=pu(c),u=new i(32*l);return pg(0,c,u),u})}var qn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let i=1/0,r=-1/0;for(let s=0,o=e.length;s<o;s++){let c=e[s][t];i=c<i?c:i,r=c>r?c:r}this.min=i,this.max=r}setFromPoints(e,t){let i=1/0,r=-1/0;for(let s=0,o=t.length;s<o;s++){let a=t[s],c=e.dot(a);i=c<i?c:i,r=c>r?c:r}this.min=i,this.max=r}isSeparated(e){return this.min>e.max||e.min>this.max}};qn.prototype.setFromBox=(function(){let n=new D;return function(t,i){let r=i.min,s=i.max,o=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let u=0;u<=1;u++){n.x=r.x*c+s.x*(1-c),n.y=r.y*l+s.y*(1-l),n.z=r.z*u+s.z*(1-u);let h=t.dot(n);o=Math.min(h,o),a=Math.max(h,a)}this.min=o,this.max=a}})();var cC=(function(){let n=new qn;return function(t,i){let r=t.points,s=t.satAxes,o=t.satBounds,a=i.points,c=i.satAxes,l=i.satBounds;for(let u=0;u<3;u++){let h=o[u],f=s[u];if(n.setFromPoints(f,a),h.isSeparated(n))return!1}for(let u=0;u<3;u++){let h=l[u],f=c[u];if(n.setFromPoints(f,r),h.isSeparated(n))return!1}}})();var ow=(function(){let n=new D,e=new D,t=new D;return function(r,s,o){let a=r.start,c=n,l=s.start,u=e;t.subVectors(a,l),n.subVectors(r.end,r.start),e.subVectors(s.end,s.start);let h=t.dot(u),f=u.dot(c),p=u.dot(u),g=t.dot(c),m=c.dot(c)*p-f*f,d,y;m!==0?d=(h*f-g*p)/m:d=0,y=(h+d*f)/p,o.x=d,o.y=y}})(),Ca=(function(){let n=new Ze,e=new D,t=new D;return function(r,s,o,a){ow(r,s,n);let c=n.x,l=n.y;if(c>=0&&c<=1&&l>=0&&l<=1){r.at(c,o),s.at(l,a);return}else if(c>=0&&c<=1){l<0?s.at(0,a):s.at(1,a),r.closestPointToPoint(a,!0,o);return}else if(l>=0&&l<=1){c<0?r.at(0,o):r.at(1,o),s.closestPointToPoint(o,!0,a);return}else{let u;c<0?u=r.start:u=r.end;let h;l<0?h=s.start:h=s.end;let f=e,p=t;if(r.closestPointToPoint(h,!0,e),s.closestPointToPoint(u,!0,t),f.distanceToSquared(h)<=p.distanceToSquared(u)){o.copy(f),a.copy(h);return}else{o.copy(u),a.copy(p);return}}}})(),gg=(function(){let n=new D,e=new D,t=new dn,i=new Dn;return function(s,o){let{radius:a,center:c}=s,{a:l,b:u,c:h}=o;if(i.start=l,i.end=u,i.closestPointToPoint(c,!0,n).distanceTo(c)<=a||(i.start=l,i.end=h,i.closestPointToPoint(c,!0,n).distanceTo(c)<=a)||(i.start=u,i.end=h,i.closestPointToPoint(c,!0,n).distanceTo(c)<=a))return!0;let x=o.getPlane(t);if(Math.abs(x.distanceToPoint(c))<=a){let d=x.projectPoint(c,e);if(o.containsPoint(d))return!0}return!1}})();var aw=["x","y","z"],ur=1e-15,xg=ur*ur;function di(n){return Math.abs(n)<ur}var xn=class extends pn{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new D),this.satBounds=new Array(4).fill().map(()=>new qn),this.points=[this.a,this.b,this.c],this.plane=new dn,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new Dn,this.needsUpdate=!0}intersectsSphere(e){return gg(e,this)}update(){let e=this.a,t=this.b,i=this.c,r=this.points,s=this.satAxes,o=this.satBounds,a=s[0],c=o[0];this.getNormal(a),c.setFromPoints(a,r);let l=s[1],u=o[1];l.subVectors(e,t),u.setFromPoints(l,r);let h=s[2],f=o[2];h.subVectors(t,i),f.setFromPoints(h,r);let p=s[3],g=o[3];p.subVectors(i,e),g.setFromPoints(p,r);let x=l.length(),m=h.length(),d=p.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,x<ur?m<ur||d<ur?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(i)):m<ur?d<ur?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):d<ur&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(i),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(a,e),this.needsUpdate=!1}};xn.prototype.closestPointToSegment=(function(){let n=new D,e=new D,t=new Dn;return function(r,s=null,o=null){let{start:a,end:c}=r,l=this.points,u,h=1/0;for(let f=0;f<3;f++){let p=(f+1)%3;t.start.copy(l[f]),t.end.copy(l[p]),Ca(t,r,n,e),u=n.distanceToSquared(e),u<h&&(h=u,s&&s.copy(n),o&&o.copy(e))}return this.closestPointToPoint(a,n),u=a.distanceToSquared(n),u<h&&(h=u,s&&s.copy(n),o&&o.copy(a)),this.closestPointToPoint(c,n),u=c.distanceToSquared(n),u<h&&(h=u,s&&s.copy(n),o&&o.copy(c)),Math.sqrt(h)}})();xn.prototype.intersectsTriangle=(function(){let n=new xn,e=new qn,t=new qn,i=new D,r=new D,s=new D,o=new D,a=new Dn,c=new Dn,l=new D,u=new Ze,h=new Ze;function f(_,v,M,b){let S=i;!_.isDegenerateIntoPoint&&!_.isDegenerateIntoSegment?S.copy(_.plane.normal):S.copy(v.plane.normal);let T=_.satBounds,w=_.satAxes;for(let E=1;E<4;E++){let R=T[E],P=w[E];if(e.setFromPoints(P,v.points),R.isSeparated(e)||(o.copy(S).cross(P),e.setFromPoints(o,_.points),t.setFromPoints(o,v.points),e.isSeparated(t)))return!1}let A=v.satBounds,C=v.satAxes;for(let E=1;E<4;E++){let R=A[E],P=C[E];if(e.setFromPoints(P,_.points),R.isSeparated(e)||(o.crossVectors(S,P),e.setFromPoints(o,_.points),t.setFromPoints(o,v.points),e.isSeparated(t)))return!1}return M&&(b||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),M.start.set(0,0,0),M.end.set(0,0,0)),!0}function p(_,v,M,b,S,T,w,A,C,E,R){let P=w/(w-A);E.x=b+(S-b)*P,R.start.subVectors(v,_).multiplyScalar(P).add(_),P=w/(w-C),E.y=b+(T-b)*P,R.end.subVectors(M,_).multiplyScalar(P).add(_)}function g(_,v,M,b,S,T,w,A,C,E,R){if(S>0)p(_.c,_.a,_.b,b,v,M,C,w,A,E,R);else if(T>0)p(_.b,_.a,_.c,M,v,b,A,w,C,E,R);else if(A*C>0||w!=0)p(_.a,_.b,_.c,v,M,b,w,A,C,E,R);else if(A!=0)p(_.b,_.a,_.c,M,v,b,A,w,C,E,R);else if(C!=0)p(_.c,_.a,_.b,b,v,M,C,w,A,E,R);else return!0;return!1}function x(_,v,M,b){let S=v.degenerateSegment,T=_.plane.distanceToPoint(S.start),w=_.plane.distanceToPoint(S.end);return di(T)?di(w)?f(_,v,M,b):(M&&(M.start.copy(S.start),M.end.copy(S.start)),_.containsPoint(S.start)):di(w)?(M&&(M.start.copy(S.end),M.end.copy(S.end)),_.containsPoint(S.end)):_.plane.intersectLine(S,i)!=null?(M&&(M.start.copy(i),M.end.copy(i)),_.containsPoint(i)):!1}function m(_,v,M){let b=v.a;return di(_.plane.distanceToPoint(b))&&_.containsPoint(b)?(M&&(M.start.copy(b),M.end.copy(b)),!0):!1}function d(_,v,M){let b=_.degenerateSegment,S=v.a;return b.closestPointToPoint(S,!0,i),S.distanceToSquared(i)<xg?(M&&(M.start.copy(S),M.end.copy(S)),!0):!1}function y(_,v,M,b){if(_.isDegenerateIntoSegment)if(v.isDegenerateIntoSegment){let S=_.degenerateSegment,T=v.degenerateSegment,w=r,A=s;S.delta(w),T.delta(A);let C=i.subVectors(T.start,S.start),E=w.x*A.y-w.y*A.x;if(di(E))return!1;let R=(C.x*A.y-C.y*A.x)/E,P=-(w.x*C.y-w.y*C.x)/E;if(R<0||R>1||P<0||P>1)return!1;let B=S.start.z+w.z*R,N=T.start.z+A.z*P;return di(B-N)?(M&&(M.start.copy(S.start).addScaledVector(w,R),M.end.copy(S.start).addScaledVector(w,R)),!0):!1}else return v.isDegenerateIntoPoint?d(_,v,M):x(v,_,M,b);else{if(_.isDegenerateIntoPoint)return v.isDegenerateIntoPoint?v.a.distanceToSquared(_.a)<xg?(M&&(M.start.copy(_.a),M.end.copy(_.a)),!0):!1:v.isDegenerateIntoSegment?d(v,_,M):m(v,_,M);if(v.isDegenerateIntoPoint)return m(_,v,M);if(v.isDegenerateIntoSegment)return x(_,v,M,b)}}return function(v,M=null,b=!1){this.needsUpdate&&this.update(),v.isExtendedTriangle?v.needsUpdate&&v.update():(n.copy(v),n.update(),v=n);let S=y(this,v,M,b);if(S!==void 0)return S;let T=this.plane,w=v.plane,A=w.distanceToPoint(this.a),C=w.distanceToPoint(this.b),E=w.distanceToPoint(this.c);di(A)&&(A=0),di(C)&&(C=0),di(E)&&(E=0);let R=A*C,P=A*E;if(R>0&&P>0)return!1;let B=T.distanceToPoint(v.a),N=T.distanceToPoint(v.b),X=T.distanceToPoint(v.c);di(B)&&(B=0),di(N)&&(N=0),di(X)&&(X=0);let k=B*N,J=B*X;if(k>0&&J>0)return!1;r.copy(T.normal),s.copy(w.normal);let ne=r.cross(s),z=0,ee=Math.abs(ne.x),fe=Math.abs(ne.y);fe>ee&&(ee=fe,z=1),Math.abs(ne.z)>ee&&(z=2);let re=aw[z],G=this.a[re],H=this.b[re],$=this.c[re],K=v.a[re],oe=v.b[re],Ue=v.c[re];if(g(this,G,H,$,R,P,A,C,E,u,a))return f(this,v,M,b);if(g(v,K,oe,Ue,k,J,B,N,X,h,c))return f(this,v,M,b);if(u.y<u.x){let it=u.y;u.y=u.x,u.x=it,l.copy(a.start),a.start.copy(a.end),a.end.copy(l)}if(h.y<h.x){let it=h.y;h.y=h.x,h.x=it,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<h.x||h.y<u.x?!1:(M&&(h.x>u.x?M.start.copy(c.start):M.start.copy(a.start),h.y<u.y?M.end.copy(c.end):M.end.copy(a.end)),!0)}})();xn.prototype.distanceToPoint=(function(){let n=new D;return function(t){return this.closestPointToPoint(t,n),t.distanceTo(n)}})();xn.prototype.distanceToTriangle=(function(){let n=new D,e=new D,t=["a","b","c"],i=new Dn,r=new Dn;return function(o,a=null,c=null){let l=a||c?i:null;if(this.intersectsTriangle(o,l))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let u=1/0;for(let h=0;h<3;h++){let f,p=t[h],g=o[p];this.closestPointToPoint(g,n),f=g.distanceToSquared(n),f<u&&(u=f,a&&a.copy(n),c&&c.copy(g));let x=this[p];o.closestPointToPoint(x,n),f=x.distanceToSquared(n),f<u&&(u=f,a&&a.copy(x),c&&c.copy(n))}for(let h=0;h<3;h++){let f=t[h],p=t[(h+1)%3];i.set(this[f],this[p]);for(let g=0;g<3;g++){let x=t[g],m=t[(g+1)%3];r.set(o[x],o[m]),Ca(i,r,n,e);let d=n.distanceToSquared(e);d<u&&(u=d,a&&a.copy(n),c&&c.copy(e))}}return Math.sqrt(u)}})();var zt=class{constructor(e,t,i){this.isOrientedBox=!0,this.min=new D,this.max=new D,this.matrix=new De,this.invMatrix=new De,this.points=new Array(8).fill().map(()=>new D),this.satAxes=new Array(3).fill().map(()=>new D),this.satBounds=new Array(3).fill().map(()=>new qn),this.alignedSatBounds=new Array(3).fill().map(()=>new qn),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),i&&this.matrix.copy(i)}set(e,t,i){this.min.copy(e),this.max.copy(t),this.matrix.copy(i),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};zt.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,i=this.max,r=this.points;for(let l=0;l<=1;l++)for(let u=0;u<=1;u++)for(let h=0;h<=1;h++){let f=1*l|2*u|4*h,p=r[f];p.x=l?i.x:t.x,p.y=u?i.y:t.y,p.z=h?i.z:t.z,p.applyMatrix4(e)}let s=this.satBounds,o=this.satAxes,a=r[0];for(let l=0;l<3;l++){let u=o[l],h=s[l],f=1<<l,p=r[f];u.subVectors(a,p),h.setFromPoints(u,r)}let c=this.alignedSatBounds;c[0].setFromPointsField(r,"x"),c[1].setFromPointsField(r,"y"),c[2].setFromPointsField(r,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();zt.prototype.intersectsBox=(function(){let n=new qn;return function(t){this.needsUpdate&&this.update();let i=t.min,r=t.max,s=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(n.min=i.x,n.max=r.x,a[0].isSeparated(n)||(n.min=i.y,n.max=r.y,a[1].isSeparated(n))||(n.min=i.z,n.max=r.z,a[2].isSeparated(n)))return!1;for(let c=0;c<3;c++){let l=o[c],u=s[c];if(n.setFromBox(l,t),u.isSeparated(n))return!1}return!0}})();zt.prototype.intersectsTriangle=(function(){let n=new xn,e=new Array(3),t=new qn,i=new qn,r=new D;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(n.copy(o),n.update(),o=n);let a=this.satBounds,c=this.satAxes;e[0]=o.a,e[1]=o.b,e[2]=o.c;for(let f=0;f<3;f++){let p=a[f],g=c[f];if(t.setFromPoints(g,e),p.isSeparated(t))return!1}let l=o.satBounds,u=o.satAxes,h=this.points;for(let f=0;f<3;f++){let p=l[f],g=u[f];if(t.setFromPoints(g,h),p.isSeparated(t))return!1}for(let f=0;f<3;f++){let p=c[f];for(let g=0;g<4;g++){let x=u[g];if(r.crossVectors(p,x),t.setFromPoints(r,e),i.setFromPoints(r,h),t.isSeparated(i))return!1}}return!0}})();zt.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();zt.prototype.distanceToPoint=(function(){let n=new D;return function(t){return this.closestPointToPoint(t,n),t.distanceTo(n)}})();zt.prototype.distanceToBox=(function(){let n=["x","y","z"],e=new Array(12).fill().map(()=>new Dn),t=new Array(12).fill().map(()=>new Dn),i=new D,r=new D;return function(o,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||l)&&(o.getCenter(r),this.closestPointToPoint(r,i),o.closestPointToPoint(i,r),c&&c.copy(i),l&&l.copy(r)),0;let u=a*a,h=o.min,f=o.max,p=this.points,g=1/0;for(let m=0;m<8;m++){let d=p[m];r.copy(d).clamp(h,f);let y=d.distanceToSquared(r);if(y<g&&(g=y,c&&c.copy(d),l&&l.copy(r),y<u))return Math.sqrt(y)}let x=0;for(let m=0;m<3;m++)for(let d=0;d<=1;d++)for(let y=0;y<=1;y++){let _=(m+1)%3,v=(m+2)%3,M=d<<_|y<<v,b=1<<m|d<<_|y<<v,S=p[M],T=p[b];e[x].set(S,T);let A=n[m],C=n[_],E=n[v],R=t[x],P=R.start,B=R.end;P[A]=h[A],P[C]=d?h[C]:f[C],P[E]=y?h[E]:f[C],B[A]=f[A],B[C]=d?h[C]:f[C],B[E]=y?h[E]:f[C],x++}for(let m=0;m<=1;m++)for(let d=0;d<=1;d++)for(let y=0;y<=1;y++){r.x=m?f.x:h.x,r.y=d?f.y:h.y,r.z=y?f.z:h.z,this.closestPointToPoint(r,i);let _=r.distanceToSquared(i);if(_<g&&(g=_,c&&c.copy(i),l&&l.copy(r),_<u))return Math.sqrt(_)}for(let m=0;m<12;m++){let d=e[m];for(let y=0;y<12;y++){let _=t[y];Ca(d,_,i,r);let v=i.distanceToSquared(r);if(v<g&&(g=v,c&&c.copy(i),l&&l.copy(r),v<u))return Math.sqrt(v)}}return Math.sqrt(g)}})();var Fr=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}};var zf=class extends Fr{constructor(){super(()=>new xn)}},Un=new zf;var Vf=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=i=>{t&&e.push(t),t=i,this.float32Array=new Float32Array(i),this.uint16Array=new Uint16Array(i),this.uint32Array=new Uint32Array(i)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},ht=new Vf;var Br,xo,go=[],gu=new Fr(()=>new at);function yg(n,e,t,i,r,s){Br=gu.getPrimitive(),xo=gu.getPrimitive(),go.push(Br,xo),ht.setBuffer(n._roots[e]);let o=Hf(0,n.geometry,t,i,r,s);ht.clearBuffer(),gu.releasePrimitive(Br),gu.releasePrimitive(xo),go.pop(),go.pop();let a=go.length;return a>0&&(xo=go[a-1],Br=go[a-2]),o}function Hf(n,e,t,i,r=null,s=0,o=0){let{float32Array:a,uint16Array:c,uint32Array:l}=ht,u=n*2;if(Nt(u,c)){let f=Gt(n,l),p=Kt(u,c);return St(n,a,Br),i(f,p,!1,o,s+n,Br)}else{let A=function(E){let{uint16Array:R,uint32Array:P}=ht,B=E*2;for(;!Nt(B,R);)E=cn(E),B=E*2;return Gt(E,P)},C=function(E){let{uint16Array:R,uint32Array:P}=ht,B=E*2;for(;!Nt(B,R);)E=ln(E,P),B=E*2;return Gt(E,P)+Kt(B,R)},f=cn(n),p=ln(n,l),g=f,x=p,m,d,y,_;if(r&&(y=Br,_=xo,St(g,a,y),St(x,a,_),m=r(y),d=r(_),d<m)){g=p,x=f;let E=m;m=d,d=E,y=_}y||(y=Br,St(g,a,y));let v=Nt(g*2,c),M=t(y,v,m,o+1,s+g),b;if(M===2){let E=A(g),P=C(g)-E;b=i(E,P,!0,o+1,s+g,y)}else b=M&&Hf(g,e,t,i,r,s,o+1);if(b)return!0;_=xo,St(x,a,_);let S=Nt(x*2,c),T=t(_,S,d,o+1,s+x),w;if(T===2){let E=A(x),P=C(x)-E;w=i(E,P,!0,o+1,s+x,_)}else w=T&&Hf(x,e,t,i,r,s,o+1);return!!w}}var Ra=new D,Wf=new D;function vg(n,e,t={},i=0,r=1/0){let s=i*i,o=r*r,a=1/0,c=null;if(n.shapecast({boundsTraverseOrder:u=>(Ra.copy(e).clamp(u.min,u.max),Ra.distanceToSquared(e)),intersectsBounds:(u,h,f)=>f<a&&f<o,intersectsTriangle:(u,h)=>{u.closestPointToPoint(e,Ra);let f=e.distanceToSquared(Ra);return f<a&&(Wf.copy(Ra),a=f,c=h),f<s}}),a===1/0)return null;let l=Math.sqrt(a);return t.point?t.point.copy(Wf):t.point=Wf.clone(),t.distance=l,t.faceIndex=c,t}var xu=parseInt("180")>=169,lw=parseInt("180")<=161,ms=new D,gs=new D,xs=new D,yu=new Ze,vu=new Ze,_u=new Ze,_g=new D,Mg=new D,bg=new D,Ia=new D;function uw(n,e,t,i,r,s,o,a){let c;if(s===gn?c=n.intersectTriangle(i,t,e,!0,r):c=n.intersectTriangle(e,t,i,s!==Ot,r),c===null)return null;let l=n.origin.distanceTo(r);return l<o||l>a?null:{distance:l,point:r.clone()}}function hw(n,e,t,i,r,s,o,a,c,l,u){ms.fromBufferAttribute(e,s),gs.fromBufferAttribute(e,o),xs.fromBufferAttribute(e,a);let h=uw(n,ms,gs,xs,Ia,c,l,u);if(h){if(i){yu.fromBufferAttribute(i,s),vu.fromBufferAttribute(i,o),_u.fromBufferAttribute(i,a),h.uv=new Ze;let p=pn.getInterpolation(Ia,ms,gs,xs,yu,vu,_u,h.uv);xu||(h.uv=p)}if(r){yu.fromBufferAttribute(r,s),vu.fromBufferAttribute(r,o),_u.fromBufferAttribute(r,a),h.uv1=new Ze;let p=pn.getInterpolation(Ia,ms,gs,xs,yu,vu,_u,h.uv1);xu||(h.uv1=p),lw&&(h.uv2=h.uv1)}if(t){_g.fromBufferAttribute(t,s),Mg.fromBufferAttribute(t,o),bg.fromBufferAttribute(t,a),h.normal=new D;let p=pn.getInterpolation(Ia,ms,gs,xs,_g,Mg,bg,h.normal);h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1),xu||(h.normal=p)}let f={a:s,b:o,c:a,normal:new D,materialIndex:0};if(pn.getNormal(ms,gs,xs,f.normal),h.face=f,h.faceIndex=s,xu){let p=new D;pn.getBarycoord(Ia,ms,gs,xs,p),h.barycoord=p}}return h}function yo(n,e,t,i,r,s,o){let a=i*3,c=a+0,l=a+1,u=a+2,h=n.index;n.index&&(c=h.getX(c),l=h.getX(l),u=h.getX(u));let{position:f,normal:p,uv:g,uv1:x}=n.attributes,m=hw(t,f,p,g,x,c,l,u,e,s,o);return m?(m.faceIndex=i,r&&r.push(m),m):null}function wt(n,e,t,i){let r=n.a,s=n.b,o=n.c,a=e,c=e+1,l=e+2;t&&(a=t.getX(a),c=t.getX(c),l=t.getX(l)),r.x=i.getX(a),r.y=i.getY(a),r.z=i.getZ(a),s.x=i.getX(c),s.y=i.getY(c),s.z=i.getZ(c),o.x=i.getX(l),o.y=i.getY(l),o.z=i.getZ(l)}function Sg(n,e,t,i,r,s,o,a){let{geometry:c,_indirectBuffer:l}=n;for(let u=i,h=i+r;u<h;u++)yo(c,e,t,u,s,o,a)}function wg(n,e,t,i,r,s,o){let{geometry:a,_indirectBuffer:c}=n,l=1/0,u=null;for(let h=i,f=i+r;h<f;h++){let p;p=yo(a,e,t,h,null,s,o),p&&p.distance<l&&(u=p,l=p.distance)}return u}function Tg(n,e,t,i,r,s,o){let{geometry:a}=t,{index:c}=a,l=a.attributes.position;for(let u=n,h=e+n;u<h;u++){let f;if(f=u,wt(o,f*3,c,l),o.needsUpdate=!0,i(o,f,r,s))return!0}return!1}function Ag(n,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=n.geometry,i=t.index?t.index.array:null,r=t.attributes.position,s,o,a,c,l=0,u=n._roots;for(let f=0,p=u.length;f<p;f++)s=u[f],o=new Uint32Array(s),a=new Uint16Array(s),c=new Float32Array(s),h(0,l),l+=s.byteLength;function h(f,p,g=!1){let x=f*2;if(a[x+15]===65535){let d=o[f+6],y=a[x+14],_=1/0,v=1/0,M=1/0,b=-1/0,S=-1/0,T=-1/0;for(let w=3*d,A=3*(d+y);w<A;w++){let C=i[w],E=r.getX(C),R=r.getY(C),P=r.getZ(C);E<_&&(_=E),E>b&&(b=E),R<v&&(v=R),R>S&&(S=R),P<M&&(M=P),P>T&&(T=P)}return c[f+0]!==_||c[f+1]!==v||c[f+2]!==M||c[f+3]!==b||c[f+4]!==S||c[f+5]!==T?(c[f+0]=_,c[f+1]=v,c[f+2]=M,c[f+3]=b,c[f+4]=S,c[f+5]=T,!0):!1}else{let d=f+8,y=o[f+6],_=d+p,v=y+p,M=g,b=!1,S=!1;e?M||(b=e.has(_),S=e.has(v),M=!b&&!S):(b=!0,S=!0);let T=M||b,w=M||S,A=!1;T&&(A=h(d,p,M));let C=!1;w&&(C=h(y,p,M));let E=A||C;if(E)for(let R=0;R<3;R++){let P=d+R,B=y+R,N=c[P],X=c[P+3],k=c[B],J=c[B+3];c[f+R]=N<k?N:k,c[f+R+3]=X>J?X:J}return E}}}function pi(n,e,t,i,r){let s,o,a,c,l,u,h=1/t.direction.x,f=1/t.direction.y,p=1/t.direction.z,g=t.origin.x,x=t.origin.y,m=t.origin.z,d=e[n],y=e[n+3],_=e[n+1],v=e[n+3+1],M=e[n+2],b=e[n+3+2];return h>=0?(s=(d-g)*h,o=(y-g)*h):(s=(y-g)*h,o=(d-g)*h),f>=0?(a=(_-x)*f,c=(v-x)*f):(a=(v-x)*f,c=(_-x)*f),s>c||a>o||((a>s||isNaN(s))&&(s=a),(c<o||isNaN(o))&&(o=c),p>=0?(l=(M-m)*p,u=(b-m)*p):(l=(b-m)*p,u=(M-m)*p),s>u||l>o)?!1:((l>s||s!==s)&&(s=l),(u<o||o!==o)&&(o=u),s<=r&&o>=i)}function Eg(n,e,t,i,r,s,o,a){let{geometry:c,_indirectBuffer:l}=n;for(let u=i,h=i+r;u<h;u++){let f=l?l[u]:u;yo(c,e,t,f,s,o,a)}}function Cg(n,e,t,i,r,s,o){let{geometry:a,_indirectBuffer:c}=n,l=1/0,u=null;for(let h=i,f=i+r;h<f;h++){let p;p=yo(a,e,t,c?c[h]:h,null,s,o),p&&p.distance<l&&(u=p,l=p.distance)}return u}function Rg(n,e,t,i,r,s,o){let{geometry:a}=t,{index:c}=a,l=a.attributes.position;for(let u=n,h=e+n;u<h;u++){let f;if(f=t.resolveTriangleIndex(u),wt(o,f*3,c,l),o.needsUpdate=!0,i(o,f,r,s))return!0}return!1}function Ig(n,e,t,i,r,s,o){ht.setBuffer(n._roots[e]),Xf(0,n,t,i,r,s,o),ht.clearBuffer()}function Xf(n,e,t,i,r,s,o){let{float32Array:a,uint16Array:c,uint32Array:l}=ht,u=n*2;if(Nt(u,c)){let f=Gt(n,l),p=Kt(u,c);Sg(e,t,i,f,p,r,s,o)}else{let f=cn(n);pi(f,a,i,s,o)&&Xf(f,e,t,i,r,s,o);let p=ln(n,l);pi(p,a,i,s,o)&&Xf(p,e,t,i,r,s,o)}}var fw=["x","y","z"];function Pg(n,e,t,i,r,s){ht.setBuffer(n._roots[e]);let o=qf(0,n,t,i,r,s);return ht.clearBuffer(),o}function qf(n,e,t,i,r,s){let{float32Array:o,uint16Array:a,uint32Array:c}=ht,l=n*2;if(Nt(l,a)){let h=Gt(n,c),f=Kt(l,a);return wg(e,t,i,h,f,r,s)}else{let h=fu(n,c),f=fw[h],g=i.direction[f]>=0,x,m;g?(x=cn(n),m=ln(n,c)):(x=ln(n,c),m=cn(n));let y=pi(x,o,i,r,s)?qf(x,e,t,i,r,s):null;if(y){let M=y.point[f];if(g?M<=o[m+h]:M>=o[m+h+3])return y}let v=pi(m,o,i,r,s)?qf(m,e,t,i,r,s):null;return y&&v?y.distance<=v.distance?y:v:y||v||null}}var Mu=new at,vo=new xn,_o=new xn,Pa=new De,Lg=new zt,bu=new zt;function Dg(n,e,t,i){ht.setBuffer(n._roots[e]);let r=Yf(0,n,t,i);return ht.clearBuffer(),r}function Yf(n,e,t,i,r=null){let{float32Array:s,uint16Array:o,uint32Array:a}=ht,c=n*2;if(r===null&&(t.boundingBox||t.computeBoundingBox(),Lg.set(t.boundingBox.min,t.boundingBox.max,i),r=Lg),Nt(c,o)){let u=e.geometry,h=u.index,f=u.attributes.position,p=t.index,g=t.attributes.position,x=Gt(n,a),m=Kt(c,o);if(Pa.copy(i).invert(),t.boundsTree)return St(n,s,bu),bu.matrix.copy(Pa),bu.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:y=>bu.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(i),y.b.applyMatrix4(i),y.c.applyMatrix4(i),y.needsUpdate=!0;for(let _=x*3,v=(m+x)*3;_<v;_+=3)if(wt(_o,_,h,f),_o.needsUpdate=!0,y.intersectsTriangle(_o))return!0;return!1}});{let d=Xn(t);for(let y=x*3,_=(m+x)*3;y<_;y+=3){wt(vo,y,h,f),vo.a.applyMatrix4(Pa),vo.b.applyMatrix4(Pa),vo.c.applyMatrix4(Pa),vo.needsUpdate=!0;for(let v=0,M=d*3;v<M;v+=3)if(wt(_o,v,p,g),_o.needsUpdate=!0,vo.intersectsTriangle(_o))return!0}}}else{let u=n+8,h=a[n+6];return St(u,s,Mu),!!(r.intersectsBox(Mu)&&Yf(u,e,t,i,r)||(St(h,s,Mu),r.intersectsBox(Mu)&&Yf(h,e,t,i,r)))}}var Su=new De,Zf=new zt,La=new zt,dw=new D,pw=new D,mw=new D,gw=new D;function Ug(n,e,t,i={},r={},s=0,o=1/0){e.boundingBox||e.computeBoundingBox(),Zf.set(e.boundingBox.min,e.boundingBox.max,t),Zf.needsUpdate=!0;let a=n.geometry,c=a.attributes.position,l=a.index,u=e.attributes.position,h=e.index,f=Un.getPrimitive(),p=Un.getPrimitive(),g=dw,x=pw,m=null,d=null;r&&(m=mw,d=gw);let y=1/0,_=null,v=null;return Su.copy(t).invert(),La.matrix.copy(Su),n.shapecast({boundsTraverseOrder:M=>Zf.distanceToBox(M),intersectsBounds:(M,b,S)=>S<y&&S<o?(b&&(La.min.copy(M.min),La.max.copy(M.max),La.needsUpdate=!0),!0):!1,intersectsRange:(M,b)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:T=>La.distanceToBox(T),intersectsBounds:(T,w,A)=>A<y&&A<o,intersectsRange:(T,w)=>{for(let A=T,C=T+w;A<C;A++){wt(p,3*A,h,u),p.a.applyMatrix4(t),p.b.applyMatrix4(t),p.c.applyMatrix4(t),p.needsUpdate=!0;for(let E=M,R=M+b;E<R;E++){wt(f,3*E,l,c),f.needsUpdate=!0;let P=f.distanceToTriangle(p,g,m);if(P<y&&(x.copy(g),d&&d.copy(m),y=P,_=E,v=A),P<s)return!0}}}});{let S=Xn(e);for(let T=0,w=S;T<w;T++){wt(p,3*T,h,u),p.a.applyMatrix4(t),p.b.applyMatrix4(t),p.c.applyMatrix4(t),p.needsUpdate=!0;for(let A=M,C=M+b;A<C;A++){wt(f,3*A,l,c),f.needsUpdate=!0;let E=f.distanceToTriangle(p,g,m);if(E<y&&(x.copy(g),d&&d.copy(m),y=E,_=A,v=T),E<s)return!0}}}}}),Un.releasePrimitive(f),Un.releasePrimitive(p),y===1/0?null:(i.point?i.point.copy(x):i.point=x.clone(),i.distance=y,i.faceIndex=_,r&&(r.point?r.point.copy(d):r.point=d.clone(),r.point.applyMatrix4(Su),x.applyMatrix4(Su),r.distance=x.sub(r.point).length(),r.faceIndex=v),i)}function Ng(n,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=n.geometry,i=t.index?t.index.array:null,r=t.attributes.position,s,o,a,c,l=0,u=n._roots;for(let f=0,p=u.length;f<p;f++)s=u[f],o=new Uint32Array(s),a=new Uint16Array(s),c=new Float32Array(s),h(0,l),l+=s.byteLength;function h(f,p,g=!1){let x=f*2;if(a[x+15]===65535){let d=o[f+6],y=a[x+14],_=1/0,v=1/0,M=1/0,b=-1/0,S=-1/0,T=-1/0;for(let w=d,A=d+y;w<A;w++){let C=3*n.resolveTriangleIndex(w);for(let E=0;E<3;E++){let R=C+E;R=i?i[R]:R;let P=r.getX(R),B=r.getY(R),N=r.getZ(R);P<_&&(_=P),P>b&&(b=P),B<v&&(v=B),B>S&&(S=B),N<M&&(M=N),N>T&&(T=N)}}return c[f+0]!==_||c[f+1]!==v||c[f+2]!==M||c[f+3]!==b||c[f+4]!==S||c[f+5]!==T?(c[f+0]=_,c[f+1]=v,c[f+2]=M,c[f+3]=b,c[f+4]=S,c[f+5]=T,!0):!1}else{let d=f+8,y=o[f+6],_=d+p,v=y+p,M=g,b=!1,S=!1;e?M||(b=e.has(_),S=e.has(v),M=!b&&!S):(b=!0,S=!0);let T=M||b,w=M||S,A=!1;T&&(A=h(d,p,M));let C=!1;w&&(C=h(y,p,M));let E=A||C;if(E)for(let R=0;R<3;R++){let P=d+R,B=y+R,N=c[P],X=c[P+3],k=c[B],J=c[B+3];c[f+R]=N<k?N:k,c[f+R+3]=X>J?X:J}return E}}}function Fg(n,e,t,i,r,s,o){ht.setBuffer(n._roots[e]),Jf(0,n,t,i,r,s,o),ht.clearBuffer()}function Jf(n,e,t,i,r,s,o){let{float32Array:a,uint16Array:c,uint32Array:l}=ht,u=n*2;if(Nt(u,c)){let f=Gt(n,l),p=Kt(u,c);Eg(e,t,i,f,p,r,s,o)}else{let f=cn(n);pi(f,a,i,s,o)&&Jf(f,e,t,i,r,s,o);let p=ln(n,l);pi(p,a,i,s,o)&&Jf(p,e,t,i,r,s,o)}}var xw=["x","y","z"];function Bg(n,e,t,i,r,s){ht.setBuffer(n._roots[e]);let o=$f(0,n,t,i,r,s);return ht.clearBuffer(),o}function $f(n,e,t,i,r,s){let{float32Array:o,uint16Array:a,uint32Array:c}=ht,l=n*2;if(Nt(l,a)){let h=Gt(n,c),f=Kt(l,a);return Cg(e,t,i,h,f,r,s)}else{let h=fu(n,c),f=xw[h],g=i.direction[f]>=0,x,m;g?(x=cn(n),m=ln(n,c)):(x=ln(n,c),m=cn(n));let y=pi(x,o,i,r,s)?$f(x,e,t,i,r,s):null;if(y){let M=y.point[f];if(g?M<=o[m+h]:M>=o[m+h+3])return y}let v=pi(m,o,i,r,s)?$f(m,e,t,i,r,s):null;return y&&v?y.distance<=v.distance?y:v:y||v||null}}var wu=new at,Mo=new xn,bo=new xn,Da=new De,Og=new zt,Tu=new zt;function kg(n,e,t,i){ht.setBuffer(n._roots[e]);let r=Kf(0,n,t,i);return ht.clearBuffer(),r}function Kf(n,e,t,i,r=null){let{float32Array:s,uint16Array:o,uint32Array:a}=ht,c=n*2;if(r===null&&(t.boundingBox||t.computeBoundingBox(),Og.set(t.boundingBox.min,t.boundingBox.max,i),r=Og),Nt(c,o)){let u=e.geometry,h=u.index,f=u.attributes.position,p=t.index,g=t.attributes.position,x=Gt(n,a),m=Kt(c,o);if(Da.copy(i).invert(),t.boundsTree)return St(n,s,Tu),Tu.matrix.copy(Da),Tu.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:y=>Tu.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(i),y.b.applyMatrix4(i),y.c.applyMatrix4(i),y.needsUpdate=!0;for(let _=x,v=m+x;_<v;_++)if(wt(bo,3*e.resolveTriangleIndex(_),h,f),bo.needsUpdate=!0,y.intersectsTriangle(bo))return!0;return!1}});{let d=Xn(t);for(let y=x,_=m+x;y<_;y++){let v=e.resolveTriangleIndex(y);wt(Mo,3*v,h,f),Mo.a.applyMatrix4(Da),Mo.b.applyMatrix4(Da),Mo.c.applyMatrix4(Da),Mo.needsUpdate=!0;for(let M=0,b=d*3;M<b;M+=3)if(wt(bo,M,p,g),bo.needsUpdate=!0,Mo.intersectsTriangle(bo))return!0}}}else{let u=n+8,h=a[n+6];return St(u,s,wu),!!(r.intersectsBox(wu)&&Kf(u,e,t,i,r)||(St(h,s,wu),r.intersectsBox(wu)&&Kf(h,e,t,i,r)))}}var Au=new De,jf=new zt,Ua=new zt,yw=new D,vw=new D,_w=new D,Mw=new D;function zg(n,e,t,i={},r={},s=0,o=1/0){e.boundingBox||e.computeBoundingBox(),jf.set(e.boundingBox.min,e.boundingBox.max,t),jf.needsUpdate=!0;let a=n.geometry,c=a.attributes.position,l=a.index,u=e.attributes.position,h=e.index,f=Un.getPrimitive(),p=Un.getPrimitive(),g=yw,x=vw,m=null,d=null;r&&(m=_w,d=Mw);let y=1/0,_=null,v=null;return Au.copy(t).invert(),Ua.matrix.copy(Au),n.shapecast({boundsTraverseOrder:M=>jf.distanceToBox(M),intersectsBounds:(M,b,S)=>S<y&&S<o?(b&&(Ua.min.copy(M.min),Ua.max.copy(M.max),Ua.needsUpdate=!0),!0):!1,intersectsRange:(M,b)=>{if(e.boundsTree){let S=e.boundsTree;return S.shapecast({boundsTraverseOrder:T=>Ua.distanceToBox(T),intersectsBounds:(T,w,A)=>A<y&&A<o,intersectsRange:(T,w)=>{for(let A=T,C=T+w;A<C;A++){let E=S.resolveTriangleIndex(A);wt(p,3*E,h,u),p.a.applyMatrix4(t),p.b.applyMatrix4(t),p.c.applyMatrix4(t),p.needsUpdate=!0;for(let R=M,P=M+b;R<P;R++){let B=n.resolveTriangleIndex(R);wt(f,3*B,l,c),f.needsUpdate=!0;let N=f.distanceToTriangle(p,g,m);if(N<y&&(x.copy(g),d&&d.copy(m),y=N,_=R,v=A),N<s)return!0}}}})}else{let S=Xn(e);for(let T=0,w=S;T<w;T++){wt(p,3*T,h,u),p.a.applyMatrix4(t),p.b.applyMatrix4(t),p.c.applyMatrix4(t),p.needsUpdate=!0;for(let A=M,C=M+b;A<C;A++){let E=n.resolveTriangleIndex(A);wt(f,3*E,l,c),f.needsUpdate=!0;let R=f.distanceToTriangle(p,g,m);if(R<y&&(x.copy(g),d&&d.copy(m),y=R,_=A,v=T),R<s)return!0}}}}}),Un.releasePrimitive(f),Un.releasePrimitive(p),y===1/0?null:(i.point?i.point.copy(x):i.point=x.clone(),i.distance=y,i.faceIndex=_,r&&(r.point?r.point.copy(d):r.point=d.clone(),r.point.applyMatrix4(Au),x.applyMatrix4(Au),r.distance=x.sub(r.point).length(),r.faceIndex=v),i)}function Vg(){return typeof SharedArrayBuffer<"u"}var Na=new ht.constructor,Eu=new ht.constructor,Or=new Fr(()=>new at),So=new at,wo=new at,Qf=new at,ed=new at,td=!1;function Hg(n,e,t,i){if(td)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");td=!0;let r=n._roots,s=e._roots,o,a=0,c=0,l=new De().copy(t).invert();for(let u=0,h=r.length;u<h;u++){Na.setBuffer(r[u]),c=0;let f=Or.getPrimitive();St(0,Na.float32Array,f),f.applyMatrix4(l);for(let p=0,g=s.length;p<g&&(Eu.setBuffer(s[p]),o=Ei(0,0,t,l,i,a,c,0,0,f),Eu.clearBuffer(),c+=s[p].length,!o);p++);if(Or.releasePrimitive(f),Na.clearBuffer(),a+=r[u].length,o)break}return td=!1,o}function Ei(n,e,t,i,r,s=0,o=0,a=0,c=0,l=null,u=!1){let h,f;u?(h=Eu,f=Na):(h=Na,f=Eu);let p=h.float32Array,g=h.uint32Array,x=h.uint16Array,m=f.float32Array,d=f.uint32Array,y=f.uint16Array,_=n*2,v=e*2,M=Nt(_,x),b=Nt(v,y),S=!1;if(b&&M)u?S=r(Gt(e,d),Kt(e*2,y),Gt(n,g),Kt(n*2,x),c,o+e,a,s+n):S=r(Gt(n,g),Kt(n*2,x),Gt(e,d),Kt(e*2,y),a,s+n,c,o+e);else if(b){let T=Or.getPrimitive();St(e,m,T),T.applyMatrix4(t);let w=cn(n),A=ln(n,g);St(w,p,So),St(A,p,wo);let C=T.intersectsBox(So),E=T.intersectsBox(wo);S=C&&Ei(e,w,i,t,r,o,s,c,a+1,T,!u)||E&&Ei(e,A,i,t,r,o,s,c,a+1,T,!u),Or.releasePrimitive(T)}else{let T=cn(e),w=ln(e,d);St(T,m,Qf),St(w,m,ed);let A=l.intersectsBox(Qf),C=l.intersectsBox(ed);if(A&&C)S=Ei(n,T,t,i,r,s,o,a,c+1,l,u)||Ei(n,w,t,i,r,s,o,a,c+1,l,u);else if(A)if(M)S=Ei(n,T,t,i,r,s,o,a,c+1,l,u);else{let E=Or.getPrimitive();E.copy(Qf).applyMatrix4(t);let R=cn(n),P=ln(n,g);St(R,p,So),St(P,p,wo);let B=E.intersectsBox(So),N=E.intersectsBox(wo);S=B&&Ei(T,R,i,t,r,o,s,c,a+1,E,!u)||N&&Ei(T,P,i,t,r,o,s,c,a+1,E,!u),Or.releasePrimitive(E)}else if(C)if(M)S=Ei(n,w,t,i,r,s,o,a,c+1,l,u);else{let E=Or.getPrimitive();E.copy(ed).applyMatrix4(t);let R=cn(n),P=ln(n,g);St(R,p,So),St(P,p,wo);let B=E.intersectsBox(So),N=E.intersectsBox(wo);S=B&&Ei(w,R,i,t,r,o,s,c,a+1,E,!u)||N&&Ei(w,P,i,t,r,o,s,c,a+1,E,!u),Or.releasePrimitive(E)}}return S}var Cu=new zt,Gg=new at,bw={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},Fa=class n{static serialize(e,t={}){t={cloneBuffers:!0,...t};let i=e.geometry,r=e._roots,s=e._indirectBuffer,o=i.getIndex(),a;return t.cloneBuffers?a={roots:r.map(c=>c.slice()),index:o?o.array.slice():null,indirectBuffer:s?s.slice():null}:a={roots:r,index:o?o.array:null,indirectBuffer:s},a}static deserialize(e,t,i={}){i={setIndex:!0,indirect:!!e.indirectBuffer,...i};let{index:r,roots:s,indirectBuffer:o}=e,a=new n(t,{...i,[lu]:!0});if(a._roots=s,a._indirectBuffer=o||null,i.setIndex){let c=t.getIndex();if(c===null){let l=new ut(e.index,1,!1);t.setIndex(l)}else c.array!==r&&(c.array.set(r),c.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(t=Object.assign({...bw,[lu]:!1},t),t.useSharedArrayBuffer&&!Vg())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=e,this._roots=null,this._indirectBuffer=null,t[lu]||(mg(this,t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new at))),this.resolveTriangleIndex=t.indirect?i=>this._indirectBuffer[i]:i=>i}refit(e=null){return(this.indirect?Ng:Ag)(this,e)}traverse(e,t=0){let i=this._roots[t],r=new Uint32Array(i),s=new Uint16Array(i);o(0);function o(a,c=0){let l=a*2,u=s[l+15]===65535;if(u){let h=r[a+6],f=s[l+14];e(c,u,new Float32Array(i,a*4,6),h,f)}else{let h=a+32/4,f=r[a+6],p=r[a+7];e(c,u,new Float32Array(i,a*4,6),p)||(o(h,c+1),o(f,c+1))}}}raycast(e,t=Hn,i=0,r=1/0){let s=this._roots,o=this.geometry,a=[],c=t.isMaterial,l=Array.isArray(t),u=o.groups,h=c?t.side:t,f=this.indirect?Fg:Ig;for(let p=0,g=s.length;p<g;p++){let x=l?t[u[p].materialIndex].side:h,m=a.length;if(f(this,p,x,e,a,i,r),l){let d=u[p].materialIndex;for(let y=m,_=a.length;y<_;y++)a[y].face.materialIndex=d}}return a}raycastFirst(e,t=Hn,i=0,r=1/0){let s=this._roots,o=this.geometry,a=t.isMaterial,c=Array.isArray(t),l=null,u=o.groups,h=a?t.side:t,f=this.indirect?Bg:Pg;for(let p=0,g=s.length;p<g;p++){let x=c?t[u[p].materialIndex].side:h,m=f(this,p,x,e,i,r);m!=null&&(l==null||m.distance<l.distance)&&(l=m,c&&(m.face.materialIndex=u[p].materialIndex))}return l}intersectsGeometry(e,t){let i=!1,r=this._roots,s=this.indirect?kg:Dg;for(let o=0,a=r.length;o<a&&(i=s(this,o,e,t),!i);o++);return i}shapecast(e){let t=Un.getPrimitive(),i=this.indirect?Rg:Tg,{boundsTraverseOrder:r,intersectsBounds:s,intersectsRange:o,intersectsTriangle:a}=e;if(o&&a){let h=o;o=(f,p,g,x,m)=>h(f,p,g,x,m)?!0:i(f,p,this,a,g,x,t)}else o||(a?o=(h,f,p,g)=>i(h,f,this,a,p,g,t):o=(h,f,p)=>p);let c=!1,l=0,u=this._roots;for(let h=0,f=u.length;h<f;h++){let p=u[h];if(c=yg(this,h,s,o,r,l),c)break;l+=p.byteLength}return Un.releasePrimitive(t),c}bvhcast(e,t,i){let{intersectsRanges:r,intersectsTriangles:s}=i,o=Un.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=this.indirect?g=>{let x=this.resolveTriangleIndex(g);wt(o,x*3,a,c)}:g=>{wt(o,g*3,a,c)},u=Un.getPrimitive(),h=e.geometry.index,f=e.geometry.attributes.position,p=e.indirect?g=>{let x=e.resolveTriangleIndex(g);wt(u,x*3,h,f)}:g=>{wt(u,g*3,h,f)};if(s){let g=(x,m,d,y,_,v,M,b)=>{for(let S=d,T=d+y;S<T;S++){p(S),u.a.applyMatrix4(t),u.b.applyMatrix4(t),u.c.applyMatrix4(t),u.needsUpdate=!0;for(let w=x,A=x+m;w<A;w++)if(l(w),o.needsUpdate=!0,s(o,u,w,S,_,v,M,b))return!0}return!1};if(r){let x=r;r=function(m,d,y,_,v,M,b,S){return x(m,d,y,_,v,M,b,S)?!0:g(m,d,y,_,v,M,b,S)}}else r=g}return Hg(this,e,t,r)}intersectsBox(e,t){return Cu.set(e.min,e.max,t),Cu.needsUpdate=!0,this.shapecast({intersectsBounds:i=>Cu.intersectsBox(i),intersectsTriangle:i=>Cu.intersectsTriangle(i)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,i={},r={},s=0,o=1/0){return(this.indirect?zg:Ug)(this,e,t,i,r,s,o)}closestPointToPoint(e,t={},i=0,r=1/0){return vg(this,e,t,i,r)}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(i=>{St(0,new Float32Array(i),Gg),e.union(Gg)}),e}};function nd(n,e,t){return n===null?null:(n.point.applyMatrix4(e.matrixWorld),n.distance=n.point.distanceTo(t.ray.origin),n.object=e,n)}var bR=parseInt("180")>=166,Ru=new Er,Wg=new D,Xg=new De,Sw=pt.prototype.raycast,ww=ea.prototype.raycast,qg=new D,yn=new pt,Iu=[];function Yg(n,e){this.isBatchedMesh?Tw.call(this,n,e):Aw.call(this,n,e)}function Tw(n,e){if(this.boundsTrees){let t=this.boundsTrees,i=this._drawInfo||this._instanceInfo,r=this._drawRanges||this._geometryInfo,s=this.matrixWorld;yn.material=this.material,yn.geometry=this.geometry;let o=yn.geometry.boundsTree,a=yn.geometry.drawRange;yn.geometry.boundingSphere===null&&(yn.geometry.boundingSphere=new Ln);for(let c=0,l=i.length;c<l;c++){if(!this.getVisibleAt(c))continue;let u=i[c].geometryIndex;if(yn.geometry.boundsTree=t[u],this.getMatrixAt(c,yn.matrixWorld).premultiply(s),!yn.geometry.boundsTree){this.getBoundingBoxAt(u,yn.geometry.boundingBox),this.getBoundingSphereAt(u,yn.geometry.boundingSphere);let h=r[u];yn.geometry.setDrawRange(h.start,h.count)}yn.raycast(n,Iu);for(let h=0,f=Iu.length;h<f;h++){let p=Iu[h];p.object=this,p.batchId=c,e.push(p)}Iu.length=0}yn.geometry.boundsTree=o,yn.geometry.drawRange=a,yn.material=null,yn.geometry=null}else ww.call(this,n,e)}function Aw(n,e){if(this.geometry.boundsTree){if(this.material===void 0)return;Xg.copy(this.matrixWorld).invert(),Ru.copy(n.ray).applyMatrix4(Xg),qg.setFromMatrixScale(this.matrixWorld),Wg.copy(Ru.direction).multiply(qg);let t=Wg.length(),i=n.near/t,r=n.far/t,s=this.geometry.boundsTree;if(n.firstHitOnly===!0){let o=nd(s.raycastFirst(Ru,this.material,i,r),this,n);o&&e.push(o)}else{let o=s.raycast(Ru,this.material,i,r);for(let a=0,c=o.length;a<c;a++){let l=nd(o[a],this,n);l&&e.push(l)}}}else Sw.call(this,n,e)}var Zg=`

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
`;var Jg=`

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
`;var CR=`
	${Zg}
	${Jg}
`;var id=12e4,Pu=4;function Wt(n,e="Invalid or unsupported mesh data."){if(!n)throw Error(e)}function $g(n){let e="";for(let t=0;t<n.length;t+=24576)e+=btoa(String.fromCharCode(...n.subarray(t,t+24576)));return e}function Ba(n){let e=atob(n),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);return t}function Kg(n,e){e(Array.isArray(n)&&n.length<=Pu);let t=0;return n.map(i=>{e(i&&typeof i.name=="string"&&i.name.trim()&&i.name.length<=80);let{name:r,mesh:s,mode:o,matrix:a,opacity:c}=i;e(["trace","view","hidden"].includes(o)&&Number.isInteger(c)&&c>=0&&c<=100),e(Array.isArray(a)&&a.length===16&&a.every(p=>Number.isFinite(p)&&Math.abs(p)<1e7)&&a[3]===0&&a[7]===0&&a[11]===0&&a[15]===1&&new De().fromArray(a).determinant()>0),e(s&&Number.isInteger(s.faces)&&s.faces>0&&(t+=s.faces)<=id);let{faces:l,size:u,positions:h,colors:f}=s;e(Number.isFinite(u)&&u>0&&u<1e10),e(typeof h=="string"&&h.length===48*l&&typeof f=="string"&&f.length===12*l);try{let p=new Float32Array(Ba(h).buffer);e(p.length===l*9&&p.every(g=>Number.isFinite(g)&&Math.abs(g)<=.501)&&Ba(f).length===l*9)}catch{e(!1)}return{name:r,mode:o,matrix:a,opacity:c,mesh:{faces:l,size:u,positions:h,colors:f}}})}var Cw=[.58,.65,.73];function Rw(n,e){let t=[];for(let i of n.split(`
`)){let r=i.split("#",1)[0].trim();if(!/^(v|f)\s/.test(r))continue;Wt(r.length<65536);let[s,...o]=r.split(/\s+/);if(s==="v"){Wt(t.length<5e5&&o.length>=3);let a=new D().fromArray(o.slice(0,3).map(Number)),c=o.length>=6?new Fe().fromArray(o.slice(3,6).map(Number)).convertSRGBToLinear().toArray():Cw;t.push({pos:a,rgb:c})}else{Wt(o.length>=3&&o.length<=512,"Use OBJ polygons with 3\u2013512 corners.");let a=o.map(g=>{let x=Number(g.split("/",1)[0]);return Wt(Number.isInteger(x)&&x!==0&&x<=t.length&&x>=-t.length,"Invalid OBJ face index."),t[x<0?t.length+x:x-1]});if(a.length===3){e(...a);continue}let c=new D,l=new D;a.forEach(({pos:g},x)=>c.add(l.crossVectors(g,a[(x+1)%a.length].pos)));let u=[Math.abs(c.x),Math.abs(c.y),Math.abs(c.z)],h=u.indexOf(Math.max(...u)),f=a.map(({pos:g})=>new Ze(g.getComponent((h+1)%3),g.getComponent((h+2)%3))),p=Qs.isClockWise(f);for(let[g,x,m]of Qs.triangulateShape(f,[]))e(a[g],a[p?m:x],a[p?x:m])}}}function Iw(n,e){let t=new DataView(n),i=h=>t.getUint32(h,!0);Wt(t.byteLength>=28&&i(0)===1179937895&&i(4)===2&&i(8)===t.byteLength&&i(16)===1313821514,"Choose a GLB 2.0 file.");let r=20+i(12),s=r+8;Wt(s<=t.byteLength&&i(r+4)===5130562&&s+i(r)<=t.byteLength);let o=JSON.parse(new TextDecoder().decode(new Uint8Array(n,20,r-20)));Wt(o.asset?.version==="2.0"&&o.buffers?.length===1&&!o.buffers[0].uri,"Use a self-contained GLB 2.0 model.");let a=h=>{let f=o.accessors?.[h],p=o.bufferViews?.[f?.bufferView];Wt(f&&p&&p.buffer===0&&!f.sparse&&!p.extensions?.EXT_meshopt_compression,"Use uncompressed mesh data without sparse accessors.");let g={5120:[1,"getInt8"],5121:[1,"getUint8"],5122:[2,"getInt16"],5123:[2,"getUint16"],5125:[4,"getUint32"],5126:[4,"getFloat32"]}[f.componentType],x={VEC3:3,VEC4:4,SCALAR:1}[f.type];Wt(g&&x&&Number.isInteger(f.count)&&f.count>0);let[m,d]=g,y=p.byteStride??m*x,_=f.byteOffset??0,v=p.byteOffset??0;Wt([y,_,v,p.byteLength].every(S=>Number.isSafeInteger(S)&&S>=0)&&y>=m*x&&_+y*(f.count-1)+m*x<=p.byteLength&&v+p.byteLength<=i(r));let M=[5120,5122].includes(f.componentType),b=f.normalized?2**(m*8-(M?1:0))-1:1;return{count:f.count,lanes:x,type:f.componentType,get(S,T=0){Wt(Number.isInteger(S)&&S>=0&&S<f.count);let w=t[d](s+v+_+S*y+T*m,!0)/b;return f.normalized?Math.max(-1,w):w}}};function c(h,f){let p=h.mode??4;if(p<4)return;Wt([4,5,6].includes(p)&&!h.extensions?.KHR_draco_mesh_compression,"Export uncompressed GLB triangles without Draco.");let g=a(h.attributes.POSITION),x=h.indices!=null?a(h.indices):null,m=h.attributes.COLOR_0!=null?a(h.attributes.COLOR_0):null;Wt(g.lanes===3&&(!m||m.lanes>=3)&&(!x||x.lanes===1&&[5121,5123,5125].includes(x.type)));let d=o.materials?.[h.material]?.pbrMetallicRoughness?.baseColorFactor||[1,1,1];function y(v){let M=x?x.get(v):v;return{pos:new D(g.get(M),g.get(M,1),g.get(M,2)).applyMatrix4(f),rgb:[0,1,2].map(S=>d[S]*(m?m.get(M,S):1))}}let _=x?.count??g.count;Wt(_>=3&&(p!==4||_%3===0));for(let v=2;v<_;v+=p===4?3:1){let M=p===5&&v%2;e(y(p===6?0:M?v-1:v-2),y(M?v-2:v-1),y(v))}}let l=new Set;function u(h,f,p){let g=o.nodes?.[h];Wt(g&&p<128&&!l.has(h)&&l.size<2e4),l.add(h),Wt(g.skin==null&&!g.extensions?.EXT_mesh_gpu_instancing,"Bake skinned or instanced meshes before importing.");let x=new De;g.matrix?x.fromArray(g.matrix):x.compose(new D(...g.translation||[0,0,0]),new En(...g.rotation||[0,0,0,1]),new D(...g.scale||[1,1,1]));let m=f.clone().multiply(x);if(g.mesh!=null)for(let d of o.meshes[g.mesh].primitives)c(d,m);for(let d of g.children||[])u(d,m,p+1)}for(let h of o.scenes?.[o.scene??0]?.nodes||[])u(h,new De,0)}async function jg(n,e){Wt(n.size>0&&n.size<=32*1024*1024,"Choose a nonempty OBJ or GLB file up to 32 MB.");let t=new Float64Array(e*9),i=new Uint8Array(e*9),r=new at,s=0;function o(u,h,f){Wt(s<t.length,"This sketch supports 120,000 triangles in total. Simplify the model first.");for(let{pos:p,rgb:g}of[u,h,f]){Wt([p.x,p.y,p.z,...g].every(Number.isFinite)),p.toArray(t,s),r.expandByPoint(p);for(let x of g)i[s++]=Math.round(255*kt.clamp(x,0,1))}}try{if(/\.obj$/i.test(n.name))Rw(await n.text(),o);else if(/\.glb$/i.test(n.name))Iw(await n.arrayBuffer(),o);else throw Error("Choose an OBJ or GLB file.")}catch(u){throw u instanceof TypeError||u instanceof SyntaxError||u instanceof RangeError?Error("Invalid model. Check the original file."):u}let a=Math.max(...r.getSize(new D).toArray());Wt(s&&Number.isFinite(a)&&a>0&&a<1e10,"No usable triangle surfaces found.");let c=r.getCenter(new D).toArray(),l=new Float32Array(s);for(let u=0;u<s;u++)l[u]=(t[u]-c[u%3])/a,Wt(Math.abs(l[u])<=.501,"Center the model closer to its origin before importing.");return{name:n.name.trim().slice(0,80)||"Model",mode:"trace",opacity:85,mesh:{size:a,faces:s/9,positions:$g(new Uint8Array(l.buffer)),colors:$g(i.subarray(0,s))}}}function Lu(n,e){let t=new Map,i=null,r=new ha(16777215,2.1);r.position.set(-3,6,5);let s=new ua(16777215,12635889,1.65);function o(c){let l=new Mt;l.setAttribute("position",new ut(new Float32Array(Ba(c.positions).buffer),3)),l.setAttribute("color",new ut(Ba(c.colors),3,!0)),l.computeVertexNormals();let u=new aa({vertexColors:!0,side:Ot,transparent:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),h=new pt(l,u);return h.matrixAutoUpdate=!1,h.renderOrder=-1,h.raycast=Yg,n.add(h),t.set(c,h),h}function a(c=[],l=-1){i=null;let u=new Set;for(let[h,f]of c.entries()){if(f.mode==="hidden")continue;let p=t.get(f.mesh)||o(f.mesh);u.add(f.mesh),p.matrix.fromArray(f.matrix),p.updateMatrixWorld(!0),p.material.opacity=f.opacity/100,p.visible=f.opacity>0,f.mode==="trace"&&l===-1&&(p.geometry.boundsTree||(p.geometry.boundsTree=new Fa(p.geometry)),i=p)}for(let[h,f]of t)u.has(h)||(n.remove(f),f.geometry.dispose(),f.material.dispose(),t.delete(h));t.size&&!r.parent&&n.add(r,s),!t.size&&r.parent&&n.remove(r,s),e()}return{sync:a,get target(){return i}}}function Qg(n,e,t,i="fit"){let r=i==="fit"?t*Math.min(innerWidth,innerHeight)*.62:n.mesh.size*Number(i),s=kt.clamp(r,1e-5,1e6);return new De().makeScale(s,s,s).setPosition(i==="fit"?e:new D).toArray()}async function Du(n){if(!n||n.size>32*1024*1024)throw Error("Choose an image under 32 MB.");if(!["image/png","image/jpeg","image/webp"].includes(n.type))throw Error("Choose a PNG, JPEG or WebP image.");let e=await createImageBitmap(n).catch(()=>null);if(!e)throw Error("Unable to decode that image.");let t=document.createElement("canvas"),i=Math.min(1,2048/Math.max(e.width,e.height));t.width=Math.max(1,Math.round(e.width*i)),t.height=Math.max(1,Math.round(e.height*i));try{t.getContext("2d").drawImage(e,0,0,t.width,t.height)}finally{e.close()}let r=t.toDataURL("image/webp",.94);if(!r.startsWith("data:image/")||r.length>12*1024*1024)throw Error("Choose a smaller image.");return{name:n.name.trim().slice(0,80)||"Reference",data:r,opacity:70,mode:"trace",aspect:t.width/t.height}}function e0(n,e,t,i){let r=i*Math.min(innerHeight*.61,innerWidth*.58/n.aspect);return new De().compose(t,e.quaternion,new D(r*n.aspect,r,1)).toArray()}function kr(n){let e=new Image;return e.src=n.data,e.decode().then(()=>{if(!e.naturalHeight||Math.max(e.naturalWidth,e.naturalHeight)>2048||Math.abs(e.naturalWidth/e.naturalHeight-n.aspect)>1e-6)throw Error("Invalid image dimensions.");return e})}function Uu(n,e){let t=new Map,i=null;function r(o=[],a=-1){i=null;let c=new Set;o.forEach((l,u)=>{if(l.mode==="hidden"||l.mode==="board")return;c.add(u);let h=t.get(u);if(h&&h.data!==l.data&&s(u),!t.has(u)){let g=new $t;g.colorSpace=Jt;let x=new Cr({map:g,transparent:!0,side:Ot,depthWrite:!1,toneMapped:!1});x.forceSinglePass=!0;let m=new pt(new wi,x);m.matrixAutoUpdate=!1,m.renderOrder=-2;let d=new Pr(new ia(m.geometry),new Ni({color:1414591,transparent:!0,depthWrite:!1}));d.renderOrder=-1,m.add(d);let y=kr(l).then(_=>{t.get(u)?.mesh===m&&(g.image=_,g.needsUpdate=!0,e())}).catch(()=>{t.get(u)?.mesh===m&&(m.visible=!1)});t.set(u,{data:l.data,mesh:m,border:d,ready:y}),n.add(m)}let{mesh:f,border:p}=t.get(u);f.material.opacity=l.opacity/100,f.matrix.fromArray(l.matrix),f.updateMatrixWorld(!0),p.visible=a===u||l.mode==="trace"&&a===-1,p.material.color.setHex(a===u?1091436:1414591),l.mode==="trace"&&(i=f)});for(let l of t.keys())c.has(l)||s(l);e()}function s(o){let{mesh:a,border:c}=t.get(o);n.remove(a),a.geometry.dispose(),a.material.map.dispose(),a.material.dispose(),c.geometry.dispose(),c.material.dispose(),t.delete(o)}return{sync:r,get target(){return i},ready:()=>Promise.all([...t.values()].map(o=>o.ready))}}function rd(n,e,t,i,r,s,o,a){let c=x=>document.getElementById(x),l=new De().fromArray(n.matrix),u=c("imageAlpha"),h=!!n.mesh,f=c("meshScale");c("placementTitle").textContent=h?"Place model":"Place image",c("meshUnits").hidden=c("meshSize").hidden=!h,c("pinImage").hidden=h,c("fitImage").textContent=h?"Reset and fit view":"Face current view",f.value="fit",f.onchange=()=>{l.fromArray(s(n,f.value)),p()};function p(x=l){c("imagePercent").textContent=u.value+"%",h&&(c("meshSize").textContent=n.mesh.faces.toLocaleString()+" triangles \xB7 "+n.mesh.size.toPrecision(4)+" source units. Choosing units resets placement at the origin.");let m=t.slice();m[e]={...n,mode:"view",matrix:x.toArray(),opacity:+u.value},r(m,e)}c("fitImage").onclick=()=>{f.value="fit",l.fromArray(s(n)),p()},c("pinImage").onclick=()=>g(!0,"board");function g(x,m="trace"){i.cancel(),f.onchange=null,c("editor").classList.remove("building"),c("imagePlacement").hidden=c("guideActions").hidden=!0,c("pinImage").onclick=c("fitImage").onclick=c("doneGuide").onclick=c("cancelGuide").onclick=u.oninput=null,o(x?{...n,mode:m,matrix:l.toArray().map(d=>d===0?0:d),opacity:+u.value}:null)}return c("editor").classList.add("building"),c("imagePlacement").hidden=c("guideActions").hidden=!1,c("imageTitle").textContent=n.name,u.value=n.opacity,u.oninput=()=>p(),c("doneGuide").onclick=()=>g(!0),c("cancelGuide").onclick=()=>g(!1),i.reset(),i.show(h?"Model":"Image"),p(),{solid:!0,cancel:()=>g(!1),placement:()=>({center:new D().setFromMatrixPosition(l),preview:x=>p(l.clone().premultiply(x)),commit:x=>{let m=l.clone().premultiply(x);if(h&&(!m.elements.every(d=>Number.isFinite(d)&&Math.abs(d)<1e7)||m.determinant()<1e-18)){a("Scale outside supported range \xB7 Try Reset and fit view");return}l=m,p()}})}}var t0={sunDir:{value:new D},sunLight:{value:new Fe},hazeColor:{value:new Fe},haze:{value:0},shadowAlpha:{value:.16},haloSize:{value:1},bands:{value:!1},lit:{value:!0}};function n0(n,e=!1){let t=t0,i=t.sunDir.value;i.setFromSphericalCoords(1,kt.degToRad(90-n.altitude),kt.degToRad(n.heading)),t.sunLight.value.set(n.tint).multiplyScalar(n.sun/100),t.hazeColor.value.set(n.world),t.haze.value=n.render&&n.fog&&!e?n.density/100:0,t.lit.value=n.render,t.bands.value=n.toon,t.shadowAlpha.value=n.opacity/100,t.haloSize.value=n.spread/100,zr[2].visible=n.render&&n.shadows&&i.y>.001&&n.opacity>0&&n.sun>0&&!e,zr[3].visible=n.render&&n.glow&&!e}var Pw=`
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
 }`,Lw=`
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
 }`;function Oa(n={},e={}){return new mn({uniforms:t0,vertexShader:Pw,fragmentShader:Lw,vertexColors:!0,defines:n,transparent:!0,depthWrite:!1,side:Hn,...e})}var zr=[Oa({},{transparent:!1,depthWrite:!0,side:Ot}),Oa(),Oa({SHADOW:1}),Oa({HALO:1}),Oa({CUTOUT:1},{blending:hl,blendSrc:fl,blendDst:Gs})];function sd(n,e){let t=new Si,i=new to({colorWrite:!1,side:Ot}),r=new pt(new Mt,[void 0,i,void 0,void 0,void 0]);r.matrixAutoUpdate=!1,t.add(r);let s=new Si,o=new Ti(-1,1,1,-1,0,1),a,c,l,u;function h(m){return l===m||(l=m,c?.dispose(),c=null,u=m?kr(m).then(d=>{l===m&&(c=new $t(d),c.colorSpace=Jt,c.needsUpdate=!0,e())}):null),u}let f={};for(let m of["layer","depthMap","imageMap","size","offset","full","scale","paper","imageRatio","kind","focus","clip","ortho","radius","block","noise"])f[m]={value:null};let p=new mn({uniforms:f,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
  }`}),g=new pt(new wi(2,2),p);g.frustumCulled=!1,s.add(g);function x(m,d,y,_,v,M,{x:b=0,y:S=0,fw:T=v,fh:w=M,background:A="studio",color:C,texture:E=c}={}){let R=A==="transparent",P=y.render&&!R;if(n0(y,R),R||!(P&&(y.grain||y.pixels||y.blur))&&(A!=="studio"||y.background==="Studio")){n.render(m,d);return}a||(a=new fi(v,M,{depthTexture:new ss(v,M),colorSpace:Jt})),a.setSize(v,M);let B=n.autoClear;try{if(n.setRenderTarget(a),n.render(m,d),y.render&&y.blur){n.autoClear=!1;for(let ne of m.children)!ne.visible||!ne.isMesh||!Array.isArray(ne.material)||!ne.geometry.groups.some(z=>z.materialIndex===1)||(r.geometry=ne.geometry,r.matrix.copy(ne.matrixWorld),r.matrixWorldNeedsUpdate=!0,n.render(t,d))}}finally{n.autoClear=B,n.setRenderTarget(null)}let N=A==="solid"?"Color":y.background,X=T/innerWidth,k=_.pin?-new D().fromArray(_.pin).applyMatrix4(d.matrixWorldInverse).z:_.d,J={layer:a.texture,depthMap:a.depthTexture,imageMap:E||null,size:[v,M],offset:[b,w-S-M],full:[T,w],scale:X,clip:[d.near,d.far],ortho:!!d.isOrthographicCamera,kind:N==="Studio"?1:N==="Photo"&&E?3:2,paper:new Fe(A==="solid"?C:y.world),imageRatio:y.backdrop?.aspect||1,focus:Math.max(.01,k),radius:P&&y.blur?Math.min(24,160/y.aperture*X):0,block:P&&y.pixels?Math.max(1,Math.round(y.block*X)):1,noise:P&&y.grain?y.noise/100:0};for(let ne in J)f[ne].value=J[ne];n.render(s,o)}return{load:h,draw:x,release(){a?.dispose(),a=null}}}var Oi={render:!0,axes:!1,grid:!0,world:"#eaf0f5",background:"Studio",backdrop:null,fog:!1,density:5,heading:-55,altitude:61,tint:"#ffffff",sun:100,shadows:!0,opacity:16,toon:!1,glow:!0,spread:100,blur:!1,aperture:28,grain:!1,noise:10,pixels:!1,block:6},ka={density:[1,40],heading:[-180,180],altitude:[-90,90],sun:[0,300],opacity:[0,100],spread:[1,250],aperture:[10,220],noise:[1,100],block:[2,32]};function i0(n,e){e(n&&typeof n=="object"&&!Array.isArray(n));let t={...Oi};for(let[i,r]of Object.entries(n))if(Object.hasOwn(Oi,i)){if(i==="backdrop"){if(r===null)continue;e(r&&typeof r.data=="string"&&r.data.length<=12*1024*1024&&/^data:image\/(webp|png);base64,[A-Za-z0-9+/]+=*$/.test(r.data)&&Number.isFinite(r.aspect)&&r.aspect>0),t[i]={data:r.data,aspect:r.aspect};continue}i==="background"?e(["Studio","Color","Photo"].includes(r)):i==="world"||i==="tint"?e(typeof r=="string"&&/^#[a-f0-9]{6}$/i.test(r)):ka[i]?e(Number.isInteger(r)&&r>=ka[i][0]&&r<=ka[i][1]):e(typeof r=="boolean"),t[i]=r}return e(t.background!=="Photo"||t.backdrop),t}function Dw(n,e,t,i,r,s){let o=t*t+i*i,a=1,c=0;function l(u,h){let f=u-n,p=h-e;if(!o){f*f+p*p<=s*s&&(a=0,c=1);return}let g=f*i-p*t,x=s*s*o-g*g;if(x<0)return;let m=f*t+p*i,d=Math.sqrt(x);a=Math.min(a,(m-d)/o),c=Math.max(c,(m+d)/o)}if(l(r.x,r.y),r.length){let f=function(x,m,d,y){if(Math.abs(m)<1e-10)return x>=d&&x<=y;let _=(d-x)/m,v=(y-x)/m;return u=Math.max(u,Math.min(_,v)),h=Math.min(h,Math.max(_,v)),u<=h};l(r.endX,r.endY);let u=0,h=1,p=n-r.x,g=e-r.y;f(p*r.cos+g*r.sin,t*r.cos+i*r.sin,0,r.length)&&f(g*r.cos-p*r.sin,i*r.cos-t*r.sin,-s,s)&&(a=Math.min(a,u),c=Math.max(c,h))}if(a=Math.max(0,a),c=Math.min(1,c),c>a)return[a,c]}function Uw(n,e,t){if(t-e<1e-8)return!1;let i=0;for(;i<n.length&&n[i][1]<e;)i++;if(i<n.length&&n[i][0]<=e&&n[i][1]>=t)return!1;let r=i;for(;r<n.length&&n[r][0]<=t;)e=Math.min(e,n[r][0]),t=Math.max(t,n[r][1]),r++;return n.splice(i,r-i,[e,t]),!0}function Nw(n,e){let t=[],{p:i,flow:r}=n;function s(a,c){if(c-a<1e-6)return;let l={...n,p:[]};r&&(l.flow=[]);function u(h){let f=Math.floor(h),p=Math.min(f+1,i.length/4-1),g=h-f;for(let x=0;x<4;x++)l.p.push(i[f*4+x]*(1-g)+i[p*4+x]*g);r&&l.flow.push(r[f]*(1-g)+r[p]*g)}u(a);for(let h=Math.floor(a)+1;h<c;h++)u(h);u(c),t.push(l)}let o=0;for(let[a,c]of e)s(o,a),o=c;return s(o,i.length/4-1),t}function r0(n,{radius:e,vacuum:t,flat:i,near:r,far:s,shield:o}){let a=new Map,c;function l(h,f){let{x:p,y:g}=c||{x:h,y:f};c={x:h,y:f};let x=Math.hypot(h-p,f-g),m={x:p,y:g,endX:h,endY:f,length:x,cos:(h-p)/(x||1),sin:(f-g)/(x||1)},d=Math.min(p,h)-e,y=Math.max(p,h)+e,_=Math.min(g,f)-e,v=Math.max(g,f)+e,M=!1;for(let b of n){if(b.removed||b.left>y||b.right<d||b.top>v||b.bottom<_)continue;let S=b.screen;for(let T=4;T<S.length;T+=4){let w=S[T-4],A=S[T-3],C=S[T],E=S[T+1],R=S[T-2],P=S[T+2];if(R<r||P<r||Math.min(R,P)>s)continue;let B=t?Math.max(S[T-1],S[T+3]):0;if(Math.max(w,C)+B<d||Math.min(w,C)-B>y||Math.max(A,E)+B<_||Math.min(A,E)-B>v)continue;let N=C-w,X=E-A,k=Dw(w,A,N,X,m,e+B);if(!k)continue;let[J,ne]=k,z=fe=>i?fe:fe*R/((1-fe)*P+fe*R),ee=o?Math.min(512,Math.max(1,Math.ceil((ne-J)*Math.hypot(N,X)/3))):1;for(let fe=0;fe<ee;fe++){let me=J+(ne-J)*fe/ee,re=J+(ne-J)*(fe+1)/ee,G=(me+re)*.5,H=R+(P-R)*z(G);if(H>s||o?.(w+G*N,A+G*X,H))continue;if(t){b.removed=!0;break}let $=T/4-1;Uw(b.cuts??=[],$+z(me),$+z(re))&&(b.pieces=null,M=!0,a.set(b.stroke,b))}if(b.removed){M=!0,a.set(b.stroke,b);break}}}return M}function u(h){let f=[];for(let p of h){let g=a.get(p);if(!g)f.push(p);else if(!g.removed){g.pieces??=Nw(p,g.cuts);for(let x of g.pieces)f.push(x)}}return f}return{sweep:l,result:u,get changed(){return a.size>0}}}function s0(n){return n.groups?n:{...n,groups:[{id:1,name:"Group 1",hidden:!1}],activeGroup:1,strokes:n.strokes.map(e=>({...e,group:1}))}}function To(n,e){return n.solo!=null?n.solo===e.id:!e.hidden}function ys(n){if(!n.groups)return n.strokes;let e=new Set(n.groups.filter(t=>To(n,t)).map(t=>t.id));return e.size===n.groups.length?n.strokes:n.strokes.filter(t=>e.has(t.group))}var ki=D,Nu=["Cube","Pyramid","Sphere","Tube"];function a0(n,e){return{kind:n,size:e,segments:{Cube:4,Pyramid:4,Sphere:32,Tube:24}[n],matrix:new De().toArray()}}function od(n,e){let t=[0];for(let s=1;s<n.length;s++)t.push(t[s-1]+n[s].distanceTo(n[s-1]));let i=t.at(-1);if(!(i>1e-6))throw Error("Use a longer stroke.");let r=1;return Array.from({length:e},(s,o)=>{let a=i*o/(e-1);for(;r<n.length-1&&t[r]<a;)r++;return n[r-1].clone().lerp(n[r],(a-t[r-1])/(t[r]-t[r-1]||1))})}function o0(n,e,t){let i=new Mt;return i.setAttribute("position",new xt(n,3)),i.setAttribute("uv",new xt(e,2)),i.setIndex(t),i}function c0(n){let e=[],t=[],i=[],r=n[0].length;return n.forEach((s,o)=>s.forEach((a,c)=>{let l=o*r+c;e.push(a.x,a.y,a.z),t.push(c/(r-1),o/(n.length-1)),c&&o&&i.push(l-r-1,l-r,l,l-r-1,l,l-1)})),{pos:e,uv:t,ids:i}}function ad(n){if(n.pos)return o0(n.pos,n.uv,n.ids);if(n.matrix){let i=n.segments,r=n.size,s=r/2,o;switch(n.kind){case"Cube":o=new Rr(r,r,r,i,i,i);break;case"Sphere":o=new eo(s,i,Math.max(3,Math.ceil(i/2)));break;case"Tube":o=new $s(s,s,r,i,12,!0);break;case"Pyramid":o=new Ks(s,r,i,12,!1,Math.PI/4);break}return o.applyMatrix4(new De().fromArray(n.matrix))}let e=new En().fromArray(n.q);if(n.kind==="Curve"){let i=new ki(0,0,n.h*.4).applyQuaternion(e),r=[],s=[],o=[];return n.points.forEach((a,c)=>{let l=new ki(...a),u=c*2,h=c/(n.points.length-1);r.push(...l.clone().sub(i).toArray(),...l.add(i).toArray()),s.push(h,0,h,1),c&&o.push(u-2,u-1,u,u,u-1,u+1)}),o0(r,s,o)}return(n.kind==="Sphere"?new eo(Math.min(n.w,n.h)*.42,64,40):new wi(n.w,n.h)).applyQuaternion(e).translate(...n.center)}function l0(n,e){let t=[];for(let s of n){let o=[];for(let l=0;l<s.p.length;l+=4)o.push(new ki().fromArray(s.p,l));let a=od(o,65),c=t.at(-1);if(c){let l=h=>c.reduce((f,p,g)=>f+p.distanceToSquared(h[g]),0),u=a.slice().reverse();if(l(u)<l(a)&&a.reverse(),l(a)<1e-10)throw Error("Choose a different stroke. These rails overlap.")}t.push(a)}let i=[],r=Math.max(4,Math.min(24,Math.floor(160/(t.length-1))));for(let s=0;s<t.length-1;s++){let o=t[s],a=t[s+1],c=t[s-1]||o,l=t[s+2]||a;for(let u=0;u<r;u++){let h=u/r,f=1-h;i.push(o.map((p,g)=>{let x=a[g].clone().sub(c[g]).multiplyScalar(.5),m=l[g].clone().sub(o[g]).multiplyScalar(.5),d=p.clone().multiplyScalar(f*f*(1+2*h)).addScaledVector(a[g],h*h*(3-2*h)).addScaledVector(x,f*f*h).addScaledVector(m,-f*h*h);if(t.length===2&&g>0&&g<o.length-1){let y=Math.min(8,g,o.length-1-g),_=o[g-y].clone().lerp(a[g-y],h).add(o[g+y].clone().lerp(a[g+y],h)).multiplyScalar(.5);d.lerp(_,3*f*h)}return p.clone().lerp(a[g],h).lerp(d,e)}))}}return i.push(t.at(-1)),{kind:"Loft",...c0(i)}}function u0(n,e,t){let i,r,s;if(n.kind==="Curve"){let f=od(n.points.map(g=>new ki(...g)),129),p=new ki(0,0,n.h*.4).applyQuaternion(new En().fromArray(n.q));({pos:i,uv:r,ids:s}=c0(Array.from({length:33},(g,x)=>f.map(m=>m.clone().addScaledVector(p,x/16-1)))))}else{let f=ad(n);for(i=Array.from(f.attributes.position.array),r=Array.from(f.attributes.uv.array),s=Array.from(f.index.array),f.dispose();s.length<3600;){let x=function(m,d){let y=Math.min(m,d)*1e5+Math.max(m,d);if(p.has(y))return p.get(y);let _=i.length/3;for(let v=0;v<3;v++)i.push((i[m*3+v]+i[d*3+v])/2);for(let v=0;v<2;v++)r.push((r[m*2+v]+r[d*2+v])/2);return p.set(y,_),_},p=new Map,g=[];for(let m=0;m<s.length;m+=3){let d=s[m],y=s[m+1],_=s[m+2],v=x(d,y),M=x(y,_),b=x(_,d);g.push(d,v,b,v,y,M,b,M,_,v,M,b)}s=g}}let o=(t?new ki(0,-1,0):new ki(1,0,0)).applyQuaternion(e.quaternion),a=new ki(0,0,1).applyQuaternion(e.quaternion),c=[],l=new ki,u=1/0,h=-1/0;for(let f=0;f<i.length;f+=3){let p=l.fromArray(i,f).dot(o);u=Math.min(u,p),h=Math.max(h,p),c.push(p)}if(h-u<1e-5)throw Error("Orbit to see the surface, then try Bend again.");return{sheet:{kind:"Bend",pos:i,uv:r,ids:s},normal:a,weights:c.map(f=>(f-u)/(h-u))}}function h0(n,e,t){let i=od(e.map(u=>new ki(...u)),129),r=i.at(-1).clone().sub(i[0]);if(r.length()<1e-5)throw Error("Draw an open arc with distinct endpoints.");let s=n.normal.clone().cross(r).normalize(),o=i[0].clone(),a=i.map(u=>u.sub(o).dot(s)),c=n.sheet.pos.slice(),l=n.normal;return n.weights.forEach((u,h)=>{let f=u*128,p=Math.min(127,Math.floor(f)),g=(a[p]+(a[p+1]-a[p])*(f-p))*t;c[h*3]+=l.x*g,c[h*3+1]+=l.y*g,c[h*3+2]+=l.z*g}),{...n.sheet,pos:c}}var tn=D,Zn=new Si,Ao=new fa,m0=new tn(0,1,0),Vt=document.querySelector("#stage"),Fw=document.querySelector("#axis"),ku=Uu(Zn,ii),Ga=ku.sync,zu=Lu(Zn,ii),Wa=zu.sync;Ao.firstHitOnly=!0;var vn;try{vn=new au({canvas:Vt,alpha:!0,antialias:!0})}catch(n){throw document.querySelector("#toast").textContent="WebGL 2 is unavailable. Try Chrome with hardware acceleration enabled.",n}var{instance:{exports:Bu}}=await WebAssembly.instantiate(await(await fetch("./tubes.wasm")).arrayBuffer(),{env:{abort(){throw Error("Geometry error")}}}),Eo=65536,vs=8;function hd(n,e,t,i,r,s){let o=t.length/4,a=Eo+t.length*4,c=Bu.memory,l=a+o*s*12-c.buffer.byteLength;l>0&&c.grow(Math.ceil(l/65536)),new Float32Array(c.buffer,Eo,t.length).set(t),Bu.tube(Eo,a,o,s,i,...r),n.set(new Float32Array(c.buffer,a,o*s*3),e)}function fd(n,e,t,i,r){for(let s=0;s<i;s++)for(let o=0;o<r;o++,t++){if(s<i-1){let a=o===r-1?t-o:t+1;n[e++]=t,n[e++]=a,n[e++]=t+r,n[e++]=a,n[e++]=a+r,n[e++]=t+r}(s===0||s===i-1)&&o>0&&o<r-1&&(n[e++]=t-o,n[e++]=s?t:t+1,n[e++]=s?t+1:t)}return e}function Vu(n){let e=0;for(let g of n)e+=g.p.length/4;let t=new Float32Array(e*vs*3),i=new Float32Array(t.length),r=new Uint32Array(e*vs*6),s=new Float32Array(t.length),o=new Float32Array(e*vs*4),a=new Uint8Array(o.length),c=zr.map(()=>[]),l=0,u=0;for(let{p:g,color:x,brush:m=zn,normal:d=[0,0,1],flow:y}of n){let _=u,v=Ji.indexOf(m.profile),M=Yr.indexOf(m.material),b=Zr.indexOf(m.pattern),S=g.length/4;hd(t,l*3,g,v,d,vs),u=fd(r,u,l,S,vs);let T=new Fe(x);for(let A=0;A<S;A++)for(let C=0;C<vs;C++){if(T.toArray(i,l*3),M===3)s[3*l]=g[4*A+3];else for(let E=0;E<3;E++)s[3*l+E]=t[3*l+E]-g[4*A+E];o[4*l]=m.opacity*.01*(y?.[A]??1),o[4*l+1]=M,o[4*l+2]=b,o[4*l+3]=m.intensity*.01,a[4*l]=Math.round(m.angle*255/180),a[4*l+1]=Math.round(m.contrast*2.55),a[4*l+2]=v===5?255:0,a[4*l+3]=Math.round(m.glow*2.55),l++}let w=r.subarray(_,u);c[M===3?4:m.opacity<100||y||v===5?1:0].push(w),M===1&&c[2].push(w),M===2&&m.glow&&c[3].push(w)}let h=new Mt;h.setAttribute("position",new ut(t,3)),h.setAttribute("color",new ut(i,3)),h.setAttribute("radial",new ut(s,3)),h.setAttribute("surface",new ut(o,4)),h.setAttribute("detail",new ut(a,4,!0));let f=new Uint32Array(c.reduce((g,x)=>x.reduce((m,d)=>m+d.length,g),0)),p=0;for(let g of[0,2,1,3,4]){let x=p;for(let m of c[g])f.set(m,p),p+=m.length;p>x&&h.addGroup(x,p-x,g)}return h.setIndex(new ut(f,1)),h}var _s,f0,Nn,Yn,Ou;function g0(n){let e=new Fe(n.color),t=.19+.81*(.25*e.r+.65*e.g+.1*e.b);return new Fe(.012*t,.91*t,.47*t)}var Co=new pa(new at,1085802);Co.material.transparent=!0;Co.material.opacity=.6;Co.material.fog=!1;function ld(n,e){if(n&&(Zn.remove(n),n.geometry.dispose()),!e.length)return;let t=new pt(Vu(e),zr);return Zn.add(t),t}function _n(n,e){Ou=null,Yn&&Yn.remove(Co);let t=e?.size>0;_s=ld(_s,t?n.filter(i=>!e.has(i)):n),Yn=ld(Yn,t?[...e].map(i=>({...i,color:g0(i),brush:{...zn,profile:i.brush?.profile||"Round"},flow:null})):[]),Yn&&(Yn.geometry.computeBoundingBox(),Co.box.copy(Yn.geometry.boundingBox),Yn.add(Co),Yn.matrixAutoUpdate=!1,Yn.renderOrder=1),ii()}function x0(n,e){if(Ou!==n&&(_n(n),Ou=n),!_s)return;let t=_s.geometry.attributes.color,i=0;for(let r of n){let s=e.has(r)?g0(r):new Fe(r.color),o=i+r.p.length/4*vs;for(;i<o;i++)t.setXYZ(i,s.r,s.g,s.b)}t.needsUpdate=!0,ii()}function dd(n){Yn&&(Yn.matrix.copy(n),Yn.matrixWorldNeedsUpdate=!0,ii())}function Ci(){return It}function zi(n){f0=ld(f0,n),ii()}var hr=new da(80,80,8559533,10071226);hr.renderOrder=-3;hr.position.y=-1.38;hr.material.transparent=!0;hr.material.opacity=.29;hr.material.depthWrite=!1;Zn.add(hr);Zn.fog=new Qo(15397109,.05);var Hu=new ga(40);Hu.setColors(15293259,2402170,3704796);Hu.visible=!1;Zn.add(Hu);var ud=sd(vn,ii),za=sd(vn,()=>{}),y0=Oi;function Xa(){ud.draw(Zn,It,y0,de,Vt.width,Vt.height)}function qa(n=Oi){y0=n,Hu.visible=n.axes,hr.visible=n.grid,document.getElementById("editor").classList.toggle("customWorld",n.background!=="Studio"),document.getElementById("grid").classList.toggle("on",n.grid),Zn.fog.color.set(n.world),Zn.fog.density=n.render&&n.fog?n.density/100:.05,hr.material.fog=!0,ud.load(n.background==="Photo"?n.backdrop:null)?.catch(()=>{}),n.background==="Studio"&&!(n.render&&(n.blur||n.grain||n.pixels))&&ud.release(),ii()}function v0(n,e){Xa();let t=document.createElement("canvas"),i=t.getContext("2d"),r=n/innerWidth,s=e/innerHeight,o=i.createRadialGradient(0,0,0,0,0,1);return o.addColorStop(0,"#fbfcfd"),o.addColorStop(.68,"#edf2f5"),o.addColorStop(1,"#e0e8ef"),i.save(),i.translate(.5-(r-.48)/.7354,.5-(s-.38)/.8768),i.fillStyle=o,i.fillRect(-2,-2,4,4),i.restore(),i.drawImage(Vt,Math.floor(r*Vt.width),Math.floor(s*Vt.height),1,1,0,0,1,1),"#"+Array.from(i.getImageData(0,0,1,1).data.slice(0,3),a=>a.toString(16).padStart(2,"0")).join("")}function _0(){return{heading:Math.round(kt.radToDeg(Math.atan2(Math.sin(de.yaw),Math.cos(de.yaw)))),altitude:Math.round(kt.radToDeg(de.pitch))}}var d0=new Ti(-1,1,1,-1,.01,500),Fu=new fn(36,1,.01,500),It=Fu,cd=!1,M0;function b0(n){M0=n}var de={yaw:0,pitch:0,d:10,target:new tn,flat:!1};function Gu(n,e){return n.focal?18/(n.focal*e):Math.tan(Math.PI/10)}function Ro(n=de){return n.focal??18/(innerWidth/innerHeight*Math.tan(Math.PI/10))}function S0(){delete de.focal,delete de.pin}function Ya(n=!1){S0(),Object.assign(de,{yaw:n?.79:0,pitch:n?.35:0,d:Math.max(9.4,8.9*innerHeight/innerWidth),target:new tn,flat:!1}),Fn()}function Ms(n){n&&(S0(),Object.assign(de,n,{target:new tn().fromArray(n.target)}),Fn())}function Vi(){return{...de,target:de.target.toArray()}}function w0(n,e){let t=new Si,i=new pt(Vu(e),zr),r=new Ti(-3,3,.78,-.78,.01,20);r.position.z=5,t.add(i);let s=n.getContext("2d"),o=Math.min(Vt.width/n.width,Vt.height/n.height,1),a=Math.floor(n.width*o),c=Math.floor(n.height*o),l=vn.getPixelRatio();try{vn.setViewport(0,0,a/l,c/l),vn.render(t,r),s.clearRect(0,0,n.width,n.height),s.drawImage(Vt,0,Vt.height-c,a,c,0,0,n.width,n.height)}finally{i.geometry.dispose(),vn.setViewport(0,0,innerWidth,innerHeight),Xa()}}async function Wu(n,e=480,t=320){let i=new Si,r=Uu(i,()=>{});r.sync(n.images,-2),await r.ready();let s=n.environment||Oi,o=s.background==="Photo"?new $t(await kr(s.backdrop)):null;o&&(o.colorSpace=Jt,o.needsUpdate=!0);let a=Lu(i,()=>{});a.sync(n.models,-2);let{yaw:c,pitch:l,d:u,target:h,flat:f}=n.camera,p=e/t,g=Gu(n.camera,p),x=u*g,m=f?new Ti(-x*p,x*p,x,-x,.01,500):new fn(kt.radToDeg(2*Math.atan(g)),p,.01,500),d=new tn().fromArray(h);m.position.setFromSphericalCoords(u,Math.PI/2-l,c).add(d),m.lookAt(d);let y=new pt(Vu(ys(n)),zr);i.add(y);let _=document.createElement("canvas");_.width=e,_.height=t;let v=_.getContext("2d"),M=Math.min(Vt.width/e,Vt.height/t,1),b=Math.floor(e*M),S=Math.floor(t*M),T=vn.getPixelRatio();try{return vn.setViewport(0,0,b/T,S/T),za.draw(i,m,s,n.camera,b,S,{texture:o}),v.drawImage(Vt,0,Vt.height-S,b,S,0,0,e,t),_.toDataURL("image/webp",.9)}finally{vn.setViewport(0,0,innerWidth,innerHeight),y.geometry.dispose(),r.sync(),a.sync(),o?.dispose(),Xa()}}function pd(){de.pin&&de.target.fromArray(de.pin);let n=Math.max(Math.abs(Math.cos(de.yaw)),Math.abs(Math.sin(de.yaw)));Math.abs(Math.tan(de.pitch))>n?(de.pitch=Math.sign(de.pitch)*(Math.PI/2-1e-4),de.yaw=0):(de.pitch=0,de.yaw=Math.round(de.yaw/(Math.PI/2))*Math.PI/2),de.flat=!0,Fn()}function md(n,e){let t=de.yaw-n*.006,i=kt.clamp(de.pitch+e*.006,-1.5707,1.5707);if(de.pin){let r=new tn().fromArray(de.pin),s=new En().setFromEuler(new ti(-i,t,0,"YXZ"));de.target.sub(r).applyQuaternion(It.quaternion.clone().invert()).applyQuaternion(s).add(r)}de.yaw=t,de.pitch=i,Fn()}function Bw(){let n=Fw.getContext("2d");n.clearRect(0,0,180,180);let e=It.quaternion.clone().invert(),i=[new tn(1,0,0),m0.clone(),new tn(0,0,1)].flatMap((r,s)=>[1,-1].map(o=>({v:r.clone().multiplyScalar(o).applyQuaternion(e),s:o,i:s})));for(let{v:r,s,i:o}of i.sort((a,c)=>a.v.z-c.v.z)){let a=90+r.x*64,c=90-r.y*64;n.globalAlpha=s>0?1:.45,n.strokeStyle=n.fillStyle=["#e95b4b","#24a77a","#3887dc"][o],n.lineWidth=4,n.beginPath(),n.moveTo(90,90),n.lineTo(a,c),n.stroke(),n.beginPath(),n.arc(a,c,s>0?18:8,0,7),n.fill(),s>0&&(n.fillStyle="white",n.font="bold 21px Arial",n.textAlign="center",n.fillText("XYZ"[o],a,c+7))}}function Fn(){let n=innerWidth/innerHeight,e=Gu(de,n),t=de.d*e;Fu.fov=kt.radToDeg(2*Math.atan(e)),It=de.flat?d0:Fu,Object.assign(d0,{left:-t*n,right:t*n,top:t,bottom:-t}),Fu.aspect=n,It.position.setFromSphericalCoords(de.d,Math.PI/2-de.pitch,de.yaw).add(de.target),It.lookAt(de.target),It.updateProjectionMatrix(),It.updateMatrixWorld(),document.querySelector("#lens").textContent=de.flat?"Orthographic":"Perspective \xB7 "+Math.round(Ro())+" mm";let i=document.getElementById("pivotMarker");if(i.hidden=!de.pin||!document.getElementById("showPivot").checked,!i.hidden){let r=new tn().fromArray(de.pin).project(It);i.hidden=Math.abs(r.z)>1,i.style.left=(r.x+1)*50+"%",i.style.top=(1-r.y)*50+"%"}M0?.(),document.querySelector("#projection").classList.toggle("on",de.flat),Bw(),ii()}function ii(){cd||(cd=!0,requestAnimationFrame(()=>{cd=!1,Xa()}))}function T0(){vn.setPixelRatio(Math.min(2,devicePixelRatio)),vn.setSize(innerWidth,innerHeight,!1),Fn()}window.addEventListener("resize",T0);T0();function gd(n,e){Ao.setFromCamera({x:n/innerWidth*2-1,y:1-e/innerHeight*2},It);let t=Ao.ray.direction,i=It.matrixWorldInverse.elements,r=-(i[2]*t.x+i[6]*t.y+i[10]*t.z);return Ao.near=It.near/r,Ao.far=It.far/r,Ao}function Ha(n,e){return gd(n,e).ray.intersectPlane(new dn().setFromNormalAndCoplanarPoint(It.getWorldDirection(new tn),de.target),new tn)}function Za(n,e,t,i,r){let s=Ha(n,e);de.d=kt.clamp(de.d*r,.45,400),Fn(),de.target.add(s.sub(Ha(t,i))),Fn()}function Xu(n,e){let t=zu.target||ku.target||Nn;return t?gd(n,e).intersectObject(t,!1)[0]?.point:Ha(n,e)}function jt(){return 2*de.d*Gu(de,innerWidth/innerHeight)/innerHeight}function A0(n,e){let t=new tn,i=jt();return n.map(r=>{let{p:s}=r,o=new Float64Array(s.length),a=1/0,c=1/0,l=-1/0,u=-1/0;for(let h=0;h<s.length;h+=4){t.fromArray(s,h).applyMatrix4(It.matrixWorldInverse);let f=-t.z,p=e+s[h+3]/i*(de.flat?1:de.d/Math.max(.01,f));t.applyMatrix4(It.projectionMatrix);let g=(t.x+1)*innerWidth/2,x=(1-t.y)*innerHeight/2;o[h]=g,o[h+1]=x,o[h+2]=f,o[h+3]=p,a=Math.min(a,g-p),l=Math.max(l,g+p),c=Math.min(c,x-p),u=Math.max(u,x+p)}return{stroke:r,screen:o,left:a,right:l,top:c,bottom:u}})}function Ja(n,e=!1,t=!1){let i=A0(n,8),r=jt();return(s,o)=>{let a,c=1/0,l=1/0;for(let{stroke:u,screen:h,left:f,right:p,top:g,bottom:x}of i)if(!(s<f||s>p||o<g||o>x))for(let m=4;m<h.length;m+=4){let d=h[m-4],y=h[m-3],_=h[m]-d,v=h[m+1]-y,M=kt.clamp(((s-d)*_+(o-y)*v)/(_*_+v*v||1),0,1),b=d+_*M,S=y+v*M,T=kt.lerp(h[m-2],h[m+2],M),w=Math.hypot(b-s,S-o)-kt.lerp(h[m-1],h[m+3],M);if(!(T<It.near||T>It.far||w>0||w>c+.1||Math.abs(w-c)<.1&&T>l)){if((Nn||ku.target||zu.target)&&!e){let A=Xu(b,S);if(A&&-A.applyMatrix4(It.matrixWorldInverse).z+r*2<T)continue}if(a=u,t){let A=de.flat?M:M*h[m-2]/((1-M)*h[m+2]+M*h[m-2]);a=new tn().fromArray(u.p,m-4).lerp(new tn().fromArray(u.p,m),A)}c=w,l=T}}return a}}function E0(n,e,t){let i=Ja(n,!0,!0)(e,t);if(i)return i;if(!hr.visible)return null;let r=gd(e,t).ray.intersectPlane(new dn(m0,1.38),new tn);return r&&Math.max(Math.abs(r.x),Math.abs(r.z))<=40?r:null}function C0(n){if(!n.length)return!1;let e=new at,t=new tn,i=0;for(let{p:o}of n)for(let a=0;a<o.length;a+=4)e.expandByPoint(t.fromArray(o,a)),i=Math.max(i,o[a+3]);let r=e.expandByScalar(i).getBoundingSphere(new Ln),s=Gu(de,innerWidth/innerHeight)*Math.min(1,innerWidth/innerHeight);return de.target.copy(r.center),delete de.pin,de.d=kt.clamp(r.radius*1.12/(de.flat?s:Math.sin(Math.atan(s))),.45,400),Fn(),!0}function R0(n,e,t){let i=jt()*2,r=Nn||ku.target||zu.target?(s,o,a)=>{let c=Xu(s,o);return c&&-c.applyMatrix4(It.matrixWorldInverse).z+i<a}:null;return r0(A0(n,0),{radius:e,vacuum:t,shield:r,flat:de.flat,near:It.near,far:It.far})}function qu(n,e){return{kind:n,center:de.target.toArray(),q:It.quaternion.toArray(),w:jt()*innerWidth*.76,h:jt()*innerHeight*.72,points:e}}function I0(){return Nn.geometry.computeBoundingBox(),Nn.geometry.boundingBox.getCenter(new tn)}function P0(n){Nn.matrixAutoUpdate=!1,Nn.matrix.copy(n),Nn.matrixWorldNeedsUpdate=!0,ii()}function Hi(n,e=null){if(Nn&&(Zn.remove(Nn),Nn.traverse(a=>{a.geometry.dispose(),a.material.dispose()}),Nn=null),ii(),!n)return;let t=ad(n),i=e||Array.from({length:t.attributes.position.count},()=>1);t.setAttribute("progress",new xt(i,1));let r=n.matrix?n.segments:n.kind==="Sphere"?24:n.kind==="Plane"?Math.max(4,Math.round(12*n.w/n.h)):12,s=n.kind==="Cube"?n.segments:12,o=new mn({transparent:!0,side:Ot,depthWrite:!1,uniforms:{scale:{value:new Ze(r,s)}},vertexShader:"attribute float progress;varying float start;varying vec2 v;void main(){start=progress;v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float start;varying vec2 v;uniform vec2 scale;
 void main(){vec2 t=v*scale; vec2 grid=abs(fract(t-.5)-.5)/max(fwidth(t),vec2(.0001));
 float l=1.-smoothstep(.0,1.,min(grid.x,grid.y));
 vec2 e=min(v,1.-v)/max(fwidth(v),vec2(.00001));
 float edge=1.-smoothstep(.4,1.8,min(e.x,e.y));
 gl_FragColor=start<max(.012,2.*fwidth(start))?vec4(1.,.38,.05,.97):vec4(.15,.61,.8,.085+.19*l+.45*edge);}`});Nn=new pt(t,o),Nn.updateMatrixWorld(),Zn.add(Nn)}var p0,Va=new tr;for(let n=0;n<3;n++){let e=new tn().setComponent(n,1);Va.add(new ma(e,new tn,1,[15293259,2402170,3704796][n]))}function L0(n){clearTimeout(p0),Va.children.forEach((e,t)=>{e.visible=!!(n&1<<t)}),Va.scale.setScalar(jt()*135),Zn.add(Va),ii(),p0=setTimeout(()=>{Zn.remove(Va),ii()},1200)}function D0(n){let e=It.clone(),t=innerWidth/innerHeight,i=new Si,r=Uu(i,()=>{}),o=_s&&!Yn&&!Ou?_s.geometry:Vu(ys(n)),a=new pt(o,zr),c=n.environment||Oi,l=Vi(),u=za.load(c.background==="Photo"?c.backdrop:null);i.add(a);let h=Lu(i,()=>{}),f=(n.models||[]).filter(d=>d.mode!=="hidden"),p=(n.images||[]).filter(d=>d.mode==="trace"||d.mode==="view"),g=!1,x=!1;async function m(d,{background:y,color:_,include:v},M){let b=v&&p.length+f.length>0;if(b!==g&&(h.sync(b?f:[],-2),r.sync(b?p:[],-2),g=b),b&&await r.ready(),await u,x)return;let{width:S,height:T}=d,w=d.getContext("2d");if(!w)throw Error("Canvas unavailable. Choose a lower resolution.");let A=Math.max(S,T*t),C=A/t,E=(A-S)/2,R=(C-T)/2;if(w.clearRect(0,0,S,T),y==="studio"){w.save(),w.translate(A*.48-E,C*.38-R),w.scale(A*.52*Math.SQRT2,C*.62*Math.SQRT2);let J=w.createRadialGradient(0,0,0,0,0,1);J.addColorStop(0,"#fbfcfd"),J.addColorStop(.68,"#edf2f5"),J.addColorStop(1,"#e0e8ef"),w.fillStyle=J,w.fillRect(-2,-2,4,4),w.restore()}else y==="solid"&&(w.fillStyle=_,w.fillRect(0,0,S,T));let P=c.render&&y!=="transparent"?Math.min(Math.floor(Math.min(Vt.width,Vt.height)/4),(c.blur?25:0)+(c.pixels?Math.ceil(c.block*A/innerWidth/2)+1:0)):0,B=Math.min(Vt.width-2*P,1536),N=Math.min(Vt.height-2*P,1536);if(!B||!N)throw Error("Reopen the drawing and try again.");let X=Math.ceil(S/B)*Math.ceil(T/N),k=0;for(let J=0;J<T;J+=N)for(let ne=0;ne<S;ne+=B){let z=Math.min(B,S-ne),ee=Math.min(N,T-J),fe=vn.getPixelRatio();if(Vt.width<z||Vt.height<ee||vn.getContext().isContextLost())throw Error("Display changed. Reopen Export image and try again.");let me=E+ne-P,re=R+J-P,G=z+2*P,H=ee+2*P;e.setViewOffset(A,C,me,re,G,H);let $=vn.getViewport(new Rt);try{vn.setViewport(0,0,G/fe,H/fe),za.draw(i,e,c,l,G,H,{background:y,color:_,x:me,y:re,fw:A,fh:C}),w.drawImage(Vt,P,Vt.height-ee-P,z,ee,ne,J,z,ee)}finally{vn.setViewport($),Xa()}M&&++k<X&&await M(k/X)}}return{draw:m,aspect:t,hasInk:o.index.count>0,planes:p.length+f.length,flat:e.isOrthographicCamera,dispose(){x=!0,r.sync(),h.sync(),_s?.geometry!==o&&o.dispose(),za.load(null),za.release()}}}function U0(n,e,{mode:t,radius:i,inner:r,strength:s}){let o=Bu.memory,a=Eo+n.byteLength-o.buffer.byteLength;a>0&&o.grow(Math.ceil(a/65536));let c=new Float64Array(o.buffer,Eo,n.length);c.set(n);let l=!1;for(let[u,h,f,p]of e)Bu.deform(Eo,n.length/3,t,u,h,f,p,i,r,s)&&(l=!0);return l&&n.set(c),l}var Ke=n=>document.getElementById(n),N0=(n,e)=>{let t=document.createElement("button");return t.textContent=n,t.onclick=e,t};function Ow(n,e){if(n.brush)return n.brush;let t=Math.max(1,Math.min(100,Math.round(2*n.p[3]/e)));return{...zn,color:n.color,width:t,pressure:"Off"}}function kw(n,e,t){if(!Object.keys(t).some(s=>e[s]!==t[s]))return n;if(!n.brush&&Object.keys(t).every(s=>s==="color"))return{...n,color:t.color};let i={...e,...t},r={...n,brush:i,color:i.color,normal:n.normal||[0,0,1]};if(i.width!==e.width){let s=i.width/e.width;r.p=n.p.slice();for(let o=3;o<r.p.length;o+=4)r.p[o]*=s}return r}function F0({selected:n,ink:e,presets:t=[],exit:i}){let r=Ke("stylePanel"),s=jt(),o=new Map(e.map(E=>[E,Ow(E,s)])),a={},c=[],l=[],u=n,h={},f=null,p=0,g=!1,x=!1,m=(E,R)=>R==="group"?E.group:o.get(E)[R];function d(E){if(E in h)return h[E];let R=m(u.values().next().value,E);for(let P of u)if(m(P,E)!==R)return null;return R}function y(E){let R=new Map;for(let P of u){let B=kw(P,o.get(P),E);B!==P&&R.set(P,B)}return R}function _(){if(p=0,x)return _n(e,u);if(g)return _n(e);let E=y(f||h);_n(e.map(R=>E.get(R)||R))}function v(E){f={...h,...E},p||(p=requestAnimationFrame(_))}function M(){f=null,Ke("styleCount").textContent=u.size+(u.size===1?" stroke":" strokes"),Ke("styleUndo").disabled=!c.length,Ke("styleRedo").disabled=!l.length;let E=Object.keys(h).length>0;Ke("styleApply").disabled=!E&&u===n;for(let N of Ke("styleMatch").children)N.disabled=E||u.size===e.length;Ke("matchHint").textContent=E?"Undo style changes to expand the selection.":u.size===e.length?"All visible ink selected.":"Matches visible strokes across groups.";let R=d("color"),P=d("material"),B=d("profile");Ke("inkHex").value=R?.toUpperCase()||"",Ke("inkHex").placeholder="Mixed",Ke("inkColor").value=R||o.get(u.values().next().value).color,Ke("styleProfile").textContent=B||"Mixed",Ke("styleMaterial").textContent=P||"Mixed";for(let[N,X]of[["inkProfiles",B],["inkMaterials",P],["inkSwatches",R]])for(let k of Ke(N).children){let J=k.value===X;k.classList.toggle("on",J),k.setAttribute("aria-pressed",String(J))}for(let[N,{slider:X,number:k}]of Object.entries(a)){let J=d(N);X.value=J??o.get(u.values().next().value)[N],k.value=J??"",k.placeholder="Mix",X.setAttribute("aria-valuetext",J===null?"Mixed":String(J))}Ke("inkGlow").hidden=P!=="Glow",Ke("inkPatternRow").hidden=!["Shaded","Shadeless"].includes(P),Ke("inkPattern").value=d("pattern")||"",Ke("inkPreset").value="",p||(p=requestAnimationFrame(_))}function b(E,R=u){c.push({targets:u,patch:h}),c.length>60&&c.shift(),l.length=0,h=E,u=R,M()}function S(E){let R={...h,...E};for(let P of Object.keys(E)){let B=!0;for(let N of u)if(m(N,P)!==E[P]){B=!1;break}B&&delete R[P]}if(Object.keys(E).every(P=>h[P]===R[P]))return M();b(R)}function T(E){let R=E?l:c;if(!R.length)return;let P=R.pop();(E?c:l).push({targets:u,patch:h}),u=P.targets,h=P.patch,M()}for(let E of Ke("styleMatch").children)E.onclick=()=>{let R=E.dataset.match,P=new Set([...u].map(N=>m(N,R))),B=new Set(e.filter(N=>P.has(m(N,R))));B.size>u.size?b({},B):Ke("matchHint").textContent="No additional matches."};function w(E,R,P){let B=document.createElement("div"),N=document.createElement("input"),X=document.createElement("input");B.className="brushRange",B.textContent=P,N.type="range",X.type="number",X.inputMode="numeric";for(let k of[N,X]){let[J,ne]=No[R];k.min=J,k.max=ne,k.setAttribute("aria-label","Selected "+R+(k===X?" value":""))}N.oninput=()=>{X.value=N.value,N.setAttribute("aria-valuetext",N.value),v({[R]:+N.value})},N.onchange=()=>S({[R]:+N.value}),N.onpointercancel=M,X.onchange=()=>X.value&&X.validity.valid?S({[R]:+X.value}):M(),X.onkeydown=k=>{k.key==="Enter"&&X.blur()},a[R]={slider:N,number:X},B.append(N,X),Ke(E).append(B)}Ke("styleRanges").replaceChildren(),Ke("inkGlow").replaceChildren(),w("styleRanges","width","Width \xB7 px"),w("styleRanges","opacity","Opacity %"),w("inkGlow","glow","Glow %");for(let[E,R,P]of[["inkProfiles","profile",Ji],["inkMaterials","material",Yr]])Ke(E).replaceChildren(...P.map((B,N)=>{let X=N0(B,()=>S({[R]:B}));return X.value=B,R==="profile"&&X.prepend(Ke("profiles").children[N].querySelector("svg").cloneNode(!0)),X}));Ke("inkSwatches").replaceChildren(...[...Ke("colors").children].map(E=>{let R=E.title,P=N0("",()=>S({color:R})),B=document.createElement("i");return P.title=P.value=R,B.style.background=R,P.append(B),P})),Ke("inkColor").oninput=E=>{v({color:E.target.value}),Ke("inkHex").value=E.target.value},Ke("inkColor").onchange=E=>S({color:E.target.value}),Ke("inkHex").onchange=E=>{let R=E.target.value.trim().replace(/^#/,"").toLowerCase();/^[a-f0-9]{6}$/.test(R)?S({color:"#"+R}):M()},Ke("inkHex").onkeydown=E=>{E.key==="Enter"&&E.target.blur()},Ke("inkPattern").replaceChildren(new Option("Mixed",""),...Zr.map(E=>new Option(E,E))),Ke("inkPattern").options[0].disabled=!0,Ke("inkPattern").onchange=E=>S({pattern:E.target.value}),Ke("inkPresetRow").hidden=!t.length,Ke("inkPreset").replaceChildren(new Option("Apply preset\u2026",""),...t.map((E,R)=>new Option(E.name,R))),Ke("inkPreset").onchange=E=>{let R=t[E.target.value];if(!R)return;let{pressure:P,response:B,...N}=R.brush;S(N)};function A(E){cancelAnimationFrame(p);for(let P of r.querySelectorAll("button,input,select"))P.onclick=P.oninput=P.onchange=P.onkeydown=P.oncontextmenu=null,P.onpointercancel=P.onpointerdown=P.onlostpointercapture=null;r.hidden=!0,Ke("editor").classList.remove("restyling");let R=E?y(h):new Map;i(R,E?new Set([...u].map(P=>R.get(P)||P)):n)}Ke("styleUndo").onclick=()=>T(!1),Ke("styleRedo").onclick=()=>T(!0),Ke("styleApply").onclick=()=>A(!0),Ke("styleCancel").onclick=()=>A(!1);function C(E,R){let P=Ke(E);function B(N){P.classList.toggle("on",N),R(N),p||(p=requestAnimationFrame(_))}P.classList.remove("on"),P.oncontextmenu=N=>N.preventDefault(),P.onpointerdown=N=>{P.setPointerCapture(N.pointerId),B(!0)},P.onlostpointercapture=()=>B(!1)}return C("styleCompare",E=>g=E),C("styleLocate",E=>x=E),r.hidden=!1,Ke("editor").classList.add("restyling"),Ke("styleBody").scrollTop=0,M(),{styling:!0,step:T,cancel:()=>A(!1)}}var dt=n=>document.getElementById(n),zw=["Push","Pinch","Comb"],xd=["Size","Range","Strength"];function B0(){let n=+dt("liqSize").value/2;return{mode:zw.indexOf(dt("liqMode").value),radius:n,inner:n*dt("liqRange").value/100,strength:dt("liqStrength").value/100}}function Vw(n,e,t,i){let r=B0(),s=Ci(),o=new D,a=new D(1,0,0).applyQuaternion(s.quaternion),c=new D(0,1,0).applyQuaternion(s.quaternion),l=jt();function u(y){let _=[],v=1/0,M=1/0,b=-1/0,S=-1/0,T=y.p;for(let w=0;w<T.length;w+=4){o.fromArray(T,w).applyMatrix4(s.matrixWorldInverse);let A=-o.z;o.applyMatrix4(s.projectionMatrix);let C=(o.x+1)*innerWidth/2,E=(1-o.y)*innerHeight/2,R=A>=s.near&&A<=s.far?l*(de.flat?1:A/de.d):0;_.push(C,E,R),R&&(v=Math.min(v,C),b=Math.max(b,C),M=Math.min(M,E),S=Math.max(S,E))}return{line:y,coords:new Float64Array(_),left:v,top:M,right:b,bottom:S}}function h(y){if(r.mode===2||e<=0)return y;let{coords:_,line:v}=y,{p:M,flow:b}=v,S=Math.max(8,r.radius*.4),T,w=0;for(let A=3,C=4;A<_.length;A+=3,C+=4){let E=Math.hypot(_[A]-_[A-3],_[A+1]-_[A-2]),R=_[A+2]&&_[A-1]?Math.min(64,Math.ceil(E/S),e-w+1):1;R>1&&!T&&(T={...v,p:M.slice(0,C)},b&&(T.flow=b.slice(0,C/4)));for(let P=1;P<R;P++){let B=P/R,N=B*_[A-1]/((1-B)*_[A+2]+B*_[A-1]);for(let X=0;X<4;X++)T.p.push(M[C+X-4]*(1-N)+M[C+X]*N);b&&T.flow.push(b[C/4-1]*(1-N)+b[C/4]*N),w++}T&&(T.p.push(M[C],M[C+1],M[C+2],M[C+3]),b&&T.flow.push(b[C/4]))}return T?{...u(T),added:w}:y}let f=n.map(u),p=n.slice(),g=[],x=!1;function m(y,_){let v=Math.hypot(y-t,_-i);if(v<.35)return;let M=Math.ceil(v/Math.min(6,r.radius*.18)),b=(y-t)/M,S=(_-i)/M;for(let T=0;T<M;T++)g.push([t+(T+.5)*b,i+(T+.5)*S,b,S]);t=y,i=_}function d(){if(!g.length||!r.strength)return!1;let y=!1,_=1/0,v=1/0,M=-1/0,b=-1/0;for(let[S,T]of g)_=Math.min(_,S-r.radius),M=Math.max(M,S+r.radius),v=Math.min(v,T-r.radius),b=Math.max(b,T+r.radius);for(let S=0;S<f.length;S++){let T=f[S];if(T.left>M||T.right<_||T.top>b||T.bottom<v)continue;T.base||(T=h(T),T.base=T.coords.slice());let{coords:w,base:A,line:C}=T;if(U0(w,g,r)){T.edited||(e-=T.added||0,T.edited={...C,p:C.p.slice()},f[S]=T,p[S]=T.edited);for(let E=0,R=0;E<w.length;E+=3,R+=4){let P=w[E+2];if(!P)continue;let B=(w[E]-A[E])*P,N=(A[E+1]-w[E+1])*P;o.fromArray(C.p,R).addScaledVector(a,B).addScaledVector(c,N).toArray(T.edited.p,R)}T.left=Math.min(T.left,_),T.right=Math.max(T.right,M),T.top=Math.min(T.top,v),T.bottom=Math.max(T.bottom,b),y=x=!0}}return g.length=0,y}return{move:m,flush:d,next:p,get changed(){return x}}}function O0({selected:n,ink:e,total:t,controls:i,exit:r}){let s=[...n],o=e.filter(E=>!n.has(E)),a=dt("liqPanel"),c=dt("liqCursor"),l=dt("liqMode"),u=s,h=null,f=!1,p=!1,g=[],x=[],m=3e5-t+s.reduce((E,R)=>E+R.p.length/4,0),d=["Drag to move nearby points.","Pull points toward the brush center.","Rub over uneven lines to smooth them."];dt("editor").classList.add("liquifying"),dt("liqActions").hidden=!1,dt("liqCount").textContent=s.length+" selected";function y(E,R){c.style.left=E+"px",c.style.top=R+"px",c.hidden=p||f}function _(){c.hidden=!0}function v(){let{radius:E,inner:R,mode:P}=B0();c.style.width=c.style.height=2*E+"px",dt("liqCore").style.width=dt("liqCore").style.height=2*R+"px",c.dataset.mode=l.value,dt("liqHint").textContent=d[P];for(let B of xd)dt("liq"+B+"Out").textContent=dt("liq"+B).value+(B==="Size"?" px":"%")}function M(){_(),dt("undo").disabled=!g.length||f,dt("redo").disabled=!x.length||f,dt("liqReset").disabled=dt("liqCompare").disabled=u===s,dt("liqApply").disabled=f,dt("liqCompare").classList.toggle("on",f),dt("liqSwitch").textContent=p?"Liquify":"Transform",a.hidden=p,i.show(p?u.length:0),p?(zi([]),_n(o,new Set(f?s:u))):zi(f?s:u)}function b(E){g.push(u),g.length>60&&g.shift(),x.length=0,u=E,M()}function S(E){if(f||h)return;let R=E?x:g;R.length&&((E?g:x).push(u),u=R.pop(),M())}function T(){_(),(h||f)&&(h=null,f=!1,M())}function w(E){i.cancel(),T(),dt("editor").classList.remove("liquifying"),a.hidden=dt("liqActions").hidden=!0,zi([]);for(let R of["liqGrip","liqCompare","liqSwitch","liqReset","liqCancel","liqApply",...xd.map(P=>"liq"+P),"liqMode"]){let P=dt(R);P.onclick=P.oninput=P.onpointerdown=P.onpointermove=P.onpointerup=P.onpointercancel=P.onlostpointercapture=P.onkeydown=P.onkeyup=P.onblur=null}r(E&&u!==s?new Map(s.map((R,P)=>[R,u[P]])):null,E)}l.oninput=v;let A=dt("liqGrip");A.onpointerdown=E=>{A.setPointerCapture(E.pointerId);let R=l.selectedIndex;A.onpointermove=P=>{A.hasPointerCapture(P.pointerId)&&(l.selectedIndex=Math.min(2,Math.max(0,R+Math.round((P.clientY-E.clientY)/30))),v())}};for(let E of xd){let R=dt("liq"+E);R.oninput=()=>{v(),y(innerWidth/2,innerHeight/2)},R.onpointerup=R.onpointercancel=R.onblur=_}dt("liqReset").onclick=()=>{u!==s&&b(s)},dt("liqSwitch").onclick=()=>{p=!p,p||_n(o),M()};let C=dt("liqCompare");return C.onpointerdown=E=>{C.setPointerCapture(E.pointerId),f=!0,M()},C.onpointerup=C.onpointercancel=C.onlostpointercapture=C.onblur=()=>{f&&(f=!1,M())},C.onkeydown=E=>{(E.key===" "||E.key==="Enter")&&(E.preventDefault(),f=!0,M())},C.onkeyup=C.onblur,dt("liqApply").onclick=()=>w(!0),dt("liqCancel").onclick=()=>w(!1),_n(o),v(),M(),{liquid:!0,step:S,hide:_,abort:T,cancel:()=>w(!1),apply:()=>w(!0),get solid(){return p||f},selection:()=>p&&!f?new Set(u):null,transformed:E=>b(u.map(R=>E.get(R)||R)),cursorAt:y,begin(E,R){let P=m-u.reduce((B,N)=>B+N.p.length/4,0);h=Vw(u,P,E,R),y(E,R)},move(E,R){y(E,R),h.move(E,R)},preview(){h?.flush()&&zi(h.next)},finish(){h.flush();let E=h.changed?h.next:null;h=null,_(),E&&b(E)}}}var nn=Uint8Array,ri=Uint16Array,bd=Int32Array,Sd=new nn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),wd=new nn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),k0=new nn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Y0=function(n,e){for(var t=new ri(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new bd(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},Z0=Y0(Sd,2),Hw=Z0.b,vd=Z0.r;Hw[28]=258,vd[258]=28;var J0=Y0(wd,0),uI=J0.b,z0=J0.r,_d=new ri(32768);for(mt=0;mt<32768;++mt)fr=(mt&43690)>>1|(mt&21845)<<1,fr=(fr&52428)>>2|(fr&13107)<<2,fr=(fr&61680)>>4|(fr&3855)<<4,_d[mt]=((fr&65280)>>8|(fr&255)<<8)>>1;var fr,mt,ja=(function(n,e,t){for(var i=n.length,r=0,s=new ri(e);r<i;++r)n[r]&&++s[n[r]-1];var o=new ri(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(t){a=new ri(1<<e);var c=15-e;for(r=0;r<i;++r)if(n[r])for(var l=r<<4|n[r],u=e-n[r],h=o[n[r]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)a[_d[h]>>c]=l}else for(a=new ri(i),r=0;r<i;++r)n[r]&&(a[r]=_d[o[n[r]-1]++]>>15-n[r]);return a}),bs=new nn(288);for(mt=0;mt<144;++mt)bs[mt]=8;var mt;for(mt=144;mt<256;++mt)bs[mt]=9;var mt;for(mt=256;mt<280;++mt)bs[mt]=7;var mt;for(mt=280;mt<288;++mt)bs[mt]=8;var mt,Zu=new nn(32);for(mt=0;mt<32;++mt)Zu[mt]=5;var mt,Gw=ja(bs,9,0);var Ww=ja(Zu,5,0);var $0=function(n){return(n+7)/8|0},K0=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new nn(n.subarray(e,t))};var Xw=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],mi=function(n,e,t){var i=new Error(e||Xw[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,mi),!t)throw i;return i};var dr=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8},$a=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8,n[i+2]|=t>>16},yd=function(n,e){for(var t=[],i=0;i<n.length;++i)n[i]&&t.push({s:i,f:n[i]});var r=t.length,s=t.slice();if(!r)return{t:Q0,l:0};if(r==1){var o=new nn(t[0].s+1);return o[t[0].s]=1,{t:o,l:1}}t.sort(function(M,b){return M.f-b.f}),t.push({s:-1,f:25001});var a=t[0],c=t[1],l=0,u=1,h=2;for(t[0]={s:-1,f:a.f+c.f,l:a,r:c};u!=r-1;)a=t[t[l].f<t[h].f?l++:h++],c=t[l!=u&&t[l].f<t[h].f?l++:h++],t[u++]={s:-1,f:a.f+c.f,l:a,r:c};for(var f=s[0].s,i=1;i<r;++i)s[i].s>f&&(f=s[i].s);var p=new ri(f+1),g=Md(t[u-1],p,0);if(g>e){var i=0,x=0,m=g-e,d=1<<m;for(s.sort(function(b,S){return p[S.s]-p[b.s]||b.f-S.f});i<r;++i){var y=s[i].s;if(p[y]>e)x+=d-(1<<g-p[y]),p[y]=e;else break}for(x>>=m;x>0;){var _=s[i].s;p[_]<e?x-=1<<e-p[_]++-1:++i}for(;i>=0&&x;--i){var v=s[i].s;p[v]==e&&(--p[v],++x)}g=e}return{t:new nn(p),l:g}},Md=function(n,e,t){return n.s==-1?Math.max(Md(n.l,e,t+1),Md(n.r,e,t+1)):e[n.s]=t},V0=function(n){for(var e=n.length;e&&!n[--e];);for(var t=new ri(++e),i=0,r=n[0],s=1,o=function(c){t[i++]=c},a=1;a<=e;++a)if(n[a]==r&&a!=e)++s;else{if(!r&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(r),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(r);s=1,r=n[a]}return{c:t.subarray(0,i),n:e}},Ka=function(n,e){for(var t=0,i=0;i<e.length;++i)t+=n[i]*e[i];return t},j0=function(n,e,t){var i=t.length,r=$0(e+2);n[r]=i&255,n[r+1]=i>>8,n[r+2]=n[r]^255,n[r+3]=n[r+1]^255;for(var s=0;s<i;++s)n[r+s+4]=t[s];return(r+4+i)*8},H0=function(n,e,t,i,r,s,o,a,c,l,u){dr(e,u++,t),++r[256];for(var h=yd(r,15),f=h.t,p=h.l,g=yd(s,15),x=g.t,m=g.l,d=V0(f),y=d.c,_=d.n,v=V0(x),M=v.c,b=v.n,S=new ri(19),T=0;T<y.length;++T)++S[y[T]&31];for(var T=0;T<M.length;++T)++S[M[T]&31];for(var w=yd(S,7),A=w.t,C=w.l,E=19;E>4&&!A[k0[E-1]];--E);var R=l+5<<3,P=Ka(r,bs)+Ka(s,Zu)+o,B=Ka(r,f)+Ka(s,x)+o+14+3*E+Ka(S,A)+2*S[16]+3*S[17]+7*S[18];if(c>=0&&R<=P&&R<=B)return j0(e,u,n.subarray(c,c+l));var N,X,k,J;if(dr(e,u,1+(B<P)),u+=2,B<P){N=ja(f,p,0),X=f,k=ja(x,m,0),J=x;var ne=ja(A,C,0);dr(e,u,_-257),dr(e,u+5,b-1),dr(e,u+10,E-4),u+=14;for(var T=0;T<E;++T)dr(e,u+3*T,A[k0[T]]);u+=3*E;for(var z=[y,M],ee=0;ee<2;++ee)for(var fe=z[ee],T=0;T<fe.length;++T){var me=fe[T]&31;dr(e,u,ne[me]),u+=A[me],me>15&&(dr(e,u,fe[T]>>5&127),u+=fe[T]>>12)}}else N=Gw,X=bs,k=Ww,J=Zu;for(var T=0;T<a;++T){var re=i[T];if(re>255){var me=re>>18&31;$a(e,u,N[me+257]),u+=X[me+257],me>7&&(dr(e,u,re>>23&31),u+=Sd[me]);var G=re&31;$a(e,u,k[G]),u+=J[G],G>3&&($a(e,u,re>>5&8191),u+=wd[G])}else $a(e,u,N[re]),u+=X[re]}return $a(e,u,N[256]),u+X[256]},qw=new bd([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Q0=new nn(0),Yw=function(n,e,t,i,r,s){var o=s.z||n.length,a=new nn(i+o+5*(1+Math.ceil(o/7e3))+r),c=a.subarray(i,a.length-r),l=s.l,u=(s.r||0)&7;if(e){u&&(c[0]=s.r>>3);for(var h=qw[e-1],f=h>>13,p=h&8191,g=(1<<t)-1,x=s.p||new ri(32768),m=s.h||new ri(g+1),d=Math.ceil(t/3),y=2*d,_=function(We){return(n[We]^n[We+1]<<d^n[We+2]<<y)&g},v=new bd(25e3),M=new ri(288),b=new ri(32),S=0,T=0,w=s.i||0,A=0,C=s.w||0,E=0;w+2<o;++w){var R=_(w),P=w&32767,B=m[R];if(x[P]=B,m[R]=P,C<=w){var N=o-w;if((S>7e3||A>24576)&&(N>423||!l)){u=H0(n,c,0,v,M,b,T,A,E,w-E,u),A=S=T=0,E=w;for(var X=0;X<286;++X)M[X]=0;for(var X=0;X<30;++X)b[X]=0}var k=2,J=0,ne=p,z=P-B&32767;if(N>2&&R==_(w-z))for(var ee=Math.min(f,N)-1,fe=Math.min(32767,w),me=Math.min(258,N);z<=fe&&--ne&&P!=B;){if(n[w+k]==n[w+k-z]){for(var re=0;re<me&&n[w+re]==n[w+re-z];++re);if(re>k){if(k=re,J=z,re>ee)break;for(var G=Math.min(z,re-2),H=0,X=0;X<G;++X){var $=w-z+X&32767,K=x[$],oe=$-K&32767;oe>H&&(H=oe,B=$)}}}P=B,B=x[P],z+=P-B&32767}if(J){v[A++]=268435456|vd[k]<<18|z0[J];var Ue=vd[k]&31,it=z0[J]&31;T+=Sd[Ue]+wd[it],++M[257+Ue],++b[it],C=w+k,++S}else v[A++]=n[w],++M[n[w]]}}for(w=Math.max(w,C);w<o;++w)v[A++]=n[w],++M[n[w]];u=H0(n,c,l,v,M,b,T,A,E,w-E,u),l||(s.r=u&7|c[u/8|0]<<3,u-=7,s.h=m,s.p=x,s.i=w,s.w=C)}else{for(var w=s.w||0;w<o+l;w+=65535){var F=w+65535;F>=o&&(c[u/8|0]=l,F=o),u=j0(c,u+1,n.subarray(w,F))}s.i=o}return K0(a,0,i+$0(u)+r)},Zw=(function(){for(var n=new Int32Array(256),e=0;e<256;++e){for(var t=e,i=9;--i;)t=(t&1&&-306674912)^t>>>1;n[e]=t}return n})(),Jw=function(){var n=-1;return{p:function(e){for(var t=n,i=0;i<e.length;++i)t=Zw[t&255^e[i]]^t>>>8;n=t},d:function(){return~n}}};var $w=function(n,e,t,i,r){if(!r&&(r={l:1},e.dictionary)){var s=e.dictionary.subarray(-32768),o=new nn(s.length+n.length);o.set(s),o.set(n,s.length),n=o,r.w=s.length}return Yw(n,e.level==null?6:e.level,e.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+e.mem,t,i,r)},Kw=function(n,e){var t={};for(var i in n)t[i]=n[i];for(var i in e)t[i]=e[i];return t};var Xt=function(n,e,t){for(;t;++e)n[e]=t,t>>>=8};var jw=(function(){function n(e,t){if(typeof e=="function"&&(t=e,e={}),this.ondata=t,this.o=e||{},this.s={l:0,i:32768,w:32768,z:32768},this.b=new nn(98304),this.o.dictionary){var i=this.o.dictionary.subarray(-32768);this.b.set(i,32768-i.length),this.s.i=32768-i.length}}return n.prototype.p=function(e,t){this.ondata($w(e,this.o,0,0,this.s),t)},n.prototype.push=function(e,t){this.ondata||mi(5),this.s.l&&mi(4);var i=e.length+this.s.z;if(i>this.b.length){if(i>2*this.b.length-32768){var r=new nn(i&-32768);r.set(this.b.subarray(0,this.s.z)),this.b=r}var s=this.b.length-this.s.z;this.b.set(e.subarray(0,s),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(e.subarray(s),32768),this.s.z=e.length-s+32768,this.s.i=32766,this.s.w=32768}else this.b.set(e,this.s.z),this.s.z+=e.length;this.s.l=t&1,(this.s.z>this.s.w+8191||t)&&(this.p(this.b,t||!1),this.s.w=this.s.i,this.s.i-=2)},n.prototype.flush=function(){this.ondata||mi(5),this.s.l&&mi(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2},n})();var G0=typeof TextEncoder<"u"&&new TextEncoder,Qw=typeof TextDecoder<"u"&&new TextDecoder,e1=0;try{Qw.decode(Q0,{stream:!0}),e1=1}catch{}function W0(n,e){if(e){for(var t=new nn(n.length),i=0;i<n.length;++i)t[i]=n.charCodeAt(i);return t}if(G0)return G0.encode(n);for(var r=n.length,s=new nn(n.length+(n.length>>1)),o=0,a=function(u){s[o++]=u},i=0;i<r;++i){if(o+5>s.length){var c=new nn(o+8+(r-i<<1));c.set(s),s=c}var l=n.charCodeAt(i);l<128||e?a(l):l<2048?(a(192|l>>6),a(128|l&63)):l>55295&&l<57344?(l=65536+(l&1047552)|n.charCodeAt(++i)&1023,a(240|l>>18),a(128|l>>12&63),a(128|l>>6&63),a(128|l&63)):(a(224|l>>12),a(128|l>>6&63),a(128|l&63))}return K0(s,0,o)}var t1=function(n){return n==1?3:n<6?2:n==9?1:0};var Yu=function(n){var e=0;if(n)for(var t in n){var i=n[t].length;i>65535&&mi(9),e+=i+4}return e},X0=function(n,e,t,i,r,s,o,a){var c=i.length,l=t.extra,u=a&&a.length,h=Yu(l);Xt(n,e,o!=null?33639248:67324752),e+=4,o!=null&&(n[e++]=20,n[e++]=t.os),n[e]=20,e+=2,n[e++]=t.flag<<1|(s<0&&8),n[e++]=r&&8,n[e++]=t.compression&255,n[e++]=t.compression>>8;var f=new Date(t.mtime==null?Date.now():t.mtime),p=f.getFullYear()-1980;if((p<0||p>119)&&mi(10),Xt(n,e,p<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),e+=4,s!=-1&&(Xt(n,e,t.crc),Xt(n,e+4,s<0?-s-2:s),Xt(n,e+8,t.size)),Xt(n,e+12,c),Xt(n,e+14,h),e+=16,o!=null&&(Xt(n,e,u),Xt(n,e+6,t.attrs),Xt(n,e+10,o),e+=14),n.set(i,e),e+=c,h)for(var g in l){var x=l[g],m=x.length;Xt(n,e,+g),Xt(n,e+2,m),n.set(x,e+4),e+=4+m}return u&&(n.set(a,e),e+=u),e},n1=function(n,e,t,i,r){Xt(n,e,101010256),Xt(n,e+8,t),Xt(n,e+10,t),Xt(n,e+12,i),Xt(n,e+16,r)},q0=(function(){function n(e){this.filename=e,this.c=Jw(),this.size=0,this.compression=0}return n.prototype.process=function(e,t){this.ondata(null,e,t)},n.prototype.push=function(e,t){this.ondata||mi(5),this.c.p(e),this.size+=e.length,t&&(this.crc=this.c.d()),this.process(e,t||!1)},n})();var Td=(function(){function n(e,t){var i=this;t||(t={}),q0.call(this,e),this.d=new jw(t,function(r,s){i.ondata(null,r,s)}),this.compression=8,this.flag=t1(t.level)}return n.prototype.process=function(e,t){try{this.d.push(e,t)}catch(i){this.ondata(i,null,t)}},n.prototype.push=function(e,t){q0.prototype.push.call(this,e,t)},n})();var ex=(function(){function n(e){this.ondata=e,this.u=[],this.d=1}return n.prototype.add=function(e){var t=this;if(this.ondata||mi(5),this.d&2)this.ondata(mi(4+(this.d&1)*8,0,1),null,!1);else{var i=W0(e.filename),r=i.length,s=e.comment,o=s&&W0(s),a=r!=e.filename.length||o&&s.length!=o.length,c=r+Yu(e.extra)+30;r>65535&&this.ondata(mi(11,0,1),null,!1);var l=new nn(c);X0(l,0,e,i,a,-1);var u=[l],h=function(){for(var m=0,d=u;m<d.length;m++){var y=d[m];t.ondata(null,y,!1)}u=[]},f=this.d;this.d=0;var p=this.u.length,g=Kw(e,{f:i,u:a,o,t:function(){e.terminate&&e.terminate()},r:function(){if(h(),f){var m=t.u[p+1];m?m.r():t.d=1}f=1}}),x=0;e.ondata=function(m,d,y){if(m)t.ondata(m,d,y),t.terminate();else if(x+=d.length,u.push(d),y){var _=new nn(16);Xt(_,0,134695760),Xt(_,4,e.crc),Xt(_,8,x),Xt(_,12,e.size),u.push(_),g.c=x,g.b=c+x+16,g.crc=e.crc,g.size=e.size,f&&g.r(),f=1}else f&&h()},this.u.push(g)}},n.prototype.end=function(){var e=this;if(this.d&2){this.ondata(mi(4+(this.d&1)*8,0,1),null,!0);return}this.d?this.e():this.u.push({r:function(){e.d&1&&(e.u.splice(-1,1),e.e())},t:function(){}}),this.d=3},n.prototype.e=function(){for(var e=0,t=0,i=0,r=0,s=this.u;r<s.length;r++){var o=s[r];i+=46+o.f.length+Yu(o.extra)+(o.o?o.o.length:0)}for(var a=new nn(i+22),c=0,l=this.u;c<l.length;c++){var o=l[c];X0(a,e,o,o.f,o.u,-o.c-2,t,o.o),e+=46+o.f.length+Yu(o.extra)+(o.o?o.o.length:0),t+=o.b}n1(a,e,this.u.length,i,t),this.ondata(null,a,!0),this.d=2},n.prototype.terminate=function(){for(var e=0,t=this.u;e<t.length;e++){var i=t[e];i.t()}this.d=2},n})();function nx(n,e,t){let i=new Map(n.groups.map(a=>[a.id,{name:a.name,parts:new Map}])),r=0,s=0,o=0;for(let a of ys(n)){let c=a.brush||zn;if(!c.opacity||a.flow?.every(g=>!g))continue;if(c.material==="Cutout"&&!t){o++;continue}let l=i.get(a.group),u=[c.material,a.color,c.opacity,c.material==="Glow"?c.glow:0,!!a.flow].join("_");l.parts.has(u)||l.parts.set(u,[]);let h=l.parts.get(u),f=h.at(-1),p=a.p.length/4*e;(!f||f.vertices+p>64e3)&&(f={lines:[],vertices:0,brush:c,color:a.color},h.push(f)),f.lines.push(a),f.vertices+=p,r++,s+=p}return{groups:[...i.values()].filter(a=>a.parts.size),sides:e,strokes:r,skipped:o,vertices:s,triangles:2*s-4*r}}function i1(n,e,t){let{lines:i,vertices:r}=n,s=new Float32Array(r*3),o=t?new Float32Array(r*4):null,a=new(r>65535?Uint32Array:Uint16Array)((2*r-4*i.length)*3),c=0,l=0;for(let f of i){let p=f.brush||zn,g=f.p.length/4;if(hd(s,3*c,f.p,Ji.indexOf(p.profile),f.normal||[0,0,1],e),l=fd(a,l,c,g,e),o){let x=new Fe(f.color);for(let m=0;m<g;m++)for(let d=0;d<e;d++,c++)x.toArray(o,4*c),o[4*c+3]=f.flow?.[m]??1}else c+=g*e}let u=new Mt;u.setAttribute("position",new ut(s,3)),u.setIndex(new ut(a,1)),u.computeVertexNormals();let h=u.attributes.normal.array;for(let f=0;f<h.length;f+=3)!h[f]&&!h[f+1]&&!h[f+2]&&(h[f+1]=1);return u.computeBoundingBox(),{pos:s,colors:o,normals:h,indices:a,bounds:u.boundingBox}}var Ad=n=>new TextEncoder().encode(n),tx=n=>new Fe(n).convertLinearToSRGB().toArray().map(e=>+e.toFixed(7)).join(" ");function ix(n){let{brush:e,color:t}=n;return{name:e.material+"_"+t.slice(1),lit:e.material==="Shaded",glow:e.material==="Glow"?e.glow/100:0,alpha:e.opacity/100}}function r1(){let n={asset:{version:"2.0",generator:"Arcline"},scene:0,scenes:[{nodes:[]}],nodes:[],meshes:[],materials:[],accessors:[],bufferViews:[]},e=[],t=new Map,i=0,r;function s(a,c,l,u){let h=c==="SCALAR"?34963:34962,f=n.bufferViews.push({buffer:0,byteOffset:i,byteLength:a.byteLength,target:h})-1,p=a instanceof Float32Array?5126:a instanceof Uint16Array?5123:5125;e.push(new Blob([a])),i+=a.byteLength;let g=(4-i%4)%4;g&&(e.push(new Uint8Array(g)),i+=g);let x={bufferView:f,componentType:p,count:a.length/l,type:c};return u&&(x.min=u.min.toArray(),x.max=u.max.toArray()),n.accessors.push(x)-1}function o(a){let{name:c,lit:l,alpha:u,glow:h}=ix(a),f=u<1||!!a.lines[0].flow,p=[c,u,h,f].join("_");if(t.has(p))return t.get(p);let g={name:c,pbrMetallicRoughness:{baseColorFactor:[1,1,1,u],metallicFactor:0,roughnessFactor:.78}};f&&(g.alphaMode="BLEND"),a.brush.material==="Glow"?g.emissiveFactor=new Fe(a.color).multiplyScalar(h).toArray():l||(g.extensions={KHR_materials_unlit:{}},n.extensionsUsed=["KHR_materials_unlit"]);let x=n.materials.push(g)-1;return t.set(p,x),x}return{group(a){r=[];let c=n.meshes.push({name:a,primitives:r})-1;n.scenes[0].nodes.push(n.nodes.push({name:a,mesh:c})-1)},add(a,{pos:c,normals:l,colors:u,indices:h,bounds:f}){let p={POSITION:s(c,"VEC3",3,f),NORMAL:s(l,"VEC3",3),COLOR_0:s(u,"VEC4",4)};r.push({attributes:p,indices:s(h,"SCALAR",1),material:o(a)})},end(){n.buffers=[{byteLength:i}];let a=Ad(JSON.stringify(n)),c=new Uint8Array((4-a.length%4)%4).fill(32),l=a.length+c.length,u=new Uint32Array([1179937895,2,28+l+i,l,1313821514]);return new Blob([u,a,c,new Uint32Array([i,5130562]),...e],{type:"model/gltf-binary"})}}}function s1(n){let e=[],t=new Map,i=1,r=`# Arcline, Y up
`,s="",o,a=0,c=n?new ex((f,p)=>{f?o=f:e.push(p)}):null,l=n?new Td("model.obj",{level:1}):null;n&&(c.add(l),r+=`mtllib model.mtl
`);function u(f=!1){if(n?l.push(Ad(r),f):e.push(new Blob([r])),r="",o)throw o}function h(f,p){let{name:g,lit:x,alpha:m,glow:d}=ix(f),y=m*(p.flow?p.flow.reduce((v,M)=>v+M,0)/p.flow.length:1),_=[g,y,d].join("_");if(!t.has(_)){let v=g+"_"+(t.size+1);t.set(_,v),s+="newmtl "+v+`
Kd `+tx(p.color)+`
d `+y+`
illum `+(x?2:0)+`
`,x&&(s+=`Ks 0.12 0.12 0.12
Ns 18
`),d&&(s+="Ke "+new Fe(p.color).multiplyScalar(d).convertLinearToSRGB().toArray().join(" ")+`
`),s+=`
`}return t.get(_)}return{group(f){r+="o "+ ++a+"_"+f.replace(/[^\p{L}\p{N}_.-]/gu,"_")+`
`},add(f,{pos:p,normals:g,indices:x},m){let d=n?"":" "+tx(f.color);for(let v=0;v<p.length;v+=3)r+="v "+p[v]+" "+p[v+1]+" "+p[v+2]+d+`
`,r+="vn "+g[v]+" "+g[v+1]+" "+g[v+2]+`
`,r.length>262144&&u();let y=0,_;for(let v of f.lines){let M=y+(v.p.length/4*m*2-4)*3;if(n){let b=h(f,v);b!==_&&(r+="usemtl "+b+`
`),_=b}for(let b=y;b<M;b+=3){let S=i+x[b],T=i+x[b+1],w=i+x[b+2];r+="f "+S+"//"+S+" "+T+"//"+T+" "+w+"//"+w+`
`,r.length>262144&&u()}y=M}i+=p.length/3},end(){if(u(!0),n){let f=new Td("model.mtl",{level:1});if(c.add(f),f.push(Ad(s),!0),c.end(),o)throw o}return new Blob(e,{type:n?"application/zip":"model/obj"})}}}async function rx(n,e,t){let i=e==="glb",r=i?r1():s1(e==="zip"),s=0,o=performance.now();for(let a of n.groups){r.group(a.name);for(let c of a.parts.values())for(let l of c)r.add(l,i1(l,n.sides,i),n.sides),s+=l.vertices,performance.now()-o>40&&(await t(s/n.vertices),o=performance.now())}return r.end()}var Ht=n=>document.getElementById(n),sx=()=>new Promise(n=>requestAnimationFrame(n));function ox(n,e){return n>=1?[e,Math.max(1,Math.round(e/n))]:[Math.max(1,Math.round(e*n)),e]}function Ed(n,e,t){let i=document.createElement("a");i.href=URL.createObjectURL(n),i.download=(e.replace(/[^\p{L}\p{N} _()-]/gu,"-").trim()||"Arcline")+"."+t,document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),6e4)}function ax(n,e,t){let i=Ht("imageExport"),r=Ht("exportSettings"),s=Ht("saveImage"),o=Ht("exportPreview"),a=Ht("exportStatus"),c=Ht("exportSize"),l=Ht("exportFormat"),u=Ht("exportBackground"),h=Ht("exportPlanes"),f=Ht("exportRatio"),p=Ht("exportCustom");if(i.open)return;n.environment&&(u.value="studio");let g;try{g=D0(n)}catch{t("Unable to prepare image. Try hiding some groups.");return}let x=0,m=!1,d=!1,y,_=Math.min(4096,Math.max(Ht("stage").width,Ht("stage").height));Ht("exportCamera").textContent=g.flat?"Orthographic":"Perspective",Ht("planeRow").hidden=!g.planes,h.checked=!1,f.value="view",r.disabled=!1;function v(b,S=!1){a.textContent=b,a.classList.toggle("error",S)}async function M(){if(m||d)return;let b=++x;s.disabled=!0;let S=l.value==="png";u.querySelector("[value=transparent]").disabled=!S,!S&&u.value==="transparent"&&(u.value="solid"),s.textContent=S?"Download PNG":"Download JPEG",Ht("solidRow").hidden=u.value!=="solid",Ht("customRow").hidden=c.value!=="custom";let T=c.value==="custom"?+p.value:c.value==="screen"?_:+c.value;if(!Number.isInteger(T)||T<64||T>4096){Ht("exportPixels").textContent="\u2014",v("Choose a whole number from 64 to 4096.",!0);return}let[w,A]=f.value.split(":").map(Number),C=f.value==="view"?g.aspect:w/A,[E,R]=ox(C,T);if(Ht("exportPixels").textContent=E+" \xD7 "+R+" px",Ht("exportHint").textContent=(f.value==="view"?"Full camera view. ":"Centered crop. ")+(u.value==="transparent"?"Checkerboard indicates transparency. Glow halos and floor shadows are off.":"Guides, grid and editor controls are omitted."),y={width:E,height:R,background:u.value,color:Ht("exportColor").value,include:h.checked,format:l.value},v("Preparing preview\u2026"),await sx(),d||x!==b)return;let[P,B]=ox(C,640);o.width=P,o.height=B;try{if(await g.draw(o,y),d||x!==b)return;v(h.checked?"Includes visible reference images and models.":g.hasInk?"":"No visible strokes to export."),s.disabled=!1}catch(N){!d&&x===b&&v(N.message,!0)}}r.oninput=M,Ht("closeExport").onclick=()=>i.close(),i.onclose=()=>{d=!0,x++,g.dispose(),r.oninput=s.onclick=i.onclose=null},s.onclick=async()=>{if(m||s.disabled)return;m=!0,r.disabled=s.disabled=!0;let b=document.createElement("canvas");b.width=y.width,b.height=y.height;let S=async T=>{if(v("Rendering "+Math.round(100*T)+"%"),await sx(),d||!i.open)throw Error("Cancelled")};try{await S(0),await g.draw(b,y,S),v("Encoding image\u2026");let T="image/"+y.format,w=await new Promise(A=>b.toBlob(A,T,.95));if(d||!i.open)return;if(!w||w.type!==T)throw Error("Image too large for this device. Choose a lower resolution.");Ed(w,e,y.format==="jpeg"?"jpg":"png"),i.close(),t("Download requested \xB7 "+b.width+" \xD7 "+b.height+" px")}catch(T){d||v(T.message,!0)}finally{b.width=b.height=1,d||(m=!1,r.disabled=s.disabled=!1)}},i.showModal(),M()}var gi=n=>document.getElementById(n),o1={glb:"One file with vertex colors, pressure opacity and unlit, shaded or emissive materials.",zip:"Extract both files together and open model.obj beside model.mtl. Pressure opacity is averaged per stroke.",obj:"One OBJ with RGB vertices. Requires a viewer with vertex color support. Choose ZIP for materials and opacity."};function cx(n,e,t){let i=gi("modelExport"),r=gi("modelSettings"),s=gi("saveModel"),o=gi("modelFormat"),a=gi("modelDetail"),c=gi("modelCutters"),l=gi("modelStatus"),u,h=!1;c.checked=!1,r.disabled=!1;function f(x,m=!1){l.textContent=x,l.classList.toggle("error",m)}function p(){u=nx(n,+a.value,c.checked);let{strokes:x,groups:m,triangles:d,vertices:y,skipped:_}=u;gi("modelGroups").textContent=m.length+" visible "+(m.length===1?"group":"groups")+" \xB7 "+x+" "+(x===1?"stroke":"strokes"),gi("modelCount").textContent=y.toLocaleString()+" vertices \xB7 "+d.toLocaleString()+" triangles",gi("modelHint").textContent=o1[o.value],gi("cutterRow").hidden=!c.checked&&!_,s.textContent="Download "+o.value.toUpperCase(),s.disabled=!x,x?y>5e5?f("Large model. Try Light detail or Solo on tablets."):f(_?_+" Cutout skipped":"Y up \xB7 World scale"):f("No exportable strokes visible.",!0)}r.oninput=p,gi("closeModel").onclick=()=>i.close(),i.onclose=()=>{h=!0,r.oninput=s.onclick=i.onclose=null};async function g(x){if(f("Building "+Math.round(100*x)+"%"),await new Promise(m=>requestAnimationFrame(m)),h||!i.open)throw Error("Cancelled")}s.onclick=async()=>{if(s.disabled)return;let x=o.value;r.disabled=s.disabled=!0;try{await g(0);let m=await rx(u,x,g);await g(1),Ed(m,e,x),i.close(),t(x==="zip"?"Extract model.obj and model.mtl together":"Download requested \xB7 "+x.toUpperCase())}catch(m){if(h)return;console.error(m),f("Export failed. Try Light detail or fewer groups.",!0),r.disabled=s.disabled=!1}},p(),i.showModal()}var Ri=n=>document.getElementById(n);function lx(n,e,t){let i=Ri("board"),r=Ri("boardFrame"),s=Ri("boardPhoto"),o=Ri("boardAlpha"),a=Ri("boardPick"),c=new Map,l,u,h=!1,f=!1,p=1,g=0,x=0,m;function d(S,T,w){return Math.max(T,Math.min(S,w))}function y(){i.hidden||(i.style.left=d(i.offsetLeft,4,innerWidth-i.offsetWidth-4)+"px",i.style.top=d(i.offsetTop,4,innerHeight-i.offsetHeight-4)+"px")}function _(){let S=r.clientWidth*p*.5,T=r.clientHeight*p*.5;g=d(g,-S,S),x=d(x,-T,T),s.style.transform="translate("+g+"px,"+x+"px) scale("+p+")"}function v(S){f=S,a.classList.toggle("on",S)}function M(S){h=S,Ri("lockBoard").textContent=S?"Unlock":"Lock";for(let T of["gripBoard","boardResize","boardPick","boardAlpha","boardPlace","hideBoard"])Ri(T).disabled=S;v(!1),c.clear()}Ri("lockBoard").onclick=()=>M(!h),Ri("hideBoard").onclick=()=>n("hidden",l),Ri("boardPlace").onclick=()=>n("place",l),o.oninput=()=>{s.style.opacity=o.value/100},o.onchange=()=>n("opacity",l,+o.value),a.onclick=()=>v(!f);for(let S of["gripBoard","boardResize"]){let T=Ri(S);T.onpointerdown=w=>{if(h)return;T.setPointerCapture(w.pointerId);let A=i.offsetLeft,C=i.offsetTop,E=i.offsetWidth,R=i.offsetHeight;T.onpointermove=P=>{if(!T.hasPointerCapture(P.pointerId))return;let B=P.clientX-w.clientX,N=P.clientY-w.clientY;S==="gripBoard"?(i.style.left=A+B+"px",i.style.top=C+N+"px"):(i.style.width=d(E+B,236,innerWidth-A-4)+"px",i.style.height=d(R+N,230,innerHeight-C-4)+"px",_()),y()}}}function b(){let[S,T]=c.values();return S?T?{x:(S.x+T.x)/2,y:(S.y+T.y)/2,len:Math.max(1,Math.hypot(S.x-T.x,S.y-T.y))}:S:null}return r.onpointerdown=S=>{if(!h){if(f){let T=s.getBoundingClientRect(),w=Math.min(T.width/s.naturalWidth,T.height/s.naturalHeight),A=Math.floor((S.clientX-T.left-T.width/2)/w+s.naturalWidth/2),C=Math.floor((S.clientY-T.top-T.height/2)/w+s.naturalHeight/2);if(!(A>=0&&A<s.naturalWidth&&C>=0&&C<s.naturalHeight))return;let E=document.createElement("canvas").getContext("2d");E.drawImage(s,A,C,1,1,0,0,1,1);let R=E.getImageData(0,0,1,1).data.slice(0,3),P="#"+Array.from(R,B=>B.toString(16).padStart(2,"0")).join("");e(P),v(!1),t("Sampled "+P);return}r.setPointerCapture(S.pointerId),c.set(S.pointerId,{x:S.clientX,y:S.clientY}),m=b()}},r.onpointermove=S=>{if(!c.has(S.pointerId))return;c.set(S.pointerId,{x:S.clientX,y:S.clientY});let T=b();g+=T.x-m.x,x+=T.y-m.y,T.len&&m.len&&(p=d(p*T.len/m.len,1,12)),m=T,_()},r.onpointercancel=r.onlostpointercapture=r.onpointerup=S=>{c.delete(S.pointerId),m=b()},r.onwheel=S=>{h||(S.preventDefault(),p=d(p*Math.exp(-S.deltaY*.002),1,12),_())},r.ondblclick=()=>{h||(g=x=0,p=1,_())},window.addEventListener("resize",y),(S=[])=>{l=S.findIndex(w=>w.mode==="board");let T=S[l];if(i.hidden=!T,!T){u=null,s.removeAttribute("src"),c.clear();return}u!==T.data&&(u=T.data,s.src=u,g=x=0,p=1,M(!1),_()),o.value=T.opacity,s.style.opacity=T.opacity/100,y()}}var Gi=(n,e)=>Math.hypot(n.x-e.x,n.y-e.y),a1=2*Math.PI;function Ju(n,e,t,i){if(!i||!n)return t;let r=1-Math.exp(-Gi(e,t)/(i*.24));return{...t,x:n.x+(t.x-n.x)*r,y:n.y+(t.y-n.y)*r}}function ux(n){let e=n[0],t=n.at(-1),i=Gi(e,t),r=e.x,s=e.x,o=e.y,a=e.y,c=0,l=e;for(let b of n)r=Math.min(r,b.x),s=Math.max(s,b.x),o=Math.min(o,b.y),a=Math.max(a,b.y),c+=Gi(l,b),l=b;let u={x:(r+s)/2,y:(o+a)/2},h=(s-r+a-o)/4;if(h>4&&i<h*.65&&c>h*4.6&&c<h*9&&n.every(b=>Math.abs(Gi(u,b)-h)<h*.32)){let b=0;for(let S of n)b+=(l.x-u.x)*(S.y-u.y)-(l.y-u.y)*(S.x-u.x),l=S;return{kind:"Circle",center:u,r:h,start:e,sign:Math.sign(b)||1}}if(i<7||c>i*2.15)return null;let f=(t.x-e.x)/i,p=(t.y-e.y)/i,g=b=>(b.y-e.y)*f-(b.x-e.x)*p,x=0,m=0;for(let b of n){let S=g(b);m=Math.min(m,S),x=Math.max(x,S)}let d=Math.max(4,i*.045);if(Math.max(x,-m)<d)return{kind:"Line",a:e,b:t};if(Math.min(x,-m)>d)return null;let y=x>-m?x:m,_={x:(e.x+t.x)/2,y:(e.y+t.y)/2},v={kind:"Arc",a:e,b:t,mid:_,dx:f,dy:p,h:y,length:i},M=hx(v);return n.some(b=>Math.abs(Gi(b,M.center)-M.r)>Math.max(6,i*.09))?null:v}function hx({length:n,h:e,dx:t,dy:i,mid:r}){let s=e/2-n*n/(8*e);return{center:{x:r.x-i*s,y:r.y+t*s},r:Math.abs(e-s),sweep:-4*Math.atan(2*e/n)}}function fx(n,e,t){let i=e?.shape||ux(n);if(!i)return;let{kind:r,a:s,b:o}=i,a,c;if(r==="Line"||r==="Arc"&&Math.abs(i.h)<.1){let u=r==="Line"&&e?t:o;a=Gi(s,u)/3,c=h=>({x:s.x+(u.x-s.x)*h,y:s.y+(u.y-s.y)*h})}else{let u=r==="Circle",{center:h,r:f,sweep:p}=u?{...i,sweep:a1*(i.sign||1)}:hx(i),g=u?i.start:s,x=Math.atan2(g.y-h.y,g.x-h.x);a=Math.max(u?32:8,Math.abs(p)*f/3),c=m=>({x:h.x+f*Math.cos(x+p*m),y:h.y+f*Math.sin(x+p*m)})}let l=Math.min(2048,Math.max(2,Math.ceil(a)));return Array.from({length:l+1},(u,h)=>{let f=h/l,p=f*(n.length-1),g=Math.floor(p),x=n[g],m=n[g+1]||x;return{...c(f),pressure:x.pressure+(m.pressure-x.pressure)*(p-g)}})}function dx(n,e,t){if(n.path||(n.path=[]),n.tip=e,n.lock){let{shape:i,anchor:r,h:s}=n.lock;i.kind==="Circle"&&(i.r=Gi(e,i.center),i.start=e),i.kind==="Arc"&&(i.h=s+(e.y-r.y)*i.dx-(e.x-r.x)*i.dy);return}n.path.length&&Gi(n.path.at(-1),e)<1||(n.path.push(e),!(n.anchor&&Gi(n.anchor,e)<5)&&(n.anchor=e,clearTimeout(n.timer),n.timer=setTimeout(()=>{let i=n.path[0],r=n.path.every(s=>Gi(i,s)<6)?{kind:"Circle",center:i,start:i,r:0}:ux(n.path);r&&(n.lock={shape:r,anchor:n.tip,h:r.h},t(r.kind))},450)))}function Cd(n,e){let t=[];if(!e)return t;for(let i of n){let r=0;for(let s=0;s<i.p.length;s+=4){for(let o=0;o<3;o++)Math.abs(i.p[s+o])>1e-7&&(r|=1<<o);if((r&e)===e)break}for(let s=1;s<=7;s++){if((r&e&s)!==s)continue;let o=(c,l)=>s&1<<l%4?-c:c,a={...i,p:i.p.map(o)};i.normal&&(a.normal=i.normal.map(o)),t.push(a)}}return t}var rn=n=>document.getElementById(n);function px(n,e,t){let i=rn("assistPanel"),r=rn("smoothQuick"),s=rn("scratch"),o=s.getContext("2d"),a=[...rn("planes").children],c=0,l=40,u=!1,h=!1,f=1,p,g,x;try{let M=JSON.parse(localStorage.getItem("arcline-stabilization"));M?.memory>0&&M.memory<=100&&(l=Number(M.memory),c=M.on?l:0)}catch{}function m(){i.hidden=!0}function d(){rn("smooth").value=c,rn("strength").textContent=r.textContent=c+"%",r.classList.toggle("on",!!c),rn("pen").classList.toggle("ruler",u),rn("aids").classList.toggle("on",u||h),rn("aids").lastChild.textContent=h?"XYZ".split("").filter((b,S)=>f&1<<S).join(""):"Assist",rn("reflect").hidden=!h;function M(b,S){b.classList.toggle("on",S),b.setAttribute("aria-pressed",String(S))}M(rn("correct"),u),M(rn("mirror"),h),a.forEach((b,S)=>M(b,h&&!!(f&1<<S)))}function y(M){c=Math.min(100,Math.max(0,Math.round(M))),c&&(l=c);try{localStorage.setItem("arcline-stabilization",JSON.stringify({on:!!c,memory:l}))}catch{}d()}rn("smooth").oninput=M=>y(+M.target.value),r.onpointerdown=M=>{r.setPointerCapture(M.pointerId),p={y:M.clientY,start:c}},r.onpointermove=M=>{if(!p)return;let b=p.y-M.clientY;Math.abs(b)>4&&(p.moved=!0),p.moved&&y(p.start+b)},r.onpointerup=()=>{p&&!p.moved&&y(c?0:l),p=null},r.onpointercancel=()=>{p=null},r.onclick=M=>{M.detail||y(c?0:l)};function _(){u=!u,d(),n(u?"Correction on \xB7 Line, arc or circle":"Freehand")}function v(){h=!h,d(),h&&t(f),n(h?"Mirror \xB7 "+rn("aids").lastChild.textContent:"Mirror off")}return rn("correct").onclick=_,rn("mirror").onclick=v,a.forEach((M,b)=>M.onclick=()=>{let S=h?f^1<<b:1<<b;S&&(f=S),h=!!S,d(),h&&t(f),n(h?"Mirror \xB7 "+rn("aids").lastChild.textContent:"Mirror off")}),rn("aids").onclick=()=>{if(!i.hidden)return m();e(),i.hidden=!1,o.clearRect(0,0,540,144),o.fillStyle="#567084",o.font="25px system-ui",o.fillText("Try a stroke here",166,82)},rn("closeAids").onclick=m,s.onpointerdown=M=>{s.setPointerCapture(M.pointerId),o.clearRect(0,0,540,144),o.beginPath(),o.strokeStyle="#203044",o.lineWidth=5,o.lineCap="round",g=x=null,s.onpointermove(M)},s.onpointermove=M=>{if(!s.hasPointerCapture(M.pointerId))return;let b=s.getBoundingClientRect(),S={x:M.clientX-b.left,y:M.clientY-b.top},T=Ju(g,x,S,c);o.lineTo(T.x*540/b.width,T.y*144/b.height),o.stroke(),g=T,x=S},d(),{hide:m,toggleCorrection:_,toggleMirror:v,get smooth(){return c},get correct(){return u},get mask(){return h?f:0},reset(){m(),h=u=!1,d()}}}var Bn=n=>document.getElementById(n);function mx({state:n,store:e,toast:t}){let i="World",r=null,s,o=()=>n().doc?.environment||Oi;function a(p,g=!0){let x={...o(),...p};qa(x),e(x,g),c(x)}function c(p){if(!s?.isConnected)return;for(let x of s.querySelectorAll("[data-field]")){let m=x.dataset.field,d=p[m];if(x.type==="checkbox")x.checked=d;else if(x.tagName==="BUTTON")x.classList.toggle("on",x.dataset.choice===d);else if(x.tagName==="OUTPUT"){let y=x.dataset.unit;x.textContent=m==="aperture"?"\u0192/"+(d/10).toFixed(1):d+y}else(x!==document.activeElement||x.type!=="text")&&(x.value=d)}for(let x of s.querySelectorAll("[data-when]"))x.hidden=!p[x.dataset.when];!p.render&&r==="tint"&&(r=null,s.querySelector("[data-pick]").textContent="Pick");let g=s.querySelector("fieldset");if(g.disabled=!p.render,s.querySelector(".envOff").hidden=p.render,i==="World")Bn("envPhoto").disabled=!p.backdrop,Bn("removeBackdrop").hidden=!p.backdrop,Bn("photoImport").textContent=p.backdrop?"Replace photo":"Import photo";else if(i==="Lighting"){let x=Bn("lightPad"),m=p.heading*Math.PI/180,d=p.altitude*Math.PI/180;x.style.setProperty("--x",50+43*Math.sin(m)*Math.cos(d)+"%"),x.style.setProperty("--y",50-43*Math.sin(d)+"%"),x.style.setProperty("--tint",p.tint),Bn("sunInfo").textContent=p.altitude<=0?"Light is below the horizon. Floor shadows are off.":"Drag the sphere to aim the sun. Use Shaded ink for shadows."}}function l(p,g,x=g){return'<label title="'+x+'"><input type="checkbox" id="env-'+p+'" data-field="'+p+'">'+g+"</label>"}function u(p,g,x="%",m=""){let[d,y]=ka[p];return'<label class="envRange" '+(m?'data-when="'+m+'"':"")+">"+g+'<output data-field="'+p+'" data-unit="'+x+'"></output><input type="range" id="env-'+p+'" data-field="'+p+'" min="'+d+'" max="'+y+'"></label>'}function h(p,g){return'<div class="envLine"><b>'+g+'</b><input type="color" aria-label="'+g+'" data-field="'+p+'"><input type="text" aria-label="'+g+' hex" maxlength="7" data-field="'+p+'"><button data-pick="'+p+'" title="Sample '+g+'">Pick</button></div>'}function f(p){r=null,s=document.createElement("article"),s.className="environment",p.append(s);let g=["World","Lighting","Effects"].map(d=>'<button data-tab="'+d+'" class="'+(d===i?"on":"")+'">'+d+"</button>").join(""),x="",m="";i==="World"?(x='<div class="envLine">'+l("grid","Grid","Floor grid")+l("axes","XYZ axes")+'<button id="envReset">Reset all</button></div><div class="envLine envTypes">'+["Studio","Color","Photo"].map(d=>'<button id="env'+d+'" data-field="background" data-choice="'+d+'">'+d+"</button>").join("")+"</div>"+h("world","World color")+'<div class="envLine"><button id="photoImport"></button><button id="removeBackdrop">Remove photo</button></div><small>Photos stay fixed as you orbit. Fog uses the world color.</small>',m=l("fog","Fog")+u("density","Density","%","fog")):i==="Lighting"?m='<div class="envLine"><div id="lightPad"></div><div><button id="envAlign">Align to camera</button><small id="sunInfo"></small></div></div>'+u("heading","Heading","\xB0")+u("altitude","Altitude","\xB0")+h("tint","Light tint")+u("sun","Sun intensity")+'<div class="envLine">'+l("shadows","Ground shadows")+l("toon","Toon")+"</div>"+u("opacity","Shadow opacity","%","shadows"):m=l("glow","Glow halos")+u("spread","Spread","%","glow")+l("blur","Depth of field")+u("aperture","Aperture","","blur")+'<small data-when="blur">Focus follows the camera pivot. Lower \u0192 values increase blur.</small>'+l("grain","Film grain")+u("noise","Amount","%","grain")+l("pixels","Pixelation")+u("block","Block size"," px","pixels"),s.innerHTML='<div class="envLine">'+l("render","Rendering")+'<button id="envProjection">Projection</button><button id="envHome">Reset view</button></div><nav>'+g+"</nav>"+x+'<small class="envOff">Enable Rendering to adjust lighting and effects.</small><fieldset>'+m+"</fieldset>";for(let d of s.querySelectorAll("[data-tab]"))d.onclick=()=>{i=d.dataset.tab,s.remove(),f(p),p.scrollTop=0};Bn("envProjection").onclick=()=>Bn("projection").click(),Bn("envHome").onclick=()=>Bn("home").click();for(let d of s.querySelectorAll("[data-choice]"))d.onclick=()=>a({background:d.dataset.choice});for(let d of s.querySelectorAll("[data-pick]"))d.onclick=()=>{!o().render&&i==="Lighting"||(r=r?null:d.dataset.pick,d.textContent=r?"Cancel":"Pick",t(r?"Tap a color on the canvas":""))};for(let d of s.querySelectorAll("input")){let y=d.dataset.field,_=v=>{let M=d.value;if(d.type==="text"||d.type==="color"){if(!/^#?[a-f0-9]{6}$/i.test(M)){d.value=o()[y];return}M.startsWith("#")||(M="#"+M),d.value=M}else M=d.type==="checkbox"?d.checked:+M;a({[y]:M,...y==="world"&&o().background==="Studio"?{background:"Color"}:{}},v)};(d.type==="range"||d.type==="color")&&(d.oninput=()=>_(!1)),d.type==="text"&&(d.onkeydown=v=>{v.key==="Enter"&&d.blur()}),d.onchange=()=>_(!0),d.onpointercancel=()=>a({})}if(i==="World")Bn("envReset").onclick=()=>{confirm("Reset this environment and remove its backdrop?")&&a(Oi)},Bn("removeBackdrop").onclick=()=>a({backdrop:null,background:o().background==="Photo"?"Color":o().background}),Bn("photoImport").onclick=()=>{let d=document.createElement("input"),y=n().item;d.type="file",d.accept="image/png,image/jpeg,image/webp",d.onchange=async()=>{if(d.files[0])try{let{data:_,aspect:v}=await Du(d.files[0]);y===n().item&&a({backdrop:{data:_,aspect:v},background:"Photo"})}catch(_){t(_.message)}},d.click()};else if(i==="Lighting"){Bn("envAlign").onclick=()=>a(_0());let d=Bn("lightPad"),y;d.onpointerdown=_=>{!o().render||y||(d.setPointerCapture(_.pointerId),y={id:_.pointerId,x:_.clientX,y:_.clientY,...o()})},d.onpointermove=_=>{if(y?.id!==_.pointerId)return;let v=Math.round(y.heading+2*(_.clientX-y.x));a({heading:((v+180)%360+360)%360-180,altitude:Math.max(-90,Math.min(90,Math.round(y.altitude+y.y-_.clientY)))},!1)},d.onlostpointercapture=()=>{y&&(y=null,a({}))}}c(o())}return{mount:f,reset(){r=null,i="World"},grid(){a({grid:!o().grid})},sample(p,g){if(!r||!s?.isConnected||Bn("stagePanel").hidden)return!1;let x=v0(p,g);return a({[r]:x,...r==="world"?{background:"Color"}:{}}),s.querySelector("[data-pick]").textContent="Pick",r=null,t(x),!0}}}var c1={camera:"M3 6h4l2-3h6l2 3h4v14H3zM8 13a4 4 0 1 0 8 0 4 4 0 1 0-8 0",liquify:"M3 7c6 0 5-4 11-4a7 7 0 0 1 0 14c-6 0-5-4-11-4M3 10h11a2 2 0 1 0-2-2M3 17c5 0 6 4 11 4",check:"M4 12l5 5L20 6",vacuum:"M4 20h16l-2-5H6zM9 15V9a3 3 0 0 1 3-3h4a2 2 0 0 0 2-2V2M13 15v-4a1 1 0 0 1 1-1h2a6 6 0 0 0 6-6V2M8 18h8",assist:"M3 19 18 4l3 3L6 22zM15 7l2 2M11 11l2 2M7 15l2 2M4 3v6M1 6h6",mirror:"M12 2v20M9 5 2 17h7zM15 5l7 12h-7z",layers:"M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",eye:"M2 12Q12 -3 22 12Q12 27 2 12ZM9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0",grip:"M6 9h12M6 15h12",send:"M3 12h16M13 6l6 6-6 6M22 5v14",brush:"M9 14 18 3q2-2 3 1L11 16M10 15C3 11 7 20 2 20q10 3 9-4z",sample:"M14 5l5 5m-6-4 5 5-9 9H4v-5zM15 7l4-4a2 2 0 0 1 3 3l-4 4",select:"M4 3l16 8-7 2 5 7-3 2-5-7-4 5z",copy:"M9 9h12v12H9zM15 6V3H3v12h3",trash:"M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7",move:"M3 12h18M12 3v18M6 9l-3 3 3 3M18 9l3 3-3 3M9 6l3-3 3 3M9 18l3 3 3-3",rotate:"M4 10a8 8 0 1 1 1 7M4 4v6h6",scale:"M4 14v6h6m-6 0L20 4m-6 0h6v6",frame:"M3 9V4h5M16 4h5v5M21 15v5h-5M8 20H3v-5M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",folder:"M2 7V5h7l3 3h10v12H2zM2 10h20",library:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",recent:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2",import:"M12 16V3m-5 5 5-5 5 5M3 14v6h18v-6",search:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6",pen:"M4 20l5-1L21 7a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0L5 15zM14 6l4 4M5 15l4 4",down:"M7 10l5 5 5-5",guide:"M3 18c7 0 3-12 10-12h8c-7 0-3 12-10 12zM3 18V6h10M21 6v12H11",erase:"M9 20l-6-6L15 2l7 7-11 11H9zm-1-11 7 7M10 20h11",undo:"M9 5l-6 6 6 6M3 11h11q6 0 6 7",redo:"M15 5l6 6-6 6m6-6H10q-6 0-6 7",plus:"M12 5v14M5 12h14",force:"M12 2 4 14l4 7h8l4-7zM12 2v10m0 0a2 2 0 1 1-.01 0",home:"M3 10l9-8 9 8v10h-6v-6H9v6H3z",grid:"M6 4h12l4 16H2zM10 4 9 20m5-16 1 16M5 9h14M4 14h16",cube:"M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5m-9 5v10",finger:"M8 13V5a1.7 1.7 0 0 1 3.4 0v7-3a1.7 1.7 0 0 1 3.4 0v3-2a1.7 1.7 0 0 1 3.4 0v3-1a1.6 1.6 0 0 1 3.2 0v4l-3 6H10L3 14q-1-3 2-2l3 3z",plane:"M2 12l10-6 10 6-10 6zM12 6v12M7 9l10 6M7 15l10-6",x:"M6 6l12 12M6 18 18 6"};for(let n of document.querySelectorAll("[data-i]"))Rd(n);function Rd(n){n.insertAdjacentHTML("afterbegin",'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+c1[n.dataset.i]+'"/></svg>'),n.title&&n.setAttribute("aria-label",n.title)}var Mn=n=>document.getElementById(n);function xi(n,e,t=n,i){let r=document.createElement("button");return r.textContent=n,r.onclick=e,r.title=t,r.setAttribute("aria-label",t),i&&(r.dataset.i=i,Rd(r)),r}function gx(n,e){let t,i,r;n.oncontextmenu=s=>s.preventDefault(),n.onpointerdown=s=>{s.button||(i=s.clientX,r=s.clientY,t=setTimeout(e,480))},n.onpointermove=s=>{Math.hypot(i-s.clientX,r-s.clientY)>9&&clearTimeout(t)},n.onpointerup=n.onpointercancel=n.onpointerleave=()=>clearTimeout(t)}function l1(n,e,t){n.onpointerdown=i=>{if(i.button)return;n.setPointerCapture(i.pointerId);let r=Mn("rows"),s=n.parentElement,o=e;n.onpointermove=a=>{let c=r.getBoundingClientRect();a.clientY<c.top+22&&(r.scrollTop-=15),a.clientY>c.bottom-22&&(r.scrollTop+=15),o=Math.max(0,Math.min(r.children.length-1,Math.floor((a.clientY-c.top+r.scrollTop)/s.offsetHeight))),r.querySelector(".drop")?.classList.remove("drop"),o!==e&&r.children[o].classList.add("drop")},n.onpointercancel=n.onpointerup=a=>{n.onpointermove=null,r.querySelector(".drop")?.classList.remove("drop"),a.type==="pointerup"&&o!==e&&t(e,o)}}}function xx({environment:n,modelAction:e,state:t,edit:i,activate:r,toast:s,pick:o,saveGuide:a,useGuide:c,hideBrush:l,imageAction:u}){let h=Mn("stagePanel"),f=Mn("rows"),p=Mn("groupActions"),g=[...Mn("stageTabs").children],x=new Set,m=0,d=null;function y(){h.hidden=!0,Mn("openStage").classList.remove("on"),x.clear(),d=null,m=0,n.reset()}function _(){x.clear(),d=null,M()}Mn("closeStage").onclick=y,Mn("openStage").onclick=()=>{if(!h.hidden)return y();l(),h.hidden=!1,Mn("openStage").classList.add("on"),M()};for(let b of["brushes","size","alpha"])Mn(b).addEventListener("click",y);g.forEach((b,S)=>b.onclick=()=>{m=S,_()});function v(b){d=null,x.delete(b)||x.add(b),M()}function M(){if(h.hidden)return;let{doc:b,selected:S}=t(),{groups:T,activeGroup:w,solo:A,strokes:C}=b,E=T.findIndex(H=>H.id===w),R=T.filter(H=>x.size?x.has(H.id):H.id===w),P=new Set(R.map(H=>H.id)),B=f.scrollTop;if(f.replaceChildren(),p.replaceChildren(),g.forEach((H,$)=>H.classList.toggle("on",$===m)),Mn("newGroup").hidden=m!==0,Mn("importMesh").hidden=Mn("importImage").hidden=m!==1,Mn("importMesh").onclick=()=>e("import"),Mn("importImage").onclick=()=>u("import"),m===1){for(let H of[!0,!1]){let $=H?b.models:b.images;for(let[K,oe]of($||[]).entries()){let Ue=document.createElement("article");Ue.className="resource";let it=document.createElement("header"),F=new Image;H?Ue.classList.add("modelResource"):(F.src=oe.data,F.alt="");let We=(Ge,lt)=>(H?e:u)(Ge,K,lt),Re=xi(oe.name,()=>We("rename"),"Rename "+oe.name);H||it.append(F),it.append(Re,xi("",()=>We("delete"),"Remove "+oe.name,"trash"));let be=document.createElement("div");for(let[Ge,lt]of[["trace","Trace"],["view","View"],["hidden","Hide"],["board","Board"],["place","Place"]]){if(H&&Ge==="board")continue;let Tt=xi(lt,()=>We(Ge));Tt.classList.toggle("on",oe.mode===Ge),be.append(Tt)}let xe=document.createElement("label"),Qe=document.createElement("input"),we=document.createElement("output");Qe.type="range",Qe.min=0,Qe.max=100,Qe.value=oe.opacity,Qe.setAttribute("aria-label","Opacity of "+oe.name),we.textContent=oe.opacity+"%",Qe.oninput=()=>{we.textContent=Qe.value+"%",We("preview",+Qe.value)},Qe.onchange=()=>We("opacity",+Qe.value),Qe.onpointercancel=()=>We("preview",oe.opacity),xe.append("Opacity",Qe,we),Ue.append(it,be,xe),f.append(Ue)}}b.guide&&f.append(xi("Save "+b.guide.kind+" guide",a));for(let[H,$]of(b.surfaces||[]).entries()){let K=document.createElement("div");K.append(xi("Use "+(H+1)+" \xB7 "+$.kind,()=>c($)),xi("",()=>i({surfaces:b.surfaces.filter(oe=>oe!==$)}),"Remove saved guide","trash")),f.append(K)}!b.images?.length&&!b.models?.length&&f.append("Add a photo or a static OBJ or GLB to trace in 3D. Models use geometry and colors only."),f.scrollTop=B;return}if(m===2){n.mount(f),f.scrollTop=B;return}function N(H,$=S){x.clear(),d=null,i(H,$)}function X(H){let $=H==="copy",K=H==="merge";if(!K&&T.length+($?R.length:1)>512)return s("This sketch holds up to 512 groups.");let oe=1,Ue=new Set(T.map(be=>be.id));function it(be){for(;Ue.has(oe);)oe++;return{id:oe++,name:be,hidden:!1}}let F=$?R.map(be=>it(be.name.slice(0,59)+" copy")):[it(K?"Merged group":"Group "+(T.length+1))],We=F[0].id,Re={activeGroup:We,solo:A?We:null};if($){let be=new Map(R.map((xe,Qe)=>[xe.id,F[Qe].id]));Re.groups=F.concat(T),Re.strokes=C.concat(C.filter(xe=>P.has(xe.group)).map(xe=>({...xe,group:be.get(xe.group),p:xe.p.slice()})))}else K?(Re.groups=F.concat(T.filter(be=>!P.has(be.id))),Re.strokes=C.map(be=>P.has(be.group)?{...be,group:We}:be)):(Re.groups=T.slice(),Re.groups.splice(E,0,...F));N(Re,K?new Set:S),f.querySelector(".activeGroup")?.scrollIntoView({block:"nearest"}),$&&s("Copied in place \xB7 Select ink to move the copy")}Mn("newGroup").onclick=()=>X("new");function k(H){let $=prompt("Group name",H.name)?.trim();if(!(!$||$===H.name)){if($.length>64)return s("Use up to 64 characters");N({groups:T.map(K=>K===H?{...K,name:$}:K)})}}function J(H,$){if($<0||$>=T.length)return;let K=T.slice();K.splice($,0,...K.splice(H,1)),i({groups:K},S),f.children[$].scrollIntoView({block:"nearest"})}function ne(){if(!confirm("Delete "+R.length+" group(s) and their strokes?"))return;let H=T.filter($=>!P.has($.id));H.length||H.push({id:1,name:"Group 1",hidden:!1}),N({groups:H,strokes:C.filter($=>!P.has($.group)),activeGroup:P.has(w)?H[0].id:w,solo:P.has(A)?null:A})}let z=new Map,ee=new Map;for(let H of C)z.set(H.group,(z.get(H.group)||0)+1);for(let H of S)ee.set(H.group,(ee.get(H.group)||0)+1);for(let[H,$]of T.entries()){let{id:K,name:oe}=$,Ue=To(b,$),it=z.get(K)||0,F=ee.get(K)||0,We=document.createElement("div");We.classList.toggle("activeGroup",H===E),We.classList.toggle("marked",x.has(K));let Re=xi("",null,"Reorder "+oe,"grip");Re.className="grip",l1(Re,H,J);let be=xi(x.has(K)?"\u2713":"",()=>v(K),"Mark "+oe);be.className="markGroup",be.setAttribute("aria-pressed",x.has(K));let xe=xi("",()=>{if(x.size)return v(K);let lt=performance.now();if(d?.id===K&&lt-d.time<410){d=null,k($);return}d={id:K,time:lt},w!==K&&r({activeGroup:K,solo:A?K:null})},oe);gx(xe,()=>v(K)),xe.className="groupName";let Qe=document.createElement("span"),we=document.createElement("small");if(Qe.textContent=oe,we.textContent=(Ue?"":"Hidden \xB7 ")+(F?F+" of ":"")+it+(it===1?" stroke":" strokes"),F&&(we.className=F===it?"full":"partial"),xe.append(Qe,we),We.append(Re,be,xe),S.size){let lt=xi("",()=>{let Tt=C.map(U=>S.has(U)?{...U,group:K}:U);N({strokes:Tt},new Set),s("Moved to "+oe+(Ue?"":" \xB7 Destination hidden"))},"Move strokes to "+oe,"send");lt.className="transfer",We.append(lt)}let Ge=xi("",()=>{A?N({solo:A===K?null:K,activeGroup:K}):i({groups:T.map(lt=>lt===$?{...lt,hidden:!lt.hidden}:lt)},S)},(Ue?"Hide ":"Show ")+oe,"eye");Ge.classList.toggle("offEye",!Ue),gx(Ge,()=>N({solo:A===K?null:K,activeGroup:K})),We.append(Ge),f.append(We)}f.scrollTop=B;let fe=R.length===1,me=T.indexOf(R[0]);function re(H,$,K=!1,oe=H,Ue){let it=xi(H,$,oe,Ue);it.disabled=K,p.append(it)}x.size&&re("Clear "+x.size,_),A?re("End solo",()=>N({solo:null})):re("Solo",()=>N({solo:R[0].id,activeGroup:R[0].id}),!fe),re("Rename",()=>k(R[0]),!fe),re("Select ink",()=>{let H=new Set(R.filter(K=>To(b,K)).map(K=>K.id)),$=C.filter(K=>H.has(K.group));if(!$.length)return s("No visible strokes in these groups");o($)}),re("\u2191",()=>J(me,me-1),!fe||me===0,"Move group up"),re("\u2193",()=>J(me,me+1),!fe||me===T.length-1,"Move group down"),re("Merge",()=>X("merge"),fe),re("",()=>X("copy"),!1,"Duplicate groups","copy"),re("",ne,!1,"Delete groups","trash");let G=document.createElement("small");G.textContent=S.size?"Tap \u2192 to move "+S.size+" selected. Close Stage to transform.":x.size?"Checked groups are ready to copy, merge or delete.":"Hold an eye to isolate \xB7 Check rows for batch edits",p.append(G)}return{close:y,clear:_,refresh:M,resources(){h.hidden&&Mn("openStage").click(),m=1,_()}}}var qe=n=>document.getElementById(n),u1={Shadeless:"Flat ink that keeps its color as you orbit.",Shaded:"A fixed light shapes the stroke and casts a shadow on the floor.",Glow:"A luminous core surrounded by a soft halo.",Cutout:"Reveals the background through ink behind this stroke. Previewed on a dark stripe."},h1=["M4 13 Q20 3 48 10","M4 14 Q25 4 48 10","M4 16 L44 5","M4 13 Q14 -2 26 10 T48 6","M2 14 Q22 1 50 10 Q22 8 2 14","M3 13 Q25 2 48 10"],Qa=(n,e)=>{let t=document.createElement("button");return t.textContent=n,t.type="button",t.onclick=e,t};function yx({persist:n,pen:e,toast:t}){let i={...zn},r=[],s=!1,o="Size",a=qe("studio"),c={};function l(){s||a.hidden||(s=!0,requestAnimationFrame(()=>{if(s=!1,a.hidden)return;let m=uc(i,[0,0,1]),d=[];i.material==="Cutout"&&d.push({color:"#273750",p:[-2.6,0,-.8,.59,2.6,0,-.8,.59]});for(let y=0;y<100;y++){let _=y/99;hc(m,[5*_-2.5,Math.sin(_*6.28-.6)*.25,0],.008,.12+.88*Math.sin(_*Math.PI))}d.push(m),w0(qe("brushPreview"),d)}))}function u(){let m=i;qe("value").textContent=m.width+" px",qe("dot").style.width=qe("dot").style.height=Math.min(24,m.width+2)+"px",qe("alpha").textContent=m.opacity+"%",qe("pressure").classList.toggle("on",m.pressure!=="Off"),m.pressure!=="Off"&&(o=m.pressure),qe("picker").value=qe("studioColor").value=m.color,qe("color").style.setProperty("--color",m.color),qe("hex").value=m.color.toUpperCase(),qe("dynamics").value=m.pressure,qe("texture").value=m.pattern;for(let d of qe("colors").children)d.classList.toggle("selected",d.title===m.color);for(let d of qe("profiles").children)d.classList.toggle("on",d.dataset.profile===m.profile);for(let d of qe("materials").children)d.classList.toggle("on",d.textContent===m.material);for(let[d,{slider:y,number:_}]of Object.entries(c))y.value=_.value=m[d];qe("responseRange").hidden=m.pressure==="Off",qe("glowRange").hidden=m.material!=="Glow",qe("textureRow").hidden=m.material==="Cutout"||m.material==="Glow",qe("textureRanges").hidden=qe("textureRow").hidden||m.pattern==="None",qe("materialHint").textContent=u1[m.material],qe("brushPreview").classList.toggle("dark",m.material==="Glow"||parseInt(m.color.slice(1,3),16)>210&&parseInt(m.color.slice(3,5),16)>210),l()}function h(m,d=!0){i={...i,...m},u(),d&&n({...i},r)}function f(m){e(),a.hidden=!1,qe("brushes").classList.add("on");for(let d of qe("brushTabs").children)d.classList.toggle("on",d.dataset.tab===m);for(let d of a.querySelectorAll("[data-pane]"))d.hidden=d.dataset.pane!==m;a.scrollTop=0,u()}function p(){a.hidden=!0,qe("brushes").classList.remove("on")}function g(m,d,y){let[_,v]=No[d],M=document.createElement("label");M.className="brushRange",M.textContent=y;let b=document.createElement("input"),S=document.createElement("input");b.type="range",S.type="number",S.inputMode="numeric";for(let T of[b,S])T.min=_,T.max=v,T.setAttribute("aria-label",y+(T===S?" value":""));b.oninput=()=>h({[d]:Number(b.value)},!1),b.onchange=()=>h({[d]:Number(b.value)}),S.onchange=()=>{if(!S.value||!S.validity.valid){S.value=i[d];return}h({[d]:Number(S.value)})},S.onkeydown=T=>{T.key==="Enter"&&S.blur()},c[d]={slider:b,number:S},M.append(b,S),qe(m).append(M)}g("sizeRanges","width","Width \xB7 px"),g("sizeRanges","opacity","Opacity %"),g("responseRange","response","Response %"),g("glowRange","glow","Glow %"),g("textureRanges","intensity","Intensity %"),g("textureRanges","angle","Angle \xB0"),g("textureRanges","contrast","Contrast %");for(let[m,d]of Ji.entries()){let y=Qa(d,()=>h({profile:d}));y.dataset.profile=d,y.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 52 20" aria-hidden="true"><path d="'+h1[m]+'" style="stroke-width:'+[5,8,7,3,1,3][m]+";stroke-linecap:"+(m===2?"square":"round")+";fill:"+(m===4?"currentColor":"none")+";stroke-dasharray:"+(m===5?"1 3":"none")+'"/></svg>'),qe("profiles").append(y)}for(let m of Yr)qe("materials").append(Qa(m,()=>h({material:m})));for(let m of Zr)qe("texture").add(new Option(m,m));qe("texture").onchange=m=>h({pattern:m.target.value}),qe("dynamics").onchange=m=>h({pressure:m.target.value});for(let m of qe("brushTabs").children)m.onclick=()=>f(m.dataset.tab);qe("brushes").onclick=()=>a.hidden?f("brush"):p(),qe("size").onclick=qe("alpha").onclick=()=>f("brush"),qe("pressure").onclick=()=>{h({pressure:i.pressure==="Off"?o:"Off"}),t("Pressure \xB7 "+i.pressure)},qe("closeBrush").onclick=p,qe("resetBrush").onclick=()=>h(zn);for(let m of["#202e42","#f24930","#ffb42c","#1ca689","#317ce2","#9354d8","#ffffff"]){let d=Qa("",()=>{e(),h({color:m})});d.append(document.createElement("span")),d.title=m,d.style.setProperty("--sw",m),qe("colors").append(d)}for(let m of[qe("picker"),qe("studioColor")])m.oninput=d=>{e(),h({color:d.target.value},!1)},m.onchange=d=>h({color:d.target.value});qe("hex").onchange=m=>{let d=m.target.value.replace(/^#/,"");/^[0-9a-f]{6}$/i.test(d)?h({color:"#"+d.toLowerCase()}):u()},qe("hex").onkeydown=m=>{m.key==="Enter"&&m.target.blur()};function x(){let m=qe("presets");m.replaceChildren(),r.length||(m.textContent="Save this brush to use again in this sketch."),r.forEach(({name:d,brush:y},_)=>{let v=document.createElement("div"),M=Qa("",()=>{h(y),f("brush")});M.title="Load "+d;let b=document.createElement("i");b.style.background=y.color;let S=document.createElement("span"),T=document.createElement("small");S.textContent=d,T.textContent=y.profile+" \xB7 "+y.width+" px \xB7 "+y.opacity+"% \xB7 "+y.material,S.append(T),M.append(b,S);let w=Qa("\xD7",()=>{confirm("Remove \u201C"+d+"\u201D from this sketch? Existing strokes will stay.")&&(r=r.filter((A,C)=>C!==_),x(),h({}))});w.title="Remove "+d,v.append(M,w),m.append(v)})}return qe("presetForm").onsubmit=m=>{m.preventDefault();let d=qe("presetName").value.trim()||i.profile+" "+(r.length+1);if(r.length>=64){t("Remove a preset first. Each sketch holds 64.");return}if(r.some(y=>y.name===d)){t("Choose a different preset name.");return}r=[{name:d,brush:{...i}},...r],qe("presetName").value="",x(),h({})},{get:()=>i,hide:p,init(m){p(),i={...m.activeBrush||zn},r=m.presets||[],o="Size",qe("presetName").value="",x(),u()},color(m){e(),h({color:m})},sample(m){if(!m)return;let d=Math.max(1,Math.min(100,Math.round(2*m.p[3]/jt())));e(),h(m.brush||{...zn,color:m.color,width:d,pressure:"Off"}),t("Sampled "+i.profile+" \xB7 "+i.material)}}}function Id(n,e,t=""){return{name:n,folder:t,id:Pd(),modified:Date.now(),count:e.strokes.length+(e.images?.length||0)+(e.models?.length||0)}}function Pd(){return crypto.getRandomValues(new Uint32Array(4)).join("-")}function vx(n,e){return new Promise((t,i)=>{let r=indexedDB.open("arcline",2);r.onblocked=e,r.onerror=()=>i(r.error),r.onupgradeneeded=s=>{let o=r.result,a=s.oldVersion?r.transaction.objectStore("docs"):o.createObjectStore("docs"),c=o.createObjectStore("library",{keyPath:"name"});if(o.createObjectStore("folders",{keyPath:"name"}),!s.oldVersion)a.add(n,"Cloud Racer"),c.add(Id("Cloud Racer",n));else{let l=a.openCursor();l.onsuccess=()=>{let u=l.result;u&&(c.add({...Id(u.key,u.value),modified:0}),u.continue())}}},r.onsuccess=()=>t(r.result)})}function Vr(n,e,t){return new Promise((i,r)=>{let s=n.transaction(e).objectStore(e),o=t===void 0?s.getAll():s.get(t);o.onsuccess=()=>i(o.result),o.onerror=()=>r(o.error)})}function $u(n,e){return new Promise((t,i)=>{let r=n.transaction(["docs","library","folders"],"readwrite"),s,o;r.oncomplete=()=>t(s),r.onabort=()=>i(o||new Error("Could not update the library. Check available storage."));function a(h,f){h.onsuccess=()=>{try{f(h.result)}catch(p){o=p,r.abort()}}}let[c,l,u]=["docs","library","folders"].map(h=>r.objectStore(h));e({docs:c,meta:l,folders:u,next:a,done:h=>{s=h}})})}function Ld(n,e,t,i=""){return $u(n,({docs:r,meta:s,folders:o,next:a,done:c})=>{a(o.getAllKeys(),l=>a(s.getAllKeys(),u=>{let h=new Set(u),f=e;for(let g=1;h.has(f);g++)f=e+" ("+g+")";let p=Id(f,t,l.includes(i)?i:"");r.add(t,f),s.add(p),c(p)}))})}function _x(n,e){if(!e||n.id!==e.id)throw Error("This item changed in another window. Reopen the library.")}function Mx(n,e,t){return $u(n,({docs:i,meta:r,next:s})=>s(r.get(e.name),o=>{_x(e,o),i.put(t,e.name),r.put({...o,modified:Date.now(),count:t.strokes.length+(t.images?.length||0)+(t.models?.length||0),preview:null})}))}function bx(n,e,t){return $u(n,({meta:i,next:r})=>r(i.get(e.name),s=>{s?.id===e.id&&s.modified===e.modified&&i.put({...s,preview:t})}))}function Dd(n,e,t,i){return $u(n,({docs:r,meta:s,folders:o,next:a,done:c})=>{let l=e.folder===void 0,u=l?o:s;a(u.get(e.name),h=>{if(e.name&&_x(e,h),t==="move"){a(o.getAllKeys(),f=>{if(i&&!f.includes(i))throw Error("Folder no longer exists.");s.put({...h,folder:i})});return}a(u.getAllKeys(),f=>{if(t==="duplicate"){a(r.get(e.name),g=>{let x=e.name+" copy";for(let m=2;f.includes(x);m++)x=e.name+" copy "+m;r.add(g,x),s.add({...h,name:x,id:Pd(),modified:Date.now()}),c(x)});return}let p=t==="delete";if(!p&&f.includes(i)&&i!==e.name)throw Error("That name is already in use.");if(!(i===e.name&&!p)){if(t==="new"){o.add({name:i,id:Pd()});return}u.delete(e.name),p||u.add({...h,name:i}),l?a(s.getAll(),g=>{for(let x of g)x.folder===e.name&&s.put({...x,folder:p?"":i})}):(p||a(r.get(e.name),g=>r.add(g,i)),r.delete(e.name))}})})})}var Tx=32*1024*1024,Ax="Arcline",Ex=1,Ss=n=>Number.isFinite(n)&&Math.abs(n)<=1e7,Po=n=>Ss(n)&&n>0,Wi=(n,e=3)=>Array.isArray(n)&&n.length===e&&n.every(Ss);function $e(n){if(!n)throw new Error("Invalid Arcline project. Choose an intact backup.")}function Cx({strokes:n,guide:e,camera:t,surfaces:i,presets:r,activeBrush:s,groups:o,activeGroup:a,solo:c,images:l,shots:u,environment:h,models:f}){$e(Array.isArray(n));let p=new Set;o!==void 0&&($e(Array.isArray(o)&&o.length>0&&o.length<=512),o=o.map(y=>($e(Number.isSafeInteger(y?.id)&&y.id>0&&!p.has(y.id)&&typeof y.name=="string"&&y.name.trim()&&y.name.length<=64&&typeof y.hidden=="boolean"),p.add(y.id),{id:y.id,name:y.name,hidden:y.hidden})),$e(p.has(a)&&(c==null||p.has(c))));let g=0,x=n.map(y=>{$e(y&&typeof y.color=="string"&&/^#[0-9a-f]{6}$/i.test(y.color));let{color:_,p:v}=y;if($e(Array.isArray(v)&&v.length>=8&&v.length%4===0),g+=v.length/4,g>3e5)throw new Error("Project exceeds the 300,000 point limit.");$e(v.every((b,S)=>S%4===3?Po(b):Ss(b)));let M={color:_,p:v};return o&&($e(p.has(y.group)),M.group=y.group),y.brush!==void 0&&($e(cc(y.brush)&&_===y.brush.color&&Wi(y.normal)&&Math.abs(Math.hypot(...y.normal)-1)<.001),M.brush=lc(y.brush),M.normal=y.normal,y.flow!==void 0&&($e(Wi(y.flow,v.length/4)&&y.flow.every(b=>b>=0&&b<=1)),M.flow=y.flow)),M}),m=wx(e),d={strokes:x,guide:m,camera:Sx(t)};if(h!==void 0&&(d.environment=i0(h,$e)),u!==void 0&&($e(Array.isArray(u)&&u.length<=64),d.shots=u.map(y=>($e(typeof y?.name=="string"&&y.name.trim()&&y.name.length<=64),{name:y.name,camera:Sx(y.camera)}))),o&&Object.assign(d,{groups:o,activeGroup:a,...c!==void 0?{solo:c}:{}}),l!==void 0){$e(Array.isArray(l)&&l.length<=2),d.images=l.map(y=>{$e(y&&typeof y.name=="string"&&y.name.trim()&&y.name.length<=80);let{name:_,data:v,aspect:M,mode:b,matrix:S,opacity:T}=y;return $e(typeof v=="string"&&v.length<=12*1024*1024&&/^data:image\/(webp|png);base64,[A-Za-z0-9+/]+=*$/.test(v)),$e(Po(M)&&["trace","view","hidden","board"].includes(b)),$e(Number.isInteger(T)&&T>=0&&T<=100),$e(Wi(S,16)&&S[3]===0&&S[7]===0&&S[11]===0&&S[15]===1),{name:_,data:v,aspect:M,mode:b,matrix:S,opacity:T}});for(let y of["trace","board"])$e(l.filter(_=>_.mode===y).length<=1)}return f!==void 0&&(d.models=Kg(f,$e),$e([...d.models,...d.images||[]].filter(y=>y.mode==="trace").length<=1)),s!==void 0&&($e(cc(s)),d.activeBrush=lc(s)),r!==void 0&&($e(Array.isArray(r)&&r.length<=64),d.presets=r.map(y=>($e(typeof y?.name=="string"&&y.name.trim().length>0&&y.name.length<=48&&cc(y.brush)),{name:y.name,brush:lc(y.brush)}))),i!==void 0&&($e(Array.isArray(i)&&i.length<=12&&i.every(Boolean)),d.surfaces=i.map(wx)),d}function Sx(n){$e(n);let{yaw:e,pitch:t,d:i,target:r,flat:s,focal:o,pin:a}=n;$e(Ss(e)&&Ss(t)&&Math.abs(t)<=Math.PI/2&&Po(i)&&Wi(r)&&typeof s=="boolean");let c={yaw:e,pitch:t,d:i,target:r,flat:s};return o!==void 0&&($e(Ss(o)&&o>=10&&o<=500),c.focal=o),a!==void 0&&($e(Wi(a)),c.pin=a),c}function wx(n){let e=null;if(n?.kind==="Bend"||n?.kind==="Loft"){let{kind:t,pos:i,uv:r,ids:s}=n;$e(Array.isArray(i)&&i.length>=9&&i.length<=18e4&&i.length%3===0&&i.every(Ss)),$e(Wi(r,i.length/3*2)),$e(Array.isArray(s)&&s.length>=3&&s.length<=36e4&&s.length%3===0),$e(s.every(o=>Number.isInteger(o)&&o>=0&&o<i.length/3)),e={kind:t,pos:i,uv:r,ids:s}}else if(n?.matrix!==void 0){let{kind:t,size:i,segments:r,matrix:s}=n;$e(["Cube","Pyramid","Tube","Sphere"].includes(t)&&Po(i)),$e(Number.isInteger(r)&&r>=1&&r<=64),$e(Wi(s,16)&&s[3]===0&&s[7]===0&&s[11]===0&&s[15]===1),e={kind:t,size:i,segments:r,matrix:s}}else if(n!==null){$e(n&&["Curve","Plane","Sphere"].includes(n.kind));let{kind:t,center:i,q:r,w:s,h:o,points:a}=n;$e(Wi(i)&&Wi(r,4)&&Math.abs(Math.hypot(...r)-1)<.001&&Po(s)&&Po(o)),t==="Curve"&&$e(Array.isArray(a)&&a.length>=2&&a.length<=1e5&&a.every(c=>Wi(c))),e={kind:t,center:i,q:r,w:s,h:o,points:t==="Curve"?a:void 0}}return e}function Ku(n,e){let t=new Blob([JSON.stringify({format:Ax,version:Ex,name:n,...Cx(e)})],{type:"application/json"});if(t.size>Tx)throw new Error("Project exceeds the 32 MB backup limit.");let i=document.createElement("a");i.download=n.replace(/[^\p{L}\p{N} _()-]/gu,"-")+".arcline.json",i.href=URL.createObjectURL(t),document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),6e4)}async function Rx(n){if(n.size>Tx)throw new Error("Choose a project under 32 MB.");let e=await n.text(),t;try{t=JSON.parse(e)}catch{$e(!1)}if($e(t?.format===Ax),t.version!==Ex)throw new Error("Unsupported backup version. Check for an Arcline update.");$e(typeof t.name=="string"&&t.name.trim().length>0);let i=t.name.replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,"").trim().slice(0,80);$e(i);let r=Cx(t);if(r.environment?.backdrop)try{await kr(r.environment.backdrop)}catch{$e(!1)}if(r.images)try{await Promise.all(r.images.map(kr))}catch{$e(!1)}return{name:i,data:r}}var ze=n=>document.getElementById(n);function bn(n,e="",t=""){let i=document.createElement(n);return i.className=e,i.textContent=t,i}function ec(n,e,t=""){let i=bn("button",t,n);return i.onclick=e,i}function Ix(n,{open:e,start:t,toast:i,popup:r}){let s=[],o=[],a="",c=!1,l=0,u=ze("manage"),h=ze("entry"),f=ze("destination"),p=M=>i(M.message,5e3);function g(M="",b=!1){a=M,c=b,ze("query").value="",ze("workspace").scrollTop=0,v()}async function x(){let M=++l;[s,o]=await Promise.all([Vr(n,"library"),Vr(n,"folders")]),o.some(b=>b.name===a)||(a=""),v();for(let b of s)if(!(b.preview||!b.count)){if(await new Promise(requestAnimationFrame),M!==l||ze("library").hidden)return;try{let S=await Vr(n,"docs",b.name);if(M!==l||ze("library").hidden)return;if(!S)continue;b.preview=await Wu(S);for(let T of document.querySelectorAll("#library img[data-key]"))T.dataset.key===b.id&&(T.src=b.preview);await bx(n,b,b.preview)}catch(S){console.warn("Preview unavailable",S)}}}function m(){ze("editor").hidden=!0,ze("library").hidden=!1,ze("menu").hidden=!0,ze("query").value="",i(""),x().catch(p)}function d(M,b){let S=M.folder===void 0,T=b==="delete",w=b==="move";ze("question").textContent=b==="new"?"New folder":w?"Move project":(T?"Delete ":"Rename ")+(S?"folder":"project"),ze("explain").textContent=T?"\u201C"+M.name+"\u201D"+(S?" will be removed. Its projects will stay in All projects.":" will be permanently deleted from this device. This cannot be undone."):w?M.name:"",h.hidden=T||w,h.value=h.hidden?"":M.name,f.hidden=!w,w&&(f.replaceChildren(new Option("All projects (no folder)",""),...o.map(A=>new Option(A.name,A.name))),f.value=M.folder),ze("warning").textContent="",ze("confirm").classList.toggle("danger",T),ze("confirm").textContent=T?"Delete":w?"Move":b==="new"?"Create":"Save",ze("change").onsubmit=async A=>{A.preventDefault();let C=w?f.value:h.value.trim();if(!h.hidden&&!C){ze("warning").textContent="Enter a name.";return}ze("confirm").disabled=!0;try{await Dd(n,M,b,C),S&&a===M.name&&b!=="new"&&(a=T?"":C),b==="new"&&(c=!1,a=""),ze("query").value="",u.close(),x().catch(p),w&&i(C?"Moved to "+C:"Removed from folder")}catch(E){ze("warning").textContent=E.message}finally{ze("confirm").disabled=!1}},u.showModal(),h.hidden||(h.focus(),h.select())}function y(M){let b=ec("\u2022\u2022\u2022",()=>{let S=[["Rename",()=>d(M,"rename")]];M.folder!==void 0&&S.push(["Duplicate",async()=>{try{let T=await Dd(n,M,"duplicate");ze("query").value="",x().catch(p),i("Created "+T)}catch(T){p(T)}}],["Move to folder",()=>d(M,"move")],["Export project",async()=>{try{Ku(M.name,await Vr(n,"docs",M.name))}catch(T){p(T)}}]),S.push(["Delete",()=>d(M,"delete")]),r(b,S)},"more");return b.setAttribute("aria-label","Options for "+M.name),b}function _(M){let b=bn("img");return b.alt="",b.dataset.key=M.id,M.preview&&(b.src=M.preview),b}function v(){let M=ze("query").value.trim().toLowerCase();ze("all").classList.toggle("on",!c&&!a),ze("recent").classList.toggle("on",c),ze("heading").textContent=a||(c?"Recent":"All projects"),ze("sort").hidden=c,ze("directories").replaceChildren(),ze("folderGrid").replaceChildren(),ze("folderGrid").hidden=!!(c||a||M||!o.length);let b=s.slice().sort((T,w)=>w.modified-T.modified||T.name.localeCompare(w.name));for(let T of o){let w=ec("",()=>g(T.name),a===T.name?"on":"");w.append(ze("makeFolder").querySelector("svg").cloneNode(!0),bn("span","",T.name));let A=bn("div","dir");A.append(w,y(T)),ze("directories").append(A);let C=b.filter(N=>N.folder===T.name),E=bn("article","folderTile"),R=ec("",()=>g(T.name)),P=bn("div","mosaic");for(let N=0;N<4;N++)P.append(C[N]?.count?_(C[N]):bn("span"));let B=bn("div","caption");B.append(bn("b","",T.name),bn("small","",C.length+" project"+(C.length===1?"":"s"))),R.append(P,B),E.append(R,y(T)),ze("folderGrid").append(E)}let S=b.filter(T=>(!a||T.folder===a)&&T.name.toLowerCase().includes(M));c?S=S.slice(0,12):ze("sort").value==="name"&&S.sort((T,w)=>T.name.localeCompare(w.name)),ze("total").textContent=(M?"Results":"Sketches")+" \xB7 "+S.length,ze("cards").replaceChildren(),S.length||ze("cards").append(bn("p","empty",M?"No matching sketches.":"No sketches here yet."));for(let T of S){let w=bn("article","sketch"),A=ec("",()=>e(T.name).catch(p),"openSketch");A.setAttribute("aria-label","Open "+T.name);let C=bn("div","art");T.count?C.append(_(T)):C.append(bn("span","","Blank sketch"));let E=bn("div","caption"),R=T.modified?new Date(T.modified).toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"}):"On this device";E.append(bn("b","",T.name),bn("small","",[T.folder,R].filter(Boolean).join(" \xB7 "))),A.append(C,E),w.append(A,y(T)),ze("cards").append(w)}M||ze("cards").append(ec("\uFF0B  New sketch",()=>t(),"newTile"))}return ze("abort").onclick=()=>u.close(),ze("all").onclick=()=>g(),ze("recent").onclick=()=>g("",!0),ze("newFolder").onclick=ze("makeFolder").onclick=()=>d({name:""},"new"),ze("sort").onchange=ze("query").oninput=v,ze("start").onclick=()=>t(),ze("bring").onclick=()=>ze("backup").click(),ze("learn").onclick=()=>ze("intro").showModal(),ze("workspace").onscroll=ze("directories").onscroll=()=>ze("menu").hidden=!0,{show:m,folder:()=>a}}function Px(){let n=[],e="#202e42",t="#f24930",i="#ffefcf",r="#ffb42c",{sin:s,cos:o,sqrt:a,PI:c}=Math,l=c*2;function u(d,y,_){n.push({color:d,p:_.flatMap(v=>[...v,y])})}function h(d,y,_,v){u(d,y,Array.from({length:_+1},(M,b)=>v(b/_)))}function f(d,y,_){h(d,y,44,v=>_(v*l))}let p=(d,y,_=0)=>{let v=.12+.4*Math.pow(Math.max(0,1-((d-.48)/2.86)**2),1.2)+_;return[d,.03-.06*d+v*o(y),v*s(y)]};for(let d=0;d<80;d++)h(d>=16&&d<=19||d>=61&&d<=64?t:i,.026,32,y=>p(-2.36+3.99*y,d*l/80));for(let d of[0,1.15,1.6,2.1,c,-1.15,-1.6,-2.1])h(e,.012,35,y=>p(-2.36+4*y,d,.028));for(let d=0;d<22;d++)f(t,.03,y=>p(1.13+d*.025,y,.024));for(let d of[-2.32,-1.78,1.13,1.67])f(e,.02,y=>p(d,y,.053));for(let d=0;d<17;d++)f(e,.032,y=>[1.66,-.07+d*.026*s(y),d*.026*o(y)]);function g(d,y,_,v){let M=(b,S)=>[_+S*v*(1-.12*b*b)*a(Math.max(0,1-Math.pow(b,18))),d+.1*b*b+.06*(1-S*S),y*b];for(let b=0;b<=52;b++)h(b<4?r:t,v/46,64,S=>M(S*2-1,b/26-1));for(let b of[-1,1])h(e,.022,90,S=>{let T=M(S*2-1,b);return T[1]+=.014,T});for(let b of[-.93,-.9,-.87,-.68,-.46,-.24,0,.24,.46,.68,.87,.9,.93])h(Math.abs(b)>=.87?i:"#b43128",Math.abs(b)>=.87?.052:.009,16,S=>{let T=M(b,S*2-1);return T[1]+=.018,T})}g(-.24,3.16,.33,.68),g(1.12,3.3,.52,.71),g(.15,1.18,-1.97,.41);for(let d of[-1,1]){for(let _ of[-.1,.83])u(e,.034,[[_,-.18,d*2.15],[_+.19,1.14,d*2.31]]),u(e,.032,[[_,.28,d*.29],[_+.12,1.14,d*.72]]),u(e,.009,[[_,-.18,d*2.15],[_+.12,1.14,d*.72]]),u(e,.009,[[_,-.18,d*.54],[_+.19,1.14,d*2.31]]);let y=d*.57;u(e,.042,[[-.18,-.34,d*.31],[.82,-.96,y],[1.23,-.27,d*.31]]);for(let _=1;_<=9;_++)f(_<4?r:e,.04,v=>[.82+_*.03*o(v),-.96+_*.03*s(v),y]);f(i,.018,_=>[.82+.14*o(_),-.96+.14*s(_),y+d*.04]);for(let _=0;_<3;_++)u(e,.026,[[.75+_*.095,.14,d*.526],[.71+_*.095,-.025,d*.56]])}let x=d=>[-2.08+.39*o(d)+.1*s(d),.23+.82*s(d),0];for(let d=0;d<28;d++)h(t,.024,30,y=>{let[_,v,M]=x(y*c);return[-2.08+(_+2.08)*d/27,v,M]});h(e,.024,40,d=>x(d*c));for(let d=0;d<18;d++)f(d<13?e:r,.024,y=>[-.65+.42*d/17*o(y),.449+.075*o(y),.25*d/17*s(y)]);for(let d=0;d<16;d++)h("#68c9e8",.018,24,y=>[-.31+.14*s(y*c)*d/15,.53+.26*s(y*c),.27*o(y*c)]);h(e,.02,24,d=>[-.31,.53+.26*s(d*c),.27*o(d*c)]);let m=(d,y)=>[1.86,-.07+y*o(d),y*s(d)];for(let d of[-.53,c-.53]){h(e,.078,16,y=>m(d,.1+y*1.03)),u(r,.079,[m(d,1),m(d,1.11)]);for(let y=0;y<2;y++)h("#677b8e",.009,20,_=>m(d+.2+y*.25+_*.86,1.18+y*.09))}for(let d=0;d<11;d++)f(r,.028,y=>[1.84+d*.019,-.07+.19*o(y)*a(1-d*d/101),.19*s(y)*a(1-d*d/101)]);for(let d=0;d<3;d++)h("#8fabb9",.013,22,y=>[-2.6-y*(.65+d*.28),.19+d*.14+.1*y*y,.1*d]);return n}var Ii=n=>document.getElementById(n),ju={X:new D(1,0,0),Y:new D(0,1,0),Z:new D(0,0,1)},Ud={Move:["View","X","Y","Z"],Rotate:["View","X","Y","Z","Free"],Scale:["All","X","Y","Z"]},Nd=new De;function f1(n,e){let t=new at,i=new D;for(let{p:c}of n)for(let l=0;l<c.length;l+=4)t.expandByPoint(i.fromArray(c,l));let r=e||t.getCenter(new D),s=Ci(),o=-i.copy(r).applyMatrix4(s.matrixWorldInverse).z,a=jt()*(de.flat?1:Math.max(.01,o)/de.d);return{pivot:r,unit:a,right:ju.X.clone().applyQuaternion(s.quaternion),up:ju.Y.clone().applyQuaternion(s.quaternion),normal:ju.Z.clone().applyQuaternion(s.quaternion)}}function d1({pivot:n,unit:e,right:t,up:i,normal:r},s,o,a,c,l){let u=ju[o],h=Math.abs(a)>=Math.abs(c)?a:-c,f=new De,p,g=1;if(s==="Move"){l&&!u&&(Math.abs(a)>=Math.abs(c)?c=0:a=0);let x=u?u.clone().multiplyScalar(h*e):t.multiplyScalar(a*e).addScaledVector(i,-c*e);f.makeTranslation(x),p=(u?o+" "+h.toFixed(0):a.toFixed(0)+" / "+(-c).toFixed(0))+" px"}else{if(s==="Rotate"){let x=o==="Free",m=x?i.multiplyScalar(a).addScaledVector(t,c).normalize():u||r,d=(x?Math.hypot(a,c):h)*.6;l&&(d=Math.round(d/15)*15),d&&f.makeRotationAxis(m,kt.degToRad(d)),p=d.toFixed(1)+"\xB0"}else{let x=kt.clamp(2**(h/120),.05,20);u||(g=x),f.makeScale(...["X","Y","Z"].map(m=>!u||o===m?x:1)),p=Math.round(x*100)+"%"}f.premultiply(new De().makeTranslation(n)),f.multiply(new De().makeTranslation(-n.x,-n.y,-n.z))}return{matrix:f,radius:g,label:p}}function p1(n,e,t){let i=new D;return new Map([...n].map(r=>{let s=r.p.slice();for(let a=0;a<s.length;a+=4)i.fromArray(s,a).applyMatrix4(e).toArray(s,a),s[a+3]*=t;let o={...r,p:s};return r.normal&&(o.normal=i.fromArray(r.normal).transformDirection(e).toArray()),[r,o]}))}function Lx({begin:n,finish:e,placement:t}){let i="Move",r="View",s=!1,o=null,a=Ii("transform"),c=Ii("pad"),l=Ii("readout"),u=Ii("stick");function h(){l.textContent=r==="View"&&i==="Move"||r==="Free"?"Drag in any direction":"Drag right or up to increase",u.style.transform=""}function f(){for(let m of Ii("modes").children)m.classList.toggle("on",m.dataset.mode===i);let x=Ud[i].map(m=>{let d=document.createElement("button");return d.textContent=m,d.dataset.dir=m,d.classList.toggle("on",m===r),d.onclick=()=>{r=m,f()},d});Ii("directions").replaceChildren(...x),u.replaceChildren(document.querySelector('[data-mode="'+i+'"] svg').cloneNode(!0)),Ii("snapEdit").disabled=i==="Scale",Ii("snapEdit").classList.toggle("on",s&&i!=="Scale"),h()}for(let x of Ii("modes").children)x.onclick=()=>{i=x.dataset.mode,Ud[i].includes(r)||(r=Ud[i][0]),f()};Ii("snapEdit").onclick=()=>{s=!s,f()},c.onpointerdown=x=>{if(o||x.button!==0)return;let m=t(),d=m?[]:n();!m&&!d?.size||(c.setPointerCapture(x.pointerId),o={id:x.pointerId,x:x.clientX,y:x.clientY,lines:d,target:m,frame:f1(d,m?.center)},c.classList.add("held"))};function p(x){if(x.pointerId!==o?.id)return;let m=x.clientX-o.x,d=x.clientY-o.y;!o.track&&Math.hypot(m,d)>3&&(o.track=Math.abs(m)>=Math.abs(d)?"x":"y");let y=r!=="Free"&&!(i==="Move"&&r==="View"),_=y&&o.track==="y"?0:m,v=y&&o.track==="x"?0:d,M=d1({...o.frame,right:o.frame.right.clone(),up:o.frame.up.clone()},i,r,_,v,s);l.textContent=M.label;let b=Math.min(1,24/(Math.hypot(m,d)||1));u.style.transform="translate("+m*b+"px,"+d*b+"px)",o.target?o.target.preview(M.matrix):dd(M.matrix),o.result=M}function g(){o&&(o.target?o.target.preview(Nd):dd(Nd),o=null,c.classList.remove("held"),h())}return c.onpointermove=p,c.onpointerup=x=>{if(x.pointerId!==o?.id)return;p(x);let{lines:m,result:d,track:y,target:_}=o;g(),y&&!d.matrix.equals(Nd)&&(_?_.commit(d.matrix):e(p1(m,d.matrix,d.radius)))},c.onpointercancel=c.onlostpointercapture=x=>{x.pointerId===o?.id&&g()},c.oncontextmenu=x=>x.preventDefault(),f(),{busy:()=>!!o,cancel:g,reset(){i="Move",r="View",s=!1,f()},show(x){a.hidden=!x,Ii("count").textContent=typeof x=="string"?x:x+" selected"}}}var Pt=n=>document.getElementById(n);function Dx(n,e,t,i,r){let s=Pt("amount"),o=Pt("guideTip"),a=Pt("guideType"),c=n==="Bend",l=n==="Loft",u=Nu.includes(n),h=[],f=null,p,g,x=!1,m=jt()*Math.min(innerWidth,innerHeight)*.49;function d(b,S,T,w){Pt("param").textContent=b,s.min=S,s.max=T,s.value=w}function y(){let b=Number(s.value);Pt("measure").textContent=b+(u?"":"%");try{u?(f.segments=b,t.show(f.kind),Hi(f)):l?(o.textContent=h.length+" rails \xB7 Tap strokes in order",Pt("undoRail").disabled=!h.length,_n(e.strokes,new Set(h)),f=h.length<2?null:l0(h,b/100),Hi(f)):(f=g?h0(p,g,b/100):null,Hi(f||p.sheet,p.weights))}catch(S){f=null,Hi(c?p.sheet:null,p?.weights),r(S.message)}Pt("doneGuide").disabled=!f}function _(){let b=a0(a.value,m);f&&(b.matrix=f.matrix),f=b,d("Segments",f.kind==="Cube"?1:f.kind==="Sphere"?6:3,f.kind==="Cube"?24:64,f.segments),y()}function v(b){p=u0(e.guide,Ci(),b),x=b,Pt("bendAxis").textContent=b?"Direction \xB7 Down":"Direction \xB7 Across",y()}function M(b){b&&!f||(t.cancel(),Pt("editor").classList.remove("building"),Pt("builder").hidden=Pt("guideActions").hidden=!0,s.oninput=a.onchange=Pt("bendAxis").onclick=Pt("undoRail").onclick=null,Pt("cancelGuide").onclick=Pt("doneGuide").onclick=null,i(b?f:null))}return Pt("guideTitle").textContent=u?"Primitive shape":n,Pt("undoRail").hidden=!l,Pt("bendAxis").hidden=!c,a.hidden=!u,c?(o.textContent="Trace an arc from the orange edge. Drag the slider to adjust depth.",d("Bend depth",-200,200,100),v(!1)):l?(d("Tension",0,100,65),y()):(o.textContent="Use the pad to position the guide.",a.value=n,t.reset(),_()),s.oninput=y,a.onchange=_,Pt("bendAxis").onclick=()=>{try{v(!x)}catch(b){r(b.message)}},Pt("undoRail").onclick=()=>{h.pop(),y()},Pt("cancelGuide").onclick=()=>M(!1),Pt("doneGuide").onclick=()=>M(!0),Pt("editor").classList.add("building"),Pt("builder").hidden=Pt("guideActions").hidden=!1,{solid:u,isLoft:l,isBend:c,cancel:()=>M(!1),placement(){return!u||!f?null:{center:I0(),preview:P0,commit:b=>{f.matrix=new De().fromArray(f.matrix).premultiply(b).toArray(),y()}}},trace(b){if(b.length<3){r("Trace a longer arc.");return}g=b,y()},add(b){for(let S of b)if(!h.includes(S)){if(h.length>=32){r("A loft can use up to 32 rails.");break}h.push(S)}y()}}}var Se=n=>document.getElementById(n),Fd=(n,e,t)=>Math.max(e,Math.min(t,n)),m1={Front:[0,0],Back:[Math.PI,0],Left:[-Math.PI/2,0],Right:[Math.PI/2,0],Top:[0,Math.PI/2-1e-4],Bottom:[0,-Math.PI/2+1e-4]},Qu=n=>Fd(Ro(n),10,500);function Ux({state:n,store:e,save:t,toast:i,prepare:r}){let s=Se("cameraPanel"),o=Se("shotList"),a=Se("timeline"),c=-1,l=0,u="Orbit",h=!1,f=!1,p=0,g=1,x=0,m=new Set,d=new WeakMap,y=()=>n().doc?.shots||[],_=()=>!s.hidden;function v(){if(!_())return;let{yaw:z,pitch:ee,d:fe,flat:me,pin:re}=de,G=Math.round(Qu(de));Se("perspective").classList.toggle("on",!me),Se("ortho").classList.toggle("on",me),Se("focalSlider").value=G,document.activeElement!==Se("focalNumber")&&(Se("focalNumber").value=G);for(let K of Se("lenses").children)K.classList.toggle("on",!me&&+K.textContent===G);for(let K of Se("cameraTools").children)K.classList.toggle("on",!h&&u===K.textContent);Se("pinCam").textContent=h?"Cancel":re?"Unpin":"Pick pivot",Se("pinCam").classList.toggle("on",h||!!re),Se("pinHint").textContent=h?"Tap a stroke or floor point on the canvas.":re?"Orbit is pinned. Hide the marker with Pivot below.":"Hold one finger on a stroke or the floor to pin the orbit center.";let H=Se("camStats");H.hidden=!Se("showStats").checked;let $=K=>Math.round(K*180/Math.PI);H.textContent="XYZ  "+Ci().position.toArray().map(K=>K.toFixed(2)).join("  ")+`
Yaw `+$(z)+"\xB0   Pitch "+$(ee)+`\xB0
Distance `+fe.toFixed(2)+"   "+(me?"Ortho":G+" mm")}b0(v);function M(z=!1){f&&(f=!1,cancelAnimationFrame(p),Se("playShots").textContent="Play",z&&t())}function b(){_()&&(M(!0),h=!1,x++,s.hidden=Se("thirds").hidden=Se("camStats").hidden=!0,Se("editor").classList.remove("cameraMode"),o.replaceChildren(),m.clear())}function S(z){M(!0),h=!1,Se("navTab").classList.toggle("on",!z),Se("shotTab").classList.toggle("on",z),Se("navigation").hidden=z,Se("shots").hidden=!z,z?X():x++,v()}Se("openCamera").onclick=()=>{d=new WeakMap,r(),s.hidden=!1,Se("editor").classList.add("cameraMode"),Se("thirds").hidden=!Se("showThirds").checked,S(!1)},Se("closeCamera").onclick=b,Se("navTab").onclick=()=>S(!1),Se("shotTab").onclick=()=>S(!0),Se("showPivot").onchange=Fn,Se("showThirds").onchange=()=>{Se("thirds").hidden=!Se("showThirds").checked},Se("showStats").onchange=v;function T(){M(),Ya(n().name==="Cloud Racer"),t()}function w(z){M(),de.focal=Fd(Math.round(z),10,500),de.flat=!1,Fn()}function A(z=!de.flat){M(),de.flat=z,Fn(),t()}Se("perspective").onclick=()=>A(!1),Se("ortho").onclick=()=>A(!0),Se("focalSlider").oninput=z=>w(+z.target.value),Se("focalSlider").onchange=t,Se("focalNumber").onchange=z=>{w(+z.target.value),z.target.value=de.focal,t()},Se("focalNumber").onkeydown=z=>{z.key==="Enter"&&z.target.blur()};for(let z of Se("lenses").children)z.onclick=()=>{w(+z.textContent),t()};for(let z of Se("cameraTools").children)z.onclick=()=>{u=z.textContent,h=!1,v()};for(let z of Se("cardinal").children)z.onclick=()=>{let[ee,fe]=m1[z.textContent];Object.assign(de,{yaw:ee,pitch:fe,flat:!0}),de.pin&&de.target.fromArray(de.pin),Fn(),t()};Se("resetCam").onclick=T,Se("frameInk").onclick=()=>{let{ink:z,selected:ee}=n();C0(ee.size?[...ee]:z)?t():i("No visible strokes to frame")};function C(){delete de.pin,Fn(),t(),i("Pivot released")}Se("pinCam").onclick=()=>{if(de.pin)return C();h=!h,v()};function E(z,ee){let fe=E0(n().ink,z,ee),me=h;h=!1,fe?(de.pin=fe.toArray(),de.target.copy(fe),Fn(),t(),i("Pivot pinned")):me?(v(),i("No ink or floor here")):de.pin?C():(T(),i("View reset"))}function R(){return m.size?[...m].sort((z,ee)=>z-ee):c<0?[]:[c]}function P(){let z=y().length,ee=R();for(let[fe,me]of[...o.children].entries())me.classList.toggle("activeShot",fe===c),me.firstChild.checked=m.has(fe);Se("shotUp").disabled=!ee.length||ee[0]===0,Se("shotDown").disabled=!ee.length||ee.at(-1)===z-1,Se("renameShot").disabled=ee.length!==1,Se("deleteShot").disabled=!ee.length,Se("updateShot").disabled=c<0||m.size>0,Se("addShot").disabled=z>=64,Se("playShots").disabled=a.disabled=z<2,Se("prevShot").disabled=l<=0,Se("nextShot").disabled=l>=z-1,a.max=Math.max(1,z-1),a.value=l}function B(z){M(),y()[z]&&(m.clear(),c=z,l=z,Ms(y()[z].camera),P(),t(),o.children[z]?.scrollIntoView({block:"nearest"}))}function N(z){M(!0),m.delete(z)||m.add(z),P()}async function X(){let z=++x,ee=y(),fe=n().doc;o.replaceChildren(),ee.length||(o.textContent="Frame the drawing, then save your first view.");for(let[re,G]of ee.entries()){let H=document.createElement("div"),$=document.createElement("input"),K=document.createElement("button"),oe=new Image,Ue=document.createElement("span"),it=document.createElement("small");$.type="checkbox",$.setAttribute("aria-label","Mark "+G.name),$.onchange=()=>N(re);let F=d.get(G.camera);F&&(oe.src=F),oe.alt="",Ue.textContent=G.name,it.textContent=G.camera.flat?"Ortho":Math.round(Qu(G.camera))+" mm",K.append(oe,Ue,it),K.title=G.name,K.setAttribute("aria-label","Recall "+G.name);let We,Re;K.onpointerdown=()=>{Re=!1,We=setTimeout(()=>{Re=!0,N(re)},480)},K.oncontextmenu=be=>be.preventDefault(),K.onpointercancel=K.onpointerup=K.onpointerleave=()=>clearTimeout(We),K.onclick=()=>{Re||(m.size?N(re):B(re)),Re=!1},H.append($,K),o.append(H)}P(),o.children[c]?.scrollIntoView({block:"nearest"});let me=innerWidth/innerHeight;for(let[re,G]of ee.entries())if(!d.has(G.camera)){if(await new Promise(requestAnimationFrame),z!==x)return;try{let H=await Wu({...fe,camera:G.camera},Math.round(160*Math.min(1,me)),Math.round(160/Math.max(1,me)));if(z!==x)return;d.set(G.camera,H),o.children[re].querySelector("img").src=H}catch{z===x&&(o.children[re].querySelector("img").alt="View")}}}function k(z,ee){M(),m.clear(),c=ee,l=Math.max(0,ee),e(z),X()}Se("addShot").onclick=()=>{let z=y().slice(),ee=c<0?z.length:c+1,fe=1;for(;z.some(me=>me.name==="View "+fe);)fe++;z.splice(ee,0,{name:"View "+fe,camera:Vi()}),k(z,ee)},Se("updateShot").onclick=()=>{let z=y().slice();confirm("Replace the camera in "+z[c].name+"?")&&(z[c]={...z[c],camera:Vi()},k(z,c))},Se("renameShot").onclick=()=>{let z=R()[0],ee=y().slice(),fe=prompt("View name",ee[z].name)?.trim().slice(0,64);fe&&(ee[z]={...ee[z],name:fe},k(ee,c))},Se("deleteShot").onclick=()=>{let z=R();if(!confirm("Delete "+z.length+" saved view(s)?"))return;let ee=y(),fe=ee.filter((me,re)=>!z.includes(re));k(fe,fe.indexOf(ee[c]))};function J(z){let ee=y().slice(),fe=ee[c],me=R(),re=m.size;for(let G of z>0?me.reverse():me)ee.splice(G+z,0,ee.splice(G,1)[0]);if(k(ee,ee.indexOf(fe)),re){for(let G of me)m.add(G+z);P()}}Se("shotUp").onclick=()=>J(-1),Se("shotDown").onclick=()=>J(1),Se("prevShot").onclick=()=>B(Math.ceil(l)-1),Se("nextShot").onclick=()=>B(Math.floor(l)+1);function ne(z){let ee=y(),fe=Math.floor(z),me=ee[fe].camera,re=ee[fe+1]?.camera,G=z-fe,H=G*G*(3-2*G),$=(K,oe)=>K+(oe-K)*H;if(l=z,!re||G===0)Ms(me);else{let K=re.yaw-me.yaw;Ms({yaw:me.yaw+Math.atan2(Math.sin(K),Math.cos(K))*H,pitch:$(me.pitch,re.pitch),d:Math.exp($(Math.log(me.d),Math.log(re.d))),target:me.target.map((oe,Ue)=>$(oe,re.target[Ue])),focal:$(Qu(me),Qu(re)),flat:H<.5?me.flat:re.flat})}c=Math.round(l),P()}return a.oninput=()=>{M(),ne(+a.value)},a.onchange=t,Se("playShots").onclick=()=>{if(f)return M(!0);m.clear();let z=y().length-1;l>=z&&ne(0),f=!0,g=1,Se("playShots").textContent="Pause";let ee=performance.now();function fe(me){if(!f)return;let re=Fd(me-ee,0,100);ee=me;let G=l+g*re*Number(Se("shotSpeed").value)/1800;if(G>=z||G<0){let H=Se("repeatShots").value;if(H==="Once"){ne(G<0?0:z),M(!0);return}H==="Swing"?(g*=-1,G=G>=z?2*z-G:-G):(g=1,G=G>=z?G-z:0)}ne(G),p=requestAnimationFrame(fe)}p=requestAnimationFrame(fe)},{open:_,close:b,reset:T,lens:w,projection:A,pin:E,pause:M,resetProject(){b(),l=0,c=-1,u="Orbit"},get mode(){return h?"Pivot":u},get picking(){return h}}}var nc,xr,Ce=null,se=n=>document.getElementById(n),Pi=se("stage"),si=se("menu"),$n="pen",eh=!1,gr,ae,Gr=[],Do=[],Nx,Rn,kd=0,Te=null,qt=new Map,ct=null,pr=null,kx=0,yt=new Set,yi=yx({pen:()=>Ft("pen"),toast:Le,persist(n,e){ae={...ae,activeBrush:n,presets:e},Jn()}}),mr=()=>$n==="select"||$n==="subtract",un=[],On=()=>ae?.models?.find(n=>n.mode==="trace")||ae?.images?.find(n=>n.mode==="trace"),zd=n=>n.map(e=>e.mode==="trace"?{...e,mode:"view"}:e),zx=lx(sh,n=>yi.color(n),Le),Vd=mx({state:()=>({doc:ae,item:xr}),toast:Le,store(n,e){ae={...ae,environment:n},e&&Jn()}}),Sn=xx({environment:Vd,modelAction:Xd,imageAction:sh,state:()=>({doc:ae,selected:yt}),toast:Le,edit:Yt,activate(n){ae={...ae,...n},yr(),Jn()},pick(n){Ft("select"),Wr(new Set(n))},saveGuide:Yx,useGuide:n=>{if(On())return Wd();Yt({guide:n}),Ft("pen")},hideBrush:()=>yi.hide()}),sn=px(Le,()=>{Sn.close(),yi.hide()},L0),hn=Ux({state:()=>({doc:ae,name:gr,ink:un,selected:yt}),save:Jn,toast:Le,store(n){ae={...ae,shots:n},Jn()},prepare(){Sn.close(),sn.hide(),yi.hide(),oi.hidden=!0,Le("")}});for(let n of["openStage","brushes","size","alpha"])se(n).addEventListener("click",sn.hide);se("reflect").onclick=()=>{let n=Cd(yt,sn.mask);if(!n.length)return Le("Selection lies on the mirror plane");Yt({strokes:ae.strokes.concat(n)},new Set(n))};var Yi=Lx({placement:()=>Ce?.placement?.(),begin:()=>!Te&&!ct&&mr()?Ce?.liquid?Ce.selection():yt:null,finish:n=>Ce?.liquid?Ce.transformed(n):Yt({strokes:ae.strokes.map(e=>n.get(e)||e)},new Set(n.values()))});function rc(n=yt){let e=mr();se("selection").hidden=!e,se("guideTools").hidden=$n!=="guide",se("bend").disabled=!ae?.guide,se("surface").hidden=e,se("close").hidden=e||!ae?.guide&&!On(),se("polarity").textContent=$n==="subtract"?"Deselect":"Select",se("select").classList.toggle("on",e),se("editor").classList.toggle("selecting",e);for(let t of["clearPick","duplicate","removePick","reflect","liquify","restyle"])se(t).disabled=!n.size;Yi.show(e?n.size:0)}function Wr(n){yt=n,Sn.refresh(),_n(un,yt),rc()}se("restyle").onclick=()=>{!yt.size||Ce||Te||ct||(Sn.close(),sn.hide(),yi.hide(),Le(""),Ce=F0({selected:yt,ink:un,presets:ae.presets,exit(n,e){Ce=null,n.size?(Yt({strokes:ae.strokes.map(t=>n.get(t)||t)},e),Le("Style applied \xB7 Tap Clear to see true colors")):Wr(e)}}))};se("liquify").onclick=()=>{if(!yt.size||Ce||Te||ct)return;Sn.close(),sn.hide(),Le("");let n=ae.strokes.reduce((e,t)=>e+t.p.length/4,0);Ce=O0({selected:yt,ink:un,total:n,controls:Yi,exit(e,t){Ce=null,t&&(yt=new Set,Ft("pen")),e?Yt({strokes:ae.strokes.map(i=>e.get(i)||i)}):yr()}})};se("pickAll").onclick=()=>Wr(new Set(un));se("clearPick").onclick=()=>Wr(new Set);se("duplicate").onclick=()=>{if(!yt.size)return;let n=ae.strokes.filter(e=>yt.has(e)).map(e=>({...e,p:e.p.slice()}));Yt({strokes:ae.strokes.concat(n)},new Set(n)),Le(n.length+" copied in place \xB7 Drag Move to separate",2e3)};se("removePick").onclick=()=>{yt.size&&Yt({strokes:ae.strokes.filter(n=>!yt.has(n))})};function Le(n,e=2400){clearTimeout(Nx),se("toast").hidden=!n,se("toast").textContent=n,e&&(Nx=setTimeout(()=>Le("",0),e))}async function Jn(){let n=++kd;if(se("saved").textContent="Saving\u2026",!Rn)return se("saved").textContent="Session only",!1;try{return await Mx(Rn,xr,{...ae,camera:Vi()}),n===kd&&(se("saved").textContent="Saved locally"),!0}catch(e){return se("saved").textContent="Save failed",Le(e.message+" Export a backup.",5e3),!1}}function yr(){if(un=ys(ae),yt.size){let n=new Set(un);yt=new Set([...yt].filter(e=>n.has(e)))}Sn.refresh(),_n(un,yt),Hi(On()?null:ae.guide),Wa(ae.models),Ga(ae.images),zx(ae.images),se("surface").lastChild.textContent=On()?.mesh?"Tracing model":On()?"Tracing image":ae.guide?ae.guide.kind+" guide":"Add guide",se("close").hidden=!ae.guide,se("undo").disabled=!Gr.length,se("redo").disabled=!Do.length,rc()}function Yt(n,e=new Set){Gr.push({doc:ae,selected:yt}),Gr.length>60&&Gr.shift(),yt=e,Do=[],ae={...ae,...n},yr(),Jn()}function Vx(n,e){if(!n.length||Te||Ce)return;e.push({doc:ae,selected:yt}),Sn.clear();let t=n.pop(),i=ae.shots,r=ae.environment;ae=ae.activeBrush?{...t.doc,activeBrush:ae.activeBrush,...ae.presets?{presets:ae.presets}:{}}:t.doc,i&&(ae={...ae,shots:i}),r&&(ae={...ae,environment:r}),yt=mr()?t.selected:new Set,yr(),Jn()}async function g1(n){let[e,t]=await Promise.all([Vr(Rn,"library",n),Vr(Rn,"docs",n)]);if(!e||!t)throw Error("Project unavailable. Refresh the library.");ih(e,t)}function ih(n,e){hn.resetProject(),Hr=pr=null,sc(),kd++,yt=new Set,xr=n,gr=n.name,Gr=[],Do=[],Sn.close(),sn.reset(),ae=s0(e),yi.init(e),se("library").hidden=!0,se("editor").hidden=!1,qa(e.environment),Ms(e.camera),se("name").textContent=gr,Ft("pen"),yr(),se("saved").textContent=Rn?"Saved locally":"Session only",Rn&&localStorage.setItem("arcline-active",gr),Le(gr==="Cloud Racer"?"Drag to orbit \xB7 Pinch to zoom":"Draw with your pen \xB7 One finger orbits",3e3)}async function Hx(){!Rn||Te||await Jn()&&(Sn.close(),un=[],ae=null,gr=null,Gr=[],Do=[],yt=new Set,qa(),_n([]),Hi(null),Ga(),Wa(),zx(),nc.show())}se("backHome").onclick=Hx;function Lo(n,e){let t=(typeof n=="string"?se(n):n).getBoundingClientRect();si.replaceChildren();for(let[i,r]of e){let s=document.createElement("button");s.textContent=i,s.classList.toggle("danger",i==="Delete"),s.onclick=()=>{si.hidden=!0,r()},si.append(s)}si.hidden=!1,si.style.left=Math.max(6,Math.min(innerWidth-si.offsetWidth-6,t.left))+"px",si.style.top=Math.max(4,Math.min(innerHeight-si.offsetHeight-4,t.top<innerHeight/2?t.bottom+10:t.top-si.offsetHeight-10))+"px",si.scrollTop=0}document.addEventListener("pointerdown",n=>{if(Yi.busy()||Te&&n.target!==Pi){n.preventDefault(),n.stopPropagation();return}si.contains(n.target)||(si.hidden=!0)},!0);se("files").onclick=()=>Lo("files",[["Project library",Hx],["\uFF0B New sketch",Hd],["Export image",()=>ax(ae,gr,Le)],["Export 3D model",()=>cx(ae,gr,Le)],["Export project",x1],["Import project",()=>se("backup").click()]]);function x1(){try{Ku(gr,{...ae,camera:Vi()}),Le("Download requested \xB7 Check Downloads for your .arcline.json file")}catch(n){Le(n.message,5e3)}}se("backup").onchange=async n=>{let e=n.target.files[0];if(n.target.value="",!!e){if(!Rn){Le("Device storage unavailable. Enable storage to import.",5e3);return}try{let{name:t,data:i}=await Rx(e),r=await Ld(Rn,t,i,nc.folder());ih(r,i),Le("Imported as "+r.name,3500)}catch(t){Le(t.message,5e3)}}};async function Hd(){try{let n="Sketch "+new Date().toLocaleTimeString("en-GB"),e=Vi();Ya();let t={strokes:[],guide:qu("Plane"),camera:Vi()};Ms(e);let i=Rn?await Ld(Rn,n,t,nc.folder()):{name:n};ih(i,t)}catch(n){Le(n.message,5e3)}}se("add").onclick=Hd;se("undo").onclick=()=>Ce?.liquid?Ce.step(!1):Vx(Gr,Do);se("redo").onclick=()=>Ce?.liquid?Ce.step(!0):Vx(Do,Gr);var oi=se("eraseCursor"),qi=se("eraseSize"),Xi=!1;try{let n=Number(localStorage.getItem("arcline-eraser"));n>=2&&n<=160&&(qi.value=n)}catch{}function Gd(n,e){oi.style.left=n+"px",oi.style.top=e+"px",oi.hidden=!1}function rh(){let n=$n==="erase";oi.hidden=!0,oi.style.width=oi.style.height=qi.value+"px",oi.classList.toggle("whole",Xi),se("editor").classList.toggle("erasing",n),se("eraseTools").hidden=!n,se("eraseValue").textContent=qi.value+" px",se("erase").lastChild.textContent=n&&Xi?"Vacuum":"Erase",se("eraseTip").textContent=Xi?"Remove entire strokes on contact.":"Cut through the center of a stroke.";for(let e of["partial","vacuum"]){let t=e==="vacuum"===Xi;se(e).classList.toggle("on",t),se(e).setAttribute("aria-pressed",String(t))}}qi.oninput=()=>{rh(),Gd(innerWidth/2,innerHeight/2);try{localStorage.setItem("arcline-eraser",qi.value)}catch{}};qi.onchange=qi.onpointerup=qi.onblur=()=>{oi.hidden=!0};se("partial").onclick=()=>{Xi=!1,rh()};se("vacuum").onclick=()=>{Xi=!0,rh()};Pi.onpointerleave=()=>{oi.hidden=!0,Ce?.hide?.()};function Ft(n){if(n==="guide"&&On())return Wd();if(Sn.clear(),!Ce){n!=="pen"&&yi.hide(),se("inject").classList.toggle("on",n==="inject"),!["select","subtract"].includes(n)&&yt.size&&Wr(new Set),$n=n;for(let e of["pen","guide","erase"])se(e).classList.toggle("on",e===n);rc(),n==="erase"?sn.hide():Xi=!1,rh(),Pi.style.cursor=n==="erase"?"none":"crosshair",n==="guide"?Le("Trace a profile to make a curved sheet",0):Le("")}}for(let n of["pen","erase","guide"])se(n).onclick=()=>{n==="pen"&&$n==="pen"?sn.toggleCorrection():(n==="erase"&&(Xi=$n==="erase"&&!Xi),Ft(n))};se("select").onclick=()=>{Ft($n==="select"?"subtract":"select"),Le($n==="select"?"Sweep across strokes to add \xB7 Tap Select again to subtract":"Sweep across strokes to remove",1900)};function Wd(){Le("Tap \xD7 to stop tracing before making a guide.")}function Gx(n,e){return Qg(n,de.target,jt(),e)}function th(n,e){let t=e.mode==="trace"?zd(ae.models||[]):(ae.models||[]).slice();t[n]=e,Yt({models:t,...e.mode==="trace"&&ae.images?{images:zd(ae.images)}:{}})}function Wx(n,e){Sn.close(),sn.hide(),yi.hide(),Ft("pen"),Hi(null),Ce=rd(e,n,ae.models||[],Yi,Wa,Gx,t=>{Ce=null,t?(th(n,t),Le("Trace the model with your pen \xB7 Orbit to reach other faces")):yr()},Le)}function Xd(n,e,t){if(Ce||Te||!ae)return;let i=ae.models||[],r=i[e];if(n==="import"){if(i.length>=Pu)return Le("Up to four models per sketch.");se("meshFile").click();return}if(r){if(n==="place")return Wx(e,r);if(n==="preview")return Wa(i.map((s,o)=>e===o?{...s,opacity:t}:s));if(n==="delete"){confirm("Remove "+r.name+"? Traced strokes will stay.")&&Yt({models:i.filter((s,o)=>e!==o)});return}if(n==="rename"){let s=prompt("Model name",r.name)?.trim().slice(0,80);s&&th(e,{...r,name:s});return}if(n==="opacity")return th(e,{...r,opacity:t});Ft("pen"),th(e,{...r,mode:n}),n==="trace"&&Sn.close()}}se("meshFile").onchange=async n=>{let e=n.target.files[0],t=xr,i=ae?.models,r=i||[];if(n.target.value="",!(!e||!ae))try{Le("Preparing mesh\u2026",0);let s=await jg(e,id-r.reduce((o,a)=>o+a.mesh.faces,0));if(t!==xr||!ae)return;if(Ce||Te||r.length>=Pu||ae.models!==i)return Le("Finish the current action and try importing again.");Wx(r.length,{...s,matrix:Gx(s)})}catch(s){Le(s.message,4500)}};function qd(n){return e0(n,Ci(),de.target,jt())}function nh(n,e){let t=(ae.images||[]).map(i=>i.mode===e.mode&&["trace","board"].includes(e.mode)?{...i,mode:"view"}:i);t[n]=e,Yt({images:t,...e.mode==="trace"&&ae.models?{models:zd(ae.models)}:{}})}function Xx(n,e){Sn.close(),sn.hide(),yi.hide(),Ft("pen"),Hi(null),Ce=rd(e,n,ae.images||[],Yi,Ga,qd,t=>{Ce=null,t?(nh(n,t),Le(t.mode==="board"?"Drag the board handle to move \xB7 Pinch to zoom":"Trace inside the blue border \xB7 \xD7 stops tracing")):yr()})}function sh(n,e,t){if(Ce||Te||!ae)return;let i=ae.images||[],r=i[e];if(n==="import"){if(i.length>=2)return Le("Two images per sketch \xB7 Remove a reference to add another");se("photoFile").click();return}if(r){if(n==="place"){Xx(e,{...r,mode:"trace",matrix:r.mode==="board"?qd(r):r.matrix});return}if(n==="preview"){r.mode==="board"?se("boardPhoto").style.opacity=t/100:Ga(i.map((s,o)=>e===o?{...s,opacity:t}:s));return}if(n==="delete"){confirm("Remove "+r.name+"? Traced strokes will stay.")&&Yt({images:i.filter((s,o)=>e!==o)});return}if(n==="rename"){let s=prompt("Image name",r.name)?.trim().slice(0,80);s&&nh(e,{...r,name:s});return}if(n==="opacity"){nh(e,{...r,opacity:t});return}Ft("pen"),nh(e,{...r,mode:n}),(n==="trace"||n==="board")&&Sn.close()}}se("photoFile").onchange=async n=>{let e=n.target.files[0],t=xr;if(n.target.value="",!!e)try{Le("Preparing reference\u2026",0);let i=await Du(e);if(!ae||t!==xr)return;let r=ae.images?.length||0;if(Ce||Te||r>=2)return Le("Finish the current action and try importing again.");Xx(r,{...i,matrix:qd(i)})}catch(i){Le(i.message,4500)}};function ic(n){if(!(Ce||Te)){if(On())return Wd();if(n==="Bend"&&!ae.guide){Le("Add a guide before bending.");return}if(n==="Loft"&&un.length<2){Le("Draw at least two strokes before lofting.");return}sn.hide(),Sn.close(),Ft("guide"),Le("");try{Ce=Dx(n,{...ae,strokes:un},Yi,e=>{Ce=null,Ft("pen"),e?Yt({guide:e}):yr()},Le)}catch(e){Ft("pen"),yr(),Le(e.message)}}}var qx=Nu.map(n=>[n,()=>ic(n)]);function Yx(){let n=ae.surfaces||[];if(n.length>=12){Le("Remove a saved guide first. Each sketch holds 12.");return}Yt({surfaces:[...n,ae.guide],guide:null}),Ft("pen"),Le("Guide saved \xB7 Find it under Add guide")}function y1(){Lo("surface",ae.surfaces.map((n,e)=>[String(e+1)+" \xB7 "+n.kind,()=>{Lo("surface",[["Use "+n.kind+" guide",()=>{Yt({guide:n}),Ft("pen")}],["Remove saved guide",()=>{Yt({surfaces:ae.surfaces.filter((t,i)=>i!==e)}),Le("Removed \xB7 Undo to restore")}]])}]))}se("bend").onclick=()=>ic("Bend");se("loft").onclick=()=>ic("Loft");se("shapes").onclick=()=>Lo("shapes",qx);se("surface").onclick=()=>On()?Sn.resources():Lo("surface",[["Import image",()=>sh("import")],["Import model",()=>Xd("import")],...ae.guide?[["Save guide",Yx]]:[],...ae.surfaces?.length?[["Saved guides ("+ae.surfaces.length+")",y1]]:[],["View-facing plane",()=>v1("Plane")],["Draw a curved guide",()=>Ft("guide")],["Bend",()=>ic("Bend")],["Loft",()=>ic("Loft")],...qx,["Free ink at view depth",Zx]]);function v1(n){Yt({guide:qu(n)}),Ft("pen")}function Zx(){ae.guide&&Yt({guide:null}),Ft("pen"),Le("Free ink \xB7 strokes land at orbit depth")}se("close").onclick=()=>On()?.mesh?Xd("view",ae.models.indexOf(On())):On()?sh("view",ae.images.indexOf(On())):Zx();se("home").onclick=hn.reset;se("axis").onclick=()=>{pd(),Jn()};se("grid").onclick=Vd.grid;se("grid").classList.add("on");se("projection").onclick=()=>hn.projection();se("finger").onclick=()=>{se("finger").classList.toggle("on",eh=!eh),Le(eh?"Finger ink on \xB7 Two fingers pan and zoom":"One finger orbits")};se("inject").onclick=()=>{let n=$n!=="inject";Ft(n?"inject":"pen"),n&&Le("Touch a stroke to sample its brush",0)};se("info").onclick=()=>se("intro").showModal();se("dismiss").onclick=()=>se("intro").close();function sc(){Yi.cancel(),Ce?.abort?.(),oi.hidden=!0,Te=null,ct=null,qt.clear(),Ce?.liquid||zi([]),ae&&!Ce&&(_n(un,yt),rc())}function Yd(n){let e=n.clientX,t=n.clientY,i=Te;if(i.liquid){Ce.move(e,t);return}if(i.inject){i.source=i.inject(e,t)||i.source;return}if(i.rails){let s=i.prev||{x:e,y:t},o=Math.max(1,Math.ceil(Math.hypot(e-s.x,t-s.y)/6));for(let a=1;a<=o;a++){let c=i.rails(s.x+(e-s.x)*a/o,s.y+(t-s.y)*a/o);c&&i.hits.add(c)}i.prev={x:e,y:t};return}if(i.pick){let s=i.prev?Math.max(1,Math.ceil(Math.hypot(e-i.prev.x,t-i.prev.y)/6)):1;for(let o=1;o<=s;o++){let a=i.pick(e+((i.prev?.x??e)-e)*(1-o/s),t+((i.prev?.y??t)-t)*(1-o/s));a&&i.working.has(a)!==(i.tool==="select")&&(i.tool==="select"?i.working.add(a):i.working.delete(a),i.dirty=!0)}i.prev={x:e,y:t};return}if(i.erase){Gd(e,t),i.erase.sweep(e,t)&&(i.dirty=!0);return}let r={x:e,y:t,pressure:n.pointerType==="pen"?n.pressure:0};sn.correct&&(dx(i,r,s=>{Te===i&&(Le(s==="Circle"?"Drag for radius":s==="Line"?"Move the endpoint":"Drag to bend the arc"),Jd())}),i.lock)||(i.filtered=Ju(i.filtered,i.raw,r,sn.smooth),i.raw=r,Zd(i,i.filtered))}function Zd(n,e){if(n.tool==="pen"&&On()?.mesh){let t=n.screen;if(n.screen=e,t){let i=Math.ceil(Math.hypot(e.x-t.x,e.y-t.y)/2);for(let r=1;r<i;r++){let s=r/i;Bd(n,{x:t.x+(e.x-t.x)*s,y:t.y+(e.y-t.y)*s,pressure:t.pressure+(e.pressure-t.pressure)*s},!0)}}Bd(n,e,!0)}else Bd(n,e,!1)}function Bd(n,{x:e,y:t,pressure:i},r){let s=n.tool==="guide"?Ha(e,t):Xu(e,t);if(!s){n.last=null;return}let o=jt();n.last&&n.last.distanceTo(s)<o*(n.tool==="guide"?4:1.15)||((!n.last||n.tool!=="guide"&&n.last.distanceTo(s)>o*(r?10:100))&&(n.part=n.tool==="guide"?{color:"#1595bf",p:[]}:uc(yi.get(),Ci().getWorldDirection(s.clone()).negate().toArray()),n.lines.push(n.part)),n.last=s,n.tool==="guide"?n.part.p.push(...s.toArray(),o*1.5):hc(n.part,s.toArray(),o,i))}function Jx(n){let e=fx(n.path,n.lock,n.tip);if(!e)return;let t={tool:n.tool,lines:[]};for(let i of e)Zd(t,i);return t.lines}function $x(n){return sn.mask?n.concat(Cd(n,sn.mask)):n}var Od=!1;function Jd(){Od||(Od=!0,requestAnimationFrame(()=>{Od=!1,_1()}))}function _1(){if(Te){if(Te.liquid){Ce.preview();return}if(Te.pick){Te.dirty&&(x0(un,Te.working),rc(Te.working),Te.dirty=!1);return}if(Te.erase)Te.dirty&&(_n(Te.erase.result(un)),Te.dirty=!1);else{let n=(Te.lock?Jx(Te):Te.lines).filter(e=>e.p.length>=8);zi(Te.tool==="pen"?$x(n):n)}}}function M1(){let n=Te;if(Te=null,n.liquid){Ce.finish();return}if(zi([]),clearTimeout(n.timer),n.raw&&sn.smooth&&!n.lock&&Zd(n,n.raw),n.path&&(n.lines=Jx(n)??n.lines),n.inject){n.source?yi.sample(n.source):Le("No stroke found \xB7 Tap ink or cancel with the pipette");return}if(n.rails){Ce.add(n.hits);return}if(n.pick){Wr(n.working);return}if(n.erase){oi.hidden=!0,n.erase.changed&&Yt({strokes:n.erase.result(ae.strokes)});return}if(n.tool==="guide"){let e=n.lines[0]?.p||[],t=[];for(let s=0;s<e.length;s+=4)t.push(e.slice(s,s+3));if(Ce?.isBend){Ce.trace(t);return}if(t.length<2){Le("Trace a longer profile");return}Yt({guide:qu("Curve",t)}),Ft("pen");let i=t[0],r=t.at(-1);md(-105,Math.abs(i[1]-r[1])<.45?85:35),Jn(),Le("Guide ready \xB7 Draw on the blue sheet");return}if(!n.lines.length){Le(On()?.mesh?"Draw on a model face":On()?"Trace inside the image border":"Outside the guide \xB7 Draw on the blue area");return}for(let{p:e,flow:t}of n.lines)e.length===4&&(e.push(e[0]+e[3]*.1,e[1],e[2],e[3]),t&&t.push(t[0]));for(let e of n.lines)e.group=ae.activeGroup;Yt({strokes:ae.strokes.concat($x(n.lines))})}function Kx(){let[n,e]=qt.values();return{x:(n.x+e.x)/2,y:(n.y+e.y)/2,len:Math.max(1,Math.hypot(n.x-e.x,n.y-e.y))}}var Hr=null,Fx;function jx(){let n=0,e=0;for(let t of qt.values())n+=t.x,e+=t.y;return{x:n/qt.size,y:e/qt.size}}function Bx(n,e,t,i){let r=ct={x:n,y:e,id:t,tx:n,ty:e,lens:Ro(),mode:hn.open()?hn.mode:"Orbit",start:i?performance.now():void 0};i&&!Ce&&r.mode==="Orbit"&&setTimeout(()=>{ct!==r||r.moved||qt.size!==1||(r.held=!0,pr=null,hn.pin(n,e))},520)}Pi.oncontextmenu=n=>n.preventDefault();Pi.onpointerdown=n=>{let e=n.clientX,t=n.clientY,i=n.pointerId;if(!(!Te&&!ct&&Vd.sample(e,t))){if(hn.pause(!0),Pi.setPointerCapture(i),n.pointerType==="touch"){if(Te?.type==="pen"||performance.now()<kx)return;if(oi.hidden=!0,Ce?.hide?.(),qt.set(i,{x:e,y:t}),qt.size>=2){Te?.type==="touch"&&(Te.liquid?Ce.abort():(zi([]),Ce||Wr(yt)),Te=null),ct?.blocked||ct?.triple?ct={blocked:!0}:qt.size===3&&!Ce?ct={triple:!0,start:performance.now(),...jx(),lens:Ro()}:ct=qt.size===2?{pair:Kx()}:{blocked:!0},pr=null;return}if(!eh||Ce?.solid||Ce?.styling||hn.open())return Bx(e,t,i,!0)}else if(n.pointerType==="pen")(Te||ct)&&sc(),qt.clear();else if(n.button!==0||n.shiftKey){ct={x:e,y:t,id:i,pan:n.button===1};return}if(!Te){if(hn.open()||Ce?.styling)return Bx(e,t,i,!1);if(Ce?.solid){ct={x:e,y:t,id:i};return}if(Ce?.liquid){Te={type:n.pointerType,id:i,liquid:!0},Ce.begin(e,t);return}if(Te={type:n.pointerType,id:i,tool:!Ce&&n.button===5?"erase":$n,lines:[]},Te.tool==="erase"&&(Te.erase=R0(un,+qi.value/2,Xi)),Te.tool==="pen"&&!To(ae,ae.groups.find(r=>r.id===ae.activeGroup))){Te=null,Le("Active group hidden \xB7 Show it in Stage before drawing");return}Te.tool==="inject"&&(Te.inject=Ja(un,!0)),Ce?.isLoft&&(Te.rails=Ja(un,!0),Te.hits=new Set),mr()&&Te.tool!=="erase"&&(Te.pick=Ja(un),Te.working=new Set(yt)),Yd(n),Jd()}}};Pi.onpointermove=n=>{let e=n.pointerId,t=n.clientX,i=n.clientY;if(!Te&&!ct&&Ce?.liquid&&n.pointerType!=="touch"&&Ce.cursorAt(t,i),!hn.open()&&!Te&&!ct&&$n==="erase"&&n.pointerType!=="touch"&&Gd(t,i),Te?.id===e){qt.has(e)&&qt.set(e,{x:t,y:i});let r=n.getCoalescedEvents?.();for(let s of r?.length?r:[n])Yd(s);Jd();return}if(qt.has(e)){if(qt.set(e,{x:t,y:i}),ct?.triple&&qt.size===3){let r=ct,s=jx();Math.hypot(s.x-r.x,s.y-r.y)>8&&(r.moved=!0),r.moved&&(hn.lens(r.lens*Math.exp((s.y-r.y)*.01)),hn.open()||Le(de.focal+" mm",700));return}if(qt.size===2&&ct?.pair){let r=ct.pair,s=Kx();Za(r.x,r.y,s.x,s.y,r.len/s.len),ct.pair=s;return}}if(ct?.id===e){let r=ct;if(r.held||r.mode==="Pivot"||!r.moved&&r.start!==void 0&&Math.hypot(t-r.tx,i-r.ty)<5)return;r.moved=!0,r.pan||r.mode==="Pan"?Za(r.x,r.y,t,i,1):r.mode==="Zoom"?Za(r.tx,r.ty,r.tx,r.ty,Math.exp((i-r.y)*.01)):r.mode==="Lens"?hn.lens(r.lens*Math.exp((i-r.ty)*.01)):md(t-r.x,i-r.y),r.x=t,r.y=i}};Pi.onpointerup=n=>{let e=n.pointerId;if(qt.delete(e)&&(ct?.triple||ct?.blocked)){if(!qt.size){let t=ct,i=performance.now();ct=null,t.triple&&!t.moved&&i-t.start<350?Hr&&i-Hr.time<450&&Math.hypot(t.x-Hr.x,t.y-Hr.y)<80?(hn.projection(),Hr=null):Hr={...t,time:i}:(Hr=null,Jn())}return}if(Te?.id===e&&(Te.type==="pen"&&(kx=performance.now()+120),(Te.pick||Te.rails||Te.erase||Te.liquid)&&Yd(n),Te.lock&&(Te.tip={x:n.clientX,y:n.clientY,pressure:Te.tip.pressure}),M1()),ct?.id===e){let t=ct,i=performance.now();t.mode==="Pivot"?hn.pin(t.tx,t.ty):t.mode==="Orbit"&&!t.moved&&!t.held&&i-t.start<300&&(pr&&i-pr.time<320&&Math.hypot(t.x-pr.x,t.y-pr.y)<30?(pd(),pr=null):pr={x:t.x,y:t.y,time:i}),!t.held&&t.mode!=="Pivot"&&Jn(),ct=null}ct?.pair&&qt.size<2&&(ct=null,Jn())};Pi.onlostpointercapture=Pi.onpointercancel=n=>{(Te?.id===n.pointerId||ct?.id===n.pointerId||qt.has(n.pointerId))&&sc()};Pi.onwheel=n=>{if(n.preventDefault(),!Te&&!Yi.busy()){hn.pause(),Za(n.clientX,n.clientY,n.clientX,n.clientY,Math.exp(n.deltaY*.001));let e=xr;clearTimeout(Fx),Fx=setTimeout(()=>{ae&&xr===e&&Jn()},180)}};window.addEventListener("blur",sc);window.addEventListener("resize",()=>{si.hidden=!0,sc()});window.onkeydown=n=>{if(Ce?.styling){n.key==="Escape"?Ce.cancel():(n.metaKey||n.ctrlKey)&&n.key.toLowerCase()==="z"&&n.target.tagName!=="INPUT"&&(n.preventDefault(),Ce.step(n.shiftKey));return}if(!ae||se("intro").open||se("imageExport").open||se("modelExport").open||Te||n.target.tagName==="INPUT"&&n.target!==qi&&!Ce?.liquid)return;let e=n.key.toLowerCase();if(hn.open()){e==="escape"?hn.close():!se("shots").hidden&&n.target.tagName!=="SELECT"&&["arrowleft","arrowright"].includes(e)&&(n.preventDefault(),se(e==="arrowleft"?"prevShot":"nextShot").click());return}if(Yi.busy()){e==="escape"&&Yi.cancel();return}if(e==="escape"&&!se("stagePanel").hidden){Sn.close();return}if(e==="escape"&&(!se("studio").hidden||$n==="inject")){yi.hide(),Ft("pen");return}if(Ce?.liquid){e==="escape"?Ce.cancel():(n.metaKey||n.ctrlKey)&&e==="z"?(n.preventDefault(),Ce.step(n.shiftKey)):e==="enter"&&!["BUTTON","SELECT"].includes(n.target.tagName)&&Ce.apply();return}if(Ce){e==="escape"?Ce.cancel():e==="Enter"&&n.target.tagName!=="BUTTON"&&se("doneGuide").click();return}if(e==="escape"&&!se("assistPanel").hidden){sn.hide();return}if(e==="x"&&n.shiftKey&&!n.ctrlKey&&!n.metaKey){n.preventDefault(),sn.toggleMirror();return}if(mr()&&n.altKey&&n.shiftKey&&e==="d"){n.preventDefault(),sn.mask&&se("reflect").click();return}if(mr()&&e==="escape"){Wr(new Set);return}if(mr()&&e==="a"&&(n.ctrlKey||n.metaKey)){n.preventDefault(),se("pickAll").click();return}if(mr()&&e==="d"&&n.shiftKey){n.preventDefault(),se("duplicate").click();return}if(mr()&&(e==="delete"||e==="backspace")){n.preventDefault(),se("removePick").click();return}if(!n.ctrlKey&&!n.metaKey&&(e==="w"||e==="v")){se("select").click();return}(n.metaKey||n.ctrlKey)&&e==="z"?(n.preventDefault(),se(n.shiftKey?"redo":"undo").click()):!n.ctrlKey&&!n.metaKey&&["p","e","g"].includes(e)&&(e==="e"?se("erase").click():Ft(e==="p"?"pen":"guide"))};Ya(!0);var Ox={strokes:Px(),guide:null,camera:Vi()};try{Rn=await vx(Ox,()=>Le("Close other Arcline tabs to finish the library upgrade.",0)),Rn.onversionchange=()=>{Rn.close(),Le("Reload Arcline to update the library.",0)},nc=Ix(Rn,{open:g1,start:Hd,toast:Le,popup:Lo}),nc.show()}catch(n){console.error(n),Rn=null,ih({name:"Cloud Racer"},Ox),Le("Storage unavailable \xB7 Session only",0)}var tc=se("offline");tc.textContent="Offline mode unavailable. Use HTTPS in a supported browser.";"serviceWorker"in navigator&&isSecureContext&&(tc.textContent="Preparing offline files\u2026",navigator.serviceWorker.register("./sw.js").then(async n=>{let e=n.installing;e&&e.addEventListener("statechange",()=>{e.state==="redundant"&&!n.active&&(tc.textContent="Offline setup failed. Reopen online and try again.")}),await navigator.serviceWorker.ready,tc.textContent="Ready offline \xB7 Sketches stay on this device. Clearing site data removes them."}).catch(()=>{tc.textContent="Offline setup failed. Reopen online and try again."}));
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
