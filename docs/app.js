var Mi=["Round","Marker","Chisel","Ribbon","Taper","Pencil"],pr=["Shadeless","Shaded","Glow","Cutout"],mr=["None","Dots","Lines","Cross","Terrazzo","Stipple"],hm=["Off","Size","Opacity","Both"],vn={profile:"Round",color:"#202e42",width:5,opacity:100,pressure:"Size",response:100,material:"Shadeless",glow:65,pattern:"None",intensity:70,angle:0,contrast:60},Ls={width:[1,100],opacity:[0,100],response:[10,200],glow:[0,100],intensity:[0,100],angle:[0,180],contrast:[0,100]};function Fo(n){return!n||!Mi.includes(n.profile)||!pr.includes(n.material)||!mr.includes(n.pattern)||!hm.includes(n.pressure)||typeof n.color!="string"||!/^#[0-9a-f]{6}$/i.test(n.color)?!1:Object.entries(Ls).every(([e,[t,i]])=>Number.isInteger(n[e])&&n[e]>=t&&n[e]<=i)}function Oo(n){return Object.fromEntries(Object.keys(vn).map(e=>[e,n[e]]))}function Bo(n,e){let t={color:n.color,p:[],brush:{...n},normal:e};return["Opacity","Both"].includes(n.pressure)&&(t.flow=[]),t}function ko(n,e,t,i){let r=n.brush,s=i>0?Math.pow(Math.min(1,i),100/r.response):null,o=s!==null&&["Size","Both"].includes(r.pressure)?.25+s*1.35:1;n.p.push(...e,t*r.width*.5*o),n.flow&&n.flow.push(s===null?1:.08+.92*s)}var ku=0,Fc=1,zu=2;var Oc=1,Vu=2,ai=3,Jn=0,hn=1,Yt=2,Li=0,Mr=1,Bc=2,kc=3,zc=4,Da=5,$i=100,Hu=101,Gu=102,Wu=103,Xu=104,Ua=200,qu=201,Yu=202,Zu=203,ua=204,ns=205,Ju=206,$u=207,Ku=208,ju=209,Qu=210,ef=211,tf=212,nf=213,rf=214,Na=0,Fa=1,Oa=2,Sr=3,Ba=4,ka=5,za=6,Va=7,Vc=0,sf=1,of=2,Di=0,af=1,lf=2,cf=3,hf=4,uf=5,ff=6,df=7;var Hc=300,Er=301,Ar=302,Ha=303,Ga=304,so=306,fa=1e3,Ji=1001,da=1002,On=1003,pf=1004;var oo=1005;var $n=1006,Wa=1007;var ir=1008;var li=1009,Gc=1010,Wc=1011,ps=1012,Xa=1013,rr=1014,ci=1015,ms=1016,qa=1017,Ya=1018,gs=1020,Xc=35902,qc=35899,Yc=1021,Zc=1022,zn=1023,is=1026,vs=1027,Jc=1028,Za=1029,$c=1030,Ja=1031;var $a=1033,ao=33776,lo=33777,co=33778,ho=33779,Ka=35840,ja=35841,Qa=35842,el=35843,tl=36196,nl=37492,il=37496,rl=37808,sl=37809,ol=37810,al=37811,ll=37812,cl=37813,hl=37814,ul=37815,fl=37816,dl=37817,pl=37818,ml=37819,gl=37820,vl=37821,xl=36492,yl=36494,_l=36495,Ml=36283,Sl=36284,bl=36285,wl=36286;var ks=2300,pa=2301,ha=2302,Rc=2400,Ic=2401,Pc=2402;var mf=3200,gf=3201;var vf=0,xf=1,Ui="",Ot="srgb",br="srgb-linear",zs="linear",pt="srgb";var _r=7680;var Lc=519,yf=512,_f=513,Mf=514,Kc=515,Sf=516,bf=517,wf=518,Tf=519,Dc=35044;var jc="300 es",Zn=2e3,Vs=2001;var Ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pu=1234567,es=Math.PI/180,rs=180/Math.PI;function xs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function tt(n,e,t){return Math.max(e,Math.min(t,n))}function Qc(n,e){return(n%e+e)%e}function um(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function fm(n,e,t){return n!==e?(t-n)/(e-n):0}function Bs(n,e,t){return(1-t)*n+t*e}function dm(n,e,t,i){return Bs(n,e,1-Math.exp(-t*i))}function pm(n,e=1){return e-Math.abs(Qc(n,e*2)-e)}function mm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function gm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function vm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function xm(n,e){return n+Math.random()*(e-n)}function ym(n){return n*(.5-Math.random())}function _m(n){n!==void 0&&(pu=n);let e=pu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mm(n){return n*es}function Sm(n){return n*rs}function bm(n){return(n&n-1)===0&&n!==0}function wm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Tm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Em(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),h=s((e+i)/2),u=o((e+i)/2),f=s((e-i)/2),d=o((e-i)/2),m=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*u,c*f,c*d,a*h);break;case"YZY":n.set(c*d,a*u,c*f,a*h);break;case"ZXZ":n.set(c*f,c*d,a*u,a*h);break;case"XZX":n.set(a*u,c*g,c*m,a*h);break;case"YXY":n.set(c*m,a*u,c*g,a*h);break;case"ZYZ":n.set(c*g,c*m,a*u,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Qr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function cn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Zt={DEG2RAD:es,RAD2DEG:rs,generateUUID:xs,clamp:tt,euclideanModulo:Qc,mapLinear:um,inverseLerp:fm,lerp:Bs,damp:dm,pingpong:pm,smoothstep:mm,smootherstep:gm,randInt:vm,randFloat:xm,randFloatSpread:ym,seededRandom:_m,degToRad:Mm,radToDeg:Sm,isPowerOfTwo:bm,ceilPowerOfTwo:wm,floorPowerOfTwo:Tm,setQuaternionFromProperEuler:Em,normalize:cn,denormalize:Qr},lt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],h=i[r+1],u=i[r+2],f=i[r+3],d=s[o+0],m=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=h,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=v;return}if(f!==v||c!==d||h!==m||u!==g){let p=1-a,l=c*d+h*m+u*g+f*v,x=l>=0?1:-1,S=1-l*l;if(S>Number.EPSILON){let _=Math.sqrt(S),y=Math.atan2(_,l*x);p=Math.sin(p*y)/_,a=Math.sin(a*y)/_}let M=a*x;if(c=c*p+d*M,h=h*p+m*M,u=u*p+g*M,f=f*p+v*M,p===1-a){let _=1/Math.sqrt(c*c+h*h+u*u+f*f);c*=_,h*=_,u*=_,f*=_}}e[t]=c,e[t+1]=h,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],h=i[r+2],u=i[r+3],f=s[o],d=s[o+1],m=s[o+2],g=s[o+3];return e[t]=a*g+u*f+c*m-h*d,e[t+1]=c*g+u*d+h*f-a*m,e[t+2]=h*g+u*m+a*d-c*f,e[t+3]=u*g-a*f-c*d-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,h=a(i/2),u=a(r/2),f=a(s/2),d=c(i/2),m=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*u*f+h*m*g,this._y=h*m*f-d*u*g,this._z=h*u*g+d*m*f,this._w=h*u*f-d*m*g;break;case"YXZ":this._x=d*u*f+h*m*g,this._y=h*m*f-d*u*g,this._z=h*u*g-d*m*f,this._w=h*u*f+d*m*g;break;case"ZXY":this._x=d*u*f-h*m*g,this._y=h*m*f+d*u*g,this._z=h*u*g+d*m*f,this._w=h*u*f-d*m*g;break;case"ZYX":this._x=d*u*f-h*m*g,this._y=h*m*f+d*u*g,this._z=h*u*g-d*m*f,this._w=h*u*f+d*m*g;break;case"YZX":this._x=d*u*f+h*m*g,this._y=h*m*f+d*u*g,this._z=h*u*g-d*m*f,this._w=h*u*f-d*m*g;break;case"XZY":this._x=d*u*f-h*m*g,this._y=h*m*f-d*u*g,this._z=h*u*g+d*m*f,this._w=h*u*f+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],h=t[2],u=t[6],f=t[10],d=i+a+f;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-c)*m,this._y=(s-h)*m,this._z=(o-r)*m}else if(i>a&&i>f){let m=2*Math.sqrt(1+i-a-f);this._w=(u-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+h)/m}else if(a>f){let m=2*Math.sqrt(1+a-i-f);this._w=(s-h)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+f-i-a);this._w=(o-r)/m,this._x=(s+h)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,h=t._z,u=t._w;return this._x=i*u+o*a+r*h-s*c,this._y=r*u+o*c+s*a-i*h,this._z=s*u+o*h+i*c-r*a,this._w=o*u-i*a-r*c-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let h=Math.sqrt(c),u=Math.atan2(h,a),f=Math.sin((1-t)*u)/h,d=Math.sin(t*u)/h;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,h=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+c*h+o*f-a*u,this.y=i+c*u+a*h-s*f,this.z=r+c*f+s*u-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return sc.copy(this).projectOnVector(e),this.sub(sc)}reflect(e){return this.sub(sc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sc=new k,mu=new xn,Ke=class n{constructor(e,t,i,r,s,o,a,c,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,h)}set(e,t,i,r,s,o,a,c,h){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],h=i[1],u=i[4],f=i[7],d=i[2],m=i[5],g=i[8],v=r[0],p=r[3],l=r[6],x=r[1],S=r[4],M=r[7],_=r[2],y=r[5],w=r[8];return s[0]=o*v+a*x+c*_,s[3]=o*p+a*S+c*y,s[6]=o*l+a*M+c*w,s[1]=h*v+u*x+f*_,s[4]=h*p+u*S+f*y,s[7]=h*l+u*M+f*w,s[2]=d*v+m*x+g*_,s[5]=d*p+m*S+g*y,s[8]=d*l+m*M+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],h=e[7],u=e[8];return t*o*u-t*a*h-i*s*u+i*a*c+r*s*h-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],h=e[7],u=e[8],f=u*o-a*h,d=a*c-u*s,m=h*s-o*c,g=t*f+i*d+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=f*v,e[1]=(r*h-u*i)*v,e[2]=(a*i-r*o)*v,e[3]=d*v,e[4]=(u*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=m*v,e[7]=(i*c-h*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),h=Math.sin(s);return this.set(i*c,i*h,-i*(c*o+h*a)+o+e,-r*h,r*c,-r*(-h*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(oc.makeScale(e,t)),this}rotate(e){return this.premultiply(oc.makeRotation(-e)),this}translate(e,t){return this.premultiply(oc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},oc=new Ke;function eh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Hs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ef(){let n=Hs("canvas");return n.style.display="block",n}var gu={};function ss(n){n in gu||(gu[n]=!0,console.warn(n))}function Af(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var vu=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xu=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Am(){let n={enabled:!0,workingColorSpace:br,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===pt&&(r.r=Ri(r.r),r.g=Ri(r.g),r.b=Ri(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(r.r=ts(r.r),r.g=ts(r.g),r.b=ts(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ui?zs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ss("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ss("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[br]:{primaries:e,whitePoint:i,transfer:zs,toXYZ:vu,fromXYZ:xu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:vu,fromXYZ:xu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),n}var st=Am();function Ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ts(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Vr,ma=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Vr===void 0&&(Vr=Hs("canvas")),Vr.width=e.width,Vr.height=e.height;let r=Vr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Vr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Hs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ri(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ri(t[i]/255)*255):t[i]=Ri(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cm=0,os=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=xs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ac(r[o].image)):s.push(ac(r[o]))}else s=ac(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function ac(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ma.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rm=0,lc=new k,Bt=class n extends Ii{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ji,r=Ji,s=$n,o=ir,a=zn,c=li,h=n.DEFAULT_ANISOTROPY,u=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=xs(),this.name="",this.source=new os(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(lc).x}get height(){return this.source.getSize(lc).y}get depth(){return this.source.getSize(lc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fa:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fa:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=Hc;Bt.DEFAULT_ANISOTROPY=1;var bt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,h=c[0],u=c[4],f=c[8],d=c[1],m=c[5],g=c[9],v=c[2],p=c[6],l=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+v)<.1&&Math.abs(g+p)<.1&&Math.abs(h+m+l-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(h+1)/2,M=(m+1)/2,_=(l+1)/2,y=(u+d)/4,w=(f+v)/4,T=(g+p)/4;return S>M&&S>_?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=y/i,s=w/i):M>_?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=y/r,s=T/r):_<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(_),i=w/s,r=T/s),this.set(i,r,s,t),this}let x=Math.sqrt((p-g)*(p-g)+(f-v)*(f-v)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(f-v)/x,this.z=(d-u)/x,this.w=Math.acos((h+m+l-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ga=class extends Ii{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Bt(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new os(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends ga{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Gs=class extends Bt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=On,this.minFilter=On,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var va=class extends Bt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=On,this.minFilter=On,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Xn):Xn.fromBufferAttribute(s,o),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zo.copy(i.boundingBox)),zo.applyMatrix4(e.matrixWorld),this.union(zo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ds),Vo.subVectors(this.max,Ds),Hr.subVectors(e.a,Ds),Gr.subVectors(e.b,Ds),Wr.subVectors(e.c,Ds),Gi.subVectors(Gr,Hr),Wi.subVectors(Wr,Gr),gr.subVectors(Hr,Wr);let t=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-gr.z,gr.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,gr.z,0,-gr.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-gr.y,gr.x,0];return!cc(t,Hr,Gr,Wr,Vo)||(t=[1,0,0,0,1,0,0,0,1],!cc(t,Hr,Gr,Wr,Vo))?!1:(Ho.crossVectors(Gi,Wi),t=[Ho.x,Ho.y,Ho.z],cc(t,Hr,Gr,Wr,Vo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Si=[new k,new k,new k,new k,new k,new k,new k,new k],Xn=new k,zo=new Cn,Hr=new k,Gr=new k,Wr=new k,Gi=new k,Wi=new k,gr=new k,Ds=new k,Vo=new k,Ho=new k,vr=new k;function cc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){vr.fromArray(n,s);let a=r.x*Math.abs(vr.x)+r.y*Math.abs(vr.y)+r.z*Math.abs(vr.z),c=e.dot(vr),h=t.dot(vr),u=i.dot(vr);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>a)return!1}return!0}var Im=new Cn,Us=new k,hc=new k,Pi=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Im.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Us.subVectors(e,this.center);let t=Us.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Us,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Us.copy(e.center).add(hc)),this.expandByPoint(Us.copy(e.center).sub(hc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bi=new k,uc=new k,Go=new k,Xi=new k,fc=new k,Wo=new k,dc=new k,as=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){uc.copy(e).add(t).multiplyScalar(.5),Go.copy(t).sub(e).normalize(),Xi.copy(this.origin).sub(uc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Go),a=Xi.dot(this.direction),c=-Xi.dot(Go),h=Xi.lengthSq(),u=Math.abs(1-o*o),f,d,m,g;if(u>0)if(f=o*c-a,d=o*a-c,g=s*u,f>=0)if(d>=-g)if(d<=g){let v=1/u;f*=v,d*=v,m=f*(f+o*d+2*a)+d*(o*f+d+2*c)+h}else d=s,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+h;else d=-s,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+h;else d<=-g?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-c),s),m=-f*f+d*(d+2*c)+h):d<=g?(f=0,d=Math.min(Math.max(-s,-c),s),m=d*(d+2*c)+h):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-c),s),m=-f*f+d*(d+2*c)+h);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(uc).addScaledVector(Go,d),m}intersectSphere(e,t){bi.subVectors(e.center,this.origin);let i=bi.dot(this.direction),r=bi.dot(bi)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,h=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return h>=0?(i=(e.min.x-d.x)*h,r=(e.max.x-d.x)*h):(i=(e.max.x-d.x)*h,r=(e.min.x-d.x)*h),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,i,r,s){fc.subVectors(t,e),Wo.subVectors(i,e),dc.crossVectors(fc,Wo);let o=this.direction.dot(dc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xi.subVectors(this.origin,e);let c=a*this.direction.dot(Wo.crossVectors(Xi,Wo));if(c<0)return null;let h=a*this.direction.dot(fc.cross(Xi));if(h<0||c+h>o)return null;let u=-a*Xi.dot(dc);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},it=class n{constructor(e,t,i,r,s,o,a,c,h,u,f,d,m,g,v,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,h,u,f,d,m,g,v,p)}set(e,t,i,r,s,o,a,c,h,u,f,d,m,g,v,p){let l=this.elements;return l[0]=e,l[4]=t,l[8]=i,l[12]=r,l[1]=s,l[5]=o,l[9]=a,l[13]=c,l[2]=h,l[6]=u,l[10]=f,l[14]=d,l[3]=m,l[7]=g,l[11]=v,l[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Xr.setFromMatrixColumn(e,0).length(),s=1/Xr.setFromMatrixColumn(e,1).length(),o=1/Xr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),h=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=o*u,m=o*f,g=a*u,v=a*f;t[0]=c*u,t[4]=-c*f,t[8]=h,t[1]=m+g*h,t[5]=d-v*h,t[9]=-a*c,t[2]=v-d*h,t[6]=g+m*h,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,m=c*f,g=h*u,v=h*f;t[0]=d+v*a,t[4]=g*a-m,t[8]=o*h,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=m*a-g,t[6]=v+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,m=c*f,g=h*u,v=h*f;t[0]=d-v*a,t[4]=-o*f,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*h,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,m=o*f,g=a*u,v=a*f;t[0]=c*u,t[4]=g*h-m,t[8]=d*h+v,t[1]=c*f,t[5]=v*h+d,t[9]=m*h-g,t[2]=-h,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,m=o*h,g=a*c,v=a*h;t[0]=c*u,t[4]=v-d*f,t[8]=g*f+m,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-h*u,t[6]=m*f+g,t[10]=d-v*f}else if(e.order==="XZY"){let d=o*c,m=o*h,g=a*c,v=a*h;t[0]=c*u,t[4]=-f,t[8]=h*u,t[1]=d*f+v,t[5]=o*u,t[9]=m*f-g,t[2]=g*f-m,t[6]=a*u,t[10]=v*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pm,e,Lm)}lookAt(e,t,i){let r=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),qi.crossVectors(i,Tn),qi.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),qi.crossVectors(i,Tn)),qi.normalize(),Xo.crossVectors(Tn,qi),r[0]=qi.x,r[4]=Xo.x,r[8]=Tn.x,r[1]=qi.y,r[5]=Xo.y,r[9]=Tn.y,r[2]=qi.z,r[6]=Xo.z,r[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],h=i[12],u=i[1],f=i[5],d=i[9],m=i[13],g=i[2],v=i[6],p=i[10],l=i[14],x=i[3],S=i[7],M=i[11],_=i[15],y=r[0],w=r[4],T=r[8],b=r[12],E=r[1],I=r[5],C=r[9],P=r[13],D=r[2],O=r[6],N=r[10],X=r[14],z=r[3],j=r[7],te=r[11],H=r[15];return s[0]=o*y+a*E+c*D+h*z,s[4]=o*w+a*I+c*O+h*j,s[8]=o*T+a*C+c*N+h*te,s[12]=o*b+a*P+c*X+h*H,s[1]=u*y+f*E+d*D+m*z,s[5]=u*w+f*I+d*O+m*j,s[9]=u*T+f*C+d*N+m*te,s[13]=u*b+f*P+d*X+m*H,s[2]=g*y+v*E+p*D+l*z,s[6]=g*w+v*I+p*O+l*j,s[10]=g*T+v*C+p*N+l*te,s[14]=g*b+v*P+p*X+l*H,s[3]=x*y+S*E+M*D+_*z,s[7]=x*w+S*I+M*O+_*j,s[11]=x*T+S*C+M*N+_*te,s[15]=x*b+S*P+M*X+_*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],h=e[13],u=e[2],f=e[6],d=e[10],m=e[14],g=e[3],v=e[7],p=e[11],l=e[15];return g*(+s*c*f-r*h*f-s*a*d+i*h*d+r*a*m-i*c*m)+v*(+t*c*m-t*h*d+s*o*d-r*o*m+r*h*u-s*c*u)+p*(+t*h*f-t*a*m-s*o*f+i*o*m+s*a*u-i*h*u)+l*(-r*a*u-t*c*f+t*a*d+r*o*f-i*o*d+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],h=e[7],u=e[8],f=e[9],d=e[10],m=e[11],g=e[12],v=e[13],p=e[14],l=e[15],x=f*p*h-v*d*h+v*c*m-a*p*m-f*c*l+a*d*l,S=g*d*h-u*p*h-g*c*m+o*p*m+u*c*l-o*d*l,M=u*v*h-g*f*h+g*a*m-o*v*m-u*a*l+o*f*l,_=g*f*c-u*v*c-g*a*d+o*v*d+u*a*p-o*f*p,y=t*x+i*S+r*M+s*_;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/y;return e[0]=x*w,e[1]=(v*d*s-f*p*s-v*r*m+i*p*m+f*r*l-i*d*l)*w,e[2]=(a*p*s-v*c*s+v*r*h-i*p*h-a*r*l+i*c*l)*w,e[3]=(f*c*s-a*d*s-f*r*h+i*d*h+a*r*m-i*c*m)*w,e[4]=S*w,e[5]=(u*p*s-g*d*s+g*r*m-t*p*m-u*r*l+t*d*l)*w,e[6]=(g*c*s-o*p*s-g*r*h+t*p*h+o*r*l-t*c*l)*w,e[7]=(o*d*s-u*c*s+u*r*h-t*d*h-o*r*m+t*c*m)*w,e[8]=M*w,e[9]=(g*f*s-u*v*s-g*i*m+t*v*m+u*i*l-t*f*l)*w,e[10]=(o*v*s-g*a*s+g*i*h-t*v*h-o*i*l+t*a*l)*w,e[11]=(u*a*s-o*f*s-u*i*h+t*f*h+o*i*m-t*a*m)*w,e[12]=_*w,e[13]=(u*v*r-g*f*r+g*i*d-t*v*d-u*i*p+t*f*p)*w,e[14]=(g*a*r-o*v*r-g*i*c+t*v*c+o*i*p-t*a*p)*w,e[15]=(o*f*r-u*a*r+u*i*c-t*f*c-o*i*d+t*a*d)*w,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,h=s*o,u=s*a;return this.set(h*o+i,h*a-r*c,h*c+r*a,0,h*a+r*c,u*a+i,u*c-r*o,0,h*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,h=s+s,u=o+o,f=a+a,d=s*h,m=s*u,g=s*f,v=o*u,p=o*f,l=a*f,x=c*h,S=c*u,M=c*f,_=i.x,y=i.y,w=i.z;return r[0]=(1-(v+l))*_,r[1]=(m+M)*_,r[2]=(g-S)*_,r[3]=0,r[4]=(m-M)*y,r[5]=(1-(d+l))*y,r[6]=(p+x)*y,r[7]=0,r[8]=(g+S)*w,r[9]=(p-x)*w,r[10]=(1-(d+v))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Xr.set(r[0],r[1],r[2]).length(),o=Xr.set(r[4],r[5],r[6]).length(),a=Xr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],qn.copy(this);let h=1/s,u=1/o,f=1/a;return qn.elements[0]*=h,qn.elements[1]*=h,qn.elements[2]*=h,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=f,qn.elements[9]*=f,qn.elements[10]*=f,t.setFromRotationMatrix(qn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Zn,c=!1){let h=this.elements,u=2*s/(t-e),f=2*s/(i-r),d=(t+e)/(t-e),m=(i+r)/(i-r),g,v;if(c)g=s/(o-s),v=o*s/(o-s);else if(a===Zn)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Vs)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=u,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=f,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Zn,c=!1){let h=this.elements,u=2/(t-e),f=2/(i-r),d=-(t+e)/(t-e),m=-(i+r)/(i-r),g,v;if(c)g=1/(o-s),v=o/(o-s);else if(a===Zn)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===Vs)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=u,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=f,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=g,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Xr=new k,qn=new it,Pm=new k(0,0,0),Lm=new k(1,1,1),qi=new k,Xo=new k,Tn=new k,yu=new it,_u=new xn,kn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],h=r[5],u=r[9],f=r[2],d=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-tt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _u.setFromEuler(this),this.setFromQuaternion(_u,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var ls=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dm=0,Mu=new k,qr=new xn,wi=new it,qo=new k,Ns=new k,Um=new k,Nm=new xn,Su=new k(1,0,0),bu=new k(0,1,0),wu=new k(0,0,1),Tu={type:"added"},Fm={type:"removed"},Yr={type:"childadded",child:null},pc={type:"childremoved",child:null},yn=class n extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new kn,i=new xn,r=new k(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new it},normalMatrix:{value:new Ke}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.multiply(qr),this}rotateOnWorldAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.premultiply(qr),this}rotateX(e){return this.rotateOnAxis(Su,e)}rotateY(e){return this.rotateOnAxis(bu,e)}rotateZ(e){return this.rotateOnAxis(wu,e)}translateOnAxis(e,t){return Mu.copy(e).applyQuaternion(this.quaternion),this.position.add(Mu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Su,e)}translateY(e){return this.translateOnAxis(bu,e)}translateZ(e){return this.translateOnAxis(wu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?qo.copy(e):qo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Ns,qo,this.up):wi.lookAt(qo,Ns,this.up),this.quaternion.setFromRotationMatrix(wi),r&&(wi.extractRotation(r.matrixWorld),qr.setFromRotationMatrix(wi),this.quaternion.premultiply(qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tu),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fm),pc.child=e,this.dispatchEvent(pc),pc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tu),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,e,Um),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,Nm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let f=c[h];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),h=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let h in a){let u=a[h];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};yn.DEFAULT_UP=new k(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=new k,Ti=new k,mc=new k,Ei=new k,Zr=new k,Jr=new k,Eu=new k,gc=new k,vc=new k,xc=new k,yc=new bt,_c=new bt,Mc=new bt,Ai=class n{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Yn.subVectors(e,t),r.cross(Yn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Yn.subVectors(r,t),Ti.subVectors(i,t),mc.subVectors(e,t);let o=Yn.dot(Yn),a=Yn.dot(Ti),c=Yn.dot(mc),h=Ti.dot(Ti),u=Ti.dot(mc),f=o*h-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,m=(h*c-a*u)*d,g=(o*u-a*c)*d;return s.set(1-m-g,g,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,Ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ei.x),c.addScaledVector(o,Ei.y),c.addScaledVector(a,Ei.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return yc.setScalar(0),_c.setScalar(0),Mc.setScalar(0),yc.fromBufferAttribute(e,t),_c.fromBufferAttribute(e,i),Mc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(yc,s.x),o.addScaledVector(_c,s.y),o.addScaledVector(Mc,s.z),o}static isFrontFacing(e,t,i,r){return Yn.subVectors(i,t),Ti.subVectors(e,t),Yn.cross(Ti).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Yn.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Zr.subVectors(r,i),Jr.subVectors(s,i),gc.subVectors(e,i);let c=Zr.dot(gc),h=Jr.dot(gc);if(c<=0&&h<=0)return t.copy(i);vc.subVectors(e,r);let u=Zr.dot(vc),f=Jr.dot(vc);if(u>=0&&f<=u)return t.copy(r);let d=c*f-u*h;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Zr,o);xc.subVectors(e,s);let m=Zr.dot(xc),g=Jr.dot(xc);if(g>=0&&m<=g)return t.copy(s);let v=m*h-c*g;if(v<=0&&h>=0&&g<=0)return a=h/(h-g),t.copy(i).addScaledVector(Jr,a);let p=u*g-m*f;if(p<=0&&f-u>=0&&m-g>=0)return Eu.subVectors(s,r),a=(f-u)/(f-u+(m-g)),t.copy(r).addScaledVector(Eu,a);let l=1/(p+v+d);return o=v*l,a=d*l,t.copy(i).addScaledVector(Zr,o).addScaledVector(Jr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function Sc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var He=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=st.workingColorSpace){if(e=Qc(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Sc(o,s,e+1/3),this.g=Sc(o,s,e),this.b=Sc(o,s,e-1/3)}return st.colorSpaceToWorking(this,r),this}setStyle(e,t=Ot){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let i=Cf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return st.workingToColorSpace(sn.copy(this),e),Math.round(tt(sn.r*255,0,255))*65536+Math.round(tt(sn.g*255,0,255))*256+Math.round(tt(sn.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(sn.copy(this),t);let i=sn.r,r=sn.g,s=sn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,h,u=(a+o)/2;if(a===o)c=0,h=0;else{let f=o-a;switch(h=u<=.5?f/(o+a):f/(2-o-a),o){case i:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-i)/f+2;break;case s:c=(i-r)/f+4;break}c/=6}return e.h=c,e.s=h,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=Ot){st.workingToColorSpace(sn.copy(this),e);let t=sn.r,i=sn.g,r=sn.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(Yo);let i=Bs(Yi.h,Yo.h,t),r=Bs(Yi.s,Yo.s,t),s=Bs(Yi.l,Yo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new He;He.NAMES=Cf;var Om=0,Ki=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=Mr,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ua,this.blendDst=ns,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_r,this.stencilZFail=_r,this.stencilZPass=_r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Mr&&(i.blending=this.blending),this.side!==Jn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ua&&(i.blendSrc=this.blendSrc),this.blendDst!==ns&&(i.blendDst=this.blendDst),this.blendEquation!==$i&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Sr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_r&&(i.stencilFail=this.stencilFail),this.stencilZFail!==_r&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==_r&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ji=class extends Ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ft=new k,Zo=new lt,Bm=0,St=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Dc,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Zo.fromBufferAttribute(this,t),Zo.applyMatrix3(e),this.setXY(t,Zo.x,Zo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Qr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=cn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qr(t,this.array)),t}setX(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qr(t,this.array)),t}setY(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qr(t,this.array)),t}setW(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array),r=cn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array),r=cn(r,this.array),s=cn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Dc&&(e.usage=this.usage),e}};var Ws=class extends St{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Xs=class extends St{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ft=class extends St{constructor(e,t,i){super(new Float32Array(e),t,i)}},km=0,Fn=new it,bc=new yn,$r=new k,En=new Cn,Fs=new Cn,qt=new k,wt=class n extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(eh(e)?Xs:Ws)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ke().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,i){return Fn.makeTranslation(e,t,i),this.applyMatrix4(Fn),this}scale(e,t,i){return Fn.makeScale(e,t,i),this.applyMatrix4(Fn),this}lookAt(e){return bc.lookAt(e),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];En.setFromBufferAttribute(s),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Fs.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(En.min,Fs.min),En.expandByPoint(qt),qt.addVectors(En.max,Fs.max),En.expandByPoint(qt)):(En.expandByPoint(Fs.min),En.expandByPoint(Fs.max))}En.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)qt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(qt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)qt.fromBufferAttribute(a,h),c&&($r.fromBufferAttribute(e,h),qt.add($r)),r=Math.max(r,i.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new St(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<i.count;T++)a[T]=new k,c[T]=new k;let h=new k,u=new k,f=new k,d=new lt,m=new lt,g=new lt,v=new k,p=new k;function l(T,b,E){h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,b),f.fromBufferAttribute(i,E),d.fromBufferAttribute(s,T),m.fromBufferAttribute(s,b),g.fromBufferAttribute(s,E),u.sub(h),f.sub(h),m.sub(d),g.sub(d);let I=1/(m.x*g.y-g.x*m.y);isFinite(I)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(I),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(I),a[T].add(v),a[b].add(v),a[E].add(v),c[T].add(p),c[b].add(p),c[E].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let T=0,b=x.length;T<b;++T){let E=x[T],I=E.start,C=E.count;for(let P=I,D=I+C;P<D;P+=3)l(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let S=new k,M=new k,_=new k,y=new k;function w(T){_.fromBufferAttribute(r,T),y.copy(_);let b=a[T];S.copy(b),S.sub(_.multiplyScalar(_.dot(b))).normalize(),M.crossVectors(y,b);let I=M.dot(c[T])<0?-1:1;o.setXYZW(T,S.x,S.y,S.z,I)}for(let T=0,b=x.length;T<b;++T){let E=x[T],I=E.start,C=E.count;for(let P=I,D=I+C;P<D;P+=3)w(e.getX(P+0)),w(e.getX(P+1)),w(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let r=new k,s=new k,o=new k,a=new k,c=new k,h=new k,u=new k,f=new k;if(e)for(let d=0,m=e.count;d<m;d+=3){let g=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),h.fromBufferAttribute(i,p),a.add(u),c.add(u),h.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,h.x,h.y,h.z)}else for(let d=0,m=t.count;d<m;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(a,c){let h=a.array,u=a.itemSize,f=a.normalized,d=new h.constructor(c.length*u),m=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?m=c[v]*a.data.stride+a.offset:m=c[v]*u;for(let l=0;l<u;l++)d[g++]=h[m++]}return new St(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],h=e(c,i);t.setAttribute(a,h)}let s=this.morphAttributes;for(let a in s){let c=[],h=s[a];for(let u=0,f=h.length;u<f;u++){let d=h[u],m=e(d,i);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let h=i[c];e.data.attributes[c]=h.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let f=0,d=h.length;f<d;f++){let m=h[f];u.push(m.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let h in r){let u=r[h];this.setAttribute(h,u.clone(t))}let s=e.morphAttributes;for(let h in s){let u=[],f=s[h];for(let d=0,m=f.length;d<m;d++)u.push(f[d].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,u=o.length;h<u;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Au=new it,xr=new as,Jo=new Pi,Cu=new k,$o=new k,Ko=new k,jo=new k,wc=new k,Qo=new k,Ru=new k,ea=new k,Tt=class extends yn{constructor(e=new wt,t=new ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Qo.set(0,0,0);for(let c=0,h=s.length;c<h;c++){let u=a[c],f=s[c];u!==0&&(wc.fromBufferAttribute(f,e),o?Qo.addScaledVector(wc,u):Qo.addScaledVector(wc.sub(t),u))}t.add(Qo)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Jo.copy(i.boundingSphere),Jo.applyMatrix4(s),xr.copy(e.ray).recast(e.near),!(Jo.containsPoint(xr.origin)===!1&&(xr.intersectSphere(Jo,Cu)===null||xr.origin.distanceToSquared(Cu)>(e.far-e.near)**2))&&(Au.copy(s).invert(),xr.copy(e.ray).applyMatrix4(Au),!(i.boundingBox!==null&&xr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,xr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,h=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let p=d[g],l=o[p.materialIndex],x=Math.max(p.start,m.start),S=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let M=x,_=S;M<_;M+=3){let y=a.getX(M),w=a.getX(M+1),T=a.getX(M+2);r=ta(this,l,e,i,h,u,f,y,w,T),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let p=g,l=v;p<l;p+=3){let x=a.getX(p),S=a.getX(p+1),M=a.getX(p+2);r=ta(this,o,e,i,h,u,f,x,S,M),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let p=d[g],l=o[p.materialIndex],x=Math.max(p.start,m.start),S=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let M=x,_=S;M<_;M+=3){let y=M,w=M+1,T=M+2;r=ta(this,l,e,i,h,u,f,y,w,T),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let p=g,l=v;p<l;p+=3){let x=p,S=p+1,M=p+2;r=ta(this,o,e,i,h,u,f,x,S,M),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function zm(n,e,t,i,r,s,o,a){let c;if(e.side===hn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Jn,a),c===null)return null;ea.copy(a),ea.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(ea);return h<t.near||h>t.far?null:{distance:h,point:ea.clone(),object:n}}function ta(n,e,t,i,r,s,o,a,c,h){n.getVertexPosition(a,$o),n.getVertexPosition(c,Ko),n.getVertexPosition(h,jo);let u=zm(n,e,t,i,$o,Ko,jo,Ru);if(u){let f=new k;Ai.getBarycoord(Ru,$o,Ko,jo,f),r&&(u.uv=Ai.getInterpolatedAttribute(r,a,c,h,f,new lt)),s&&(u.uv1=Ai.getInterpolatedAttribute(s,a,c,h,f,new lt)),o&&(u.normal=Ai.getInterpolatedAttribute(o,a,c,h,f,new k),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:h,normal:new k,materialIndex:0};Ai.getNormal($o,Ko,jo,d.normal),u.face=d,u.barycoord=f}return u}var Qi=class n extends wt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],h=[],u=[],f=[],d=0,m=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new ft(h,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(f,2));function g(v,p,l,x,S,M,_,y,w,T,b){let E=M/w,I=_/T,C=M/2,P=_/2,D=y/2,O=w+1,N=T+1,X=0,z=0,j=new k;for(let te=0;te<N;te++){let H=te*I-P;for(let ee=0;ee<O;ee++){let ce=ee*E-C;j[v]=ce*x,j[p]=H*S,j[l]=D,h.push(j.x,j.y,j.z),j[v]=0,j[p]=0,j[l]=y>0?1:-1,u.push(j.x,j.y,j.z),f.push(ee/w),f.push(1-te/T),X+=1}}for(let te=0;te<T;te++)for(let H=0;H<w;H++){let ee=d+H+O*te,ce=d+H+O*(te+1),he=d+(H+1)+O*(te+1),fe=d+(H+1)+O*te;c.push(ee,ce,fe),c.push(ce,he,fe),z+=6}a.addGroup(m,z,b),m+=z,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Cr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function on(n){let e={};for(let t=0;t<n.length;t++){let i=Cr(n[t]);for(let r in i)e[r]=i[r]}return e}function Vm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function th(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Rf={clone:Cr,merge:on},Hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qt=class extends Ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hm,this.fragmentShader=Gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cr(e.uniforms),this.uniformsGroups=Vm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},qs=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zi=new k,Iu=new lt,Pu=new lt,jt=class extends qs{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(es*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rs*2*Math.atan(Math.tan(es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,Iu,Pu),t.subVectors(Pu,Iu)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(es*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/h,r*=o.width/c,i*=o.height/h}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Kr=-90,jr=1,xa=class extends yn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new jt(Kr,jr,e,t);r.layers=this.layers,this.add(r);let s=new jt(Kr,jr,e,t);s.layers=this.layers,this.add(s);let o=new jt(Kr,jr,e,t);o.layers=this.layers,this.add(o);let a=new jt(Kr,jr,e,t);a.layers=this.layers,this.add(a);let c=new jt(Kr,jr,e,t);c.layers=this.layers,this.add(c);let h=new jt(Kr,jr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let h of t)this.remove(h);if(e===Zn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Vs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,h,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,h),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,d,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ys=class extends Bt{constructor(e=[],t=Er,i,r,s,o,a,c,h,u){super(e,t,i,r,s,o,a,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ya=class extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ys(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Qi(5,5,5),s=new Qt({name:"CubemapFromEquirect",uniforms:Cr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:Li});s.uniforms.tEquirect.value=t;let o=new Tt(r,s),a=t.minFilter;return t.minFilter===ir&&(t.minFilter=$n),new xa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Ci=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wm={type:"move"},cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),l=this._getHandJoint(h,v);p!==null&&(l.matrix.fromArray(p.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,l.jointRadius=p.radius),l.visible=p!==null}let u=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],d=u.position.distanceTo(f.position),m=.02,g=.005;h.inputState.pinching&&d>m+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=m-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wm)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ci;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Zs=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Kn=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Tc=new k,Xm=new k,qm=new Ke,An=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Tc.subVectors(i,t).cross(Xm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Tc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||qm.getNormalMatrix(e),r=this.coplanarPoint(Tc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},yr=new Pi,Ym=new lt(.5,.5),na=new k,Js=class{constructor(e=new An,t=new An,i=new An,r=new An,s=new An,o=new An){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Zn,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],h=s[3],u=s[4],f=s[5],d=s[6],m=s[7],g=s[8],v=s[9],p=s[10],l=s[11],x=s[12],S=s[13],M=s[14],_=s[15];if(r[0].setComponents(h-o,m-u,l-g,_-x).normalize(),r[1].setComponents(h+o,m+u,l+g,_+x).normalize(),r[2].setComponents(h+a,m+f,l+v,_+S).normalize(),r[3].setComponents(h-a,m-f,l-v,_-S).normalize(),i)r[4].setComponents(c,d,p,M).normalize(),r[5].setComponents(h-c,m-d,l-p,_-M).normalize();else if(r[4].setComponents(h-c,m-d,l-p,_-M).normalize(),t===Zn)r[5].setComponents(h+c,m+d,l+p,_+M).normalize();else if(t===Vs)r[5].setComponents(c,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yr)}intersectsSprite(e){yr.center.set(0,0,0);let t=Ym.distanceTo(e.center);return yr.radius=.7071067811865476+t,yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(yr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(na.x=r.normal.x>0?e.max.x:e.min.x,na.y=r.normal.y>0?e.max.y:e.min.y,na.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var si=class extends Ki{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},_a=new k,Ma=new k,Lu=new it,Os=new as,ia=new Pi,Ec=new k,Du=new k,$s=class extends yn{constructor(e=new wt,t=new si){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)_a.fromBufferAttribute(t,r-1),Ma.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=_a.distanceTo(Ma);e.setAttribute("lineDistance",new ft(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ia.copy(i.boundingSphere),ia.applyMatrix4(r),ia.radius+=s,e.ray.intersectsSphere(ia)===!1)return;Lu.copy(r).invert(),Os.copy(e.ray).applyMatrix4(Lu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let m=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=m,p=g-1;v<p;v+=h){let l=u.getX(v),x=u.getX(v+1),S=ra(this,e,Os,c,l,x,v);S&&t.push(S)}if(this.isLineLoop){let v=u.getX(g-1),p=u.getX(m),l=ra(this,e,Os,c,v,p,g-1);l&&t.push(l)}}else{let m=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=m,p=g-1;v<p;v+=h){let l=ra(this,e,Os,c,v,v+1,v);l&&t.push(l)}if(this.isLineLoop){let v=ra(this,e,Os,c,g-1,m,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ra(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(_a.fromBufferAttribute(a,r),Ma.fromBufferAttribute(a,s),t.distanceSqToSegment(_a,Ma,Ec,Du)>i)return;Ec.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(Ec);if(!(h<e.near||h>e.far))return{distance:h,point:Du.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Uu=new k,Nu=new k,er=class extends $s{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Uu.fromBufferAttribute(t,r),Nu.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Uu.distanceTo(Nu);e.setAttribute("lineDistance",new ft(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var wr=class extends Bt{constructor(e,t,i=rr,r,s,o,a=On,c=On,h,u=is,f=1){if(u!==is&&u!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,r,s,o,a,c,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new os(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ks=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var hs=class n extends wt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let h=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],d=[],m=[],g=0,v=[],p=i/2,l=0;x(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new ft(f,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(m,2));function x(){let M=new k,_=new k,y=0,w=(t-e)/i;for(let T=0;T<=s;T++){let b=[],E=T/s,I=E*(t-e)+e;for(let C=0;C<=r;C++){let P=C/r,D=P*c+a,O=Math.sin(D),N=Math.cos(D);_.x=I*O,_.y=-E*i+p,_.z=I*N,f.push(_.x,_.y,_.z),M.set(O,w,N).normalize(),d.push(M.x,M.y,M.z),m.push(P,1-E),b.push(g++)}v.push(b)}for(let T=0;T<r;T++)for(let b=0;b<s;b++){let E=v[b][T],I=v[b+1][T],C=v[b+1][T+1],P=v[b][T+1];(e>0||b!==0)&&(u.push(E,I,P),y+=3),(t>0||b!==s-1)&&(u.push(I,C,P),y+=3)}h.addGroup(l,y,0),l+=y}function S(M){let _=g,y=new lt,w=new k,T=0,b=M===!0?e:t,E=M===!0?1:-1;for(let C=1;C<=r;C++)f.push(0,p*E,0),d.push(0,E,0),m.push(.5,.5),g++;let I=g;for(let C=0;C<=r;C++){let D=C/r*c+a,O=Math.cos(D),N=Math.sin(D);w.x=b*N,w.y=p*E,w.z=b*O,f.push(w.x,w.y,w.z),d.push(0,E,0),y.x=O*.5+.5,y.y=N*.5*E+.5,m.push(y.x,y.y),g++}for(let C=0;C<r;C++){let P=_+C,D=I+C;M===!0?u.push(D,D+1,P):u.push(D+1,D,P),T+=3}h.addGroup(l,T,M===!0?1:2),l+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},us=class n extends hs{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var sa=new k,oa=new k,Ac=new k,aa=new Ai,js=class extends wt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(es*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,h=[0,0,0],u=["a","b","c"],f=new Array(3),d={},m=[];for(let g=0;g<c;g+=3){o?(h[0]=o.getX(g),h[1]=o.getX(g+1),h[2]=o.getX(g+2)):(h[0]=g,h[1]=g+1,h[2]=g+2);let{a:v,b:p,c:l}=aa;if(v.fromBufferAttribute(a,h[0]),p.fromBufferAttribute(a,h[1]),l.fromBufferAttribute(a,h[2]),aa.getNormal(Ac),f[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,f[1]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,f[2]=`${Math.round(l.x*r)},${Math.round(l.y*r)},${Math.round(l.z*r)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let x=0;x<3;x++){let S=(x+1)%3,M=f[x],_=f[S],y=aa[u[x]],w=aa[u[S]],T=`${M}_${_}`,b=`${_}_${M}`;b in d&&d[b]?(Ac.dot(d[b].normal)<=s&&(m.push(y.x,y.y,y.z),m.push(w.x,w.y,w.z)),d[b]=null):T in d||(d[T]={index0:h[x],index1:h[S],normal:Ac.clone()})}}for(let g in d)if(d[g]){let{index0:v,index1:p}=d[g];sa.fromBufferAttribute(a,v),oa.fromBufferAttribute(a,p),m.push(sa.x,sa.y,sa.z),m.push(oa.x,oa.y,oa.z)}this.setAttribute("position",new ft(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var jn=class n extends wt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),h=a+1,u=c+1,f=e/a,d=t/c,m=[],g=[],v=[],p=[];for(let l=0;l<u;l++){let x=l*d-o;for(let S=0;S<h;S++){let M=S*f-s;g.push(M,-x,0),v.push(0,0,1),p.push(S/a),p.push(1-l/c)}}for(let l=0;l<c;l++)for(let x=0;x<a;x++){let S=x+h*l,M=x+h*(l+1),_=x+1+h*(l+1),y=x+1+h*l;m.push(S,M,y),m.push(M,_,y)}this.setIndex(m),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(v,3)),this.setAttribute("uv",new ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var fs=class n extends wt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),h=0,u=[],f=new k,d=new k,m=[],g=[],v=[],p=[];for(let l=0;l<=i;l++){let x=[],S=l/i,M=0;l===0&&o===0?M=.5/t:l===i&&c===Math.PI&&(M=-.5/t);for(let _=0;_<=t;_++){let y=_/t;f.x=-e*Math.cos(r+y*s)*Math.sin(o+S*a),f.y=e*Math.cos(o+S*a),f.z=e*Math.sin(r+y*s)*Math.sin(o+S*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),p.push(y+M,1-S),x.push(h++)}u.push(x)}for(let l=0;l<i;l++)for(let x=0;x<t;x++){let S=u[l][x+1],M=u[l][x],_=u[l+1][x],y=u[l+1][x+1];(l!==0||o>0)&&m.push(S,M,y),(l!==i-1||c<Math.PI)&&m.push(M,_,y)}this.setIndex(m),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(v,3)),this.setAttribute("uv",new ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ds=class extends Ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sa=class extends Ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function la(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Zm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Tr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ba=class extends Tr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rc,endingEnd:Rc}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ic:s=e,a=2*t-i;break;case Pc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ic:o=e,c=2*i-t;break;case Pc:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let h=(i-t)*.5,u=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(i-t)/(r-t),v=g*g,p=v*g,l=-d*p+2*d*v-d*g,x=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*g+1,S=(-1-m)*p+(1.5+m)*v+.5*g,M=m*p-m*v;for(let _=0;_!==a;++_)s[_]=l*o[u+_]+x*o[h+_]+S*o[c+_]+M*o[f+_];return s}},wa=class extends Tr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,u=(i-t)/(r-t),f=1-u;for(let d=0;d!==a;++d)s[d]=o[h+d]*f+o[c+d]*u;return s}},Ta=class extends Tr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Rn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=la(t,this.TimeBufferType),this.values=la(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:la(e.times,Array),values:la(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ba(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ks:t=this.InterpolantFactoryMethodDiscrete;break;case pa:t=this.InterpolantFactoryMethodLinear;break;case ha:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ks;case this.InterpolantFactoryMethodLinear:return pa;case this.InterpolantFactoryMethodSmooth:return ha}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&Zm(r))for(let a=0,c=r.length;a!==c;++a){let h=r[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ha,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,h=e[a],u=e[a+1];if(h!==u&&(a!==1||h!==e[0]))if(r)c=!0;else{let f=a*i,d=f-i,m=f+i;for(let g=0;g!==i;++g){let v=t[f+g];if(v!==t[d+g]||v!==t[m+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*i,d=o*i;for(let m=0;m!==i;++m)t[d+m]=t[f+m]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,h=0;h!==i;++h)t[c+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=pa;var tr=class extends Rn{constructor(e,t,i){super(e,t,i)}};tr.prototype.ValueTypeName="bool";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=ks;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends Rn{constructor(e,t,i,r){super(e,t,i,r)}};Ea.prototype.ValueTypeName="color";var Aa=class extends Rn{constructor(e,t,i,r){super(e,t,i,r)}};Aa.prototype.ValueTypeName="number";var Ca=class extends Tr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),h=e*a;for(let u=h+a;h!==u;h+=4)xn.slerpFlat(s,0,o,h-a,o,h,c);return s}},Qs=class extends Rn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Ca(this.times,this.values,this.getValueSize(),e)}};Qs.prototype.ValueTypeName="quaternion";Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var nr=class extends Rn{constructor(e,t,i){super(e,t,i)}};nr.prototype.ValueTypeName="string";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=ks;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends Rn{constructor(e,t,i,r){super(e,t,i,r)}};Ra.prototype.ValueTypeName="vector";var Ia=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return h.push(u,f),this},this.removeHandler=function(u){let f=h.indexOf(u);return f!==-1&&h.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=h.length;f<d;f+=2){let m=h[f],g=h[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},If=new Ia,Pa=class{constructor(e){this.manager=e!==void 0?e:If,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Pa.DEFAULT_MATERIAL_NAME="__DEFAULT";var oi=class extends qs{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,o=s+h*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var La=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var nh="\\[\\]\\.:\\/",Jm=new RegExp("["+nh+"]","g"),ih="[^"+nh+"]",$m="[^"+nh.replace("\\.","")+"]",Km=/((?:WC+[\/:])*)/.source.replace("WC",ih),jm=/(WCOD+)?/.source.replace("WCOD",$m),Qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ih),eg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ih),tg=new RegExp("^"+Km+jm+Qm+eg+"$"),ng=["material","materials","bones","map"],Uc=class{constructor(e,t,i){let r=i||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},_t=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jm,"")}static parseTrackName(e){let t=tg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);ng.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[r];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Uc;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T_=new Float32Array(1);var Fu=new it,eo=class{constructor(e,t,i=0,r=1/0){this.ray=new as(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new ls,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Fu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fu),this}intersectObject(e,t=!0,i=[]){return Nc(e,this,i,t),i.sort(Ou),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Nc(e[r],this,i,t);return i.sort(Ou),i}};function Ou(n,e){return n.distance-e.distance}function Nc(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)Nc(s[o],e,t,!0)}}var to=class extends er{constructor(e=10,t=10,i=4473924,r=8947848){i=new He(i),r=new He(r);let s=t/2,o=e/t,a=e/2,c=[],h=[];for(let d=0,m=0,g=-a;d<=t;d++,g+=o){c.push(-a,0,g,a,0,g),c.push(g,0,-a,g,0,a);let v=d===s?i:r;v.toArray(h,m),m+=3,v.toArray(h,m),m+=3,v.toArray(h,m),m+=3,v.toArray(h,m),m+=3}let u=new wt;u.setAttribute("position",new ft(c,3)),u.setAttribute("color",new ft(h,3));let f=new si({vertexColors:!0,toneMapped:!1});super(u,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var no=class extends er{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new wt;s.setIndex(new St(i,1)),s.setAttribute("position",new ft(r,3)),super(s,new si({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}};var Bu=new k,ca,Cc,io=class extends yn{constructor(e=new k(0,0,1),t=new k(0,0,0),i=1,r=16776960,s=i*.2,o=s*.2){super(),this.type="ArrowHelper",ca===void 0&&(ca=new wt,ca.setAttribute("position",new ft([0,0,0,0,1,0],3)),Cc=new us(.5,1,5,1),Cc.translate(0,-.5,0)),this.position.copy(t),this.line=new $s(ca,new si({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Tt(Cc,new ji({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(i,s,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Bu.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Bu,t)}}setLength(e,t=e*.2,i=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(i,t,i),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},ro=class extends er{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new wt;r.setAttribute("position",new ft(t,3)),r.setAttribute("color",new ft(i,3));let s=new si({vertexColors:!0,toneMapped:!1});super(r,s),this.type="AxesHelper"}setColors(e,t,i){let r=new He,s=this.geometry.attributes.color.array;return r.set(e),r.toArray(s,0),r.toArray(s,3),r.set(t),r.toArray(s,6),r.toArray(s,9),r.set(i),r.toArray(s,12),r.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function rh(n,e,t,i){let r=ig(i);switch(t){case Yc:return n*e;case Jc:return n*e/r.components*r.byteLength;case Za:return n*e/r.components*r.byteLength;case $c:return n*e*2/r.components*r.byteLength;case Ja:return n*e*2/r.components*r.byteLength;case Zc:return n*e*3/r.components*r.byteLength;case zn:return n*e*4/r.components*r.byteLength;case $a:return n*e*4/r.components*r.byteLength;case ao:case lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case co:case ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ja:case el:return Math.max(n,16)*Math.max(e,8)/4;case Ka:case Qa:return Math.max(n,8)*Math.max(e,8)/2;case tl:case nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case il:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ol:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case al:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ll:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case cl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case hl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ul:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case fl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case dl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case pl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ml:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case gl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case vl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case xl:case yl:case _l:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ml:case Sl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case bl:case wl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ig(n){switch(n){case li:case Gc:return{byteLength:1,components:1};case ps:case Wc:case ms:return{byteLength:2,components:1};case qa:case Ya:return{byteLength:2,components:4};case rr:case Xa:case ci:return{byteLength:4,components:1};case Xc:case qc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ed(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function sg(n){let e=new WeakMap;function t(a,c){let h=a.array,u=a.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),a.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,a),f.length===0)n.bufferSubData(h,0,u);else{f.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<f.length;m++){let g=f[d],v=f[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,f[d]=v)}f.length=d+1;for(let m=0,g=f.length;m<g;m++){let v=f[m];n.bufferSubData(h,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=e.get(a);if(h===void 0)e.set(a,t(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,c),h.version=a.version}}return{get:r,remove:s,update:o}}var og=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ag=`#ifdef USE_ALPHAHASH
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
#endif`,lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ug=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fg=`#ifdef USE_AOMAP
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
#endif`,dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pg=`#ifdef USE_BATCHING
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
#endif`,mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yg=`#ifdef USE_IRIDESCENCE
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
#endif`,_g=`#ifdef USE_BUMPMAP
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ag=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rg=`#define PI 3.141592653589793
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
} // validated`,Ig=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pg=`vec3 transformedNormal = objectNormal;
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
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yg=`#ifdef USE_GRADIENTMAP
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
}`,Zg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kg=`uniform bool receiveShadow;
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
#endif`,jg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i0=`PhysicalMaterial material;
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
#endif`,r0=`struct PhysicalMaterial {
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
}`,s0=`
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
#endif`,o0=`#if defined( RE_IndirectDiffuse )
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
#endif`,a0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m0=`#if defined( USE_POINTS_UV )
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
#endif`,g0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M0=`#ifdef USE_MORPHTARGETS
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
#endif`,S0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,C0=`#ifdef USE_NORMALMAP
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
#endif`,R0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,N0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W0=`float getShadowMask() {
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
}`,X0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q0=`#ifdef USE_SKINNING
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
#endif`,Y0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z0=`#ifdef USE_SKINNING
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
#endif`,J0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,K0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q0=`#ifdef USE_TRANSMISSION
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
#endif`,ev=`#ifdef USE_TRANSMISSION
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
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ov=`uniform sampler2D t2D;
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
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uv=`#include <common>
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
}`,fv=`#if DEPTH_PACKING == 3200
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
}`,dv=`#define DISTANCE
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
}`,pv=`#define DISTANCE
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
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vv=`uniform float scale;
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
}`,xv=`uniform vec3 diffuse;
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
}`,yv=`#include <common>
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
}`,_v=`uniform vec3 diffuse;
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
}`,Mv=`#define LAMBERT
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
}`,Sv=`#define LAMBERT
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
}`,bv=`#define MATCAP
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
}`,wv=`#define MATCAP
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
}`,Tv=`#define NORMAL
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
}`,Ev=`#define NORMAL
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
}`,Av=`#define PHONG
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
}`,Cv=`#define PHONG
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
}`,Rv=`#define STANDARD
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
}`,Iv=`#define STANDARD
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
}`,Pv=`#define TOON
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
}`,Lv=`#define TOON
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
}`,Dv=`uniform float size;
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
}`,Uv=`uniform vec3 diffuse;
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
}`,Nv=`#include <common>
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
}`,Fv=`uniform vec3 color;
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
}`,Ov=`uniform float rotation;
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
}`,Bv=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:og,alphahash_pars_fragment:ag,alphamap_fragment:lg,alphamap_pars_fragment:cg,alphatest_fragment:hg,alphatest_pars_fragment:ug,aomap_fragment:fg,aomap_pars_fragment:dg,batching_pars_vertex:pg,batching_vertex:mg,begin_vertex:gg,beginnormal_vertex:vg,bsdfs:xg,iridescence_fragment:yg,bumpmap_pars_fragment:_g,clipping_planes_fragment:Mg,clipping_planes_pars_fragment:Sg,clipping_planes_pars_vertex:bg,clipping_planes_vertex:wg,color_fragment:Tg,color_pars_fragment:Eg,color_pars_vertex:Ag,color_vertex:Cg,common:Rg,cube_uv_reflection_fragment:Ig,defaultnormal_vertex:Pg,displacementmap_pars_vertex:Lg,displacementmap_vertex:Dg,emissivemap_fragment:Ug,emissivemap_pars_fragment:Ng,colorspace_fragment:Fg,colorspace_pars_fragment:Og,envmap_fragment:Bg,envmap_common_pars_fragment:kg,envmap_pars_fragment:zg,envmap_pars_vertex:Vg,envmap_physical_pars_fragment:jg,envmap_vertex:Hg,fog_vertex:Gg,fog_pars_vertex:Wg,fog_fragment:Xg,fog_pars_fragment:qg,gradientmap_pars_fragment:Yg,lightmap_pars_fragment:Zg,lights_lambert_fragment:Jg,lights_lambert_pars_fragment:$g,lights_pars_begin:Kg,lights_toon_fragment:Qg,lights_toon_pars_fragment:e0,lights_phong_fragment:t0,lights_phong_pars_fragment:n0,lights_physical_fragment:i0,lights_physical_pars_fragment:r0,lights_fragment_begin:s0,lights_fragment_maps:o0,lights_fragment_end:a0,logdepthbuf_fragment:l0,logdepthbuf_pars_fragment:c0,logdepthbuf_pars_vertex:h0,logdepthbuf_vertex:u0,map_fragment:f0,map_pars_fragment:d0,map_particle_fragment:p0,map_particle_pars_fragment:m0,metalnessmap_fragment:g0,metalnessmap_pars_fragment:v0,morphinstance_vertex:x0,morphcolor_vertex:y0,morphnormal_vertex:_0,morphtarget_pars_vertex:M0,morphtarget_vertex:S0,normal_fragment_begin:b0,normal_fragment_maps:w0,normal_pars_fragment:T0,normal_pars_vertex:E0,normal_vertex:A0,normalmap_pars_fragment:C0,clearcoat_normal_fragment_begin:R0,clearcoat_normal_fragment_maps:I0,clearcoat_pars_fragment:P0,iridescence_pars_fragment:L0,opaque_fragment:D0,packing:U0,premultiplied_alpha_fragment:N0,project_vertex:F0,dithering_fragment:O0,dithering_pars_fragment:B0,roughnessmap_fragment:k0,roughnessmap_pars_fragment:z0,shadowmap_pars_fragment:V0,shadowmap_pars_vertex:H0,shadowmap_vertex:G0,shadowmask_pars_fragment:W0,skinbase_vertex:X0,skinning_pars_vertex:q0,skinning_vertex:Y0,skinnormal_vertex:Z0,specularmap_fragment:J0,specularmap_pars_fragment:$0,tonemapping_fragment:K0,tonemapping_pars_fragment:j0,transmission_fragment:Q0,transmission_pars_fragment:ev,uv_pars_fragment:tv,uv_pars_vertex:nv,uv_vertex:iv,worldpos_vertex:rv,background_vert:sv,background_frag:ov,backgroundCube_vert:av,backgroundCube_frag:lv,cube_vert:cv,cube_frag:hv,depth_vert:uv,depth_frag:fv,distanceRGBA_vert:dv,distanceRGBA_frag:pv,equirect_vert:mv,equirect_frag:gv,linedashed_vert:vv,linedashed_frag:xv,meshbasic_vert:yv,meshbasic_frag:_v,meshlambert_vert:Mv,meshlambert_frag:Sv,meshmatcap_vert:bv,meshmatcap_frag:wv,meshnormal_vert:Tv,meshnormal_frag:Ev,meshphong_vert:Av,meshphong_frag:Cv,meshphysical_vert:Rv,meshphysical_frag:Iv,meshtoon_vert:Pv,meshtoon_frag:Lv,points_vert:Dv,points_frag:Uv,shadow_vert:Nv,shadow_frag:Fv,sprite_vert:Ov,sprite_frag:Bv},xe={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},hi={basic:{uniforms:on([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:on([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new He(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:on([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:on([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:on([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new He(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:on([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:on([xe.points,xe.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:on([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:on([xe.common,xe.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:on([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:on([xe.sprite,xe.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:on([xe.common,xe.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:on([xe.lights,xe.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};hi.physical={uniforms:on([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var Tl={r:0,b:0,g:0},Rr=new kn,kv=new it;function zv(n,e,t,i,r,s,o){let a=new He(0),c=s===!0?0:1,h,u,f=null,d=0,m=null;function g(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?t:e).get(M)),M}function v(S){let M=!1,_=g(S);_===null?l(a,c):_&&_.isColor&&(l(_,1),M=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(S,M){let _=g(M);_&&(_.isCubeTexture||_.mapping===so)?(u===void 0&&(u=new Tt(new Qi(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:Cr(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(y,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Rr.copy(M.backgroundRotation),Rr.x*=-1,Rr.y*=-1,Rr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Rr.y*=-1,Rr.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(kv.makeRotationFromEuler(Rr)),u.material.toneMapped=st.getTransfer(_.colorSpace)!==pt,(f!==_||d!==_.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,f=_,d=_.version,m=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new Tt(new jn(2,2),new Qt({name:"BackgroundMaterial",uniforms:Cr(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=st.getTransfer(_.colorSpace)!==pt,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||d!==_.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,f=_,d=_.version,m=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function l(S,M){S.getRGB(Tl,th(n)),i.buffers.color.setClear(Tl.r,Tl.g,Tl.b,M,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),c=M,l(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,l(a,c)},render:v,addToRenderList:p,dispose:x}}function Vv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(E,I,C,P,D){let O=!1,N=f(P,C,I);s!==N&&(s=N,h(s.object)),O=m(E,P,C,D),O&&g(E,P,C,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,M(E,I,C,P),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return n.createVertexArray()}function h(E){return n.bindVertexArray(E)}function u(E){return n.deleteVertexArray(E)}function f(E,I,C){let P=C.wireframe===!0,D=i[E.id];D===void 0&&(D={},i[E.id]=D);let O=D[I.id];O===void 0&&(O={},D[I.id]=O);let N=O[P];return N===void 0&&(N=d(c()),O[P]=N),N}function d(E){let I=[],C=[],P=[];for(let D=0;D<t;D++)I[D]=0,C[D]=0,P[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:C,attributeDivisors:P,object:E,attributes:{},index:null}}function m(E,I,C,P){let D=s.attributes,O=I.attributes,N=0,X=C.getAttributes();for(let z in X)if(X[z].location>=0){let te=D[z],H=O[z];if(H===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(H=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(H=E.instanceColor)),te===void 0||te.attribute!==H||H&&te.data!==H.data)return!0;N++}return s.attributesNum!==N||s.index!==P}function g(E,I,C,P){let D={},O=I.attributes,N=0,X=C.getAttributes();for(let z in X)if(X[z].location>=0){let te=O[z];te===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(te=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(te=E.instanceColor));let H={};H.attribute=te,te&&te.data&&(H.data=te.data),D[z]=H,N++}s.attributes=D,s.attributesNum=N,s.index=P}function v(){let E=s.newAttributes;for(let I=0,C=E.length;I<C;I++)E[I]=0}function p(E){l(E,0)}function l(E,I){let C=s.newAttributes,P=s.enabledAttributes,D=s.attributeDivisors;C[E]=1,P[E]===0&&(n.enableVertexAttribArray(E),P[E]=1),D[E]!==I&&(n.vertexAttribDivisor(E,I),D[E]=I)}function x(){let E=s.newAttributes,I=s.enabledAttributes;for(let C=0,P=I.length;C<P;C++)I[C]!==E[C]&&(n.disableVertexAttribArray(C),I[C]=0)}function S(E,I,C,P,D,O,N){N===!0?n.vertexAttribIPointer(E,I,C,D,O):n.vertexAttribPointer(E,I,C,P,D,O)}function M(E,I,C,P){v();let D=P.attributes,O=C.getAttributes(),N=I.defaultAttributeValues;for(let X in O){let z=O[X];if(z.location>=0){let j=D[X];if(j===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(j=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(j=E.instanceColor)),j!==void 0){let te=j.normalized,H=j.itemSize,ee=e.get(j);if(ee===void 0)continue;let ce=ee.buffer,he=ee.type,fe=ee.bytesPerElement,F=he===n.INT||he===n.UNSIGNED_INT||j.gpuType===Xa;if(j.isInterleavedBufferAttribute){let W=j.data,J=W.stride,ie=j.offset;if(W.isInstancedInterleavedBuffer){for(let pe=0;pe<z.locationSize;pe++)l(z.location+pe,W.meshPerAttribute);E.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let pe=0;pe<z.locationSize;pe++)p(z.location+pe);n.bindBuffer(n.ARRAY_BUFFER,ce);for(let pe=0;pe<z.locationSize;pe++)S(z.location+pe,H/z.locationSize,he,te,J*fe,(ie+H/z.locationSize*pe)*fe,F)}else{if(j.isInstancedBufferAttribute){for(let W=0;W<z.locationSize;W++)l(z.location+W,j.meshPerAttribute);E.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let W=0;W<z.locationSize;W++)p(z.location+W);n.bindBuffer(n.ARRAY_BUFFER,ce);for(let W=0;W<z.locationSize;W++)S(z.location+W,H/z.locationSize,he,te,H*fe,H/z.locationSize*W*fe,F)}}else if(N!==void 0){let te=N[X];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(z.location,te);break;case 3:n.vertexAttrib3fv(z.location,te);break;case 4:n.vertexAttrib4fv(z.location,te);break;default:n.vertexAttrib1fv(z.location,te)}}}}x()}function _(){T();for(let E in i){let I=i[E];for(let C in I){let P=I[C];for(let D in P)u(P[D].object),delete P[D];delete I[C]}delete i[E]}}function y(E){if(i[E.id]===void 0)return;let I=i[E.id];for(let C in I){let P=I[C];for(let D in P)u(P[D].object),delete P[D];delete I[C]}delete i[E.id]}function w(E){for(let I in i){let C=i[I];if(C[E.id]===void 0)continue;let P=C[E.id];for(let D in P)u(P[D].object),delete P[D];delete C[E.id]}}function T(){b(),o=!0,s!==r&&(s=r,h(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:b,dispose:_,releaseStatesOfGeometry:y,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function Hv(n,e,t){let i;function r(h){i=h}function s(h,u){n.drawArrays(i,h,u),t.update(u,i,1)}function o(h,u,f){f!==0&&(n.drawArraysInstanced(i,h,u,f),t.update(u,i,f))}function a(h,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,u,0,f);let m=0;for(let g=0;g<f;g++)m+=u[g];t.update(m,i,1)}function c(h,u,f,d){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<h.length;g++)o(h[g],u[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(i,h,0,u,0,d,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v]*d[v];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Gv(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==zn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let T=w===ms&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==li&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ci&&!T)}function c(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",u=c(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),l=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=g>0,y=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:l,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:_,maxSamples:y}}function Wv(n){let e=this,t=null,i=0,r=!1,s=!1,o=new An,a=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let m=f.length!==0||d||i!==0||r;return r=d,i=f.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,m){let g=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,l=n.get(f);if(!r||g===null||g.length===0||s&&!p)s?u(null):h();else{let x=s?0:i,S=x*4,M=l.clippingState||null;c.value=M,M=u(g,d,S,m);for(let _=0;_!==S;++_)M[_]=t[_];l.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,m,g){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=c.value,g!==!0||p===null){let l=m+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<l)&&(p=new Float32Array(l));for(let S=0,M=m;S!==v;++S,M+=4)o.copy(f[S]).applyMatrix4(x,a),o.normal.toArray(p,M),p[M+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function Xv(n){let e=new WeakMap;function t(o,a){return a===Ha?o.mapping=Er:a===Ga&&(o.mapping=Ar),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ha||a===Ga)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new ya(c.height);return h.fromEquirectangularTexture(n,o),e.set(o,h),o.addEventListener("dispose",r),t(h.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var _s=4,Pf=[.125,.215,.35,.446,.526,.582],Lr=20,sh=new oi,Lf=new He,oh=null,ah=0,lh=0,ch=!1,Pr=(1+Math.sqrt(5))/2,ys=1/Pr,Df=[new k(-Pr,ys,0),new k(Pr,ys,0),new k(-ys,0,Pr),new k(ys,0,Pr),new k(0,Pr,-ys),new k(0,Pr,ys),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],qv=new k,Cl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=qv}=s;oh=this._renderer.getRenderTarget(),ah=this._renderer.getActiveCubeFace(),lh=this._renderer.getActiveMipmapLevel(),ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ff(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(oh,ah,lh),this._renderer.xr.enabled=ch,e.scissorTest=!1,El(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Er||e.mapping===Ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),oh=this._renderer.getRenderTarget(),ah=this._renderer.getActiveCubeFace(),lh=this._renderer.getActiveMipmapLevel(),ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:$n,minFilter:$n,generateMipmaps:!1,type:ms,format:zn,colorSpace:br,depthBuffer:!1},r=Uf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uf(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yv(s)),this._blurMaterial=Zv(s,e,t)}return r}_compileMaterial(e){let t=new Tt(this._lodPlanes[0],e);this._renderer.compile(t,sh)}_sceneToCubeUV(e,t,i,r,s){let c=new jt(90,1,t,i),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,m=f.toneMapping;f.getClearColor(Lf),f.toneMapping=Di,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let v=new ji({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),p=new Tt(new Qi,v),l=!1,x=e.background;x?x.isColor&&(v.color.copy(x),e.background=null,l=!0):(v.color.copy(Lf),l=!0);for(let S=0;S<6;S++){let M=S%3;M===0?(c.up.set(0,h[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[S],s.y,s.z)):M===1?(c.up.set(0,0,h[S]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[S],s.z)):(c.up.set(0,h[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[S]));let _=this._cubeSize;El(r,M*_,S>2?_:0,_,_),f.setRenderTarget(r),l&&f.render(p,c),f.render(e,c)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=m,f.autoClear=d,e.background=x}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Er||e.mapping===Ar;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ff()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Tt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;El(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,sh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Df[(r-s-1)%Df.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Tt(this._lodPlanes[r],h),d=h.uniforms,m=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Lr-1),v=s/g,p=isFinite(s)?1+Math.floor(u*v):Lr;p>Lr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Lr}`);let l=[],x=0;for(let w=0;w<Lr;++w){let T=w/v,b=Math.exp(-T*T/2);l.push(b),w===0?x+=b:w<p&&(x+=2*b)}for(let w=0;w<l.length;w++)l[w]=l[w]/x;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=l,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-i;let M=this._sizeLods[r],_=3*M*(r>S-_s?r-S+_s:0),y=4*(this._cubeSize-M);El(t,_,y,3*M,2*M),c.setRenderTarget(t),c.render(f,sh)}};function Yv(n){let e=[],t=[],i=[],r=n,s=n-_s+1+Pf.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-_s?c=Pf[o-n+_s-1]:o===0&&(c=0),i.push(c);let h=1/(a-2),u=-h,f=1+h,d=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,g=6,v=3,p=2,l=1,x=new Float32Array(v*g*m),S=new Float32Array(p*g*m),M=new Float32Array(l*g*m);for(let y=0;y<m;y++){let w=y%3*2/3-1,T=y>2?0:-1,b=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];x.set(b,v*g*y),S.set(d,p*g*y);let E=[y,y,y,y,y,y];M.set(E,l*g*y)}let _=new wt;_.setAttribute("position",new St(x,v)),_.setAttribute("uv",new St(S,p)),_.setAttribute("faceIndex",new St(M,l)),e.push(_),r>_s&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Uf(n,e,t){let i=new Bn(n,e,t);return i.texture.mapping=so,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function El(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Zv(n,e,t){let i=new Float32Array(Lr),r=new k(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:Lr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:yh(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Nf(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yh(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Ff(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function yh(){return`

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
	`}function Jv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,h=c===Ha||c===Ga,u=c===Er||c===Ar;if(h||u){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Cl(n)),f=h?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let m=a.image;return h&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new Cl(n)),f=h?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0,h=6;for(let u=0;u<h;u++)a[u]!==void 0&&c++;return c===h}function s(a){let c=a.target;c.removeEventListener("dispose",s);let h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function $v(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ss("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Kv(n,e,t,i){let r={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let m=s.get(d);m&&(e.remove(m),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let m in d)e.update(d[m],n.ARRAY_BUFFER)}function h(f){let d=[],m=f.index,g=f.attributes.position,v=0;if(m!==null){let x=m.array;v=m.version;for(let S=0,M=x.length;S<M;S+=3){let _=x[S+0],y=x[S+1],w=x[S+2];d.push(_,y,y,w,w,_)}}else if(g!==void 0){let x=g.array;v=g.version;for(let S=0,M=x.length/3-1;S<M;S+=3){let _=S+0,y=S+1,w=S+2;d.push(_,y,y,w,w,_)}}else return;let p=new(eh(d)?Xs:Ws)(d,1);p.version=v;let l=s.get(f);l&&e.remove(l),s.set(f,p)}function u(f){let d=s.get(f);if(d){let m=f.index;m!==null&&d.version<m.version&&h(f)}else h(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function jv(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,m){n.drawElements(i,m,s,d*o),t.update(m,i,1)}function h(d,m,g){g!==0&&(n.drawElementsInstanced(i,m,s,d*o,g),t.update(m,i,g))}function u(d,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,d,0,g);let p=0;for(let l=0;l<g;l++)p+=m[l];t.update(p,i,1)}function f(d,m,g,v){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let l=0;l<d.length;l++)h(d[l]/o,m[l],v[l]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,s,d,0,v,0,g);let l=0;for(let x=0;x<g;x++)l+=m[x]*v[x];t.update(l,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Qv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function ex(n,e,t){let i=new WeakMap,r=new bt;function s(o,a,c){let h=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==f){let b=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],l=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],S=0;m===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let M=a.attributes.position.count*S,_=1;M>e.maxTextureSize&&(_=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let y=new Float32Array(M*_*4*f),w=new Gs(y,M,_,f);w.type=ci,w.needsUpdate=!0;let T=S*4;for(let E=0;E<f;E++){let I=p[E],C=l[E],P=x[E],D=M*_*4*E;for(let O=0;O<I.count;O++){let N=O*T;m===!0&&(r.fromBufferAttribute(I,O),y[D+N+0]=r.x,y[D+N+1]=r.y,y[D+N+2]=r.z,y[D+N+3]=0),g===!0&&(r.fromBufferAttribute(C,O),y[D+N+4]=r.x,y[D+N+5]=r.y,y[D+N+6]=r.z,y[D+N+7]=0),v===!0&&(r.fromBufferAttribute(P,O),y[D+N+8]=r.x,y[D+N+9]=r.y,y[D+N+10]=r.z,y[D+N+11]=P.itemSize===4?r.w:1)}}d={count:f,texture:w,size:new lt(M,_)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<h.length;v++)m+=h[v];let g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function tx(n,e,t,i){let r=new WeakMap;function s(c){let h=i.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:o}}var td=new Bt,Of=new wr(1,1),nd=new Gs,id=new va,rd=new Ys,Bf=[],kf=[],zf=new Float32Array(16),Vf=new Float32Array(9),Hf=new Float32Array(4);function Ss(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Bf[r];if(s===void 0&&(s=new Float32Array(r),Bf[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Il(n,e){let t=kf[e];t===void 0&&(t=new Int32Array(e),kf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function nx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ix(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2fv(this.addr,e),zt(t,e)}}function rx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;n.uniform3fv(this.addr,e),zt(t,e)}}function sx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4fv(this.addr,e),zt(t,e)}}function ox(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,i))return;Hf.set(i),n.uniformMatrix2fv(this.addr,!1,Hf),zt(t,i)}}function ax(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,i))return;Vf.set(i),n.uniformMatrix3fv(this.addr,!1,Vf),zt(t,i)}}function lx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,i))return;zf.set(i),n.uniformMatrix4fv(this.addr,!1,zf),zt(t,i)}}function cx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function hx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2iv(this.addr,e),zt(t,e)}}function ux(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3iv(this.addr,e),zt(t,e)}}function fx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4iv(this.addr,e),zt(t,e)}}function dx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function px(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2uiv(this.addr,e),zt(t,e)}}function mx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3uiv(this.addr,e),zt(t,e)}}function gx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4uiv(this.addr,e),zt(t,e)}}function vx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Of.compareFunction=Kc,s=Of):s=td,t.setTexture2D(e||s,r)}function xx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||id,r)}function yx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||rd,r)}function _x(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||nd,r)}function Mx(n){switch(n){case 5126:return nx;case 35664:return ix;case 35665:return rx;case 35666:return sx;case 35674:return ox;case 35675:return ax;case 35676:return lx;case 5124:case 35670:return cx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return fx;case 5125:return dx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return vx;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return yx;case 36289:case 36303:case 36311:case 36292:return _x}}function Sx(n,e){n.uniform1fv(this.addr,e)}function bx(n,e){let t=Ss(e,this.size,2);n.uniform2fv(this.addr,t)}function wx(n,e){let t=Ss(e,this.size,3);n.uniform3fv(this.addr,t)}function Tx(n,e){let t=Ss(e,this.size,4);n.uniform4fv(this.addr,t)}function Ex(n,e){let t=Ss(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ax(n,e){let t=Ss(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Cx(n,e){let t=Ss(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Rx(n,e){n.uniform1iv(this.addr,e)}function Ix(n,e){n.uniform2iv(this.addr,e)}function Px(n,e){n.uniform3iv(this.addr,e)}function Lx(n,e){n.uniform4iv(this.addr,e)}function Dx(n,e){n.uniform1uiv(this.addr,e)}function Ux(n,e){n.uniform2uiv(this.addr,e)}function Nx(n,e){n.uniform3uiv(this.addr,e)}function Fx(n,e){n.uniform4uiv(this.addr,e)}function Ox(n,e,t){let i=this.cache,r=e.length,s=Il(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||td,s[o])}function Bx(n,e,t){let i=this.cache,r=e.length,s=Il(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||id,s[o])}function kx(n,e,t){let i=this.cache,r=e.length,s=Il(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||rd,s[o])}function zx(n,e,t){let i=this.cache,r=e.length,s=Il(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||nd,s[o])}function Vx(n){switch(n){case 5126:return Sx;case 35664:return bx;case 35665:return wx;case 35666:return Tx;case 35674:return Ex;case 35675:return Ax;case 35676:return Cx;case 5124:case 35670:return Rx;case 35667:case 35671:return Ix;case 35668:case 35672:return Px;case 35669:case 35673:return Lx;case 5125:return Dx;case 36294:return Ux;case 36295:return Nx;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ox;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return kx;case 36289:case 36303:case 36311:case 36292:return zx}}var uh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Mx(t.type)}},fh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vx(t.type)}},dh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},hh=/(\w+)(\])?(\[|\.)?/g;function Gf(n,e){n.seq.push(e),n.map[e.id]=e}function Hx(n,e,t){let i=n.name,r=i.length;for(hh.lastIndex=0;;){let s=hh.exec(i),o=hh.lastIndex,a=s[1],c=s[2]==="]",h=s[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===r){Gf(t,h===void 0?new uh(a,n,e):new fh(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new dh(a),Gf(t,f)),t=f}}}var Ms=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Hx(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Wf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Gx=37297,Wx=0;function Xx(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Xf=new Ke;function qx(n){st._getMatrix(Xf,st.workingColorSpace,n);let e=`mat3( ${Xf.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case zs:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function qf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Xx(n.getShaderSource(e),a)}else return s}function Yx(n,e){let t=qx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Zx(n,e){let t;switch(e){case af:t="Linear";break;case lf:t="Reinhard";break;case cf:t="Cineon";break;case hf:t="ACESFilmic";break;case ff:t="AgX";break;case df:t="Neutral";break;case uf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Al=new k;function Jx(){st.getLuminanceCoefficients(Al);let n=Al.x.toFixed(4),e=Al.y.toFixed(4),t=Al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $x(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function Kx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function jx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function uo(n){return n!==""}function Yf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ph(n){return n.replace(Qx,ty)}var ey=new Map;function ty(n,e){let t=Qe[e];if(t===void 0){let i=ey.get(e);if(i!==void 0)t=Qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ph(t)}var ny=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jf(n){return n.replace(ny,iy)}function iy(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function $f(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function ry(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Oc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Vu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ai&&(e="SHADOWMAP_TYPE_VSM"),e}function sy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Er:case Ar:e="ENVMAP_TYPE_CUBE";break;case so:e="ENVMAP_TYPE_CUBE_UV";break}return e}function oy(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ar:e="ENVMAP_MODE_REFRACTION";break}return e}function ay(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Vc:e="ENVMAP_BLENDING_MULTIPLY";break;case sf:e="ENVMAP_BLENDING_MIX";break;case of:e="ENVMAP_BLENDING_ADD";break}return e}function ly(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function cy(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=ry(t),h=sy(t),u=oy(t),f=ay(t),d=ly(t),m=$x(t),g=Kx(s),v=r.createProgram(),p,l,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(uo).join(`
`),p.length>0&&(p+=`
`),l=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(uo).join(`
`),l.length>0&&(l+=`
`)):(p=[$f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),l=[$f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Di?Zx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,Yx("linearToOutputTexel",t.outputColorSpace),Jx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(uo).join(`
`)),o=ph(o),o=Yf(o,t),o=Zf(o,t),a=ph(a),a=Yf(a,t),a=Zf(a,t),o=Jf(o),a=Jf(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,l=["#define varying in",t.glslVersion===jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+l);let S=x+p+o,M=x+l+a,_=Wf(r,r.VERTEX_SHADER,S),y=Wf(r,r.FRAGMENT_SHADER,M);r.attachShader(v,_),r.attachShader(v,y),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function w(I){if(n.debug.checkShaderErrors){let C=r.getProgramInfoLog(v)||"",P=r.getShaderInfoLog(_)||"",D=r.getShaderInfoLog(y)||"",O=C.trim(),N=P.trim(),X=D.trim(),z=!0,j=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,_,y);else{let te=qf(r,_,"vertex"),H=qf(r,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+te+`
`+H)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(N===""||X==="")&&(j=!1);j&&(I.diagnostics={runnable:z,programLog:O,vertexShader:{log:N,prefix:p},fragmentShader:{log:X,prefix:l}})}r.deleteShader(_),r.deleteShader(y),T=new Ms(r,v),b=jx(r,v)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(v,Gx)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=y,this}var hy=0,mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new gh(e),t.set(e,i)),i}},gh=class{constructor(e){this.id=hy++,this.code=e,this.usedTimes=0}};function uy(n,e,t,i,r,s,o){let a=new ls,c=new mh,h=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures,m=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return h.add(b),b===0?"uv":`uv${b}`}function p(b,E,I,C,P){let D=C.fog,O=P.geometry,N=b.isMeshStandardMaterial?C.environment:null,X=(b.isMeshStandardMaterial?t:e).get(b.envMap||N),z=X&&X.mapping===so?X.image.height:null,j=g[b.type];b.precision!==null&&(m=r.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let te=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,H=te!==void 0?te.length:0,ee=0;O.morphAttributes.position!==void 0&&(ee=1),O.morphAttributes.normal!==void 0&&(ee=2),O.morphAttributes.color!==void 0&&(ee=3);let ce,he,fe,F;if(j){let ut=hi[j];ce=ut.vertexShader,he=ut.fragmentShader}else ce=b.vertexShader,he=b.fragmentShader,c.update(b),fe=c.getVertexShaderID(b),F=c.getFragmentShaderID(b);let W=n.getRenderTarget(),J=n.state.buffers.depth.getReversed(),ie=P.isInstancedMesh===!0,pe=P.isBatchedMesh===!0,Pe=!!b.map,nt=!!b.matcap,U=!!X,Ye=!!b.aoMap,ge=!!b.lightMap,we=!!b.bumpMap,Se=!!b.normalMap,ot=!!b.displacementMap,Te=!!b.emissiveMap,ze=!!b.metalnessMap,Nt=!!b.roughnessMap,xt=b.anisotropy>0,L=b.clearcoat>0,A=b.dispersion>0,q=b.iridescence>0,K=b.sheen>0,ne=b.transmission>0,$=xt&&!!b.anisotropyMap,Fe=L&&!!b.clearcoatMap,de=L&&!!b.clearcoatNormalMap,De=L&&!!b.clearcoatRoughnessMap,Ue=q&&!!b.iridescenceMap,ae=q&&!!b.iridescenceThicknessMap,Me=K&&!!b.sheenColorMap,Xe=K&&!!b.sheenRoughnessMap,Ne=!!b.specularMap,ye=!!b.specularColorMap,je=!!b.specularIntensityMap,B=ne&&!!b.transmissionMap,le=ne&&!!b.thicknessMap,me=!!b.gradientMap,Ce=!!b.alphaMap,se=b.alphaTest>0,Q=!!b.alphaHash,Ie=!!b.extensions,$e=Di;b.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&($e=n.toneMapping);let vt={shaderID:j,shaderType:b.type,shaderName:b.name,vertexShader:ce,fragmentShader:he,defines:b.defines,customVertexShaderID:fe,customFragmentShaderID:F,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:pe,batchingColor:pe&&P._colorsTexture!==null,instancing:ie,instancingColor:ie&&P.instanceColor!==null,instancingMorph:ie&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:W===null?n.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:br,alphaToCoverage:!!b.alphaToCoverage,map:Pe,matcap:nt,envMap:U,envMapMode:U&&X.mapping,envMapCubeUVHeight:z,aoMap:Ye,lightMap:ge,bumpMap:we,normalMap:Se,displacementMap:d&&ot,emissiveMap:Te,normalMapObjectSpace:Se&&b.normalMapType===xf,normalMapTangentSpace:Se&&b.normalMapType===vf,metalnessMap:ze,roughnessMap:Nt,anisotropy:xt,anisotropyMap:$,clearcoat:L,clearcoatMap:Fe,clearcoatNormalMap:de,clearcoatRoughnessMap:De,dispersion:A,iridescence:q,iridescenceMap:Ue,iridescenceThicknessMap:ae,sheen:K,sheenColorMap:Me,sheenRoughnessMap:Xe,specularMap:Ne,specularColorMap:ye,specularIntensityMap:je,transmission:ne,transmissionMap:B,thicknessMap:le,gradientMap:me,opaque:b.transparent===!1&&b.blending===Mr&&b.alphaToCoverage===!1,alphaMap:Ce,alphaTest:se,alphaHash:Q,combine:b.combine,mapUv:Pe&&v(b.map.channel),aoMapUv:Ye&&v(b.aoMap.channel),lightMapUv:ge&&v(b.lightMap.channel),bumpMapUv:we&&v(b.bumpMap.channel),normalMapUv:Se&&v(b.normalMap.channel),displacementMapUv:ot&&v(b.displacementMap.channel),emissiveMapUv:Te&&v(b.emissiveMap.channel),metalnessMapUv:ze&&v(b.metalnessMap.channel),roughnessMapUv:Nt&&v(b.roughnessMap.channel),anisotropyMapUv:$&&v(b.anisotropyMap.channel),clearcoatMapUv:Fe&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:de&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&v(b.sheenRoughnessMap.channel),specularMapUv:Ne&&v(b.specularMap.channel),specularColorMapUv:ye&&v(b.specularColorMap.channel),specularIntensityMapUv:je&&v(b.specularIntensityMap.channel),transmissionMapUv:B&&v(b.transmissionMap.channel),thicknessMapUv:le&&v(b.thicknessMap.channel),alphaMapUv:Ce&&v(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Se||xt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!O.attributes.uv&&(Pe||Ce),fog:!!D,useFog:b.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:J,skinning:P.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:ee,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:$e,decodeVideoTexture:Pe&&b.map.isVideoTexture===!0&&st.getTransfer(b.map.colorSpace)===pt,decodeVideoTextureEmissive:Te&&b.emissiveMap.isVideoTexture===!0&&st.getTransfer(b.emissiveMap.colorSpace)===pt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Yt,flipSided:b.side===hn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ie&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&b.extensions.multiDraw===!0||pe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return vt.vertexUv1s=h.has(1),vt.vertexUv2s=h.has(2),vt.vertexUv3s=h.has(3),h.clear(),vt}function l(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)E.push(I),E.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(x(E,b),S(E,b),E.push(n.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function x(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function S(b,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),b.push(a.mask)}function M(b){let E=g[b.type],I;if(E){let C=hi[E];I=Rf.clone(C.uniforms)}else I=b.uniforms;return I}function _(b,E){let I;for(let C=0,P=u.length;C<P;C++){let D=u[C];if(D.cacheKey===E){I=D,++I.usedTimes;break}}return I===void 0&&(I=new cy(n,E,b,s),u.push(I)),I}function y(b){if(--b.usedTimes===0){let E=u.indexOf(b);u[E]=u[u.length-1],u.pop(),b.destroy()}}function w(b){c.remove(b)}function T(){c.dispose()}return{getParameters:p,getProgramCacheKey:l,getUniforms:M,acquireProgram:_,releaseProgram:y,releaseShaderCache:w,programs:u,dispose:T}}function fy(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function dy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Kf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function jf(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,d,m,g,v,p){let l=n[e];return l===void 0?(l={id:f.id,object:f,geometry:d,material:m,groupOrder:g,renderOrder:f.renderOrder,z:v,group:p},n[e]=l):(l.id=f.id,l.object=f,l.geometry=d,l.material=m,l.groupOrder=g,l.renderOrder=f.renderOrder,l.z=v,l.group=p),e++,l}function a(f,d,m,g,v,p){let l=o(f,d,m,g,v,p);m.transmission>0?i.push(l):m.transparent===!0?r.push(l):t.push(l)}function c(f,d,m,g,v,p){let l=o(f,d,m,g,v,p);m.transmission>0?i.unshift(l):m.transparent===!0?r.unshift(l):t.unshift(l)}function h(f,d){t.length>1&&t.sort(f||dy),i.length>1&&i.sort(d||Kf),r.length>1&&r.sort(d||Kf)}function u(){for(let f=e,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:h}}function py(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new jf,n.set(i,[o])):r>=s.length?(o=new jf,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function my(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new He};break;case"SpotLight":t={position:new k,direction:new k,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function gy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var vy=0;function xy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function yy(n){let e=new my,t=gy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new k);let r=new k,s=new it,o=new it;function a(h){let u=0,f=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,g=0,v=0,p=0,l=0,x=0,S=0,M=0,_=0,y=0,w=0;h.sort(xy);for(let b=0,E=h.length;b<E;b++){let I=h[b],C=I.color,P=I.intensity,D=I.distance,O=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=C.r*P,f+=C.g*P,d+=C.b*P;else if(I.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(I.sh.coefficients[N],P);w++}else if(I.isDirectionalLight){let N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,z=t.get(I);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,i.directionalShadow[m]=z,i.directionalShadowMap[m]=O,i.directionalShadowMatrix[m]=I.shadow.matrix,x++}i.directional[m]=N,m++}else if(I.isSpotLight){let N=e.get(I);N.position.setFromMatrixPosition(I.matrixWorld),N.color.copy(C).multiplyScalar(P),N.distance=D,N.coneCos=Math.cos(I.angle),N.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),N.decay=I.decay,i.spot[v]=N;let X=I.shadow;if(I.map&&(i.spotLightMap[_]=I.map,_++,X.updateMatrices(I),I.castShadow&&y++),i.spotLightMatrix[v]=X.matrix,I.castShadow){let z=t.get(I);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,i.spotShadow[v]=z,i.spotShadowMap[v]=O,M++}v++}else if(I.isRectAreaLight){let N=e.get(I);N.color.copy(C).multiplyScalar(P),N.halfWidth.set(I.width*.5,0,0),N.halfHeight.set(0,I.height*.5,0),i.rectArea[p]=N,p++}else if(I.isPointLight){let N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),N.distance=I.distance,N.decay=I.decay,I.castShadow){let X=I.shadow,z=t.get(I);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,z.shadowCameraNear=X.camera.near,z.shadowCameraFar=X.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=I.shadow.matrix,S++}i.point[g]=N,g++}else if(I.isHemisphereLight){let N=e.get(I);N.skyColor.copy(I.color).multiplyScalar(P),N.groundColor.copy(I.groundColor).multiplyScalar(P),i.hemi[l]=N,l++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let T=i.hash;(T.directionalLength!==m||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==p||T.hemiLength!==l||T.numDirectionalShadows!==x||T.numPointShadows!==S||T.numSpotShadows!==M||T.numSpotMaps!==_||T.numLightProbes!==w)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=l,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=M+_-y,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=w,T.directionalLength=m,T.pointLength=g,T.spotLength=v,T.rectAreaLength=p,T.hemiLength=l,T.numDirectionalShadows=x,T.numPointShadows=S,T.numSpotShadows=M,T.numSpotMaps=_,T.numLightProbes=w,i.version=vy++)}function c(h,u){let f=0,d=0,m=0,g=0,v=0,p=u.matrixWorldInverse;for(let l=0,x=h.length;l<x;l++){let S=h[l];if(S.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),f++}else if(S.isSpotLight){let M=i.spot[m];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),m++}else if(S.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),o.identity(),s.copy(S.matrixWorld),s.premultiply(p),o.extractRotation(s),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){let M=i.hemi[v];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(p),v++}}}return{setup:a,setupView:c,state:i}}function Qf(n){let e=new yy(n),t=[],i=[];function r(u){h.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:h,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function _y(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Qf(n),e.set(r,[a])):s>=o.length?(a=new Qf(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var My=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sy=`uniform sampler2D shadow_pass;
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
}`;function by(n,e,t){let i=new Js,r=new lt,s=new lt,o=new bt,a=new ds({depthPacking:gf}),c=new Sa,h={},u=t.maxTextureSize,f={[Jn]:hn,[hn]:Jn,[Yt]:Yt},d=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:My,fragmentShader:Sy}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new wt;g.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Tt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oc;let l=this.type;this.render=function(y,w,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;let b=n.getRenderTarget(),E=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Li),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let P=l!==ai&&this.type===ai,D=l===ai&&this.type!==ai;for(let O=0,N=y.length;O<N;O++){let X=y[O],z=X.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let j=z.getFrameExtents();if(r.multiply(j),s.copy(z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/j.x),r.x=s.x*j.x,z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/j.y),r.y=s.y*j.y,z.mapSize.y=s.y)),z.map===null||P===!0||D===!0){let H=this.type!==ai?{minFilter:On,magFilter:On}:{};z.map!==null&&z.map.dispose(),z.map=new Bn(r.x,r.y,H),z.map.texture.name=X.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let te=z.getViewportCount();for(let H=0;H<te;H++){let ee=z.getViewport(H);o.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),C.viewport(o),z.updateMatrices(X,H),i=z.getFrustum(),M(w,T,z.camera,X,this.type)}z.isPointLightShadow!==!0&&this.type===ai&&x(z,T),z.needsUpdate=!1}l=this.type,p.needsUpdate=!1,n.setRenderTarget(b,E,I)};function x(y,w){let T=e.update(v);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,m.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Bn(r.x,r.y)),d.uniforms.shadow_pass.value=y.map.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(w,null,T,d,v,null),m.uniforms.shadow_pass.value=y.mapPass.texture,m.uniforms.resolution.value=y.mapSize,m.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(w,null,T,m,v,null)}function S(y,w,T,b){let E=null,I=T.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(I!==void 0)E=I;else if(E=T.isPointLight===!0?c:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let C=E.uuid,P=w.uuid,D=h[C];D===void 0&&(D={},h[C]=D);let O=D[P];O===void 0&&(O=E.clone(),D[P]=O,w.addEventListener("dispose",_)),E=O}if(E.visible=w.visible,E.wireframe=w.wireframe,b===ai?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:f[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,T.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let C=n.properties.get(E);C.light=T}return E}function M(y,w,T,b,E){if(y.visible===!1)return;if(y.layers.test(w.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&E===ai)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,y.matrixWorld);let P=e.update(y),D=y.material;if(Array.isArray(D)){let O=P.groups;for(let N=0,X=O.length;N<X;N++){let z=O[N],j=D[z.materialIndex];if(j&&j.visible){let te=S(y,j,b,E);y.onBeforeShadow(n,y,w,T,P,te,z),n.renderBufferDirect(T,null,P,te,y,z),y.onAfterShadow(n,y,w,T,P,te,z)}}}else if(D.visible){let O=S(y,D,b,E);y.onBeforeShadow(n,y,w,T,P,O,null),n.renderBufferDirect(T,null,P,O,y,null),y.onAfterShadow(n,y,w,T,P,O,null)}}let C=y.children;for(let P=0,D=C.length;P<D;P++)M(C[P],w,T,b,E)}function _(y){y.target.removeEventListener("dispose",_);for(let T in h){let b=h[T],E=y.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}var wy={[Na]:Fa,[Oa]:za,[Ba]:Va,[Sr]:ka,[Fa]:Na,[za]:Oa,[Va]:Ba,[ka]:Sr};function Ty(n,e){function t(){let B=!1,le=new bt,me=null,Ce=new bt(0,0,0,0);return{setMask:function(se){me!==se&&!B&&(n.colorMask(se,se,se,se),me=se)},setLocked:function(se){B=se},setClear:function(se,Q,Ie,$e,vt){vt===!0&&(se*=$e,Q*=$e,Ie*=$e),le.set(se,Q,Ie,$e),Ce.equals(le)===!1&&(n.clearColor(se,Q,Ie,$e),Ce.copy(le))},reset:function(){B=!1,me=null,Ce.set(-1,0,0,0)}}}function i(){let B=!1,le=!1,me=null,Ce=null,se=null;return{setReversed:function(Q){if(le!==Q){let Ie=e.get("EXT_clip_control");Q?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),le=Q;let $e=se;se=null,this.setClear($e)}},getReversed:function(){return le},setTest:function(Q){Q?W(n.DEPTH_TEST):J(n.DEPTH_TEST)},setMask:function(Q){me!==Q&&!B&&(n.depthMask(Q),me=Q)},setFunc:function(Q){if(le&&(Q=wy[Q]),Ce!==Q){switch(Q){case Na:n.depthFunc(n.NEVER);break;case Fa:n.depthFunc(n.ALWAYS);break;case Oa:n.depthFunc(n.LESS);break;case Sr:n.depthFunc(n.LEQUAL);break;case Ba:n.depthFunc(n.EQUAL);break;case ka:n.depthFunc(n.GEQUAL);break;case za:n.depthFunc(n.GREATER);break;case Va:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ce=Q}},setLocked:function(Q){B=Q},setClear:function(Q){se!==Q&&(le&&(Q=1-Q),n.clearDepth(Q),se=Q)},reset:function(){B=!1,me=null,Ce=null,se=null,le=!1}}}function r(){let B=!1,le=null,me=null,Ce=null,se=null,Q=null,Ie=null,$e=null,vt=null;return{setTest:function(ut){B||(ut?W(n.STENCIL_TEST):J(n.STENCIL_TEST))},setMask:function(ut){le!==ut&&!B&&(n.stencilMask(ut),le=ut)},setFunc:function(ut,_i,ri){(me!==ut||Ce!==_i||se!==ri)&&(n.stencilFunc(ut,_i,ri),me=ut,Ce=_i,se=ri)},setOp:function(ut,_i,ri){(Q!==ut||Ie!==_i||$e!==ri)&&(n.stencilOp(ut,_i,ri),Q=ut,Ie=_i,$e=ri)},setLocked:function(ut){B=ut},setClear:function(ut){vt!==ut&&(n.clearStencil(ut),vt=ut)},reset:function(){B=!1,le=null,me=null,Ce=null,se=null,Q=null,Ie=null,$e=null,vt=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,h=new WeakMap,u={},f={},d=new WeakMap,m=[],g=null,v=!1,p=null,l=null,x=null,S=null,M=null,_=null,y=null,w=new He(0,0,0),T=0,b=!1,E=null,I=null,C=null,P=null,D=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,X=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=X>=1):z.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=X>=2);let j=null,te={},H=n.getParameter(n.SCISSOR_BOX),ee=n.getParameter(n.VIEWPORT),ce=new bt().fromArray(H),he=new bt().fromArray(ee);function fe(B,le,me,Ce){let se=new Uint8Array(4),Q=n.createTexture();n.bindTexture(B,Q),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<me;Ie++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,Ce,0,n.RGBA,n.UNSIGNED_BYTE,se):n.texImage2D(le+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,se);return Q}let F={};F[n.TEXTURE_2D]=fe(n.TEXTURE_2D,n.TEXTURE_2D,1),F[n.TEXTURE_CUBE_MAP]=fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[n.TEXTURE_2D_ARRAY]=fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),F[n.TEXTURE_3D]=fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(n.DEPTH_TEST),o.setFunc(Sr),we(!1),Se(Fc),W(n.CULL_FACE),Ye(Li);function W(B){u[B]!==!0&&(n.enable(B),u[B]=!0)}function J(B){u[B]!==!1&&(n.disable(B),u[B]=!1)}function ie(B,le){return f[B]!==le?(n.bindFramebuffer(B,le),f[B]=le,B===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=le),B===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=le),!0):!1}function pe(B,le){let me=m,Ce=!1;if(B){me=d.get(le),me===void 0&&(me=[],d.set(le,me));let se=B.textures;if(me.length!==se.length||me[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,Ie=se.length;Q<Ie;Q++)me[Q]=n.COLOR_ATTACHMENT0+Q;me.length=se.length,Ce=!0}}else me[0]!==n.BACK&&(me[0]=n.BACK,Ce=!0);Ce&&n.drawBuffers(me)}function Pe(B){return g!==B?(n.useProgram(B),g=B,!0):!1}let nt={[$i]:n.FUNC_ADD,[Hu]:n.FUNC_SUBTRACT,[Gu]:n.FUNC_REVERSE_SUBTRACT};nt[Wu]=n.MIN,nt[Xu]=n.MAX;let U={[Ua]:n.ZERO,[qu]:n.ONE,[Yu]:n.SRC_COLOR,[ua]:n.SRC_ALPHA,[Qu]:n.SRC_ALPHA_SATURATE,[Ku]:n.DST_COLOR,[Ju]:n.DST_ALPHA,[Zu]:n.ONE_MINUS_SRC_COLOR,[ns]:n.ONE_MINUS_SRC_ALPHA,[ju]:n.ONE_MINUS_DST_COLOR,[$u]:n.ONE_MINUS_DST_ALPHA,[ef]:n.CONSTANT_COLOR,[tf]:n.ONE_MINUS_CONSTANT_COLOR,[nf]:n.CONSTANT_ALPHA,[rf]:n.ONE_MINUS_CONSTANT_ALPHA};function Ye(B,le,me,Ce,se,Q,Ie,$e,vt,ut){if(B===Li){v===!0&&(J(n.BLEND),v=!1);return}if(v===!1&&(W(n.BLEND),v=!0),B!==Da){if(B!==p||ut!==b){if((l!==$i||M!==$i)&&(n.blendEquation(n.FUNC_ADD),l=$i,M=$i),ut)switch(B){case Mr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bc:n.blendFunc(n.ONE,n.ONE);break;case kc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Mr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case kc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}x=null,S=null,_=null,y=null,w.set(0,0,0),T=0,p=B,b=ut}return}se=se||le,Q=Q||me,Ie=Ie||Ce,(le!==l||se!==M)&&(n.blendEquationSeparate(nt[le],nt[se]),l=le,M=se),(me!==x||Ce!==S||Q!==_||Ie!==y)&&(n.blendFuncSeparate(U[me],U[Ce],U[Q],U[Ie]),x=me,S=Ce,_=Q,y=Ie),($e.equals(w)===!1||vt!==T)&&(n.blendColor($e.r,$e.g,$e.b,vt),w.copy($e),T=vt),p=B,b=!1}function ge(B,le){B.side===Yt?J(n.CULL_FACE):W(n.CULL_FACE);let me=B.side===hn;le&&(me=!me),we(me),B.blending===Mr&&B.transparent===!1?Ye(Li):Ye(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),s.setMask(B.colorWrite);let Ce=B.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Te(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?W(n.SAMPLE_ALPHA_TO_COVERAGE):J(n.SAMPLE_ALPHA_TO_COVERAGE)}function we(B){E!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),E=B)}function Se(B){B!==ku?(W(n.CULL_FACE),B!==I&&(B===Fc?n.cullFace(n.BACK):B===zu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):J(n.CULL_FACE),I=B}function ot(B){B!==C&&(N&&n.lineWidth(B),C=B)}function Te(B,le,me){B?(W(n.POLYGON_OFFSET_FILL),(P!==le||D!==me)&&(n.polygonOffset(le,me),P=le,D=me)):J(n.POLYGON_OFFSET_FILL)}function ze(B){B?W(n.SCISSOR_TEST):J(n.SCISSOR_TEST)}function Nt(B){B===void 0&&(B=n.TEXTURE0+O-1),j!==B&&(n.activeTexture(B),j=B)}function xt(B,le,me){me===void 0&&(j===null?me=n.TEXTURE0+O-1:me=j);let Ce=te[me];Ce===void 0&&(Ce={type:void 0,texture:void 0},te[me]=Ce),(Ce.type!==B||Ce.texture!==le)&&(j!==me&&(n.activeTexture(me),j=me),n.bindTexture(B,le||F[B]),Ce.type=B,Ce.texture=le)}function L(){let B=te[j];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function A(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function q(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function K(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ne(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function de(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function De(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ue(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ae(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Me(B){ce.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),ce.copy(B))}function Xe(B){he.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),he.copy(B))}function Ne(B,le){let me=h.get(le);me===void 0&&(me=new WeakMap,h.set(le,me));let Ce=me.get(B);Ce===void 0&&(Ce=n.getUniformBlockIndex(le,B.name),me.set(B,Ce))}function ye(B,le){let Ce=h.get(le).get(B);c.get(le)!==Ce&&(n.uniformBlockBinding(le,Ce,B.__bindingPointIndex),c.set(le,Ce))}function je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},j=null,te={},f={},d=new WeakMap,m=[],g=null,v=!1,p=null,l=null,x=null,S=null,M=null,_=null,y=null,w=new He(0,0,0),T=0,b=!1,E=null,I=null,C=null,P=null,D=null,ce.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:W,disable:J,bindFramebuffer:ie,drawBuffers:pe,useProgram:Pe,setBlending:Ye,setMaterial:ge,setFlipSided:we,setCullFace:Se,setLineWidth:ot,setPolygonOffset:Te,setScissorTest:ze,activeTexture:Nt,bindTexture:xt,unbindTexture:L,compressedTexImage2D:A,compressedTexImage3D:q,texImage2D:Ue,texImage3D:ae,updateUBOMapping:Ne,uniformBlockBinding:ye,texStorage2D:de,texStorage3D:De,texSubImage2D:K,texSubImage3D:ne,compressedTexSubImage2D:$,compressedTexSubImage3D:Fe,scissor:Me,viewport:Xe,reset:je}}function Ey(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new lt,u=new WeakMap,f,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,A){return m?new OffscreenCanvas(L,A):Hs("canvas")}function v(L,A,q){let K=1,ne=xt(L);if((ne.width>q||ne.height>q)&&(K=q/Math.max(ne.width,ne.height)),K<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let $=Math.floor(K*ne.width),Fe=Math.floor(K*ne.height);f===void 0&&(f=g($,Fe));let de=A?g($,Fe):f;return de.width=$,de.height=Fe,de.getContext("2d").drawImage(L,0,0,$,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+$+"x"+Fe+")."),de}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),L;return L}function p(L){return L.generateMipmaps}function l(L){n.generateMipmap(L)}function x(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(L,A,q,K,ne=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let $=A;if(A===n.RED&&(q===n.FLOAT&&($=n.R32F),q===n.HALF_FLOAT&&($=n.R16F),q===n.UNSIGNED_BYTE&&($=n.R8)),A===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&($=n.R8UI),q===n.UNSIGNED_SHORT&&($=n.R16UI),q===n.UNSIGNED_INT&&($=n.R32UI),q===n.BYTE&&($=n.R8I),q===n.SHORT&&($=n.R16I),q===n.INT&&($=n.R32I)),A===n.RG&&(q===n.FLOAT&&($=n.RG32F),q===n.HALF_FLOAT&&($=n.RG16F),q===n.UNSIGNED_BYTE&&($=n.RG8)),A===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&($=n.RG8UI),q===n.UNSIGNED_SHORT&&($=n.RG16UI),q===n.UNSIGNED_INT&&($=n.RG32UI),q===n.BYTE&&($=n.RG8I),q===n.SHORT&&($=n.RG16I),q===n.INT&&($=n.RG32I)),A===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&($=n.RGB8UI),q===n.UNSIGNED_SHORT&&($=n.RGB16UI),q===n.UNSIGNED_INT&&($=n.RGB32UI),q===n.BYTE&&($=n.RGB8I),q===n.SHORT&&($=n.RGB16I),q===n.INT&&($=n.RGB32I)),A===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&($=n.RGBA8UI),q===n.UNSIGNED_SHORT&&($=n.RGBA16UI),q===n.UNSIGNED_INT&&($=n.RGBA32UI),q===n.BYTE&&($=n.RGBA8I),q===n.SHORT&&($=n.RGBA16I),q===n.INT&&($=n.RGBA32I)),A===n.RGB&&(q===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),A===n.RGBA){let Fe=ne?zs:st.getTransfer(K);q===n.FLOAT&&($=n.RGBA32F),q===n.HALF_FLOAT&&($=n.RGBA16F),q===n.UNSIGNED_BYTE&&($=Fe===pt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function M(L,A){let q;return L?A===null||A===rr||A===gs?q=n.DEPTH24_STENCIL8:A===ci?q=n.DEPTH32F_STENCIL8:A===ps&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===rr||A===gs?q=n.DEPTH_COMPONENT24:A===ci?q=n.DEPTH_COMPONENT32F:A===ps&&(q=n.DEPTH_COMPONENT16),q}function _(L,A){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==On&&L.minFilter!==$n?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function y(L){let A=L.target;A.removeEventListener("dispose",y),T(A),A.isVideoTexture&&u.delete(A)}function w(L){let A=L.target;A.removeEventListener("dispose",w),E(A)}function T(L){let A=i.get(L);if(A.__webglInit===void 0)return;let q=L.source,K=d.get(q);if(K){let ne=K[A.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&b(L),Object.keys(K).length===0&&d.delete(q)}i.remove(L)}function b(L){let A=i.get(L);n.deleteTexture(A.__webglTexture);let q=L.source,K=d.get(q);delete K[A.__cacheKey],o.memory.textures--}function E(L){let A=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(A.__webglFramebuffer[K]))for(let ne=0;ne<A.__webglFramebuffer[K].length;ne++)n.deleteFramebuffer(A.__webglFramebuffer[K][ne]);else n.deleteFramebuffer(A.__webglFramebuffer[K]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[K])}else{if(Array.isArray(A.__webglFramebuffer))for(let K=0;K<A.__webglFramebuffer.length;K++)n.deleteFramebuffer(A.__webglFramebuffer[K]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let K=0;K<A.__webglColorRenderbuffer.length;K++)A.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[K]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let q=L.textures;for(let K=0,ne=q.length;K<ne;K++){let $=i.get(q[K]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(q[K])}i.remove(L)}let I=0;function C(){I=0}function P(){let L=I;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),I+=1,L}function D(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function O(L,A){let q=i.get(L);if(L.isVideoTexture&&ze(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){let K=L.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(q,L,A);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+A)}function N(L,A){let q=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){F(q,L,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+A)}function X(L,A){let q=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){F(q,L,A);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+A)}function z(L,A){let q=i.get(L);if(L.version>0&&q.__version!==L.version){W(q,L,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+A)}let j={[fa]:n.REPEAT,[Ji]:n.CLAMP_TO_EDGE,[da]:n.MIRRORED_REPEAT},te={[On]:n.NEAREST,[pf]:n.NEAREST_MIPMAP_NEAREST,[oo]:n.NEAREST_MIPMAP_LINEAR,[$n]:n.LINEAR,[Wa]:n.LINEAR_MIPMAP_NEAREST,[ir]:n.LINEAR_MIPMAP_LINEAR},H={[yf]:n.NEVER,[Tf]:n.ALWAYS,[_f]:n.LESS,[Kc]:n.LEQUAL,[Mf]:n.EQUAL,[wf]:n.GEQUAL,[Sf]:n.GREATER,[bf]:n.NOTEQUAL};function ee(L,A){if(A.type===ci&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===$n||A.magFilter===Wa||A.magFilter===oo||A.magFilter===ir||A.minFilter===$n||A.minFilter===Wa||A.minFilter===oo||A.minFilter===ir)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,j[A.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,j[A.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,j[A.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,te[A.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,te[A.minFilter]),A.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,H[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===On||A.minFilter!==oo&&A.minFilter!==ir||A.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function ce(L,A){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",y));let K=A.source,ne=d.get(K);ne===void 0&&(ne={},d.set(K,ne));let $=D(A);if($!==L.__cacheKey){ne[$]===void 0&&(ne[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ne[$].usedTimes++;let Fe=ne[L.__cacheKey];Fe!==void 0&&(ne[L.__cacheKey].usedTimes--,Fe.usedTimes===0&&b(A)),L.__cacheKey=$,L.__webglTexture=ne[$].texture}return q}function he(L,A,q){return Math.floor(Math.floor(L/q)/A)}function fe(L,A,q,K){let $=L.updateRanges;if($.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,q,K,A.data);else{$.sort((ae,Me)=>ae.start-Me.start);let Fe=0;for(let ae=1;ae<$.length;ae++){let Me=$[Fe],Xe=$[ae],Ne=Me.start+Me.count,ye=he(Xe.start,A.width,4),je=he(Me.start,A.width,4);Xe.start<=Ne+1&&ye===je&&he(Xe.start+Xe.count-1,A.width,4)===ye?Me.count=Math.max(Me.count,Xe.start+Xe.count-Me.start):(++Fe,$[Fe]=Xe)}$.length=Fe+1;let de=n.getParameter(n.UNPACK_ROW_LENGTH),De=n.getParameter(n.UNPACK_SKIP_PIXELS),Ue=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let ae=0,Me=$.length;ae<Me;ae++){let Xe=$[ae],Ne=Math.floor(Xe.start/4),ye=Math.ceil(Xe.count/4),je=Ne%A.width,B=Math.floor(Ne/A.width),le=ye,me=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,je),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),t.texSubImage2D(n.TEXTURE_2D,0,je,B,le,me,q,K,A.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,de),n.pixelStorei(n.UNPACK_SKIP_PIXELS,De),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ue)}}function F(L,A,q){let K=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(K=n.TEXTURE_3D);let ne=ce(L,A),$=A.source;t.bindTexture(K,L.__webglTexture,n.TEXTURE0+q);let Fe=i.get($);if($.version!==Fe.__version||ne===!0){t.activeTexture(n.TEXTURE0+q);let de=st.getPrimaries(st.workingColorSpace),De=A.colorSpace===Ui?null:st.getPrimaries(A.colorSpace),Ue=A.colorSpace===Ui||de===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let ae=v(A.image,!1,r.maxTextureSize);ae=Nt(A,ae);let Me=s.convert(A.format,A.colorSpace),Xe=s.convert(A.type),Ne=S(A.internalFormat,Me,Xe,A.colorSpace,A.isVideoTexture);ee(K,A);let ye,je=A.mipmaps,B=A.isVideoTexture!==!0,le=Fe.__version===void 0||ne===!0,me=$.dataReady,Ce=_(A,ae);if(A.isDepthTexture)Ne=M(A.format===vs,A.type),le&&(B?t.texStorage2D(n.TEXTURE_2D,1,Ne,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,Ne,ae.width,ae.height,0,Me,Xe,null));else if(A.isDataTexture)if(je.length>0){B&&le&&t.texStorage2D(n.TEXTURE_2D,Ce,Ne,je[0].width,je[0].height);for(let se=0,Q=je.length;se<Q;se++)ye=je[se],B?me&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,ye.width,ye.height,Me,Xe,ye.data):t.texImage2D(n.TEXTURE_2D,se,Ne,ye.width,ye.height,0,Me,Xe,ye.data);A.generateMipmaps=!1}else B?(le&&t.texStorage2D(n.TEXTURE_2D,Ce,Ne,ae.width,ae.height),me&&fe(A,ae,Me,Xe)):t.texImage2D(n.TEXTURE_2D,0,Ne,ae.width,ae.height,0,Me,Xe,ae.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){B&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,Ne,je[0].width,je[0].height,ae.depth);for(let se=0,Q=je.length;se<Q;se++)if(ye=je[se],A.format!==zn)if(Me!==null)if(B){if(me)if(A.layerUpdates.size>0){let Ie=rh(ye.width,ye.height,A.format,A.type);for(let $e of A.layerUpdates){let vt=ye.data.subarray($e*Ie/ye.data.BYTES_PER_ELEMENT,($e+1)*Ie/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,$e,ye.width,ye.height,1,Me,vt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,ye.width,ye.height,ae.depth,Me,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,Ne,ye.width,ye.height,ae.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,ye.width,ye.height,ae.depth,Me,Xe,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,Ne,ye.width,ye.height,ae.depth,0,Me,Xe,ye.data)}else{B&&le&&t.texStorage2D(n.TEXTURE_2D,Ce,Ne,je[0].width,je[0].height);for(let se=0,Q=je.length;se<Q;se++)ye=je[se],A.format!==zn?Me!==null?B?me&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,ye.width,ye.height,Me,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,se,Ne,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?me&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,ye.width,ye.height,Me,Xe,ye.data):t.texImage2D(n.TEXTURE_2D,se,Ne,ye.width,ye.height,0,Me,Xe,ye.data)}else if(A.isDataArrayTexture)if(B){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,Ne,ae.width,ae.height,ae.depth),me)if(A.layerUpdates.size>0){let se=rh(ae.width,ae.height,A.format,A.type);for(let Q of A.layerUpdates){let Ie=ae.data.subarray(Q*se/ae.data.BYTES_PER_ELEMENT,(Q+1)*se/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,ae.width,ae.height,1,Me,Xe,Ie)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Me,Xe,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ne,ae.width,ae.height,ae.depth,0,Me,Xe,ae.data);else if(A.isData3DTexture)B?(le&&t.texStorage3D(n.TEXTURE_3D,Ce,Ne,ae.width,ae.height,ae.depth),me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Me,Xe,ae.data)):t.texImage3D(n.TEXTURE_3D,0,Ne,ae.width,ae.height,ae.depth,0,Me,Xe,ae.data);else if(A.isFramebufferTexture){if(le)if(B)t.texStorage2D(n.TEXTURE_2D,Ce,Ne,ae.width,ae.height);else{let se=ae.width,Q=ae.height;for(let Ie=0;Ie<Ce;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,Ne,se,Q,0,Me,Xe,null),se>>=1,Q>>=1}}else if(je.length>0){if(B&&le){let se=xt(je[0]);t.texStorage2D(n.TEXTURE_2D,Ce,Ne,se.width,se.height)}for(let se=0,Q=je.length;se<Q;se++)ye=je[se],B?me&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Me,Xe,ye):t.texImage2D(n.TEXTURE_2D,se,Ne,Me,Xe,ye);A.generateMipmaps=!1}else if(B){if(le){let se=xt(ae);t.texStorage2D(n.TEXTURE_2D,Ce,Ne,se.width,se.height)}me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,Xe,ae)}else t.texImage2D(n.TEXTURE_2D,0,Ne,Me,Xe,ae);p(A)&&l(K),Fe.__version=$.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function W(L,A,q){if(A.image.length!==6)return;let K=ce(L,A),ne=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+q);let $=i.get(ne);if(ne.version!==$.__version||K===!0){t.activeTexture(n.TEXTURE0+q);let Fe=st.getPrimaries(st.workingColorSpace),de=A.colorSpace===Ui?null:st.getPrimaries(A.colorSpace),De=A.colorSpace===Ui||Fe===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Ue=A.isCompressedTexture||A.image[0].isCompressedTexture,ae=A.image[0]&&A.image[0].isDataTexture,Me=[];for(let Q=0;Q<6;Q++)!Ue&&!ae?Me[Q]=v(A.image[Q],!0,r.maxCubemapSize):Me[Q]=ae?A.image[Q].image:A.image[Q],Me[Q]=Nt(A,Me[Q]);let Xe=Me[0],Ne=s.convert(A.format,A.colorSpace),ye=s.convert(A.type),je=S(A.internalFormat,Ne,ye,A.colorSpace),B=A.isVideoTexture!==!0,le=$.__version===void 0||K===!0,me=ne.dataReady,Ce=_(A,Xe);ee(n.TEXTURE_CUBE_MAP,A);let se;if(Ue){B&&le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,je,Xe.width,Xe.height);for(let Q=0;Q<6;Q++){se=Me[Q].mipmaps;for(let Ie=0;Ie<se.length;Ie++){let $e=se[Ie];A.format!==zn?Ne!==null?B?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ie,0,0,$e.width,$e.height,Ne,$e.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ie,je,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ie,0,0,$e.width,$e.height,Ne,ye,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ie,je,$e.width,$e.height,0,Ne,ye,$e.data)}}}else{if(se=A.mipmaps,B&&le){se.length>0&&Ce++;let Q=xt(Me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,je,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ae){B?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Me[Q].width,Me[Q].height,Ne,ye,Me[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,je,Me[Q].width,Me[Q].height,0,Ne,ye,Me[Q].data);for(let Ie=0;Ie<se.length;Ie++){let vt=se[Ie].image[Q].image;B?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ie+1,0,0,vt.width,vt.height,Ne,ye,vt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ie+1,je,vt.width,vt.height,0,Ne,ye,vt.data)}}else{B?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ne,ye,Me[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,je,Ne,ye,Me[Q]);for(let Ie=0;Ie<se.length;Ie++){let $e=se[Ie];B?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ie+1,0,0,Ne,ye,$e.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ie+1,je,Ne,ye,$e.image[Q])}}}p(A)&&l(n.TEXTURE_CUBE_MAP),$.__version=ne.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function J(L,A,q,K,ne,$){let Fe=s.convert(q.format,q.colorSpace),de=s.convert(q.type),De=S(q.internalFormat,Fe,de,q.colorSpace),Ue=i.get(A),ae=i.get(q);if(ae.__renderTarget=A,!Ue.__hasExternalTextures){let Me=Math.max(1,A.width>>$),Xe=Math.max(1,A.height>>$);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,$,De,Me,Xe,A.depth,0,Fe,de,null):t.texImage2D(ne,$,De,Me,Xe,0,Fe,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),Te(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,ne,ae.__webglTexture,0,ot(A)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,ne,ae.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(L,A,q){if(n.bindRenderbuffer(n.RENDERBUFFER,L),A.depthBuffer){let K=A.depthTexture,ne=K&&K.isDepthTexture?K.type:null,$=M(A.stencilBuffer,ne),Fe=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=ot(A);Te(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de,$,A.width,A.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,de,$,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,$,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Fe,n.RENDERBUFFER,L)}else{let K=A.textures;for(let ne=0;ne<K.length;ne++){let $=K[ne],Fe=s.convert($.format,$.colorSpace),de=s.convert($.type),De=S($.internalFormat,Fe,de,$.colorSpace),Ue=ot(A);q&&Te(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,De,A.width,A.height):Te(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ue,De,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,De,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pe(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(A.depthTexture);K.__renderTarget=A,(!K.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),O(A.depthTexture,0);let ne=K.__webglTexture,$=ot(A);if(A.depthTexture.format===is)Te(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(A.depthTexture.format===vs)Te(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Pe(L){let A=i.get(L),q=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let K=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),K){let ne=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,K.removeEventListener("dispose",ne)};K.addEventListener("dispose",ne),A.__depthDisposeCallback=ne}A.__boundDepthTexture=K}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let K=L.texture.mipmaps;K&&K.length>0?pe(A.__webglFramebuffer[0],L):pe(A.__webglFramebuffer,L)}else if(q){A.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[K]),A.__webglDepthbuffer[K]===void 0)A.__webglDepthbuffer[K]=n.createRenderbuffer(),ie(A.__webglDepthbuffer[K],L,!1);else{let ne=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=A.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,$)}}else{let K=L.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),ie(A.__webglDepthbuffer,L,!1);else{let ne=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,$)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(L,A,q){let K=i.get(L);A!==void 0&&J(K.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Pe(L)}function U(L){let A=L.texture,q=i.get(L),K=i.get(A);L.addEventListener("dispose",w);let ne=L.textures,$=L.isWebGLCubeRenderTarget===!0,Fe=ne.length>1;if(Fe||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=A.version,o.memory.textures++),$){q.__webglFramebuffer=[];for(let de=0;de<6;de++)if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer[de]=[];for(let De=0;De<A.mipmaps.length;De++)q.__webglFramebuffer[de][De]=n.createFramebuffer()}else q.__webglFramebuffer[de]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer=[];for(let de=0;de<A.mipmaps.length;de++)q.__webglFramebuffer[de]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Fe)for(let de=0,De=ne.length;de<De;de++){let Ue=i.get(ne[de]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&Te(L)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let de=0;de<ne.length;de++){let De=ne[de];q.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[de]);let Ue=s.convert(De.format,De.colorSpace),ae=s.convert(De.type),Me=S(De.internalFormat,Ue,ae,De.colorSpace,L.isXRRenderTarget===!0),Xe=ot(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe,Me,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,q.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),ie(q.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),ee(n.TEXTURE_CUBE_MAP,A);for(let de=0;de<6;de++)if(A.mipmaps&&A.mipmaps.length>0)for(let De=0;De<A.mipmaps.length;De++)J(q.__webglFramebuffer[de][De],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,De);else J(q.__webglFramebuffer[de],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);p(A)&&l(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let de=0,De=ne.length;de<De;de++){let Ue=ne[de],ae=i.get(Ue),Me=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Me=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,ae.__webglTexture),ee(Me,Ue),J(q.__webglFramebuffer,L,Ue,n.COLOR_ATTACHMENT0+de,Me,0),p(Ue)&&l(Me)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(de=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,K.__webglTexture),ee(de,A),A.mipmaps&&A.mipmaps.length>0)for(let De=0;De<A.mipmaps.length;De++)J(q.__webglFramebuffer[De],L,A,n.COLOR_ATTACHMENT0,de,De);else J(q.__webglFramebuffer,L,A,n.COLOR_ATTACHMENT0,de,0);p(A)&&l(de),t.unbindTexture()}L.depthBuffer&&Pe(L)}function Ye(L){let A=L.textures;for(let q=0,K=A.length;q<K;q++){let ne=A[q];if(p(ne)){let $=x(L),Fe=i.get(ne).__webglTexture;t.bindTexture($,Fe),l($),t.unbindTexture()}}}let ge=[],we=[];function Se(L){if(L.samples>0){if(Te(L)===!1){let A=L.textures,q=L.width,K=L.height,ne=n.COLOR_BUFFER_BIT,$=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Fe=i.get(L),de=A.length>1;if(de)for(let Ue=0;Ue<A.length;Ue++)t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);let De=L.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ue=0;Ue<A.length;Ue++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),de){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ue]);let ae=i.get(A[Ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,q,K,0,0,q,K,ne,n.NEAREST),c===!0&&(ge.length=0,we.length=0,ge.push(n.COLOR_ATTACHMENT0+Ue),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ge.push($),we.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,we)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let Ue=0;Ue<A.length;Ue++){t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ue]);let ae=i.get(A[Ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let A=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function ot(L){return Math.min(r.maxSamples,L.samples)}function Te(L){let A=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ze(L){let A=o.render.frame;u.get(L)!==A&&(u.set(L,A),L.update())}function Nt(L,A){let q=L.colorSpace,K=L.format,ne=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==br&&q!==Ui&&(st.getTransfer(q)===pt?(K!==zn||ne!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),A}function xt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=P,this.resetTextureUnits=C,this.setTexture2D=O,this.setTexture2DArray=N,this.setTexture3D=X,this.setTextureCube=z,this.rebindTextures=nt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=J,this.useMultisampledRTT=Te}function Ay(n,e){function t(i,r=Ui){let s,o=st.getTransfer(r);if(i===li)return n.UNSIGNED_BYTE;if(i===qa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ya)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gc)return n.BYTE;if(i===Wc)return n.SHORT;if(i===ps)return n.UNSIGNED_SHORT;if(i===Xa)return n.INT;if(i===rr)return n.UNSIGNED_INT;if(i===ci)return n.FLOAT;if(i===ms)return n.HALF_FLOAT;if(i===Yc)return n.ALPHA;if(i===Zc)return n.RGB;if(i===zn)return n.RGBA;if(i===is)return n.DEPTH_COMPONENT;if(i===vs)return n.DEPTH_STENCIL;if(i===Jc)return n.RED;if(i===Za)return n.RED_INTEGER;if(i===$c)return n.RG;if(i===Ja)return n.RG_INTEGER;if(i===$a)return n.RGBA_INTEGER;if(i===ao||i===lo||i===co||i===ho)if(o===pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ao)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===co)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ao)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===co)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ho)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ka||i===ja||i===Qa||i===el)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ka)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ja)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===el)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tl||i===nl||i===il)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===tl||i===nl)return o===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===il)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===rl||i===sl||i===ol||i===al||i===ll||i===cl||i===hl||i===ul||i===fl||i===dl||i===pl||i===ml||i===gl||i===vl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===rl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===sl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ol)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===al)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ll)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ul)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===dl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ml)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xl||i===yl||i===_l)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===xl)return o===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_l)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ml||i===Sl||i===bl||i===wl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ml)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Sl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Cy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ry=`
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

}`,vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ks(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Qt({vertexShader:Cy,fragmentShader:Ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new jn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xh=class extends Ii{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,h=null,u=null,f=null,d=null,m=null,g=null,v=typeof XRWebGLBinding<"u",p=new vh,l={},x=t.getContextAttributes(),S=null,M=null,_=[],y=[],w=new lt,T=null,b=new jt;b.viewport=new bt;let E=new jt;E.viewport=new bt;let I=[b,E],C=new La,P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let W=_[F];return W===void 0&&(W=new cs,_[F]=W),W.getTargetRaySpace()},this.getControllerGrip=function(F){let W=_[F];return W===void 0&&(W=new cs,_[F]=W),W.getGripSpace()},this.getHand=function(F){let W=_[F];return W===void 0&&(W=new cs,_[F]=W),W.getHandSpace()};function O(F){let W=y.indexOf(F.inputSource);if(W===-1)return;let J=_[W];J!==void 0&&(J.update(F.inputSource,F.frame,h||o),J.dispatchEvent({type:F.type,data:F.inputSource}))}function N(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",X);for(let F=0;F<_.length;F++){let W=y[F];W!==null&&(y[F]=null,_[F].disconnect(W))}P=null,D=null,p.reset();for(let F in l)delete l[F];e.setRenderTarget(S),m=null,d=null,f=null,r=null,M=null,fe.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){s=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(F){h=F},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(F){if(r=F,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",N),r.addEventListener("inputsourceschange",X),x.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,ie=null,pe=null;x.depth&&(pe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=x.stencil?vs:is,ie=x.stencil?gs:rr);let Pe={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Pe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Bn(d.textureWidth,d.textureHeight,{format:zn,type:li,depthTexture:new wr(d.textureWidth,d.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let J={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,J),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Bn(m.framebufferWidth,m.framebufferHeight,{format:zn,type:li,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await r.requestReferenceSpace(a),fe.setContext(r),fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function X(F){for(let W=0;W<F.removed.length;W++){let J=F.removed[W],ie=y.indexOf(J);ie>=0&&(y[ie]=null,_[ie].disconnect(J))}for(let W=0;W<F.added.length;W++){let J=F.added[W],ie=y.indexOf(J);if(ie===-1){for(let Pe=0;Pe<_.length;Pe++)if(Pe>=y.length){y.push(J),ie=Pe;break}else if(y[Pe]===null){y[Pe]=J,ie=Pe;break}if(ie===-1)break}let pe=_[ie];pe&&pe.connect(J)}}let z=new k,j=new k;function te(F,W,J){z.setFromMatrixPosition(W.matrixWorld),j.setFromMatrixPosition(J.matrixWorld);let ie=z.distanceTo(j),pe=W.projectionMatrix.elements,Pe=J.projectionMatrix.elements,nt=pe[14]/(pe[10]-1),U=pe[14]/(pe[10]+1),Ye=(pe[9]+1)/pe[5],ge=(pe[9]-1)/pe[5],we=(pe[8]-1)/pe[0],Se=(Pe[8]+1)/Pe[0],ot=nt*we,Te=nt*Se,ze=ie/(-we+Se),Nt=ze*-we;if(W.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(Nt),F.translateZ(ze),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),pe[10]===-1)F.projectionMatrix.copy(W.projectionMatrix),F.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let xt=nt+ze,L=U+ze,A=ot-Nt,q=Te+(ie-Nt),K=Ye*U/L*xt,ne=ge*U/L*xt;F.projectionMatrix.makePerspective(A,q,K,ne,xt,L),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function H(F,W){W===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(W.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(r===null)return;let W=F.near,J=F.far;p.texture!==null&&(p.depthNear>0&&(W=p.depthNear),p.depthFar>0&&(J=p.depthFar)),C.near=E.near=b.near=W,C.far=E.far=b.far=J,(P!==C.near||D!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),P=C.near,D=C.far),C.layers.mask=F.layers.mask|6,b.layers.mask=C.layers.mask&3,E.layers.mask=C.layers.mask&5;let ie=F.parent,pe=C.cameras;H(C,ie);for(let Pe=0;Pe<pe.length;Pe++)H(pe[Pe],ie);pe.length===2?te(C,b,E):C.projectionMatrix.copy(b.projectionMatrix),ee(F,C,ie)};function ee(F,W,J){J===null?F.matrix.copy(W.matrixWorld):(F.matrix.copy(J.matrixWorld),F.matrix.invert(),F.matrix.multiply(W.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(W.projectionMatrix),F.projectionMatrixInverse.copy(W.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=rs*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(F){c=F,d!==null&&(d.fixedFoveation=F),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=F)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(F){return l[F]};let ce=null;function he(F,W){if(u=W.getViewerPose(h||o),g=W,u!==null){let J=u.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let ie=!1;J.length!==C.cameras.length&&(C.cameras.length=0,ie=!0);for(let U=0;U<J.length;U++){let Ye=J[U],ge=null;if(m!==null)ge=m.getViewport(Ye);else{let Se=f.getViewSubImage(d,Ye);ge=Se.viewport,U===0&&(e.setRenderTargetTextures(M,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(M))}let we=I[U];we===void 0&&(we=new jt,we.layers.enable(U),we.viewport=new bt,I[U]=we),we.matrix.fromArray(Ye.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(Ye.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(ge.x,ge.y,ge.width,ge.height),U===0&&(C.matrix.copy(we.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ie===!0&&C.cameras.push(we)}let pe=r.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let U=f.getDepthInformation(J[0]);U&&U.isValid&&U.texture&&p.init(U,r.renderState)}if(pe&&pe.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let U=0;U<J.length;U++){let Ye=J[U].camera;if(Ye){let ge=l[Ye];ge||(ge=new Ks,l[Ye]=ge);let we=f.getCameraImage(Ye);ge.sourceTexture=we}}}}for(let J=0;J<_.length;J++){let ie=y[J],pe=_[J];ie!==null&&pe!==void 0&&pe.update(ie,W,h||o)}ce&&ce(F,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),g=null}let fe=new ed;fe.setAnimationLoop(he),this.setAnimationLoop=function(F){ce=F},this.dispose=function(){}}},Ir=new kn,Iy=new it;function Py(n,e){function t(p,l){p.matrixAutoUpdate===!0&&p.updateMatrix(),l.value.copy(p.matrix)}function i(p,l){l.color.getRGB(p.fogColor.value,th(n)),l.isFog?(p.fogNear.value=l.near,p.fogFar.value=l.far):l.isFogExp2&&(p.fogDensity.value=l.density)}function r(p,l,x,S,M){l.isMeshBasicMaterial||l.isMeshLambertMaterial?s(p,l):l.isMeshToonMaterial?(s(p,l),f(p,l)):l.isMeshPhongMaterial?(s(p,l),u(p,l)):l.isMeshStandardMaterial?(s(p,l),d(p,l),l.isMeshPhysicalMaterial&&m(p,l,M)):l.isMeshMatcapMaterial?(s(p,l),g(p,l)):l.isMeshDepthMaterial?s(p,l):l.isMeshDistanceMaterial?(s(p,l),v(p,l)):l.isMeshNormalMaterial?s(p,l):l.isLineBasicMaterial?(o(p,l),l.isLineDashedMaterial&&a(p,l)):l.isPointsMaterial?c(p,l,x,S):l.isSpriteMaterial?h(p,l):l.isShadowMaterial?(p.color.value.copy(l.color),p.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function s(p,l){p.opacity.value=l.opacity,l.color&&p.diffuse.value.copy(l.color),l.emissive&&p.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(p.map.value=l.map,t(l.map,p.mapTransform)),l.alphaMap&&(p.alphaMap.value=l.alphaMap,t(l.alphaMap,p.alphaMapTransform)),l.bumpMap&&(p.bumpMap.value=l.bumpMap,t(l.bumpMap,p.bumpMapTransform),p.bumpScale.value=l.bumpScale,l.side===hn&&(p.bumpScale.value*=-1)),l.normalMap&&(p.normalMap.value=l.normalMap,t(l.normalMap,p.normalMapTransform),p.normalScale.value.copy(l.normalScale),l.side===hn&&p.normalScale.value.negate()),l.displacementMap&&(p.displacementMap.value=l.displacementMap,t(l.displacementMap,p.displacementMapTransform),p.displacementScale.value=l.displacementScale,p.displacementBias.value=l.displacementBias),l.emissiveMap&&(p.emissiveMap.value=l.emissiveMap,t(l.emissiveMap,p.emissiveMapTransform)),l.specularMap&&(p.specularMap.value=l.specularMap,t(l.specularMap,p.specularMapTransform)),l.alphaTest>0&&(p.alphaTest.value=l.alphaTest);let x=e.get(l),S=x.envMap,M=x.envMapRotation;S&&(p.envMap.value=S,Ir.copy(M),Ir.x*=-1,Ir.y*=-1,Ir.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ir.y*=-1,Ir.z*=-1),p.envMapRotation.value.setFromMatrix4(Iy.makeRotationFromEuler(Ir)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=l.reflectivity,p.ior.value=l.ior,p.refractionRatio.value=l.refractionRatio),l.lightMap&&(p.lightMap.value=l.lightMap,p.lightMapIntensity.value=l.lightMapIntensity,t(l.lightMap,p.lightMapTransform)),l.aoMap&&(p.aoMap.value=l.aoMap,p.aoMapIntensity.value=l.aoMapIntensity,t(l.aoMap,p.aoMapTransform))}function o(p,l){p.diffuse.value.copy(l.color),p.opacity.value=l.opacity,l.map&&(p.map.value=l.map,t(l.map,p.mapTransform))}function a(p,l){p.dashSize.value=l.dashSize,p.totalSize.value=l.dashSize+l.gapSize,p.scale.value=l.scale}function c(p,l,x,S){p.diffuse.value.copy(l.color),p.opacity.value=l.opacity,p.size.value=l.size*x,p.scale.value=S*.5,l.map&&(p.map.value=l.map,t(l.map,p.uvTransform)),l.alphaMap&&(p.alphaMap.value=l.alphaMap,t(l.alphaMap,p.alphaMapTransform)),l.alphaTest>0&&(p.alphaTest.value=l.alphaTest)}function h(p,l){p.diffuse.value.copy(l.color),p.opacity.value=l.opacity,p.rotation.value=l.rotation,l.map&&(p.map.value=l.map,t(l.map,p.mapTransform)),l.alphaMap&&(p.alphaMap.value=l.alphaMap,t(l.alphaMap,p.alphaMapTransform)),l.alphaTest>0&&(p.alphaTest.value=l.alphaTest)}function u(p,l){p.specular.value.copy(l.specular),p.shininess.value=Math.max(l.shininess,1e-4)}function f(p,l){l.gradientMap&&(p.gradientMap.value=l.gradientMap)}function d(p,l){p.metalness.value=l.metalness,l.metalnessMap&&(p.metalnessMap.value=l.metalnessMap,t(l.metalnessMap,p.metalnessMapTransform)),p.roughness.value=l.roughness,l.roughnessMap&&(p.roughnessMap.value=l.roughnessMap,t(l.roughnessMap,p.roughnessMapTransform)),l.envMap&&(p.envMapIntensity.value=l.envMapIntensity)}function m(p,l,x){p.ior.value=l.ior,l.sheen>0&&(p.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),p.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(p.sheenColorMap.value=l.sheenColorMap,t(l.sheenColorMap,p.sheenColorMapTransform)),l.sheenRoughnessMap&&(p.sheenRoughnessMap.value=l.sheenRoughnessMap,t(l.sheenRoughnessMap,p.sheenRoughnessMapTransform))),l.clearcoat>0&&(p.clearcoat.value=l.clearcoat,p.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(p.clearcoatMap.value=l.clearcoatMap,t(l.clearcoatMap,p.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,t(l.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(p.clearcoatNormalMap.value=l.clearcoatNormalMap,t(l.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===hn&&p.clearcoatNormalScale.value.negate())),l.dispersion>0&&(p.dispersion.value=l.dispersion),l.iridescence>0&&(p.iridescence.value=l.iridescence,p.iridescenceIOR.value=l.iridescenceIOR,p.iridescenceThicknessMinimum.value=l.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=l.iridescenceThicknessRange[1],l.iridescenceMap&&(p.iridescenceMap.value=l.iridescenceMap,t(l.iridescenceMap,p.iridescenceMapTransform)),l.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=l.iridescenceThicknessMap,t(l.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),l.transmission>0&&(p.transmission.value=l.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),l.transmissionMap&&(p.transmissionMap.value=l.transmissionMap,t(l.transmissionMap,p.transmissionMapTransform)),p.thickness.value=l.thickness,l.thicknessMap&&(p.thicknessMap.value=l.thicknessMap,t(l.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=l.attenuationDistance,p.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(p.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(p.anisotropyMap.value=l.anisotropyMap,t(l.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=l.specularIntensity,p.specularColor.value.copy(l.specularColor),l.specularColorMap&&(p.specularColorMap.value=l.specularColorMap,t(l.specularColorMap,p.specularColorMapTransform)),l.specularIntensityMap&&(p.specularIntensityMap.value=l.specularIntensityMap,t(l.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,l){l.matcap&&(p.matcap.value=l.matcap)}function v(p,l){let x=e.get(l).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Ly(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,S){let M=S.program;i.uniformBlockBinding(x,M)}function h(x,S){let M=r[x.id];M===void 0&&(g(x),M=u(x),r[x.id]=M,x.addEventListener("dispose",p));let _=S.program;i.updateUBOMapping(x,_);let y=e.render.frame;s[x.id]!==y&&(d(x),s[x.id]=y)}function u(x){let S=f();x.__bindingPointIndex=S;let M=n.createBuffer(),_=x.__size,y=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,_,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,M),M}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let S=r[x.id],M=x.uniforms,_=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let y=0,w=M.length;y<w;y++){let T=Array.isArray(M[y])?M[y]:[M[y]];for(let b=0,E=T.length;b<E;b++){let I=T[b];if(m(I,y,b,_)===!0){let C=I.__offset,P=Array.isArray(I.value)?I.value:[I.value],D=0;for(let O=0;O<P.length;O++){let N=P[O],X=v(N);typeof N=="number"||typeof N=="boolean"?(I.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,C+D,I.__data)):N.isMatrix3?(I.__data[0]=N.elements[0],I.__data[1]=N.elements[1],I.__data[2]=N.elements[2],I.__data[3]=0,I.__data[4]=N.elements[3],I.__data[5]=N.elements[4],I.__data[6]=N.elements[5],I.__data[7]=0,I.__data[8]=N.elements[6],I.__data[9]=N.elements[7],I.__data[10]=N.elements[8],I.__data[11]=0):(N.toArray(I.__data,D),D+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(x,S,M,_){let y=x.value,w=S+"_"+M;if(_[w]===void 0)return typeof y=="number"||typeof y=="boolean"?_[w]=y:_[w]=y.clone(),!0;{let T=_[w];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return _[w]=y,!0}else if(T.equals(y)===!1)return T.copy(y),!0}return!1}function g(x){let S=x.uniforms,M=0,_=16;for(let w=0,T=S.length;w<T;w++){let b=Array.isArray(S[w])?S[w]:[S[w]];for(let E=0,I=b.length;E<I;E++){let C=b[E],P=Array.isArray(C.value)?C.value:[C.value];for(let D=0,O=P.length;D<O;D++){let N=P[D],X=v(N),z=M%_,j=z%X.boundary,te=z+j;M+=j,te!==0&&_-te<X.storage&&(M+=_-te),C.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=M,M+=X.storage}}}let y=M%_;return y>0&&(M+=_-y),x.__size=M,x.__cache={},this}function v(x){let S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=48,S.storage=48):x.isMatrix4?(S.boundary=64,S.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),S}function p(x){let S=x.target;S.removeEventListener("dispose",p);let M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function l(){for(let x in r)n.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:c,update:h,dispose:l}}var Rl=class{constructor(e={}){let{canvas:t=Ef(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),v=new Int32Array(4),p=null,l=null,x=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,_=!1;this._outputColorSpace=Ot;let y=0,w=0,T=null,b=-1,E=null,I=new bt,C=new bt,P=null,D=new He(0),O=0,N=t.width,X=t.height,z=1,j=null,te=null,H=new bt(0,0,N,X),ee=new bt(0,0,N,X),ce=!1,he=new Js,fe=!1,F=!1,W=new it,J=new k,ie=new bt,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function nt(){return T===null?z:1}let U=i;function Ye(R,V){return t.getContext(R,V)}try{let R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",se,!1),U===null){let V="webgl2";if(U=Ye(V,R),U===null)throw Ye(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ge,we,Se,ot,Te,ze,Nt,xt,L,A,q,K,ne,$,Fe,de,De,Ue,ae,Me,Xe,Ne,ye,je;function B(){ge=new $v(U),ge.init(),Ne=new Ay(U,ge),we=new Gv(U,ge,e,Ne),Se=new Ty(U,ge),we.reversedDepthBuffer&&d&&Se.buffers.depth.setReversed(!0),ot=new Qv(U),Te=new fy,ze=new Ey(U,ge,Se,Te,we,Ne,ot),Nt=new Xv(M),xt=new Jv(M),L=new sg(U),ye=new Vv(U,L),A=new Kv(U,L,ot,ye),q=new tx(U,A,L,ot),ae=new ex(U,we,ze),de=new Wv(Te),K=new uy(M,Nt,xt,ge,we,ye,de),ne=new Py(M,Te),$=new py,Fe=new _y(ge),Ue=new zv(M,Nt,xt,Se,q,m,c),De=new by(M,q,we),je=new Ly(U,ot,we,Se),Me=new Hv(U,ge,ot),Xe=new jv(U,ge,ot),ot.programs=K.programs,M.capabilities=we,M.extensions=ge,M.properties=Te,M.renderLists=$,M.shadowMap=De,M.state=Se,M.info=ot}B();let le=new xh(M,U);this.xr=le,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let R=ge.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ge.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(R){R!==void 0&&(z=R,this.setSize(N,X,!1))},this.getSize=function(R){return R.set(N,X)},this.setSize=function(R,V,Y=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,X=V,t.width=Math.floor(R*z),t.height=Math.floor(V*z),Y===!0&&(t.style.width=R+"px",t.style.height=V+"px"),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(N*z,X*z).floor()},this.setDrawingBufferSize=function(R,V,Y){N=R,X=V,z=Y,t.width=Math.floor(R*Y),t.height=Math.floor(V*Y),this.setViewport(0,0,R,V)},this.getCurrentViewport=function(R){return R.copy(I)},this.getViewport=function(R){return R.copy(H)},this.setViewport=function(R,V,Y,Z){R.isVector4?H.set(R.x,R.y,R.z,R.w):H.set(R,V,Y,Z),Se.viewport(I.copy(H).multiplyScalar(z).round())},this.getScissor=function(R){return R.copy(ee)},this.setScissor=function(R,V,Y,Z){R.isVector4?ee.set(R.x,R.y,R.z,R.w):ee.set(R,V,Y,Z),Se.scissor(C.copy(ee).multiplyScalar(z).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(R){Se.setScissorTest(ce=R)},this.setOpaqueSort=function(R){j=R},this.setTransparentSort=function(R){te=R},this.getClearColor=function(R){return R.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,Y=!0){let Z=0;if(R){let G=!1;if(T!==null){let oe=T.texture.format;G=oe===$a||oe===Ja||oe===Za}if(G){let oe=T.texture.type,_e=oe===li||oe===rr||oe===ps||oe===gs||oe===qa||oe===Ya,Re=Ue.getClearColor(),Ee=Ue.getClearAlpha(),Ge=Re.r,qe=Re.g,ke=Re.b;_e?(g[0]=Ge,g[1]=qe,g[2]=ke,g[3]=Ee,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=Ge,v[1]=qe,v[2]=ke,v[3]=Ee,U.clearBufferiv(U.COLOR,0,v))}else Z|=U.COLOR_BUFFER_BIT}V&&(Z|=U.DEPTH_BUFFER_BIT),Y&&(Z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",se,!1),Ue.dispose(),$.dispose(),Fe.dispose(),Te.dispose(),Nt.dispose(),xt.dispose(),q.dispose(),ye.dispose(),je.dispose(),K.dispose(),le.dispose(),le.removeEventListener("sessionstart",ri),le.removeEventListener("sessionend",lu),fr.stop()};function me(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let R=ot.autoReset,V=De.enabled,Y=De.autoUpdate,Z=De.needsUpdate,G=De.type;B(),ot.autoReset=R,De.enabled=V,De.autoUpdate=Y,De.needsUpdate=Z,De.type=G}function se(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Q(R){let V=R.target;V.removeEventListener("dispose",Q),Ie(V)}function Ie(R){$e(R),Te.remove(R)}function $e(R){let V=Te.get(R).programs;V!==void 0&&(V.forEach(function(Y){K.releaseProgram(Y)}),R.isShaderMaterial&&K.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,Y,Z,G,oe){V===null&&(V=pe);let _e=G.isMesh&&G.matrixWorld.determinant()<0,Re=rm(R,V,Y,Z,G);Se.setMaterial(Z,_e);let Ee=Y.index,Ge=1;if(Z.wireframe===!0){if(Ee=A.getWireframeAttribute(Y),Ee===void 0)return;Ge=2}let qe=Y.drawRange,ke=Y.attributes.position,et=qe.start*Ge,mt=(qe.start+qe.count)*Ge;oe!==null&&(et=Math.max(et,oe.start*Ge),mt=Math.min(mt,(oe.start+oe.count)*Ge)),Ee!==null?(et=Math.max(et,0),mt=Math.min(mt,Ee.count)):ke!=null&&(et=Math.max(et,0),mt=Math.min(mt,ke.count));let Ct=mt-et;if(Ct<0||Ct===1/0)return;ye.setup(G,Z,Re,Y,Ee);let yt,gt=Me;if(Ee!==null&&(yt=L.get(Ee),gt=Xe,gt.setIndex(yt)),G.isMesh)Z.wireframe===!0?(Se.setLineWidth(Z.wireframeLinewidth*nt()),gt.setMode(U.LINES)):gt.setMode(U.TRIANGLES);else if(G.isLine){let Ve=Z.linewidth;Ve===void 0&&(Ve=1),Se.setLineWidth(Ve*nt()),G.isLineSegments?gt.setMode(U.LINES):G.isLineLoop?gt.setMode(U.LINE_LOOP):gt.setMode(U.LINE_STRIP)}else G.isPoints?gt.setMode(U.POINTS):G.isSprite&&gt.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)ss("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(ge.get("WEBGL_multi_draw"))gt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ve=G._multiDrawStarts,Et=G._multiDrawCounts,at=G._multiDrawCount,bn=Ee?L.get(Ee).bytesPerElement:1,zr=Te.get(Z).currentProgram.getUniforms();for(let wn=0;wn<at;wn++)zr.setValue(U,"_gl_DrawID",wn),gt.render(Ve[wn]/bn,Et[wn])}else if(G.isInstancedMesh)gt.renderInstances(et,Ct,G.count);else if(Y.isInstancedBufferGeometry){let Ve=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Et=Math.min(Y.instanceCount,Ve);gt.renderInstances(et,Ct,Et)}else gt.render(et,Ct)};function vt(R,V,Y){R.transparent===!0&&R.side===Yt&&R.forceSinglePass===!1?(R.side=hn,R.needsUpdate=!0,No(R,V,Y),R.side=Jn,R.needsUpdate=!0,No(R,V,Y),R.side=Yt):No(R,V,Y)}this.compile=function(R,V,Y=null){Y===null&&(Y=R),l=Fe.get(Y),l.init(V),S.push(l),Y.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(l.pushLight(G),G.castShadow&&l.pushShadow(G))}),R!==Y&&R.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(l.pushLight(G),G.castShadow&&l.pushShadow(G))}),l.setupLights();let Z=new Set;return R.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let oe=G.material;if(oe)if(Array.isArray(oe))for(let _e=0;_e<oe.length;_e++){let Re=oe[_e];vt(Re,Y,G),Z.add(Re)}else vt(oe,Y,G),Z.add(oe)}),l=S.pop(),Z},this.compileAsync=function(R,V,Y=null){let Z=this.compile(R,V,Y);return new Promise(G=>{function oe(){if(Z.forEach(function(_e){Te.get(_e).currentProgram.isReady()&&Z.delete(_e)}),Z.size===0){G(R);return}setTimeout(oe,10)}ge.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let ut=null;function _i(R){ut&&ut(R)}function ri(){fr.stop()}function lu(){fr.start()}let fr=new ed;fr.setAnimationLoop(_i),typeof self<"u"&&fr.setContext(self),this.setAnimationLoop=function(R){ut=R,le.setAnimationLoop(R),R===null?fr.stop():fr.start()},le.addEventListener("sessionstart",ri),le.addEventListener("sessionend",lu),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(V),V=le.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,V,T),l=Fe.get(R,S.length),l.init(V),S.push(l),W.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),he.setFromProjectionMatrix(W,Zn,V.reversedDepth),F=this.localClippingEnabled,fe=de.init(this.clippingPlanes,F),p=$.get(R,x.length),p.init(),x.push(p),le.enabled===!0&&le.isPresenting===!0){let oe=M.xr.getDepthSensingMesh();oe!==null&&ic(oe,V,-1/0,M.sortObjects)}ic(R,V,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(j,te),Pe=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Pe&&Ue.addToRenderList(p,R),this.info.render.frame++,fe===!0&&de.beginShadows();let Y=l.state.shadowsArray;De.render(Y,R,V),fe===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=p.opaque,G=p.transmissive;if(l.setupLights(),V.isArrayCamera){let oe=V.cameras;if(G.length>0)for(let _e=0,Re=oe.length;_e<Re;_e++){let Ee=oe[_e];hu(Z,G,R,Ee)}Pe&&Ue.render(R);for(let _e=0,Re=oe.length;_e<Re;_e++){let Ee=oe[_e];cu(p,R,Ee,Ee.viewport)}}else G.length>0&&hu(Z,G,R,V),Pe&&Ue.render(R),cu(p,R,V);T!==null&&w===0&&(ze.updateMultisampleRenderTarget(T),ze.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(M,R,V),ye.resetDefaultState(),b=-1,E=null,S.pop(),S.length>0?(l=S[S.length-1],fe===!0&&de.setGlobalState(M.clippingPlanes,l.state.camera)):l=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function ic(R,V,Y,Z){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)l.pushLight(R),R.castShadow&&l.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||he.intersectsSprite(R)){Z&&ie.setFromMatrixPosition(R.matrixWorld).applyMatrix4(W);let _e=q.update(R),Re=R.material;Re.visible&&p.push(R,_e,Re,Y,ie.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||he.intersectsObject(R))){let _e=q.update(R),Re=R.material;if(Z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ie.copy(R.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),ie.copy(_e.boundingSphere.center)),ie.applyMatrix4(R.matrixWorld).applyMatrix4(W)),Array.isArray(Re)){let Ee=_e.groups;for(let Ge=0,qe=Ee.length;Ge<qe;Ge++){let ke=Ee[Ge],et=Re[ke.materialIndex];et&&et.visible&&p.push(R,_e,et,Y,ie.z,ke)}}else Re.visible&&p.push(R,_e,Re,Y,ie.z,null)}}let oe=R.children;for(let _e=0,Re=oe.length;_e<Re;_e++)ic(oe[_e],V,Y,Z)}function cu(R,V,Y,Z){let G=R.opaque,oe=R.transmissive,_e=R.transparent;l.setupLightsView(Y),fe===!0&&de.setGlobalState(M.clippingPlanes,Y),Z&&Se.viewport(I.copy(Z)),G.length>0&&Uo(G,V,Y),oe.length>0&&Uo(oe,V,Y),_e.length>0&&Uo(_e,V,Y),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function hu(R,V,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;l.state.transmissionRenderTarget[Z.id]===void 0&&(l.state.transmissionRenderTarget[Z.id]=new Bn(1,1,{generateMipmaps:!0,type:ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float")?ms:li,minFilter:ir,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let oe=l.state.transmissionRenderTarget[Z.id],_e=Z.viewport||I;oe.setSize(_e.z*M.transmissionResolutionScale,_e.w*M.transmissionResolutionScale);let Re=M.getRenderTarget(),Ee=M.getActiveCubeFace(),Ge=M.getActiveMipmapLevel();M.setRenderTarget(oe),M.getClearColor(D),O=M.getClearAlpha(),O<1&&M.setClearColor(16777215,.5),M.clear(),Pe&&Ue.render(Y);let qe=M.toneMapping;M.toneMapping=Di;let ke=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),l.setupLightsView(Z),fe===!0&&de.setGlobalState(M.clippingPlanes,Z),Uo(R,Y,Z),ze.updateMultisampleRenderTarget(oe),ze.updateRenderTargetMipmap(oe),ge.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let mt=0,Ct=V.length;mt<Ct;mt++){let yt=V[mt],gt=yt.object,Ve=yt.geometry,Et=yt.material,at=yt.group;if(Et.side===Yt&&gt.layers.test(Z.layers)){let bn=Et.side;Et.side=hn,Et.needsUpdate=!0,uu(gt,Y,Z,Ve,Et,at),Et.side=bn,Et.needsUpdate=!0,et=!0}}et===!0&&(ze.updateMultisampleRenderTarget(oe),ze.updateRenderTargetMipmap(oe))}M.setRenderTarget(Re,Ee,Ge),M.setClearColor(D,O),ke!==void 0&&(Z.viewport=ke),M.toneMapping=qe}function Uo(R,V,Y){let Z=V.isScene===!0?V.overrideMaterial:null;for(let G=0,oe=R.length;G<oe;G++){let _e=R[G],Re=_e.object,Ee=_e.geometry,Ge=_e.group,qe=_e.material;qe.allowOverride===!0&&Z!==null&&(qe=Z),Re.layers.test(Y.layers)&&uu(Re,V,Y,Ee,qe,Ge)}}function uu(R,V,Y,Z,G,oe){R.onBeforeRender(M,V,Y,Z,G,oe),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(M,V,Y,Z,R,oe),G.transparent===!0&&G.side===Yt&&G.forceSinglePass===!1?(G.side=hn,G.needsUpdate=!0,M.renderBufferDirect(Y,V,Z,G,R,oe),G.side=Jn,G.needsUpdate=!0,M.renderBufferDirect(Y,V,Z,G,R,oe),G.side=Yt):M.renderBufferDirect(Y,V,Z,G,R,oe),R.onAfterRender(M,V,Y,Z,G,oe)}function No(R,V,Y){V.isScene!==!0&&(V=pe);let Z=Te.get(R),G=l.state.lights,oe=l.state.shadowsArray,_e=G.state.version,Re=K.getParameters(R,G.state,oe,V,Y),Ee=K.getProgramCacheKey(Re),Ge=Z.programs;Z.environment=R.isMeshStandardMaterial?V.environment:null,Z.fog=V.fog,Z.envMap=(R.isMeshStandardMaterial?xt:Nt).get(R.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,Ge===void 0&&(R.addEventListener("dispose",Q),Ge=new Map,Z.programs=Ge);let qe=Ge.get(Ee);if(qe!==void 0){if(Z.currentProgram===qe&&Z.lightsStateVersion===_e)return du(R,Re),qe}else Re.uniforms=K.getUniforms(R),R.onBeforeCompile(Re,M),qe=K.acquireProgram(Re,Ee),Ge.set(Ee,qe),Z.uniforms=Re.uniforms;let ke=Z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ke.clippingPlanes=de.uniform),du(R,Re),Z.needsLights=om(R),Z.lightsStateVersion=_e,Z.needsLights&&(ke.ambientLightColor.value=G.state.ambient,ke.lightProbe.value=G.state.probe,ke.directionalLights.value=G.state.directional,ke.directionalLightShadows.value=G.state.directionalShadow,ke.spotLights.value=G.state.spot,ke.spotLightShadows.value=G.state.spotShadow,ke.rectAreaLights.value=G.state.rectArea,ke.ltc_1.value=G.state.rectAreaLTC1,ke.ltc_2.value=G.state.rectAreaLTC2,ke.pointLights.value=G.state.point,ke.pointLightShadows.value=G.state.pointShadow,ke.hemisphereLights.value=G.state.hemi,ke.directionalShadowMap.value=G.state.directionalShadowMap,ke.directionalShadowMatrix.value=G.state.directionalShadowMatrix,ke.spotShadowMap.value=G.state.spotShadowMap,ke.spotLightMatrix.value=G.state.spotLightMatrix,ke.spotLightMap.value=G.state.spotLightMap,ke.pointShadowMap.value=G.state.pointShadowMap,ke.pointShadowMatrix.value=G.state.pointShadowMatrix),Z.currentProgram=qe,Z.uniformsList=null,qe}function fu(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=Ms.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function du(R,V){let Y=Te.get(R);Y.outputColorSpace=V.outputColorSpace,Y.batching=V.batching,Y.batchingColor=V.batchingColor,Y.instancing=V.instancing,Y.instancingColor=V.instancingColor,Y.instancingMorph=V.instancingMorph,Y.skinning=V.skinning,Y.morphTargets=V.morphTargets,Y.morphNormals=V.morphNormals,Y.morphColors=V.morphColors,Y.morphTargetsCount=V.morphTargetsCount,Y.numClippingPlanes=V.numClippingPlanes,Y.numIntersection=V.numClipIntersection,Y.vertexAlphas=V.vertexAlphas,Y.vertexTangents=V.vertexTangents,Y.toneMapping=V.toneMapping}function rm(R,V,Y,Z,G){V.isScene!==!0&&(V=pe),ze.resetTextureUnits();let oe=V.fog,_e=Z.isMeshStandardMaterial?V.environment:null,Re=T===null?M.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:br,Ee=(Z.isMeshStandardMaterial?xt:Nt).get(Z.envMap||_e),Ge=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,qe=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),ke=!!Y.morphAttributes.position,et=!!Y.morphAttributes.normal,mt=!!Y.morphAttributes.color,Ct=Di;Z.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ct=M.toneMapping);let yt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,gt=yt!==void 0?yt.length:0,Ve=Te.get(Z),Et=l.state.lights;if(fe===!0&&(F===!0||R!==E)){let ln=R===E&&Z.id===b;de.setState(Z,R,ln)}let at=!1;Z.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==Et.state.version||Ve.outputColorSpace!==Re||G.isBatchedMesh&&Ve.batching===!1||!G.isBatchedMesh&&Ve.batching===!0||G.isBatchedMesh&&Ve.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ve.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ve.instancing===!1||!G.isInstancedMesh&&Ve.instancing===!0||G.isSkinnedMesh&&Ve.skinning===!1||!G.isSkinnedMesh&&Ve.skinning===!0||G.isInstancedMesh&&Ve.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ve.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ve.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ve.instancingMorph===!1&&G.morphTexture!==null||Ve.envMap!==Ee||Z.fog===!0&&Ve.fog!==oe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==de.numPlanes||Ve.numIntersection!==de.numIntersection)||Ve.vertexAlphas!==Ge||Ve.vertexTangents!==qe||Ve.morphTargets!==ke||Ve.morphNormals!==et||Ve.morphColors!==mt||Ve.toneMapping!==Ct||Ve.morphTargetsCount!==gt)&&(at=!0):(at=!0,Ve.__version=Z.version);let bn=Ve.currentProgram;at===!0&&(bn=No(Z,V,G));let zr=!1,wn=!1,Ps=!1,At=bn.getUniforms(),Un=Ve.uniforms;if(Se.useProgram(bn.program)&&(zr=!0,wn=!0,Ps=!0),Z.id!==b&&(b=Z.id,wn=!0),zr||E!==R){Se.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),At.setValue(U,"projectionMatrix",R.projectionMatrix),At.setValue(U,"viewMatrix",R.matrixWorldInverse);let gn=At.map.cameraPosition;gn!==void 0&&gn.setValue(U,J.setFromMatrixPosition(R.matrixWorld)),we.logarithmicDepthBuffer&&At.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&At.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),E!==R&&(E=R,wn=!0,Ps=!0)}if(G.isSkinnedMesh){At.setOptional(U,G,"bindMatrix"),At.setOptional(U,G,"bindMatrixInverse");let ln=G.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),At.setValue(U,"boneTexture",ln.boneTexture,ze))}G.isBatchedMesh&&(At.setOptional(U,G,"batchingTexture"),At.setValue(U,"batchingTexture",G._matricesTexture,ze),At.setOptional(U,G,"batchingIdTexture"),At.setValue(U,"batchingIdTexture",G._indirectTexture,ze),At.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&At.setValue(U,"batchingColorTexture",G._colorsTexture,ze));let Nn=Y.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&ae.update(G,Y,bn),(wn||Ve.receiveShadow!==G.receiveShadow)&&(Ve.receiveShadow=G.receiveShadow,At.setValue(U,"receiveShadow",G.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Un.envMap.value=Ee,Un.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&V.environment!==null&&(Un.envMapIntensity.value=V.environmentIntensity),wn&&(At.setValue(U,"toneMappingExposure",M.toneMappingExposure),Ve.needsLights&&sm(Un,Ps),oe&&Z.fog===!0&&ne.refreshFogUniforms(Un,oe),ne.refreshMaterialUniforms(Un,Z,z,X,l.state.transmissionRenderTarget[R.id]),Ms.upload(U,fu(Ve),Un,ze)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Ms.upload(U,fu(Ve),Un,ze),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&At.setValue(U,"center",G.center),At.setValue(U,"modelViewMatrix",G.modelViewMatrix),At.setValue(U,"normalMatrix",G.normalMatrix),At.setValue(U,"modelMatrix",G.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let ln=Z.uniformsGroups;for(let gn=0,rc=ln.length;gn<rc;gn++){let dr=ln[gn];je.update(dr,bn),je.bind(dr,bn)}}return bn}function sm(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function om(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,V,Y){let Z=Te.get(R);Z.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Te.get(R.texture).__webglTexture=V,Te.get(R.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let Y=Te.get(R);Y.__webglFramebuffer=V,Y.__useDefaultFramebuffer=V===void 0};let am=U.createFramebuffer();this.setRenderTarget=function(R,V=0,Y=0){T=R,y=V,w=Y;let Z=!0,G=null,oe=!1,_e=!1;if(R){let Ee=Te.get(R);if(Ee.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(U.FRAMEBUFFER,null),Z=!1;else if(Ee.__webglFramebuffer===void 0)ze.setupRenderTarget(R);else if(Ee.__hasExternalTextures)ze.rebindTextures(R,Te.get(R.texture).__webglTexture,Te.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ke=R.depthTexture;if(Ee.__boundDepthTexture!==ke){if(ke!==null&&Te.has(ke)&&(R.width!==ke.image.width||R.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(R)}}let Ge=R.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(_e=!0);let qe=Te.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qe[V])?G=qe[V][Y]:G=qe[V],oe=!0):R.samples>0&&ze.useMultisampledRTT(R)===!1?G=Te.get(R).__webglMultisampledFramebuffer:Array.isArray(qe)?G=qe[Y]:G=qe,I.copy(R.viewport),C.copy(R.scissor),P=R.scissorTest}else I.copy(H).multiplyScalar(z).floor(),C.copy(ee).multiplyScalar(z).floor(),P=ce;if(Y!==0&&(G=am),Se.bindFramebuffer(U.FRAMEBUFFER,G)&&Z&&Se.drawBuffers(R,G),Se.viewport(I),Se.scissor(C),Se.setScissorTest(P),oe){let Ee=Te.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ee.__webglTexture,Y)}else if(_e){let Ee=V;for(let Ge=0;Ge<R.textures.length;Ge++){let qe=Te.get(R.textures[Ge]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ge,qe.__webglTexture,Y,Ee)}}else if(R!==null&&Y!==0){let Ee=Te.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ee.__webglTexture,Y)}b=-1},this.readRenderTargetPixels=function(R,V,Y,Z,G,oe,_e,Re=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_e!==void 0&&(Ee=Ee[_e]),Ee){Se.bindFramebuffer(U.FRAMEBUFFER,Ee);try{let Ge=R.textures[Re],qe=Ge.format,ke=Ge.type;if(!we.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!we.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-Z&&Y>=0&&Y<=R.height-G&&(R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Re),U.readPixels(V,Y,Z,G,Ne.convert(qe),Ne.convert(ke),oe))}finally{let Ge=T!==null?Te.get(T).__webglFramebuffer:null;Se.bindFramebuffer(U.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(R,V,Y,Z,G,oe,_e,Re=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_e!==void 0&&(Ee=Ee[_e]),Ee)if(V>=0&&V<=R.width-Z&&Y>=0&&Y<=R.height-G){Se.bindFramebuffer(U.FRAMEBUFFER,Ee);let Ge=R.textures[Re],qe=Ge.format,ke=Ge.type;if(!we.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!we.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,et),U.bufferData(U.PIXEL_PACK_BUFFER,oe.byteLength,U.STREAM_READ),R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Re),U.readPixels(V,Y,Z,G,Ne.convert(qe),Ne.convert(ke),0);let mt=T!==null?Te.get(T).__webglFramebuffer:null;Se.bindFramebuffer(U.FRAMEBUFFER,mt);let Ct=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Af(U,Ct,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,et),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,oe),U.deleteBuffer(et),U.deleteSync(Ct),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,Y=0){let Z=Math.pow(2,-Y),G=Math.floor(R.image.width*Z),oe=Math.floor(R.image.height*Z),_e=V!==null?V.x:0,Re=V!==null?V.y:0;ze.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,_e,Re,G,oe),Se.unbindTexture()};let lm=U.createFramebuffer(),cm=U.createFramebuffer();this.copyTextureToTexture=function(R,V,Y=null,Z=null,G=0,oe=null){oe===null&&(G!==0?(ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=G,G=0):oe=0);let _e,Re,Ee,Ge,qe,ke,et,mt,Ct,yt=R.isCompressedTexture?R.mipmaps[oe]:R.image;if(Y!==null)_e=Y.max.x-Y.min.x,Re=Y.max.y-Y.min.y,Ee=Y.isBox3?Y.max.z-Y.min.z:1,Ge=Y.min.x,qe=Y.min.y,ke=Y.isBox3?Y.min.z:0;else{let Nn=Math.pow(2,-G);_e=Math.floor(yt.width*Nn),Re=Math.floor(yt.height*Nn),R.isDataArrayTexture?Ee=yt.depth:R.isData3DTexture?Ee=Math.floor(yt.depth*Nn):Ee=1,Ge=0,qe=0,ke=0}Z!==null?(et=Z.x,mt=Z.y,Ct=Z.z):(et=0,mt=0,Ct=0);let gt=Ne.convert(V.format),Ve=Ne.convert(V.type),Et;V.isData3DTexture?(ze.setTexture3D(V,0),Et=U.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ze.setTexture2DArray(V,0),Et=U.TEXTURE_2D_ARRAY):(ze.setTexture2D(V,0),Et=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,V.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,V.unpackAlignment);let at=U.getParameter(U.UNPACK_ROW_LENGTH),bn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),zr=U.getParameter(U.UNPACK_SKIP_PIXELS),wn=U.getParameter(U.UNPACK_SKIP_ROWS),Ps=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,yt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,yt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ge),U.pixelStorei(U.UNPACK_SKIP_ROWS,qe),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ke);let At=R.isDataArrayTexture||R.isData3DTexture,Un=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let Nn=Te.get(R),ln=Te.get(V),gn=Te.get(Nn.__renderTarget),rc=Te.get(ln.__renderTarget);Se.bindFramebuffer(U.READ_FRAMEBUFFER,gn.__webglFramebuffer),Se.bindFramebuffer(U.DRAW_FRAMEBUFFER,rc.__webglFramebuffer);for(let dr=0;dr<Ee;dr++)At&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Te.get(R).__webglTexture,G,ke+dr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Te.get(V).__webglTexture,oe,Ct+dr)),U.blitFramebuffer(Ge,qe,_e,Re,et,mt,_e,Re,U.DEPTH_BUFFER_BIT,U.NEAREST);Se.bindFramebuffer(U.READ_FRAMEBUFFER,null),Se.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||R.isRenderTargetTexture||Te.has(R)){let Nn=Te.get(R),ln=Te.get(V);Se.bindFramebuffer(U.READ_FRAMEBUFFER,lm),Se.bindFramebuffer(U.DRAW_FRAMEBUFFER,cm);for(let gn=0;gn<Ee;gn++)At?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Nn.__webglTexture,G,ke+gn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Nn.__webglTexture,G),Un?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ln.__webglTexture,oe,Ct+gn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ln.__webglTexture,oe),G!==0?U.blitFramebuffer(Ge,qe,_e,Re,et,mt,_e,Re,U.COLOR_BUFFER_BIT,U.NEAREST):Un?U.copyTexSubImage3D(Et,oe,et,mt,Ct+gn,Ge,qe,_e,Re):U.copyTexSubImage2D(Et,oe,et,mt,Ge,qe,_e,Re);Se.bindFramebuffer(U.READ_FRAMEBUFFER,null),Se.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Un?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(Et,oe,et,mt,Ct,_e,Re,Ee,gt,Ve,yt.data):V.isCompressedArrayTexture?U.compressedTexSubImage3D(Et,oe,et,mt,Ct,_e,Re,Ee,gt,yt.data):U.texSubImage3D(Et,oe,et,mt,Ct,_e,Re,Ee,gt,Ve,yt):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,oe,et,mt,_e,Re,gt,Ve,yt.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,oe,et,mt,yt.width,yt.height,gt,yt.data):U.texSubImage2D(U.TEXTURE_2D,oe,et,mt,_e,Re,gt,Ve,yt);U.pixelStorei(U.UNPACK_ROW_LENGTH,at),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,bn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,zr),U.pixelStorei(U.UNPACK_SKIP_ROWS,wn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ps),oe===0&&V.generateMipmaps&&U.generateMipmap(Et),Se.unbindTexture()},this.initRenderTarget=function(R){Te.get(R).__webglFramebuffer===void 0&&ze.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ze.setTextureCube(R,0):R.isData3DTexture?ze.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ze.setTexture2DArray(R,0):ze.setTexture2D(R,0),Se.unbindTexture()},this.resetState=function(){y=0,w=0,T=null,Se.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};async function Ll(n){if(!n||n.size>32*1024*1024)throw Error("Choose an image under 32 MB.");if(!["image/png","image/jpeg","image/webp"].includes(n.type))throw Error("Choose a PNG, JPEG or WebP image.");let e=await createImageBitmap(n).catch(()=>null);if(!e)throw Error("Unable to decode that image.");let t=document.createElement("canvas"),i=Math.min(1,2048/Math.max(e.width,e.height));t.width=Math.max(1,Math.round(e.width*i)),t.height=Math.max(1,Math.round(e.height*i));try{t.getContext("2d").drawImage(e,0,0,t.width,t.height)}finally{e.close()}let r=t.toDataURL("image/webp",.94);if(!r.startsWith("data:image/")||r.length>12*1024*1024)throw Error("Choose a smaller image.");return{name:n.name.trim().slice(0,80)||"Reference",data:r,opacity:70,mode:"trace",aspect:t.width/t.height}}function sd(n,e,t,i){let r=i*Math.min(innerHeight*.61,innerWidth*.58/n.aspect);return new it().compose(t,e.quaternion,new k(r*n.aspect,r,1)).toArray()}function sr(n){let e=new Image;return e.src=n.data,e.decode().then(()=>{if(!e.naturalHeight||Math.max(e.naturalWidth,e.naturalHeight)>2048||Math.abs(e.naturalWidth/e.naturalHeight-n.aspect)>1e-6)throw Error("Invalid image dimensions.");return e})}function Dl(n,e){let t=new Map,i=null;function r(o=[],a=-1){i=null;let c=new Set;o.forEach((h,u)=>{if(h.mode==="hidden"||h.mode==="board")return;c.add(u);let f=t.get(u);if(f&&f.data!==h.data&&s(u),!t.has(u)){let g=new Bt;g.colorSpace=Ot;let v=new ji({map:g,transparent:!0,side:Yt,depthWrite:!1,toneMapped:!1});v.forceSinglePass=!0;let p=new Tt(new jn,v);p.matrixAutoUpdate=!1,p.renderOrder=-2;let l=new er(new js(p.geometry),new si({color:1414591,transparent:!0,depthWrite:!1}));l.renderOrder=-1,p.add(l);let x=sr(h).then(S=>{t.get(u)?.mesh===p&&(g.image=S,g.needsUpdate=!0,e())}).catch(()=>{t.get(u)?.mesh===p&&(p.visible=!1)});t.set(u,{data:h.data,mesh:p,border:l,ready:x}),n.add(p)}let{mesh:d,border:m}=t.get(u);d.material.opacity=h.opacity/100,d.matrix.fromArray(h.matrix),d.updateMatrixWorld(!0),m.visible=a===u||h.mode==="trace"&&a===-1,m.material.color.setHex(a===u?1091436:1414591),h.mode==="trace"&&(i=d)});for(let h of t.keys())c.has(h)||s(h);e()}function s(o){let{mesh:a,border:c}=t.get(o);n.remove(a),a.geometry.dispose(),a.material.map.dispose(),a.material.dispose(),c.geometry.dispose(),c.material.dispose(),t.delete(o)}return{sync:r,get target(){return i},ready:()=>Promise.all([...t.values()].map(o=>o.ready))}}function od(n,e,t,i,r,s,o){let a=d=>document.getElementById(d),c=new it().fromArray(n.matrix),h=a("imageAlpha");function u(d=c){a("imagePercent").textContent=h.value+"%";let m=t.slice();m[e]={...n,mode:"view",matrix:d.toArray(),opacity:+h.value},r(m,e)}a("fitImage").onclick=()=>{c.fromArray(s(n)),u()},a("pinImage").onclick=()=>f(!0,"board");function f(d,m="trace"){i.cancel(),a("editor").classList.remove("building"),a("imagePlacement").hidden=a("guideActions").hidden=!0,a("pinImage").onclick=a("fitImage").onclick=a("doneGuide").onclick=a("cancelGuide").onclick=h.oninput=null,o(d?{...n,mode:m,matrix:c.toArray().map(g=>g===0?0:g),opacity:+h.value}:null)}return a("editor").classList.add("building"),a("imagePlacement").hidden=a("guideActions").hidden=!1,a("imageTitle").textContent=n.name,h.value=n.opacity,h.oninput=()=>u(),a("doneGuide").onclick=()=>f(!0),a("cancelGuide").onclick=()=>f(!1),i.reset(),i.show("Image"),u(),{solid:!0,cancel:()=>f(!1),placement:()=>({center:new k().setFromMatrixPosition(c),preview:d=>u(c.clone().premultiply(d)),commit:d=>{c.premultiply(d),u()}})}}var ad={sunDir:{value:new k},sunLight:{value:new He},hazeColor:{value:new He},haze:{value:0},shadowAlpha:{value:.16},haloSize:{value:1},bands:{value:!1},lit:{value:!0}};function ld(n,e=!1){let t=ad,i=t.sunDir.value;i.setFromSphericalCoords(1,Zt.degToRad(90-n.altitude),Zt.degToRad(n.heading)),t.sunLight.value.set(n.tint).multiplyScalar(n.sun/100),t.hazeColor.value.set(n.world),t.haze.value=n.render&&n.fog&&!e?n.density/100:0,t.lit.value=n.render,t.bands.value=n.toon,t.shadowAlpha.value=n.opacity/100,t.haloSize.value=n.spread/100,or[2].visible=n.render&&n.shadows&&i.y>.001&&n.opacity>0&&n.sun>0&&!e,or[3].visible=n.render&&n.glow&&!e}var Dy=`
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
 }`,Uy=`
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
 }`;function fo(n={},e={}){return new Qt({uniforms:ad,vertexShader:Dy,fragmentShader:Uy,vertexColors:!0,defines:n,transparent:!0,depthWrite:!1,side:Jn,...e})}var or=[fo({},{transparent:!1,depthWrite:!0,side:Yt}),fo(),fo({SHADOW:1}),fo({HALO:1}),fo({CUTOUT:1},{blending:Da,blendSrc:Ua,blendDst:ns})];function _h(n,e){let t=new Kn,i=new ds({colorWrite:!1,side:Yt}),r=new Tt(new wt,[void 0,i,void 0,void 0,void 0]);r.matrixAutoUpdate=!1,t.add(r);let s=new Kn,o=new oi(-1,1,1,-1,0,1),a,c,h,u;function f(p){return h===p||(h=p,c?.dispose(),c=null,u=p?sr(p).then(l=>{h===p&&(c=new Bt(l),c.colorSpace=Ot,c.needsUpdate=!0,e())}):null),u}let d={};for(let p of["layer","depthMap","imageMap","size","offset","full","scale","paper","imageRatio","kind","focus","clip","ortho","radius","block","noise"])d[p]={value:null};let m=new Qt({uniforms:d,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
  }`}),g=new Tt(new jn(2,2),m);g.frustumCulled=!1,s.add(g);function v(p,l,x,S,M,_,{x:y=0,y:w=0,fw:T=M,fh:b=_,background:E="studio",color:I,texture:C=c}={}){let P=E==="transparent",D=x.render&&!P;if(ld(x,P),P||!(D&&(x.grain||x.pixels||x.blur))&&(E!=="studio"||x.background==="Studio")){n.render(p,l);return}a||(a=new Bn(M,_,{depthTexture:new wr(M,_),colorSpace:Ot})),a.setSize(M,_);let O=n.autoClear;try{if(n.setRenderTarget(a),n.render(p,l),x.render&&x.blur){n.autoClear=!1;for(let te of p.children)!te.visible||!te.isMesh||!Array.isArray(te.material)||!te.geometry.groups.some(H=>H.materialIndex===1)||(r.geometry=te.geometry,r.matrix.copy(te.matrixWorld),r.matrixWorldNeedsUpdate=!0,n.render(t,l))}}finally{n.autoClear=O,n.setRenderTarget(null)}let N=E==="solid"?"Color":x.background,X=T/innerWidth,z=S.pin?-new k().fromArray(S.pin).applyMatrix4(l.matrixWorldInverse).z:S.d,j={layer:a.texture,depthMap:a.depthTexture,imageMap:C||null,size:[M,_],offset:[y,b-w-_],full:[T,b],scale:X,clip:[l.near,l.far],ortho:!!l.isOrthographicCamera,kind:N==="Studio"?1:N==="Photo"&&C?3:2,paper:new He(E==="solid"?I:x.world),imageRatio:x.backdrop?.aspect||1,focus:Math.max(.01,z),radius:D&&x.blur?Math.min(24,160/x.aperture*X):0,block:D&&x.pixels?Math.max(1,Math.round(x.block*X)):1,noise:D&&x.grain?x.noise/100:0};for(let te in j)d[te].value=j[te];n.render(s,o)}return{load:f,draw:v,release(){a?.dispose(),a=null}}}var ui={render:!0,axes:!1,grid:!0,world:"#eaf0f5",background:"Studio",backdrop:null,fog:!1,density:5,heading:-55,altitude:61,tint:"#ffffff",sun:100,shadows:!0,opacity:16,toon:!1,glow:!0,spread:100,blur:!1,aperture:28,grain:!1,noise:10,pixels:!1,block:6},po={density:[1,40],heading:[-180,180],altitude:[-90,90],sun:[0,300],opacity:[0,100],spread:[1,250],aperture:[10,220],noise:[1,100],block:[2,32]};function cd(n,e){e(n&&typeof n=="object"&&!Array.isArray(n));let t={...ui};for(let[i,r]of Object.entries(n))if(Object.hasOwn(ui,i)){if(i==="backdrop"){if(r===null)continue;e(r&&typeof r.data=="string"&&r.data.length<=12*1024*1024&&/^data:image\/(webp|png);base64,[A-Za-z0-9+/]+=*$/.test(r.data)&&Number.isFinite(r.aspect)&&r.aspect>0),t[i]={data:r.data,aspect:r.aspect};continue}i==="background"?e(["Studio","Color","Photo"].includes(r)):i==="world"||i==="tint"?e(typeof r=="string"&&/^#[a-f0-9]{6}$/i.test(r)):po[i]?e(Number.isInteger(r)&&r>=po[i][0]&&r<=po[i][1]):e(typeof r=="boolean"),t[i]=r}return e(t.background!=="Photo"||t.backdrop),t}function Ny(n,e,t,i,r,s){let o=t*t+i*i,a=1,c=0;function h(u,f){let d=u-n,m=f-e;if(!o){d*d+m*m<=s*s&&(a=0,c=1);return}let g=d*i-m*t,v=s*s*o-g*g;if(v<0)return;let p=d*t+m*i,l=Math.sqrt(v);a=Math.min(a,(p-l)/o),c=Math.max(c,(p+l)/o)}if(h(r.x,r.y),r.length){let d=function(v,p,l,x){if(Math.abs(p)<1e-10)return v>=l&&v<=x;let S=(l-v)/p,M=(x-v)/p;return u=Math.max(u,Math.min(S,M)),f=Math.min(f,Math.max(S,M)),u<=f};h(r.endX,r.endY);let u=0,f=1,m=n-r.x,g=e-r.y;d(m*r.cos+g*r.sin,t*r.cos+i*r.sin,0,r.length)&&d(g*r.cos-m*r.sin,i*r.cos-t*r.sin,-s,s)&&(a=Math.min(a,u),c=Math.max(c,f))}if(a=Math.max(0,a),c=Math.min(1,c),c>a)return[a,c]}function Fy(n,e,t){if(t-e<1e-8)return!1;let i=0;for(;i<n.length&&n[i][1]<e;)i++;if(i<n.length&&n[i][0]<=e&&n[i][1]>=t)return!1;let r=i;for(;r<n.length&&n[r][0]<=t;)e=Math.min(e,n[r][0]),t=Math.max(t,n[r][1]),r++;return n.splice(i,r-i,[e,t]),!0}function Oy(n,e){let t=[],{p:i,flow:r}=n;function s(a,c){if(c-a<1e-6)return;let h={...n,p:[]};r&&(h.flow=[]);function u(f){let d=Math.floor(f),m=Math.min(d+1,i.length/4-1),g=f-d;for(let v=0;v<4;v++)h.p.push(i[d*4+v]*(1-g)+i[m*4+v]*g);r&&h.flow.push(r[d]*(1-g)+r[m]*g)}u(a);for(let f=Math.floor(a)+1;f<c;f++)u(f);u(c),t.push(h)}let o=0;for(let[a,c]of e)s(o,a),o=c;return s(o,i.length/4-1),t}function hd(n,{radius:e,vacuum:t,flat:i,near:r,far:s,shield:o}){let a=new Map,c;function h(f,d){let{x:m,y:g}=c||{x:f,y:d};c={x:f,y:d};let v=Math.hypot(f-m,d-g),p={x:m,y:g,endX:f,endY:d,length:v,cos:(f-m)/(v||1),sin:(d-g)/(v||1)},l=Math.min(m,f)-e,x=Math.max(m,f)+e,S=Math.min(g,d)-e,M=Math.max(g,d)+e,_=!1;for(let y of n){if(y.removed||y.left>x||y.right<l||y.top>M||y.bottom<S)continue;let w=y.screen;for(let T=4;T<w.length;T+=4){let b=w[T-4],E=w[T-3],I=w[T],C=w[T+1],P=w[T-2],D=w[T+2];if(P<r||D<r||Math.min(P,D)>s)continue;let O=t?Math.max(w[T-1],w[T+3]):0;if(Math.max(b,I)+O<l||Math.min(b,I)-O>x||Math.max(E,C)+O<S||Math.min(E,C)-O>M)continue;let N=I-b,X=C-E,z=Ny(b,E,N,X,p,e+O);if(!z)continue;let[j,te]=z,H=ce=>i?ce:ce*P/((1-ce)*D+ce*P),ee=o?Math.min(512,Math.max(1,Math.ceil((te-j)*Math.hypot(N,X)/3))):1;for(let ce=0;ce<ee;ce++){let he=j+(te-j)*ce/ee,fe=j+(te-j)*(ce+1)/ee,F=(he+fe)*.5,W=P+(D-P)*H(F);if(W>s||o?.(b+F*N,E+F*X,W))continue;if(t){y.removed=!0;break}let J=T/4-1;Fy(y.cuts??=[],J+H(he),J+H(fe))&&(y.pieces=null,_=!0,a.set(y.stroke,y))}if(y.removed){_=!0,a.set(y.stroke,y);break}}}return _}function u(f){let d=[];for(let m of f){let g=a.get(m);if(!g)d.push(m);else if(!g.removed){g.pieces??=Oy(m,g.cuts);for(let v of g.pieces)d.push(v)}}return d}return{sweep:h,result:u,get changed(){return a.size>0}}}function ud(n){return n.groups?n:{...n,groups:[{id:1,name:"Group 1",hidden:!1}],activeGroup:1,strokes:n.strokes.map(e=>({...e,group:1}))}}function bs(n,e){return n.solo!=null?n.solo===e.id:!e.hidden}function Dr(n){if(!n.groups)return n.strokes;let e=new Set(n.groups.filter(t=>bs(n,t)).map(t=>t.id));return e.size===n.groups.length?n.strokes:n.strokes.filter(t=>e.has(t.group))}var fi=k,Ul=["Cube","Pyramid","Sphere","Tube"];function dd(n,e){return{kind:n,size:e,segments:{Cube:4,Pyramid:4,Sphere:32,Tube:24}[n],matrix:new it().toArray()}}function Mh(n,e){let t=[0];for(let s=1;s<n.length;s++)t.push(t[s-1]+n[s].distanceTo(n[s-1]));let i=t.at(-1);if(!(i>1e-6))throw Error("Use a longer stroke.");let r=1;return Array.from({length:e},(s,o)=>{let a=i*o/(e-1);for(;r<n.length-1&&t[r]<a;)r++;return n[r-1].clone().lerp(n[r],(a-t[r-1])/(t[r]-t[r-1]||1))})}function fd(n,e,t){let i=new wt;return i.setAttribute("position",new ft(n,3)),i.setAttribute("uv",new ft(e,2)),i.setIndex(t),i}function pd(n){let e=[],t=[],i=[],r=n[0].length;return n.forEach((s,o)=>s.forEach((a,c)=>{let h=o*r+c;e.push(a.x,a.y,a.z),t.push(c/(r-1),o/(n.length-1)),c&&o&&i.push(h-r-1,h-r,h,h-r-1,h,h-1)})),{pos:e,uv:t,ids:i}}function Sh(n){if(n.pos)return fd(n.pos,n.uv,n.ids);if(n.matrix){let i=n.segments,r=n.size,s=r/2,o;switch(n.kind){case"Cube":o=new Qi(r,r,r,i,i,i);break;case"Sphere":o=new fs(s,i,Math.max(3,Math.ceil(i/2)));break;case"Tube":o=new hs(s,s,r,i,12,!0);break;case"Pyramid":o=new us(s,r,i,12,!1,Math.PI/4);break}return o.applyMatrix4(new it().fromArray(n.matrix))}let e=new xn().fromArray(n.q);if(n.kind==="Curve"){let i=new fi(0,0,n.h*.4).applyQuaternion(e),r=[],s=[],o=[];return n.points.forEach((a,c)=>{let h=new fi(...a),u=c*2,f=c/(n.points.length-1);r.push(...h.clone().sub(i).toArray(),...h.add(i).toArray()),s.push(f,0,f,1),c&&o.push(u-2,u-1,u,u,u-1,u+1)}),fd(r,s,o)}return(n.kind==="Sphere"?new fs(Math.min(n.w,n.h)*.42,64,40):new jn(n.w,n.h)).applyQuaternion(e).translate(...n.center)}function md(n,e){let t=[];for(let s of n){let o=[];for(let h=0;h<s.p.length;h+=4)o.push(new fi().fromArray(s.p,h));let a=Mh(o,65),c=t.at(-1);if(c){let h=f=>c.reduce((d,m,g)=>d+m.distanceToSquared(f[g]),0),u=a.slice().reverse();if(h(u)<h(a)&&a.reverse(),h(a)<1e-10)throw Error("Choose a different stroke. These rails overlap.")}t.push(a)}let i=[],r=Math.max(4,Math.min(24,Math.floor(160/(t.length-1))));for(let s=0;s<t.length-1;s++){let o=t[s],a=t[s+1],c=t[s-1]||o,h=t[s+2]||a;for(let u=0;u<r;u++){let f=u/r,d=1-f;i.push(o.map((m,g)=>{let v=a[g].clone().sub(c[g]).multiplyScalar(.5),p=h[g].clone().sub(o[g]).multiplyScalar(.5),l=m.clone().multiplyScalar(d*d*(1+2*f)).addScaledVector(a[g],f*f*(3-2*f)).addScaledVector(v,d*d*f).addScaledVector(p,-d*f*f);if(t.length===2&&g>0&&g<o.length-1){let x=Math.min(8,g,o.length-1-g),S=o[g-x].clone().lerp(a[g-x],f).add(o[g+x].clone().lerp(a[g+x],f)).multiplyScalar(.5);l.lerp(S,3*d*f)}return m.clone().lerp(a[g],f).lerp(l,e)}))}}return i.push(t.at(-1)),{kind:"Loft",...pd(i)}}function gd(n,e,t){let i,r,s;if(n.kind==="Curve"){let d=Mh(n.points.map(g=>new fi(...g)),129),m=new fi(0,0,n.h*.4).applyQuaternion(new xn().fromArray(n.q));({pos:i,uv:r,ids:s}=pd(Array.from({length:33},(g,v)=>d.map(p=>p.clone().addScaledVector(m,v/16-1)))))}else{let d=Sh(n);for(i=Array.from(d.attributes.position.array),r=Array.from(d.attributes.uv.array),s=Array.from(d.index.array),d.dispose();s.length<3600;){let v=function(p,l){let x=Math.min(p,l)*1e5+Math.max(p,l);if(m.has(x))return m.get(x);let S=i.length/3;for(let M=0;M<3;M++)i.push((i[p*3+M]+i[l*3+M])/2);for(let M=0;M<2;M++)r.push((r[p*2+M]+r[l*2+M])/2);return m.set(x,S),S},m=new Map,g=[];for(let p=0;p<s.length;p+=3){let l=s[p],x=s[p+1],S=s[p+2],M=v(l,x),_=v(x,S),y=v(S,l);g.push(l,M,y,M,x,_,y,_,S,M,_,y)}s=g}}let o=(t?new fi(0,-1,0):new fi(1,0,0)).applyQuaternion(e.quaternion),a=new fi(0,0,1).applyQuaternion(e.quaternion),c=[],h=new fi,u=1/0,f=-1/0;for(let d=0;d<i.length;d+=3){let m=h.fromArray(i,d).dot(o);u=Math.min(u,m),f=Math.max(f,m),c.push(m)}if(f-u<1e-5)throw Error("Orbit to see the surface, then try Bend again.");return{sheet:{kind:"Bend",pos:i,uv:r,ids:s},normal:a,weights:c.map(d=>(d-u)/(f-u))}}function vd(n,e,t){let i=Mh(e.map(u=>new fi(...u)),129),r=i.at(-1).clone().sub(i[0]);if(r.length()<1e-5)throw Error("Draw an open arc with distinct endpoints.");let s=n.normal.clone().cross(r).normalize(),o=i[0].clone(),a=i.map(u=>u.sub(o).dot(s)),c=n.sheet.pos.slice(),h=n.normal;return n.weights.forEach((u,f)=>{let d=u*128,m=Math.min(127,Math.floor(d)),g=(a[m]+(a[m+1]-a[m])*(d-m))*t;c[f*3]+=h.x*g,c[f*3+1]+=h.y*g,c[f*3+2]+=h.z*g}),{...n.sheet,pos:c}}var Vt=k,In=new Kn,xd=new eo,Sd=new Vt(0,1,0),Rt=document.querySelector("#stage"),By=document.querySelector("#axis"),Bl=Dl(In,Vn),xo=Bl.sync,en;try{en=new Rl({canvas:Rt,alpha:!0,antialias:!0})}catch(n){throw document.querySelector("#toast").textContent="WebGL 2 is unavailable. Try Chrome with hardware acceleration enabled.",n}var{instance:{exports:Fl}}=await WebAssembly.instantiate(await(await fetch("./tubes.wasm")).arrayBuffer(),{env:{abort(){throw Error("Geometry error")}}}),ws=65536,Ur=8;function Eh(n,e,t,i,r,s){let o=t.length/4,a=ws+t.length*4,c=Fl.memory,h=a+o*s*12-c.buffer.byteLength;h>0&&c.grow(Math.ceil(h/65536)),new Float32Array(c.buffer,ws,t.length).set(t),Fl.tube(ws,a,o,s,i,...r),n.set(new Float32Array(c.buffer,a,o*s*3),e)}function Ah(n,e,t,i,r){for(let s=0;s<i;s++)for(let o=0;o<r;o++,t++){if(s<i-1){let a=o===r-1?t-o:t+1;n[e++]=t,n[e++]=a,n[e++]=t+r,n[e++]=a,n[e++]=a+r,n[e++]=t+r}(s===0||s===i-1)&&o>0&&o<r-1&&(n[e++]=t-o,n[e++]=s?t:t+1,n[e++]=s?t+1:t)}return e}function kl(n){let e=0;for(let g of n)e+=g.p.length/4;let t=new Float32Array(e*Ur*3),i=new Float32Array(t.length),r=new Uint32Array(e*Ur*6),s=new Float32Array(t.length),o=new Float32Array(e*Ur*4),a=new Uint8Array(o.length),c=or.map(()=>[]),h=0,u=0;for(let{p:g,color:v,brush:p=vn,normal:l=[0,0,1],flow:x}of n){let S=u,M=Mi.indexOf(p.profile),_=pr.indexOf(p.material),y=mr.indexOf(p.pattern),w=g.length/4;Eh(t,h*3,g,M,l,Ur),u=Ah(r,u,h,w,Ur);let T=new He(v);for(let E=0;E<w;E++)for(let I=0;I<Ur;I++){if(T.toArray(i,h*3),_===3)s[3*h]=g[4*E+3];else for(let C=0;C<3;C++)s[3*h+C]=t[3*h+C]-g[4*E+C];o[4*h]=p.opacity*.01*(x?.[E]??1),o[4*h+1]=_,o[4*h+2]=y,o[4*h+3]=p.intensity*.01,a[4*h]=Math.round(p.angle*255/180),a[4*h+1]=Math.round(p.contrast*2.55),a[4*h+2]=M===5?255:0,a[4*h+3]=Math.round(p.glow*2.55),h++}let b=r.subarray(S,u);c[_===3?4:p.opacity<100||x||M===5?1:0].push(b),_===1&&c[2].push(b),_===2&&p.glow&&c[3].push(b)}let f=new wt;f.setAttribute("position",new St(t,3)),f.setAttribute("color",new St(i,3)),f.setAttribute("radial",new St(s,3)),f.setAttribute("surface",new St(o,4)),f.setAttribute("detail",new St(a,4,!0));let d=new Uint32Array(c.reduce((g,v)=>v.reduce((p,l)=>p+l.length,g),0)),m=0;for(let g of[0,2,1,3,4]){let v=m;for(let p of c[g])d.set(p,m),m+=p.length;m>v&&f.addGroup(v,m-v,g)}return f.setIndex(new St(d,1)),f}var Nr,yd,un,_n,Ol;function bd(n){let e=new He(n.color),t=.19+.81*(.25*e.r+.65*e.g+.1*e.b);return new He(.012*t,.91*t,.47*t)}var Ts=new no(new Cn,1085802);Ts.material.transparent=!0;Ts.material.opacity=.6;Ts.material.fog=!1;function wh(n,e){if(n&&(In.remove(n),n.geometry.dispose()),!e.length)return;let t=new Tt(kl(e),or);return In.add(t),t}function tn(n,e){Ol=null,_n&&_n.remove(Ts);let t=e?.size>0;Nr=wh(Nr,t?n.filter(i=>!e.has(i)):n),_n=wh(_n,t?[...e].map(i=>({...i,color:bd(i),brush:{...vn,profile:i.brush?.profile||"Round"},flow:null})):[]),_n&&(_n.geometry.computeBoundingBox(),Ts.box.copy(_n.geometry.boundingBox),_n.add(Ts),_n.matrixAutoUpdate=!1,_n.renderOrder=1),Vn()}function wd(n,e){if(Ol!==n&&(tn(n),Ol=n),!Nr)return;let t=Nr.geometry.attributes.color,i=0;for(let r of n){let s=e.has(r)?bd(r):new He(r.color),o=i+r.p.length/4*Ur;for(;i<o;i++)t.setXYZ(i,s.r,s.g,s.b)}t.needsUpdate=!0,Vn()}function Ch(n){_n&&(_n.matrix.copy(n),_n.matrixWorldNeedsUpdate=!0,Vn())}function Qn(){return It}function di(n){yd=wh(yd,n),Vn()}var Ni=new to(80,80,8559533,10071226);Ni.renderOrder=-3;Ni.position.y=-1.38;Ni.material.transparent=!0;Ni.material.opacity=.29;Ni.material.depthWrite=!1;In.add(Ni);In.fog=new Zs(15397109,.05);var zl=new ro(40);zl.setColors(15293259,2402170,3704796);zl.visible=!1;In.add(zl);var Th=_h(en,Vn),mo=_h(en,()=>{}),Td=ui;function yo(){Th.draw(In,It,Td,ue,Rt.width,Rt.height)}function _o(n=ui){Td=n,zl.visible=n.axes,Ni.visible=n.grid,document.getElementById("editor").classList.toggle("customWorld",n.background!=="Studio"),document.getElementById("grid").classList.toggle("on",n.grid),In.fog.color.set(n.world),In.fog.density=n.render&&n.fog?n.density/100:.05,Ni.material.fog=!0,Th.load(n.background==="Photo"?n.backdrop:null)?.catch(()=>{}),n.background==="Studio"&&!(n.render&&(n.blur||n.grain||n.pixels))&&Th.release(),Vn()}function Ed(n,e){yo();let t=document.createElement("canvas"),i=t.getContext("2d"),r=n/innerWidth,s=e/innerHeight,o=i.createRadialGradient(0,0,0,0,0,1);return o.addColorStop(0,"#fbfcfd"),o.addColorStop(.68,"#edf2f5"),o.addColorStop(1,"#e0e8ef"),i.save(),i.translate(.5-(r-.48)/.7354,.5-(s-.38)/.8768),i.fillStyle=o,i.fillRect(-2,-2,4,4),i.restore(),i.drawImage(Rt,Math.floor(r*Rt.width),Math.floor(s*Rt.height),1,1,0,0,1,1),"#"+Array.from(i.getImageData(0,0,1,1).data.slice(0,3),a=>a.toString(16).padStart(2,"0")).join("")}function Ad(){return{heading:Math.round(Zt.radToDeg(Math.atan2(Math.sin(ue.yaw),Math.cos(ue.yaw)))),altitude:Math.round(Zt.radToDeg(ue.pitch))}}var _d=new oi(-1,1,1,-1,.01,500),Nl=new jt(36,1,.01,500),It=Nl,bh=!1,Cd;function Rd(n){Cd=n}var ue={yaw:0,pitch:0,d:10,target:new Vt,flat:!1};function Vl(n,e){return n.focal?18/(n.focal*e):Math.tan(Math.PI/10)}function Es(n=ue){return n.focal??18/(innerWidth/innerHeight*Math.tan(Math.PI/10))}function Id(){delete ue.focal,delete ue.pin}function Mo(n=!1){Id(),Object.assign(ue,{yaw:n?.79:0,pitch:n?.35:0,d:Math.max(9.4,8.9*innerHeight/innerWidth),target:new Vt,flat:!1}),fn()}function Fr(n){n&&(Id(),Object.assign(ue,n,{target:new Vt().fromArray(n.target)}),fn())}function pi(){return{...ue,target:ue.target.toArray()}}function Pd(n,e){let t=new Kn,i=new Tt(kl(e),or),r=new oi(-3,3,.78,-.78,.01,20);r.position.z=5,t.add(i);let s=n.getContext("2d"),o=Math.min(Rt.width/n.width,Rt.height/n.height,1),a=Math.floor(n.width*o),c=Math.floor(n.height*o),h=en.getPixelRatio();try{en.setViewport(0,0,a/h,c/h),en.render(t,r),s.clearRect(0,0,n.width,n.height),s.drawImage(Rt,0,Rt.height-c,a,c,0,0,n.width,n.height)}finally{i.geometry.dispose(),en.setViewport(0,0,innerWidth,innerHeight),yo()}}async function Hl(n,e=480,t=320){let i=new Kn,r=Dl(i,()=>{});r.sync(n.images,-2),await r.ready();let s=n.environment||ui,o=s.background==="Photo"?new Bt(await sr(s.backdrop)):null;o&&(o.colorSpace=Ot,o.needsUpdate=!0);let{yaw:a,pitch:c,d:h,target:u,flat:f}=n.camera,d=e/t,m=Vl(n.camera,d),g=h*m,v=f?new oi(-g*d,g*d,g,-g,.01,500):new jt(Zt.radToDeg(2*Math.atan(m)),d,.01,500),p=new Vt().fromArray(u);v.position.setFromSphericalCoords(h,Math.PI/2-c,a).add(p),v.lookAt(p);let l=new Tt(kl(Dr(n)),or);i.add(l);let x=document.createElement("canvas");x.width=e,x.height=t;let S=x.getContext("2d"),M=Math.min(Rt.width/e,Rt.height/t,1),_=Math.floor(e*M),y=Math.floor(t*M),w=en.getPixelRatio();try{return en.setViewport(0,0,_/w,y/w),mo.draw(i,v,s,n.camera,_,y,{texture:o}),S.drawImage(Rt,0,Rt.height-y,_,y,0,0,e,t),x.toDataURL("image/webp",.9)}finally{en.setViewport(0,0,innerWidth,innerHeight),l.geometry.dispose(),r.sync(),o?.dispose(),yo()}}function Rh(){ue.pin&&ue.target.fromArray(ue.pin);let n=Math.max(Math.abs(Math.cos(ue.yaw)),Math.abs(Math.sin(ue.yaw)));Math.abs(Math.tan(ue.pitch))>n?(ue.pitch=Math.sign(ue.pitch)*(Math.PI/2-1e-4),ue.yaw=0):(ue.pitch=0,ue.yaw=Math.round(ue.yaw/(Math.PI/2))*Math.PI/2),ue.flat=!0,fn()}function Ih(n,e){let t=ue.yaw-n*.006,i=Zt.clamp(ue.pitch+e*.006,-1.5707,1.5707);if(ue.pin){let r=new Vt().fromArray(ue.pin),s=new xn().setFromEuler(new kn(-i,t,0,"YXZ"));ue.target.sub(r).applyQuaternion(It.quaternion.clone().invert()).applyQuaternion(s).add(r)}ue.yaw=t,ue.pitch=i,fn()}function ky(){let n=By.getContext("2d");n.clearRect(0,0,180,180);let e=It.quaternion.clone().invert(),i=[new Vt(1,0,0),Sd.clone(),new Vt(0,0,1)].flatMap((r,s)=>[1,-1].map(o=>({v:r.clone().multiplyScalar(o).applyQuaternion(e),s:o,i:s})));for(let{v:r,s,i:o}of i.sort((a,c)=>a.v.z-c.v.z)){let a=90+r.x*64,c=90-r.y*64;n.globalAlpha=s>0?1:.45,n.strokeStyle=n.fillStyle=["#e95b4b","#24a77a","#3887dc"][o],n.lineWidth=4,n.beginPath(),n.moveTo(90,90),n.lineTo(a,c),n.stroke(),n.beginPath(),n.arc(a,c,s>0?18:8,0,7),n.fill(),s>0&&(n.fillStyle="white",n.font="bold 21px Arial",n.textAlign="center",n.fillText("XYZ"[o],a,c+7))}}function fn(){let n=innerWidth/innerHeight,e=Vl(ue,n),t=ue.d*e;Nl.fov=Zt.radToDeg(2*Math.atan(e)),It=ue.flat?_d:Nl,Object.assign(_d,{left:-t*n,right:t*n,top:t,bottom:-t}),Nl.aspect=n,It.position.setFromSphericalCoords(ue.d,Math.PI/2-ue.pitch,ue.yaw).add(ue.target),It.lookAt(ue.target),It.updateProjectionMatrix(),It.updateMatrixWorld(),document.querySelector("#lens").textContent=ue.flat?"Orthographic":"Perspective \xB7 "+Math.round(Es())+" mm";let i=document.getElementById("pivotMarker");if(i.hidden=!ue.pin||!document.getElementById("showPivot").checked,!i.hidden){let r=new Vt().fromArray(ue.pin).project(It);i.hidden=Math.abs(r.z)>1,i.style.left=(r.x+1)*50+"%",i.style.top=(1-r.y)*50+"%"}Cd?.(),document.querySelector("#projection").classList.toggle("on",ue.flat),ky(),Vn()}function Vn(){bh||(bh=!0,requestAnimationFrame(()=>{bh=!1,yo()}))}function Ld(){en.setPixelRatio(Math.min(2,devicePixelRatio)),en.setSize(innerWidth,innerHeight,!1),fn()}window.addEventListener("resize",Ld);Ld();function Ph(n,e){return xd.setFromCamera({x:n/innerWidth*2-1,y:1-e/innerHeight*2},It),xd}function vo(n,e){return Ph(n,e).ray.intersectPlane(new An().setFromNormalAndCoplanarPoint(It.getWorldDirection(new Vt),ue.target),new Vt)}function So(n,e,t,i,r){let s=vo(n,e);ue.d=Zt.clamp(ue.d*r,.45,400),fn(),ue.target.add(s.sub(vo(t,i))),fn()}function Gl(n,e){let t=Bl.target||un;return t?Ph(n,e).intersectObject(t,!1)[0]?.point:vo(n,e)}function Ht(){return 2*ue.d*Vl(ue,innerWidth/innerHeight)/innerHeight}function Dd(n,e){let t=new Vt,i=Ht();return n.map(r=>{let{p:s}=r,o=new Float64Array(s.length),a=1/0,c=1/0,h=-1/0,u=-1/0;for(let f=0;f<s.length;f+=4){t.fromArray(s,f).applyMatrix4(It.matrixWorldInverse);let d=-t.z,m=e+s[f+3]/i*(ue.flat?1:ue.d/Math.max(.01,d));t.applyMatrix4(It.projectionMatrix);let g=(t.x+1)*innerWidth/2,v=(1-t.y)*innerHeight/2;o[f]=g,o[f+1]=v,o[f+2]=d,o[f+3]=m,a=Math.min(a,g-m),h=Math.max(h,g+m),c=Math.min(c,v-m),u=Math.max(u,v+m)}return{stroke:r,screen:o,left:a,right:h,top:c,bottom:u}})}function bo(n,e=!1,t=!1){let i=Dd(n,8),r=Ht();return(s,o)=>{let a,c=1/0,h=1/0;for(let{stroke:u,screen:f,left:d,right:m,top:g,bottom:v}of i)if(!(s<d||s>m||o<g||o>v))for(let p=4;p<f.length;p+=4){let l=f[p-4],x=f[p-3],S=f[p]-l,M=f[p+1]-x,_=Zt.clamp(((s-l)*S+(o-x)*M)/(S*S+M*M||1),0,1),y=l+S*_,w=x+M*_,T=Zt.lerp(f[p-2],f[p+2],_),b=Math.hypot(y-s,w-o)-Zt.lerp(f[p-1],f[p+3],_);if(!(T<It.near||T>It.far||b>0||b>c+.1||Math.abs(b-c)<.1&&T>h)){if((un||Bl.target)&&!e){let E=Gl(y,w);if(E&&-E.applyMatrix4(It.matrixWorldInverse).z+r*2<T)continue}if(a=u,t){let E=ue.flat?_:_*f[p-2]/((1-_)*f[p+2]+_*f[p-2]);a=new Vt().fromArray(u.p,p-4).lerp(new Vt().fromArray(u.p,p),E)}c=b,h=T}}return a}}function Ud(n,e,t){let i=bo(n,!0,!0)(e,t);if(i)return i;if(!Ni.visible)return null;let r=Ph(e,t).ray.intersectPlane(new An(Sd,1.38),new Vt);return r&&Math.max(Math.abs(r.x),Math.abs(r.z))<=40?r:null}function Nd(n){if(!n.length)return!1;let e=new Cn,t=new Vt,i=0;for(let{p:o}of n)for(let a=0;a<o.length;a+=4)e.expandByPoint(t.fromArray(o,a)),i=Math.max(i,o[a+3]);let r=e.expandByScalar(i).getBoundingSphere(new Pi),s=Vl(ue,innerWidth/innerHeight)*Math.min(1,innerWidth/innerHeight);return ue.target.copy(r.center),delete ue.pin,ue.d=Zt.clamp(r.radius*1.12/(ue.flat?s:Math.sin(Math.atan(s))),.45,400),fn(),!0}function Fd(n,e,t){let i=Ht()*2,r=un||Bl.target?(s,o,a)=>{let c=Gl(s,o);return c&&-c.applyMatrix4(It.matrixWorldInverse).z+i<a}:null;return hd(Dd(n,0),{radius:e,vacuum:t,shield:r,flat:ue.flat,near:It.near,far:It.far})}function Wl(n,e){return{kind:n,center:ue.target.toArray(),q:It.quaternion.toArray(),w:Ht()*innerWidth*.76,h:Ht()*innerHeight*.72,points:e}}function Od(){return un.geometry.computeBoundingBox(),un.geometry.boundingBox.getCenter(new Vt)}function Bd(n){un.matrixAutoUpdate=!1,un.matrix.copy(n),un.matrixWorldNeedsUpdate=!0,Vn()}function Fi(n,e=null){if(un&&(In.remove(un),un.traverse(a=>{a.geometry.dispose(),a.material.dispose()}),un=null),Vn(),!n)return;let t=Sh(n),i=e||Array.from({length:t.attributes.position.count},()=>1);t.setAttribute("progress",new ft(i,1));let r=n.matrix?n.segments:n.kind==="Sphere"?24:n.kind==="Plane"?Math.max(4,Math.round(12*n.w/n.h)):12,s=n.kind==="Cube"?n.segments:12,o=new Qt({transparent:!0,side:Yt,depthWrite:!1,uniforms:{scale:{value:new lt(r,s)}},vertexShader:"attribute float progress;varying float start;varying vec2 v;void main(){start=progress;v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float start;varying vec2 v;uniform vec2 scale;
 void main(){vec2 t=v*scale; vec2 grid=abs(fract(t-.5)-.5)/max(fwidth(t),vec2(.0001));
 float l=1.-smoothstep(.0,1.,min(grid.x,grid.y));
 vec2 e=min(v,1.-v)/max(fwidth(v),vec2(.00001));
 float edge=1.-smoothstep(.4,1.8,min(e.x,e.y));
 gl_FragColor=start<max(.012,2.*fwidth(start))?vec4(1.,.38,.05,.97):vec4(.15,.61,.8,.085+.19*l+.45*edge);}`});un=new Tt(t,o),un.updateMatrixWorld(),In.add(un)}var Md,go=new Ci;for(let n=0;n<3;n++){let e=new Vt().setComponent(n,1);go.add(new io(e,new Vt,1,[15293259,2402170,3704796][n]))}function kd(n){clearTimeout(Md),go.children.forEach((e,t)=>{e.visible=!!(n&1<<t)}),go.scale.setScalar(Ht()*135),In.add(go),Vn(),Md=setTimeout(()=>{In.remove(go),Vn()},1200)}function zd(n){let e=It.clone(),t=innerWidth/innerHeight,i=new Kn,r=Dl(i,()=>{}),o=Nr&&!_n&&!Ol?Nr.geometry:kl(Dr(n)),a=new Tt(o,or),c=n.environment||ui,h=pi(),u=mo.load(c.background==="Photo"?c.backdrop:null);i.add(a);let f=(n.images||[]).filter(v=>v.mode==="trace"||v.mode==="view"),d=!1,m=!1;async function g(v,{background:p,color:l,include:x},S){let M=x&&f.length>0;if(M!==d&&(r.sync(M?f:[],-2),d=M),M&&await r.ready(),await u,m)return;let{width:_,height:y}=v,w=v.getContext("2d");if(!w)throw Error("Canvas unavailable. Choose a lower resolution.");let T=Math.max(_,y*t),b=T/t,E=(T-_)/2,I=(b-y)/2;if(w.clearRect(0,0,_,y),p==="studio"){w.save(),w.translate(T*.48-E,b*.38-I),w.scale(T*.52*Math.SQRT2,b*.62*Math.SQRT2);let X=w.createRadialGradient(0,0,0,0,0,1);X.addColorStop(0,"#fbfcfd"),X.addColorStop(.68,"#edf2f5"),X.addColorStop(1,"#e0e8ef"),w.fillStyle=X,w.fillRect(-2,-2,4,4),w.restore()}else p==="solid"&&(w.fillStyle=l,w.fillRect(0,0,_,y));let C=c.render&&p!=="transparent"?Math.min(Math.floor(Math.min(Rt.width,Rt.height)/4),(c.blur?25:0)+(c.pixels?Math.ceil(c.block*T/innerWidth/2)+1:0)):0,P=Math.min(Rt.width-2*C,1536),D=Math.min(Rt.height-2*C,1536);if(!P||!D)throw Error("Reopen the drawing and try again.");let O=Math.ceil(_/P)*Math.ceil(y/D),N=0;for(let X=0;X<y;X+=D)for(let z=0;z<_;z+=P){let j=Math.min(P,_-z),te=Math.min(D,y-X),H=en.getPixelRatio();if(Rt.width<j||Rt.height<te||en.getContext().isContextLost())throw Error("Display changed. Reopen Export image and try again.");let ee=E+z-C,ce=I+X-C,he=j+2*C,fe=te+2*C;e.setViewOffset(T,b,ee,ce,he,fe);let F=en.getViewport(new bt);try{en.setViewport(0,0,he/H,fe/H),mo.draw(i,e,c,h,he,fe,{background:p,color:l,x:ee,y:ce,fw:T,fh:b}),w.drawImage(Rt,C,Rt.height-te-C,j,te,z,X,j,te)}finally{en.setViewport(F),yo()}S&&++N<O&&await S(N/O)}}return{draw:g,aspect:t,hasInk:o.index.count>0,planes:f.length,flat:e.isOrthographicCamera,dispose(){m=!0,r.sync(),Nr?.geometry!==o&&o.dispose(),mo.load(null),mo.release()}}}function Vd(n,e,{mode:t,radius:i,inner:r,strength:s}){let o=Fl.memory,a=ws+n.byteLength-o.buffer.byteLength;a>0&&o.grow(Math.ceil(a/65536));let c=new Float64Array(o.buffer,ws,n.length);c.set(n);let h=!1;for(let[u,f,d,m]of e)Fl.deform(ws,n.length/3,t,u,f,d,m,i,r,s)&&(h=!0);return h&&n.set(c),h}var Ze=n=>document.getElementById(n),Hd=(n,e)=>{let t=document.createElement("button");return t.textContent=n,t.onclick=e,t};function zy(n,e){if(n.brush)return n.brush;let t=Math.max(1,Math.min(100,Math.round(2*n.p[3]/e)));return{...vn,color:n.color,width:t,pressure:"Off"}}function Vy(n,e,t){if(!Object.keys(t).some(s=>e[s]!==t[s]))return n;if(!n.brush&&Object.keys(t).every(s=>s==="color"))return{...n,color:t.color};let i={...e,...t},r={...n,brush:i,color:i.color,normal:n.normal||[0,0,1]};if(i.width!==e.width){let s=i.width/e.width;r.p=n.p.slice();for(let o=3;o<r.p.length;o+=4)r.p[o]*=s}return r}function Gd({selected:n,ink:e,presets:t=[],exit:i}){let r=Ze("stylePanel"),s=Ht(),o=new Map(e.map(C=>[C,zy(C,s)])),a={},c=[],h=[],u=n,f={},d=null,m=0,g=!1,v=!1,p=(C,P)=>P==="group"?C.group:o.get(C)[P];function l(C){if(C in f)return f[C];let P=p(u.values().next().value,C);for(let D of u)if(p(D,C)!==P)return null;return P}function x(C){let P=new Map;for(let D of u){let O=Vy(D,o.get(D),C);O!==D&&P.set(D,O)}return P}function S(){if(m=0,v)return tn(e,u);if(g)return tn(e);let C=x(d||f);tn(e.map(P=>C.get(P)||P))}function M(C){d={...f,...C},m||(m=requestAnimationFrame(S))}function _(){d=null,Ze("styleCount").textContent=u.size+(u.size===1?" stroke":" strokes"),Ze("styleUndo").disabled=!c.length,Ze("styleRedo").disabled=!h.length;let C=Object.keys(f).length>0;Ze("styleApply").disabled=!C&&u===n;for(let N of Ze("styleMatch").children)N.disabled=C||u.size===e.length;Ze("matchHint").textContent=C?"Undo style changes to expand the selection.":u.size===e.length?"All visible ink selected.":"Matches visible strokes across groups.";let P=l("color"),D=l("material"),O=l("profile");Ze("inkHex").value=P?.toUpperCase()||"",Ze("inkHex").placeholder="Mixed",Ze("inkColor").value=P||o.get(u.values().next().value).color,Ze("styleProfile").textContent=O||"Mixed",Ze("styleMaterial").textContent=D||"Mixed";for(let[N,X]of[["inkProfiles",O],["inkMaterials",D],["inkSwatches",P]])for(let z of Ze(N).children){let j=z.value===X;z.classList.toggle("on",j),z.setAttribute("aria-pressed",String(j))}for(let[N,{slider:X,number:z}]of Object.entries(a)){let j=l(N);X.value=j??o.get(u.values().next().value)[N],z.value=j??"",z.placeholder="Mix",X.setAttribute("aria-valuetext",j===null?"Mixed":String(j))}Ze("inkGlow").hidden=D!=="Glow",Ze("inkPatternRow").hidden=!["Shaded","Shadeless"].includes(D),Ze("inkPattern").value=l("pattern")||"",Ze("inkPreset").value="",m||(m=requestAnimationFrame(S))}function y(C,P=u){c.push({targets:u,patch:f}),c.length>60&&c.shift(),h.length=0,f=C,u=P,_()}function w(C){let P={...f,...C};for(let D of Object.keys(C)){let O=!0;for(let N of u)if(p(N,D)!==C[D]){O=!1;break}O&&delete P[D]}if(Object.keys(C).every(D=>f[D]===P[D]))return _();y(P)}function T(C){let P=C?h:c;if(!P.length)return;let D=P.pop();(C?c:h).push({targets:u,patch:f}),u=D.targets,f=D.patch,_()}for(let C of Ze("styleMatch").children)C.onclick=()=>{let P=C.dataset.match,D=new Set([...u].map(N=>p(N,P))),O=new Set(e.filter(N=>D.has(p(N,P))));O.size>u.size?y({},O):Ze("matchHint").textContent="No additional matches."};function b(C,P,D){let O=document.createElement("div"),N=document.createElement("input"),X=document.createElement("input");O.className="brushRange",O.textContent=D,N.type="range",X.type="number",X.inputMode="numeric";for(let z of[N,X]){let[j,te]=Ls[P];z.min=j,z.max=te,z.setAttribute("aria-label","Selected "+P+(z===X?" value":""))}N.oninput=()=>{X.value=N.value,N.setAttribute("aria-valuetext",N.value),M({[P]:+N.value})},N.onchange=()=>w({[P]:+N.value}),N.onpointercancel=_,X.onchange=()=>X.value&&X.validity.valid?w({[P]:+X.value}):_(),X.onkeydown=z=>{z.key==="Enter"&&X.blur()},a[P]={slider:N,number:X},O.append(N,X),Ze(C).append(O)}Ze("styleRanges").replaceChildren(),Ze("inkGlow").replaceChildren(),b("styleRanges","width","Width \xB7 px"),b("styleRanges","opacity","Opacity %"),b("inkGlow","glow","Glow %");for(let[C,P,D]of[["inkProfiles","profile",Mi],["inkMaterials","material",pr]])Ze(C).replaceChildren(...D.map((O,N)=>{let X=Hd(O,()=>w({[P]:O}));return X.value=O,P==="profile"&&X.prepend(Ze("profiles").children[N].querySelector("svg").cloneNode(!0)),X}));Ze("inkSwatches").replaceChildren(...[...Ze("colors").children].map(C=>{let P=C.title,D=Hd("",()=>w({color:P})),O=document.createElement("i");return D.title=D.value=P,O.style.background=P,D.append(O),D})),Ze("inkColor").oninput=C=>{M({color:C.target.value}),Ze("inkHex").value=C.target.value},Ze("inkColor").onchange=C=>w({color:C.target.value}),Ze("inkHex").onchange=C=>{let P=C.target.value.trim().replace(/^#/,"").toLowerCase();/^[a-f0-9]{6}$/.test(P)?w({color:"#"+P}):_()},Ze("inkHex").onkeydown=C=>{C.key==="Enter"&&C.target.blur()},Ze("inkPattern").replaceChildren(new Option("Mixed",""),...mr.map(C=>new Option(C,C))),Ze("inkPattern").options[0].disabled=!0,Ze("inkPattern").onchange=C=>w({pattern:C.target.value}),Ze("inkPresetRow").hidden=!t.length,Ze("inkPreset").replaceChildren(new Option("Apply preset\u2026",""),...t.map((C,P)=>new Option(C.name,P))),Ze("inkPreset").onchange=C=>{let P=t[C.target.value];if(!P)return;let{pressure:D,response:O,...N}=P.brush;w(N)};function E(C){cancelAnimationFrame(m);for(let D of r.querySelectorAll("button,input,select"))D.onclick=D.oninput=D.onchange=D.onkeydown=D.oncontextmenu=null,D.onpointercancel=D.onpointerdown=D.onlostpointercapture=null;r.hidden=!0,Ze("editor").classList.remove("restyling");let P=C?x(f):new Map;i(P,C?new Set([...u].map(D=>P.get(D)||D)):n)}Ze("styleUndo").onclick=()=>T(!1),Ze("styleRedo").onclick=()=>T(!0),Ze("styleApply").onclick=()=>E(!0),Ze("styleCancel").onclick=()=>E(!1);function I(C,P){let D=Ze(C);function O(N){D.classList.toggle("on",N),P(N),m||(m=requestAnimationFrame(S))}D.classList.remove("on"),D.oncontextmenu=N=>N.preventDefault(),D.onpointerdown=N=>{D.setPointerCapture(N.pointerId),O(!0)},D.onlostpointercapture=()=>O(!1)}return I("styleCompare",C=>g=C),I("styleLocate",C=>v=C),r.hidden=!1,Ze("editor").classList.add("restyling"),Ze("styleBody").scrollTop=0,_(),{styling:!0,step:T,cancel:()=>E(!1)}}var ct=n=>document.getElementById(n),Hy=["Push","Pinch","Comb"],Lh=["Size","Range","Strength"];function Wd(){let n=+ct("liqSize").value/2;return{mode:Hy.indexOf(ct("liqMode").value),radius:n,inner:n*ct("liqRange").value/100,strength:ct("liqStrength").value/100}}function Gy(n,e,t,i){let r=Wd(),s=Qn(),o=new k,a=new k(1,0,0).applyQuaternion(s.quaternion),c=new k(0,1,0).applyQuaternion(s.quaternion),h=Ht();function u(x){let S=[],M=1/0,_=1/0,y=-1/0,w=-1/0,T=x.p;for(let b=0;b<T.length;b+=4){o.fromArray(T,b).applyMatrix4(s.matrixWorldInverse);let E=-o.z;o.applyMatrix4(s.projectionMatrix);let I=(o.x+1)*innerWidth/2,C=(1-o.y)*innerHeight/2,P=E>=s.near&&E<=s.far?h*(ue.flat?1:E/ue.d):0;S.push(I,C,P),P&&(M=Math.min(M,I),y=Math.max(y,I),_=Math.min(_,C),w=Math.max(w,C))}return{line:x,coords:new Float64Array(S),left:M,top:_,right:y,bottom:w}}function f(x){if(r.mode===2||e<=0)return x;let{coords:S,line:M}=x,{p:_,flow:y}=M,w=Math.max(8,r.radius*.4),T,b=0;for(let E=3,I=4;E<S.length;E+=3,I+=4){let C=Math.hypot(S[E]-S[E-3],S[E+1]-S[E-2]),P=S[E+2]&&S[E-1]?Math.min(64,Math.ceil(C/w),e-b+1):1;P>1&&!T&&(T={...M,p:_.slice(0,I)},y&&(T.flow=y.slice(0,I/4)));for(let D=1;D<P;D++){let O=D/P,N=O*S[E-1]/((1-O)*S[E+2]+O*S[E-1]);for(let X=0;X<4;X++)T.p.push(_[I+X-4]*(1-N)+_[I+X]*N);y&&T.flow.push(y[I/4-1]*(1-N)+y[I/4]*N),b++}T&&(T.p.push(_[I],_[I+1],_[I+2],_[I+3]),y&&T.flow.push(y[I/4]))}return T?{...u(T),added:b}:x}let d=n.map(u),m=n.slice(),g=[],v=!1;function p(x,S){let M=Math.hypot(x-t,S-i);if(M<.35)return;let _=Math.ceil(M/Math.min(6,r.radius*.18)),y=(x-t)/_,w=(S-i)/_;for(let T=0;T<_;T++)g.push([t+(T+.5)*y,i+(T+.5)*w,y,w]);t=x,i=S}function l(){if(!g.length||!r.strength)return!1;let x=!1,S=1/0,M=1/0,_=-1/0,y=-1/0;for(let[w,T]of g)S=Math.min(S,w-r.radius),_=Math.max(_,w+r.radius),M=Math.min(M,T-r.radius),y=Math.max(y,T+r.radius);for(let w=0;w<d.length;w++){let T=d[w];if(T.left>_||T.right<S||T.top>y||T.bottom<M)continue;T.base||(T=f(T),T.base=T.coords.slice());let{coords:b,base:E,line:I}=T;if(Vd(b,g,r)){T.edited||(e-=T.added||0,T.edited={...I,p:I.p.slice()},d[w]=T,m[w]=T.edited);for(let C=0,P=0;C<b.length;C+=3,P+=4){let D=b[C+2];if(!D)continue;let O=(b[C]-E[C])*D,N=(E[C+1]-b[C+1])*D;o.fromArray(I.p,P).addScaledVector(a,O).addScaledVector(c,N).toArray(T.edited.p,P)}T.left=Math.min(T.left,S),T.right=Math.max(T.right,_),T.top=Math.min(T.top,M),T.bottom=Math.max(T.bottom,y),x=v=!0}}return g.length=0,x}return{move:p,flush:l,next:m,get changed(){return v}}}function Xd({selected:n,ink:e,total:t,controls:i,exit:r}){let s=[...n],o=e.filter(C=>!n.has(C)),a=ct("liqPanel"),c=ct("liqCursor"),h=ct("liqMode"),u=s,f=null,d=!1,m=!1,g=[],v=[],p=3e5-t+s.reduce((C,P)=>C+P.p.length/4,0),l=["Drag to move nearby points.","Pull points toward the brush center.","Rub over uneven lines to smooth them."];ct("editor").classList.add("liquifying"),ct("liqActions").hidden=!1,ct("liqCount").textContent=s.length+" selected";function x(C,P){c.style.left=C+"px",c.style.top=P+"px",c.hidden=m||d}function S(){c.hidden=!0}function M(){let{radius:C,inner:P,mode:D}=Wd();c.style.width=c.style.height=2*C+"px",ct("liqCore").style.width=ct("liqCore").style.height=2*P+"px",c.dataset.mode=h.value,ct("liqHint").textContent=l[D];for(let O of Lh)ct("liq"+O+"Out").textContent=ct("liq"+O).value+(O==="Size"?" px":"%")}function _(){S(),ct("undo").disabled=!g.length||d,ct("redo").disabled=!v.length||d,ct("liqReset").disabled=ct("liqCompare").disabled=u===s,ct("liqApply").disabled=d,ct("liqCompare").classList.toggle("on",d),ct("liqSwitch").textContent=m?"Liquify":"Transform",a.hidden=m,i.show(m?u.length:0),m?(di([]),tn(o,new Set(d?s:u))):di(d?s:u)}function y(C){g.push(u),g.length>60&&g.shift(),v.length=0,u=C,_()}function w(C){if(d||f)return;let P=C?v:g;P.length&&((C?g:v).push(u),u=P.pop(),_())}function T(){S(),(f||d)&&(f=null,d=!1,_())}function b(C){i.cancel(),T(),ct("editor").classList.remove("liquifying"),a.hidden=ct("liqActions").hidden=!0,di([]);for(let P of["liqGrip","liqCompare","liqSwitch","liqReset","liqCancel","liqApply",...Lh.map(D=>"liq"+D),"liqMode"]){let D=ct(P);D.onclick=D.oninput=D.onpointerdown=D.onpointermove=D.onpointerup=D.onpointercancel=D.onlostpointercapture=D.onkeydown=D.onkeyup=D.onblur=null}r(C&&u!==s?new Map(s.map((P,D)=>[P,u[D]])):null,C)}h.oninput=M;let E=ct("liqGrip");E.onpointerdown=C=>{E.setPointerCapture(C.pointerId);let P=h.selectedIndex;E.onpointermove=D=>{E.hasPointerCapture(D.pointerId)&&(h.selectedIndex=Math.min(2,Math.max(0,P+Math.round((D.clientY-C.clientY)/30))),M())}};for(let C of Lh){let P=ct("liq"+C);P.oninput=()=>{M(),x(innerWidth/2,innerHeight/2)},P.onpointerup=P.onpointercancel=P.onblur=S}ct("liqReset").onclick=()=>{u!==s&&y(s)},ct("liqSwitch").onclick=()=>{m=!m,m||tn(o),_()};let I=ct("liqCompare");return I.onpointerdown=C=>{I.setPointerCapture(C.pointerId),d=!0,_()},I.onpointerup=I.onpointercancel=I.onlostpointercapture=I.onblur=()=>{d&&(d=!1,_())},I.onkeydown=C=>{(C.key===" "||C.key==="Enter")&&(C.preventDefault(),d=!0,_())},I.onkeyup=I.onblur,ct("liqApply").onclick=()=>b(!0),ct("liqCancel").onclick=()=>b(!1),tn(o),M(),_(),{liquid:!0,step:w,hide:S,abort:T,cancel:()=>b(!1),apply:()=>b(!0),get solid(){return m||d},selection:()=>m&&!d?new Set(u):null,transformed:C=>y(u.map(P=>C.get(P)||P)),cursorAt:x,begin(C,P){let D=p-u.reduce((O,N)=>O+N.p.length/4,0);f=Gy(u,D,C,P),x(C,P)},move(C,P){x(C,P),f.move(C,P)},preview(){f?.flush()&&di(f.next)},finish(){f.flush();let C=f.changed?f.next:null;f=null,S(),C&&y(C)}}}var Gt=Uint8Array,Pn=Uint16Array,Oh=Int32Array,Bh=new Gt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),kh=new Gt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),qd=new Gt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ep=function(n,e){for(var t=new Pn(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new Oh(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},tp=ep(Bh,2),Wy=tp.b,Uh=tp.r;Wy[28]=258,Uh[258]=28;var np=ep(kh,0),m1=np.b,Yd=np.r,Nh=new Pn(32768);for(ht=0;ht<32768;++ht)Oi=(ht&43690)>>1|(ht&21845)<<1,Oi=(Oi&52428)>>2|(Oi&13107)<<2,Oi=(Oi&61680)>>4|(Oi&3855)<<4,Nh[ht]=((Oi&65280)>>8|(Oi&255)<<8)>>1;var Oi,ht,Eo=(function(n,e,t){for(var i=n.length,r=0,s=new Pn(e);r<i;++r)n[r]&&++s[n[r]-1];var o=new Pn(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(t){a=new Pn(1<<e);var c=15-e;for(r=0;r<i;++r)if(n[r])for(var h=r<<4|n[r],u=e-n[r],f=o[n[r]-1]++<<u,d=f|(1<<u)-1;f<=d;++f)a[Nh[f]>>c]=h}else for(a=new Pn(i),r=0;r<i;++r)n[r]&&(a[r]=Nh[o[n[r]-1]++]>>15-n[r]);return a}),Or=new Gt(288);for(ht=0;ht<144;++ht)Or[ht]=8;var ht;for(ht=144;ht<256;++ht)Or[ht]=9;var ht;for(ht=256;ht<280;++ht)Or[ht]=7;var ht;for(ht=280;ht<288;++ht)Or[ht]=8;var ht,ql=new Gt(32);for(ht=0;ht<32;++ht)ql[ht]=5;var ht,Xy=Eo(Or,9,0);var qy=Eo(ql,5,0);var ip=function(n){return(n+7)/8|0},rp=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Gt(n.subarray(e,t))};var Yy=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Hn=function(n,e,t){var i=new Error(e||Yy[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Hn),!t)throw i;return i};var Bi=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8},wo=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8,n[i+2]|=t>>16},Dh=function(n,e){for(var t=[],i=0;i<n.length;++i)n[i]&&t.push({s:i,f:n[i]});var r=t.length,s=t.slice();if(!r)return{t:op,l:0};if(r==1){var o=new Gt(t[0].s+1);return o[t[0].s]=1,{t:o,l:1}}t.sort(function(_,y){return _.f-y.f}),t.push({s:-1,f:25001});var a=t[0],c=t[1],h=0,u=1,f=2;for(t[0]={s:-1,f:a.f+c.f,l:a,r:c};u!=r-1;)a=t[t[h].f<t[f].f?h++:f++],c=t[h!=u&&t[h].f<t[f].f?h++:f++],t[u++]={s:-1,f:a.f+c.f,l:a,r:c};for(var d=s[0].s,i=1;i<r;++i)s[i].s>d&&(d=s[i].s);var m=new Pn(d+1),g=Fh(t[u-1],m,0);if(g>e){var i=0,v=0,p=g-e,l=1<<p;for(s.sort(function(y,w){return m[w.s]-m[y.s]||y.f-w.f});i<r;++i){var x=s[i].s;if(m[x]>e)v+=l-(1<<g-m[x]),m[x]=e;else break}for(v>>=p;v>0;){var S=s[i].s;m[S]<e?v-=1<<e-m[S]++-1:++i}for(;i>=0&&v;--i){var M=s[i].s;m[M]==e&&(--m[M],++v)}g=e}return{t:new Gt(m),l:g}},Fh=function(n,e,t){return n.s==-1?Math.max(Fh(n.l,e,t+1),Fh(n.r,e,t+1)):e[n.s]=t},Zd=function(n){for(var e=n.length;e&&!n[--e];);for(var t=new Pn(++e),i=0,r=n[0],s=1,o=function(c){t[i++]=c},a=1;a<=e;++a)if(n[a]==r&&a!=e)++s;else{if(!r&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(r),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(r);s=1,r=n[a]}return{c:t.subarray(0,i),n:e}},To=function(n,e){for(var t=0,i=0;i<e.length;++i)t+=n[i]*e[i];return t},sp=function(n,e,t){var i=t.length,r=ip(e+2);n[r]=i&255,n[r+1]=i>>8,n[r+2]=n[r]^255,n[r+3]=n[r+1]^255;for(var s=0;s<i;++s)n[r+s+4]=t[s];return(r+4+i)*8},Jd=function(n,e,t,i,r,s,o,a,c,h,u){Bi(e,u++,t),++r[256];for(var f=Dh(r,15),d=f.t,m=f.l,g=Dh(s,15),v=g.t,p=g.l,l=Zd(d),x=l.c,S=l.n,M=Zd(v),_=M.c,y=M.n,w=new Pn(19),T=0;T<x.length;++T)++w[x[T]&31];for(var T=0;T<_.length;++T)++w[_[T]&31];for(var b=Dh(w,7),E=b.t,I=b.l,C=19;C>4&&!E[qd[C-1]];--C);var P=h+5<<3,D=To(r,Or)+To(s,ql)+o,O=To(r,d)+To(s,v)+o+14+3*C+To(w,E)+2*w[16]+3*w[17]+7*w[18];if(c>=0&&P<=D&&P<=O)return sp(e,u,n.subarray(c,c+h));var N,X,z,j;if(Bi(e,u,1+(O<D)),u+=2,O<D){N=Eo(d,m,0),X=d,z=Eo(v,p,0),j=v;var te=Eo(E,I,0);Bi(e,u,S-257),Bi(e,u+5,y-1),Bi(e,u+10,C-4),u+=14;for(var T=0;T<C;++T)Bi(e,u+3*T,E[qd[T]]);u+=3*C;for(var H=[x,_],ee=0;ee<2;++ee)for(var ce=H[ee],T=0;T<ce.length;++T){var he=ce[T]&31;Bi(e,u,te[he]),u+=E[he],he>15&&(Bi(e,u,ce[T]>>5&127),u+=ce[T]>>12)}}else N=Xy,X=Or,z=qy,j=ql;for(var T=0;T<a;++T){var fe=i[T];if(fe>255){var he=fe>>18&31;wo(e,u,N[he+257]),u+=X[he+257],he>7&&(Bi(e,u,fe>>23&31),u+=Bh[he]);var F=fe&31;wo(e,u,z[F]),u+=j[F],F>3&&(wo(e,u,fe>>5&8191),u+=kh[F])}else wo(e,u,N[fe]),u+=X[fe]}return wo(e,u,N[256]),u+X[256]},Zy=new Oh([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),op=new Gt(0),Jy=function(n,e,t,i,r,s){var o=s.z||n.length,a=new Gt(i+o+5*(1+Math.ceil(o/7e3))+r),c=a.subarray(i,a.length-r),h=s.l,u=(s.r||0)&7;if(e){u&&(c[0]=s.r>>3);for(var f=Zy[e-1],d=f>>13,m=f&8191,g=(1<<t)-1,v=s.p||new Pn(32768),p=s.h||new Pn(g+1),l=Math.ceil(t/3),x=2*l,S=function(Ye){return(n[Ye]^n[Ye+1]<<l^n[Ye+2]<<x)&g},M=new Oh(25e3),_=new Pn(288),y=new Pn(32),w=0,T=0,b=s.i||0,E=0,I=s.w||0,C=0;b+2<o;++b){var P=S(b),D=b&32767,O=p[P];if(v[D]=O,p[P]=D,I<=b){var N=o-b;if((w>7e3||E>24576)&&(N>423||!h)){u=Jd(n,c,0,M,_,y,T,E,C,b-C,u),E=w=T=0,C=b;for(var X=0;X<286;++X)_[X]=0;for(var X=0;X<30;++X)y[X]=0}var z=2,j=0,te=m,H=D-O&32767;if(N>2&&P==S(b-H))for(var ee=Math.min(d,N)-1,ce=Math.min(32767,b),he=Math.min(258,N);H<=ce&&--te&&D!=O;){if(n[b+z]==n[b+z-H]){for(var fe=0;fe<he&&n[b+fe]==n[b+fe-H];++fe);if(fe>z){if(z=fe,j=H,fe>ee)break;for(var F=Math.min(H,fe-2),W=0,X=0;X<F;++X){var J=b-H+X&32767,ie=v[J],pe=J-ie&32767;pe>W&&(W=pe,O=J)}}}D=O,O=v[D],H+=D-O&32767}if(j){M[E++]=268435456|Uh[z]<<18|Yd[j];var Pe=Uh[z]&31,nt=Yd[j]&31;T+=Bh[Pe]+kh[nt],++_[257+Pe],++y[nt],I=b+z,++w}else M[E++]=n[b],++_[n[b]]}}for(b=Math.max(b,I);b<o;++b)M[E++]=n[b],++_[n[b]];u=Jd(n,c,h,M,_,y,T,E,C,b-C,u),h||(s.r=u&7|c[u/8|0]<<3,u-=7,s.h=p,s.p=v,s.i=b,s.w=I)}else{for(var b=s.w||0;b<o+h;b+=65535){var U=b+65535;U>=o&&(c[u/8|0]=h,U=o),u=sp(c,u+1,n.subarray(b,U))}s.i=o}return rp(a,0,i+ip(u)+r)},$y=(function(){for(var n=new Int32Array(256),e=0;e<256;++e){for(var t=e,i=9;--i;)t=(t&1&&-306674912)^t>>>1;n[e]=t}return n})(),Ky=function(){var n=-1;return{p:function(e){for(var t=n,i=0;i<e.length;++i)t=$y[t&255^e[i]]^t>>>8;n=t},d:function(){return~n}}};var jy=function(n,e,t,i,r){if(!r&&(r={l:1},e.dictionary)){var s=e.dictionary.subarray(-32768),o=new Gt(s.length+n.length);o.set(s),o.set(n,s.length),n=o,r.w=s.length}return Jy(n,e.level==null?6:e.level,e.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+e.mem,t,i,r)},Qy=function(n,e){var t={};for(var i in n)t[i]=n[i];for(var i in e)t[i]=e[i];return t};var Lt=function(n,e,t){for(;t;++e)n[e]=t,t>>>=8};var e_=(function(){function n(e,t){if(typeof e=="function"&&(t=e,e={}),this.ondata=t,this.o=e||{},this.s={l:0,i:32768,w:32768,z:32768},this.b=new Gt(98304),this.o.dictionary){var i=this.o.dictionary.subarray(-32768);this.b.set(i,32768-i.length),this.s.i=32768-i.length}}return n.prototype.p=function(e,t){this.ondata(jy(e,this.o,0,0,this.s),t)},n.prototype.push=function(e,t){this.ondata||Hn(5),this.s.l&&Hn(4);var i=e.length+this.s.z;if(i>this.b.length){if(i>2*this.b.length-32768){var r=new Gt(i&-32768);r.set(this.b.subarray(0,this.s.z)),this.b=r}var s=this.b.length-this.s.z;this.b.set(e.subarray(0,s),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(e.subarray(s),32768),this.s.z=e.length-s+32768,this.s.i=32766,this.s.w=32768}else this.b.set(e,this.s.z),this.s.z+=e.length;this.s.l=t&1,(this.s.z>this.s.w+8191||t)&&(this.p(this.b,t||!1),this.s.w=this.s.i,this.s.i-=2)},n.prototype.flush=function(){this.ondata||Hn(5),this.s.l&&Hn(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2},n})();var $d=typeof TextEncoder<"u"&&new TextEncoder,t_=typeof TextDecoder<"u"&&new TextDecoder,n_=0;try{t_.decode(op,{stream:!0}),n_=1}catch{}function Kd(n,e){if(e){for(var t=new Gt(n.length),i=0;i<n.length;++i)t[i]=n.charCodeAt(i);return t}if($d)return $d.encode(n);for(var r=n.length,s=new Gt(n.length+(n.length>>1)),o=0,a=function(u){s[o++]=u},i=0;i<r;++i){if(o+5>s.length){var c=new Gt(o+8+(r-i<<1));c.set(s),s=c}var h=n.charCodeAt(i);h<128||e?a(h):h<2048?(a(192|h>>6),a(128|h&63)):h>55295&&h<57344?(h=65536+(h&1047552)|n.charCodeAt(++i)&1023,a(240|h>>18),a(128|h>>12&63),a(128|h>>6&63),a(128|h&63)):(a(224|h>>12),a(128|h>>6&63),a(128|h&63))}return rp(s,0,o)}var i_=function(n){return n==1?3:n<6?2:n==9?1:0};var Xl=function(n){var e=0;if(n)for(var t in n){var i=n[t].length;i>65535&&Hn(9),e+=i+4}return e},jd=function(n,e,t,i,r,s,o,a){var c=i.length,h=t.extra,u=a&&a.length,f=Xl(h);Lt(n,e,o!=null?33639248:67324752),e+=4,o!=null&&(n[e++]=20,n[e++]=t.os),n[e]=20,e+=2,n[e++]=t.flag<<1|(s<0&&8),n[e++]=r&&8,n[e++]=t.compression&255,n[e++]=t.compression>>8;var d=new Date(t.mtime==null?Date.now():t.mtime),m=d.getFullYear()-1980;if((m<0||m>119)&&Hn(10),Lt(n,e,m<<25|d.getMonth()+1<<21|d.getDate()<<16|d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1),e+=4,s!=-1&&(Lt(n,e,t.crc),Lt(n,e+4,s<0?-s-2:s),Lt(n,e+8,t.size)),Lt(n,e+12,c),Lt(n,e+14,f),e+=16,o!=null&&(Lt(n,e,u),Lt(n,e+6,t.attrs),Lt(n,e+10,o),e+=14),n.set(i,e),e+=c,f)for(var g in h){var v=h[g],p=v.length;Lt(n,e,+g),Lt(n,e+2,p),n.set(v,e+4),e+=4+p}return u&&(n.set(a,e),e+=u),e},r_=function(n,e,t,i,r){Lt(n,e,101010256),Lt(n,e+8,t),Lt(n,e+10,t),Lt(n,e+12,i),Lt(n,e+16,r)},Qd=(function(){function n(e){this.filename=e,this.c=Ky(),this.size=0,this.compression=0}return n.prototype.process=function(e,t){this.ondata(null,e,t)},n.prototype.push=function(e,t){this.ondata||Hn(5),this.c.p(e),this.size+=e.length,t&&(this.crc=this.c.d()),this.process(e,t||!1)},n})();var zh=(function(){function n(e,t){var i=this;t||(t={}),Qd.call(this,e),this.d=new e_(t,function(r,s){i.ondata(null,r,s)}),this.compression=8,this.flag=i_(t.level)}return n.prototype.process=function(e,t){try{this.d.push(e,t)}catch(i){this.ondata(i,null,t)}},n.prototype.push=function(e,t){Qd.prototype.push.call(this,e,t)},n})();var ap=(function(){function n(e){this.ondata=e,this.u=[],this.d=1}return n.prototype.add=function(e){var t=this;if(this.ondata||Hn(5),this.d&2)this.ondata(Hn(4+(this.d&1)*8,0,1),null,!1);else{var i=Kd(e.filename),r=i.length,s=e.comment,o=s&&Kd(s),a=r!=e.filename.length||o&&s.length!=o.length,c=r+Xl(e.extra)+30;r>65535&&this.ondata(Hn(11,0,1),null,!1);var h=new Gt(c);jd(h,0,e,i,a,-1);var u=[h],f=function(){for(var p=0,l=u;p<l.length;p++){var x=l[p];t.ondata(null,x,!1)}u=[]},d=this.d;this.d=0;var m=this.u.length,g=Qy(e,{f:i,u:a,o,t:function(){e.terminate&&e.terminate()},r:function(){if(f(),d){var p=t.u[m+1];p?p.r():t.d=1}d=1}}),v=0;e.ondata=function(p,l,x){if(p)t.ondata(p,l,x),t.terminate();else if(v+=l.length,u.push(l),x){var S=new Gt(16);Lt(S,0,134695760),Lt(S,4,e.crc),Lt(S,8,v),Lt(S,12,e.size),u.push(S),g.c=v,g.b=c+v+16,g.crc=e.crc,g.size=e.size,d&&g.r(),d=1}else d&&f()},this.u.push(g)}},n.prototype.end=function(){var e=this;if(this.d&2){this.ondata(Hn(4+(this.d&1)*8,0,1),null,!0);return}this.d?this.e():this.u.push({r:function(){e.d&1&&(e.u.splice(-1,1),e.e())},t:function(){}}),this.d=3},n.prototype.e=function(){for(var e=0,t=0,i=0,r=0,s=this.u;r<s.length;r++){var o=s[r];i+=46+o.f.length+Xl(o.extra)+(o.o?o.o.length:0)}for(var a=new Gt(i+22),c=0,h=this.u;c<h.length;c++){var o=h[c];jd(a,e,o,o.f,o.u,-o.c-2,t,o.o),e+=46+o.f.length+Xl(o.extra)+(o.o?o.o.length:0),t+=o.b}r_(a,e,this.u.length,i,t),this.ondata(null,a,!0),this.d=2},n.prototype.terminate=function(){for(var e=0,t=this.u;e<t.length;e++){var i=t[e];i.t()}this.d=2},n})();function cp(n,e,t){let i=new Map(n.groups.map(a=>[a.id,{name:a.name,parts:new Map}])),r=0,s=0,o=0;for(let a of Dr(n)){let c=a.brush||vn;if(!c.opacity||a.flow?.every(g=>!g))continue;if(c.material==="Cutout"&&!t){o++;continue}let h=i.get(a.group),u=[c.material,a.color,c.opacity,c.material==="Glow"?c.glow:0,!!a.flow].join("_");h.parts.has(u)||h.parts.set(u,[]);let f=h.parts.get(u),d=f.at(-1),m=a.p.length/4*e;(!d||d.vertices+m>64e3)&&(d={lines:[],vertices:0,brush:c,color:a.color},f.push(d)),d.lines.push(a),d.vertices+=m,r++,s+=m}return{groups:[...i.values()].filter(a=>a.parts.size),sides:e,strokes:r,skipped:o,vertices:s,triangles:2*s-4*r}}function s_(n,e,t){let{lines:i,vertices:r}=n,s=new Float32Array(r*3),o=t?new Float32Array(r*4):null,a=new(r>65535?Uint32Array:Uint16Array)((2*r-4*i.length)*3),c=0,h=0;for(let d of i){let m=d.brush||vn,g=d.p.length/4;if(Eh(s,3*c,d.p,Mi.indexOf(m.profile),d.normal||[0,0,1],e),h=Ah(a,h,c,g,e),o){let v=new He(d.color);for(let p=0;p<g;p++)for(let l=0;l<e;l++,c++)v.toArray(o,4*c),o[4*c+3]=d.flow?.[p]??1}else c+=g*e}let u=new wt;u.setAttribute("position",new St(s,3)),u.setIndex(new St(a,1)),u.computeVertexNormals();let f=u.attributes.normal.array;for(let d=0;d<f.length;d+=3)!f[d]&&!f[d+1]&&!f[d+2]&&(f[d+1]=1);return u.computeBoundingBox(),{pos:s,colors:o,normals:f,indices:a,bounds:u.boundingBox}}var Vh=n=>new TextEncoder().encode(n),lp=n=>new He(n).convertLinearToSRGB().toArray().map(e=>+e.toFixed(7)).join(" ");function hp(n){let{brush:e,color:t}=n;return{name:e.material+"_"+t.slice(1),lit:e.material==="Shaded",glow:e.material==="Glow"?e.glow/100:0,alpha:e.opacity/100}}function o_(){let n={asset:{version:"2.0",generator:"Arcline"},scene:0,scenes:[{nodes:[]}],nodes:[],meshes:[],materials:[],accessors:[],bufferViews:[]},e=[],t=new Map,i=0,r;function s(a,c,h,u){let f=c==="SCALAR"?34963:34962,d=n.bufferViews.push({buffer:0,byteOffset:i,byteLength:a.byteLength,target:f})-1,m=a instanceof Float32Array?5126:a instanceof Uint16Array?5123:5125;e.push(new Blob([a])),i+=a.byteLength;let g=(4-i%4)%4;g&&(e.push(new Uint8Array(g)),i+=g);let v={bufferView:d,componentType:m,count:a.length/h,type:c};return u&&(v.min=u.min.toArray(),v.max=u.max.toArray()),n.accessors.push(v)-1}function o(a){let{name:c,lit:h,alpha:u,glow:f}=hp(a),d=u<1||!!a.lines[0].flow,m=[c,u,f,d].join("_");if(t.has(m))return t.get(m);let g={name:c,pbrMetallicRoughness:{baseColorFactor:[1,1,1,u],metallicFactor:0,roughnessFactor:.78}};d&&(g.alphaMode="BLEND"),a.brush.material==="Glow"?g.emissiveFactor=new He(a.color).multiplyScalar(f).toArray():h||(g.extensions={KHR_materials_unlit:{}},n.extensionsUsed=["KHR_materials_unlit"]);let v=n.materials.push(g)-1;return t.set(m,v),v}return{group(a){r=[];let c=n.meshes.push({name:a,primitives:r})-1;n.scenes[0].nodes.push(n.nodes.push({name:a,mesh:c})-1)},add(a,{pos:c,normals:h,colors:u,indices:f,bounds:d}){let m={POSITION:s(c,"VEC3",3,d),NORMAL:s(h,"VEC3",3),COLOR_0:s(u,"VEC4",4)};r.push({attributes:m,indices:s(f,"SCALAR",1),material:o(a)})},end(){n.buffers=[{byteLength:i}];let a=Vh(JSON.stringify(n)),c=new Uint8Array((4-a.length%4)%4).fill(32),h=a.length+c.length,u=new Uint32Array([1179937895,2,28+h+i,h,1313821514]);return new Blob([u,a,c,new Uint32Array([i,5130562]),...e],{type:"model/gltf-binary"})}}}function a_(n){let e=[],t=new Map,i=1,r=`# Arcline, Y up
`,s="",o,a=0,c=n?new ap((d,m)=>{d?o=d:e.push(m)}):null,h=n?new zh("model.obj",{level:1}):null;n&&(c.add(h),r+=`mtllib model.mtl
`);function u(d=!1){if(n?h.push(Vh(r),d):e.push(new Blob([r])),r="",o)throw o}function f(d,m){let{name:g,lit:v,alpha:p,glow:l}=hp(d),x=p*(m.flow?m.flow.reduce((M,_)=>M+_,0)/m.flow.length:1),S=[g,x,l].join("_");if(!t.has(S)){let M=g+"_"+(t.size+1);t.set(S,M),s+="newmtl "+M+`
Kd `+lp(m.color)+`
d `+x+`
illum `+(v?2:0)+`
`,v&&(s+=`Ks 0.12 0.12 0.12
Ns 18
`),l&&(s+="Ke "+new He(m.color).multiplyScalar(l).convertLinearToSRGB().toArray().join(" ")+`
`),s+=`
`}return t.get(S)}return{group(d){r+="o "+ ++a+"_"+d.replace(/[^\p{L}\p{N}_.-]/gu,"_")+`
`},add(d,{pos:m,normals:g,indices:v},p){let l=n?"":" "+lp(d.color);for(let M=0;M<m.length;M+=3)r+="v "+m[M]+" "+m[M+1]+" "+m[M+2]+l+`
`,r+="vn "+g[M]+" "+g[M+1]+" "+g[M+2]+`
`,r.length>262144&&u();let x=0,S;for(let M of d.lines){let _=x+(M.p.length/4*p*2-4)*3;if(n){let y=f(d,M);y!==S&&(r+="usemtl "+y+`
`),S=y}for(let y=x;y<_;y+=3){let w=i+v[y],T=i+v[y+1],b=i+v[y+2];r+="f "+w+"//"+w+" "+T+"//"+T+" "+b+"//"+b+`
`,r.length>262144&&u()}x=_}i+=m.length/3},end(){if(u(!0),n){let d=new zh("model.mtl",{level:1});if(c.add(d),d.push(Vh(s),!0),c.end(),o)throw o}return new Blob(e,{type:n?"application/zip":"model/obj"})}}}async function up(n,e,t){let i=e==="glb",r=i?o_():a_(e==="zip"),s=0,o=performance.now();for(let a of n.groups){r.group(a.name);for(let c of a.parts.values())for(let h of c)r.add(h,s_(h,n.sides,i),n.sides),s+=h.vertices,performance.now()-o>40&&(await t(s/n.vertices),o=performance.now())}return r.end()}var Pt=n=>document.getElementById(n),fp=()=>new Promise(n=>requestAnimationFrame(n));function dp(n,e){return n>=1?[e,Math.max(1,Math.round(e/n))]:[Math.max(1,Math.round(e*n)),e]}function Hh(n,e,t){let i=document.createElement("a");i.href=URL.createObjectURL(n),i.download=(e.replace(/[^\p{L}\p{N} _()-]/gu,"-").trim()||"Arcline")+"."+t,document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),6e4)}function pp(n,e,t){let i=Pt("imageExport"),r=Pt("exportSettings"),s=Pt("saveImage"),o=Pt("exportPreview"),a=Pt("exportStatus"),c=Pt("exportSize"),h=Pt("exportFormat"),u=Pt("exportBackground"),f=Pt("exportPlanes"),d=Pt("exportRatio"),m=Pt("exportCustom");if(i.open)return;n.environment&&(u.value="studio");let g;try{g=zd(n)}catch{t("Unable to prepare image. Try hiding some groups.");return}let v=0,p=!1,l=!1,x,S=Math.min(4096,Math.max(Pt("stage").width,Pt("stage").height));Pt("exportCamera").textContent=g.flat?"Orthographic":"Perspective",Pt("planeRow").hidden=!g.planes,f.checked=!1,d.value="view",r.disabled=!1;function M(y,w=!1){a.textContent=y,a.classList.toggle("error",w)}async function _(){if(p||l)return;let y=++v;s.disabled=!0;let w=h.value==="png";u.querySelector("[value=transparent]").disabled=!w,!w&&u.value==="transparent"&&(u.value="solid"),s.textContent=w?"Download PNG":"Download JPEG",Pt("solidRow").hidden=u.value!=="solid",Pt("customRow").hidden=c.value!=="custom";let T=c.value==="custom"?+m.value:c.value==="screen"?S:+c.value;if(!Number.isInteger(T)||T<64||T>4096){Pt("exportPixels").textContent="\u2014",M("Choose a whole number from 64 to 4096.",!0);return}let[b,E]=d.value.split(":").map(Number),I=d.value==="view"?g.aspect:b/E,[C,P]=dp(I,T);if(Pt("exportPixels").textContent=C+" \xD7 "+P+" px",Pt("exportHint").textContent=(d.value==="view"?"Full camera view. ":"Centered crop. ")+(u.value==="transparent"?"Checkerboard indicates transparency. Glow halos and floor shadows are off.":"Guides, grid and editor controls are omitted."),x={width:C,height:P,background:u.value,color:Pt("exportColor").value,include:f.checked,format:h.value},M("Preparing preview\u2026"),await fp(),l||v!==y)return;let[D,O]=dp(I,640);o.width=D,o.height=O;try{if(await g.draw(o,x),l||v!==y)return;M(f.checked?"Includes visible reference planes.":g.hasInk?"":"No visible strokes to export."),s.disabled=!1}catch(N){!l&&v===y&&M(N.message,!0)}}r.oninput=_,Pt("closeExport").onclick=()=>i.close(),i.onclose=()=>{l=!0,v++,g.dispose(),r.oninput=s.onclick=i.onclose=null},s.onclick=async()=>{if(p||s.disabled)return;p=!0,r.disabled=s.disabled=!0;let y=document.createElement("canvas");y.width=x.width,y.height=x.height;let w=async T=>{if(M("Rendering "+Math.round(100*T)+"%"),await fp(),l||!i.open)throw Error("Cancelled")};try{await w(0),await g.draw(y,x,w),M("Encoding image\u2026");let T="image/"+x.format,b=await new Promise(E=>y.toBlob(E,T,.95));if(l||!i.open)return;if(!b||b.type!==T)throw Error("Image too large for this device. Choose a lower resolution.");Hh(b,e,x.format==="jpeg"?"jpg":"png"),i.close(),t("Download requested \xB7 "+y.width+" \xD7 "+y.height+" px")}catch(T){l||M(T.message,!0)}finally{y.width=y.height=1,l||(p=!1,r.disabled=s.disabled=!1)}},i.showModal(),_()}var Gn=n=>document.getElementById(n),l_={glb:"One file with vertex colors, pressure opacity and unlit, shaded or emissive materials.",zip:"Extract both files together and open model.obj beside model.mtl. Pressure opacity is averaged per stroke.",obj:"One OBJ with RGB vertices. Requires a viewer with vertex color support. Choose ZIP for materials and opacity."};function mp(n,e,t){let i=Gn("modelExport"),r=Gn("modelSettings"),s=Gn("saveModel"),o=Gn("modelFormat"),a=Gn("modelDetail"),c=Gn("modelCutters"),h=Gn("modelStatus"),u,f=!1;c.checked=!1,r.disabled=!1;function d(v,p=!1){h.textContent=v,h.classList.toggle("error",p)}function m(){u=cp(n,+a.value,c.checked);let{strokes:v,groups:p,triangles:l,vertices:x,skipped:S}=u;Gn("modelGroups").textContent=p.length+" visible "+(p.length===1?"group":"groups")+" \xB7 "+v+" "+(v===1?"stroke":"strokes"),Gn("modelCount").textContent=x.toLocaleString()+" vertices \xB7 "+l.toLocaleString()+" triangles",Gn("modelHint").textContent=l_[o.value],Gn("cutterRow").hidden=!c.checked&&!S,s.textContent="Download "+o.value.toUpperCase(),s.disabled=!v,v?x>5e5?d("Large model. Try Light detail or Solo on tablets."):d(S?S+" Cutout skipped":"Y up \xB7 World scale"):d("No exportable strokes visible.",!0)}r.oninput=m,Gn("closeModel").onclick=()=>i.close(),i.onclose=()=>{f=!0,r.oninput=s.onclick=i.onclose=null};async function g(v){if(d("Building "+Math.round(100*v)+"%"),await new Promise(p=>requestAnimationFrame(p)),f||!i.open)throw Error("Cancelled")}s.onclick=async()=>{if(s.disabled)return;let v=o.value;r.disabled=s.disabled=!0;try{await g(0);let p=await up(u,v,g);await g(1),Hh(p,e,v),i.close(),t(v==="zip"?"Extract model.obj and model.mtl together":"Download requested \xB7 "+v.toUpperCase())}catch(p){if(f)return;console.error(p),d("Export failed. Try Light detail or fewer groups.",!0),r.disabled=s.disabled=!1}},m(),i.showModal()}var ei=n=>document.getElementById(n);function gp(n,e,t){let i=ei("board"),r=ei("boardFrame"),s=ei("boardPhoto"),o=ei("boardAlpha"),a=ei("boardPick"),c=new Map,h,u,f=!1,d=!1,m=1,g=0,v=0,p;function l(w,T,b){return Math.max(T,Math.min(w,b))}function x(){i.hidden||(i.style.left=l(i.offsetLeft,4,innerWidth-i.offsetWidth-4)+"px",i.style.top=l(i.offsetTop,4,innerHeight-i.offsetHeight-4)+"px")}function S(){let w=r.clientWidth*m*.5,T=r.clientHeight*m*.5;g=l(g,-w,w),v=l(v,-T,T),s.style.transform="translate("+g+"px,"+v+"px) scale("+m+")"}function M(w){d=w,a.classList.toggle("on",w)}function _(w){f=w,ei("lockBoard").textContent=w?"Unlock":"Lock";for(let T of["gripBoard","boardResize","boardPick","boardAlpha","boardPlace","hideBoard"])ei(T).disabled=w;M(!1),c.clear()}ei("lockBoard").onclick=()=>_(!f),ei("hideBoard").onclick=()=>n("hidden",h),ei("boardPlace").onclick=()=>n("place",h),o.oninput=()=>{s.style.opacity=o.value/100},o.onchange=()=>n("opacity",h,+o.value),a.onclick=()=>M(!d);for(let w of["gripBoard","boardResize"]){let T=ei(w);T.onpointerdown=b=>{if(f)return;T.setPointerCapture(b.pointerId);let E=i.offsetLeft,I=i.offsetTop,C=i.offsetWidth,P=i.offsetHeight;T.onpointermove=D=>{if(!T.hasPointerCapture(D.pointerId))return;let O=D.clientX-b.clientX,N=D.clientY-b.clientY;w==="gripBoard"?(i.style.left=E+O+"px",i.style.top=I+N+"px"):(i.style.width=l(C+O,236,innerWidth-E-4)+"px",i.style.height=l(P+N,230,innerHeight-I-4)+"px",S()),x()}}}function y(){let[w,T]=c.values();return w?T?{x:(w.x+T.x)/2,y:(w.y+T.y)/2,len:Math.max(1,Math.hypot(w.x-T.x,w.y-T.y))}:w:null}return r.onpointerdown=w=>{if(!f){if(d){let T=s.getBoundingClientRect(),b=Math.min(T.width/s.naturalWidth,T.height/s.naturalHeight),E=Math.floor((w.clientX-T.left-T.width/2)/b+s.naturalWidth/2),I=Math.floor((w.clientY-T.top-T.height/2)/b+s.naturalHeight/2);if(!(E>=0&&E<s.naturalWidth&&I>=0&&I<s.naturalHeight))return;let C=document.createElement("canvas").getContext("2d");C.drawImage(s,E,I,1,1,0,0,1,1);let P=C.getImageData(0,0,1,1).data.slice(0,3),D="#"+Array.from(P,O=>O.toString(16).padStart(2,"0")).join("");e(D),M(!1),t("Sampled "+D);return}r.setPointerCapture(w.pointerId),c.set(w.pointerId,{x:w.clientX,y:w.clientY}),p=y()}},r.onpointermove=w=>{if(!c.has(w.pointerId))return;c.set(w.pointerId,{x:w.clientX,y:w.clientY});let T=y();g+=T.x-p.x,v+=T.y-p.y,T.len&&p.len&&(m=l(m*T.len/p.len,1,12)),p=T,S()},r.onpointercancel=r.onlostpointercapture=r.onpointerup=w=>{c.delete(w.pointerId),p=y()},r.onwheel=w=>{f||(w.preventDefault(),m=l(m*Math.exp(-w.deltaY*.002),1,12),S())},r.ondblclick=()=>{f||(g=v=0,m=1,S())},window.addEventListener("resize",x),(w=[])=>{h=w.findIndex(b=>b.mode==="board");let T=w[h];if(i.hidden=!T,!T){u=null,s.removeAttribute("src"),c.clear();return}u!==T.data&&(u=T.data,s.src=u,g=v=0,m=1,_(!1),S()),o.value=T.opacity,s.style.opacity=T.opacity/100,x()}}var mi=(n,e)=>Math.hypot(n.x-e.x,n.y-e.y),c_=2*Math.PI;function Yl(n,e,t,i){if(!i||!n)return t;let r=1-Math.exp(-mi(e,t)/(i*.24));return{...t,x:n.x+(t.x-n.x)*r,y:n.y+(t.y-n.y)*r}}function vp(n){let e=n[0],t=n.at(-1),i=mi(e,t),r=e.x,s=e.x,o=e.y,a=e.y,c=0,h=e;for(let y of n)r=Math.min(r,y.x),s=Math.max(s,y.x),o=Math.min(o,y.y),a=Math.max(a,y.y),c+=mi(h,y),h=y;let u={x:(r+s)/2,y:(o+a)/2},f=(s-r+a-o)/4;if(f>4&&i<f*.65&&c>f*4.6&&c<f*9&&n.every(y=>Math.abs(mi(u,y)-f)<f*.32)){let y=0;for(let w of n)y+=(h.x-u.x)*(w.y-u.y)-(h.y-u.y)*(w.x-u.x),h=w;return{kind:"Circle",center:u,r:f,start:e,sign:Math.sign(y)||1}}if(i<7||c>i*2.15)return null;let d=(t.x-e.x)/i,m=(t.y-e.y)/i,g=y=>(y.y-e.y)*d-(y.x-e.x)*m,v=0,p=0;for(let y of n){let w=g(y);p=Math.min(p,w),v=Math.max(v,w)}let l=Math.max(4,i*.045);if(Math.max(v,-p)<l)return{kind:"Line",a:e,b:t};if(Math.min(v,-p)>l)return null;let x=v>-p?v:p,S={x:(e.x+t.x)/2,y:(e.y+t.y)/2},M={kind:"Arc",a:e,b:t,mid:S,dx:d,dy:m,h:x,length:i},_=xp(M);return n.some(y=>Math.abs(mi(y,_.center)-_.r)>Math.max(6,i*.09))?null:M}function xp({length:n,h:e,dx:t,dy:i,mid:r}){let s=e/2-n*n/(8*e);return{center:{x:r.x-i*s,y:r.y+t*s},r:Math.abs(e-s),sweep:-4*Math.atan(2*e/n)}}function yp(n,e,t){let i=e?.shape||vp(n);if(!i)return;let{kind:r,a:s,b:o}=i,a,c;if(r==="Line"||r==="Arc"&&Math.abs(i.h)<.1){let u=r==="Line"&&e?t:o;a=mi(s,u)/3,c=f=>({x:s.x+(u.x-s.x)*f,y:s.y+(u.y-s.y)*f})}else{let u=r==="Circle",{center:f,r:d,sweep:m}=u?{...i,sweep:c_*(i.sign||1)}:xp(i),g=u?i.start:s,v=Math.atan2(g.y-f.y,g.x-f.x);a=Math.max(u?32:8,Math.abs(m)*d/3),c=p=>({x:f.x+d*Math.cos(v+m*p),y:f.y+d*Math.sin(v+m*p)})}let h=Math.min(2048,Math.max(2,Math.ceil(a)));return Array.from({length:h+1},(u,f)=>{let d=f/h,m=d*(n.length-1),g=Math.floor(m),v=n[g],p=n[g+1]||v;return{...c(d),pressure:v.pressure+(p.pressure-v.pressure)*(m-g)}})}function _p(n,e,t){if(n.path||(n.path=[]),n.tip=e,n.lock){let{shape:i,anchor:r,h:s}=n.lock;i.kind==="Circle"&&(i.r=mi(e,i.center),i.start=e),i.kind==="Arc"&&(i.h=s+(e.y-r.y)*i.dx-(e.x-r.x)*i.dy);return}n.path.length&&mi(n.path.at(-1),e)<1||(n.path.push(e),!(n.anchor&&mi(n.anchor,e)<5)&&(n.anchor=e,clearTimeout(n.timer),n.timer=setTimeout(()=>{let i=n.path[0],r=n.path.every(s=>mi(i,s)<6)?{kind:"Circle",center:i,start:i,r:0}:vp(n.path);r&&(n.lock={shape:r,anchor:n.tip,h:r.h},t(r.kind))},450)))}function Gh(n,e){let t=[];if(!e)return t;for(let i of n){let r=0;for(let s=0;s<i.p.length;s+=4){for(let o=0;o<3;o++)Math.abs(i.p[s+o])>1e-7&&(r|=1<<o);if((r&e)===e)break}for(let s=1;s<=7;s++){if((r&e&s)!==s)continue;let o=(c,h)=>s&1<<h%4?-c:c,a={...i,p:i.p.map(o)};i.normal&&(a.normal=i.normal.map(o)),t.push(a)}}return t}var Wt=n=>document.getElementById(n);function Mp(n,e,t){let i=Wt("assistPanel"),r=Wt("smoothQuick"),s=Wt("scratch"),o=s.getContext("2d"),a=[...Wt("planes").children],c=0,h=40,u=!1,f=!1,d=1,m,g,v;try{let _=JSON.parse(localStorage.getItem("arcline-stabilization"));_?.memory>0&&_.memory<=100&&(h=Number(_.memory),c=_.on?h:0)}catch{}function p(){i.hidden=!0}function l(){Wt("smooth").value=c,Wt("strength").textContent=r.textContent=c+"%",r.classList.toggle("on",!!c),Wt("pen").classList.toggle("ruler",u),Wt("aids").classList.toggle("on",u||f),Wt("aids").lastChild.textContent=f?"XYZ".split("").filter((y,w)=>d&1<<w).join(""):"Assist",Wt("reflect").hidden=!f;function _(y,w){y.classList.toggle("on",w),y.setAttribute("aria-pressed",String(w))}_(Wt("correct"),u),_(Wt("mirror"),f),a.forEach((y,w)=>_(y,f&&!!(d&1<<w)))}function x(_){c=Math.min(100,Math.max(0,Math.round(_))),c&&(h=c);try{localStorage.setItem("arcline-stabilization",JSON.stringify({on:!!c,memory:h}))}catch{}l()}Wt("smooth").oninput=_=>x(+_.target.value),r.onpointerdown=_=>{r.setPointerCapture(_.pointerId),m={y:_.clientY,start:c}},r.onpointermove=_=>{if(!m)return;let y=m.y-_.clientY;Math.abs(y)>4&&(m.moved=!0),m.moved&&x(m.start+y)},r.onpointerup=()=>{m&&!m.moved&&x(c?0:h),m=null},r.onpointercancel=()=>{m=null},r.onclick=_=>{_.detail||x(c?0:h)};function S(){u=!u,l(),n(u?"Correction on \xB7 Line, arc or circle":"Freehand")}function M(){f=!f,l(),f&&t(d),n(f?"Mirror \xB7 "+Wt("aids").lastChild.textContent:"Mirror off")}return Wt("correct").onclick=S,Wt("mirror").onclick=M,a.forEach((_,y)=>_.onclick=()=>{let w=f?d^1<<y:1<<y;w&&(d=w),f=!!w,l(),f&&t(d),n(f?"Mirror \xB7 "+Wt("aids").lastChild.textContent:"Mirror off")}),Wt("aids").onclick=()=>{if(!i.hidden)return p();e(),i.hidden=!1,o.clearRect(0,0,540,144),o.fillStyle="#567084",o.font="25px system-ui",o.fillText("Try a stroke here",166,82)},Wt("closeAids").onclick=p,s.onpointerdown=_=>{s.setPointerCapture(_.pointerId),o.clearRect(0,0,540,144),o.beginPath(),o.strokeStyle="#203044",o.lineWidth=5,o.lineCap="round",g=v=null,s.onpointermove(_)},s.onpointermove=_=>{if(!s.hasPointerCapture(_.pointerId))return;let y=s.getBoundingClientRect(),w={x:_.clientX-y.left,y:_.clientY-y.top},T=Yl(g,v,w,c);o.lineTo(T.x*540/y.width,T.y*144/y.height),o.stroke(),g=T,v=w},l(),{hide:p,toggleCorrection:S,toggleMirror:M,get smooth(){return c},get correct(){return u},get mask(){return f?d:0},reset(){p(),f=u=!1,l()}}}var dn=n=>document.getElementById(n);function Sp({state:n,store:e,toast:t}){let i="World",r=null,s,o=()=>n().doc?.environment||ui;function a(m,g=!0){let v={...o(),...m};_o(v),e(v,g),c(v)}function c(m){if(!s?.isConnected)return;for(let v of s.querySelectorAll("[data-field]")){let p=v.dataset.field,l=m[p];if(v.type==="checkbox")v.checked=l;else if(v.tagName==="BUTTON")v.classList.toggle("on",v.dataset.choice===l);else if(v.tagName==="OUTPUT"){let x=v.dataset.unit;v.textContent=p==="aperture"?"\u0192/"+(l/10).toFixed(1):l+x}else(v!==document.activeElement||v.type!=="text")&&(v.value=l)}for(let v of s.querySelectorAll("[data-when]"))v.hidden=!m[v.dataset.when];!m.render&&r==="tint"&&(r=null,s.querySelector("[data-pick]").textContent="Pick");let g=s.querySelector("fieldset");if(g.disabled=!m.render,s.querySelector(".envOff").hidden=m.render,i==="World")dn("envPhoto").disabled=!m.backdrop,dn("removeBackdrop").hidden=!m.backdrop,dn("photoImport").textContent=m.backdrop?"Replace photo":"Import photo";else if(i==="Lighting"){let v=dn("lightPad"),p=m.heading*Math.PI/180,l=m.altitude*Math.PI/180;v.style.setProperty("--x",50+43*Math.sin(p)*Math.cos(l)+"%"),v.style.setProperty("--y",50-43*Math.sin(l)+"%"),v.style.setProperty("--tint",m.tint),dn("sunInfo").textContent=m.altitude<=0?"Light is below the horizon. Floor shadows are off.":"Drag the sphere to aim the sun. Use Shaded ink for shadows."}}function h(m,g,v=g){return'<label title="'+v+'"><input type="checkbox" id="env-'+m+'" data-field="'+m+'">'+g+"</label>"}function u(m,g,v="%",p=""){let[l,x]=po[m];return'<label class="envRange" '+(p?'data-when="'+p+'"':"")+">"+g+'<output data-field="'+m+'" data-unit="'+v+'"></output><input type="range" id="env-'+m+'" data-field="'+m+'" min="'+l+'" max="'+x+'"></label>'}function f(m,g){return'<div class="envLine"><b>'+g+'</b><input type="color" aria-label="'+g+'" data-field="'+m+'"><input type="text" aria-label="'+g+' hex" maxlength="7" data-field="'+m+'"><button data-pick="'+m+'" title="Sample '+g+'">Pick</button></div>'}function d(m){r=null,s=document.createElement("article"),s.className="environment",m.append(s);let g=["World","Lighting","Effects"].map(l=>'<button data-tab="'+l+'" class="'+(l===i?"on":"")+'">'+l+"</button>").join(""),v="",p="";i==="World"?(v='<div class="envLine">'+h("grid","Grid","Floor grid")+h("axes","XYZ axes")+'<button id="envReset">Reset all</button></div><div class="envLine envTypes">'+["Studio","Color","Photo"].map(l=>'<button id="env'+l+'" data-field="background" data-choice="'+l+'">'+l+"</button>").join("")+"</div>"+f("world","World color")+'<div class="envLine"><button id="photoImport"></button><button id="removeBackdrop">Remove photo</button></div><small>Photos stay fixed as you orbit. Fog uses the world color.</small>',p=h("fog","Fog")+u("density","Density","%","fog")):i==="Lighting"?p='<div class="envLine"><div id="lightPad"></div><div><button id="envAlign">Align to camera</button><small id="sunInfo"></small></div></div>'+u("heading","Heading","\xB0")+u("altitude","Altitude","\xB0")+f("tint","Light tint")+u("sun","Sun intensity")+'<div class="envLine">'+h("shadows","Ground shadows")+h("toon","Toon")+"</div>"+u("opacity","Shadow opacity","%","shadows"):p=h("glow","Glow halos")+u("spread","Spread","%","glow")+h("blur","Depth of field")+u("aperture","Aperture","","blur")+'<small data-when="blur">Focus follows the camera pivot. Lower \u0192 values increase blur.</small>'+h("grain","Film grain")+u("noise","Amount","%","grain")+h("pixels","Pixelation")+u("block","Block size"," px","pixels"),s.innerHTML='<div class="envLine">'+h("render","Rendering")+'<button id="envProjection">Projection</button><button id="envHome">Reset view</button></div><nav>'+g+"</nav>"+v+'<small class="envOff">Enable Rendering to adjust lighting and effects.</small><fieldset>'+p+"</fieldset>";for(let l of s.querySelectorAll("[data-tab]"))l.onclick=()=>{i=l.dataset.tab,s.remove(),d(m),m.scrollTop=0};dn("envProjection").onclick=()=>dn("projection").click(),dn("envHome").onclick=()=>dn("home").click();for(let l of s.querySelectorAll("[data-choice]"))l.onclick=()=>a({background:l.dataset.choice});for(let l of s.querySelectorAll("[data-pick]"))l.onclick=()=>{!o().render&&i==="Lighting"||(r=r?null:l.dataset.pick,l.textContent=r?"Cancel":"Pick",t(r?"Tap a color on the canvas":""))};for(let l of s.querySelectorAll("input")){let x=l.dataset.field,S=M=>{let _=l.value;if(l.type==="text"||l.type==="color"){if(!/^#?[a-f0-9]{6}$/i.test(_)){l.value=o()[x];return}_.startsWith("#")||(_="#"+_),l.value=_}else _=l.type==="checkbox"?l.checked:+_;a({[x]:_,...x==="world"&&o().background==="Studio"?{background:"Color"}:{}},M)};(l.type==="range"||l.type==="color")&&(l.oninput=()=>S(!1)),l.type==="text"&&(l.onkeydown=M=>{M.key==="Enter"&&l.blur()}),l.onchange=()=>S(!0),l.onpointercancel=()=>a({})}if(i==="World")dn("envReset").onclick=()=>{confirm("Reset this environment and remove its backdrop?")&&a(ui)},dn("removeBackdrop").onclick=()=>a({backdrop:null,background:o().background==="Photo"?"Color":o().background}),dn("photoImport").onclick=()=>{let l=document.createElement("input"),x=n().item;l.type="file",l.accept="image/png,image/jpeg,image/webp",l.onchange=async()=>{if(l.files[0])try{let{data:S,aspect:M}=await Ll(l.files[0]);x===n().item&&a({backdrop:{data:S,aspect:M},background:"Photo"})}catch(S){t(S.message)}},l.click()};else if(i==="Lighting"){dn("envAlign").onclick=()=>a(Ad());let l=dn("lightPad"),x;l.onpointerdown=S=>{!o().render||x||(l.setPointerCapture(S.pointerId),x={id:S.pointerId,x:S.clientX,y:S.clientY,...o()})},l.onpointermove=S=>{if(x?.id!==S.pointerId)return;let M=Math.round(x.heading+2*(S.clientX-x.x));a({heading:((M+180)%360+360)%360-180,altitude:Math.max(-90,Math.min(90,Math.round(x.altitude+x.y-S.clientY)))},!1)},l.onlostpointercapture=()=>{x&&(x=null,a({}))}}c(o())}return{mount:d,reset(){r=null,i="World"},grid(){a({grid:!o().grid})},sample(m,g){if(!r||!s?.isConnected||dn("stagePanel").hidden)return!1;let v=Ed(m,g);return a({[r]:v,...r==="world"?{background:"Color"}:{}}),s.querySelector("[data-pick]").textContent="Pick",r=null,t(v),!0}}}var h_={camera:"M3 6h4l2-3h6l2 3h4v14H3zM8 13a4 4 0 1 0 8 0 4 4 0 1 0-8 0",liquify:"M3 7c6 0 5-4 11-4a7 7 0 0 1 0 14c-6 0-5-4-11-4M3 10h11a2 2 0 1 0-2-2M3 17c5 0 6 4 11 4",check:"M4 12l5 5L20 6",vacuum:"M4 20h16l-2-5H6zM9 15V9a3 3 0 0 1 3-3h4a2 2 0 0 0 2-2V2M13 15v-4a1 1 0 0 1 1-1h2a6 6 0 0 0 6-6V2M8 18h8",assist:"M3 19 18 4l3 3L6 22zM15 7l2 2M11 11l2 2M7 15l2 2M4 3v6M1 6h6",mirror:"M12 2v20M9 5 2 17h7zM15 5l7 12h-7z",layers:"M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",eye:"M2 12Q12 -3 22 12Q12 27 2 12ZM9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0",grip:"M6 9h12M6 15h12",send:"M3 12h16M13 6l6 6-6 6M22 5v14",brush:"M9 14 18 3q2-2 3 1L11 16M10 15C3 11 7 20 2 20q10 3 9-4z",sample:"M14 5l5 5m-6-4 5 5-9 9H4v-5zM15 7l4-4a2 2 0 0 1 3 3l-4 4",select:"M4 3l16 8-7 2 5 7-3 2-5-7-4 5z",copy:"M9 9h12v12H9zM15 6V3H3v12h3",trash:"M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7",move:"M3 12h18M12 3v18M6 9l-3 3 3 3M18 9l3 3-3 3M9 6l3-3 3 3M9 18l3 3 3-3",rotate:"M4 10a8 8 0 1 1 1 7M4 4v6h6",scale:"M4 14v6h6m-6 0L20 4m-6 0h6v6",frame:"M3 9V4h5M16 4h5v5M21 15v5h-5M8 20H3v-5M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",folder:"M2 7V5h7l3 3h10v12H2zM2 10h20",library:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",recent:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2",import:"M12 16V3m-5 5 5-5 5 5M3 14v6h18v-6",search:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6",pen:"M4 20l5-1L21 7a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0L5 15zM14 6l4 4M5 15l4 4",down:"M7 10l5 5 5-5",guide:"M3 18c7 0 3-12 10-12h8c-7 0-3 12-10 12zM3 18V6h10M21 6v12H11",erase:"M9 20l-6-6L15 2l7 7-11 11H9zm-1-11 7 7M10 20h11",undo:"M9 5l-6 6 6 6M3 11h11q6 0 6 7",redo:"M15 5l6 6-6 6m6-6H10q-6 0-6 7",plus:"M12 5v14M5 12h14",force:"M12 2 4 14l4 7h8l4-7zM12 2v10m0 0a2 2 0 1 1-.01 0",home:"M3 10l9-8 9 8v10h-6v-6H9v6H3z",grid:"M6 4h12l4 16H2zM10 4 9 20m5-16 1 16M5 9h14M4 14h16",cube:"M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5m-9 5v10",finger:"M8 13V5a1.7 1.7 0 0 1 3.4 0v7-3a1.7 1.7 0 0 1 3.4 0v3-2a1.7 1.7 0 0 1 3.4 0v3-1a1.6 1.6 0 0 1 3.2 0v4l-3 6H10L3 14q-1-3 2-2l3 3z",plane:"M2 12l10-6 10 6-10 6zM12 6v12M7 9l10 6M7 15l10-6",x:"M6 6l12 12M6 18 18 6"};for(let n of document.querySelectorAll("[data-i]"))Wh(n);function Wh(n){n.insertAdjacentHTML("afterbegin",'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+h_[n.dataset.i]+'"/></svg>'),n.title&&n.setAttribute("aria-label",n.title)}var pn=n=>document.getElementById(n);function Wn(n,e,t=n,i){let r=document.createElement("button");return r.textContent=n,r.onclick=e,r.title=t,r.setAttribute("aria-label",t),i&&(r.dataset.i=i,Wh(r)),r}function bp(n,e){let t,i,r;n.oncontextmenu=s=>s.preventDefault(),n.onpointerdown=s=>{s.button||(i=s.clientX,r=s.clientY,t=setTimeout(e,480))},n.onpointermove=s=>{Math.hypot(i-s.clientX,r-s.clientY)>9&&clearTimeout(t)},n.onpointerup=n.onpointercancel=n.onpointerleave=()=>clearTimeout(t)}function u_(n,e,t){n.onpointerdown=i=>{if(i.button)return;n.setPointerCapture(i.pointerId);let r=pn("rows"),s=n.parentElement,o=e;n.onpointermove=a=>{let c=r.getBoundingClientRect();a.clientY<c.top+22&&(r.scrollTop-=15),a.clientY>c.bottom-22&&(r.scrollTop+=15),o=Math.max(0,Math.min(r.children.length-1,Math.floor((a.clientY-c.top+r.scrollTop)/s.offsetHeight))),r.querySelector(".drop")?.classList.remove("drop"),o!==e&&r.children[o].classList.add("drop")},n.onpointercancel=n.onpointerup=a=>{n.onpointermove=null,r.querySelector(".drop")?.classList.remove("drop"),a.type==="pointerup"&&o!==e&&t(e,o)}}}function wp({environment:n,state:e,edit:t,activate:i,toast:r,pick:s,saveGuide:o,useGuide:a,hideBrush:c,imageAction:h}){let u=pn("stagePanel"),f=pn("rows"),d=pn("groupActions"),m=[...pn("stageTabs").children],g=new Set,v=0,p=null;function l(){u.hidden=!0,pn("openStage").classList.remove("on"),g.clear(),p=null,v=0,n.reset()}function x(){g.clear(),p=null,M()}pn("closeStage").onclick=l,pn("openStage").onclick=()=>{if(!u.hidden)return l();c(),u.hidden=!1,pn("openStage").classList.add("on"),M()};for(let _ of["brushes","size","alpha"])pn(_).addEventListener("click",l);m.forEach((_,y)=>_.onclick=()=>{v=y,x()});function S(_){p=null,g.delete(_)||g.add(_),M()}function M(){if(u.hidden)return;let{doc:_,selected:y}=e(),{groups:w,activeGroup:T,solo:b,strokes:E}=_,I=w.findIndex(F=>F.id===T),C=w.filter(F=>g.size?g.has(F.id):F.id===T),P=new Set(C.map(F=>F.id)),D=f.scrollTop;if(f.replaceChildren(),d.replaceChildren(),m.forEach((F,W)=>F.classList.toggle("on",W===v)),pn("newGroup").hidden=v!==0,pn("importImage").hidden=v!==1,pn("importImage").onclick=()=>h("import"),v===1){for(let[F,W]of(_.images||[]).entries()){let J=document.createElement("article");J.className="resource";let ie=document.createElement("header"),pe=new Image;pe.src=W.data,pe.alt="";let Pe=(Se,ot)=>h(Se,F,ot),nt=Wn(W.name,()=>Pe("rename"),"Rename "+W.name);ie.append(pe,nt,Wn("",()=>Pe("delete"),"Remove "+W.name,"trash"));let U=document.createElement("div");for(let[Se,ot]of[["trace","Trace"],["view","View"],["hidden","Hide"],["board","Board"],["place","Place"]]){let Te=Wn(ot,()=>Pe(Se));Te.classList.toggle("on",W.mode===Se),U.append(Te)}let Ye=document.createElement("label"),ge=document.createElement("input"),we=document.createElement("output");ge.type="range",ge.min=0,ge.max=100,ge.value=W.opacity,ge.setAttribute("aria-label","Opacity of "+W.name),we.textContent=W.opacity+"%",ge.oninput=()=>{we.textContent=ge.value+"%",Pe("preview",+ge.value)},ge.onchange=()=>Pe("opacity",+ge.value),ge.onpointercancel=()=>Pe("preview",W.opacity),Ye.append("Opacity",ge,we),J.append(ie,U,Ye),f.append(J)}_.guide&&f.append(Wn("Save "+_.guide.kind+" guide",o));for(let[F,W]of(_.surfaces||[]).entries()){let J=document.createElement("div");J.append(Wn("Use "+(F+1)+" \xB7 "+W.kind,()=>a(W)),Wn("",()=>t({surfaces:_.surfaces.filter(ie=>ie!==W)}),"Remove saved guide","trash")),f.append(J)}_.images?.length||f.append("Add a photo with + Image to trace in 3D or pin to a board."),f.scrollTop=D;return}if(v===2){n.mount(f),f.scrollTop=D;return}function O(F,W=y){g.clear(),p=null,t(F,W)}function N(F){let W=F==="copy",J=F==="merge";if(!J&&w.length+(W?C.length:1)>512)return r("This sketch holds up to 512 groups.");let ie=1,pe=new Set(w.map(ge=>ge.id));function Pe(ge){for(;pe.has(ie);)ie++;return{id:ie++,name:ge,hidden:!1}}let nt=W?C.map(ge=>Pe(ge.name.slice(0,59)+" copy")):[Pe(J?"Merged group":"Group "+(w.length+1))],U=nt[0].id,Ye={activeGroup:U,solo:b?U:null};if(W){let ge=new Map(C.map((we,Se)=>[we.id,nt[Se].id]));Ye.groups=nt.concat(w),Ye.strokes=E.concat(E.filter(we=>P.has(we.group)).map(we=>({...we,group:ge.get(we.group),p:we.p.slice()})))}else J?(Ye.groups=nt.concat(w.filter(ge=>!P.has(ge.id))),Ye.strokes=E.map(ge=>P.has(ge.group)?{...ge,group:U}:ge)):(Ye.groups=w.slice(),Ye.groups.splice(I,0,...nt));O(Ye,J?new Set:y),f.querySelector(".activeGroup")?.scrollIntoView({block:"nearest"}),W&&r("Copied in place \xB7 Select ink to move the copy")}pn("newGroup").onclick=()=>N("new");function X(F){let W=prompt("Group name",F.name)?.trim();if(!(!W||W===F.name)){if(W.length>64)return r("Use up to 64 characters");O({groups:w.map(J=>J===F?{...J,name:W}:J)})}}function z(F,W){if(W<0||W>=w.length)return;let J=w.slice();J.splice(W,0,...J.splice(F,1)),t({groups:J},y),f.children[W].scrollIntoView({block:"nearest"})}function j(){if(!confirm("Delete "+C.length+" group(s) and their strokes?"))return;let F=w.filter(W=>!P.has(W.id));F.length||F.push({id:1,name:"Group 1",hidden:!1}),O({groups:F,strokes:E.filter(W=>!P.has(W.group)),activeGroup:P.has(T)?F[0].id:T,solo:P.has(b)?null:b})}let te=new Map,H=new Map;for(let F of E)te.set(F.group,(te.get(F.group)||0)+1);for(let F of y)H.set(F.group,(H.get(F.group)||0)+1);for(let[F,W]of w.entries()){let{id:J,name:ie}=W,pe=bs(_,W),Pe=te.get(J)||0,nt=H.get(J)||0,U=document.createElement("div");U.classList.toggle("activeGroup",F===I),U.classList.toggle("marked",g.has(J));let Ye=Wn("",null,"Reorder "+ie,"grip");Ye.className="grip",u_(Ye,F,z);let ge=Wn(g.has(J)?"\u2713":"",()=>S(J),"Mark "+ie);ge.className="markGroup",ge.setAttribute("aria-pressed",g.has(J));let we=Wn("",()=>{if(g.size)return S(J);let ze=performance.now();if(p?.id===J&&ze-p.time<410){p=null,X(W);return}p={id:J,time:ze},T!==J&&i({activeGroup:J,solo:b?J:null})},ie);bp(we,()=>S(J)),we.className="groupName";let Se=document.createElement("span"),ot=document.createElement("small");if(Se.textContent=ie,ot.textContent=(pe?"":"Hidden \xB7 ")+(nt?nt+" of ":"")+Pe+(Pe===1?" stroke":" strokes"),nt&&(ot.className=nt===Pe?"full":"partial"),we.append(Se,ot),U.append(Ye,ge,we),y.size){let ze=Wn("",()=>{let Nt=E.map(xt=>y.has(xt)?{...xt,group:J}:xt);O({strokes:Nt},new Set),r("Moved to "+ie+(pe?"":" \xB7 Destination hidden"))},"Move strokes to "+ie,"send");ze.className="transfer",U.append(ze)}let Te=Wn("",()=>{b?O({solo:b===J?null:J,activeGroup:J}):t({groups:w.map(ze=>ze===W?{...ze,hidden:!ze.hidden}:ze)},y)},(pe?"Hide ":"Show ")+ie,"eye");Te.classList.toggle("offEye",!pe),bp(Te,()=>O({solo:b===J?null:J,activeGroup:J})),U.append(Te),f.append(U)}f.scrollTop=D;let ee=C.length===1,ce=w.indexOf(C[0]);function he(F,W,J=!1,ie=F,pe){let Pe=Wn(F,W,ie,pe);Pe.disabled=J,d.append(Pe)}g.size&&he("Clear "+g.size,x),b?he("End solo",()=>O({solo:null})):he("Solo",()=>O({solo:C[0].id,activeGroup:C[0].id}),!ee),he("Rename",()=>X(C[0]),!ee),he("Select ink",()=>{let F=new Set(C.filter(J=>bs(_,J)).map(J=>J.id)),W=E.filter(J=>F.has(J.group));if(!W.length)return r("No visible strokes in these groups");s(W)}),he("\u2191",()=>z(ce,ce-1),!ee||ce===0,"Move group up"),he("\u2193",()=>z(ce,ce+1),!ee||ce===w.length-1,"Move group down"),he("Merge",()=>N("merge"),ee),he("",()=>N("copy"),!1,"Duplicate groups","copy"),he("",j,!1,"Delete groups","trash");let fe=document.createElement("small");fe.textContent=y.size?"Tap \u2192 to move "+y.size+" selected. Close Stage to transform.":g.size?"Checked groups are ready to copy, merge or delete.":"Hold an eye to isolate \xB7 Check rows for batch edits",d.append(fe)}return{close:l,clear:x,refresh:M,resources(){u.hidden&&pn("openStage").click(),v=1,x()}}}var We=n=>document.getElementById(n),f_={Shadeless:"Flat ink that keeps its color as you orbit.",Shaded:"A fixed light shapes the stroke and casts a shadow on the floor.",Glow:"A luminous core surrounded by a soft halo.",Cutout:"Reveals the background through ink behind this stroke. Previewed on a dark stripe."},d_=["M4 13 Q20 3 48 10","M4 14 Q25 4 48 10","M4 16 L44 5","M4 13 Q14 -2 26 10 T48 6","M2 14 Q22 1 50 10 Q22 8 2 14","M3 13 Q25 2 48 10"],Ao=(n,e)=>{let t=document.createElement("button");return t.textContent=n,t.type="button",t.onclick=e,t};function Tp({persist:n,pen:e,toast:t}){let i={...vn},r=[],s=!1,o="Size",a=We("studio"),c={};function h(){s||a.hidden||(s=!0,requestAnimationFrame(()=>{if(s=!1,a.hidden)return;let p=Bo(i,[0,0,1]),l=[];i.material==="Cutout"&&l.push({color:"#273750",p:[-2.6,0,-.8,.59,2.6,0,-.8,.59]});for(let x=0;x<100;x++){let S=x/99;ko(p,[5*S-2.5,Math.sin(S*6.28-.6)*.25,0],.008,.12+.88*Math.sin(S*Math.PI))}l.push(p),Pd(We("brushPreview"),l)}))}function u(){let p=i;We("value").textContent=p.width+" px",We("dot").style.width=We("dot").style.height=Math.min(24,p.width+2)+"px",We("alpha").textContent=p.opacity+"%",We("pressure").classList.toggle("on",p.pressure!=="Off"),p.pressure!=="Off"&&(o=p.pressure),We("picker").value=We("studioColor").value=p.color,We("color").style.setProperty("--color",p.color),We("hex").value=p.color.toUpperCase(),We("dynamics").value=p.pressure,We("texture").value=p.pattern;for(let l of We("colors").children)l.classList.toggle("selected",l.title===p.color);for(let l of We("profiles").children)l.classList.toggle("on",l.dataset.profile===p.profile);for(let l of We("materials").children)l.classList.toggle("on",l.textContent===p.material);for(let[l,{slider:x,number:S}]of Object.entries(c))x.value=S.value=p[l];We("responseRange").hidden=p.pressure==="Off",We("glowRange").hidden=p.material!=="Glow",We("textureRow").hidden=p.material==="Cutout"||p.material==="Glow",We("textureRanges").hidden=We("textureRow").hidden||p.pattern==="None",We("materialHint").textContent=f_[p.material],We("brushPreview").classList.toggle("dark",p.material==="Glow"||parseInt(p.color.slice(1,3),16)>210&&parseInt(p.color.slice(3,5),16)>210),h()}function f(p,l=!0){i={...i,...p},u(),l&&n({...i},r)}function d(p){e(),a.hidden=!1,We("brushes").classList.add("on");for(let l of We("brushTabs").children)l.classList.toggle("on",l.dataset.tab===p);for(let l of a.querySelectorAll("[data-pane]"))l.hidden=l.dataset.pane!==p;a.scrollTop=0,u()}function m(){a.hidden=!0,We("brushes").classList.remove("on")}function g(p,l,x){let[S,M]=Ls[l],_=document.createElement("label");_.className="brushRange",_.textContent=x;let y=document.createElement("input"),w=document.createElement("input");y.type="range",w.type="number",w.inputMode="numeric";for(let T of[y,w])T.min=S,T.max=M,T.setAttribute("aria-label",x+(T===w?" value":""));y.oninput=()=>f({[l]:Number(y.value)},!1),y.onchange=()=>f({[l]:Number(y.value)}),w.onchange=()=>{if(!w.value||!w.validity.valid){w.value=i[l];return}f({[l]:Number(w.value)})},w.onkeydown=T=>{T.key==="Enter"&&w.blur()},c[l]={slider:y,number:w},_.append(y,w),We(p).append(_)}g("sizeRanges","width","Width \xB7 px"),g("sizeRanges","opacity","Opacity %"),g("responseRange","response","Response %"),g("glowRange","glow","Glow %"),g("textureRanges","intensity","Intensity %"),g("textureRanges","angle","Angle \xB0"),g("textureRanges","contrast","Contrast %");for(let[p,l]of Mi.entries()){let x=Ao(l,()=>f({profile:l}));x.dataset.profile=l,x.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 52 20" aria-hidden="true"><path d="'+d_[p]+'" style="stroke-width:'+[5,8,7,3,1,3][p]+";stroke-linecap:"+(p===2?"square":"round")+";fill:"+(p===4?"currentColor":"none")+";stroke-dasharray:"+(p===5?"1 3":"none")+'"/></svg>'),We("profiles").append(x)}for(let p of pr)We("materials").append(Ao(p,()=>f({material:p})));for(let p of mr)We("texture").add(new Option(p,p));We("texture").onchange=p=>f({pattern:p.target.value}),We("dynamics").onchange=p=>f({pressure:p.target.value});for(let p of We("brushTabs").children)p.onclick=()=>d(p.dataset.tab);We("brushes").onclick=()=>a.hidden?d("brush"):m(),We("size").onclick=We("alpha").onclick=()=>d("brush"),We("pressure").onclick=()=>{f({pressure:i.pressure==="Off"?o:"Off"}),t("Pressure \xB7 "+i.pressure)},We("closeBrush").onclick=m,We("resetBrush").onclick=()=>f(vn);for(let p of["#202e42","#f24930","#ffb42c","#1ca689","#317ce2","#9354d8","#ffffff"]){let l=Ao("",()=>{e(),f({color:p})});l.append(document.createElement("span")),l.title=p,l.style.setProperty("--sw",p),We("colors").append(l)}for(let p of[We("picker"),We("studioColor")])p.oninput=l=>{e(),f({color:l.target.value},!1)},p.onchange=l=>f({color:l.target.value});We("hex").onchange=p=>{let l=p.target.value.replace(/^#/,"");/^[0-9a-f]{6}$/i.test(l)?f({color:"#"+l.toLowerCase()}):u()},We("hex").onkeydown=p=>{p.key==="Enter"&&p.target.blur()};function v(){let p=We("presets");p.replaceChildren(),r.length||(p.textContent="Save this brush to use again in this sketch."),r.forEach(({name:l,brush:x},S)=>{let M=document.createElement("div"),_=Ao("",()=>{f(x),d("brush")});_.title="Load "+l;let y=document.createElement("i");y.style.background=x.color;let w=document.createElement("span"),T=document.createElement("small");w.textContent=l,T.textContent=x.profile+" \xB7 "+x.width+" px \xB7 "+x.opacity+"% \xB7 "+x.material,w.append(T),_.append(y,w);let b=Ao("\xD7",()=>{confirm("Remove \u201C"+l+"\u201D from this sketch? Existing strokes will stay.")&&(r=r.filter((E,I)=>I!==S),v(),f({}))});b.title="Remove "+l,M.append(_,b),p.append(M)})}return We("presetForm").onsubmit=p=>{p.preventDefault();let l=We("presetName").value.trim()||i.profile+" "+(r.length+1);if(r.length>=64){t("Remove a preset first. Each sketch holds 64.");return}if(r.some(x=>x.name===l)){t("Choose a different preset name.");return}r=[{name:l,brush:{...i}},...r],We("presetName").value="",v(),f({})},{get:()=>i,hide:m,init(p){m(),i={...p.activeBrush||vn},r=p.presets||[],o="Size",We("presetName").value="",v(),u()},color(p){e(),f({color:p})},sample(p){if(!p)return;let l=Math.max(1,Math.min(100,Math.round(2*p.p[3]/Ht())));e(),f(p.brush||{...vn,color:p.color,width:l,pressure:"Off"}),t("Sampled "+i.profile+" \xB7 "+i.material)}}}function Xh(n,e,t=""){return{name:n,folder:t,id:qh(),modified:Date.now(),count:e.strokes.length+(e.images?.length||0)}}function qh(){return crypto.getRandomValues(new Uint32Array(4)).join("-")}function Ep(n,e){return new Promise((t,i)=>{let r=indexedDB.open("arcline",2);r.onblocked=e,r.onerror=()=>i(r.error),r.onupgradeneeded=s=>{let o=r.result,a=s.oldVersion?r.transaction.objectStore("docs"):o.createObjectStore("docs"),c=o.createObjectStore("library",{keyPath:"name"});if(o.createObjectStore("folders",{keyPath:"name"}),!s.oldVersion)a.add(n,"Cloud Racer"),c.add(Xh("Cloud Racer",n));else{let h=a.openCursor();h.onsuccess=()=>{let u=h.result;u&&(c.add({...Xh(u.key,u.value),modified:0}),u.continue())}}},r.onsuccess=()=>t(r.result)})}function ar(n,e,t){return new Promise((i,r)=>{let s=n.transaction(e).objectStore(e),o=t===void 0?s.getAll():s.get(t);o.onsuccess=()=>i(o.result),o.onerror=()=>r(o.error)})}function Zl(n,e){return new Promise((t,i)=>{let r=n.transaction(["docs","library","folders"],"readwrite"),s,o;r.oncomplete=()=>t(s),r.onabort=()=>i(o||new Error("Could not update the library. Check available storage."));function a(f,d){f.onsuccess=()=>{try{d(f.result)}catch(m){o=m,r.abort()}}}let[c,h,u]=["docs","library","folders"].map(f=>r.objectStore(f));e({docs:c,meta:h,folders:u,next:a,done:f=>{s=f}})})}function Yh(n,e,t,i=""){return Zl(n,({docs:r,meta:s,folders:o,next:a,done:c})=>{a(o.getAllKeys(),h=>a(s.getAllKeys(),u=>{let f=new Set(u),d=e;for(let g=1;f.has(d);g++)d=e+" ("+g+")";let m=Xh(d,t,h.includes(i)?i:"");r.add(t,d),s.add(m),c(m)}))})}function Ap(n,e){if(!e||n.id!==e.id)throw Error("This item changed in another window. Reopen the library.")}function Cp(n,e,t){return Zl(n,({docs:i,meta:r,next:s})=>s(r.get(e.name),o=>{Ap(e,o),i.put(t,e.name),r.put({...o,modified:Date.now(),count:t.strokes.length+(t.images?.length||0),preview:null})}))}function Rp(n,e,t){return Zl(n,({meta:i,next:r})=>r(i.get(e.name),s=>{s?.id===e.id&&s.modified===e.modified&&i.put({...s,preview:t})}))}function Zh(n,e,t,i){return Zl(n,({docs:r,meta:s,folders:o,next:a,done:c})=>{let h=e.folder===void 0,u=h?o:s;a(u.get(e.name),f=>{if(e.name&&Ap(e,f),t==="move"){a(o.getAllKeys(),d=>{if(i&&!d.includes(i))throw Error("Folder no longer exists.");s.put({...f,folder:i})});return}a(u.getAllKeys(),d=>{if(t==="duplicate"){a(r.get(e.name),g=>{let v=e.name+" copy";for(let p=2;d.includes(v);p++)v=e.name+" copy "+p;r.add(g,v),s.add({...f,name:v,id:qh(),modified:Date.now()}),c(v)});return}let m=t==="delete";if(!m&&d.includes(i)&&i!==e.name)throw Error("That name is already in use.");if(!(i===e.name&&!m)){if(t==="new"){o.add({name:i,id:qh()});return}u.delete(e.name),m||u.add({...f,name:i}),h?a(s.getAll(),g=>{for(let v of g)v.folder===e.name&&s.put({...v,folder:m?"":i})}):(m||a(r.get(e.name),g=>r.add(g,i)),r.delete(e.name))}})})})}var Lp=32*1024*1024,Dp="Arcline",Up=1,Br=n=>Number.isFinite(n)&&Math.abs(n)<=1e7,Cs=n=>Br(n)&&n>0,gi=(n,e=3)=>Array.isArray(n)&&n.length===e&&n.every(Br);function Je(n){if(!n)throw new Error("Invalid Arcline project. Choose an intact backup.")}function Np({strokes:n,guide:e,camera:t,surfaces:i,presets:r,activeBrush:s,groups:o,activeGroup:a,solo:c,images:h,shots:u,environment:f}){Je(Array.isArray(n));let d=new Set;o!==void 0&&(Je(Array.isArray(o)&&o.length>0&&o.length<=512),o=o.map(l=>(Je(Number.isSafeInteger(l?.id)&&l.id>0&&!d.has(l.id)&&typeof l.name=="string"&&l.name.trim()&&l.name.length<=64&&typeof l.hidden=="boolean"),d.add(l.id),{id:l.id,name:l.name,hidden:l.hidden})),Je(d.has(a)&&(c==null||d.has(c))));let m=0,g=n.map(l=>{Je(l&&typeof l.color=="string"&&/^#[0-9a-f]{6}$/i.test(l.color));let{color:x,p:S}=l;if(Je(Array.isArray(S)&&S.length>=8&&S.length%4===0),m+=S.length/4,m>3e5)throw new Error("Project exceeds the 300,000 point limit.");Je(S.every((_,y)=>y%4===3?Cs(_):Br(_)));let M={color:x,p:S};return o&&(Je(d.has(l.group)),M.group=l.group),l.brush!==void 0&&(Je(Fo(l.brush)&&x===l.brush.color&&gi(l.normal)&&Math.abs(Math.hypot(...l.normal)-1)<.001),M.brush=Oo(l.brush),M.normal=l.normal,l.flow!==void 0&&(Je(gi(l.flow,S.length/4)&&l.flow.every(_=>_>=0&&_<=1)),M.flow=l.flow)),M}),v=Pp(e),p={strokes:g,guide:v,camera:Ip(t)};if(f!==void 0&&(p.environment=cd(f,Je)),u!==void 0&&(Je(Array.isArray(u)&&u.length<=64),p.shots=u.map(l=>(Je(typeof l?.name=="string"&&l.name.trim()&&l.name.length<=64),{name:l.name,camera:Ip(l.camera)}))),o&&Object.assign(p,{groups:o,activeGroup:a,...c!==void 0?{solo:c}:{}}),h!==void 0){Je(Array.isArray(h)&&h.length<=2),p.images=h.map(l=>{Je(l&&typeof l.name=="string"&&l.name.trim()&&l.name.length<=80);let{name:x,data:S,aspect:M,mode:_,matrix:y,opacity:w}=l;return Je(typeof S=="string"&&S.length<=12*1024*1024&&/^data:image\/(webp|png);base64,[A-Za-z0-9+/]+=*$/.test(S)),Je(Cs(M)&&["trace","view","hidden","board"].includes(_)),Je(Number.isInteger(w)&&w>=0&&w<=100),Je(gi(y,16)&&y[3]===0&&y[7]===0&&y[11]===0&&y[15]===1),{name:x,data:S,aspect:M,mode:_,matrix:y,opacity:w}});for(let l of["trace","board"])Je(h.filter(x=>x.mode===l).length<=1)}return s!==void 0&&(Je(Fo(s)),p.activeBrush=Oo(s)),r!==void 0&&(Je(Array.isArray(r)&&r.length<=64),p.presets=r.map(l=>(Je(typeof l?.name=="string"&&l.name.trim().length>0&&l.name.length<=48&&Fo(l.brush)),{name:l.name,brush:Oo(l.brush)}))),i!==void 0&&(Je(Array.isArray(i)&&i.length<=12&&i.every(Boolean)),p.surfaces=i.map(Pp)),p}function Ip(n){Je(n);let{yaw:e,pitch:t,d:i,target:r,flat:s,focal:o,pin:a}=n;Je(Br(e)&&Br(t)&&Math.abs(t)<=Math.PI/2&&Cs(i)&&gi(r)&&typeof s=="boolean");let c={yaw:e,pitch:t,d:i,target:r,flat:s};return o!==void 0&&(Je(Br(o)&&o>=10&&o<=500),c.focal=o),a!==void 0&&(Je(gi(a)),c.pin=a),c}function Pp(n){let e=null;if(n?.kind==="Bend"||n?.kind==="Loft"){let{kind:t,pos:i,uv:r,ids:s}=n;Je(Array.isArray(i)&&i.length>=9&&i.length<=18e4&&i.length%3===0&&i.every(Br)),Je(gi(r,i.length/3*2)),Je(Array.isArray(s)&&s.length>=3&&s.length<=36e4&&s.length%3===0),Je(s.every(o=>Number.isInteger(o)&&o>=0&&o<i.length/3)),e={kind:t,pos:i,uv:r,ids:s}}else if(n?.matrix!==void 0){let{kind:t,size:i,segments:r,matrix:s}=n;Je(["Cube","Pyramid","Tube","Sphere"].includes(t)&&Cs(i)),Je(Number.isInteger(r)&&r>=1&&r<=64),Je(gi(s,16)&&s[3]===0&&s[7]===0&&s[11]===0&&s[15]===1),e={kind:t,size:i,segments:r,matrix:s}}else if(n!==null){Je(n&&["Curve","Plane","Sphere"].includes(n.kind));let{kind:t,center:i,q:r,w:s,h:o,points:a}=n;Je(gi(i)&&gi(r,4)&&Math.abs(Math.hypot(...r)-1)<.001&&Cs(s)&&Cs(o)),t==="Curve"&&Je(Array.isArray(a)&&a.length>=2&&a.length<=1e5&&a.every(c=>gi(c))),e={kind:t,center:i,q:r,w:s,h:o,points:t==="Curve"?a:void 0}}return e}function Jl(n,e){let t=new Blob([JSON.stringify({format:Dp,version:Up,name:n,...Np(e)})],{type:"application/json"});if(t.size>Lp)throw new Error("Project exceeds the 32 MB backup limit.");let i=document.createElement("a");i.download=n.replace(/[^\p{L}\p{N} _()-]/gu,"-")+".arcline.json",i.href=URL.createObjectURL(t),document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),6e4)}async function Fp(n){if(n.size>Lp)throw new Error("Choose a project under 32 MB.");let e=await n.text(),t;try{t=JSON.parse(e)}catch{Je(!1)}if(Je(t?.format===Dp),t.version!==Up)throw new Error("Unsupported backup version. Check for an Arcline update.");Je(typeof t.name=="string"&&t.name.trim().length>0);let i=t.name.replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,"").trim().slice(0,80);Je(i);let r=Np(t);if(r.environment?.backdrop)try{await sr(r.environment.backdrop)}catch{Je(!1)}if(r.images)try{await Promise.all(r.images.map(sr))}catch{Je(!1)}return{name:i,data:r}}var Oe=n=>document.getElementById(n);function nn(n,e="",t=""){let i=document.createElement(n);return i.className=e,i.textContent=t,i}function Co(n,e,t=""){let i=nn("button",t,n);return i.onclick=e,i}function Op(n,{open:e,start:t,toast:i,popup:r}){let s=[],o=[],a="",c=!1,h=0,u=Oe("manage"),f=Oe("entry"),d=Oe("destination"),m=_=>i(_.message,5e3);function g(_="",y=!1){a=_,c=y,Oe("query").value="",Oe("workspace").scrollTop=0,M()}async function v(){let _=++h;[s,o]=await Promise.all([ar(n,"library"),ar(n,"folders")]),o.some(y=>y.name===a)||(a=""),M();for(let y of s)if(!(y.preview||!y.count)){if(await new Promise(requestAnimationFrame),_!==h||Oe("library").hidden)return;try{let w=await ar(n,"docs",y.name);if(_!==h||Oe("library").hidden)return;if(!w)continue;y.preview=await Hl(w);for(let T of document.querySelectorAll("#library img[data-key]"))T.dataset.key===y.id&&(T.src=y.preview);await Rp(n,y,y.preview)}catch(w){console.warn("Preview unavailable",w)}}}function p(){Oe("editor").hidden=!0,Oe("library").hidden=!1,Oe("menu").hidden=!0,Oe("query").value="",i(""),v().catch(m)}function l(_,y){let w=_.folder===void 0,T=y==="delete",b=y==="move";Oe("question").textContent=y==="new"?"New folder":b?"Move project":(T?"Delete ":"Rename ")+(w?"folder":"project"),Oe("explain").textContent=T?"\u201C"+_.name+"\u201D"+(w?" will be removed. Its projects will stay in All projects.":" will be permanently deleted from this device. This cannot be undone."):b?_.name:"",f.hidden=T||b,f.value=f.hidden?"":_.name,d.hidden=!b,b&&(d.replaceChildren(new Option("All projects (no folder)",""),...o.map(E=>new Option(E.name,E.name))),d.value=_.folder),Oe("warning").textContent="",Oe("confirm").classList.toggle("danger",T),Oe("confirm").textContent=T?"Delete":b?"Move":y==="new"?"Create":"Save",Oe("change").onsubmit=async E=>{E.preventDefault();let I=b?d.value:f.value.trim();if(!f.hidden&&!I){Oe("warning").textContent="Enter a name.";return}Oe("confirm").disabled=!0;try{await Zh(n,_,y,I),w&&a===_.name&&y!=="new"&&(a=T?"":I),y==="new"&&(c=!1,a=""),Oe("query").value="",u.close(),v().catch(m),b&&i(I?"Moved to "+I:"Removed from folder")}catch(C){Oe("warning").textContent=C.message}finally{Oe("confirm").disabled=!1}},u.showModal(),f.hidden||(f.focus(),f.select())}function x(_){let y=Co("\u2022\u2022\u2022",()=>{let w=[["Rename",()=>l(_,"rename")]];_.folder!==void 0&&w.push(["Duplicate",async()=>{try{let T=await Zh(n,_,"duplicate");Oe("query").value="",v().catch(m),i("Created "+T)}catch(T){m(T)}}],["Move to folder",()=>l(_,"move")],["Export project",async()=>{try{Jl(_.name,await ar(n,"docs",_.name))}catch(T){m(T)}}]),w.push(["Delete",()=>l(_,"delete")]),r(y,w)},"more");return y.setAttribute("aria-label","Options for "+_.name),y}function S(_){let y=nn("img");return y.alt="",y.dataset.key=_.id,_.preview&&(y.src=_.preview),y}function M(){let _=Oe("query").value.trim().toLowerCase();Oe("all").classList.toggle("on",!c&&!a),Oe("recent").classList.toggle("on",c),Oe("heading").textContent=a||(c?"Recent":"All projects"),Oe("sort").hidden=c,Oe("directories").replaceChildren(),Oe("folderGrid").replaceChildren(),Oe("folderGrid").hidden=!!(c||a||_||!o.length);let y=s.slice().sort((T,b)=>b.modified-T.modified||T.name.localeCompare(b.name));for(let T of o){let b=Co("",()=>g(T.name),a===T.name?"on":"");b.append(Oe("makeFolder").querySelector("svg").cloneNode(!0),nn("span","",T.name));let E=nn("div","dir");E.append(b,x(T)),Oe("directories").append(E);let I=y.filter(N=>N.folder===T.name),C=nn("article","folderTile"),P=Co("",()=>g(T.name)),D=nn("div","mosaic");for(let N=0;N<4;N++)D.append(I[N]?.count?S(I[N]):nn("span"));let O=nn("div","caption");O.append(nn("b","",T.name),nn("small","",I.length+" project"+(I.length===1?"":"s"))),P.append(D,O),C.append(P,x(T)),Oe("folderGrid").append(C)}let w=y.filter(T=>(!a||T.folder===a)&&T.name.toLowerCase().includes(_));c?w=w.slice(0,12):Oe("sort").value==="name"&&w.sort((T,b)=>T.name.localeCompare(b.name)),Oe("total").textContent=(_?"Results":"Sketches")+" \xB7 "+w.length,Oe("cards").replaceChildren(),w.length||Oe("cards").append(nn("p","empty",_?"No matching sketches.":"No sketches here yet."));for(let T of w){let b=nn("article","sketch"),E=Co("",()=>e(T.name).catch(m),"openSketch");E.setAttribute("aria-label","Open "+T.name);let I=nn("div","art");T.count?I.append(S(T)):I.append(nn("span","","Blank sketch"));let C=nn("div","caption"),P=T.modified?new Date(T.modified).toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"}):"On this device";C.append(nn("b","",T.name),nn("small","",[T.folder,P].filter(Boolean).join(" \xB7 "))),E.append(I,C),b.append(E,x(T)),Oe("cards").append(b)}_||Oe("cards").append(Co("\uFF0B  New sketch",()=>t(),"newTile"))}return Oe("abort").onclick=()=>u.close(),Oe("all").onclick=()=>g(),Oe("recent").onclick=()=>g("",!0),Oe("newFolder").onclick=Oe("makeFolder").onclick=()=>l({name:""},"new"),Oe("sort").onchange=Oe("query").oninput=M,Oe("start").onclick=()=>t(),Oe("bring").onclick=()=>Oe("backup").click(),Oe("learn").onclick=()=>Oe("intro").showModal(),Oe("workspace").onscroll=Oe("directories").onscroll=()=>Oe("menu").hidden=!0,{show:p,folder:()=>a}}function Bp(){let n=[],e="#202e42",t="#f24930",i="#ffefcf",r="#ffb42c",{sin:s,cos:o,sqrt:a,PI:c}=Math,h=c*2;function u(l,x,S){n.push({color:l,p:S.flatMap(M=>[...M,x])})}function f(l,x,S,M){u(l,x,Array.from({length:S+1},(_,y)=>M(y/S)))}function d(l,x,S){f(l,x,44,M=>S(M*h))}let m=(l,x,S=0)=>{let M=.12+.4*Math.pow(Math.max(0,1-((l-.48)/2.86)**2),1.2)+S;return[l,.03-.06*l+M*o(x),M*s(x)]};for(let l=0;l<80;l++)f(l>=16&&l<=19||l>=61&&l<=64?t:i,.026,32,x=>m(-2.36+3.99*x,l*h/80));for(let l of[0,1.15,1.6,2.1,c,-1.15,-1.6,-2.1])f(e,.012,35,x=>m(-2.36+4*x,l,.028));for(let l=0;l<22;l++)d(t,.03,x=>m(1.13+l*.025,x,.024));for(let l of[-2.32,-1.78,1.13,1.67])d(e,.02,x=>m(l,x,.053));for(let l=0;l<17;l++)d(e,.032,x=>[1.66,-.07+l*.026*s(x),l*.026*o(x)]);function g(l,x,S,M){let _=(y,w)=>[S+w*M*(1-.12*y*y)*a(Math.max(0,1-Math.pow(y,18))),l+.1*y*y+.06*(1-w*w),x*y];for(let y=0;y<=52;y++)f(y<4?r:t,M/46,64,w=>_(w*2-1,y/26-1));for(let y of[-1,1])f(e,.022,90,w=>{let T=_(w*2-1,y);return T[1]+=.014,T});for(let y of[-.93,-.9,-.87,-.68,-.46,-.24,0,.24,.46,.68,.87,.9,.93])f(Math.abs(y)>=.87?i:"#b43128",Math.abs(y)>=.87?.052:.009,16,w=>{let T=_(y,w*2-1);return T[1]+=.018,T})}g(-.24,3.16,.33,.68),g(1.12,3.3,.52,.71),g(.15,1.18,-1.97,.41);for(let l of[-1,1]){for(let S of[-.1,.83])u(e,.034,[[S,-.18,l*2.15],[S+.19,1.14,l*2.31]]),u(e,.032,[[S,.28,l*.29],[S+.12,1.14,l*.72]]),u(e,.009,[[S,-.18,l*2.15],[S+.12,1.14,l*.72]]),u(e,.009,[[S,-.18,l*.54],[S+.19,1.14,l*2.31]]);let x=l*.57;u(e,.042,[[-.18,-.34,l*.31],[.82,-.96,x],[1.23,-.27,l*.31]]);for(let S=1;S<=9;S++)d(S<4?r:e,.04,M=>[.82+S*.03*o(M),-.96+S*.03*s(M),x]);d(i,.018,S=>[.82+.14*o(S),-.96+.14*s(S),x+l*.04]);for(let S=0;S<3;S++)u(e,.026,[[.75+S*.095,.14,l*.526],[.71+S*.095,-.025,l*.56]])}let v=l=>[-2.08+.39*o(l)+.1*s(l),.23+.82*s(l),0];for(let l=0;l<28;l++)f(t,.024,30,x=>{let[S,M,_]=v(x*c);return[-2.08+(S+2.08)*l/27,M,_]});f(e,.024,40,l=>v(l*c));for(let l=0;l<18;l++)d(l<13?e:r,.024,x=>[-.65+.42*l/17*o(x),.449+.075*o(x),.25*l/17*s(x)]);for(let l=0;l<16;l++)f("#68c9e8",.018,24,x=>[-.31+.14*s(x*c)*l/15,.53+.26*s(x*c),.27*o(x*c)]);f(e,.02,24,l=>[-.31,.53+.26*s(l*c),.27*o(l*c)]);let p=(l,x)=>[1.86,-.07+x*o(l),x*s(l)];for(let l of[-.53,c-.53]){f(e,.078,16,x=>p(l,.1+x*1.03)),u(r,.079,[p(l,1),p(l,1.11)]);for(let x=0;x<2;x++)f("#677b8e",.009,20,S=>p(l+.2+x*.25+S*.86,1.18+x*.09))}for(let l=0;l<11;l++)d(r,.028,x=>[1.84+l*.019,-.07+.19*o(x)*a(1-l*l/101),.19*s(x)*a(1-l*l/101)]);for(let l=0;l<3;l++)f("#8fabb9",.013,22,x=>[-2.6-x*(.65+l*.28),.19+l*.14+.1*x*x,.1*l]);return n}var ti=n=>document.getElementById(n),$l={X:new k(1,0,0),Y:new k(0,1,0),Z:new k(0,0,1)},Jh={Move:["View","X","Y","Z"],Rotate:["View","X","Y","Z","Free"],Scale:["All","X","Y","Z"]},$h=new it;function p_(n,e){let t=new Cn,i=new k;for(let{p:c}of n)for(let h=0;h<c.length;h+=4)t.expandByPoint(i.fromArray(c,h));let r=e||t.getCenter(new k),s=Qn(),o=-i.copy(r).applyMatrix4(s.matrixWorldInverse).z,a=Ht()*(ue.flat?1:Math.max(.01,o)/ue.d);return{pivot:r,unit:a,right:$l.X.clone().applyQuaternion(s.quaternion),up:$l.Y.clone().applyQuaternion(s.quaternion),normal:$l.Z.clone().applyQuaternion(s.quaternion)}}function m_({pivot:n,unit:e,right:t,up:i,normal:r},s,o,a,c,h){let u=$l[o],f=Math.abs(a)>=Math.abs(c)?a:-c,d=new it,m,g=1;if(s==="Move"){h&&!u&&(Math.abs(a)>=Math.abs(c)?c=0:a=0);let v=u?u.clone().multiplyScalar(f*e):t.multiplyScalar(a*e).addScaledVector(i,-c*e);d.makeTranslation(v),m=(u?o+" "+f.toFixed(0):a.toFixed(0)+" / "+(-c).toFixed(0))+" px"}else{if(s==="Rotate"){let v=o==="Free",p=v?i.multiplyScalar(a).addScaledVector(t,c).normalize():u||r,l=(v?Math.hypot(a,c):f)*.6;h&&(l=Math.round(l/15)*15),l&&d.makeRotationAxis(p,Zt.degToRad(l)),m=l.toFixed(1)+"\xB0"}else{let v=Zt.clamp(2**(f/120),.05,20);u||(g=v),d.makeScale(...["X","Y","Z"].map(p=>!u||o===p?v:1)),m=Math.round(v*100)+"%"}d.premultiply(new it().makeTranslation(n)),d.multiply(new it().makeTranslation(-n.x,-n.y,-n.z))}return{matrix:d,radius:g,label:m}}function g_(n,e,t){let i=new k;return new Map([...n].map(r=>{let s=r.p.slice();for(let a=0;a<s.length;a+=4)i.fromArray(s,a).applyMatrix4(e).toArray(s,a),s[a+3]*=t;let o={...r,p:s};return r.normal&&(o.normal=i.fromArray(r.normal).transformDirection(e).toArray()),[r,o]}))}function kp({begin:n,finish:e,placement:t}){let i="Move",r="View",s=!1,o=null,a=ti("transform"),c=ti("pad"),h=ti("readout"),u=ti("stick");function f(){h.textContent=r==="View"&&i==="Move"||r==="Free"?"Drag in any direction":"Drag right or up to increase",u.style.transform=""}function d(){for(let p of ti("modes").children)p.classList.toggle("on",p.dataset.mode===i);let v=Jh[i].map(p=>{let l=document.createElement("button");return l.textContent=p,l.dataset.dir=p,l.classList.toggle("on",p===r),l.onclick=()=>{r=p,d()},l});ti("directions").replaceChildren(...v),u.replaceChildren(document.querySelector('[data-mode="'+i+'"] svg').cloneNode(!0)),ti("snapEdit").disabled=i==="Scale",ti("snapEdit").classList.toggle("on",s&&i!=="Scale"),f()}for(let v of ti("modes").children)v.onclick=()=>{i=v.dataset.mode,Jh[i].includes(r)||(r=Jh[i][0]),d()};ti("snapEdit").onclick=()=>{s=!s,d()},c.onpointerdown=v=>{if(o||v.button!==0)return;let p=t(),l=p?[]:n();!p&&!l?.size||(c.setPointerCapture(v.pointerId),o={id:v.pointerId,x:v.clientX,y:v.clientY,lines:l,target:p,frame:p_(l,p?.center)},c.classList.add("held"))};function m(v){if(v.pointerId!==o?.id)return;let p=v.clientX-o.x,l=v.clientY-o.y;!o.track&&Math.hypot(p,l)>3&&(o.track=Math.abs(p)>=Math.abs(l)?"x":"y");let x=r!=="Free"&&!(i==="Move"&&r==="View"),S=x&&o.track==="y"?0:p,M=x&&o.track==="x"?0:l,_=m_({...o.frame,right:o.frame.right.clone(),up:o.frame.up.clone()},i,r,S,M,s);h.textContent=_.label;let y=Math.min(1,24/(Math.hypot(p,l)||1));u.style.transform="translate("+p*y+"px,"+l*y+"px)",o.target?o.target.preview(_.matrix):Ch(_.matrix),o.result=_}function g(){o&&(o.target?o.target.preview($h):Ch($h),o=null,c.classList.remove("held"),f())}return c.onpointermove=m,c.onpointerup=v=>{if(v.pointerId!==o?.id)return;m(v);let{lines:p,result:l,track:x,target:S}=o;g(),x&&!l.matrix.equals($h)&&(S?S.commit(l.matrix):e(g_(p,l.matrix,l.radius)))},c.onpointercancel=c.onlostpointercapture=v=>{v.pointerId===o?.id&&g()},c.oncontextmenu=v=>v.preventDefault(),d(),{busy:()=>!!o,cancel:g,reset(){i="Move",r="View",s=!1,d()},show(v){a.hidden=!v,ti("count").textContent=typeof v=="string"?v:v+" selected"}}}var Mt=n=>document.getElementById(n);function zp(n,e,t,i,r){let s=Mt("amount"),o=Mt("guideTip"),a=Mt("guideType"),c=n==="Bend",h=n==="Loft",u=Ul.includes(n),f=[],d=null,m,g,v=!1,p=Ht()*Math.min(innerWidth,innerHeight)*.49;function l(y,w,T,b){Mt("param").textContent=y,s.min=w,s.max=T,s.value=b}function x(){let y=Number(s.value);Mt("measure").textContent=y+(u?"":"%");try{u?(d.segments=y,t.show(d.kind),Fi(d)):h?(o.textContent=f.length+" rails \xB7 Tap strokes in order",Mt("undoRail").disabled=!f.length,tn(e.strokes,new Set(f)),d=f.length<2?null:md(f,y/100),Fi(d)):(d=g?vd(m,g,y/100):null,Fi(d||m.sheet,m.weights))}catch(w){d=null,Fi(c?m.sheet:null,m?.weights),r(w.message)}Mt("doneGuide").disabled=!d}function S(){let y=dd(a.value,p);d&&(y.matrix=d.matrix),d=y,l("Segments",d.kind==="Cube"?1:d.kind==="Sphere"?6:3,d.kind==="Cube"?24:64,d.segments),x()}function M(y){m=gd(e.guide,Qn(),y),v=y,Mt("bendAxis").textContent=y?"Direction \xB7 Down":"Direction \xB7 Across",x()}function _(y){y&&!d||(t.cancel(),Mt("editor").classList.remove("building"),Mt("builder").hidden=Mt("guideActions").hidden=!0,s.oninput=a.onchange=Mt("bendAxis").onclick=Mt("undoRail").onclick=null,Mt("cancelGuide").onclick=Mt("doneGuide").onclick=null,i(y?d:null))}return Mt("guideTitle").textContent=u?"Primitive shape":n,Mt("undoRail").hidden=!h,Mt("bendAxis").hidden=!c,a.hidden=!u,c?(o.textContent="Trace an arc from the orange edge. Drag the slider to adjust depth.",l("Bend depth",-200,200,100),M(!1)):h?(l("Tension",0,100,65),x()):(o.textContent="Use the pad to position the guide.",a.value=n,t.reset(),S()),s.oninput=x,a.onchange=S,Mt("bendAxis").onclick=()=>{try{M(!v)}catch(y){r(y.message)}},Mt("undoRail").onclick=()=>{f.pop(),x()},Mt("cancelGuide").onclick=()=>_(!1),Mt("doneGuide").onclick=()=>_(!0),Mt("editor").classList.add("building"),Mt("builder").hidden=Mt("guideActions").hidden=!1,{solid:u,isLoft:h,isBend:c,cancel:()=>_(!1),placement(){return!u||!d?null:{center:Od(),preview:Bd,commit:y=>{d.matrix=new it().fromArray(d.matrix).premultiply(y).toArray(),x()}}},trace(y){if(y.length<3){r("Trace a longer arc.");return}g=y,x()},add(y){for(let w of y)if(!f.includes(w)){if(f.length>=32){r("A loft can use up to 32 rails.");break}f.push(w)}x()}}}var be=n=>document.getElementById(n),Kh=(n,e,t)=>Math.max(e,Math.min(t,n)),v_={Front:[0,0],Back:[Math.PI,0],Left:[-Math.PI/2,0],Right:[Math.PI/2,0],Top:[0,Math.PI/2-1e-4],Bottom:[0,-Math.PI/2+1e-4]},Kl=n=>Kh(Es(n),10,500);function Vp({state:n,store:e,save:t,toast:i,prepare:r}){let s=be("cameraPanel"),o=be("shotList"),a=be("timeline"),c=-1,h=0,u="Orbit",f=!1,d=!1,m=0,g=1,v=0,p=new Set,l=new WeakMap,x=()=>n().doc?.shots||[],S=()=>!s.hidden;function M(){if(!S())return;let{yaw:H,pitch:ee,d:ce,flat:he,pin:fe}=ue,F=Math.round(Kl(ue));be("perspective").classList.toggle("on",!he),be("ortho").classList.toggle("on",he),be("focalSlider").value=F,document.activeElement!==be("focalNumber")&&(be("focalNumber").value=F);for(let ie of be("lenses").children)ie.classList.toggle("on",!he&&+ie.textContent===F);for(let ie of be("cameraTools").children)ie.classList.toggle("on",!f&&u===ie.textContent);be("pinCam").textContent=f?"Cancel":fe?"Unpin":"Pick pivot",be("pinCam").classList.toggle("on",f||!!fe),be("pinHint").textContent=f?"Tap a stroke or floor point on the canvas.":fe?"Orbit is pinned. Hide the marker with Pivot below.":"Hold one finger on a stroke or the floor to pin the orbit center.";let W=be("camStats");W.hidden=!be("showStats").checked;let J=ie=>Math.round(ie*180/Math.PI);W.textContent="XYZ  "+Qn().position.toArray().map(ie=>ie.toFixed(2)).join("  ")+`
Yaw `+J(H)+"\xB0   Pitch "+J(ee)+`\xB0
Distance `+ce.toFixed(2)+"   "+(he?"Ortho":F+" mm")}Rd(M);function _(H=!1){d&&(d=!1,cancelAnimationFrame(m),be("playShots").textContent="Play",H&&t())}function y(){S()&&(_(!0),f=!1,v++,s.hidden=be("thirds").hidden=be("camStats").hidden=!0,be("editor").classList.remove("cameraMode"),o.replaceChildren(),p.clear())}function w(H){_(!0),f=!1,be("navTab").classList.toggle("on",!H),be("shotTab").classList.toggle("on",H),be("navigation").hidden=H,be("shots").hidden=!H,H?X():v++,M()}be("openCamera").onclick=()=>{l=new WeakMap,r(),s.hidden=!1,be("editor").classList.add("cameraMode"),be("thirds").hidden=!be("showThirds").checked,w(!1)},be("closeCamera").onclick=y,be("navTab").onclick=()=>w(!1),be("shotTab").onclick=()=>w(!0),be("showPivot").onchange=fn,be("showThirds").onchange=()=>{be("thirds").hidden=!be("showThirds").checked},be("showStats").onchange=M;function T(){_(),Mo(n().name==="Cloud Racer"),t()}function b(H){_(),ue.focal=Kh(Math.round(H),10,500),ue.flat=!1,fn()}function E(H=!ue.flat){_(),ue.flat=H,fn(),t()}be("perspective").onclick=()=>E(!1),be("ortho").onclick=()=>E(!0),be("focalSlider").oninput=H=>b(+H.target.value),be("focalSlider").onchange=t,be("focalNumber").onchange=H=>{b(+H.target.value),H.target.value=ue.focal,t()},be("focalNumber").onkeydown=H=>{H.key==="Enter"&&H.target.blur()};for(let H of be("lenses").children)H.onclick=()=>{b(+H.textContent),t()};for(let H of be("cameraTools").children)H.onclick=()=>{u=H.textContent,f=!1,M()};for(let H of be("cardinal").children)H.onclick=()=>{let[ee,ce]=v_[H.textContent];Object.assign(ue,{yaw:ee,pitch:ce,flat:!0}),ue.pin&&ue.target.fromArray(ue.pin),fn(),t()};be("resetCam").onclick=T,be("frameInk").onclick=()=>{let{ink:H,selected:ee}=n();Nd(ee.size?[...ee]:H)?t():i("No visible strokes to frame")};function I(){delete ue.pin,fn(),t(),i("Pivot released")}be("pinCam").onclick=()=>{if(ue.pin)return I();f=!f,M()};function C(H,ee){let ce=Ud(n().ink,H,ee),he=f;f=!1,ce?(ue.pin=ce.toArray(),ue.target.copy(ce),fn(),t(),i("Pivot pinned")):he?(M(),i("No ink or floor here")):ue.pin?I():(T(),i("View reset"))}function P(){return p.size?[...p].sort((H,ee)=>H-ee):c<0?[]:[c]}function D(){let H=x().length,ee=P();for(let[ce,he]of[...o.children].entries())he.classList.toggle("activeShot",ce===c),he.firstChild.checked=p.has(ce);be("shotUp").disabled=!ee.length||ee[0]===0,be("shotDown").disabled=!ee.length||ee.at(-1)===H-1,be("renameShot").disabled=ee.length!==1,be("deleteShot").disabled=!ee.length,be("updateShot").disabled=c<0||p.size>0,be("addShot").disabled=H>=64,be("playShots").disabled=a.disabled=H<2,be("prevShot").disabled=h<=0,be("nextShot").disabled=h>=H-1,a.max=Math.max(1,H-1),a.value=h}function O(H){_(),x()[H]&&(p.clear(),c=H,h=H,Fr(x()[H].camera),D(),t(),o.children[H]?.scrollIntoView({block:"nearest"}))}function N(H){_(!0),p.delete(H)||p.add(H),D()}async function X(){let H=++v,ee=x(),ce=n().doc;o.replaceChildren(),ee.length||(o.textContent="Frame the drawing, then save your first view.");for(let[fe,F]of ee.entries()){let W=document.createElement("div"),J=document.createElement("input"),ie=document.createElement("button"),pe=new Image,Pe=document.createElement("span"),nt=document.createElement("small");J.type="checkbox",J.setAttribute("aria-label","Mark "+F.name),J.onchange=()=>N(fe);let U=l.get(F.camera);U&&(pe.src=U),pe.alt="",Pe.textContent=F.name,nt.textContent=F.camera.flat?"Ortho":Math.round(Kl(F.camera))+" mm",ie.append(pe,Pe,nt),ie.title=F.name,ie.setAttribute("aria-label","Recall "+F.name);let Ye,ge;ie.onpointerdown=()=>{ge=!1,Ye=setTimeout(()=>{ge=!0,N(fe)},480)},ie.oncontextmenu=we=>we.preventDefault(),ie.onpointercancel=ie.onpointerup=ie.onpointerleave=()=>clearTimeout(Ye),ie.onclick=()=>{ge||(p.size?N(fe):O(fe)),ge=!1},W.append(J,ie),o.append(W)}D(),o.children[c]?.scrollIntoView({block:"nearest"});let he=innerWidth/innerHeight;for(let[fe,F]of ee.entries())if(!l.has(F.camera)){if(await new Promise(requestAnimationFrame),H!==v)return;try{let W=await Hl({...ce,camera:F.camera},Math.round(160*Math.min(1,he)),Math.round(160/Math.max(1,he)));if(H!==v)return;l.set(F.camera,W),o.children[fe].querySelector("img").src=W}catch{H===v&&(o.children[fe].querySelector("img").alt="View")}}}function z(H,ee){_(),p.clear(),c=ee,h=Math.max(0,ee),e(H),X()}be("addShot").onclick=()=>{let H=x().slice(),ee=c<0?H.length:c+1,ce=1;for(;H.some(he=>he.name==="View "+ce);)ce++;H.splice(ee,0,{name:"View "+ce,camera:pi()}),z(H,ee)},be("updateShot").onclick=()=>{let H=x().slice();confirm("Replace the camera in "+H[c].name+"?")&&(H[c]={...H[c],camera:pi()},z(H,c))},be("renameShot").onclick=()=>{let H=P()[0],ee=x().slice(),ce=prompt("View name",ee[H].name)?.trim().slice(0,64);ce&&(ee[H]={...ee[H],name:ce},z(ee,c))},be("deleteShot").onclick=()=>{let H=P();if(!confirm("Delete "+H.length+" saved view(s)?"))return;let ee=x(),ce=ee.filter((he,fe)=>!H.includes(fe));z(ce,ce.indexOf(ee[c]))};function j(H){let ee=x().slice(),ce=ee[c],he=P(),fe=p.size;for(let F of H>0?he.reverse():he)ee.splice(F+H,0,ee.splice(F,1)[0]);if(z(ee,ee.indexOf(ce)),fe){for(let F of he)p.add(F+H);D()}}be("shotUp").onclick=()=>j(-1),be("shotDown").onclick=()=>j(1),be("prevShot").onclick=()=>O(Math.ceil(h)-1),be("nextShot").onclick=()=>O(Math.floor(h)+1);function te(H){let ee=x(),ce=Math.floor(H),he=ee[ce].camera,fe=ee[ce+1]?.camera,F=H-ce,W=F*F*(3-2*F),J=(ie,pe)=>ie+(pe-ie)*W;if(h=H,!fe||F===0)Fr(he);else{let ie=fe.yaw-he.yaw;Fr({yaw:he.yaw+Math.atan2(Math.sin(ie),Math.cos(ie))*W,pitch:J(he.pitch,fe.pitch),d:Math.exp(J(Math.log(he.d),Math.log(fe.d))),target:he.target.map((pe,Pe)=>J(pe,fe.target[Pe])),focal:J(Kl(he),Kl(fe)),flat:W<.5?he.flat:fe.flat})}c=Math.round(h),D()}return a.oninput=()=>{_(),te(+a.value)},a.onchange=t,be("playShots").onclick=()=>{if(d)return _(!0);p.clear();let H=x().length-1;h>=H&&te(0),d=!0,g=1,be("playShots").textContent="Pause";let ee=performance.now();function ce(he){if(!d)return;let fe=Kh(he-ee,0,100);ee=he;let F=h+g*fe*Number(be("shotSpeed").value)/1800;if(F>=H||F<0){let W=be("repeatShots").value;if(W==="Once"){te(F<0?0:H),_(!0);return}W==="Swing"?(g*=-1,F=F>=H?2*H-F:-F):(g=1,F=F>=H?F-H:0)}te(F),m=requestAnimationFrame(ce)}m=requestAnimationFrame(ce)},{open:S,close:y,reset:T,lens:b,projection:E,pin:C,pause:_,resetProject(){y(),h=0,c=-1,u="Orbit"},get mode(){return f?"Pivot":u},get picking(){return f}}}var Io,kr,Le=null,re=n=>document.getElementById(n),ni=re("stage"),Ln=re("menu"),Sn="pen",jl=!1,Vi,ve,cr=[],Is=[],Hp,an,Qh=0,Ae=null,Dt=new Map,rt=null,ki=null,qp=0,dt=new Set,ii=Tp({pen:()=>Ut("pen"),toast:Be,persist(n,e){ve={...ve,activeBrush:n,presets:e},Mn()}}),zi=()=>Sn==="select"||Sn==="subtract",Jt=[],yi=()=>ve?.images?.find(n=>n.mode==="trace"),Yp=gp(nc,n=>ii.color(n),Be),eu=Sp({state:()=>({doc:ve,item:kr}),toast:Be,store(n,e){ve={...ve,environment:n},e&&Mn()}}),mn=wp({environment:eu,imageAction:nc,state:()=>({doc:ve,selected:dt}),toast:Be,edit:Xt,activate(n){ve={...ve,...n},hr(),Mn()},pick(n){Ut("select"),ur(new Set(n))},saveGuide:jp,useGuide:n=>{if(yi())return iu();Xt({guide:n}),Ut("pen")},hideBrush:()=>ii.hide()}),Kt=Mp(Be,()=>{mn.close(),ii.hide()},kd),$t=Vp({state:()=>({doc:ve,name:Vi,ink:Jt,selected:dt}),save:Mn,toast:Be,store(n){ve={...ve,shots:n},Mn()},prepare(){mn.close(),Kt.hide(),ii.hide(),Dn.hidden=!0,Be("")}});for(let n of["openStage","brushes","size","alpha"])re(n).addEventListener("click",Kt.hide);re("reflect").onclick=()=>{let n=Gh(dt,Kt.mask);if(!n.length)return Be("Selection lies on the mirror plane");Xt({strokes:ve.strokes.concat(n)},new Set(n))};var Hi=kp({placement:()=>Le?.placement?.(),begin:()=>!Ae&&!rt&&zi()?Le?.liquid?Le.selection():dt:null,finish:n=>Le?.liquid?Le.transformed(n):Xt({strokes:ve.strokes.map(e=>n.get(e)||e)},new Set(n.values()))});function Lo(n=dt){let e=zi();re("selection").hidden=!e,re("guideTools").hidden=Sn!=="guide",re("bend").disabled=!ve?.guide,re("surface").hidden=e,re("close").hidden=e||!ve?.guide&&!yi(),re("polarity").textContent=Sn==="subtract"?"Deselect":"Select",re("select").classList.toggle("on",e),re("editor").classList.toggle("selecting",e);for(let t of["clearPick","duplicate","removePick","reflect","liquify","restyle"])re(t).disabled=!n.size;Hi.show(e?n.size:0)}function ur(n){dt=n,mn.refresh(),tn(Jt,dt),Lo()}re("restyle").onclick=()=>{!dt.size||Le||Ae||rt||(mn.close(),Kt.hide(),ii.hide(),Be(""),Le=Gd({selected:dt,ink:Jt,presets:ve.presets,exit(n,e){Le=null,n.size?(Xt({strokes:ve.strokes.map(t=>n.get(t)||t)},e),Be("Style applied \xB7 Tap Clear to see true colors")):ur(e)}}))};re("liquify").onclick=()=>{if(!dt.size||Le||Ae||rt)return;mn.close(),Kt.hide(),Be("");let n=ve.strokes.reduce((e,t)=>e+t.p.length/4,0);Le=Xd({selected:dt,ink:Jt,total:n,controls:Hi,exit(e,t){Le=null,t&&(dt=new Set,Ut("pen")),e?Xt({strokes:ve.strokes.map(i=>e.get(i)||i)}):hr()}})};re("pickAll").onclick=()=>ur(new Set(Jt));re("clearPick").onclick=()=>ur(new Set);re("duplicate").onclick=()=>{if(!dt.size)return;let n=ve.strokes.filter(e=>dt.has(e)).map(e=>({...e,p:e.p.slice()}));Xt({strokes:ve.strokes.concat(n)},new Set(n)),Be(n.length+" copied in place \xB7 Drag Move to separate",2e3)};re("removePick").onclick=()=>{dt.size&&Xt({strokes:ve.strokes.filter(n=>!dt.has(n))})};function Be(n,e=2400){clearTimeout(Hp),re("toast").hidden=!n,re("toast").textContent=n,e&&(Hp=setTimeout(()=>Be("",0),e))}async function Mn(){let n=++Qh;if(re("saved").textContent="Saving\u2026",!an)return re("saved").textContent="Session only",!1;try{return await Cp(an,kr,{...ve,camera:pi()}),n===Qh&&(re("saved").textContent="Saved locally"),!0}catch(e){return re("saved").textContent="Save failed",Be(e.message+" Export a backup.",5e3),!1}}function hr(){if(Jt=Dr(ve),dt.size){let n=new Set(Jt);dt=new Set([...dt].filter(e=>n.has(e)))}mn.refresh(),tn(Jt,dt),Fi(yi()?null:ve.guide),xo(ve.images),Yp(ve.images),re("surface").lastChild.textContent=yi()?"Tracing image":ve.guide?ve.guide.kind+" guide":"Add guide",re("close").hidden=!ve.guide,re("undo").disabled=!cr.length,re("redo").disabled=!Is.length,Lo()}function Xt(n,e=new Set){cr.push({doc:ve,selected:dt}),cr.length>60&&cr.shift(),dt=e,Is=[],ve={...ve,...n},hr(),Mn()}function Zp(n,e){if(!n.length||Ae||Le)return;e.push({doc:ve,selected:dt}),mn.clear();let t=n.pop(),i=ve.shots,r=ve.environment;ve=ve.activeBrush?{...t.doc,activeBrush:ve.activeBrush,...ve.presets?{presets:ve.presets}:{}}:t.doc,i&&(ve={...ve,shots:i}),r&&(ve={...ve,environment:r}),dt=zi()?t.selected:new Set,hr(),Mn()}async function x_(n){let[e,t]=await Promise.all([ar(an,"library",n),ar(an,"docs",n)]);if(!e||!t)throw Error("Project unavailable. Refresh the library.");ec(e,t)}function ec(n,e){$t.resetProject(),lr=ki=null,Do(),Qh++,dt=new Set,kr=n,Vi=n.name,cr=[],Is=[],mn.close(),Kt.reset(),ve=ud(e),ii.init(e),re("library").hidden=!0,re("editor").hidden=!1,_o(e.environment),Fr(e.camera),re("name").textContent=Vi,Ut("pen"),hr(),re("saved").textContent=an?"Saved locally":"Session only",an&&localStorage.setItem("arcline-active",Vi),Be(Vi==="Cloud Racer"?"Drag to orbit \xB7 Pinch to zoom":"Draw with your pen \xB7 One finger orbits",3e3)}async function Jp(){!an||Ae||await Mn()&&(mn.close(),Jt=[],ve=null,Vi=null,cr=[],Is=[],dt=new Set,_o(),tn([]),Fi(null),xo(),Yp(),Io.show())}re("backHome").onclick=Jp;function Rs(n,e){let t=(typeof n=="string"?re(n):n).getBoundingClientRect();Ln.replaceChildren();for(let[i,r]of e){let s=document.createElement("button");s.textContent=i,s.classList.toggle("danger",i==="Delete"),s.onclick=()=>{Ln.hidden=!0,r()},Ln.append(s)}Ln.hidden=!1,Ln.style.left=Math.max(6,Math.min(innerWidth-Ln.offsetWidth-6,t.left))+"px",Ln.style.top=Math.max(4,Math.min(innerHeight-Ln.offsetHeight-4,t.top<innerHeight/2?t.bottom+10:t.top-Ln.offsetHeight-10))+"px",Ln.scrollTop=0}document.addEventListener("pointerdown",n=>{if(Hi.busy()||Ae&&n.target!==ni){n.preventDefault(),n.stopPropagation();return}Ln.contains(n.target)||(Ln.hidden=!0)},!0);re("files").onclick=()=>Rs("files",[["Project library",Jp],["\uFF0B New sketch",tu],["Export image",()=>pp(ve,Vi,Be)],["Export 3D model",()=>mp(ve,Vi,Be)],["Export project",y_],["Import project",()=>re("backup").click()]]);function y_(){try{Jl(Vi,{...ve,camera:pi()}),Be("Download requested \xB7 Check Downloads for your .arcline.json file")}catch(n){Be(n.message,5e3)}}re("backup").onchange=async n=>{let e=n.target.files[0];if(n.target.value="",!!e){if(!an){Be("Device storage unavailable. Enable storage to import.",5e3);return}try{let{name:t,data:i}=await Fp(e),r=await Yh(an,t,i,Io.folder());ec(r,i),Be("Imported as "+r.name,3500)}catch(t){Be(t.message,5e3)}}};async function tu(){try{let n="Sketch "+new Date().toLocaleTimeString("en-GB"),e=pi();Mo();let t={strokes:[],guide:Wl("Plane"),camera:pi()};Fr(e);let i=an?await Yh(an,n,t,Io.folder()):{name:n};ec(i,t)}catch(n){Be(n.message,5e3)}}re("add").onclick=tu;re("undo").onclick=()=>Le?.liquid?Le.step(!1):Zp(cr,Is);re("redo").onclick=()=>Le?.liquid?Le.step(!0):Zp(Is,cr);var Dn=re("eraseCursor"),xi=re("eraseSize"),vi=!1;try{let n=Number(localStorage.getItem("arcline-eraser"));n>=2&&n<=160&&(xi.value=n)}catch{}function nu(n,e){Dn.style.left=n+"px",Dn.style.top=e+"px",Dn.hidden=!1}function tc(){let n=Sn==="erase";Dn.hidden=!0,Dn.style.width=Dn.style.height=xi.value+"px",Dn.classList.toggle("whole",vi),re("editor").classList.toggle("erasing",n),re("eraseTools").hidden=!n,re("eraseValue").textContent=xi.value+" px",re("erase").lastChild.textContent=n&&vi?"Vacuum":"Erase",re("eraseTip").textContent=vi?"Remove entire strokes on contact.":"Cut through the center of a stroke.";for(let e of["partial","vacuum"]){let t=e==="vacuum"===vi;re(e).classList.toggle("on",t),re(e).setAttribute("aria-pressed",String(t))}}xi.oninput=()=>{tc(),nu(innerWidth/2,innerHeight/2);try{localStorage.setItem("arcline-eraser",xi.value)}catch{}};xi.onchange=xi.onpointerup=xi.onblur=()=>{Dn.hidden=!0};re("partial").onclick=()=>{vi=!1,tc()};re("vacuum").onclick=()=>{vi=!0,tc()};ni.onpointerleave=()=>{Dn.hidden=!0,Le?.hide?.()};function Ut(n){if(n==="guide"&&yi())return iu();if(mn.clear(),!Le){n!=="pen"&&ii.hide(),re("inject").classList.toggle("on",n==="inject"),!["select","subtract"].includes(n)&&dt.size&&ur(new Set),Sn=n;for(let e of["pen","guide","erase"])re(e).classList.toggle("on",e===n);Lo(),n==="erase"?Kt.hide():vi=!1,tc(),ni.style.cursor=n==="erase"?"none":"crosshair",n==="guide"?Be("Trace a profile to make a curved sheet",0):Be("")}}for(let n of["pen","erase","guide"])re(n).onclick=()=>{n==="pen"&&Sn==="pen"?Kt.toggleCorrection():(n==="erase"&&(vi=Sn==="erase"&&!vi),Ut(n))};re("select").onclick=()=>{Ut(Sn==="select"?"subtract":"select"),Be(Sn==="select"?"Sweep across strokes to add \xB7 Tap Select again to subtract":"Sweep across strokes to remove",1900)};function iu(){Be("Tap \xD7 beside Tracing image before making a guide.")}function ru(n){return sd(n,Qn(),ue.target,Ht())}function Ql(n,e){let t=(ve.images||[]).map(i=>i.mode===e.mode&&["trace","board"].includes(e.mode)?{...i,mode:"view"}:i);t[n]=e,Xt({images:t})}function $p(n,e){mn.close(),Kt.hide(),ii.hide(),Ut("pen"),Fi(null),Le=od(e,n,ve.images||[],Hi,xo,ru,t=>{Le=null,t?(Ql(n,t),Be(t.mode==="board"?"Drag the board handle to move \xB7 Pinch to zoom":"Trace inside the blue border \xB7 \xD7 stops tracing")):hr()})}function nc(n,e,t){if(Le||Ae||!ve)return;let i=ve.images||[],r=i[e];if(n==="import"){if(i.length>=2)return Be("Two images per sketch \xB7 Remove a reference to add another");re("photoFile").click();return}if(r){if(n==="place"){$p(e,{...r,mode:"trace",matrix:r.mode==="board"?ru(r):r.matrix});return}if(n==="preview"){r.mode==="board"?re("boardPhoto").style.opacity=t/100:xo(i.map((s,o)=>e===o?{...s,opacity:t}:s));return}if(n==="delete"){confirm("Remove "+r.name+"? Traced strokes will stay.")&&Xt({images:i.filter((s,o)=>e!==o)});return}if(n==="rename"){let s=prompt("Image name",r.name)?.trim().slice(0,80);s&&Ql(e,{...r,name:s});return}if(n==="opacity"){Ql(e,{...r,opacity:t});return}Ut("pen"),Ql(e,{...r,mode:n}),(n==="trace"||n==="board")&&mn.close()}}re("photoFile").onchange=async n=>{let e=n.target.files[0],t=kr;if(n.target.value="",!!e)try{Be("Preparing reference\u2026",0);let i=await Ll(e);if(!ve||t!==kr)return;let r=ve.images?.length||0;if(Le||Ae||r>=2)return Be("Finish the current action and try importing again.");$p(r,{...i,matrix:ru(i)})}catch(i){Be(i.message,4500)}};function Po(n){if(!(Le||Ae)){if(yi())return iu();if(n==="Bend"&&!ve.guide){Be("Add a guide before bending.");return}if(n==="Loft"&&Jt.length<2){Be("Draw at least two strokes before lofting.");return}Kt.hide(),mn.close(),Ut("guide"),Be("");try{Le=zp(n,{...ve,strokes:Jt},Hi,e=>{Le=null,Ut("pen"),e?Xt({guide:e}):hr()},Be)}catch(e){Ut("pen"),hr(),Be(e.message)}}}var Kp=Ul.map(n=>[n,()=>Po(n)]);function jp(){let n=ve.surfaces||[];if(n.length>=12){Be("Remove a saved guide first. Each sketch holds 12.");return}Xt({surfaces:[...n,ve.guide],guide:null}),Ut("pen"),Be("Guide saved \xB7 Find it under Add guide")}function __(){Rs("surface",ve.surfaces.map((n,e)=>[String(e+1)+" \xB7 "+n.kind,()=>{Rs("surface",[["Use "+n.kind+" guide",()=>{Xt({guide:n}),Ut("pen")}],["Remove saved guide",()=>{Xt({surfaces:ve.surfaces.filter((t,i)=>i!==e)}),Be("Removed \xB7 Undo to restore")}]])}]))}re("bend").onclick=()=>Po("Bend");re("loft").onclick=()=>Po("Loft");re("shapes").onclick=()=>Rs("shapes",Kp);re("surface").onclick=()=>yi()?mn.resources():Rs("surface",[["Import image",()=>nc("import")],...ve.guide?[["Save guide",jp]]:[],...ve.surfaces?.length?[["Saved guides ("+ve.surfaces.length+")",__]]:[],["View-facing plane",()=>M_("Plane")],["Draw a curved guide",()=>Ut("guide")],["Bend",()=>Po("Bend")],["Loft",()=>Po("Loft")],...Kp,["Free ink at view depth",Qp]]);function M_(n){Xt({guide:Wl(n)}),Ut("pen")}function Qp(){ve.guide&&Xt({guide:null}),Ut("pen"),Be("Free ink \xB7 strokes land at orbit depth")}re("close").onclick=()=>yi()?nc("view",ve.images.indexOf(yi())):Qp();re("home").onclick=$t.reset;re("axis").onclick=()=>{Rh(),Mn()};re("grid").onclick=eu.grid;re("grid").classList.add("on");re("projection").onclick=()=>$t.projection();re("finger").onclick=()=>{re("finger").classList.toggle("on",jl=!jl),Be(jl?"Finger ink on \xB7 Two fingers pan and zoom":"One finger orbits")};re("inject").onclick=()=>{let n=Sn!=="inject";Ut(n?"inject":"pen"),n&&Be("Touch a stroke to sample its brush",0)};re("info").onclick=()=>re("intro").showModal();re("dismiss").onclick=()=>re("intro").close();function Do(){Hi.cancel(),Le?.abort?.(),Dn.hidden=!0,Ae=null,rt=null,Dt.clear(),Le?.liquid||di([]),ve&&!Le&&(tn(Jt,dt),Lo())}function su(n){let e=n.clientX,t=n.clientY,i=Ae;if(i.liquid){Le.move(e,t);return}if(i.inject){i.source=i.inject(e,t)||i.source;return}if(i.rails){let s=i.prev||{x:e,y:t},o=Math.max(1,Math.ceil(Math.hypot(e-s.x,t-s.y)/6));for(let a=1;a<=o;a++){let c=i.rails(s.x+(e-s.x)*a/o,s.y+(t-s.y)*a/o);c&&i.hits.add(c)}i.prev={x:e,y:t};return}if(i.pick){let s=i.prev?Math.max(1,Math.ceil(Math.hypot(e-i.prev.x,t-i.prev.y)/6)):1;for(let o=1;o<=s;o++){let a=i.pick(e+((i.prev?.x??e)-e)*(1-o/s),t+((i.prev?.y??t)-t)*(1-o/s));a&&i.working.has(a)!==(i.tool==="select")&&(i.tool==="select"?i.working.add(a):i.working.delete(a),i.dirty=!0)}i.prev={x:e,y:t};return}if(i.erase){nu(e,t),i.erase.sweep(e,t)&&(i.dirty=!0);return}let r={x:e,y:t,pressure:n.pointerType==="pen"?n.pressure:0};Kt.correct&&(_p(i,r,s=>{Ae===i&&(Be(s==="Circle"?"Drag for radius":s==="Line"?"Move the endpoint":"Drag to bend the arc"),au())}),i.lock)||(i.filtered=Yl(i.filtered,i.raw,r,Kt.smooth),i.raw=r,ou(i,i.filtered))}function ou(n,{x:e,y:t,pressure:i}){let r=n.tool==="guide"?vo(e,t):Gl(e,t);if(!r){n.last=null;return}let s=Ht();n.last&&n.last.distanceTo(r)<s*(n.tool==="guide"?4:1.15)||((!n.last||n.tool!=="guide"&&n.last.distanceTo(r)>s*100)&&(n.part=n.tool==="guide"?{color:"#1595bf",p:[]}:Bo(ii.get(),Qn().getWorldDirection(r.clone()).negate().toArray()),n.lines.push(n.part)),n.last=r,n.tool==="guide"?n.part.p.push(...r.toArray(),s*1.5):ko(n.part,r.toArray(),s,i))}function em(n){let e=yp(n.path,n.lock,n.tip);if(!e)return;let t={tool:n.tool,lines:[]};for(let i of e)ou(t,i);return t.lines}function tm(n){return Kt.mask?n.concat(Gh(n,Kt.mask)):n}var jh=!1;function au(){jh||(jh=!0,requestAnimationFrame(()=>{jh=!1,S_()}))}function S_(){if(Ae){if(Ae.liquid){Le.preview();return}if(Ae.pick){Ae.dirty&&(wd(Jt,Ae.working),Lo(Ae.working),Ae.dirty=!1);return}if(Ae.erase)Ae.dirty&&(tn(Ae.erase.result(Jt)),Ae.dirty=!1);else{let n=(Ae.lock?em(Ae):Ae.lines).filter(e=>e.p.length>=8);di(Ae.tool==="pen"?tm(n):n)}}}function b_(){let n=Ae;if(Ae=null,n.liquid){Le.finish();return}if(di([]),clearTimeout(n.timer),n.raw&&Kt.smooth&&!n.lock&&ou(n,n.raw),n.path&&(n.lines=em(n)??n.lines),n.inject){n.source?ii.sample(n.source):Be("No stroke found \xB7 Tap ink or cancel with the pipette");return}if(n.rails){Le.add(n.hits);return}if(n.pick){ur(n.working);return}if(n.erase){Dn.hidden=!0,n.erase.changed&&Xt({strokes:n.erase.result(ve.strokes)});return}if(n.tool==="guide"){let e=n.lines[0]?.p||[],t=[];for(let s=0;s<e.length;s+=4)t.push(e.slice(s,s+3));if(Le?.isBend){Le.trace(t);return}if(t.length<2){Be("Trace a longer profile");return}Xt({guide:Wl("Curve",t)}),Ut("pen");let i=t[0],r=t.at(-1);Ih(-105,Math.abs(i[1]-r[1])<.45?85:35),Mn(),Be("Guide ready \xB7 Draw on the blue sheet");return}if(!n.lines.length){Be(yi()?"Trace inside the image border":"Outside the guide \xB7 Draw on the blue area");return}for(let{p:e,flow:t}of n.lines)e.length===4&&(e.push(e[0]+e[3]*.1,e[1],e[2],e[3]),t&&t.push(t[0]));for(let e of n.lines)e.group=ve.activeGroup;Xt({strokes:ve.strokes.concat(tm(n.lines))})}function nm(){let[n,e]=Dt.values();return{x:(n.x+e.x)/2,y:(n.y+e.y)/2,len:Math.max(1,Math.hypot(n.x-e.x,n.y-e.y))}}var lr=null,Gp;function im(){let n=0,e=0;for(let t of Dt.values())n+=t.x,e+=t.y;return{x:n/Dt.size,y:e/Dt.size}}function Wp(n,e,t,i){let r=rt={x:n,y:e,id:t,tx:n,ty:e,lens:Es(),mode:$t.open()?$t.mode:"Orbit",start:i?performance.now():void 0};i&&!Le&&r.mode==="Orbit"&&setTimeout(()=>{rt!==r||r.moved||Dt.size!==1||(r.held=!0,ki=null,$t.pin(n,e))},520)}ni.oncontextmenu=n=>n.preventDefault();ni.onpointerdown=n=>{let e=n.clientX,t=n.clientY,i=n.pointerId;if(!(!Ae&&!rt&&eu.sample(e,t))){if($t.pause(!0),ni.setPointerCapture(i),n.pointerType==="touch"){if(Ae?.type==="pen"||performance.now()<qp)return;if(Dn.hidden=!0,Le?.hide?.(),Dt.set(i,{x:e,y:t}),Dt.size>=2){Ae?.type==="touch"&&(Ae.liquid?Le.abort():(di([]),Le||ur(dt)),Ae=null),rt?.blocked||rt?.triple?rt={blocked:!0}:Dt.size===3&&!Le?rt={triple:!0,start:performance.now(),...im(),lens:Es()}:rt=Dt.size===2?{pair:nm()}:{blocked:!0},ki=null;return}if(!jl||Le?.solid||Le?.styling||$t.open())return Wp(e,t,i,!0)}else if(n.pointerType==="pen")(Ae||rt)&&Do(),Dt.clear();else if(n.button!==0||n.shiftKey){rt={x:e,y:t,id:i,pan:n.button===1};return}if(!Ae){if($t.open()||Le?.styling)return Wp(e,t,i,!1);if(Le?.solid){rt={x:e,y:t,id:i};return}if(Le?.liquid){Ae={type:n.pointerType,id:i,liquid:!0},Le.begin(e,t);return}if(Ae={type:n.pointerType,id:i,tool:!Le&&n.button===5?"erase":Sn,lines:[]},Ae.tool==="erase"&&(Ae.erase=Fd(Jt,+xi.value/2,vi)),Ae.tool==="pen"&&!bs(ve,ve.groups.find(r=>r.id===ve.activeGroup))){Ae=null,Be("Active group hidden \xB7 Show it in Stage before drawing");return}Ae.tool==="inject"&&(Ae.inject=bo(Jt,!0)),Le?.isLoft&&(Ae.rails=bo(Jt,!0),Ae.hits=new Set),zi()&&Ae.tool!=="erase"&&(Ae.pick=bo(Jt),Ae.working=new Set(dt)),su(n),au()}}};ni.onpointermove=n=>{let e=n.pointerId,t=n.clientX,i=n.clientY;if(!Ae&&!rt&&Le?.liquid&&n.pointerType!=="touch"&&Le.cursorAt(t,i),!$t.open()&&!Ae&&!rt&&Sn==="erase"&&n.pointerType!=="touch"&&nu(t,i),Ae?.id===e){Dt.has(e)&&Dt.set(e,{x:t,y:i});let r=n.getCoalescedEvents?.();for(let s of r?.length?r:[n])su(s);au();return}if(Dt.has(e)){if(Dt.set(e,{x:t,y:i}),rt?.triple&&Dt.size===3){let r=rt,s=im();Math.hypot(s.x-r.x,s.y-r.y)>8&&(r.moved=!0),r.moved&&($t.lens(r.lens*Math.exp((s.y-r.y)*.01)),$t.open()||Be(ue.focal+" mm",700));return}if(Dt.size===2&&rt?.pair){let r=rt.pair,s=nm();So(r.x,r.y,s.x,s.y,r.len/s.len),rt.pair=s;return}}if(rt?.id===e){let r=rt;if(r.held||r.mode==="Pivot"||!r.moved&&r.start!==void 0&&Math.hypot(t-r.tx,i-r.ty)<5)return;r.moved=!0,r.pan||r.mode==="Pan"?So(r.x,r.y,t,i,1):r.mode==="Zoom"?So(r.tx,r.ty,r.tx,r.ty,Math.exp((i-r.y)*.01)):r.mode==="Lens"?$t.lens(r.lens*Math.exp((i-r.ty)*.01)):Ih(t-r.x,i-r.y),r.x=t,r.y=i}};ni.onpointerup=n=>{let e=n.pointerId;if(Dt.delete(e)&&(rt?.triple||rt?.blocked)){if(!Dt.size){let t=rt,i=performance.now();rt=null,t.triple&&!t.moved&&i-t.start<350?lr&&i-lr.time<450&&Math.hypot(t.x-lr.x,t.y-lr.y)<80?($t.projection(),lr=null):lr={...t,time:i}:(lr=null,Mn())}return}if(Ae?.id===e&&(Ae.type==="pen"&&(qp=performance.now()+120),(Ae.pick||Ae.rails||Ae.erase||Ae.liquid)&&su(n),Ae.lock&&(Ae.tip={x:n.clientX,y:n.clientY,pressure:Ae.tip.pressure}),b_()),rt?.id===e){let t=rt,i=performance.now();t.mode==="Pivot"?$t.pin(t.tx,t.ty):t.mode==="Orbit"&&!t.moved&&!t.held&&i-t.start<300&&(ki&&i-ki.time<320&&Math.hypot(t.x-ki.x,t.y-ki.y)<30?(Rh(),ki=null):ki={x:t.x,y:t.y,time:i}),!t.held&&t.mode!=="Pivot"&&Mn(),rt=null}rt?.pair&&Dt.size<2&&(rt=null,Mn())};ni.onlostpointercapture=ni.onpointercancel=n=>{(Ae?.id===n.pointerId||rt?.id===n.pointerId||Dt.has(n.pointerId))&&Do()};ni.onwheel=n=>{if(n.preventDefault(),!Ae&&!Hi.busy()){$t.pause(),So(n.clientX,n.clientY,n.clientX,n.clientY,Math.exp(n.deltaY*.001));let e=kr;clearTimeout(Gp),Gp=setTimeout(()=>{ve&&kr===e&&Mn()},180)}};window.addEventListener("blur",Do);window.addEventListener("resize",()=>{Ln.hidden=!0,Do()});window.onkeydown=n=>{if(Le?.styling){n.key==="Escape"?Le.cancel():(n.metaKey||n.ctrlKey)&&n.key.toLowerCase()==="z"&&n.target.tagName!=="INPUT"&&(n.preventDefault(),Le.step(n.shiftKey));return}if(!ve||re("intro").open||re("imageExport").open||re("modelExport").open||Ae||n.target.tagName==="INPUT"&&n.target!==xi&&!Le?.liquid)return;let e=n.key.toLowerCase();if($t.open()){e==="escape"?$t.close():!re("shots").hidden&&n.target.tagName!=="SELECT"&&["arrowleft","arrowright"].includes(e)&&(n.preventDefault(),re(e==="arrowleft"?"prevShot":"nextShot").click());return}if(Hi.busy()){e==="escape"&&Hi.cancel();return}if(e==="escape"&&!re("stagePanel").hidden){mn.close();return}if(e==="escape"&&(!re("studio").hidden||Sn==="inject")){ii.hide(),Ut("pen");return}if(Le?.liquid){e==="escape"?Le.cancel():(n.metaKey||n.ctrlKey)&&e==="z"?(n.preventDefault(),Le.step(n.shiftKey)):e==="enter"&&!["BUTTON","SELECT"].includes(n.target.tagName)&&Le.apply();return}if(Le){e==="escape"?Le.cancel():e==="Enter"&&n.target.tagName!=="BUTTON"&&re("doneGuide").click();return}if(e==="escape"&&!re("assistPanel").hidden){Kt.hide();return}if(e==="x"&&n.shiftKey&&!n.ctrlKey&&!n.metaKey){n.preventDefault(),Kt.toggleMirror();return}if(zi()&&n.altKey&&n.shiftKey&&e==="d"){n.preventDefault(),Kt.mask&&re("reflect").click();return}if(zi()&&e==="escape"){ur(new Set);return}if(zi()&&e==="a"&&(n.ctrlKey||n.metaKey)){n.preventDefault(),re("pickAll").click();return}if(zi()&&e==="d"&&n.shiftKey){n.preventDefault(),re("duplicate").click();return}if(zi()&&(e==="delete"||e==="backspace")){n.preventDefault(),re("removePick").click();return}if(!n.ctrlKey&&!n.metaKey&&(e==="w"||e==="v")){re("select").click();return}(n.metaKey||n.ctrlKey)&&e==="z"?(n.preventDefault(),re(n.shiftKey?"redo":"undo").click()):!n.ctrlKey&&!n.metaKey&&["p","e","g"].includes(e)&&(e==="e"?re("erase").click():Ut(e==="p"?"pen":"guide"))};Mo(!0);var Xp={strokes:Bp(),guide:null,camera:pi()};try{an=await Ep(Xp,()=>Be("Close other Arcline tabs to finish the library upgrade.",0)),an.onversionchange=()=>{an.close(),Be("Reload Arcline to update the library.",0)},Io=Op(an,{open:x_,start:tu,toast:Be,popup:Rs}),Io.show()}catch(n){console.error(n),an=null,ec({name:"Cloud Racer"},Xp),Be("Storage unavailable \xB7 Session only",0)}var Ro=re("offline");Ro.textContent="Offline mode unavailable. Use HTTPS in a supported browser.";"serviceWorker"in navigator&&isSecureContext&&(Ro.textContent="Preparing offline files\u2026",navigator.serviceWorker.register("./sw.js").then(async n=>{let e=n.installing;e&&e.addEventListener("statechange",()=>{e.state==="redundant"&&!n.active&&(Ro.textContent="Offline setup failed. Reopen online and try again.")}),await navigator.serviceWorker.ready,Ro.textContent="Ready offline \xB7 Sketches stay on this device. Clearing site data removes them."}).catch(()=>{Ro.textContent="Offline setup failed. Reopen online and try again."}));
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
