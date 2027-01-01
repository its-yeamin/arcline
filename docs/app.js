var Bu=0,Uc=1,ku=2;var Nc=1,zu=2,si=3,Zn=0,ln=1,Wt=2,Ii=0,gr=1,Fc=2,Oc=3,Bc=4,Aa=5,Zi=100,Vu=101,Hu=102,Gu=103,Wu=104,Ca=200,Xu=201,qu=202,Yu=203,sa=204,Qr=205,Zu=206,Ju=207,$u=208,Ku=209,ju=210,Qu=211,ef=212,tf=213,nf=214,Ra=0,Ia=1,Pa=2,vr=3,La=4,Da=5,Ua=6,Na=7,kc=0,rf=1,sf=2,Pi=0,of=1,af=2,lf=3,cf=4,hf=5,uf=6,ff=7;var zc=300,Mr=301,Sr=302,Fa=303,Oa=304,eo=306,oa=1e3,Yi=1001,aa=1002,Nn=1003,df=1004;var to=1005;var Jn=1006,Ba=1007;var tr=1008;var oi=1009,Vc=1010,Hc=1011,us=1012,ka=1013,nr=1014,ai=1015,fs=1016,za=1017,Va=1018,ds=1020,Gc=35902,Wc=35899,Xc=1021,qc=1022,Bn=1023,es=1026,ps=1027,Yc=1028,Ha=1029,Zc=1030,Ga=1031;var Wa=1033,no=33776,io=33777,ro=33778,so=33779,Xa=35840,qa=35841,Ya=35842,Za=35843,Ja=36196,$a=37492,Ka=37496,ja=37808,Qa=37809,el=37810,tl=37811,nl=37812,il=37813,rl=37814,sl=37815,ol=37816,al=37817,ll=37818,cl=37819,hl=37820,ul=37821,fl=36492,dl=36494,pl=36495,ml=36283,gl=36284,vl=36285,xl=36286;var Us=2300,la=2301,ra=2302,Ac=2400,Cc=2401,Rc=2402;var pf=3200,mf=3201;var gf=0,vf=1,Li="",Ft="srgb",xr="srgb-linear",Ns="linear",ft="srgb";var mr=7680;var Ic=519,xf=512,yf=513,_f=514,Jc=515,Mf=516,Sf=517,bf=518,wf=519,Pc=35044;var $c="300 es",Yn=2e3,Fs=2001;var Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],du=1234567,Kr=Math.PI/180,ts=180/Math.PI;function ms(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function Kc(n,e){return(n%e+e)%e}function am(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function lm(n,e,t){return n!==e?(t-n)/(e-n):0}function Ds(n,e,t){return(1-t)*n+t*e}function cm(n,e,t,i){return Ds(n,e,1-Math.exp(-t*i))}function hm(n,e=1){return e-Math.abs(Kc(n,e*2)-e)}function um(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function fm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function dm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function pm(n,e){return n+Math.random()*(e-n)}function mm(n){return n*(.5-Math.random())}function gm(n){n!==void 0&&(du=n);let e=du+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vm(n){return n*Kr}function xm(n){return n*ts}function ym(n){return(n&n-1)===0&&n!==0}function _m(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Mm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Sm(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),h=s((e+i)/2),u=o((e+i)/2),f=s((e-i)/2),d=o((e-i)/2),m=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*u,c*f,c*d,a*h);break;case"YZY":n.set(c*d,a*u,c*f,a*h);break;case"ZXZ":n.set(c*f,c*d,a*u,a*h);break;case"XZX":n.set(a*u,c*g,c*m,a*h);break;case"YXY":n.set(c*m,a*u,c*g,a*h);break;case"ZYZ":n.set(c*g,c*m,a*u,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function $r(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function an(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Xt={DEG2RAD:Kr,RAD2DEG:ts,generateUUID:ms,clamp:et,euclideanModulo:Kc,mapLinear:am,inverseLerp:lm,lerp:Ds,damp:cm,pingpong:hm,smoothstep:um,smootherstep:fm,randInt:dm,randFloat:pm,randFloatSpread:mm,seededRandom:gm,degToRad:vm,radToDeg:xm,isPowerOfTwo:ym,ceilPowerOfTwo:_m,floorPowerOfTwo:Mm,setQuaternionFromProperEuler:Sm,normalize:an,denormalize:$r},at=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],h=i[r+1],u=i[r+2],f=i[r+3],d=s[o+0],m=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=h,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=v;return}if(f!==v||c!==d||h!==m||u!==g){let p=1-a,l=c*d+h*m+u*g+f*v,x=l>=0?1:-1,S=1-l*l;if(S>Number.EPSILON){let M=Math.sqrt(S),y=Math.atan2(M,l*x);p=Math.sin(p*y)/M,a=Math.sin(a*y)/M}let _=a*x;if(c=c*p+d*_,h=h*p+m*_,u=u*p+g*_,f=f*p+v*_,p===1-a){let M=1/Math.sqrt(c*c+h*h+u*u+f*f);c*=M,h*=M,u*=M,f*=M}}e[t]=c,e[t+1]=h,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],h=i[r+2],u=i[r+3],f=s[o],d=s[o+1],m=s[o+2],g=s[o+3];return e[t]=a*g+u*f+c*m-h*d,e[t+1]=c*g+u*d+h*f-a*m,e[t+2]=h*g+u*m+a*d-c*f,e[t+3]=u*g-a*f-c*d-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,h=a(i/2),u=a(r/2),f=a(s/2),d=c(i/2),m=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*u*f+h*m*g,this._y=h*m*f-d*u*g,this._z=h*u*g+d*m*f,this._w=h*u*f-d*m*g;break;case"YXZ":this._x=d*u*f+h*m*g,this._y=h*m*f-d*u*g,this._z=h*u*g-d*m*f,this._w=h*u*f+d*m*g;break;case"ZXY":this._x=d*u*f-h*m*g,this._y=h*m*f+d*u*g,this._z=h*u*g+d*m*f,this._w=h*u*f-d*m*g;break;case"ZYX":this._x=d*u*f-h*m*g,this._y=h*m*f+d*u*g,this._z=h*u*g-d*m*f,this._w=h*u*f+d*m*g;break;case"YZX":this._x=d*u*f+h*m*g,this._y=h*m*f+d*u*g,this._z=h*u*g-d*m*f,this._w=h*u*f-d*m*g;break;case"XZY":this._x=d*u*f-h*m*g,this._y=h*m*f-d*u*g,this._z=h*u*g+d*m*f,this._w=h*u*f+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],h=t[2],u=t[6],f=t[10],d=i+a+f;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-c)*m,this._y=(s-h)*m,this._z=(o-r)*m}else if(i>a&&i>f){let m=2*Math.sqrt(1+i-a-f);this._w=(u-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+h)/m}else if(a>f){let m=2*Math.sqrt(1+a-i-f);this._w=(s-h)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+f-i-a);this._w=(o-r)/m,this._x=(s+h)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,h=t._z,u=t._w;return this._x=i*u+o*a+r*h-s*c,this._y=r*u+o*c+s*a-i*h,this._z=s*u+o*h+i*c-r*a,this._w=o*u-i*a-r*c-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let h=Math.sqrt(c),u=Math.atan2(h,a),f=Math.sin((1-t)*u)/h,d=Math.sin(t*u)/h;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,h=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+c*h+o*f-a*u,this.y=i+c*u+a*h-s*f,this.z=r+c*f+s*u-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ic.copy(this).projectOnVector(e),this.sub(ic)}reflect(e){return this.sub(ic.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ic=new O,pu=new pn,$e=class n{constructor(e,t,i,r,s,o,a,c,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,h)}set(e,t,i,r,s,o,a,c,h){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],h=i[1],u=i[4],f=i[7],d=i[2],m=i[5],g=i[8],v=r[0],p=r[3],l=r[6],x=r[1],S=r[4],_=r[7],M=r[2],y=r[5],w=r[8];return s[0]=o*v+a*x+c*M,s[3]=o*p+a*S+c*y,s[6]=o*l+a*_+c*w,s[1]=h*v+u*x+f*M,s[4]=h*p+u*S+f*y,s[7]=h*l+u*_+f*w,s[2]=d*v+m*x+g*M,s[5]=d*p+m*S+g*y,s[8]=d*l+m*_+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],h=e[7],u=e[8];return t*o*u-t*a*h-i*s*u+i*a*c+r*s*h-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],h=e[7],u=e[8],f=u*o-a*h,d=a*c-u*s,m=h*s-o*c,g=t*f+i*d+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=f*v,e[1]=(r*h-u*i)*v,e[2]=(a*i-r*o)*v,e[3]=d*v,e[4]=(u*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=m*v,e[7]=(i*c-h*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),h=Math.sin(s);return this.set(i*c,i*h,-i*(c*o+h*a)+o+e,-r*h,r*c,-r*(-h*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(rc.makeScale(e,t)),this}rotate(e){return this.premultiply(rc.makeRotation(-e)),this}translate(e,t){return this.premultiply(rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rc=new $e;function jc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Os(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Tf(){let n=Os("canvas");return n.style.display="block",n}var mu={};function ns(n){n in mu||(mu[n]=!0,console.warn(n))}function Ef(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var gu=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vu=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bm(){let n={enabled:!0,workingColorSpace:xr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ft&&(r.r=Ai(r.r),r.g=Ai(r.g),r.b=Ai(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ft&&(r.r=jr(r.r),r.g=jr(r.g),r.b=jr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Li?Ns:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ns("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ns("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xr]:{primaries:e,whitePoint:i,transfer:Ns,toXYZ:gu,fromXYZ:vu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:i,transfer:ft,toXYZ:gu,fromXYZ:vu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),n}var it=bm();function Ai(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function jr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Br,ca=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Br===void 0&&(Br=Os("canvas")),Br.width=e.width,Br.height=e.height;let r=Br.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Br}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Os("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ai(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ai(t[i]/255)*255):t[i]=Ai(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wm=0,is=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=ms(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(sc(r[o].image)):s.push(sc(r[o]))}else s=sc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function sc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ca.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tm=0,oc=new O,Ot=class n extends Ci{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Yi,r=Yi,s=Jn,o=tr,a=Bn,c=oi,h=n.DEFAULT_ANISOTROPY,u=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=ms(),this.name="",this.source=new is(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(oc).x}get height(){return this.source.getSize(oc).y}get depth(){return this.source.getSize(oc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oa:e.x=e.x-Math.floor(e.x);break;case Yi:e.x=e.x<0?0:1;break;case aa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oa:e.y=e.y-Math.floor(e.y);break;case Yi:e.y=e.y<0?0:1;break;case aa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=zc;Ot.DEFAULT_ANISOTROPY=1;var St=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,h=c[0],u=c[4],f=c[8],d=c[1],m=c[5],g=c[9],v=c[2],p=c[6],l=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+v)<.1&&Math.abs(g+p)<.1&&Math.abs(h+m+l-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(h+1)/2,_=(m+1)/2,M=(l+1)/2,y=(u+d)/4,w=(f+v)/4,T=(g+p)/4;return S>_&&S>M?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=y/i,s=w/i):_>M?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=y/r,s=T/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=w/s,r=T/s),this.set(i,r,s,t),this}let x=Math.sqrt((p-g)*(p-g)+(f-v)*(f-v)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(f-v)/x,this.z=(d-u)/x,this.w=Math.acos((h+m+l-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ha=class extends Ci{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Ot(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Jn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new is(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends ha{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Bs=class extends Ot{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ua=class extends Ot{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Wn):Wn.fromBufferAttribute(s,o),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Uo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Uo.copy(i.boundingBox)),Uo.applyMatrix4(e.matrixWorld),this.union(Uo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cs),No.subVectors(this.max,Cs),kr.subVectors(e.a,Cs),zr.subVectors(e.b,Cs),Vr.subVectors(e.c,Cs),Vi.subVectors(zr,kr),Hi.subVectors(Vr,zr),ur.subVectors(kr,Vr);let t=[0,-Vi.z,Vi.y,0,-Hi.z,Hi.y,0,-ur.z,ur.y,Vi.z,0,-Vi.x,Hi.z,0,-Hi.x,ur.z,0,-ur.x,-Vi.y,Vi.x,0,-Hi.y,Hi.x,0,-ur.y,ur.x,0];return!ac(t,kr,zr,Vr,No)||(t=[1,0,0,0,1,0,0,0,1],!ac(t,kr,zr,Vr,No))?!1:(Fo.crossVectors(Vi,Hi),t=[Fo.x,Fo.y,Fo.z],ac(t,kr,zr,Vr,No))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new O,new O,new O,new O,new O,new O,new O,new O],Wn=new O,Uo=new Tn,kr=new O,zr=new O,Vr=new O,Vi=new O,Hi=new O,ur=new O,Cs=new O,No=new O,Fo=new O,fr=new O;function ac(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){fr.fromArray(n,s);let a=r.x*Math.abs(fr.x)+r.y*Math.abs(fr.y)+r.z*Math.abs(fr.z),c=e.dot(fr),h=t.dot(fr),u=i.dot(fr);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>a)return!1}return!0}var Em=new Tn,Rs=new O,lc=new O,Ri=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Em.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rs.subVectors(e,this.center);let t=Rs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Rs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rs.copy(e.center).add(lc)),this.expandByPoint(Rs.copy(e.center).sub(lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Mi=new O,cc=new O,Oo=new O,Gi=new O,hc=new O,Bo=new O,uc=new O,rs=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){cc.copy(e).add(t).multiplyScalar(.5),Oo.copy(t).sub(e).normalize(),Gi.copy(this.origin).sub(cc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Oo),a=Gi.dot(this.direction),c=-Gi.dot(Oo),h=Gi.lengthSq(),u=Math.abs(1-o*o),f,d,m,g;if(u>0)if(f=o*c-a,d=o*a-c,g=s*u,f>=0)if(d>=-g)if(d<=g){let v=1/u;f*=v,d*=v,m=f*(f+o*d+2*a)+d*(o*f+d+2*c)+h}else d=s,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+h;else d=-s,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+h;else d<=-g?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-c),s),m=-f*f+d*(d+2*c)+h):d<=g?(f=0,d=Math.min(Math.max(-s,-c),s),m=d*(d+2*c)+h):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-c),s),m=-f*f+d*(d+2*c)+h);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(cc).addScaledVector(Oo,d),m}intersectSphere(e,t){Mi.subVectors(e.center,this.origin);let i=Mi.dot(this.direction),r=Mi.dot(Mi)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,h=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return h>=0?(i=(e.min.x-d.x)*h,r=(e.max.x-d.x)*h):(i=(e.max.x-d.x)*h,r=(e.min.x-d.x)*h),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,i,r,s){hc.subVectors(t,e),Bo.subVectors(i,e),uc.crossVectors(hc,Bo);let o=this.direction.dot(uc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gi.subVectors(this.origin,e);let c=a*this.direction.dot(Bo.crossVectors(Gi,Bo));if(c<0)return null;let h=a*this.direction.dot(hc.cross(Gi));if(h<0||c+h>o)return null;let u=-a*Gi.dot(uc);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nt=class n{constructor(e,t,i,r,s,o,a,c,h,u,f,d,m,g,v,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,h,u,f,d,m,g,v,p)}set(e,t,i,r,s,o,a,c,h,u,f,d,m,g,v,p){let l=this.elements;return l[0]=e,l[4]=t,l[8]=i,l[12]=r,l[1]=s,l[5]=o,l[9]=a,l[13]=c,l[2]=h,l[6]=u,l[10]=f,l[14]=d,l[3]=m,l[7]=g,l[11]=v,l[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Hr.setFromMatrixColumn(e,0).length(),s=1/Hr.setFromMatrixColumn(e,1).length(),o=1/Hr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),h=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=o*u,m=o*f,g=a*u,v=a*f;t[0]=c*u,t[4]=-c*f,t[8]=h,t[1]=m+g*h,t[5]=d-v*h,t[9]=-a*c,t[2]=v-d*h,t[6]=g+m*h,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,m=c*f,g=h*u,v=h*f;t[0]=d+v*a,t[4]=g*a-m,t[8]=o*h,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=m*a-g,t[6]=v+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,m=c*f,g=h*u,v=h*f;t[0]=d-v*a,t[4]=-o*f,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*h,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,m=o*f,g=a*u,v=a*f;t[0]=c*u,t[4]=g*h-m,t[8]=d*h+v,t[1]=c*f,t[5]=v*h+d,t[9]=m*h-g,t[2]=-h,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,m=o*h,g=a*c,v=a*h;t[0]=c*u,t[4]=v-d*f,t[8]=g*f+m,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-h*u,t[6]=m*f+g,t[10]=d-v*f}else if(e.order==="XZY"){let d=o*c,m=o*h,g=a*c,v=a*h;t[0]=c*u,t[4]=-f,t[8]=h*u,t[1]=d*f+v,t[5]=o*u,t[9]=m*f-g,t[2]=g*f-m,t[6]=a*u,t[10]=v*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Am,e,Cm)}lookAt(e,t,i){let r=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Wi.crossVectors(i,Sn),Wi.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Wi.crossVectors(i,Sn)),Wi.normalize(),ko.crossVectors(Sn,Wi),r[0]=Wi.x,r[4]=ko.x,r[8]=Sn.x,r[1]=Wi.y,r[5]=ko.y,r[9]=Sn.y,r[2]=Wi.z,r[6]=ko.z,r[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],h=i[12],u=i[1],f=i[5],d=i[9],m=i[13],g=i[2],v=i[6],p=i[10],l=i[14],x=i[3],S=i[7],_=i[11],M=i[15],y=r[0],w=r[4],T=r[8],b=r[12],E=r[1],R=r[5],I=r[9],D=r[13],N=r[2],z=r[6],k=r[10],Z=r[14],W=r[3],ee=r[7],te=r[11],V=r[15];return s[0]=o*y+a*E+c*N+h*W,s[4]=o*w+a*R+c*z+h*ee,s[8]=o*T+a*I+c*k+h*te,s[12]=o*b+a*D+c*Z+h*V,s[1]=u*y+f*E+d*N+m*W,s[5]=u*w+f*R+d*z+m*ee,s[9]=u*T+f*I+d*k+m*te,s[13]=u*b+f*D+d*Z+m*V,s[2]=g*y+v*E+p*N+l*W,s[6]=g*w+v*R+p*z+l*ee,s[10]=g*T+v*I+p*k+l*te,s[14]=g*b+v*D+p*Z+l*V,s[3]=x*y+S*E+_*N+M*W,s[7]=x*w+S*R+_*z+M*ee,s[11]=x*T+S*I+_*k+M*te,s[15]=x*b+S*D+_*Z+M*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],h=e[13],u=e[2],f=e[6],d=e[10],m=e[14],g=e[3],v=e[7],p=e[11],l=e[15];return g*(+s*c*f-r*h*f-s*a*d+i*h*d+r*a*m-i*c*m)+v*(+t*c*m-t*h*d+s*o*d-r*o*m+r*h*u-s*c*u)+p*(+t*h*f-t*a*m-s*o*f+i*o*m+s*a*u-i*h*u)+l*(-r*a*u-t*c*f+t*a*d+r*o*f-i*o*d+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],h=e[7],u=e[8],f=e[9],d=e[10],m=e[11],g=e[12],v=e[13],p=e[14],l=e[15],x=f*p*h-v*d*h+v*c*m-a*p*m-f*c*l+a*d*l,S=g*d*h-u*p*h-g*c*m+o*p*m+u*c*l-o*d*l,_=u*v*h-g*f*h+g*a*m-o*v*m-u*a*l+o*f*l,M=g*f*c-u*v*c-g*a*d+o*v*d+u*a*p-o*f*p,y=t*x+i*S+r*_+s*M;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/y;return e[0]=x*w,e[1]=(v*d*s-f*p*s-v*r*m+i*p*m+f*r*l-i*d*l)*w,e[2]=(a*p*s-v*c*s+v*r*h-i*p*h-a*r*l+i*c*l)*w,e[3]=(f*c*s-a*d*s-f*r*h+i*d*h+a*r*m-i*c*m)*w,e[4]=S*w,e[5]=(u*p*s-g*d*s+g*r*m-t*p*m-u*r*l+t*d*l)*w,e[6]=(g*c*s-o*p*s-g*r*h+t*p*h+o*r*l-t*c*l)*w,e[7]=(o*d*s-u*c*s+u*r*h-t*d*h-o*r*m+t*c*m)*w,e[8]=_*w,e[9]=(g*f*s-u*v*s-g*i*m+t*v*m+u*i*l-t*f*l)*w,e[10]=(o*v*s-g*a*s+g*i*h-t*v*h-o*i*l+t*a*l)*w,e[11]=(u*a*s-o*f*s-u*i*h+t*f*h+o*i*m-t*a*m)*w,e[12]=M*w,e[13]=(u*v*r-g*f*r+g*i*d-t*v*d-u*i*p+t*f*p)*w,e[14]=(g*a*r-o*v*r-g*i*c+t*v*c+o*i*p-t*a*p)*w,e[15]=(o*f*r-u*a*r+u*i*c-t*f*c-o*i*d+t*a*d)*w,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,h=s*o,u=s*a;return this.set(h*o+i,h*a-r*c,h*c+r*a,0,h*a+r*c,u*a+i,u*c-r*o,0,h*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,h=s+s,u=o+o,f=a+a,d=s*h,m=s*u,g=s*f,v=o*u,p=o*f,l=a*f,x=c*h,S=c*u,_=c*f,M=i.x,y=i.y,w=i.z;return r[0]=(1-(v+l))*M,r[1]=(m+_)*M,r[2]=(g-S)*M,r[3]=0,r[4]=(m-_)*y,r[5]=(1-(d+l))*y,r[6]=(p+x)*y,r[7]=0,r[8]=(g+S)*w,r[9]=(p-x)*w,r[10]=(1-(d+v))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Hr.set(r[0],r[1],r[2]).length(),o=Hr.set(r[4],r[5],r[6]).length(),a=Hr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Xn.copy(this);let h=1/s,u=1/o,f=1/a;return Xn.elements[0]*=h,Xn.elements[1]*=h,Xn.elements[2]*=h,Xn.elements[4]*=u,Xn.elements[5]*=u,Xn.elements[6]*=u,Xn.elements[8]*=f,Xn.elements[9]*=f,Xn.elements[10]*=f,t.setFromRotationMatrix(Xn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Yn,c=!1){let h=this.elements,u=2*s/(t-e),f=2*s/(i-r),d=(t+e)/(t-e),m=(i+r)/(i-r),g,v;if(c)g=s/(o-s),v=o*s/(o-s);else if(a===Yn)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Fs)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=u,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=f,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Yn,c=!1){let h=this.elements,u=2/(t-e),f=2/(i-r),d=-(t+e)/(t-e),m=-(i+r)/(i-r),g,v;if(c)g=1/(o-s),v=o/(o-s);else if(a===Yn)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===Fs)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=u,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=f,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=g,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Hr=new O,Xn=new nt,Am=new O(0,0,0),Cm=new O(1,1,1),Wi=new O,ko=new O,Sn=new O,xu=new nt,yu=new pn,On=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],h=r[5],u=r[9],f=r[2],d=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return xu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yu.setFromEuler(this),this.setFromQuaternion(yu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var ss=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rm=0,_u=new O,Gr=new pn,Si=new nt,zo=new O,Is=new O,Im=new O,Pm=new pn,Mu=new O(1,0,0),Su=new O(0,1,0),bu=new O(0,0,1),wu={type:"added"},Lm={type:"removed"},Wr={type:"childadded",child:null},fc={type:"childremoved",child:null},mn=class n extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new On,i=new pn,r=new O(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new nt},normalMatrix:{value:new $e}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.multiply(Gr),this}rotateOnWorldAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.premultiply(Gr),this}rotateX(e){return this.rotateOnAxis(Mu,e)}rotateY(e){return this.rotateOnAxis(Su,e)}rotateZ(e){return this.rotateOnAxis(bu,e)}translateOnAxis(e,t){return _u.copy(e).applyQuaternion(this.quaternion),this.position.add(_u.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mu,e)}translateY(e){return this.translateOnAxis(Su,e)}translateZ(e){return this.translateOnAxis(bu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?zo.copy(e):zo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Is,zo,this.up):Si.lookAt(zo,Is,this.up),this.quaternion.setFromRotationMatrix(Si),r&&(Si.extractRotation(r.matrixWorld),Gr.setFromRotationMatrix(Si),this.quaternion.premultiply(Gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wu),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lm),fc.child=e,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wu),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,e,Im),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,Pm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let f=c[h];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),h=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let h in a){let u=a[h];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};mn.DEFAULT_UP=new O(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qn=new O,bi=new O,dc=new O,wi=new O,Xr=new O,qr=new O,Tu=new O,pc=new O,mc=new O,gc=new O,vc=new St,xc=new St,yc=new St,Ti=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),qn.subVectors(e,t),r.cross(qn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){qn.subVectors(r,t),bi.subVectors(i,t),dc.subVectors(e,t);let o=qn.dot(qn),a=qn.dot(bi),c=qn.dot(dc),h=bi.dot(bi),u=bi.dot(dc),f=o*h-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,m=(h*c-a*u)*d,g=(o*u-a*c)*d;return s.set(1-m-g,g,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,wi.x),c.addScaledVector(o,wi.y),c.addScaledVector(a,wi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return vc.setScalar(0),xc.setScalar(0),yc.setScalar(0),vc.fromBufferAttribute(e,t),xc.fromBufferAttribute(e,i),yc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(vc,s.x),o.addScaledVector(xc,s.y),o.addScaledVector(yc,s.z),o}static isFrontFacing(e,t,i,r){return qn.subVectors(i,t),bi.subVectors(e,t),qn.cross(bi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),qn.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Xr.subVectors(r,i),qr.subVectors(s,i),pc.subVectors(e,i);let c=Xr.dot(pc),h=qr.dot(pc);if(c<=0&&h<=0)return t.copy(i);mc.subVectors(e,r);let u=Xr.dot(mc),f=qr.dot(mc);if(u>=0&&f<=u)return t.copy(r);let d=c*f-u*h;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Xr,o);gc.subVectors(e,s);let m=Xr.dot(gc),g=qr.dot(gc);if(g>=0&&m<=g)return t.copy(s);let v=m*h-c*g;if(v<=0&&h>=0&&g<=0)return a=h/(h-g),t.copy(i).addScaledVector(qr,a);let p=u*g-m*f;if(p<=0&&f-u>=0&&m-g>=0)return Tu.subVectors(s,r),a=(f-u)/(f-u+(m-g)),t.copy(r).addScaledVector(Tu,a);let l=1/(p+v+d);return o=v*l,a=d*l,t.copy(i).addScaledVector(Xr,o).addScaledVector(qr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Vo={h:0,s:0,l:0};function _c(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ve=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=it.workingColorSpace){if(e=Kc(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=_c(o,s,e+1/3),this.g=_c(o,s,e),this.b=_c(o,s,e-1/3)}return it.colorSpaceToWorking(this,r),this}setStyle(e,t=Ft){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let i=Af[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=jr(e.r),this.g=jr(e.g),this.b=jr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return it.workingToColorSpace(nn.copy(this),e),Math.round(et(nn.r*255,0,255))*65536+Math.round(et(nn.g*255,0,255))*256+Math.round(et(nn.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(nn.copy(this),t);let i=nn.r,r=nn.g,s=nn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,h,u=(a+o)/2;if(a===o)c=0,h=0;else{let f=o-a;switch(h=u<=.5?f/(o+a):f/(2-o-a),o){case i:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-i)/f+2;break;case s:c=(i-r)/f+4;break}c/=6}return e.h=c,e.s=h,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=Ft){it.workingToColorSpace(nn.copy(this),e);let t=nn.r,i=nn.g,r=nn.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Xi),this.setHSL(Xi.h+e,Xi.s+t,Xi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Xi),e.getHSL(Vo);let i=Ds(Xi.h,Vo.h,t),r=Ds(Xi.s,Vo.s,t),s=Ds(Xi.l,Vo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Ve;Ve.NAMES=Af;var Dm=0,Ji=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=gr,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sa,this.blendDst=Qr,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ic,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mr,this.stencilZFail=mr,this.stencilZPass=mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==gr&&(i.blending=this.blending),this.side!==Zn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==sa&&(i.blendSrc=this.blendSrc),this.blendDst!==Qr&&(i.blendDst=this.blendDst),this.blendEquation!==Zi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==vr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ic&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==mr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==mr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},$i=class extends Ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Nt=new O,Ho=new at,Um=0,Mt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Um++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Pc,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ho.fromBufferAttribute(this,t),Ho.applyMatrix3(e),this.setXY(t,Ho.x,Ho.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=$r(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=an(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$r(t,this.array)),t}setX(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$r(t,this.array)),t}setY(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$r(t,this.array)),t}setZ(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$r(t,this.array)),t}setW(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),i=an(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),i=an(i,this.array),r=an(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),i=an(i,this.array),r=an(r,this.array),s=an(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pc&&(e.usage=this.usage),e}};var ks=class extends Mt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var zs=class extends Mt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ut=class extends Mt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Nm=0,Un=new nt,Mc=new mn,Yr=new O,bn=new Tn,Ps=new Tn,Gt=new O,bt=class n extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jc(e)?zs:ks)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new $e().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,i){return Un.makeTranslation(e,t,i),this.applyMatrix4(Un),this}scale(e,t,i){return Un.makeScale(e,t,i),this.applyMatrix4(Un),this}lookAt(e){return Mc.lookAt(e),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yr).negate(),this.translate(Yr.x,Yr.y,Yr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ut(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];bn.setFromBufferAttribute(s),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ps.setFromBufferAttribute(a),this.morphTargetsRelative?(Gt.addVectors(bn.min,Ps.min),bn.expandByPoint(Gt),Gt.addVectors(bn.max,Ps.max),bn.expandByPoint(Gt)):(bn.expandByPoint(Ps.min),bn.expandByPoint(Ps.max))}bn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Gt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Gt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)Gt.fromBufferAttribute(a,h),c&&(Yr.fromBufferAttribute(e,h),Gt.add(Yr)),r=Math.max(r,i.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<i.count;T++)a[T]=new O,c[T]=new O;let h=new O,u=new O,f=new O,d=new at,m=new at,g=new at,v=new O,p=new O;function l(T,b,E){h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,b),f.fromBufferAttribute(i,E),d.fromBufferAttribute(s,T),m.fromBufferAttribute(s,b),g.fromBufferAttribute(s,E),u.sub(h),f.sub(h),m.sub(d),g.sub(d);let R=1/(m.x*g.y-g.x*m.y);isFinite(R)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(R),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(R),a[T].add(v),a[b].add(v),a[E].add(v),c[T].add(p),c[b].add(p),c[E].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let T=0,b=x.length;T<b;++T){let E=x[T],R=E.start,I=E.count;for(let D=R,N=R+I;D<N;D+=3)l(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let S=new O,_=new O,M=new O,y=new O;function w(T){M.fromBufferAttribute(r,T),y.copy(M);let b=a[T];S.copy(b),S.sub(M.multiplyScalar(M.dot(b))).normalize(),_.crossVectors(y,b);let R=_.dot(c[T])<0?-1:1;o.setXYZW(T,S.x,S.y,S.z,R)}for(let T=0,b=x.length;T<b;++T){let E=x[T],R=E.start,I=E.count;for(let D=R,N=R+I;D<N;D+=3)w(e.getX(D+0)),w(e.getX(D+1)),w(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Mt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let r=new O,s=new O,o=new O,a=new O,c=new O,h=new O,u=new O,f=new O;if(e)for(let d=0,m=e.count;d<m;d+=3){let g=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),h.fromBufferAttribute(i,p),a.add(u),c.add(u),h.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,h.x,h.y,h.z)}else for(let d=0,m=t.count;d<m;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(a,c){let h=a.array,u=a.itemSize,f=a.normalized,d=new h.constructor(c.length*u),m=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?m=c[v]*a.data.stride+a.offset:m=c[v]*u;for(let l=0;l<u;l++)d[g++]=h[m++]}return new Mt(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],h=e(c,i);t.setAttribute(a,h)}let s=this.morphAttributes;for(let a in s){let c=[],h=s[a];for(let u=0,f=h.length;u<f;u++){let d=h[u],m=e(d,i);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let h=i[c];e.data.attributes[c]=h.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let f=0,d=h.length;f<d;f++){let m=h[f];u.push(m.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let h in r){let u=r[h];this.setAttribute(h,u.clone(t))}let s=e.morphAttributes;for(let h in s){let u=[],f=s[h];for(let d=0,m=f.length;d<m;d++)u.push(f[d].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,u=o.length;h<u;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Eu=new nt,dr=new rs,Go=new Ri,Au=new O,Wo=new O,Xo=new O,qo=new O,Sc=new O,Yo=new O,Cu=new O,Zo=new O,wt=class extends mn{constructor(e=new bt,t=new $i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Yo.set(0,0,0);for(let c=0,h=s.length;c<h;c++){let u=a[c],f=s[c];u!==0&&(Sc.fromBufferAttribute(f,e),o?Yo.addScaledVector(Sc,u):Yo.addScaledVector(Sc.sub(t),u))}t.add(Yo)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Go.copy(i.boundingSphere),Go.applyMatrix4(s),dr.copy(e.ray).recast(e.near),!(Go.containsPoint(dr.origin)===!1&&(dr.intersectSphere(Go,Au)===null||dr.origin.distanceToSquared(Au)>(e.far-e.near)**2))&&(Eu.copy(s).invert(),dr.copy(e.ray).applyMatrix4(Eu),!(i.boundingBox!==null&&dr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,dr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,h=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let p=d[g],l=o[p.materialIndex],x=Math.max(p.start,m.start),S=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let _=x,M=S;_<M;_+=3){let y=a.getX(_),w=a.getX(_+1),T=a.getX(_+2);r=Jo(this,l,e,i,h,u,f,y,w,T),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let p=g,l=v;p<l;p+=3){let x=a.getX(p),S=a.getX(p+1),_=a.getX(p+2);r=Jo(this,o,e,i,h,u,f,x,S,_),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let p=d[g],l=o[p.materialIndex],x=Math.max(p.start,m.start),S=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let _=x,M=S;_<M;_+=3){let y=_,w=_+1,T=_+2;r=Jo(this,l,e,i,h,u,f,y,w,T),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let p=g,l=v;p<l;p+=3){let x=p,S=p+1,_=p+2;r=Jo(this,o,e,i,h,u,f,x,S,_),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function Fm(n,e,t,i,r,s,o,a){let c;if(e.side===ln?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Zn,a),c===null)return null;Zo.copy(a),Zo.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(Zo);return h<t.near||h>t.far?null:{distance:h,point:Zo.clone(),object:n}}function Jo(n,e,t,i,r,s,o,a,c,h){n.getVertexPosition(a,Wo),n.getVertexPosition(c,Xo),n.getVertexPosition(h,qo);let u=Fm(n,e,t,i,Wo,Xo,qo,Cu);if(u){let f=new O;Ti.getBarycoord(Cu,Wo,Xo,qo,f),r&&(u.uv=Ti.getInterpolatedAttribute(r,a,c,h,f,new at)),s&&(u.uv1=Ti.getInterpolatedAttribute(s,a,c,h,f,new at)),o&&(u.normal=Ti.getInterpolatedAttribute(o,a,c,h,f,new O),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:h,normal:new O,materialIndex:0};Ti.getNormal(Wo,Xo,qo,d.normal),u.face=d,u.barycoord=f}return u}var Ki=class n extends bt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],h=[],u=[],f=[],d=0,m=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(f,2));function g(v,p,l,x,S,_,M,y,w,T,b){let E=_/w,R=M/T,I=_/2,D=M/2,N=y/2,z=w+1,k=T+1,Z=0,W=0,ee=new O;for(let te=0;te<k;te++){let V=te*R-D;for(let Q=0;Q<z;Q++){let ce=Q*E-I;ee[v]=ce*x,ee[p]=V*S,ee[l]=N,h.push(ee.x,ee.y,ee.z),ee[v]=0,ee[p]=0,ee[l]=y>0?1:-1,u.push(ee.x,ee.y,ee.z),f.push(Q/w),f.push(1-te/T),Z+=1}}for(let te=0;te<T;te++)for(let V=0;V<w;V++){let Q=d+V+z*te,ce=d+V+z*(te+1),he=d+(V+1)+z*(te+1),fe=d+(V+1)+z*te;c.push(Q,ce,fe),c.push(ce,he,fe),W+=6}a.addGroup(m,W,b),m+=W,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function br(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function rn(n){let e={};for(let t=0;t<n.length;t++){let i=br(n[t]);for(let r in i)e[r]=i[r]}return e}function Om(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Qc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var Cf={clone:br,merge:rn},Bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jt=class extends Ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bm,this.fragmentShader=km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=br(e.uniforms),this.uniformsGroups=Om(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Vs=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qi=new O,Ru=new at,Iu=new at,Zt=class extends Vs{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Kr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ts*2*Math.atan(Math.tan(Kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,Ru,Iu),t.subVectors(Iu,Ru)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Kr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/h,r*=o.width/c,i*=o.height/h}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zr=-90,Jr=1,fa=class extends mn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Zt(Zr,Jr,e,t);r.layers=this.layers,this.add(r);let s=new Zt(Zr,Jr,e,t);s.layers=this.layers,this.add(s);let o=new Zt(Zr,Jr,e,t);o.layers=this.layers,this.add(o);let a=new Zt(Zr,Jr,e,t);a.layers=this.layers,this.add(a);let c=new Zt(Zr,Jr,e,t);c.layers=this.layers,this.add(c);let h=new Zt(Zr,Jr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let h of t)this.remove(h);if(e===Yn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Fs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,h,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,h),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,d,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Hs=class extends Ot{constructor(e=[],t=Mr,i,r,s,o,a,c,h,u){super(e,t,i,r,s,o,a,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},da=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Hs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ki(5,5,5),s=new Jt({name:"CubemapFromEquirect",uniforms:br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:Ii});s.uniforms.tEquirect.value=t;let o=new wt(r,s),a=t.minFilter;return t.minFilter===tr&&(t.minFilter=Jn),new fa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Ei=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},zm={type:"move"},os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),l=this._getHandJoint(h,v);p!==null&&(l.matrix.fromArray(p.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,l.jointRadius=p.radius),l.visible=p!==null}let u=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],d=u.position.distanceTo(f.position),m=.02,g=.005;h.inputState.pinching&&d>m+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=m-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zm)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ei;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Gs=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ve(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var $n=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var bc=new O,Vm=new O,Hm=new $e,wn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=bc.subVectors(i,t).cross(Vm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(bc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Hm.getNormalMatrix(e),r=this.coplanarPoint(bc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},pr=new Ri,Gm=new at(.5,.5),$o=new O,Ws=class{constructor(e=new wn,t=new wn,i=new wn,r=new wn,s=new wn,o=new wn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Yn,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],h=s[3],u=s[4],f=s[5],d=s[6],m=s[7],g=s[8],v=s[9],p=s[10],l=s[11],x=s[12],S=s[13],_=s[14],M=s[15];if(r[0].setComponents(h-o,m-u,l-g,M-x).normalize(),r[1].setComponents(h+o,m+u,l+g,M+x).normalize(),r[2].setComponents(h+a,m+f,l+v,M+S).normalize(),r[3].setComponents(h-a,m-f,l-v,M-S).normalize(),i)r[4].setComponents(c,d,p,_).normalize(),r[5].setComponents(h-c,m-d,l-p,M-_).normalize();else if(r[4].setComponents(h-c,m-d,l-p,M-_).normalize(),t===Yn)r[5].setComponents(h+c,m+d,l+p,M+_).normalize();else if(t===Fs)r[5].setComponents(c,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(e){pr.center.set(0,0,0);let t=Gm.distanceTo(e.center);return pr.radius=.7071067811865476+t,pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if($o.x=r.normal.x>0?e.max.x:e.min.x,$o.y=r.normal.y>0?e.max.y:e.min.y,$o.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint($o)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ii=class extends Ji{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pa=new O,ma=new O,Pu=new nt,Ls=new rs,Ko=new Ri,wc=new O,Lu=new O,Xs=class extends mn{constructor(e=new bt,t=new ii){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)pa.fromBufferAttribute(t,r-1),ma.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=pa.distanceTo(ma);e.setAttribute("lineDistance",new ut(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ko.copy(i.boundingSphere),Ko.applyMatrix4(r),Ko.radius+=s,e.ray.intersectsSphere(Ko)===!1)return;Pu.copy(r).invert(),Ls.copy(e.ray).applyMatrix4(Pu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let m=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=m,p=g-1;v<p;v+=h){let l=u.getX(v),x=u.getX(v+1),S=jo(this,e,Ls,c,l,x,v);S&&t.push(S)}if(this.isLineLoop){let v=u.getX(g-1),p=u.getX(m),l=jo(this,e,Ls,c,v,p,g-1);l&&t.push(l)}}else{let m=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=m,p=g-1;v<p;v+=h){let l=jo(this,e,Ls,c,v,v+1,v);l&&t.push(l)}if(this.isLineLoop){let v=jo(this,e,Ls,c,g-1,m,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function jo(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(pa.fromBufferAttribute(a,r),ma.fromBufferAttribute(a,s),t.distanceSqToSegment(pa,ma,wc,Lu)>i)return;wc.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(wc);if(!(h<e.near||h>e.far))return{distance:h,point:Lu.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Du=new O,Uu=new O,ji=class extends Xs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Du.fromBufferAttribute(t,r),Uu.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Du.distanceTo(Uu);e.setAttribute("lineDistance",new ut(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var yr=class extends Ot{constructor(e,t,i=nr,r,s,o,a=Nn,c=Nn,h,u=es,f=1){if(u!==es&&u!==ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,r,s,o,a,c,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new is(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},qs=class extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var as=class n extends bt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let h=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],d=[],m=[],g=0,v=[],p=i/2,l=0;x(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new ut(f,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(m,2));function x(){let _=new O,M=new O,y=0,w=(t-e)/i;for(let T=0;T<=s;T++){let b=[],E=T/s,R=E*(t-e)+e;for(let I=0;I<=r;I++){let D=I/r,N=D*c+a,z=Math.sin(N),k=Math.cos(N);M.x=R*z,M.y=-E*i+p,M.z=R*k,f.push(M.x,M.y,M.z),_.set(z,w,k).normalize(),d.push(_.x,_.y,_.z),m.push(D,1-E),b.push(g++)}v.push(b)}for(let T=0;T<r;T++)for(let b=0;b<s;b++){let E=v[b][T],R=v[b+1][T],I=v[b+1][T+1],D=v[b][T+1];(e>0||b!==0)&&(u.push(E,R,D),y+=3),(t>0||b!==s-1)&&(u.push(R,I,D),y+=3)}h.addGroup(l,y,0),l+=y}function S(_){let M=g,y=new at,w=new O,T=0,b=_===!0?e:t,E=_===!0?1:-1;for(let I=1;I<=r;I++)f.push(0,p*E,0),d.push(0,E,0),m.push(.5,.5),g++;let R=g;for(let I=0;I<=r;I++){let N=I/r*c+a,z=Math.cos(N),k=Math.sin(N);w.x=b*k,w.y=p*E,w.z=b*z,f.push(w.x,w.y,w.z),d.push(0,E,0),y.x=z*.5+.5,y.y=k*.5*E+.5,m.push(y.x,y.y),g++}for(let I=0;I<r;I++){let D=M+I,N=R+I;_===!0?u.push(N,N+1,D):u.push(N+1,N,D),T+=3}h.addGroup(l,T,_===!0?1:2),l+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ls=class n extends as{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Qo=new O,ea=new O,Tc=new O,ta=new Ti,Ys=class extends bt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Kr*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,h=[0,0,0],u=["a","b","c"],f=new Array(3),d={},m=[];for(let g=0;g<c;g+=3){o?(h[0]=o.getX(g),h[1]=o.getX(g+1),h[2]=o.getX(g+2)):(h[0]=g,h[1]=g+1,h[2]=g+2);let{a:v,b:p,c:l}=ta;if(v.fromBufferAttribute(a,h[0]),p.fromBufferAttribute(a,h[1]),l.fromBufferAttribute(a,h[2]),ta.getNormal(Tc),f[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,f[1]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,f[2]=`${Math.round(l.x*r)},${Math.round(l.y*r)},${Math.round(l.z*r)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let x=0;x<3;x++){let S=(x+1)%3,_=f[x],M=f[S],y=ta[u[x]],w=ta[u[S]],T=`${_}_${M}`,b=`${M}_${_}`;b in d&&d[b]?(Tc.dot(d[b].normal)<=s&&(m.push(y.x,y.y,y.z),m.push(w.x,w.y,w.z)),d[b]=null):T in d||(d[T]={index0:h[x],index1:h[S],normal:Tc.clone()})}}for(let g in d)if(d[g]){let{index0:v,index1:p}=d[g];Qo.fromBufferAttribute(a,v),ea.fromBufferAttribute(a,p),m.push(Qo.x,Qo.y,Qo.z),m.push(ea.x,ea.y,ea.z)}this.setAttribute("position",new ut(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Kn=class n extends bt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),h=a+1,u=c+1,f=e/a,d=t/c,m=[],g=[],v=[],p=[];for(let l=0;l<u;l++){let x=l*d-o;for(let S=0;S<h;S++){let _=S*f-s;g.push(_,-x,0),v.push(0,0,1),p.push(S/a),p.push(1-l/c)}}for(let l=0;l<c;l++)for(let x=0;x<a;x++){let S=x+h*l,_=x+h*(l+1),M=x+1+h*(l+1),y=x+1+h*l;m.push(S,_,y),m.push(_,M,y)}this.setIndex(m),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(v,3)),this.setAttribute("uv",new ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var cs=class n extends bt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),h=0,u=[],f=new O,d=new O,m=[],g=[],v=[],p=[];for(let l=0;l<=i;l++){let x=[],S=l/i,_=0;l===0&&o===0?_=.5/t:l===i&&c===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let y=M/t;f.x=-e*Math.cos(r+y*s)*Math.sin(o+S*a),f.y=e*Math.cos(o+S*a),f.z=e*Math.sin(r+y*s)*Math.sin(o+S*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),p.push(y+_,1-S),x.push(h++)}u.push(x)}for(let l=0;l<i;l++)for(let x=0;x<t;x++){let S=u[l][x+1],_=u[l][x],M=u[l+1][x],y=u[l+1][x+1];(l!==0||o>0)&&m.push(S,_,y),(l!==i-1||c<Math.PI)&&m.push(_,M,y)}this.setIndex(m),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(v,3)),this.setAttribute("uv",new ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var hs=class extends Ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ga=class extends Ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function na(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Wm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var _r=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},va=class extends _r{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ac,endingEnd:Ac}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cc:s=e,a=2*t-i;break;case Rc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Cc:o=e,c=2*i-t;break;case Rc:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let h=(i-t)*.5,u=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(i-t)/(r-t),v=g*g,p=v*g,l=-d*p+2*d*v-d*g,x=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*g+1,S=(-1-m)*p+(1.5+m)*v+.5*g,_=m*p-m*v;for(let M=0;M!==a;++M)s[M]=l*o[u+M]+x*o[h+M]+S*o[c+M]+_*o[f+M];return s}},xa=class extends _r{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,u=(i-t)/(r-t),f=1-u;for(let d=0;d!==a;++d)s[d]=o[h+d]*f+o[c+d]*u;return s}},ya=class extends _r{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},En=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=na(t,this.TimeBufferType),this.values=na(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:na(e.times,Array),values:na(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new va(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Us:t=this.InterpolantFactoryMethodDiscrete;break;case la:t=this.InterpolantFactoryMethodLinear;break;case ra:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Us;case this.InterpolantFactoryMethodLinear:return la;case this.InterpolantFactoryMethodSmooth:return ra}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&Wm(r))for(let a=0,c=r.length;a!==c;++a){let h=r[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ra,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,h=e[a],u=e[a+1];if(h!==u&&(a!==1||h!==e[0]))if(r)c=!0;else{let f=a*i,d=f-i,m=f+i;for(let g=0;g!==i;++g){let v=t[f+g];if(v!==t[d+g]||v!==t[m+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*i,d=o*i;for(let m=0;m!==i;++m)t[d+m]=t[f+m]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,h=0;h!==i;++h)t[c+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=la;var Qi=class extends En{constructor(e,t,i){super(e,t,i)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Us;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends En{constructor(e,t,i,r){super(e,t,i,r)}};_a.prototype.ValueTypeName="color";var Ma=class extends En{constructor(e,t,i,r){super(e,t,i,r)}};Ma.prototype.ValueTypeName="number";var Sa=class extends _r{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),h=e*a;for(let u=h+a;h!==u;h+=4)pn.slerpFlat(s,0,o,h-a,o,h,c);return s}},Zs=class extends En{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Sa(this.times,this.values,this.getValueSize(),e)}};Zs.prototype.ValueTypeName="quaternion";Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends En{constructor(e,t,i){super(e,t,i)}};er.prototype.ValueTypeName="string";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=Us;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends En{constructor(e,t,i,r){super(e,t,i,r)}};ba.prototype.ValueTypeName="vector";var wa=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return h.push(u,f),this},this.removeHandler=function(u){let f=h.indexOf(u);return f!==-1&&h.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=h.length;f<d;f+=2){let m=h[f],g=h[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Rf=new wa,Ta=class{constructor(e){this.manager=e!==void 0?e:Rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ta.DEFAULT_MATERIAL_NAME="__DEFAULT";var ri=class extends Vs{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,o=s+h*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ea=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var eh="\\[\\]\\.:\\/",Xm=new RegExp("["+eh+"]","g"),th="[^"+eh+"]",qm="[^"+eh.replace("\\.","")+"]",Ym=/((?:WC+[\/:])*)/.source.replace("WC",th),Zm=/(WCOD+)?/.source.replace("WCOD",qm),Jm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",th),$m=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",th),Km=new RegExp("^"+Ym+Zm+Jm+$m+"$"),jm=["material","materials","bones","map"],Lc=class{constructor(e,t,i){let r=i||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},yt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xm,"")}static parseTrackName(e){let t=Km.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);jm.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[r];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=Lc;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var y_=new Float32Array(1);var Nu=new nt,Js=class{constructor(e,t,i=0,r=1/0){this.ray=new rs(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new ss,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Nu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nu),this}intersectObject(e,t=!0,i=[]){return Dc(e,this,i,t),i.sort(Fu),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Dc(e[r],this,i,t);return i.sort(Fu),i}};function Fu(n,e){return n.distance-e.distance}function Dc(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)Dc(s[o],e,t,!0)}}var $s=class extends ji{constructor(e=10,t=10,i=4473924,r=8947848){i=new Ve(i),r=new Ve(r);let s=t/2,o=e/t,a=e/2,c=[],h=[];for(let d=0,m=0,g=-a;d<=t;d++,g+=o){c.push(-a,0,g,a,0,g),c.push(g,0,-a,g,0,a);let v=d===s?i:r;v.toArray(h,m),m+=3,v.toArray(h,m),m+=3,v.toArray(h,m),m+=3,v.toArray(h,m),m+=3}let u=new bt;u.setAttribute("position",new ut(c,3)),u.setAttribute("color",new ut(h,3));let f=new ii({vertexColors:!0,toneMapped:!1});super(u,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var Ks=class extends ji{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new bt;s.setIndex(new Mt(i,1)),s.setAttribute("position",new ut(r,3)),super(s,new ii({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}};var Ou=new O,ia,Ec,js=class extends mn{constructor(e=new O(0,0,1),t=new O(0,0,0),i=1,r=16776960,s=i*.2,o=s*.2){super(),this.type="ArrowHelper",ia===void 0&&(ia=new bt,ia.setAttribute("position",new ut([0,0,0,0,1,0],3)),Ec=new ls(.5,1,5,1),Ec.translate(0,-.5,0)),this.position.copy(t),this.line=new Xs(ia,new ii({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new wt(Ec,new $i({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(i,s,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Ou.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Ou,t)}}setLength(e,t=e*.2,i=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(i,t,i),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Qs=class extends ji{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new bt;r.setAttribute("position",new ut(t,3)),r.setAttribute("color",new ut(i,3));let s=new ii({vertexColors:!0,toneMapped:!1});super(r,s),this.type="AxesHelper"}setColors(e,t,i){let r=new Ve,s=this.geometry.attributes.color.array;return r.set(e),r.toArray(s,0),r.toArray(s,3),r.set(t),r.toArray(s,6),r.toArray(s,9),r.set(i),r.toArray(s,12),r.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function nh(n,e,t,i){let r=Qm(i);switch(t){case Xc:return n*e;case Yc:return n*e/r.components*r.byteLength;case Ha:return n*e/r.components*r.byteLength;case Zc:return n*e*2/r.components*r.byteLength;case Ga:return n*e*2/r.components*r.byteLength;case qc:return n*e*3/r.components*r.byteLength;case Bn:return n*e*4/r.components*r.byteLength;case Wa:return n*e*4/r.components*r.byteLength;case no:case io:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ro:case so:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qa:case Za:return Math.max(n,16)*Math.max(e,8)/4;case Xa:case Ya:return Math.max(n,8)*Math.max(e,8)/2;case Ja:case $a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qa:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case el:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case tl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case nl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case il:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case rl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case sl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ol:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case al:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ll:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case cl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case hl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ul:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case fl:case dl:case pl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ml:case gl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case vl:case xl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qm(n){switch(n){case oi:case Vc:return{byteLength:1,components:1};case us:case Hc:case fs:return{byteLength:2,components:1};case za:case Va:return{byteLength:2,components:4};case nr:case ka:case ai:return{byteLength:4,components:1};case Gc:case Wc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Qf(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function tg(n){let e=new WeakMap;function t(a,c){let h=a.array,u=a.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),a.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,a),f.length===0)n.bufferSubData(h,0,u);else{f.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<f.length;m++){let g=f[d],v=f[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,f[d]=v)}f.length=d+1;for(let m=0,g=f.length;m<g;m++){let v=f[m];n.bufferSubData(h,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=e.get(a);if(h===void 0)e.set(a,t(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,c),h.version=a.version}}return{get:r,remove:s,update:o}}var ng=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ig=`#ifdef USE_ALPHAHASH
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
#endif`,rg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,og=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ag=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lg=`#ifdef USE_AOMAP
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
#endif`,cg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hg=`#ifdef USE_BATCHING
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
#endif`,ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mg=`#ifdef USE_IRIDESCENCE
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
#endif`,gg=`#ifdef USE_BUMPMAP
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
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tg=`#define PI 3.141592653589793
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
} // validated`,Eg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ag=`vec3 transformedNormal = objectNormal;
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
#endif`,Cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fg=`#ifdef USE_ENVMAP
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
#endif`,Og=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gg=`#ifdef USE_GRADIENTMAP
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
}`,Wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yg=`uniform bool receiveShadow;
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
#endif`,Zg=`#ifdef USE_ENVMAP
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
#endif`,Jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qg=`PhysicalMaterial material;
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
#endif`,e0=`struct PhysicalMaterial {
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
}`,t0=`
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
#endif`,n0=`#if defined( RE_IndirectDiffuse )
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u0=`#if defined( USE_POINTS_UV )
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
#endif`,f0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`#ifdef USE_MORPHTARGETS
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
#endif`,x0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,w0=`#ifdef USE_NORMALMAP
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
#endif`,T0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,P0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,L0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,D0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,O0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,z0=`float getShadowMask() {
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
}`,V0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,G0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W0=`#ifdef USE_SKINNING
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
#endif`,X0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,J0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#ifdef USE_TRANSMISSION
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ev=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nv=`uniform sampler2D t2D;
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
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ov=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,av=`#include <common>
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
}`,lv=`#if DEPTH_PACKING == 3200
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
}`,cv=`#define DISTANCE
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
}`,hv=`#define DISTANCE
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
}`,uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dv=`uniform float scale;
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
}`,pv=`uniform vec3 diffuse;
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
}`,mv=`#include <common>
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
}`,gv=`uniform vec3 diffuse;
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
}`,vv=`#define LAMBERT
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
}`,xv=`#define LAMBERT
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
}`,yv=`#define MATCAP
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
}`,_v=`#define MATCAP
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
}`,Mv=`#define NORMAL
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
}`,Sv=`#define NORMAL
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
}`,bv=`#define PHONG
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
}`,wv=`#define PHONG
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
}`,Tv=`#define STANDARD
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
}`,Ev=`#define STANDARD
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
}`,Av=`#define TOON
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
}`,Cv=`#define TOON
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
}`,Rv=`uniform float size;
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
}`,Iv=`uniform vec3 diffuse;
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
}`,Pv=`#include <common>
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
}`,Lv=`uniform vec3 color;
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
}`,Dv=`uniform float rotation;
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
}`,Uv=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:ng,alphahash_pars_fragment:ig,alphamap_fragment:rg,alphamap_pars_fragment:sg,alphatest_fragment:og,alphatest_pars_fragment:ag,aomap_fragment:lg,aomap_pars_fragment:cg,batching_pars_vertex:hg,batching_vertex:ug,begin_vertex:fg,beginnormal_vertex:dg,bsdfs:pg,iridescence_fragment:mg,bumpmap_pars_fragment:gg,clipping_planes_fragment:vg,clipping_planes_pars_fragment:xg,clipping_planes_pars_vertex:yg,clipping_planes_vertex:_g,color_fragment:Mg,color_pars_fragment:Sg,color_pars_vertex:bg,color_vertex:wg,common:Tg,cube_uv_reflection_fragment:Eg,defaultnormal_vertex:Ag,displacementmap_pars_vertex:Cg,displacementmap_vertex:Rg,emissivemap_fragment:Ig,emissivemap_pars_fragment:Pg,colorspace_fragment:Lg,colorspace_pars_fragment:Dg,envmap_fragment:Ug,envmap_common_pars_fragment:Ng,envmap_pars_fragment:Fg,envmap_pars_vertex:Og,envmap_physical_pars_fragment:Zg,envmap_vertex:Bg,fog_vertex:kg,fog_pars_vertex:zg,fog_fragment:Vg,fog_pars_fragment:Hg,gradientmap_pars_fragment:Gg,lightmap_pars_fragment:Wg,lights_lambert_fragment:Xg,lights_lambert_pars_fragment:qg,lights_pars_begin:Yg,lights_toon_fragment:Jg,lights_toon_pars_fragment:$g,lights_phong_fragment:Kg,lights_phong_pars_fragment:jg,lights_physical_fragment:Qg,lights_physical_pars_fragment:e0,lights_fragment_begin:t0,lights_fragment_maps:n0,lights_fragment_end:i0,logdepthbuf_fragment:r0,logdepthbuf_pars_fragment:s0,logdepthbuf_pars_vertex:o0,logdepthbuf_vertex:a0,map_fragment:l0,map_pars_fragment:c0,map_particle_fragment:h0,map_particle_pars_fragment:u0,metalnessmap_fragment:f0,metalnessmap_pars_fragment:d0,morphinstance_vertex:p0,morphcolor_vertex:m0,morphnormal_vertex:g0,morphtarget_pars_vertex:v0,morphtarget_vertex:x0,normal_fragment_begin:y0,normal_fragment_maps:_0,normal_pars_fragment:M0,normal_pars_vertex:S0,normal_vertex:b0,normalmap_pars_fragment:w0,clearcoat_normal_fragment_begin:T0,clearcoat_normal_fragment_maps:E0,clearcoat_pars_fragment:A0,iridescence_pars_fragment:C0,opaque_fragment:R0,packing:I0,premultiplied_alpha_fragment:P0,project_vertex:L0,dithering_fragment:D0,dithering_pars_fragment:U0,roughnessmap_fragment:N0,roughnessmap_pars_fragment:F0,shadowmap_pars_fragment:O0,shadowmap_pars_vertex:B0,shadowmap_vertex:k0,shadowmask_pars_fragment:z0,skinbase_vertex:V0,skinning_pars_vertex:H0,skinning_vertex:G0,skinnormal_vertex:W0,specularmap_fragment:X0,specularmap_pars_fragment:q0,tonemapping_fragment:Y0,tonemapping_pars_fragment:Z0,transmission_fragment:J0,transmission_pars_fragment:$0,uv_pars_fragment:K0,uv_pars_vertex:j0,uv_vertex:Q0,worldpos_vertex:ev,background_vert:tv,background_frag:nv,backgroundCube_vert:iv,backgroundCube_frag:rv,cube_vert:sv,cube_frag:ov,depth_vert:av,depth_frag:lv,distanceRGBA_vert:cv,distanceRGBA_frag:hv,equirect_vert:uv,equirect_frag:fv,linedashed_vert:dv,linedashed_frag:pv,meshbasic_vert:mv,meshbasic_frag:gv,meshlambert_vert:vv,meshlambert_frag:xv,meshmatcap_vert:yv,meshmatcap_frag:_v,meshnormal_vert:Mv,meshnormal_frag:Sv,meshphong_vert:bv,meshphong_frag:wv,meshphysical_vert:Tv,meshphysical_frag:Ev,meshtoon_vert:Av,meshtoon_frag:Cv,points_vert:Rv,points_frag:Iv,shadow_vert:Pv,shadow_frag:Lv,sprite_vert:Dv,sprite_frag:Uv},ve={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},li={basic:{uniforms:rn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:rn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ve(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:rn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:rn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:rn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Ve(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:rn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:rn([ve.points,ve.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:rn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:rn([ve.common,ve.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:rn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:rn([ve.sprite,ve.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:rn([ve.common,ve.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:rn([ve.lights,ve.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};li.physical={uniforms:rn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var yl={r:0,b:0,g:0},wr=new On,Nv=new nt;function Fv(n,e,t,i,r,s,o){let a=new Ve(0),c=s===!0?0:1,h,u,f=null,d=0,m=null;function g(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?t:e).get(_)),_}function v(S){let _=!1,M=g(S);M===null?l(a,c):M&&M.isColor&&(l(M,1),_=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(S,_){let M=g(_);M&&(M.isCubeTexture||M.mapping===eo)?(u===void 0&&(u=new wt(new Ki(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:br(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(y,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),wr.copy(_.backgroundRotation),wr.x*=-1,wr.y*=-1,wr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(wr.y*=-1,wr.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Nv.makeRotationFromEuler(wr)),u.material.toneMapped=it.getTransfer(M.colorSpace)!==ft,(f!==M||d!==M.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,f=M,d=M.version,m=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(h===void 0&&(h=new wt(new Kn(2,2),new Jt({name:"BackgroundMaterial",uniforms:br(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=M,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=it.getTransfer(M.colorSpace)!==ft,M.matrixAutoUpdate===!0&&M.updateMatrix(),h.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,f=M,d=M.version,m=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function l(S,_){S.getRGB(yl,Qc(n)),i.buffers.color.setClear(yl.r,yl.g,yl.b,_,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,_=1){a.set(S),c=_,l(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,l(a,c)},render:v,addToRenderList:p,dispose:x}}function Ov(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(E,R,I,D,N){let z=!1,k=f(D,I,R);s!==k&&(s=k,h(s.object)),z=m(E,D,I,N),z&&g(E,D,I,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,_(E,R,I,D),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return n.createVertexArray()}function h(E){return n.bindVertexArray(E)}function u(E){return n.deleteVertexArray(E)}function f(E,R,I){let D=I.wireframe===!0,N=i[E.id];N===void 0&&(N={},i[E.id]=N);let z=N[R.id];z===void 0&&(z={},N[R.id]=z);let k=z[D];return k===void 0&&(k=d(c()),z[D]=k),k}function d(E){let R=[],I=[],D=[];for(let N=0;N<t;N++)R[N]=0,I[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:D,object:E,attributes:{},index:null}}function m(E,R,I,D){let N=s.attributes,z=R.attributes,k=0,Z=I.getAttributes();for(let W in Z)if(Z[W].location>=0){let te=N[W],V=z[W];if(V===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(V=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(V=E.instanceColor)),te===void 0||te.attribute!==V||V&&te.data!==V.data)return!0;k++}return s.attributesNum!==k||s.index!==D}function g(E,R,I,D){let N={},z=R.attributes,k=0,Z=I.getAttributes();for(let W in Z)if(Z[W].location>=0){let te=z[W];te===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(te=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(te=E.instanceColor));let V={};V.attribute=te,te&&te.data&&(V.data=te.data),N[W]=V,k++}s.attributes=N,s.attributesNum=k,s.index=D}function v(){let E=s.newAttributes;for(let R=0,I=E.length;R<I;R++)E[R]=0}function p(E){l(E,0)}function l(E,R){let I=s.newAttributes,D=s.enabledAttributes,N=s.attributeDivisors;I[E]=1,D[E]===0&&(n.enableVertexAttribArray(E),D[E]=1),N[E]!==R&&(n.vertexAttribDivisor(E,R),N[E]=R)}function x(){let E=s.newAttributes,R=s.enabledAttributes;for(let I=0,D=R.length;I<D;I++)R[I]!==E[I]&&(n.disableVertexAttribArray(I),R[I]=0)}function S(E,R,I,D,N,z,k){k===!0?n.vertexAttribIPointer(E,R,I,N,z):n.vertexAttribPointer(E,R,I,D,N,z)}function _(E,R,I,D){v();let N=D.attributes,z=I.getAttributes(),k=R.defaultAttributeValues;for(let Z in z){let W=z[Z];if(W.location>=0){let ee=N[Z];if(ee===void 0&&(Z==="instanceMatrix"&&E.instanceMatrix&&(ee=E.instanceMatrix),Z==="instanceColor"&&E.instanceColor&&(ee=E.instanceColor)),ee!==void 0){let te=ee.normalized,V=ee.itemSize,Q=e.get(ee);if(Q===void 0)continue;let ce=Q.buffer,he=Q.type,fe=Q.bytesPerElement,U=he===n.INT||he===n.UNSIGNED_INT||ee.gpuType===ka;if(ee.isInterleavedBufferAttribute){let G=ee.data,J=G.stride,ie=ee.offset;if(G.isInstancedInterleavedBuffer){for(let pe=0;pe<W.locationSize;pe++)l(W.location+pe,G.meshPerAttribute);E.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let pe=0;pe<W.locationSize;pe++)p(W.location+pe);n.bindBuffer(n.ARRAY_BUFFER,ce);for(let pe=0;pe<W.locationSize;pe++)S(W.location+pe,V/W.locationSize,he,te,J*fe,(ie+V/W.locationSize*pe)*fe,U)}else{if(ee.isInstancedBufferAttribute){for(let G=0;G<W.locationSize;G++)l(W.location+G,ee.meshPerAttribute);E.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let G=0;G<W.locationSize;G++)p(W.location+G);n.bindBuffer(n.ARRAY_BUFFER,ce);for(let G=0;G<W.locationSize;G++)S(W.location+G,V/W.locationSize,he,te,V*fe,V/W.locationSize*G*fe,U)}}else if(k!==void 0){let te=k[Z];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(W.location,te);break;case 3:n.vertexAttrib3fv(W.location,te);break;case 4:n.vertexAttrib4fv(W.location,te);break;default:n.vertexAttrib1fv(W.location,te)}}}}x()}function M(){T();for(let E in i){let R=i[E];for(let I in R){let D=R[I];for(let N in D)u(D[N].object),delete D[N];delete R[I]}delete i[E]}}function y(E){if(i[E.id]===void 0)return;let R=i[E.id];for(let I in R){let D=R[I];for(let N in D)u(D[N].object),delete D[N];delete R[I]}delete i[E.id]}function w(E){for(let R in i){let I=i[R];if(I[E.id]===void 0)continue;let D=I[E.id];for(let N in D)u(D[N].object),delete D[N];delete I[E.id]}}function T(){b(),o=!0,s!==r&&(s=r,h(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:y,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function Bv(n,e,t){let i;function r(h){i=h}function s(h,u){n.drawArrays(i,h,u),t.update(u,i,1)}function o(h,u,f){f!==0&&(n.drawArraysInstanced(i,h,u,f),t.update(u,i,f))}function a(h,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,u,0,f);let m=0;for(let g=0;g<f;g++)m+=u[g];t.update(m,i,1)}function c(h,u,f,d){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<h.length;g++)o(h[g],u[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(i,h,0,u,0,d,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v]*d[v];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function kv(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==Bn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let T=w===fs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==oi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ai&&!T)}function c(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",u=c(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),l=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,y=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:l,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:M,maxSamples:y}}function zv(n){let e=this,t=null,i=0,r=!1,s=!1,o=new wn,a=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let m=f.length!==0||d||i!==0||r;return r=d,i=f.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,m){let g=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,l=n.get(f);if(!r||g===null||g.length===0||s&&!p)s?u(null):h();else{let x=s?0:i,S=x*4,_=l.clippingState||null;c.value=_,_=u(g,d,S,m);for(let M=0;M!==S;++M)_[M]=t[M];l.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,m,g){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=c.value,g!==!0||p===null){let l=m+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<l)&&(p=new Float32Array(l));for(let S=0,_=m;S!==v;++S,_+=4)o.copy(f[S]).applyMatrix4(x,a),o.normal.toArray(p,_),p[_+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function Vv(n){let e=new WeakMap;function t(o,a){return a===Fa?o.mapping=Mr:a===Oa&&(o.mapping=Sr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Fa||a===Oa)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new da(c.height);return h.fromEquirectangularTexture(n,o),e.set(o,h),o.addEventListener("dispose",r),t(h.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var vs=4,If=[.125,.215,.35,.446,.526,.582],Ar=20,ih=new ri,Pf=new Ve,rh=null,sh=0,oh=0,ah=!1,Er=(1+Math.sqrt(5))/2,gs=1/Er,Lf=[new O(-Er,gs,0),new O(Er,gs,0),new O(-gs,0,Er),new O(gs,0,Er),new O(0,Er,-gs),new O(0,Er,gs),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Hv=new O,Sl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=Hv}=s;rh=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),oh=this._renderer.getActiveMipmapLevel(),ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(rh,sh,oh),this._renderer.xr.enabled=ah,e.scissorTest=!1,_l(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mr||e.mapping===Sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),rh=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),oh=this._renderer.getActiveMipmapLevel(),ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Jn,minFilter:Jn,generateMipmaps:!1,type:fs,format:Bn,colorSpace:xr,depthBuffer:!1},r=Df(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Df(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gv(s)),this._blurMaterial=Wv(s,e,t)}return r}_compileMaterial(e){let t=new wt(this._lodPlanes[0],e);this._renderer.compile(t,ih)}_sceneToCubeUV(e,t,i,r,s){let c=new Zt(90,1,t,i),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,m=f.toneMapping;f.getClearColor(Pf),f.toneMapping=Pi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let v=new $i({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),p=new wt(new Ki,v),l=!1,x=e.background;x?x.isColor&&(v.color.copy(x),e.background=null,l=!0):(v.color.copy(Pf),l=!0);for(let S=0;S<6;S++){let _=S%3;_===0?(c.up.set(0,h[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[S],s.y,s.z)):_===1?(c.up.set(0,0,h[S]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[S],s.z)):(c.up.set(0,h[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[S]));let M=this._cubeSize;_l(r,_*M,S>2?M:0,M,M),f.setRenderTarget(r),l&&f.render(p,c),f.render(e,c)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=m,f.autoClear=d,e.background=x}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Mr||e.mapping===Sr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new wt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;_l(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,ih)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Lf[(r-s-1)%Lf.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new wt(this._lodPlanes[r],h),d=h.uniforms,m=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Ar-1),v=s/g,p=isFinite(s)?1+Math.floor(u*v):Ar;p>Ar&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ar}`);let l=[],x=0;for(let w=0;w<Ar;++w){let T=w/v,b=Math.exp(-T*T/2);l.push(b),w===0?x+=b:w<p&&(x+=2*b)}for(let w=0;w<l.length;w++)l[w]=l[w]/x;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=l,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-i;let _=this._sizeLods[r],M=3*_*(r>S-vs?r-S+vs:0),y=4*(this._cubeSize-_);_l(t,M,y,3*_,2*_),c.setRenderTarget(t),c.render(f,ih)}};function Gv(n){let e=[],t=[],i=[],r=n,s=n-vs+1+If.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-vs?c=If[o-n+vs-1]:o===0&&(c=0),i.push(c);let h=1/(a-2),u=-h,f=1+h,d=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,g=6,v=3,p=2,l=1,x=new Float32Array(v*g*m),S=new Float32Array(p*g*m),_=new Float32Array(l*g*m);for(let y=0;y<m;y++){let w=y%3*2/3-1,T=y>2?0:-1,b=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];x.set(b,v*g*y),S.set(d,p*g*y);let E=[y,y,y,y,y,y];_.set(E,l*g*y)}let M=new bt;M.setAttribute("position",new Mt(x,v)),M.setAttribute("uv",new Mt(S,p)),M.setAttribute("faceIndex",new Mt(_,l)),e.push(M),r>vs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Df(n,e,t){let i=new Fn(n,e,t);return i.texture.mapping=eo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _l(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Wv(n,e,t){let i=new Float32Array(Ar),r=new O(0,1,0);return new Jt({name:"SphericalGaussianBlur",defines:{n:Ar,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:vh(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Uf(){return new Jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vh(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Nf(){return new Jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function vh(){return`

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
	`}function Xv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,h=c===Fa||c===Oa,u=c===Mr||c===Sr;if(h||u){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Sl(n)),f=h?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let m=a.image;return h&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new Sl(n)),f=h?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0,h=6;for(let u=0;u<h;u++)a[u]!==void 0&&c++;return c===h}function s(a){let c=a.target;c.removeEventListener("dispose",s);let h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function qv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ns("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Yv(n,e,t,i){let r={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let m=s.get(d);m&&(e.remove(m),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let m in d)e.update(d[m],n.ARRAY_BUFFER)}function h(f){let d=[],m=f.index,g=f.attributes.position,v=0;if(m!==null){let x=m.array;v=m.version;for(let S=0,_=x.length;S<_;S+=3){let M=x[S+0],y=x[S+1],w=x[S+2];d.push(M,y,y,w,w,M)}}else if(g!==void 0){let x=g.array;v=g.version;for(let S=0,_=x.length/3-1;S<_;S+=3){let M=S+0,y=S+1,w=S+2;d.push(M,y,y,w,w,M)}}else return;let p=new(jc(d)?zs:ks)(d,1);p.version=v;let l=s.get(f);l&&e.remove(l),s.set(f,p)}function u(f){let d=s.get(f);if(d){let m=f.index;m!==null&&d.version<m.version&&h(f)}else h(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function Zv(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,m){n.drawElements(i,m,s,d*o),t.update(m,i,1)}function h(d,m,g){g!==0&&(n.drawElementsInstanced(i,m,s,d*o,g),t.update(m,i,g))}function u(d,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,d,0,g);let p=0;for(let l=0;l<g;l++)p+=m[l];t.update(p,i,1)}function f(d,m,g,v){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let l=0;l<d.length;l++)h(d[l]/o,m[l],v[l]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,s,d,0,v,0,g);let l=0;for(let x=0;x<g;x++)l+=m[x]*v[x];t.update(l,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Jv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function $v(n,e,t){let i=new WeakMap,r=new St;function s(o,a,c){let h=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==f){let b=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],l=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],S=0;m===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let _=a.attributes.position.count*S,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let y=new Float32Array(_*M*4*f),w=new Bs(y,_,M,f);w.type=ai,w.needsUpdate=!0;let T=S*4;for(let E=0;E<f;E++){let R=p[E],I=l[E],D=x[E],N=_*M*4*E;for(let z=0;z<R.count;z++){let k=z*T;m===!0&&(r.fromBufferAttribute(R,z),y[N+k+0]=r.x,y[N+k+1]=r.y,y[N+k+2]=r.z,y[N+k+3]=0),g===!0&&(r.fromBufferAttribute(I,z),y[N+k+4]=r.x,y[N+k+5]=r.y,y[N+k+6]=r.z,y[N+k+7]=0),v===!0&&(r.fromBufferAttribute(D,z),y[N+k+8]=r.x,y[N+k+9]=r.y,y[N+k+10]=r.z,y[N+k+11]=D.itemSize===4?r.w:1)}}d={count:f,texture:w,size:new at(_,M)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<h.length;v++)m+=h[v];let g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Kv(n,e,t,i){let r=new WeakMap;function s(c){let h=i.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:o}}var ed=new Ot,Ff=new yr(1,1),td=new Bs,nd=new ua,id=new Hs,Of=[],Bf=[],kf=new Float32Array(16),zf=new Float32Array(9),Vf=new Float32Array(4);function ys(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Of[r];if(s===void 0&&(s=new Float32Array(r),Of[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function wl(n,e){let t=Bf[e];t===void 0&&(t=new Int32Array(e),Bf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function jv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Qv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2fv(this.addr,e),kt(t,e)}}function ex(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;n.uniform3fv(this.addr,e),kt(t,e)}}function tx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4fv(this.addr,e),kt(t,e)}}function nx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;Vf.set(i),n.uniformMatrix2fv(this.addr,!1,Vf),kt(t,i)}}function ix(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;zf.set(i),n.uniformMatrix3fv(this.addr,!1,zf),kt(t,i)}}function rx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;kf.set(i),n.uniformMatrix4fv(this.addr,!1,kf),kt(t,i)}}function sx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ox(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2iv(this.addr,e),kt(t,e)}}function ax(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3iv(this.addr,e),kt(t,e)}}function lx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4iv(this.addr,e),kt(t,e)}}function cx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function hx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2uiv(this.addr,e),kt(t,e)}}function ux(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3uiv(this.addr,e),kt(t,e)}}function fx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4uiv(this.addr,e),kt(t,e)}}function dx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Ff.compareFunction=Jc,s=Ff):s=ed,t.setTexture2D(e||s,r)}function px(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||nd,r)}function mx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||id,r)}function gx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||td,r)}function vx(n){switch(n){case 5126:return jv;case 35664:return Qv;case 35665:return ex;case 35666:return tx;case 35674:return nx;case 35675:return ix;case 35676:return rx;case 5124:case 35670:return sx;case 35667:case 35671:return ox;case 35668:case 35672:return ax;case 35669:case 35673:return lx;case 5125:return cx;case 36294:return hx;case 36295:return ux;case 36296:return fx;case 35678:case 36198:case 36298:case 36306:case 35682:return dx;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}function xx(n,e){n.uniform1fv(this.addr,e)}function yx(n,e){let t=ys(e,this.size,2);n.uniform2fv(this.addr,t)}function _x(n,e){let t=ys(e,this.size,3);n.uniform3fv(this.addr,t)}function Mx(n,e){let t=ys(e,this.size,4);n.uniform4fv(this.addr,t)}function Sx(n,e){let t=ys(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function bx(n,e){let t=ys(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function wx(n,e){let t=ys(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Tx(n,e){n.uniform1iv(this.addr,e)}function Ex(n,e){n.uniform2iv(this.addr,e)}function Ax(n,e){n.uniform3iv(this.addr,e)}function Cx(n,e){n.uniform4iv(this.addr,e)}function Rx(n,e){n.uniform1uiv(this.addr,e)}function Ix(n,e){n.uniform2uiv(this.addr,e)}function Px(n,e){n.uniform3uiv(this.addr,e)}function Lx(n,e){n.uniform4uiv(this.addr,e)}function Dx(n,e,t){let i=this.cache,r=e.length,s=wl(t,r);Bt(i,s)||(n.uniform1iv(this.addr,s),kt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||ed,s[o])}function Ux(n,e,t){let i=this.cache,r=e.length,s=wl(t,r);Bt(i,s)||(n.uniform1iv(this.addr,s),kt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||nd,s[o])}function Nx(n,e,t){let i=this.cache,r=e.length,s=wl(t,r);Bt(i,s)||(n.uniform1iv(this.addr,s),kt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||id,s[o])}function Fx(n,e,t){let i=this.cache,r=e.length,s=wl(t,r);Bt(i,s)||(n.uniform1iv(this.addr,s),kt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||td,s[o])}function Ox(n){switch(n){case 5126:return xx;case 35664:return yx;case 35665:return _x;case 35666:return Mx;case 35674:return Sx;case 35675:return bx;case 35676:return wx;case 5124:case 35670:return Tx;case 35667:case 35671:return Ex;case 35668:case 35672:return Ax;case 35669:case 35673:return Cx;case 5125:return Rx;case 36294:return Ix;case 36295:return Px;case 36296:return Lx;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Ux;case 35680:case 36300:case 36308:case 36293:return Nx;case 36289:case 36303:case 36311:case 36292:return Fx}}var ch=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=vx(t.type)}},hh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ox(t.type)}},uh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},lh=/(\w+)(\])?(\[|\.)?/g;function Hf(n,e){n.seq.push(e),n.map[e.id]=e}function Bx(n,e,t){let i=n.name,r=i.length;for(lh.lastIndex=0;;){let s=lh.exec(i),o=lh.lastIndex,a=s[1],c=s[2]==="]",h=s[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===r){Hf(t,h===void 0?new ch(a,n,e):new hh(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new uh(a),Hf(t,f)),t=f}}}var xs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Bx(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Gf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var kx=37297,zx=0;function Vx(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Wf=new $e;function Hx(n){it._getMatrix(Wf,it.workingColorSpace,n);let e=`mat3( ${Wf.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case Ns:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Xf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Vx(n.getShaderSource(e),a)}else return s}function Gx(n,e){let t=Hx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Wx(n,e){let t;switch(e){case of:t="Linear";break;case af:t="Reinhard";break;case lf:t="Cineon";break;case cf:t="ACESFilmic";break;case uf:t="AgX";break;case ff:t="Neutral";break;case hf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ml=new O;function Xx(){it.getLuminanceCoefficients(Ml);let n=Ml.x.toFixed(4),e=Ml.y.toFixed(4),t=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function Yx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Zx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function oo(n){return n!==""}function qf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Jx=/^[ \t]*#include +<([\w\d./]+)>/gm;function fh(n){return n.replace(Jx,Kx)}var $x=new Map;function Kx(n,e){let t=je[e];if(t===void 0){let i=$x.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return fh(t)}var jx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zf(n){return n.replace(jx,Qx)}function Qx(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Jf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function ey(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Nc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===zu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===si&&(e="SHADOWMAP_TYPE_VSM"),e}function ty(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Mr:case Sr:e="ENVMAP_TYPE_CUBE";break;case eo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ny(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Sr:e="ENVMAP_MODE_REFRACTION";break}return e}function iy(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case kc:e="ENVMAP_BLENDING_MULTIPLY";break;case rf:e="ENVMAP_BLENDING_MIX";break;case sf:e="ENVMAP_BLENDING_ADD";break}return e}function ry(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function sy(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=ey(t),h=ty(t),u=ny(t),f=iy(t),d=ry(t),m=qx(t),g=Yx(s),v=r.createProgram(),p,l,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(oo).join(`
`),p.length>0&&(p+=`
`),l=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(oo).join(`
`),l.length>0&&(l+=`
`)):(p=[Jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),l=[Jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?je.tonemapping_pars_fragment:"",t.toneMapping!==Pi?Wx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Gx("linearToOutputTexel",t.outputColorSpace),Xx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oo).join(`
`)),o=fh(o),o=qf(o,t),o=Yf(o,t),a=fh(a),a=qf(a,t),a=Yf(a,t),o=Zf(o),a=Zf(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,l=["#define varying in",t.glslVersion===$c?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+l);let S=x+p+o,_=x+l+a,M=Gf(r,r.VERTEX_SHADER,S),y=Gf(r,r.FRAGMENT_SHADER,_);r.attachShader(v,M),r.attachShader(v,y),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function w(R){if(n.debug.checkShaderErrors){let I=r.getProgramInfoLog(v)||"",D=r.getShaderInfoLog(M)||"",N=r.getShaderInfoLog(y)||"",z=I.trim(),k=D.trim(),Z=N.trim(),W=!0,ee=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,M,y);else{let te=Xf(r,M,"vertex"),V=Xf(r,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+te+`
`+V)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(k===""||Z==="")&&(ee=!1);ee&&(R.diagnostics={runnable:W,programLog:z,vertexShader:{log:k,prefix:p},fragmentShader:{log:Z,prefix:l}})}r.deleteShader(M),r.deleteShader(y),T=new xs(r,v),b=Zx(r,v)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(v,kx)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=y,this}var oy=0,dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ph(e),t.set(e,i)),i}},ph=class{constructor(e){this.id=oy++,this.code=e,this.usedTimes=0}};function ay(n,e,t,i,r,s,o){let a=new ss,c=new dh,h=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures,m=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return h.add(b),b===0?"uv":`uv${b}`}function p(b,E,R,I,D){let N=I.fog,z=D.geometry,k=b.isMeshStandardMaterial?I.environment:null,Z=(b.isMeshStandardMaterial?t:e).get(b.envMap||k),W=Z&&Z.mapping===eo?Z.image.height:null,ee=g[b.type];b.precision!==null&&(m=r.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let te=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,V=te!==void 0?te.length:0,Q=0;z.morphAttributes.position!==void 0&&(Q=1),z.morphAttributes.normal!==void 0&&(Q=2),z.morphAttributes.color!==void 0&&(Q=3);let ce,he,fe,U;if(ee){let ht=li[ee];ce=ht.vertexShader,he=ht.fragmentShader}else ce=b.vertexShader,he=b.fragmentShader,c.update(b),fe=c.getVertexShaderID(b),U=c.getFragmentShaderID(b);let G=n.getRenderTarget(),J=n.state.buffers.depth.getReversed(),ie=D.isInstancedMesh===!0,pe=D.isBatchedMesh===!0,Pe=!!b.map,tt=!!b.matcap,L=!!Z,Ye=!!b.aoMap,ge=!!b.lightMap,we=!!b.bumpMap,Se=!!b.normalMap,st=!!b.displacementMap,Te=!!b.emissiveMap,ke=!!b.metalnessMap,Ut=!!b.roughnessMap,vt=b.anisotropy>0,P=b.clearcoat>0,A=b.dispersion>0,X=b.iridescence>0,K=b.sheen>0,ne=b.transmission>0,$=vt&&!!b.anisotropyMap,Ne=P&&!!b.clearcoatMap,de=P&&!!b.clearcoatNormalMap,Le=P&&!!b.clearcoatRoughnessMap,De=X&&!!b.iridescenceMap,ae=X&&!!b.iridescenceThicknessMap,Me=K&&!!b.sheenColorMap,Xe=K&&!!b.sheenRoughnessMap,Ue=!!b.specularMap,ye=!!b.specularColorMap,Ke=!!b.specularIntensityMap,F=ne&&!!b.transmissionMap,le=ne&&!!b.thicknessMap,me=!!b.gradientMap,Ae=!!b.alphaMap,se=b.alphaTest>0,j=!!b.alphaHash,Ie=!!b.extensions,Je=Pi;b.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Je=n.toneMapping);let gt={shaderID:ee,shaderType:b.type,shaderName:b.name,vertexShader:ce,fragmentShader:he,defines:b.defines,customVertexShaderID:fe,customFragmentShaderID:U,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:pe,batchingColor:pe&&D._colorsTexture!==null,instancing:ie,instancingColor:ie&&D.instanceColor!==null,instancingMorph:ie&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:G===null?n.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:xr,alphaToCoverage:!!b.alphaToCoverage,map:Pe,matcap:tt,envMap:L,envMapMode:L&&Z.mapping,envMapCubeUVHeight:W,aoMap:Ye,lightMap:ge,bumpMap:we,normalMap:Se,displacementMap:d&&st,emissiveMap:Te,normalMapObjectSpace:Se&&b.normalMapType===vf,normalMapTangentSpace:Se&&b.normalMapType===gf,metalnessMap:ke,roughnessMap:Ut,anisotropy:vt,anisotropyMap:$,clearcoat:P,clearcoatMap:Ne,clearcoatNormalMap:de,clearcoatRoughnessMap:Le,dispersion:A,iridescence:X,iridescenceMap:De,iridescenceThicknessMap:ae,sheen:K,sheenColorMap:Me,sheenRoughnessMap:Xe,specularMap:Ue,specularColorMap:ye,specularIntensityMap:Ke,transmission:ne,transmissionMap:F,thicknessMap:le,gradientMap:me,opaque:b.transparent===!1&&b.blending===gr&&b.alphaToCoverage===!1,alphaMap:Ae,alphaTest:se,alphaHash:j,combine:b.combine,mapUv:Pe&&v(b.map.channel),aoMapUv:Ye&&v(b.aoMap.channel),lightMapUv:ge&&v(b.lightMap.channel),bumpMapUv:we&&v(b.bumpMap.channel),normalMapUv:Se&&v(b.normalMap.channel),displacementMapUv:st&&v(b.displacementMap.channel),emissiveMapUv:Te&&v(b.emissiveMap.channel),metalnessMapUv:ke&&v(b.metalnessMap.channel),roughnessMapUv:Ut&&v(b.roughnessMap.channel),anisotropyMapUv:$&&v(b.anisotropyMap.channel),clearcoatMapUv:Ne&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:de&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&v(b.sheenRoughnessMap.channel),specularMapUv:Ue&&v(b.specularMap.channel),specularColorMapUv:ye&&v(b.specularColorMap.channel),specularIntensityMapUv:Ke&&v(b.specularIntensityMap.channel),transmissionMapUv:F&&v(b.transmissionMap.channel),thicknessMapUv:le&&v(b.thicknessMap.channel),alphaMapUv:Ae&&v(b.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Se||vt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!z.attributes.uv&&(Pe||Ae),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:J,skinning:D.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:Q,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Je,decodeVideoTexture:Pe&&b.map.isVideoTexture===!0&&it.getTransfer(b.map.colorSpace)===ft,decodeVideoTextureEmissive:Te&&b.emissiveMap.isVideoTexture===!0&&it.getTransfer(b.emissiveMap.colorSpace)===ft,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Wt,flipSided:b.side===ln,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ie&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&b.extensions.multiDraw===!0||pe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return gt.vertexUv1s=h.has(1),gt.vertexUv2s=h.has(2),gt.vertexUv3s=h.has(3),h.clear(),gt}function l(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)E.push(R),E.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(x(E,b),S(E,b),E.push(n.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function x(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function S(b,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let E=g[b.type],R;if(E){let I=li[E];R=Cf.clone(I.uniforms)}else R=b.uniforms;return R}function M(b,E){let R;for(let I=0,D=u.length;I<D;I++){let N=u[I];if(N.cacheKey===E){R=N,++R.usedTimes;break}}return R===void 0&&(R=new sy(n,E,b,s),u.push(R)),R}function y(b){if(--b.usedTimes===0){let E=u.indexOf(b);u[E]=u[u.length-1],u.pop(),b.destroy()}}function w(b){c.remove(b)}function T(){c.dispose()}return{getParameters:p,getProgramCacheKey:l,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:w,programs:u,dispose:T}}function ly(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function cy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function $f(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Kf(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,d,m,g,v,p){let l=n[e];return l===void 0?(l={id:f.id,object:f,geometry:d,material:m,groupOrder:g,renderOrder:f.renderOrder,z:v,group:p},n[e]=l):(l.id=f.id,l.object=f,l.geometry=d,l.material=m,l.groupOrder=g,l.renderOrder=f.renderOrder,l.z=v,l.group=p),e++,l}function a(f,d,m,g,v,p){let l=o(f,d,m,g,v,p);m.transmission>0?i.push(l):m.transparent===!0?r.push(l):t.push(l)}function c(f,d,m,g,v,p){let l=o(f,d,m,g,v,p);m.transmission>0?i.unshift(l):m.transparent===!0?r.unshift(l):t.unshift(l)}function h(f,d){t.length>1&&t.sort(f||cy),i.length>1&&i.sort(d||$f),r.length>1&&r.sort(d||$f)}function u(){for(let f=e,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:h}}function hy(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Kf,n.set(i,[o])):r>=s.length?(o=new Kf,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function uy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Ve};break;case"SpotLight":t={position:new O,direction:new O,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function fy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var dy=0;function py(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function my(n){let e=new uy,t=fy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new O);let r=new O,s=new nt,o=new nt;function a(h){let u=0,f=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,g=0,v=0,p=0,l=0,x=0,S=0,_=0,M=0,y=0,w=0;h.sort(py);for(let b=0,E=h.length;b<E;b++){let R=h[b],I=R.color,D=R.intensity,N=R.distance,z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=I.r*D,f+=I.g*D,d+=I.b*D;else if(R.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(R.sh.coefficients[k],D);w++}else if(R.isDirectionalLight){let k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Z=R.shadow,W=t.get(R);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,i.directionalShadow[m]=W,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=R.shadow.matrix,x++}i.directional[m]=k,m++}else if(R.isSpotLight){let k=e.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(I).multiplyScalar(D),k.distance=N,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,i.spot[v]=k;let Z=R.shadow;if(R.map&&(i.spotLightMap[M]=R.map,M++,Z.updateMatrices(R),R.castShadow&&y++),i.spotLightMatrix[v]=Z.matrix,R.castShadow){let W=t.get(R);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=z,_++}v++}else if(R.isRectAreaLight){let k=e.get(R);k.color.copy(I).multiplyScalar(D),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),i.rectArea[p]=k,p++}else if(R.isPointLight){let k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){let Z=R.shadow,W=t.get(R);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,W.shadowCameraNear=Z.camera.near,W.shadowCameraFar=Z.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=R.shadow.matrix,S++}i.point[g]=k,g++}else if(R.isHemisphereLight){let k=e.get(R);k.skyColor.copy(R.color).multiplyScalar(D),k.groundColor.copy(R.groundColor).multiplyScalar(D),i.hemi[l]=k,l++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let T=i.hash;(T.directionalLength!==m||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==p||T.hemiLength!==l||T.numDirectionalShadows!==x||T.numPointShadows!==S||T.numSpotShadows!==_||T.numSpotMaps!==M||T.numLightProbes!==w)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=l,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=_+M-y,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=w,T.directionalLength=m,T.pointLength=g,T.spotLength=v,T.rectAreaLength=p,T.hemiLength=l,T.numDirectionalShadows=x,T.numPointShadows=S,T.numSpotShadows=_,T.numSpotMaps=M,T.numLightProbes=w,i.version=dy++)}function c(h,u){let f=0,d=0,m=0,g=0,v=0,p=u.matrixWorldInverse;for(let l=0,x=h.length;l<x;l++){let S=h[l];if(S.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(p),f++}else if(S.isSpotLight){let _=i.spot[m];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(p),m++}else if(S.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(p),o.identity(),s.copy(S.matrixWorld),s.premultiply(p),o.extractRotation(s),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){let _=i.hemi[v];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(p),v++}}}return{setup:a,setupView:c,state:i}}function jf(n){let e=new my(n),t=[],i=[];function r(u){h.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:h,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function gy(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new jf(n),e.set(r,[a])):s>=o.length?(a=new jf(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var vy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xy=`uniform sampler2D shadow_pass;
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
}`;function yy(n,e,t){let i=new Ws,r=new at,s=new at,o=new St,a=new hs({depthPacking:mf}),c=new ga,h={},u=t.maxTextureSize,f={[Zn]:ln,[ln]:Zn,[Wt]:Wt},d=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:vy,fragmentShader:xy}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new bt;g.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new wt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nc;let l=this.type;this.render=function(y,w,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;let b=n.getRenderTarget(),E=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Ii),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=l!==si&&this.type===si,N=l===si&&this.type!==si;for(let z=0,k=y.length;z<k;z++){let Z=y[z],W=Z.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);let ee=W.getFrameExtents();if(r.multiply(ee),s.copy(W.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ee.x),r.x=s.x*ee.x,W.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ee.y),r.y=s.y*ee.y,W.mapSize.y=s.y)),W.map===null||D===!0||N===!0){let V=this.type!==si?{minFilter:Nn,magFilter:Nn}:{};W.map!==null&&W.map.dispose(),W.map=new Fn(r.x,r.y,V),W.map.texture.name=Z.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let te=W.getViewportCount();for(let V=0;V<te;V++){let Q=W.getViewport(V);o.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),I.viewport(o),W.updateMatrices(Z,V),i=W.getFrustum(),_(w,T,W.camera,Z,this.type)}W.isPointLightShadow!==!0&&this.type===si&&x(W,T),W.needsUpdate=!1}l=this.type,p.needsUpdate=!1,n.setRenderTarget(b,E,R)};function x(y,w){let T=e.update(v);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,m.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Fn(r.x,r.y)),d.uniforms.shadow_pass.value=y.map.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(w,null,T,d,v,null),m.uniforms.shadow_pass.value=y.mapPass.texture,m.uniforms.resolution.value=y.mapSize,m.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(w,null,T,m,v,null)}function S(y,w,T,b){let E=null,R=T.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(R!==void 0)E=R;else if(E=T.isPointLight===!0?c:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let I=E.uuid,D=w.uuid,N=h[I];N===void 0&&(N={},h[I]=N);let z=N[D];z===void 0&&(z=E.clone(),N[D]=z,w.addEventListener("dispose",M)),E=z}if(E.visible=w.visible,E.wireframe=w.wireframe,b===si?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:f[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,T.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let I=n.properties.get(E);I.light=T}return E}function _(y,w,T,b,E){if(y.visible===!1)return;if(y.layers.test(w.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&E===si)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,y.matrixWorld);let D=e.update(y),N=y.material;if(Array.isArray(N)){let z=D.groups;for(let k=0,Z=z.length;k<Z;k++){let W=z[k],ee=N[W.materialIndex];if(ee&&ee.visible){let te=S(y,ee,b,E);y.onBeforeShadow(n,y,w,T,D,te,W),n.renderBufferDirect(T,null,D,te,y,W),y.onAfterShadow(n,y,w,T,D,te,W)}}}else if(N.visible){let z=S(y,N,b,E);y.onBeforeShadow(n,y,w,T,D,z,null),n.renderBufferDirect(T,null,D,z,y,null),y.onAfterShadow(n,y,w,T,D,z,null)}}let I=y.children;for(let D=0,N=I.length;D<N;D++)_(I[D],w,T,b,E)}function M(y){y.target.removeEventListener("dispose",M);for(let T in h){let b=h[T],E=y.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}var _y={[Ra]:Ia,[Pa]:Ua,[La]:Na,[vr]:Da,[Ia]:Ra,[Ua]:Pa,[Na]:La,[Da]:vr};function My(n,e){function t(){let F=!1,le=new St,me=null,Ae=new St(0,0,0,0);return{setMask:function(se){me!==se&&!F&&(n.colorMask(se,se,se,se),me=se)},setLocked:function(se){F=se},setClear:function(se,j,Ie,Je,gt){gt===!0&&(se*=Je,j*=Je,Ie*=Je),le.set(se,j,Ie,Je),Ae.equals(le)===!1&&(n.clearColor(se,j,Ie,Je),Ae.copy(le))},reset:function(){F=!1,me=null,Ae.set(-1,0,0,0)}}}function i(){let F=!1,le=!1,me=null,Ae=null,se=null;return{setReversed:function(j){if(le!==j){let Ie=e.get("EXT_clip_control");j?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),le=j;let Je=se;se=null,this.setClear(Je)}},getReversed:function(){return le},setTest:function(j){j?G(n.DEPTH_TEST):J(n.DEPTH_TEST)},setMask:function(j){me!==j&&!F&&(n.depthMask(j),me=j)},setFunc:function(j){if(le&&(j=_y[j]),Ae!==j){switch(j){case Ra:n.depthFunc(n.NEVER);break;case Ia:n.depthFunc(n.ALWAYS);break;case Pa:n.depthFunc(n.LESS);break;case vr:n.depthFunc(n.LEQUAL);break;case La:n.depthFunc(n.EQUAL);break;case Da:n.depthFunc(n.GEQUAL);break;case Ua:n.depthFunc(n.GREATER);break;case Na:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=j}},setLocked:function(j){F=j},setClear:function(j){se!==j&&(le&&(j=1-j),n.clearDepth(j),se=j)},reset:function(){F=!1,me=null,Ae=null,se=null,le=!1}}}function r(){let F=!1,le=null,me=null,Ae=null,se=null,j=null,Ie=null,Je=null,gt=null;return{setTest:function(ht){F||(ht?G(n.STENCIL_TEST):J(n.STENCIL_TEST))},setMask:function(ht){le!==ht&&!F&&(n.stencilMask(ht),le=ht)},setFunc:function(ht,yi,ni){(me!==ht||Ae!==yi||se!==ni)&&(n.stencilFunc(ht,yi,ni),me=ht,Ae=yi,se=ni)},setOp:function(ht,yi,ni){(j!==ht||Ie!==yi||Je!==ni)&&(n.stencilOp(ht,yi,ni),j=ht,Ie=yi,Je=ni)},setLocked:function(ht){F=ht},setClear:function(ht){gt!==ht&&(n.clearStencil(ht),gt=ht)},reset:function(){F=!1,le=null,me=null,Ae=null,se=null,j=null,Ie=null,Je=null,gt=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,h=new WeakMap,u={},f={},d=new WeakMap,m=[],g=null,v=!1,p=null,l=null,x=null,S=null,_=null,M=null,y=null,w=new Ve(0,0,0),T=0,b=!1,E=null,R=null,I=null,D=null,N=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Z=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=Z>=1):W.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=Z>=2);let ee=null,te={},V=n.getParameter(n.SCISSOR_BOX),Q=n.getParameter(n.VIEWPORT),ce=new St().fromArray(V),he=new St().fromArray(Q);function fe(F,le,me,Ae){let se=new Uint8Array(4),j=n.createTexture();n.bindTexture(F,j),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<me;Ie++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,Ae,0,n.RGBA,n.UNSIGNED_BYTE,se):n.texImage2D(le+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,se);return j}let U={};U[n.TEXTURE_2D]=fe(n.TEXTURE_2D,n.TEXTURE_2D,1),U[n.TEXTURE_CUBE_MAP]=fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[n.TEXTURE_2D_ARRAY]=fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),U[n.TEXTURE_3D]=fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(n.DEPTH_TEST),o.setFunc(vr),we(!1),Se(Uc),G(n.CULL_FACE),Ye(Ii);function G(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function J(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function ie(F,le){return f[F]!==le?(n.bindFramebuffer(F,le),f[F]=le,F===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=le),F===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=le),!0):!1}function pe(F,le){let me=m,Ae=!1;if(F){me=d.get(le),me===void 0&&(me=[],d.set(le,me));let se=F.textures;if(me.length!==se.length||me[0]!==n.COLOR_ATTACHMENT0){for(let j=0,Ie=se.length;j<Ie;j++)me[j]=n.COLOR_ATTACHMENT0+j;me.length=se.length,Ae=!0}}else me[0]!==n.BACK&&(me[0]=n.BACK,Ae=!0);Ae&&n.drawBuffers(me)}function Pe(F){return g!==F?(n.useProgram(F),g=F,!0):!1}let tt={[Zi]:n.FUNC_ADD,[Vu]:n.FUNC_SUBTRACT,[Hu]:n.FUNC_REVERSE_SUBTRACT};tt[Gu]=n.MIN,tt[Wu]=n.MAX;let L={[Ca]:n.ZERO,[Xu]:n.ONE,[qu]:n.SRC_COLOR,[sa]:n.SRC_ALPHA,[ju]:n.SRC_ALPHA_SATURATE,[$u]:n.DST_COLOR,[Zu]:n.DST_ALPHA,[Yu]:n.ONE_MINUS_SRC_COLOR,[Qr]:n.ONE_MINUS_SRC_ALPHA,[Ku]:n.ONE_MINUS_DST_COLOR,[Ju]:n.ONE_MINUS_DST_ALPHA,[Qu]:n.CONSTANT_COLOR,[ef]:n.ONE_MINUS_CONSTANT_COLOR,[tf]:n.CONSTANT_ALPHA,[nf]:n.ONE_MINUS_CONSTANT_ALPHA};function Ye(F,le,me,Ae,se,j,Ie,Je,gt,ht){if(F===Ii){v===!0&&(J(n.BLEND),v=!1);return}if(v===!1&&(G(n.BLEND),v=!0),F!==Aa){if(F!==p||ht!==b){if((l!==Zi||_!==Zi)&&(n.blendEquation(n.FUNC_ADD),l=Zi,_=Zi),ht)switch(F){case gr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fc:n.blendFunc(n.ONE,n.ONE);break;case Oc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Oc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}x=null,S=null,M=null,y=null,w.set(0,0,0),T=0,p=F,b=ht}return}se=se||le,j=j||me,Ie=Ie||Ae,(le!==l||se!==_)&&(n.blendEquationSeparate(tt[le],tt[se]),l=le,_=se),(me!==x||Ae!==S||j!==M||Ie!==y)&&(n.blendFuncSeparate(L[me],L[Ae],L[j],L[Ie]),x=me,S=Ae,M=j,y=Ie),(Je.equals(w)===!1||gt!==T)&&(n.blendColor(Je.r,Je.g,Je.b,gt),w.copy(Je),T=gt),p=F,b=!1}function ge(F,le){F.side===Wt?J(n.CULL_FACE):G(n.CULL_FACE);let me=F.side===ln;le&&(me=!me),we(me),F.blending===gr&&F.transparent===!1?Ye(Ii):Ye(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let Ae=F.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Te(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?G(n.SAMPLE_ALPHA_TO_COVERAGE):J(n.SAMPLE_ALPHA_TO_COVERAGE)}function we(F){E!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),E=F)}function Se(F){F!==Bu?(G(n.CULL_FACE),F!==R&&(F===Uc?n.cullFace(n.BACK):F===ku?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):J(n.CULL_FACE),R=F}function st(F){F!==I&&(k&&n.lineWidth(F),I=F)}function Te(F,le,me){F?(G(n.POLYGON_OFFSET_FILL),(D!==le||N!==me)&&(n.polygonOffset(le,me),D=le,N=me)):J(n.POLYGON_OFFSET_FILL)}function ke(F){F?G(n.SCISSOR_TEST):J(n.SCISSOR_TEST)}function Ut(F){F===void 0&&(F=n.TEXTURE0+z-1),ee!==F&&(n.activeTexture(F),ee=F)}function vt(F,le,me){me===void 0&&(ee===null?me=n.TEXTURE0+z-1:me=ee);let Ae=te[me];Ae===void 0&&(Ae={type:void 0,texture:void 0},te[me]=Ae),(Ae.type!==F||Ae.texture!==le)&&(ee!==me&&(n.activeTexture(me),ee=me),n.bindTexture(F,le||U[F]),Ae.type=F,Ae.texture=le)}function P(){let F=te[ee];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function A(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ne(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ne(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function de(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Le(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function De(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ae(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Me(F){ce.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),ce.copy(F))}function Xe(F){he.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),he.copy(F))}function Ue(F,le){let me=h.get(le);me===void 0&&(me=new WeakMap,h.set(le,me));let Ae=me.get(F);Ae===void 0&&(Ae=n.getUniformBlockIndex(le,F.name),me.set(F,Ae))}function ye(F,le){let Ae=h.get(le).get(F);c.get(le)!==Ae&&(n.uniformBlockBinding(le,Ae,F.__bindingPointIndex),c.set(le,Ae))}function Ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ee=null,te={},f={},d=new WeakMap,m=[],g=null,v=!1,p=null,l=null,x=null,S=null,_=null,M=null,y=null,w=new Ve(0,0,0),T=0,b=!1,E=null,R=null,I=null,D=null,N=null,ce.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:G,disable:J,bindFramebuffer:ie,drawBuffers:pe,useProgram:Pe,setBlending:Ye,setMaterial:ge,setFlipSided:we,setCullFace:Se,setLineWidth:st,setPolygonOffset:Te,setScissorTest:ke,activeTexture:Ut,bindTexture:vt,unbindTexture:P,compressedTexImage2D:A,compressedTexImage3D:X,texImage2D:De,texImage3D:ae,updateUBOMapping:Ue,uniformBlockBinding:ye,texStorage2D:de,texStorage3D:Le,texSubImage2D:K,texSubImage3D:ne,compressedTexSubImage2D:$,compressedTexSubImage3D:Ne,scissor:Me,viewport:Xe,reset:Ke}}function Sy(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new at,u=new WeakMap,f,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,A){return m?new OffscreenCanvas(P,A):Os("canvas")}function v(P,A,X){let K=1,ne=vt(P);if((ne.width>X||ne.height>X)&&(K=X/Math.max(ne.width,ne.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let $=Math.floor(K*ne.width),Ne=Math.floor(K*ne.height);f===void 0&&(f=g($,Ne));let de=A?g($,Ne):f;return de.width=$,de.height=Ne,de.getContext("2d").drawImage(P,0,0,$,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+$+"x"+Ne+")."),de}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),P;return P}function p(P){return P.generateMipmaps}function l(P){n.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(P,A,X,K,ne=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let $=A;if(A===n.RED&&(X===n.FLOAT&&($=n.R32F),X===n.HALF_FLOAT&&($=n.R16F),X===n.UNSIGNED_BYTE&&($=n.R8)),A===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&($=n.R8UI),X===n.UNSIGNED_SHORT&&($=n.R16UI),X===n.UNSIGNED_INT&&($=n.R32UI),X===n.BYTE&&($=n.R8I),X===n.SHORT&&($=n.R16I),X===n.INT&&($=n.R32I)),A===n.RG&&(X===n.FLOAT&&($=n.RG32F),X===n.HALF_FLOAT&&($=n.RG16F),X===n.UNSIGNED_BYTE&&($=n.RG8)),A===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&($=n.RG8UI),X===n.UNSIGNED_SHORT&&($=n.RG16UI),X===n.UNSIGNED_INT&&($=n.RG32UI),X===n.BYTE&&($=n.RG8I),X===n.SHORT&&($=n.RG16I),X===n.INT&&($=n.RG32I)),A===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&($=n.RGB8UI),X===n.UNSIGNED_SHORT&&($=n.RGB16UI),X===n.UNSIGNED_INT&&($=n.RGB32UI),X===n.BYTE&&($=n.RGB8I),X===n.SHORT&&($=n.RGB16I),X===n.INT&&($=n.RGB32I)),A===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&($=n.RGBA8UI),X===n.UNSIGNED_SHORT&&($=n.RGBA16UI),X===n.UNSIGNED_INT&&($=n.RGBA32UI),X===n.BYTE&&($=n.RGBA8I),X===n.SHORT&&($=n.RGBA16I),X===n.INT&&($=n.RGBA32I)),A===n.RGB&&(X===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),A===n.RGBA){let Ne=ne?Ns:it.getTransfer(K);X===n.FLOAT&&($=n.RGBA32F),X===n.HALF_FLOAT&&($=n.RGBA16F),X===n.UNSIGNED_BYTE&&($=Ne===ft?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function _(P,A){let X;return P?A===null||A===nr||A===ds?X=n.DEPTH24_STENCIL8:A===ai?X=n.DEPTH32F_STENCIL8:A===us&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===nr||A===ds?X=n.DEPTH_COMPONENT24:A===ai?X=n.DEPTH_COMPONENT32F:A===us&&(X=n.DEPTH_COMPONENT16),X}function M(P,A){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Nn&&P.minFilter!==Jn?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function y(P){let A=P.target;A.removeEventListener("dispose",y),T(A),A.isVideoTexture&&u.delete(A)}function w(P){let A=P.target;A.removeEventListener("dispose",w),E(A)}function T(P){let A=i.get(P);if(A.__webglInit===void 0)return;let X=P.source,K=d.get(X);if(K){let ne=K[A.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&b(P),Object.keys(K).length===0&&d.delete(X)}i.remove(P)}function b(P){let A=i.get(P);n.deleteTexture(A.__webglTexture);let X=P.source,K=d.get(X);delete K[A.__cacheKey],o.memory.textures--}function E(P){let A=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(A.__webglFramebuffer[K]))for(let ne=0;ne<A.__webglFramebuffer[K].length;ne++)n.deleteFramebuffer(A.__webglFramebuffer[K][ne]);else n.deleteFramebuffer(A.__webglFramebuffer[K]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[K])}else{if(Array.isArray(A.__webglFramebuffer))for(let K=0;K<A.__webglFramebuffer.length;K++)n.deleteFramebuffer(A.__webglFramebuffer[K]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let K=0;K<A.__webglColorRenderbuffer.length;K++)A.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[K]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let X=P.textures;for(let K=0,ne=X.length;K<ne;K++){let $=i.get(X[K]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(X[K])}i.remove(P)}let R=0;function I(){R=0}function D(){let P=R;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),R+=1,P}function N(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function z(P,A){let X=i.get(P);if(P.isVideoTexture&&ke(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&X.__version!==P.version){let K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(X,P,A);return}}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+A)}function k(P,A){let X=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){U(X,P,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+A)}function Z(P,A){let X=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){U(X,P,A);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+A)}function W(P,A){let X=i.get(P);if(P.version>0&&X.__version!==P.version){G(X,P,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+A)}let ee={[oa]:n.REPEAT,[Yi]:n.CLAMP_TO_EDGE,[aa]:n.MIRRORED_REPEAT},te={[Nn]:n.NEAREST,[df]:n.NEAREST_MIPMAP_NEAREST,[to]:n.NEAREST_MIPMAP_LINEAR,[Jn]:n.LINEAR,[Ba]:n.LINEAR_MIPMAP_NEAREST,[tr]:n.LINEAR_MIPMAP_LINEAR},V={[xf]:n.NEVER,[wf]:n.ALWAYS,[yf]:n.LESS,[Jc]:n.LEQUAL,[_f]:n.EQUAL,[bf]:n.GEQUAL,[Mf]:n.GREATER,[Sf]:n.NOTEQUAL};function Q(P,A){if(A.type===ai&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Jn||A.magFilter===Ba||A.magFilter===to||A.magFilter===tr||A.minFilter===Jn||A.minFilter===Ba||A.minFilter===to||A.minFilter===tr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,ee[A.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,ee[A.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,ee[A.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,te[A.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,te[A.minFilter]),A.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,V[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Nn||A.minFilter!==to&&A.minFilter!==tr||A.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function ce(P,A){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",y));let K=A.source,ne=d.get(K);ne===void 0&&(ne={},d.set(K,ne));let $=N(A);if($!==P.__cacheKey){ne[$]===void 0&&(ne[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ne[$].usedTimes++;let Ne=ne[P.__cacheKey];Ne!==void 0&&(ne[P.__cacheKey].usedTimes--,Ne.usedTimes===0&&b(A)),P.__cacheKey=$,P.__webglTexture=ne[$].texture}return X}function he(P,A,X){return Math.floor(Math.floor(P/X)/A)}function fe(P,A,X,K){let $=P.updateRanges;if($.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,X,K,A.data);else{$.sort((ae,Me)=>ae.start-Me.start);let Ne=0;for(let ae=1;ae<$.length;ae++){let Me=$[Ne],Xe=$[ae],Ue=Me.start+Me.count,ye=he(Xe.start,A.width,4),Ke=he(Me.start,A.width,4);Xe.start<=Ue+1&&ye===Ke&&he(Xe.start+Xe.count-1,A.width,4)===ye?Me.count=Math.max(Me.count,Xe.start+Xe.count-Me.start):(++Ne,$[Ne]=Xe)}$.length=Ne+1;let de=n.getParameter(n.UNPACK_ROW_LENGTH),Le=n.getParameter(n.UNPACK_SKIP_PIXELS),De=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let ae=0,Me=$.length;ae<Me;ae++){let Xe=$[ae],Ue=Math.floor(Xe.start/4),ye=Math.ceil(Xe.count/4),Ke=Ue%A.width,F=Math.floor(Ue/A.width),le=ye,me=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ke),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),t.texSubImage2D(n.TEXTURE_2D,0,Ke,F,le,me,X,K,A.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,de),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Le),n.pixelStorei(n.UNPACK_SKIP_ROWS,De)}}function U(P,A,X){let K=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(K=n.TEXTURE_3D);let ne=ce(P,A),$=A.source;t.bindTexture(K,P.__webglTexture,n.TEXTURE0+X);let Ne=i.get($);if($.version!==Ne.__version||ne===!0){t.activeTexture(n.TEXTURE0+X);let de=it.getPrimaries(it.workingColorSpace),Le=A.colorSpace===Li?null:it.getPrimaries(A.colorSpace),De=A.colorSpace===Li||de===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let ae=v(A.image,!1,r.maxTextureSize);ae=Ut(A,ae);let Me=s.convert(A.format,A.colorSpace),Xe=s.convert(A.type),Ue=S(A.internalFormat,Me,Xe,A.colorSpace,A.isVideoTexture);Q(K,A);let ye,Ke=A.mipmaps,F=A.isVideoTexture!==!0,le=Ne.__version===void 0||ne===!0,me=$.dataReady,Ae=M(A,ae);if(A.isDepthTexture)Ue=_(A.format===ps,A.type),le&&(F?t.texStorage2D(n.TEXTURE_2D,1,Ue,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,Ue,ae.width,ae.height,0,Me,Xe,null));else if(A.isDataTexture)if(Ke.length>0){F&&le&&t.texStorage2D(n.TEXTURE_2D,Ae,Ue,Ke[0].width,Ke[0].height);for(let se=0,j=Ke.length;se<j;se++)ye=Ke[se],F?me&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,ye.width,ye.height,Me,Xe,ye.data):t.texImage2D(n.TEXTURE_2D,se,Ue,ye.width,ye.height,0,Me,Xe,ye.data);A.generateMipmaps=!1}else F?(le&&t.texStorage2D(n.TEXTURE_2D,Ae,Ue,ae.width,ae.height),me&&fe(A,ae,Me,Xe)):t.texImage2D(n.TEXTURE_2D,0,Ue,ae.width,ae.height,0,Me,Xe,ae.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){F&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,Ue,Ke[0].width,Ke[0].height,ae.depth);for(let se=0,j=Ke.length;se<j;se++)if(ye=Ke[se],A.format!==Bn)if(Me!==null)if(F){if(me)if(A.layerUpdates.size>0){let Ie=nh(ye.width,ye.height,A.format,A.type);for(let Je of A.layerUpdates){let gt=ye.data.subarray(Je*Ie/ye.data.BYTES_PER_ELEMENT,(Je+1)*Ie/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,Je,ye.width,ye.height,1,Me,gt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,ye.width,ye.height,ae.depth,Me,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,Ue,ye.width,ye.height,ae.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,ye.width,ye.height,ae.depth,Me,Xe,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,Ue,ye.width,ye.height,ae.depth,0,Me,Xe,ye.data)}else{F&&le&&t.texStorage2D(n.TEXTURE_2D,Ae,Ue,Ke[0].width,Ke[0].height);for(let se=0,j=Ke.length;se<j;se++)ye=Ke[se],A.format!==Bn?Me!==null?F?me&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,ye.width,ye.height,Me,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,se,Ue,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?me&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,ye.width,ye.height,Me,Xe,ye.data):t.texImage2D(n.TEXTURE_2D,se,Ue,ye.width,ye.height,0,Me,Xe,ye.data)}else if(A.isDataArrayTexture)if(F){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,Ue,ae.width,ae.height,ae.depth),me)if(A.layerUpdates.size>0){let se=nh(ae.width,ae.height,A.format,A.type);for(let j of A.layerUpdates){let Ie=ae.data.subarray(j*se/ae.data.BYTES_PER_ELEMENT,(j+1)*se/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,ae.width,ae.height,1,Me,Xe,Ie)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Me,Xe,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ue,ae.width,ae.height,ae.depth,0,Me,Xe,ae.data);else if(A.isData3DTexture)F?(le&&t.texStorage3D(n.TEXTURE_3D,Ae,Ue,ae.width,ae.height,ae.depth),me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Me,Xe,ae.data)):t.texImage3D(n.TEXTURE_3D,0,Ue,ae.width,ae.height,ae.depth,0,Me,Xe,ae.data);else if(A.isFramebufferTexture){if(le)if(F)t.texStorage2D(n.TEXTURE_2D,Ae,Ue,ae.width,ae.height);else{let se=ae.width,j=ae.height;for(let Ie=0;Ie<Ae;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,Ue,se,j,0,Me,Xe,null),se>>=1,j>>=1}}else if(Ke.length>0){if(F&&le){let se=vt(Ke[0]);t.texStorage2D(n.TEXTURE_2D,Ae,Ue,se.width,se.height)}for(let se=0,j=Ke.length;se<j;se++)ye=Ke[se],F?me&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Me,Xe,ye):t.texImage2D(n.TEXTURE_2D,se,Ue,Me,Xe,ye);A.generateMipmaps=!1}else if(F){if(le){let se=vt(ae);t.texStorage2D(n.TEXTURE_2D,Ae,Ue,se.width,se.height)}me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,Xe,ae)}else t.texImage2D(n.TEXTURE_2D,0,Ue,Me,Xe,ae);p(A)&&l(K),Ne.__version=$.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function G(P,A,X){if(A.image.length!==6)return;let K=ce(P,A),ne=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+X);let $=i.get(ne);if(ne.version!==$.__version||K===!0){t.activeTexture(n.TEXTURE0+X);let Ne=it.getPrimaries(it.workingColorSpace),de=A.colorSpace===Li?null:it.getPrimaries(A.colorSpace),Le=A.colorSpace===Li||Ne===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let De=A.isCompressedTexture||A.image[0].isCompressedTexture,ae=A.image[0]&&A.image[0].isDataTexture,Me=[];for(let j=0;j<6;j++)!De&&!ae?Me[j]=v(A.image[j],!0,r.maxCubemapSize):Me[j]=ae?A.image[j].image:A.image[j],Me[j]=Ut(A,Me[j]);let Xe=Me[0],Ue=s.convert(A.format,A.colorSpace),ye=s.convert(A.type),Ke=S(A.internalFormat,Ue,ye,A.colorSpace),F=A.isVideoTexture!==!0,le=$.__version===void 0||K===!0,me=ne.dataReady,Ae=M(A,Xe);Q(n.TEXTURE_CUBE_MAP,A);let se;if(De){F&&le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,Ke,Xe.width,Xe.height);for(let j=0;j<6;j++){se=Me[j].mipmaps;for(let Ie=0;Ie<se.length;Ie++){let Je=se[Ie];A.format!==Bn?Ue!==null?F?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ie,0,0,Je.width,Je.height,Ue,Je.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ie,Ke,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ie,0,0,Je.width,Je.height,Ue,ye,Je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ie,Ke,Je.width,Je.height,0,Ue,ye,Je.data)}}}else{if(se=A.mipmaps,F&&le){se.length>0&&Ae++;let j=vt(Me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,Ke,j.width,j.height)}for(let j=0;j<6;j++)if(ae){F?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Me[j].width,Me[j].height,Ue,ye,Me[j].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ke,Me[j].width,Me[j].height,0,Ue,ye,Me[j].data);for(let Ie=0;Ie<se.length;Ie++){let gt=se[Ie].image[j].image;F?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ie+1,0,0,gt.width,gt.height,Ue,ye,gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ie+1,Ke,gt.width,gt.height,0,Ue,ye,gt.data)}}else{F?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ue,ye,Me[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ke,Ue,ye,Me[j]);for(let Ie=0;Ie<se.length;Ie++){let Je=se[Ie];F?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ie+1,0,0,Ue,ye,Je.image[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ie+1,Ke,Ue,ye,Je.image[j])}}}p(A)&&l(n.TEXTURE_CUBE_MAP),$.__version=ne.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function J(P,A,X,K,ne,$){let Ne=s.convert(X.format,X.colorSpace),de=s.convert(X.type),Le=S(X.internalFormat,Ne,de,X.colorSpace),De=i.get(A),ae=i.get(X);if(ae.__renderTarget=A,!De.__hasExternalTextures){let Me=Math.max(1,A.width>>$),Xe=Math.max(1,A.height>>$);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,$,Le,Me,Xe,A.depth,0,Ne,de,null):t.texImage2D(ne,$,Le,Me,Xe,0,Ne,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Te(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,ne,ae.__webglTexture,0,st(A)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,ne,ae.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(P,A,X){if(n.bindRenderbuffer(n.RENDERBUFFER,P),A.depthBuffer){let K=A.depthTexture,ne=K&&K.isDepthTexture?K.type:null,$=_(A.stencilBuffer,ne),Ne=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=st(A);Te(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de,$,A.width,A.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,de,$,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,$,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ne,n.RENDERBUFFER,P)}else{let K=A.textures;for(let ne=0;ne<K.length;ne++){let $=K[ne],Ne=s.convert($.format,$.colorSpace),de=s.convert($.type),Le=S($.internalFormat,Ne,de,$.colorSpace),De=st(A);X&&Te(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,De,Le,A.width,A.height):Te(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De,Le,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Le,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pe(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(A.depthTexture);K.__renderTarget=A,(!K.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),z(A.depthTexture,0);let ne=K.__webglTexture,$=st(A);if(A.depthTexture.format===es)Te(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(A.depthTexture.format===ps)Te(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Pe(P){let A=i.get(P),X=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let K=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),K){let ne=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,K.removeEventListener("dispose",ne)};K.addEventListener("dispose",ne),A.__depthDisposeCallback=ne}A.__boundDepthTexture=K}if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let K=P.texture.mipmaps;K&&K.length>0?pe(A.__webglFramebuffer[0],P):pe(A.__webglFramebuffer,P)}else if(X){A.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[K]),A.__webglDepthbuffer[K]===void 0)A.__webglDepthbuffer[K]=n.createRenderbuffer(),ie(A.__webglDepthbuffer[K],P,!1);else{let ne=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=A.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,$)}}else{let K=P.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),ie(A.__webglDepthbuffer,P,!1);else{let ne=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,$)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(P,A,X){let K=i.get(P);A!==void 0&&J(K.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Pe(P)}function L(P){let A=P.texture,X=i.get(P),K=i.get(A);P.addEventListener("dispose",w);let ne=P.textures,$=P.isWebGLCubeRenderTarget===!0,Ne=ne.length>1;if(Ne||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=A.version,o.memory.textures++),$){X.__webglFramebuffer=[];for(let de=0;de<6;de++)if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer[de]=[];for(let Le=0;Le<A.mipmaps.length;Le++)X.__webglFramebuffer[de][Le]=n.createFramebuffer()}else X.__webglFramebuffer[de]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer=[];for(let de=0;de<A.mipmaps.length;de++)X.__webglFramebuffer[de]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Ne)for(let de=0,Le=ne.length;de<Le;de++){let De=i.get(ne[de]);De.__webglTexture===void 0&&(De.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Te(P)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let de=0;de<ne.length;de++){let Le=ne[de];X.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[de]);let De=s.convert(Le.format,Le.colorSpace),ae=s.convert(Le.type),Me=S(Le.internalFormat,De,ae,Le.colorSpace,P.isXRRenderTarget===!0),Xe=st(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe,Me,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,X.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),ie(X.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),Q(n.TEXTURE_CUBE_MAP,A);for(let de=0;de<6;de++)if(A.mipmaps&&A.mipmaps.length>0)for(let Le=0;Le<A.mipmaps.length;Le++)J(X.__webglFramebuffer[de][Le],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Le);else J(X.__webglFramebuffer[de],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);p(A)&&l(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let de=0,Le=ne.length;de<Le;de++){let De=ne[de],ae=i.get(De),Me=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Me=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,ae.__webglTexture),Q(Me,De),J(X.__webglFramebuffer,P,De,n.COLOR_ATTACHMENT0+de,Me,0),p(De)&&l(Me)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(de=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,K.__webglTexture),Q(de,A),A.mipmaps&&A.mipmaps.length>0)for(let Le=0;Le<A.mipmaps.length;Le++)J(X.__webglFramebuffer[Le],P,A,n.COLOR_ATTACHMENT0,de,Le);else J(X.__webglFramebuffer,P,A,n.COLOR_ATTACHMENT0,de,0);p(A)&&l(de),t.unbindTexture()}P.depthBuffer&&Pe(P)}function Ye(P){let A=P.textures;for(let X=0,K=A.length;X<K;X++){let ne=A[X];if(p(ne)){let $=x(P),Ne=i.get(ne).__webglTexture;t.bindTexture($,Ne),l($),t.unbindTexture()}}}let ge=[],we=[];function Se(P){if(P.samples>0){if(Te(P)===!1){let A=P.textures,X=P.width,K=P.height,ne=n.COLOR_BUFFER_BIT,$=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=i.get(P),de=A.length>1;if(de)for(let De=0;De<A.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer);let Le=P.texture.mipmaps;Le&&Le.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let De=0;De<A.length;De++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),de){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[De]);let ae=i.get(A[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,X,K,0,0,X,K,ne,n.NEAREST),c===!0&&(ge.length=0,we.length=0,ge.push(n.COLOR_ATTACHMENT0+De),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ge.push($),we.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,we)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let De=0;De<A.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[De]);let ae=i.get(A[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let A=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function st(P){return Math.min(r.maxSamples,P.samples)}function Te(P){let A=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ke(P){let A=o.render.frame;u.get(P)!==A&&(u.set(P,A),P.update())}function Ut(P,A){let X=P.colorSpace,K=P.format,ne=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==xr&&X!==Li&&(it.getTransfer(X)===ft?(K!==Bn||ne!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),A}function vt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=z,this.setTexture2DArray=k,this.setTexture3D=Z,this.setTextureCube=W,this.rebindTextures=tt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=J,this.useMultisampledRTT=Te}function by(n,e){function t(i,r=Li){let s,o=it.getTransfer(r);if(i===oi)return n.UNSIGNED_BYTE;if(i===za)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Va)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vc)return n.BYTE;if(i===Hc)return n.SHORT;if(i===us)return n.UNSIGNED_SHORT;if(i===ka)return n.INT;if(i===nr)return n.UNSIGNED_INT;if(i===ai)return n.FLOAT;if(i===fs)return n.HALF_FLOAT;if(i===Xc)return n.ALPHA;if(i===qc)return n.RGB;if(i===Bn)return n.RGBA;if(i===es)return n.DEPTH_COMPONENT;if(i===ps)return n.DEPTH_STENCIL;if(i===Yc)return n.RED;if(i===Ha)return n.RED_INTEGER;if(i===Zc)return n.RG;if(i===Ga)return n.RG_INTEGER;if(i===Wa)return n.RGBA_INTEGER;if(i===no||i===io||i===ro||i===so)if(o===ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===no)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===so)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===no)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===io)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ro)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===so)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xa||i===qa||i===Ya||i===Za)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Xa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ya)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Za)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ja||i===$a||i===Ka)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ja||i===$a)return o===ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ka)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ja||i===Qa||i===el||i===tl||i===nl||i===il||i===rl||i===sl||i===ol||i===al||i===ll||i===cl||i===hl||i===ul)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ja)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qa)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===el)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tl)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nl)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===il)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rl)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sl)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ol)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===al)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ll)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cl)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hl)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ul)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fl||i===dl||i===pl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===fl)return o===ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ml||i===gl||i===vl||i===xl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ml)return s.COMPRESSED_RED_RGTC1_EXT;if(i===gl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ds?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var wy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ty=`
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

}`,mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new qs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Jt({vertexShader:wy,fragmentShader:Ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new Kn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gh=class extends Ci{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,h=null,u=null,f=null,d=null,m=null,g=null,v=typeof XRWebGLBinding<"u",p=new mh,l={},x=t.getContextAttributes(),S=null,_=null,M=[],y=[],w=new at,T=null,b=new Zt;b.viewport=new St;let E=new Zt;E.viewport=new St;let R=[b,E],I=new Ea,D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let G=M[U];return G===void 0&&(G=new os,M[U]=G),G.getTargetRaySpace()},this.getControllerGrip=function(U){let G=M[U];return G===void 0&&(G=new os,M[U]=G),G.getGripSpace()},this.getHand=function(U){let G=M[U];return G===void 0&&(G=new os,M[U]=G),G.getHandSpace()};function z(U){let G=y.indexOf(U.inputSource);if(G===-1)return;let J=M[G];J!==void 0&&(J.update(U.inputSource,U.frame,h||o),J.dispatchEvent({type:U.type,data:U.inputSource}))}function k(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",Z);for(let U=0;U<M.length;U++){let G=y[U];G!==null&&(y[U]=null,M[U].disconnect(G))}D=null,N=null,p.reset();for(let U in l)delete l[U];e.setRenderTarget(S),m=null,d=null,f=null,r=null,_=null,fe.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){s=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(U){h=U},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(U){if(r=U,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",k),r.addEventListener("inputsourceschange",Z),x.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,ie=null,pe=null;x.depth&&(pe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=x.stencil?ps:es,ie=x.stencil?ds:nr);let Pe={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Pe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Fn(d.textureWidth,d.textureHeight,{format:Bn,type:oi,depthTexture:new yr(d.textureWidth,d.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let J={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,J),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new Fn(m.framebufferWidth,m.framebufferHeight,{format:Bn,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await r.requestReferenceSpace(a),fe.setContext(r),fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(U){for(let G=0;G<U.removed.length;G++){let J=U.removed[G],ie=y.indexOf(J);ie>=0&&(y[ie]=null,M[ie].disconnect(J))}for(let G=0;G<U.added.length;G++){let J=U.added[G],ie=y.indexOf(J);if(ie===-1){for(let Pe=0;Pe<M.length;Pe++)if(Pe>=y.length){y.push(J),ie=Pe;break}else if(y[Pe]===null){y[Pe]=J,ie=Pe;break}if(ie===-1)break}let pe=M[ie];pe&&pe.connect(J)}}let W=new O,ee=new O;function te(U,G,J){W.setFromMatrixPosition(G.matrixWorld),ee.setFromMatrixPosition(J.matrixWorld);let ie=W.distanceTo(ee),pe=G.projectionMatrix.elements,Pe=J.projectionMatrix.elements,tt=pe[14]/(pe[10]-1),L=pe[14]/(pe[10]+1),Ye=(pe[9]+1)/pe[5],ge=(pe[9]-1)/pe[5],we=(pe[8]-1)/pe[0],Se=(Pe[8]+1)/Pe[0],st=tt*we,Te=tt*Se,ke=ie/(-we+Se),Ut=ke*-we;if(G.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Ut),U.translateZ(ke),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),pe[10]===-1)U.projectionMatrix.copy(G.projectionMatrix),U.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let vt=tt+ke,P=L+ke,A=st-Ut,X=Te+(ie-Ut),K=Ye*L/P*vt,ne=ge*L/P*vt;U.projectionMatrix.makePerspective(A,X,K,ne,vt,P),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function V(U,G){G===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(G.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(r===null)return;let G=U.near,J=U.far;p.texture!==null&&(p.depthNear>0&&(G=p.depthNear),p.depthFar>0&&(J=p.depthFar)),I.near=E.near=b.near=G,I.far=E.far=b.far=J,(D!==I.near||N!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,N=I.far),I.layers.mask=U.layers.mask|6,b.layers.mask=I.layers.mask&3,E.layers.mask=I.layers.mask&5;let ie=U.parent,pe=I.cameras;V(I,ie);for(let Pe=0;Pe<pe.length;Pe++)V(pe[Pe],ie);pe.length===2?te(I,b,E):I.projectionMatrix.copy(b.projectionMatrix),Q(U,I,ie)};function Q(U,G,J){J===null?U.matrix.copy(G.matrixWorld):(U.matrix.copy(J.matrixWorld),U.matrix.invert(),U.matrix.multiply(G.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(G.projectionMatrix),U.projectionMatrixInverse.copy(G.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=ts*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(U){c=U,d!==null&&(d.fixedFoveation=U),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=U)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(U){return l[U]};let ce=null;function he(U,G){if(u=G.getViewerPose(h||o),g=G,u!==null){let J=u.views;m!==null&&(e.setRenderTargetFramebuffer(_,m.framebuffer),e.setRenderTarget(_));let ie=!1;J.length!==I.cameras.length&&(I.cameras.length=0,ie=!0);for(let L=0;L<J.length;L++){let Ye=J[L],ge=null;if(m!==null)ge=m.getViewport(Ye);else{let Se=f.getViewSubImage(d,Ye);ge=Se.viewport,L===0&&(e.setRenderTargetTextures(_,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(_))}let we=R[L];we===void 0&&(we=new Zt,we.layers.enable(L),we.viewport=new St,R[L]=we),we.matrix.fromArray(Ye.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(Ye.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(ge.x,ge.y,ge.width,ge.height),L===0&&(I.matrix.copy(we.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ie===!0&&I.cameras.push(we)}let pe=r.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let L=f.getDepthInformation(J[0]);L&&L.isValid&&L.texture&&p.init(L,r.renderState)}if(pe&&pe.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let L=0;L<J.length;L++){let Ye=J[L].camera;if(Ye){let ge=l[Ye];ge||(ge=new qs,l[Ye]=ge);let we=f.getCameraImage(Ye);ge.sourceTexture=we}}}}for(let J=0;J<M.length;J++){let ie=y[J],pe=M[J];ie!==null&&pe!==void 0&&pe.update(ie,G,h||o)}ce&&ce(U,G),G.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:G}),g=null}let fe=new Qf;fe.setAnimationLoop(he),this.setAnimationLoop=function(U){ce=U},this.dispose=function(){}}},Tr=new On,Ey=new nt;function Ay(n,e){function t(p,l){p.matrixAutoUpdate===!0&&p.updateMatrix(),l.value.copy(p.matrix)}function i(p,l){l.color.getRGB(p.fogColor.value,Qc(n)),l.isFog?(p.fogNear.value=l.near,p.fogFar.value=l.far):l.isFogExp2&&(p.fogDensity.value=l.density)}function r(p,l,x,S,_){l.isMeshBasicMaterial||l.isMeshLambertMaterial?s(p,l):l.isMeshToonMaterial?(s(p,l),f(p,l)):l.isMeshPhongMaterial?(s(p,l),u(p,l)):l.isMeshStandardMaterial?(s(p,l),d(p,l),l.isMeshPhysicalMaterial&&m(p,l,_)):l.isMeshMatcapMaterial?(s(p,l),g(p,l)):l.isMeshDepthMaterial?s(p,l):l.isMeshDistanceMaterial?(s(p,l),v(p,l)):l.isMeshNormalMaterial?s(p,l):l.isLineBasicMaterial?(o(p,l),l.isLineDashedMaterial&&a(p,l)):l.isPointsMaterial?c(p,l,x,S):l.isSpriteMaterial?h(p,l):l.isShadowMaterial?(p.color.value.copy(l.color),p.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function s(p,l){p.opacity.value=l.opacity,l.color&&p.diffuse.value.copy(l.color),l.emissive&&p.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(p.map.value=l.map,t(l.map,p.mapTransform)),l.alphaMap&&(p.alphaMap.value=l.alphaMap,t(l.alphaMap,p.alphaMapTransform)),l.bumpMap&&(p.bumpMap.value=l.bumpMap,t(l.bumpMap,p.bumpMapTransform),p.bumpScale.value=l.bumpScale,l.side===ln&&(p.bumpScale.value*=-1)),l.normalMap&&(p.normalMap.value=l.normalMap,t(l.normalMap,p.normalMapTransform),p.normalScale.value.copy(l.normalScale),l.side===ln&&p.normalScale.value.negate()),l.displacementMap&&(p.displacementMap.value=l.displacementMap,t(l.displacementMap,p.displacementMapTransform),p.displacementScale.value=l.displacementScale,p.displacementBias.value=l.displacementBias),l.emissiveMap&&(p.emissiveMap.value=l.emissiveMap,t(l.emissiveMap,p.emissiveMapTransform)),l.specularMap&&(p.specularMap.value=l.specularMap,t(l.specularMap,p.specularMapTransform)),l.alphaTest>0&&(p.alphaTest.value=l.alphaTest);let x=e.get(l),S=x.envMap,_=x.envMapRotation;S&&(p.envMap.value=S,Tr.copy(_),Tr.x*=-1,Tr.y*=-1,Tr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Tr.y*=-1,Tr.z*=-1),p.envMapRotation.value.setFromMatrix4(Ey.makeRotationFromEuler(Tr)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=l.reflectivity,p.ior.value=l.ior,p.refractionRatio.value=l.refractionRatio),l.lightMap&&(p.lightMap.value=l.lightMap,p.lightMapIntensity.value=l.lightMapIntensity,t(l.lightMap,p.lightMapTransform)),l.aoMap&&(p.aoMap.value=l.aoMap,p.aoMapIntensity.value=l.aoMapIntensity,t(l.aoMap,p.aoMapTransform))}function o(p,l){p.diffuse.value.copy(l.color),p.opacity.value=l.opacity,l.map&&(p.map.value=l.map,t(l.map,p.mapTransform))}function a(p,l){p.dashSize.value=l.dashSize,p.totalSize.value=l.dashSize+l.gapSize,p.scale.value=l.scale}function c(p,l,x,S){p.diffuse.value.copy(l.color),p.opacity.value=l.opacity,p.size.value=l.size*x,p.scale.value=S*.5,l.map&&(p.map.value=l.map,t(l.map,p.uvTransform)),l.alphaMap&&(p.alphaMap.value=l.alphaMap,t(l.alphaMap,p.alphaMapTransform)),l.alphaTest>0&&(p.alphaTest.value=l.alphaTest)}function h(p,l){p.diffuse.value.copy(l.color),p.opacity.value=l.opacity,p.rotation.value=l.rotation,l.map&&(p.map.value=l.map,t(l.map,p.mapTransform)),l.alphaMap&&(p.alphaMap.value=l.alphaMap,t(l.alphaMap,p.alphaMapTransform)),l.alphaTest>0&&(p.alphaTest.value=l.alphaTest)}function u(p,l){p.specular.value.copy(l.specular),p.shininess.value=Math.max(l.shininess,1e-4)}function f(p,l){l.gradientMap&&(p.gradientMap.value=l.gradientMap)}function d(p,l){p.metalness.value=l.metalness,l.metalnessMap&&(p.metalnessMap.value=l.metalnessMap,t(l.metalnessMap,p.metalnessMapTransform)),p.roughness.value=l.roughness,l.roughnessMap&&(p.roughnessMap.value=l.roughnessMap,t(l.roughnessMap,p.roughnessMapTransform)),l.envMap&&(p.envMapIntensity.value=l.envMapIntensity)}function m(p,l,x){p.ior.value=l.ior,l.sheen>0&&(p.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),p.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(p.sheenColorMap.value=l.sheenColorMap,t(l.sheenColorMap,p.sheenColorMapTransform)),l.sheenRoughnessMap&&(p.sheenRoughnessMap.value=l.sheenRoughnessMap,t(l.sheenRoughnessMap,p.sheenRoughnessMapTransform))),l.clearcoat>0&&(p.clearcoat.value=l.clearcoat,p.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(p.clearcoatMap.value=l.clearcoatMap,t(l.clearcoatMap,p.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,t(l.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(p.clearcoatNormalMap.value=l.clearcoatNormalMap,t(l.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===ln&&p.clearcoatNormalScale.value.negate())),l.dispersion>0&&(p.dispersion.value=l.dispersion),l.iridescence>0&&(p.iridescence.value=l.iridescence,p.iridescenceIOR.value=l.iridescenceIOR,p.iridescenceThicknessMinimum.value=l.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=l.iridescenceThicknessRange[1],l.iridescenceMap&&(p.iridescenceMap.value=l.iridescenceMap,t(l.iridescenceMap,p.iridescenceMapTransform)),l.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=l.iridescenceThicknessMap,t(l.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),l.transmission>0&&(p.transmission.value=l.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),l.transmissionMap&&(p.transmissionMap.value=l.transmissionMap,t(l.transmissionMap,p.transmissionMapTransform)),p.thickness.value=l.thickness,l.thicknessMap&&(p.thicknessMap.value=l.thicknessMap,t(l.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=l.attenuationDistance,p.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(p.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(p.anisotropyMap.value=l.anisotropyMap,t(l.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=l.specularIntensity,p.specularColor.value.copy(l.specularColor),l.specularColorMap&&(p.specularColorMap.value=l.specularColorMap,t(l.specularColorMap,p.specularColorMapTransform)),l.specularIntensityMap&&(p.specularIntensityMap.value=l.specularIntensityMap,t(l.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,l){l.matcap&&(p.matcap.value=l.matcap)}function v(p,l){let x=e.get(l).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Cy(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,S){let _=S.program;i.uniformBlockBinding(x,_)}function h(x,S){let _=r[x.id];_===void 0&&(g(x),_=u(x),r[x.id]=_,x.addEventListener("dispose",p));let M=S.program;i.updateUBOMapping(x,M);let y=e.render.frame;s[x.id]!==y&&(d(x),s[x.id]=y)}function u(x){let S=f();x.__bindingPointIndex=S;let _=n.createBuffer(),M=x.__size,y=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,M,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,_),_}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let S=r[x.id],_=x.uniforms,M=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let y=0,w=_.length;y<w;y++){let T=Array.isArray(_[y])?_[y]:[_[y]];for(let b=0,E=T.length;b<E;b++){let R=T[b];if(m(R,y,b,M)===!0){let I=R.__offset,D=Array.isArray(R.value)?R.value:[R.value],N=0;for(let z=0;z<D.length;z++){let k=D[z],Z=v(k);typeof k=="number"||typeof k=="boolean"?(R.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,I+N,R.__data)):k.isMatrix3?(R.__data[0]=k.elements[0],R.__data[1]=k.elements[1],R.__data[2]=k.elements[2],R.__data[3]=0,R.__data[4]=k.elements[3],R.__data[5]=k.elements[4],R.__data[6]=k.elements[5],R.__data[7]=0,R.__data[8]=k.elements[6],R.__data[9]=k.elements[7],R.__data[10]=k.elements[8],R.__data[11]=0):(k.toArray(R.__data,N),N+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(x,S,_,M){let y=x.value,w=S+"_"+_;if(M[w]===void 0)return typeof y=="number"||typeof y=="boolean"?M[w]=y:M[w]=y.clone(),!0;{let T=M[w];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return M[w]=y,!0}else if(T.equals(y)===!1)return T.copy(y),!0}return!1}function g(x){let S=x.uniforms,_=0,M=16;for(let w=0,T=S.length;w<T;w++){let b=Array.isArray(S[w])?S[w]:[S[w]];for(let E=0,R=b.length;E<R;E++){let I=b[E],D=Array.isArray(I.value)?I.value:[I.value];for(let N=0,z=D.length;N<z;N++){let k=D[N],Z=v(k),W=_%M,ee=W%Z.boundary,te=W+ee;_+=ee,te!==0&&M-te<Z.storage&&(_+=M-te),I.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=Z.storage}}}let y=_%M;return y>0&&(_+=M-y),x.__size=_,x.__cache={},this}function v(x){let S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=48,S.storage=48):x.isMatrix4?(S.boundary=64,S.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),S}function p(x){let S=x.target;S.removeEventListener("dispose",p);let _=o.indexOf(S.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function l(){for(let x in r)n.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:c,update:h,dispose:l}}var bl=class{constructor(e={}){let{canvas:t=Tf(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),v=new Int32Array(4),p=null,l=null,x=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,M=!1;this._outputColorSpace=Ft;let y=0,w=0,T=null,b=-1,E=null,R=new St,I=new St,D=null,N=new Ve(0),z=0,k=t.width,Z=t.height,W=1,ee=null,te=null,V=new St(0,0,k,Z),Q=new St(0,0,k,Z),ce=!1,he=new Ws,fe=!1,U=!1,G=new nt,J=new O,ie=new St,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function tt(){return T===null?W:1}let L=i;function Ye(C,B){return t.getContext(C,B)}try{let C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",se,!1),L===null){let B="webgl2";if(L=Ye(B,C),L===null)throw Ye(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ge,we,Se,st,Te,ke,Ut,vt,P,A,X,K,ne,$,Ne,de,Le,De,ae,Me,Xe,Ue,ye,Ke;function F(){ge=new qv(L),ge.init(),Ue=new by(L,ge),we=new kv(L,ge,e,Ue),Se=new My(L,ge),we.reversedDepthBuffer&&d&&Se.buffers.depth.setReversed(!0),st=new Jv(L),Te=new ly,ke=new Sy(L,ge,Se,Te,we,Ue,st),Ut=new Vv(_),vt=new Xv(_),P=new tg(L),ye=new Ov(L,P),A=new Yv(L,P,st,ye),X=new Kv(L,A,P,st),ae=new $v(L,we,ke),de=new zv(Te),K=new ay(_,Ut,vt,ge,we,ye,de),ne=new Ay(_,Te),$=new hy,Ne=new gy(ge),De=new Fv(_,Ut,vt,Se,X,m,c),Le=new yy(_,X,we),Ke=new Cy(L,st,we,Se),Me=new Bv(L,ge,st),Xe=new Zv(L,ge,st),st.programs=K.programs,_.capabilities=we,_.extensions=ge,_.properties=Te,_.renderLists=$,_.shadowMap=Le,_.state=Se,_.info=st}F();let le=new gh(_,L);this.xr=le,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=ge.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ge.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(C){C!==void 0&&(W=C,this.setSize(k,Z,!1))},this.getSize=function(C){return C.set(k,Z)},this.setSize=function(C,B,q=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=C,Z=B,t.width=Math.floor(C*W),t.height=Math.floor(B*W),q===!0&&(t.style.width=C+"px",t.style.height=B+"px"),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(k*W,Z*W).floor()},this.setDrawingBufferSize=function(C,B,q){k=C,Z=B,W=q,t.width=Math.floor(C*q),t.height=Math.floor(B*q),this.setViewport(0,0,C,B)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(V)},this.setViewport=function(C,B,q,Y){C.isVector4?V.set(C.x,C.y,C.z,C.w):V.set(C,B,q,Y),Se.viewport(R.copy(V).multiplyScalar(W).round())},this.getScissor=function(C){return C.copy(Q)},this.setScissor=function(C,B,q,Y){C.isVector4?Q.set(C.x,C.y,C.z,C.w):Q.set(C,B,q,Y),Se.scissor(I.copy(Q).multiplyScalar(W).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(C){Se.setScissorTest(ce=C)},this.setOpaqueSort=function(C){ee=C},this.setTransparentSort=function(C){te=C},this.getClearColor=function(C){return C.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(C=!0,B=!0,q=!0){let Y=0;if(C){let H=!1;if(T!==null){let oe=T.texture.format;H=oe===Wa||oe===Ga||oe===Ha}if(H){let oe=T.texture.type,_e=oe===oi||oe===nr||oe===us||oe===ds||oe===za||oe===Va,Re=De.getClearColor(),Ee=De.getClearAlpha(),Ge=Re.r,qe=Re.g,Oe=Re.b;_e?(g[0]=Ge,g[1]=qe,g[2]=Oe,g[3]=Ee,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=Ge,v[1]=qe,v[2]=Oe,v[3]=Ee,L.clearBufferiv(L.COLOR,0,v))}else Y|=L.COLOR_BUFFER_BIT}B&&(Y|=L.DEPTH_BUFFER_BIT),q&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",se,!1),De.dispose(),$.dispose(),Ne.dispose(),Te.dispose(),Ut.dispose(),vt.dispose(),X.dispose(),ye.dispose(),Ke.dispose(),K.dispose(),le.dispose(),le.removeEventListener("sessionstart",ni),le.removeEventListener("sessionend",au),cr.stop()};function me(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let C=st.autoReset,B=Le.enabled,q=Le.autoUpdate,Y=Le.needsUpdate,H=Le.type;F(),st.autoReset=C,Le.enabled=B,Le.autoUpdate=q,Le.needsUpdate=Y,Le.type=H}function se(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function j(C){let B=C.target;B.removeEventListener("dispose",j),Ie(B)}function Ie(C){Je(C),Te.remove(C)}function Je(C){let B=Te.get(C).programs;B!==void 0&&(B.forEach(function(q){K.releaseProgram(q)}),C.isShaderMaterial&&K.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,q,Y,H,oe){B===null&&(B=pe);let _e=H.isMesh&&H.matrixWorld.determinant()<0,Re=tm(C,B,q,Y,H);Se.setMaterial(Y,_e);let Ee=q.index,Ge=1;if(Y.wireframe===!0){if(Ee=A.getWireframeAttribute(q),Ee===void 0)return;Ge=2}let qe=q.drawRange,Oe=q.attributes.position,Qe=qe.start*Ge,dt=(qe.start+qe.count)*Ge;oe!==null&&(Qe=Math.max(Qe,oe.start*Ge),dt=Math.min(dt,(oe.start+oe.count)*Ge)),Ee!==null?(Qe=Math.max(Qe,0),dt=Math.min(dt,Ee.count)):Oe!=null&&(Qe=Math.max(Qe,0),dt=Math.min(dt,Oe.count));let At=dt-Qe;if(At<0||At===1/0)return;ye.setup(H,Y,Re,q,Ee);let xt,mt=Me;if(Ee!==null&&(xt=P.get(Ee),mt=Xe,mt.setIndex(xt)),H.isMesh)Y.wireframe===!0?(Se.setLineWidth(Y.wireframeLinewidth*tt()),mt.setMode(L.LINES)):mt.setMode(L.TRIANGLES);else if(H.isLine){let ze=Y.linewidth;ze===void 0&&(ze=1),Se.setLineWidth(ze*tt()),H.isLineSegments?mt.setMode(L.LINES):H.isLineLoop?mt.setMode(L.LINE_LOOP):mt.setMode(L.LINE_STRIP)}else H.isPoints?mt.setMode(L.POINTS):H.isSprite&&mt.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ns("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ge.get("WEBGL_multi_draw"))mt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let ze=H._multiDrawStarts,Tt=H._multiDrawCounts,ot=H._multiDrawCount,_n=Ee?P.get(Ee).bytesPerElement:1,Or=Te.get(Y).currentProgram.getUniforms();for(let Mn=0;Mn<ot;Mn++)Or.setValue(L,"_gl_DrawID",Mn),mt.render(ze[Mn]/_n,Tt[Mn])}else if(H.isInstancedMesh)mt.renderInstances(Qe,At,H.count);else if(q.isInstancedBufferGeometry){let ze=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Tt=Math.min(q.instanceCount,ze);mt.renderInstances(Qe,At,Tt)}else mt.render(Qe,At)};function gt(C,B,q){C.transparent===!0&&C.side===Wt&&C.forceSinglePass===!1?(C.side=ln,C.needsUpdate=!0,Do(C,B,q),C.side=Zn,C.needsUpdate=!0,Do(C,B,q),C.side=Wt):Do(C,B,q)}this.compile=function(C,B,q=null){q===null&&(q=C),l=Ne.get(q),l.init(B),S.push(l),q.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(l.pushLight(H),H.castShadow&&l.pushShadow(H))}),C!==q&&C.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(l.pushLight(H),H.castShadow&&l.pushShadow(H))}),l.setupLights();let Y=new Set;return C.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let oe=H.material;if(oe)if(Array.isArray(oe))for(let _e=0;_e<oe.length;_e++){let Re=oe[_e];gt(Re,q,H),Y.add(Re)}else gt(oe,q,H),Y.add(oe)}),l=S.pop(),Y},this.compileAsync=function(C,B,q=null){let Y=this.compile(C,B,q);return new Promise(H=>{function oe(){if(Y.forEach(function(_e){Te.get(_e).currentProgram.isReady()&&Y.delete(_e)}),Y.size===0){H(C);return}setTimeout(oe,10)}ge.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let ht=null;function yi(C){ht&&ht(C)}function ni(){cr.stop()}function au(){cr.start()}let cr=new Qf;cr.setAnimationLoop(yi),typeof self<"u"&&cr.setContext(self),this.setAnimationLoop=function(C){ht=C,le.setAnimationLoop(C),C===null?cr.stop():cr.start()},le.addEventListener("sessionstart",ni),le.addEventListener("sessionend",au),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(B),B=le.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,B,T),l=Ne.get(C,S.length),l.init(B),S.push(l),G.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),he.setFromProjectionMatrix(G,Yn,B.reversedDepth),U=this.localClippingEnabled,fe=de.init(this.clippingPlanes,U),p=$.get(C,x.length),p.init(),x.push(p),le.enabled===!0&&le.isPresenting===!0){let oe=_.xr.getDepthSensingMesh();oe!==null&&tc(oe,B,-1/0,_.sortObjects)}tc(C,B,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(ee,te),Pe=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Pe&&De.addToRenderList(p,C),this.info.render.frame++,fe===!0&&de.beginShadows();let q=l.state.shadowsArray;Le.render(q,C,B),fe===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=p.opaque,H=p.transmissive;if(l.setupLights(),B.isArrayCamera){let oe=B.cameras;if(H.length>0)for(let _e=0,Re=oe.length;_e<Re;_e++){let Ee=oe[_e];cu(Y,H,C,Ee)}Pe&&De.render(C);for(let _e=0,Re=oe.length;_e<Re;_e++){let Ee=oe[_e];lu(p,C,Ee,Ee.viewport)}}else H.length>0&&cu(Y,H,C,B),Pe&&De.render(C),lu(p,C,B);T!==null&&w===0&&(ke.updateMultisampleRenderTarget(T),ke.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(_,C,B),ye.resetDefaultState(),b=-1,E=null,S.pop(),S.length>0?(l=S[S.length-1],fe===!0&&de.setGlobalState(_.clippingPlanes,l.state.camera)):l=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function tc(C,B,q,Y){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)l.pushLight(C),C.castShadow&&l.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||he.intersectsSprite(C)){Y&&ie.setFromMatrixPosition(C.matrixWorld).applyMatrix4(G);let _e=X.update(C),Re=C.material;Re.visible&&p.push(C,_e,Re,q,ie.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||he.intersectsObject(C))){let _e=X.update(C),Re=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ie.copy(C.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),ie.copy(_e.boundingSphere.center)),ie.applyMatrix4(C.matrixWorld).applyMatrix4(G)),Array.isArray(Re)){let Ee=_e.groups;for(let Ge=0,qe=Ee.length;Ge<qe;Ge++){let Oe=Ee[Ge],Qe=Re[Oe.materialIndex];Qe&&Qe.visible&&p.push(C,_e,Qe,q,ie.z,Oe)}}else Re.visible&&p.push(C,_e,Re,q,ie.z,null)}}let oe=C.children;for(let _e=0,Re=oe.length;_e<Re;_e++)tc(oe[_e],B,q,Y)}function lu(C,B,q,Y){let H=C.opaque,oe=C.transmissive,_e=C.transparent;l.setupLightsView(q),fe===!0&&de.setGlobalState(_.clippingPlanes,q),Y&&Se.viewport(R.copy(Y)),H.length>0&&Lo(H,B,q),oe.length>0&&Lo(oe,B,q),_e.length>0&&Lo(_e,B,q),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function cu(C,B,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;l.state.transmissionRenderTarget[Y.id]===void 0&&(l.state.transmissionRenderTarget[Y.id]=new Fn(1,1,{generateMipmaps:!0,type:ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float")?fs:oi,minFilter:tr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let oe=l.state.transmissionRenderTarget[Y.id],_e=Y.viewport||R;oe.setSize(_e.z*_.transmissionResolutionScale,_e.w*_.transmissionResolutionScale);let Re=_.getRenderTarget(),Ee=_.getActiveCubeFace(),Ge=_.getActiveMipmapLevel();_.setRenderTarget(oe),_.getClearColor(N),z=_.getClearAlpha(),z<1&&_.setClearColor(16777215,.5),_.clear(),Pe&&De.render(q);let qe=_.toneMapping;_.toneMapping=Pi;let Oe=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),l.setupLightsView(Y),fe===!0&&de.setGlobalState(_.clippingPlanes,Y),Lo(C,q,Y),ke.updateMultisampleRenderTarget(oe),ke.updateRenderTargetMipmap(oe),ge.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let dt=0,At=B.length;dt<At;dt++){let xt=B[dt],mt=xt.object,ze=xt.geometry,Tt=xt.material,ot=xt.group;if(Tt.side===Wt&&mt.layers.test(Y.layers)){let _n=Tt.side;Tt.side=ln,Tt.needsUpdate=!0,hu(mt,q,Y,ze,Tt,ot),Tt.side=_n,Tt.needsUpdate=!0,Qe=!0}}Qe===!0&&(ke.updateMultisampleRenderTarget(oe),ke.updateRenderTargetMipmap(oe))}_.setRenderTarget(Re,Ee,Ge),_.setClearColor(N,z),Oe!==void 0&&(Y.viewport=Oe),_.toneMapping=qe}function Lo(C,B,q){let Y=B.isScene===!0?B.overrideMaterial:null;for(let H=0,oe=C.length;H<oe;H++){let _e=C[H],Re=_e.object,Ee=_e.geometry,Ge=_e.group,qe=_e.material;qe.allowOverride===!0&&Y!==null&&(qe=Y),Re.layers.test(q.layers)&&hu(Re,B,q,Ee,qe,Ge)}}function hu(C,B,q,Y,H,oe){C.onBeforeRender(_,B,q,Y,H,oe),C.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),H.onBeforeRender(_,B,q,Y,C,oe),H.transparent===!0&&H.side===Wt&&H.forceSinglePass===!1?(H.side=ln,H.needsUpdate=!0,_.renderBufferDirect(q,B,Y,H,C,oe),H.side=Zn,H.needsUpdate=!0,_.renderBufferDirect(q,B,Y,H,C,oe),H.side=Wt):_.renderBufferDirect(q,B,Y,H,C,oe),C.onAfterRender(_,B,q,Y,H,oe)}function Do(C,B,q){B.isScene!==!0&&(B=pe);let Y=Te.get(C),H=l.state.lights,oe=l.state.shadowsArray,_e=H.state.version,Re=K.getParameters(C,H.state,oe,B,q),Ee=K.getProgramCacheKey(Re),Ge=Y.programs;Y.environment=C.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(C.isMeshStandardMaterial?vt:Ut).get(C.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&C.envMap===null?B.environmentRotation:C.envMapRotation,Ge===void 0&&(C.addEventListener("dispose",j),Ge=new Map,Y.programs=Ge);let qe=Ge.get(Ee);if(qe!==void 0){if(Y.currentProgram===qe&&Y.lightsStateVersion===_e)return fu(C,Re),qe}else Re.uniforms=K.getUniforms(C),C.onBeforeCompile(Re,_),qe=K.acquireProgram(Re,Ee),Ge.set(Ee,qe),Y.uniforms=Re.uniforms;let Oe=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Oe.clippingPlanes=de.uniform),fu(C,Re),Y.needsLights=im(C),Y.lightsStateVersion=_e,Y.needsLights&&(Oe.ambientLightColor.value=H.state.ambient,Oe.lightProbe.value=H.state.probe,Oe.directionalLights.value=H.state.directional,Oe.directionalLightShadows.value=H.state.directionalShadow,Oe.spotLights.value=H.state.spot,Oe.spotLightShadows.value=H.state.spotShadow,Oe.rectAreaLights.value=H.state.rectArea,Oe.ltc_1.value=H.state.rectAreaLTC1,Oe.ltc_2.value=H.state.rectAreaLTC2,Oe.pointLights.value=H.state.point,Oe.pointLightShadows.value=H.state.pointShadow,Oe.hemisphereLights.value=H.state.hemi,Oe.directionalShadowMap.value=H.state.directionalShadowMap,Oe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Oe.spotShadowMap.value=H.state.spotShadowMap,Oe.spotLightMatrix.value=H.state.spotLightMatrix,Oe.spotLightMap.value=H.state.spotLightMap,Oe.pointShadowMap.value=H.state.pointShadowMap,Oe.pointShadowMatrix.value=H.state.pointShadowMatrix),Y.currentProgram=qe,Y.uniformsList=null,qe}function uu(C){if(C.uniformsList===null){let B=C.currentProgram.getUniforms();C.uniformsList=xs.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function fu(C,B){let q=Te.get(C);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function tm(C,B,q,Y,H){B.isScene!==!0&&(B=pe),ke.resetTextureUnits();let oe=B.fog,_e=Y.isMeshStandardMaterial?B.environment:null,Re=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:xr,Ee=(Y.isMeshStandardMaterial?vt:Ut).get(Y.envMap||_e),Ge=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,qe=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Oe=!!q.morphAttributes.position,Qe=!!q.morphAttributes.normal,dt=!!q.morphAttributes.color,At=Pi;Y.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(At=_.toneMapping);let xt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,mt=xt!==void 0?xt.length:0,ze=Te.get(Y),Tt=l.state.lights;if(fe===!0&&(U===!0||C!==E)){let on=C===E&&Y.id===b;de.setState(Y,C,on)}let ot=!1;Y.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Tt.state.version||ze.outputColorSpace!==Re||H.isBatchedMesh&&ze.batching===!1||!H.isBatchedMesh&&ze.batching===!0||H.isBatchedMesh&&ze.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&ze.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&ze.instancing===!1||!H.isInstancedMesh&&ze.instancing===!0||H.isSkinnedMesh&&ze.skinning===!1||!H.isSkinnedMesh&&ze.skinning===!0||H.isInstancedMesh&&ze.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&ze.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&ze.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&ze.instancingMorph===!1&&H.morphTexture!==null||ze.envMap!==Ee||Y.fog===!0&&ze.fog!==oe||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==de.numPlanes||ze.numIntersection!==de.numIntersection)||ze.vertexAlphas!==Ge||ze.vertexTangents!==qe||ze.morphTargets!==Oe||ze.morphNormals!==Qe||ze.morphColors!==dt||ze.toneMapping!==At||ze.morphTargetsCount!==mt)&&(ot=!0):(ot=!0,ze.__version=Y.version);let _n=ze.currentProgram;ot===!0&&(_n=Do(Y,B,H));let Or=!1,Mn=!1,As=!1,Et=_n.getUniforms(),Ln=ze.uniforms;if(Se.useProgram(_n.program)&&(Or=!0,Mn=!0,As=!0),Y.id!==b&&(b=Y.id,Mn=!0),Or||E!==C){Se.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Et.setValue(L,"projectionMatrix",C.projectionMatrix),Et.setValue(L,"viewMatrix",C.matrixWorldInverse);let dn=Et.map.cameraPosition;dn!==void 0&&dn.setValue(L,J.setFromMatrixPosition(C.matrixWorld)),we.logarithmicDepthBuffer&&Et.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Et.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),E!==C&&(E=C,Mn=!0,As=!0)}if(H.isSkinnedMesh){Et.setOptional(L,H,"bindMatrix"),Et.setOptional(L,H,"bindMatrixInverse");let on=H.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Et.setValue(L,"boneTexture",on.boneTexture,ke))}H.isBatchedMesh&&(Et.setOptional(L,H,"batchingTexture"),Et.setValue(L,"batchingTexture",H._matricesTexture,ke),Et.setOptional(L,H,"batchingIdTexture"),Et.setValue(L,"batchingIdTexture",H._indirectTexture,ke),Et.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&Et.setValue(L,"batchingColorTexture",H._colorsTexture,ke));let Dn=q.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&ae.update(H,q,_n),(Mn||ze.receiveShadow!==H.receiveShadow)&&(ze.receiveShadow=H.receiveShadow,Et.setValue(L,"receiveShadow",H.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Ln.envMap.value=Ee,Ln.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&(Ln.envMapIntensity.value=B.environmentIntensity),Mn&&(Et.setValue(L,"toneMappingExposure",_.toneMappingExposure),ze.needsLights&&nm(Ln,As),oe&&Y.fog===!0&&ne.refreshFogUniforms(Ln,oe),ne.refreshMaterialUniforms(Ln,Y,W,Z,l.state.transmissionRenderTarget[C.id]),xs.upload(L,uu(ze),Ln,ke)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(xs.upload(L,uu(ze),Ln,ke),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Et.setValue(L,"center",H.center),Et.setValue(L,"modelViewMatrix",H.modelViewMatrix),Et.setValue(L,"normalMatrix",H.normalMatrix),Et.setValue(L,"modelMatrix",H.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let on=Y.uniformsGroups;for(let dn=0,nc=on.length;dn<nc;dn++){let hr=on[dn];Ke.update(hr,_n),Ke.bind(hr,_n)}}return _n}function nm(C,B){C.ambientLightColor.needsUpdate=B,C.lightProbe.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function im(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,B,q){let Y=Te.get(C);Y.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Te.get(C.texture).__webglTexture=B,Te.get(C.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,B){let q=Te.get(C);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0};let rm=L.createFramebuffer();this.setRenderTarget=function(C,B=0,q=0){T=C,y=B,w=q;let Y=!0,H=null,oe=!1,_e=!1;if(C){let Ee=Te.get(C);if(Ee.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(Ee.__webglFramebuffer===void 0)ke.setupRenderTarget(C);else if(Ee.__hasExternalTextures)ke.rebindTextures(C,Te.get(C.texture).__webglTexture,Te.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Oe=C.depthTexture;if(Ee.__boundDepthTexture!==Oe){if(Oe!==null&&Te.has(Oe)&&(C.width!==Oe.image.width||C.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(C)}}let Ge=C.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(_e=!0);let qe=Te.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(qe[B])?H=qe[B][q]:H=qe[B],oe=!0):C.samples>0&&ke.useMultisampledRTT(C)===!1?H=Te.get(C).__webglMultisampledFramebuffer:Array.isArray(qe)?H=qe[q]:H=qe,R.copy(C.viewport),I.copy(C.scissor),D=C.scissorTest}else R.copy(V).multiplyScalar(W).floor(),I.copy(Q).multiplyScalar(W).floor(),D=ce;if(q!==0&&(H=rm),Se.bindFramebuffer(L.FRAMEBUFFER,H)&&Y&&Se.drawBuffers(C,H),Se.viewport(R),Se.scissor(I),Se.setScissorTest(D),oe){let Ee=Te.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ee.__webglTexture,q)}else if(_e){let Ee=B;for(let Ge=0;Ge<C.textures.length;Ge++){let qe=Te.get(C.textures[Ge]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ge,qe.__webglTexture,q,Ee)}}else if(C!==null&&q!==0){let Ee=Te.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ee.__webglTexture,q)}b=-1},this.readRenderTargetPixels=function(C,B,q,Y,H,oe,_e,Re=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Te.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&_e!==void 0&&(Ee=Ee[_e]),Ee){Se.bindFramebuffer(L.FRAMEBUFFER,Ee);try{let Ge=C.textures[Re],qe=Ge.format,Oe=Ge.type;if(!we.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!we.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-Y&&q>=0&&q<=C.height-H&&(C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Re),L.readPixels(B,q,Y,H,Ue.convert(qe),Ue.convert(Oe),oe))}finally{let Ge=T!==null?Te.get(T).__webglFramebuffer:null;Se.bindFramebuffer(L.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(C,B,q,Y,H,oe,_e,Re=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Te.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&_e!==void 0&&(Ee=Ee[_e]),Ee)if(B>=0&&B<=C.width-Y&&q>=0&&q<=C.height-H){Se.bindFramebuffer(L.FRAMEBUFFER,Ee);let Ge=C.textures[Re],qe=Ge.format,Oe=Ge.type;if(!we.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!we.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Qe),L.bufferData(L.PIXEL_PACK_BUFFER,oe.byteLength,L.STREAM_READ),C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Re),L.readPixels(B,q,Y,H,Ue.convert(qe),Ue.convert(Oe),0);let dt=T!==null?Te.get(T).__webglFramebuffer:null;Se.bindFramebuffer(L.FRAMEBUFFER,dt);let At=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Ef(L,At,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Qe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,oe),L.deleteBuffer(Qe),L.deleteSync(At),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,B=null,q=0){let Y=Math.pow(2,-q),H=Math.floor(C.image.width*Y),oe=Math.floor(C.image.height*Y),_e=B!==null?B.x:0,Re=B!==null?B.y:0;ke.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,_e,Re,H,oe),Se.unbindTexture()};let sm=L.createFramebuffer(),om=L.createFramebuffer();this.copyTextureToTexture=function(C,B,q=null,Y=null,H=0,oe=null){oe===null&&(H!==0?(ns("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=H,H=0):oe=0);let _e,Re,Ee,Ge,qe,Oe,Qe,dt,At,xt=C.isCompressedTexture?C.mipmaps[oe]:C.image;if(q!==null)_e=q.max.x-q.min.x,Re=q.max.y-q.min.y,Ee=q.isBox3?q.max.z-q.min.z:1,Ge=q.min.x,qe=q.min.y,Oe=q.isBox3?q.min.z:0;else{let Dn=Math.pow(2,-H);_e=Math.floor(xt.width*Dn),Re=Math.floor(xt.height*Dn),C.isDataArrayTexture?Ee=xt.depth:C.isData3DTexture?Ee=Math.floor(xt.depth*Dn):Ee=1,Ge=0,qe=0,Oe=0}Y!==null?(Qe=Y.x,dt=Y.y,At=Y.z):(Qe=0,dt=0,At=0);let mt=Ue.convert(B.format),ze=Ue.convert(B.type),Tt;B.isData3DTexture?(ke.setTexture3D(B,0),Tt=L.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ke.setTexture2DArray(B,0),Tt=L.TEXTURE_2D_ARRAY):(ke.setTexture2D(B,0),Tt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);let ot=L.getParameter(L.UNPACK_ROW_LENGTH),_n=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Or=L.getParameter(L.UNPACK_SKIP_PIXELS),Mn=L.getParameter(L.UNPACK_SKIP_ROWS),As=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,xt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,xt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ge),L.pixelStorei(L.UNPACK_SKIP_ROWS,qe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Oe);let Et=C.isDataArrayTexture||C.isData3DTexture,Ln=B.isDataArrayTexture||B.isData3DTexture;if(C.isDepthTexture){let Dn=Te.get(C),on=Te.get(B),dn=Te.get(Dn.__renderTarget),nc=Te.get(on.__renderTarget);Se.bindFramebuffer(L.READ_FRAMEBUFFER,dn.__webglFramebuffer),Se.bindFramebuffer(L.DRAW_FRAMEBUFFER,nc.__webglFramebuffer);for(let hr=0;hr<Ee;hr++)Et&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Te.get(C).__webglTexture,H,Oe+hr),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Te.get(B).__webglTexture,oe,At+hr)),L.blitFramebuffer(Ge,qe,_e,Re,Qe,dt,_e,Re,L.DEPTH_BUFFER_BIT,L.NEAREST);Se.bindFramebuffer(L.READ_FRAMEBUFFER,null),Se.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||C.isRenderTargetTexture||Te.has(C)){let Dn=Te.get(C),on=Te.get(B);Se.bindFramebuffer(L.READ_FRAMEBUFFER,sm),Se.bindFramebuffer(L.DRAW_FRAMEBUFFER,om);for(let dn=0;dn<Ee;dn++)Et?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Dn.__webglTexture,H,Oe+dn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Dn.__webglTexture,H),Ln?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,on.__webglTexture,oe,At+dn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,on.__webglTexture,oe),H!==0?L.blitFramebuffer(Ge,qe,_e,Re,Qe,dt,_e,Re,L.COLOR_BUFFER_BIT,L.NEAREST):Ln?L.copyTexSubImage3D(Tt,oe,Qe,dt,At+dn,Ge,qe,_e,Re):L.copyTexSubImage2D(Tt,oe,Qe,dt,Ge,qe,_e,Re);Se.bindFramebuffer(L.READ_FRAMEBUFFER,null),Se.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ln?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(Tt,oe,Qe,dt,At,_e,Re,Ee,mt,ze,xt.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(Tt,oe,Qe,dt,At,_e,Re,Ee,mt,xt.data):L.texSubImage3D(Tt,oe,Qe,dt,At,_e,Re,Ee,mt,ze,xt):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,oe,Qe,dt,_e,Re,mt,ze,xt.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,oe,Qe,dt,xt.width,xt.height,mt,xt.data):L.texSubImage2D(L.TEXTURE_2D,oe,Qe,dt,_e,Re,mt,ze,xt);L.pixelStorei(L.UNPACK_ROW_LENGTH,ot),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,_n),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Or),L.pixelStorei(L.UNPACK_SKIP_ROWS,Mn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,As),oe===0&&B.generateMipmaps&&L.generateMipmap(Tt),Se.unbindTexture()},this.initRenderTarget=function(C){Te.get(C).__webglFramebuffer===void 0&&ke.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ke.setTextureCube(C,0):C.isData3DTexture?ke.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ke.setTexture2DArray(C,0):ke.setTexture2D(C,0),Se.unbindTexture()},this.resetState=function(){y=0,w=0,T=null,Se.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};async function El(n){if(!n||n.size>32*1024*1024)throw Error("Choose an image under 32 MB.");if(!["image/png","image/jpeg","image/webp"].includes(n.type))throw Error("Choose a PNG, JPEG or WebP image.");let e=await createImageBitmap(n).catch(()=>null);if(!e)throw Error("Unable to decode that image.");let t=document.createElement("canvas"),i=Math.min(1,2048/Math.max(e.width,e.height));t.width=Math.max(1,Math.round(e.width*i)),t.height=Math.max(1,Math.round(e.height*i));try{t.getContext("2d").drawImage(e,0,0,t.width,t.height)}finally{e.close()}let r=t.toDataURL("image/webp",.94);if(!r.startsWith("data:image/")||r.length>12*1024*1024)throw Error("Choose a smaller image.");return{name:n.name.trim().slice(0,80)||"Reference",data:r,opacity:70,mode:"trace",aspect:t.width/t.height}}function rd(n,e,t,i){let r=i*Math.min(innerHeight*.61,innerWidth*.58/n.aspect);return new nt().compose(t,e.quaternion,new O(r*n.aspect,r,1)).toArray()}function ir(n){let e=new Image;return e.src=n.data,e.decode().then(()=>{if(!e.naturalHeight||Math.max(e.naturalWidth,e.naturalHeight)>2048||Math.abs(e.naturalWidth/e.naturalHeight-n.aspect)>1e-6)throw Error("Invalid image dimensions.");return e})}function Al(n,e){let t=new Map,i=null;function r(o=[],a=-1){i=null;let c=new Set;o.forEach((h,u)=>{if(h.mode==="hidden"||h.mode==="board")return;c.add(u);let f=t.get(u);if(f&&f.data!==h.data&&s(u),!t.has(u)){let g=new Ot;g.colorSpace=Ft;let v=new $i({map:g,transparent:!0,side:Wt,depthWrite:!1,toneMapped:!1});v.forceSinglePass=!0;let p=new wt(new Kn,v);p.matrixAutoUpdate=!1,p.renderOrder=-2;let l=new ji(new Ys(p.geometry),new ii({color:1414591,transparent:!0,depthWrite:!1}));l.renderOrder=-1,p.add(l);let x=ir(h).then(S=>{t.get(u)?.mesh===p&&(g.image=S,g.needsUpdate=!0,e())}).catch(()=>{t.get(u)?.mesh===p&&(p.visible=!1)});t.set(u,{data:h.data,mesh:p,border:l,ready:x}),n.add(p)}let{mesh:d,border:m}=t.get(u);d.material.opacity=h.opacity/100,d.matrix.fromArray(h.matrix),d.updateMatrixWorld(!0),m.visible=a===u||h.mode==="trace"&&a===-1,m.material.color.setHex(a===u?1091436:1414591),h.mode==="trace"&&(i=d)});for(let h of t.keys())c.has(h)||s(h);e()}function s(o){let{mesh:a,border:c}=t.get(o);n.remove(a),a.geometry.dispose(),a.material.map.dispose(),a.material.dispose(),c.geometry.dispose(),c.material.dispose(),t.delete(o)}return{sync:r,get target(){return i},ready:()=>Promise.all([...t.values()].map(o=>o.ready))}}function sd(n,e,t,i,r,s,o){let a=d=>document.getElementById(d),c=new nt().fromArray(n.matrix),h=a("imageAlpha");function u(d=c){a("imagePercent").textContent=h.value+"%";let m=t.slice();m[e]={...n,mode:"view",matrix:d.toArray(),opacity:+h.value},r(m,e)}a("fitImage").onclick=()=>{c.fromArray(s(n)),u()},a("pinImage").onclick=()=>f(!0,"board");function f(d,m="trace"){i.cancel(),a("editor").classList.remove("building"),a("imagePlacement").hidden=a("guideActions").hidden=!0,a("pinImage").onclick=a("fitImage").onclick=a("doneGuide").onclick=a("cancelGuide").onclick=h.oninput=null,o(d?{...n,mode:m,matrix:c.toArray().map(g=>g===0?0:g),opacity:+h.value}:null)}return a("editor").classList.add("building"),a("imagePlacement").hidden=a("guideActions").hidden=!1,a("imageTitle").textContent=n.name,h.value=n.opacity,h.oninput=()=>u(),a("doneGuide").onclick=()=>f(!0),a("cancelGuide").onclick=()=>f(!1),i.reset(),i.show("Image"),u(),{solid:!0,cancel:()=>f(!1),placement:()=>({center:new O().setFromMatrixPosition(c),preview:d=>u(c.clone().premultiply(d)),commit:d=>{c.premultiply(d),u()}})}}var od={sunDir:{value:new O},sunLight:{value:new Ve},hazeColor:{value:new Ve},haze:{value:0},shadowAlpha:{value:.16},haloSize:{value:1},bands:{value:!1},lit:{value:!0}};function ad(n,e=!1){let t=od,i=t.sunDir.value;i.setFromSphericalCoords(1,Xt.degToRad(90-n.altitude),Xt.degToRad(n.heading)),t.sunLight.value.set(n.tint).multiplyScalar(n.sun/100),t.hazeColor.value.set(n.world),t.haze.value=n.render&&n.fog&&!e?n.density/100:0,t.lit.value=n.render,t.bands.value=n.toon,t.shadowAlpha.value=n.opacity/100,t.haloSize.value=n.spread/100,rr[2].visible=n.render&&n.shadows&&i.y>.001&&n.opacity>0&&n.sun>0&&!e,rr[3].visible=n.render&&n.glow&&!e}var Ry=`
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
 }`,Iy=`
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
 }`;function ao(n={},e={}){return new Jt({uniforms:od,vertexShader:Ry,fragmentShader:Iy,vertexColors:!0,defines:n,transparent:!0,depthWrite:!1,side:Zn,...e})}var rr=[ao({},{transparent:!1,depthWrite:!0,side:Wt}),ao(),ao({SHADOW:1}),ao({HALO:1}),ao({CUTOUT:1},{blending:Aa,blendSrc:Ca,blendDst:Qr})];function xh(n,e){let t=new $n,i=new hs({colorWrite:!1,side:Wt}),r=new wt(new bt,[void 0,i,void 0,void 0,void 0]);r.matrixAutoUpdate=!1,t.add(r);let s=new $n,o=new ri(-1,1,1,-1,0,1),a,c,h,u;function f(p){return h===p||(h=p,c?.dispose(),c=null,u=p?ir(p).then(l=>{h===p&&(c=new Ot(l),c.colorSpace=Ft,c.needsUpdate=!0,e())}):null),u}let d={};for(let p of["layer","depthMap","imageMap","size","offset","full","scale","paper","imageRatio","kind","focus","clip","ortho","radius","block","noise"])d[p]={value:null};let m=new Jt({uniforms:d,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
  }`}),g=new wt(new Kn(2,2),m);g.frustumCulled=!1,s.add(g);function v(p,l,x,S,_,M,{x:y=0,y:w=0,fw:T=_,fh:b=M,background:E="studio",color:R,texture:I=c}={}){let D=E==="transparent",N=x.render&&!D;if(ad(x,D),D||!(N&&(x.grain||x.pixels||x.blur))&&(E!=="studio"||x.background==="Studio")){n.render(p,l);return}a||(a=new Fn(_,M,{depthTexture:new yr(_,M),colorSpace:Ft})),a.setSize(_,M);let z=n.autoClear;try{if(n.setRenderTarget(a),n.render(p,l),x.render&&x.blur){n.autoClear=!1;for(let te of p.children)!te.visible||!te.isMesh||!Array.isArray(te.material)||!te.geometry.groups.some(V=>V.materialIndex===1)||(r.geometry=te.geometry,r.matrix.copy(te.matrixWorld),r.matrixWorldNeedsUpdate=!0,n.render(t,l))}}finally{n.autoClear=z,n.setRenderTarget(null)}let k=E==="solid"?"Color":x.background,Z=T/innerWidth,W=S.pin?-new O().fromArray(S.pin).applyMatrix4(l.matrixWorldInverse).z:S.d,ee={layer:a.texture,depthMap:a.depthTexture,imageMap:I||null,size:[_,M],offset:[y,b-w-M],full:[T,b],scale:Z,clip:[l.near,l.far],ortho:!!l.isOrthographicCamera,kind:k==="Studio"?1:k==="Photo"&&I?3:2,paper:new Ve(E==="solid"?R:x.world),imageRatio:x.backdrop?.aspect||1,focus:Math.max(.01,W),radius:N&&x.blur?Math.min(24,160/x.aperture*Z):0,block:N&&x.pixels?Math.max(1,Math.round(x.block*Z)):1,noise:N&&x.grain?x.noise/100:0};for(let te in ee)d[te].value=ee[te];n.render(s,o)}return{load:f,draw:v,release(){a?.dispose(),a=null}}}var ci={render:!0,axes:!1,grid:!0,world:"#eaf0f5",background:"Studio",backdrop:null,fog:!1,density:5,heading:-55,altitude:61,tint:"#ffffff",sun:100,shadows:!0,opacity:16,toon:!1,glow:!0,spread:100,blur:!1,aperture:28,grain:!1,noise:10,pixels:!1,block:6},lo={density:[1,40],heading:[-180,180],altitude:[-90,90],sun:[0,300],opacity:[0,100],spread:[1,250],aperture:[10,220],noise:[1,100],block:[2,32]};function ld(n,e){e(n&&typeof n=="object"&&!Array.isArray(n));let t={...ci};for(let[i,r]of Object.entries(n))if(Object.hasOwn(ci,i)){if(i==="backdrop"){if(r===null)continue;e(r&&typeof r.data=="string"&&r.data.length<=12*1024*1024&&/^data:image\/(webp|png);base64,[A-Za-z0-9+/]+=*$/.test(r.data)&&Number.isFinite(r.aspect)&&r.aspect>0),t[i]={data:r.data,aspect:r.aspect};continue}i==="background"?e(["Studio","Color","Photo"].includes(r)):i==="world"||i==="tint"?e(typeof r=="string"&&/^#[a-f0-9]{6}$/i.test(r)):lo[i]?e(Number.isInteger(r)&&r>=lo[i][0]&&r<=lo[i][1]):e(typeof r=="boolean"),t[i]=r}return e(t.background!=="Photo"||t.backdrop),t}function Py(n,e,t,i,r,s){let o=t*t+i*i,a=1,c=0;function h(u,f){let d=u-n,m=f-e;if(!o){d*d+m*m<=s*s&&(a=0,c=1);return}let g=d*i-m*t,v=s*s*o-g*g;if(v<0)return;let p=d*t+m*i,l=Math.sqrt(v);a=Math.min(a,(p-l)/o),c=Math.max(c,(p+l)/o)}if(h(r.x,r.y),r.length){let d=function(v,p,l,x){if(Math.abs(p)<1e-10)return v>=l&&v<=x;let S=(l-v)/p,_=(x-v)/p;return u=Math.max(u,Math.min(S,_)),f=Math.min(f,Math.max(S,_)),u<=f};h(r.endX,r.endY);let u=0,f=1,m=n-r.x,g=e-r.y;d(m*r.cos+g*r.sin,t*r.cos+i*r.sin,0,r.length)&&d(g*r.cos-m*r.sin,i*r.cos-t*r.sin,-s,s)&&(a=Math.min(a,u),c=Math.max(c,f))}if(a=Math.max(0,a),c=Math.min(1,c),c>a)return[a,c]}function Ly(n,e,t){if(t-e<1e-8)return!1;let i=0;for(;i<n.length&&n[i][1]<e;)i++;if(i<n.length&&n[i][0]<=e&&n[i][1]>=t)return!1;let r=i;for(;r<n.length&&n[r][0]<=t;)e=Math.min(e,n[r][0]),t=Math.max(t,n[r][1]),r++;return n.splice(i,r-i,[e,t]),!0}function Dy(n,e){let t=[],{p:i,flow:r}=n;function s(a,c){if(c-a<1e-6)return;let h={...n,p:[]};r&&(h.flow=[]);function u(f){let d=Math.floor(f),m=Math.min(d+1,i.length/4-1),g=f-d;for(let v=0;v<4;v++)h.p.push(i[d*4+v]*(1-g)+i[m*4+v]*g);r&&h.flow.push(r[d]*(1-g)+r[m]*g)}u(a);for(let f=Math.floor(a)+1;f<c;f++)u(f);u(c),t.push(h)}let o=0;for(let[a,c]of e)s(o,a),o=c;return s(o,i.length/4-1),t}function cd(n,{radius:e,vacuum:t,flat:i,near:r,far:s,shield:o}){let a=new Map,c;function h(f,d){let{x:m,y:g}=c||{x:f,y:d};c={x:f,y:d};let v=Math.hypot(f-m,d-g),p={x:m,y:g,endX:f,endY:d,length:v,cos:(f-m)/(v||1),sin:(d-g)/(v||1)},l=Math.min(m,f)-e,x=Math.max(m,f)+e,S=Math.min(g,d)-e,_=Math.max(g,d)+e,M=!1;for(let y of n){if(y.removed||y.left>x||y.right<l||y.top>_||y.bottom<S)continue;let w=y.screen;for(let T=4;T<w.length;T+=4){let b=w[T-4],E=w[T-3],R=w[T],I=w[T+1],D=w[T-2],N=w[T+2];if(D<r||N<r||Math.min(D,N)>s)continue;let z=t?Math.max(w[T-1],w[T+3]):0;if(Math.max(b,R)+z<l||Math.min(b,R)-z>x||Math.max(E,I)+z<S||Math.min(E,I)-z>_)continue;let k=R-b,Z=I-E,W=Py(b,E,k,Z,p,e+z);if(!W)continue;let[ee,te]=W,V=ce=>i?ce:ce*D/((1-ce)*N+ce*D),Q=o?Math.min(512,Math.max(1,Math.ceil((te-ee)*Math.hypot(k,Z)/3))):1;for(let ce=0;ce<Q;ce++){let he=ee+(te-ee)*ce/Q,fe=ee+(te-ee)*(ce+1)/Q,U=(he+fe)*.5,G=D+(N-D)*V(U);if(G>s||o?.(b+U*k,E+U*Z,G))continue;if(t){y.removed=!0;break}let J=T/4-1;Ly(y.cuts??=[],J+V(he),J+V(fe))&&(y.pieces=null,M=!0,a.set(y.stroke,y))}if(y.removed){M=!0,a.set(y.stroke,y);break}}}return M}function u(f){let d=[];for(let m of f){let g=a.get(m);if(!g)d.push(m);else if(!g.removed){g.pieces??=Dy(m,g.cuts);for(let v of g.pieces)d.push(v)}}return d}return{sweep:h,result:u,get changed(){return a.size>0}}}function hd(n){return n.groups?n:{...n,groups:[{id:1,name:"Group 1",hidden:!1}],activeGroup:1,strokes:n.strokes.map(e=>({...e,group:1}))}}function _s(n,e){return n.solo!=null?n.solo===e.id:!e.hidden}function Cr(n){if(!n.groups)return n.strokes;let e=new Set(n.groups.filter(t=>_s(n,t)).map(t=>t.id));return e.size===n.groups.length?n.strokes:n.strokes.filter(t=>e.has(t.group))}var hi=O,Cl=["Cube","Pyramid","Sphere","Tube"];function fd(n,e){return{kind:n,size:e,segments:{Cube:4,Pyramid:4,Sphere:32,Tube:24}[n],matrix:new nt().toArray()}}function yh(n,e){let t=[0];for(let s=1;s<n.length;s++)t.push(t[s-1]+n[s].distanceTo(n[s-1]));let i=t.at(-1);if(!(i>1e-6))throw Error("Use a longer stroke.");let r=1;return Array.from({length:e},(s,o)=>{let a=i*o/(e-1);for(;r<n.length-1&&t[r]<a;)r++;return n[r-1].clone().lerp(n[r],(a-t[r-1])/(t[r]-t[r-1]||1))})}function ud(n,e,t){let i=new bt;return i.setAttribute("position",new ut(n,3)),i.setAttribute("uv",new ut(e,2)),i.setIndex(t),i}function dd(n){let e=[],t=[],i=[],r=n[0].length;return n.forEach((s,o)=>s.forEach((a,c)=>{let h=o*r+c;e.push(a.x,a.y,a.z),t.push(c/(r-1),o/(n.length-1)),c&&o&&i.push(h-r-1,h-r,h,h-r-1,h,h-1)})),{pos:e,uv:t,ids:i}}function _h(n){if(n.pos)return ud(n.pos,n.uv,n.ids);if(n.matrix){let i=n.segments,r=n.size,s=r/2,o;switch(n.kind){case"Cube":o=new Ki(r,r,r,i,i,i);break;case"Sphere":o=new cs(s,i,Math.max(3,Math.ceil(i/2)));break;case"Tube":o=new as(s,s,r,i,12,!0);break;case"Pyramid":o=new ls(s,r,i,12,!1,Math.PI/4);break}return o.applyMatrix4(new nt().fromArray(n.matrix))}let e=new pn().fromArray(n.q);if(n.kind==="Curve"){let i=new hi(0,0,n.h*.4).applyQuaternion(e),r=[],s=[],o=[];return n.points.forEach((a,c)=>{let h=new hi(...a),u=c*2,f=c/(n.points.length-1);r.push(...h.clone().sub(i).toArray(),...h.add(i).toArray()),s.push(f,0,f,1),c&&o.push(u-2,u-1,u,u,u-1,u+1)}),ud(r,s,o)}return(n.kind==="Sphere"?new cs(Math.min(n.w,n.h)*.42,64,40):new Kn(n.w,n.h)).applyQuaternion(e).translate(...n.center)}function pd(n,e){let t=[];for(let s of n){let o=[];for(let h=0;h<s.p.length;h+=4)o.push(new hi().fromArray(s.p,h));let a=yh(o,65),c=t.at(-1);if(c){let h=f=>c.reduce((d,m,g)=>d+m.distanceToSquared(f[g]),0),u=a.slice().reverse();if(h(u)<h(a)&&a.reverse(),h(a)<1e-10)throw Error("Choose a different stroke. These rails overlap.")}t.push(a)}let i=[],r=Math.max(4,Math.min(24,Math.floor(160/(t.length-1))));for(let s=0;s<t.length-1;s++){let o=t[s],a=t[s+1],c=t[s-1]||o,h=t[s+2]||a;for(let u=0;u<r;u++){let f=u/r,d=1-f;i.push(o.map((m,g)=>{let v=a[g].clone().sub(c[g]).multiplyScalar(.5),p=h[g].clone().sub(o[g]).multiplyScalar(.5),l=m.clone().multiplyScalar(d*d*(1+2*f)).addScaledVector(a[g],f*f*(3-2*f)).addScaledVector(v,d*d*f).addScaledVector(p,-d*f*f);if(t.length===2&&g>0&&g<o.length-1){let x=Math.min(8,g,o.length-1-g),S=o[g-x].clone().lerp(a[g-x],f).add(o[g+x].clone().lerp(a[g+x],f)).multiplyScalar(.5);l.lerp(S,3*d*f)}return m.clone().lerp(a[g],f).lerp(l,e)}))}}return i.push(t.at(-1)),{kind:"Loft",...dd(i)}}function md(n,e,t){let i,r,s;if(n.kind==="Curve"){let d=yh(n.points.map(g=>new hi(...g)),129),m=new hi(0,0,n.h*.4).applyQuaternion(new pn().fromArray(n.q));({pos:i,uv:r,ids:s}=dd(Array.from({length:33},(g,v)=>d.map(p=>p.clone().addScaledVector(m,v/16-1)))))}else{let d=_h(n);for(i=Array.from(d.attributes.position.array),r=Array.from(d.attributes.uv.array),s=Array.from(d.index.array),d.dispose();s.length<3600;){let v=function(p,l){let x=Math.min(p,l)*1e5+Math.max(p,l);if(m.has(x))return m.get(x);let S=i.length/3;for(let _=0;_<3;_++)i.push((i[p*3+_]+i[l*3+_])/2);for(let _=0;_<2;_++)r.push((r[p*2+_]+r[l*2+_])/2);return m.set(x,S),S},m=new Map,g=[];for(let p=0;p<s.length;p+=3){let l=s[p],x=s[p+1],S=s[p+2],_=v(l,x),M=v(x,S),y=v(S,l);g.push(l,_,y,_,x,M,y,M,S,_,M,y)}s=g}}let o=(t?new hi(0,-1,0):new hi(1,0,0)).applyQuaternion(e.quaternion),a=new hi(0,0,1).applyQuaternion(e.quaternion),c=[],h=new hi,u=1/0,f=-1/0;for(let d=0;d<i.length;d+=3){let m=h.fromArray(i,d).dot(o);u=Math.min(u,m),f=Math.max(f,m),c.push(m)}if(f-u<1e-5)throw Error("Orbit to see the surface, then try Bend again.");return{sheet:{kind:"Bend",pos:i,uv:r,ids:s},normal:a,weights:c.map(d=>(d-u)/(f-u))}}function gd(n,e,t){let i=yh(e.map(u=>new hi(...u)),129),r=i.at(-1).clone().sub(i[0]);if(r.length()<1e-5)throw Error("Draw an open arc with distinct endpoints.");let s=n.normal.clone().cross(r).normalize(),o=i[0].clone(),a=i.map(u=>u.sub(o).dot(s)),c=n.sheet.pos.slice(),h=n.normal;return n.weights.forEach((u,f)=>{let d=u*128,m=Math.min(127,Math.floor(d)),g=(a[m]+(a[m+1]-a[m])*(d-m))*t;c[f*3]+=h.x*g,c[f*3+1]+=h.y*g,c[f*3+2]+=h.z*g}),{...n.sheet,pos:c}}var Rr=["Round","Marker","Chisel","Ribbon","Taper","Pencil"],co=["Shadeless","Shaded","Glow","Cutout"],ho=["None","Dots","Lines","Cross","Terrazzo","Stipple"],Uy=["Off","Size","Opacity","Both"],kn={profile:"Round",color:"#202e42",width:5,opacity:100,pressure:"Size",response:100,material:"Shadeless",glow:65,pattern:"None",intensity:70,angle:0,contrast:60},Mh={width:[1,100],opacity:[0,100],response:[10,200],glow:[0,100],intensity:[0,100],angle:[0,180],contrast:[0,100]};function Rl(n){return!n||!Rr.includes(n.profile)||!co.includes(n.material)||!ho.includes(n.pattern)||!Uy.includes(n.pressure)||typeof n.color!="string"||!/^#[0-9a-f]{6}$/i.test(n.color)?!1:Object.entries(Mh).every(([e,[t,i]])=>Number.isInteger(n[e])&&n[e]>=t&&n[e]<=i)}function Il(n){return Object.fromEntries(Object.keys(kn).map(e=>[e,n[e]]))}function Pl(n,e){let t={color:n.color,p:[],brush:{...n},normal:e};return["Opacity","Both"].includes(n.pressure)&&(t.flow=[]),t}function Ll(n,e,t,i){let r=n.brush,s=i>0?Math.pow(Math.min(1,i),100/r.response):null,o=s!==null&&["Size","Both"].includes(r.pressure)?.25+s*1.35:1;n.p.push(...e,t*r.width*.5*o),n.flow&&n.flow.push(s===null?1:.08+.92*s)}var zt=O,An=new $n,vd=new Js,Md=new zt(0,1,0),Ct=document.querySelector("#stage"),Ny=document.querySelector("#axis"),Fl=Al(An,zn),mo=Fl.sync,$t;try{$t=new bl({canvas:Ct,alpha:!0,antialias:!0})}catch(n){throw document.querySelector("#toast").textContent="WebGL 2 is unavailable. Try Chrome with hardware acceleration enabled.",n}var{instance:{exports:Ul}}=await WebAssembly.instantiate(await(await fetch("./tubes.wasm")).arrayBuffer(),{env:{abort(){throw Error("Geometry error")}}}),Ms=65536,Ir=8;function Th(n,e,t,i,r,s){let o=t.length/4,a=Ms+t.length*4,c=Ul.memory,h=a+o*s*12-c.buffer.byteLength;h>0&&c.grow(Math.ceil(h/65536)),new Float32Array(c.buffer,Ms,t.length).set(t),Ul.tube(Ms,a,o,s,i,...r),n.set(new Float32Array(c.buffer,a,o*s*3),e)}function Eh(n,e,t,i,r){for(let s=0;s<i;s++)for(let o=0;o<r;o++,t++){if(s<i-1){let a=o===r-1?t-o:t+1;n[e++]=t,n[e++]=a,n[e++]=t+r,n[e++]=a,n[e++]=a+r,n[e++]=t+r}(s===0||s===i-1)&&o>0&&o<r-1&&(n[e++]=t-o,n[e++]=s?t:t+1,n[e++]=s?t+1:t)}return e}function Ol(n){let e=0;for(let g of n)e+=g.p.length/4;let t=new Float32Array(e*Ir*3),i=new Float32Array(t.length),r=new Uint32Array(e*Ir*6),s=new Float32Array(t.length),o=new Float32Array(e*Ir*4),a=new Uint8Array(o.length),c=rr.map(()=>[]),h=0,u=0;for(let{p:g,color:v,brush:p=kn,normal:l=[0,0,1],flow:x}of n){let S=u,_=Rr.indexOf(p.profile),M=co.indexOf(p.material),y=ho.indexOf(p.pattern),w=g.length/4;Th(t,h*3,g,_,l,Ir),u=Eh(r,u,h,w,Ir);let T=new Ve(v);for(let E=0;E<w;E++)for(let R=0;R<Ir;R++){if(T.toArray(i,h*3),M===3)s[3*h]=g[4*E+3];else for(let I=0;I<3;I++)s[3*h+I]=t[3*h+I]-g[4*E+I];o[4*h]=p.opacity*.01*(x?.[E]??1),o[4*h+1]=M,o[4*h+2]=y,o[4*h+3]=p.intensity*.01,a[4*h]=Math.round(p.angle*255/180),a[4*h+1]=Math.round(p.contrast*2.55),a[4*h+2]=_===5?255:0,a[4*h+3]=Math.round(p.glow*2.55),h++}let b=r.subarray(S,u);c[M===3?4:p.opacity<100||x||_===5?1:0].push(b),M===1&&c[2].push(b),M===2&&p.glow&&c[3].push(b)}let f=new bt;f.setAttribute("position",new Mt(t,3)),f.setAttribute("color",new Mt(i,3)),f.setAttribute("radial",new Mt(s,3)),f.setAttribute("surface",new Mt(o,4)),f.setAttribute("detail",new Mt(a,4,!0));let d=new Uint32Array(c.reduce((g,v)=>v.reduce((p,l)=>p+l.length,g),0)),m=0;for(let g of[0,2,1,3,4]){let v=m;for(let p of c[g])d.set(p,m),m+=p.length;m>v&&f.addGroup(v,m-v,g)}return f.setIndex(new Mt(d,1)),f}var Pr,xd,cn,gn,Nl;function Sd(n){let e=new Ve(n.color),t=.19+.81*(.25*e.r+.65*e.g+.1*e.b);return new Ve(.012*t,.91*t,.47*t)}var Ss=new Ks(new Tn,1085802);Ss.material.transparent=!0;Ss.material.opacity=.6;Ss.material.fog=!1;function bh(n,e){if(n&&(An.remove(n),n.geometry.dispose()),!e.length)return;let t=new wt(Ol(e),rr);return An.add(t),t}function Cn(n,e){Nl=null,gn&&gn.remove(Ss);let t=e?.size>0;Pr=bh(Pr,t?n.filter(i=>!e.has(i)):n),gn=bh(gn,t?[...e].map(i=>({...i,color:Sd(i),brush:{...kn,profile:i.brush?.profile||"Round"},flow:null})):[]),gn&&(gn.geometry.computeBoundingBox(),Ss.box.copy(gn.geometry.boundingBox),gn.add(Ss),gn.matrixAutoUpdate=!1,gn.renderOrder=1),zn()}function bd(n,e){if(Nl!==n&&(Cn(n),Nl=n),!Pr)return;let t=Pr.geometry.attributes.color,i=0;for(let r of n){let s=e.has(r)?Sd(r):new Ve(r.color),o=i+r.p.length/4*Ir;for(;i<o;i++)t.setXYZ(i,s.r,s.g,s.b)}t.needsUpdate=!0,zn()}function Ah(n){gn&&(gn.matrix.copy(n),gn.matrixWorldNeedsUpdate=!0,zn())}function jn(){return Rt}function ui(n){xd=bh(xd,n),zn()}var Di=new $s(80,80,8559533,10071226);Di.renderOrder=-3;Di.position.y=-1.38;Di.material.transparent=!0;Di.material.opacity=.29;Di.material.depthWrite=!1;An.add(Di);An.fog=new Gs(15397109,.05);var Bl=new Qs(40);Bl.setColors(15293259,2402170,3704796);Bl.visible=!1;An.add(Bl);var wh=xh($t,zn),uo=xh($t,()=>{}),wd=ci;function go(){wh.draw(An,Rt,wd,ue,Ct.width,Ct.height)}function vo(n=ci){wd=n,Bl.visible=n.axes,Di.visible=n.grid,document.getElementById("editor").classList.toggle("customWorld",n.background!=="Studio"),document.getElementById("grid").classList.toggle("on",n.grid),An.fog.color.set(n.world),An.fog.density=n.render&&n.fog?n.density/100:.05,Di.material.fog=!0,wh.load(n.background==="Photo"?n.backdrop:null)?.catch(()=>{}),n.background==="Studio"&&!(n.render&&(n.blur||n.grain||n.pixels))&&wh.release(),zn()}function Td(n,e){go();let t=document.createElement("canvas"),i=t.getContext("2d"),r=n/innerWidth,s=e/innerHeight,o=i.createRadialGradient(0,0,0,0,0,1);return o.addColorStop(0,"#fbfcfd"),o.addColorStop(.68,"#edf2f5"),o.addColorStop(1,"#e0e8ef"),i.save(),i.translate(.5-(r-.48)/.7354,.5-(s-.38)/.8768),i.fillStyle=o,i.fillRect(-2,-2,4,4),i.restore(),i.drawImage(Ct,Math.floor(r*Ct.width),Math.floor(s*Ct.height),1,1,0,0,1,1),"#"+Array.from(i.getImageData(0,0,1,1).data.slice(0,3),a=>a.toString(16).padStart(2,"0")).join("")}function Ed(){return{heading:Math.round(Xt.radToDeg(Math.atan2(Math.sin(ue.yaw),Math.cos(ue.yaw)))),altitude:Math.round(Xt.radToDeg(ue.pitch))}}var yd=new ri(-1,1,1,-1,.01,500),Dl=new Zt(36,1,.01,500),Rt=Dl,Sh=!1,Ad;function Cd(n){Ad=n}var ue={yaw:0,pitch:0,d:10,target:new zt,flat:!1};function kl(n,e){return n.focal?18/(n.focal*e):Math.tan(Math.PI/10)}function bs(n=ue){return n.focal??18/(innerWidth/innerHeight*Math.tan(Math.PI/10))}function Rd(){delete ue.focal,delete ue.pin}function xo(n=!1){Rd(),Object.assign(ue,{yaw:n?.79:0,pitch:n?.35:0,d:Math.max(9.4,8.9*innerHeight/innerWidth),target:new zt,flat:!1}),hn()}function Lr(n){n&&(Rd(),Object.assign(ue,n,{target:new zt().fromArray(n.target)}),hn())}function fi(){return{...ue,target:ue.target.toArray()}}function Id(n,e){let t=new $n,i=new wt(Ol(e),rr),r=new ri(-3,3,.78,-.78,.01,20);r.position.z=5,t.add(i);let s=n.getContext("2d"),o=Math.min(Ct.width/n.width,Ct.height/n.height,1),a=Math.floor(n.width*o),c=Math.floor(n.height*o),h=$t.getPixelRatio();try{$t.setViewport(0,0,a/h,c/h),$t.render(t,r),s.clearRect(0,0,n.width,n.height),s.drawImage(Ct,0,Ct.height-c,a,c,0,0,n.width,n.height)}finally{i.geometry.dispose(),$t.setViewport(0,0,innerWidth,innerHeight),go()}}async function zl(n,e=480,t=320){let i=new $n,r=Al(i,()=>{});r.sync(n.images,-2),await r.ready();let s=n.environment||ci,o=s.background==="Photo"?new Ot(await ir(s.backdrop)):null;o&&(o.colorSpace=Ft,o.needsUpdate=!0);let{yaw:a,pitch:c,d:h,target:u,flat:f}=n.camera,d=e/t,m=kl(n.camera,d),g=h*m,v=f?new ri(-g*d,g*d,g,-g,.01,500):new Zt(Xt.radToDeg(2*Math.atan(m)),d,.01,500),p=new zt().fromArray(u);v.position.setFromSphericalCoords(h,Math.PI/2-c,a).add(p),v.lookAt(p);let l=new wt(Ol(Cr(n)),rr);i.add(l);let x=document.createElement("canvas");x.width=e,x.height=t;let S=x.getContext("2d"),_=Math.min(Ct.width/e,Ct.height/t,1),M=Math.floor(e*_),y=Math.floor(t*_),w=$t.getPixelRatio();try{return $t.setViewport(0,0,M/w,y/w),uo.draw(i,v,s,n.camera,M,y,{texture:o}),S.drawImage(Ct,0,Ct.height-y,M,y,0,0,e,t),x.toDataURL("image/webp",.9)}finally{$t.setViewport(0,0,innerWidth,innerHeight),l.geometry.dispose(),r.sync(),o?.dispose(),go()}}function Ch(){ue.pin&&ue.target.fromArray(ue.pin);let n=Math.max(Math.abs(Math.cos(ue.yaw)),Math.abs(Math.sin(ue.yaw)));Math.abs(Math.tan(ue.pitch))>n?(ue.pitch=Math.sign(ue.pitch)*(Math.PI/2-1e-4),ue.yaw=0):(ue.pitch=0,ue.yaw=Math.round(ue.yaw/(Math.PI/2))*Math.PI/2),ue.flat=!0,hn()}function Rh(n,e){let t=ue.yaw-n*.006,i=Xt.clamp(ue.pitch+e*.006,-1.5707,1.5707);if(ue.pin){let r=new zt().fromArray(ue.pin),s=new pn().setFromEuler(new On(-i,t,0,"YXZ"));ue.target.sub(r).applyQuaternion(Rt.quaternion.clone().invert()).applyQuaternion(s).add(r)}ue.yaw=t,ue.pitch=i,hn()}function Fy(){let n=Ny.getContext("2d");n.clearRect(0,0,180,180);let e=Rt.quaternion.clone().invert(),i=[new zt(1,0,0),Md.clone(),new zt(0,0,1)].flatMap((r,s)=>[1,-1].map(o=>({v:r.clone().multiplyScalar(o).applyQuaternion(e),s:o,i:s})));for(let{v:r,s,i:o}of i.sort((a,c)=>a.v.z-c.v.z)){let a=90+r.x*64,c=90-r.y*64;n.globalAlpha=s>0?1:.45,n.strokeStyle=n.fillStyle=["#e95b4b","#24a77a","#3887dc"][o],n.lineWidth=4,n.beginPath(),n.moveTo(90,90),n.lineTo(a,c),n.stroke(),n.beginPath(),n.arc(a,c,s>0?18:8,0,7),n.fill(),s>0&&(n.fillStyle="white",n.font="bold 21px Arial",n.textAlign="center",n.fillText("XYZ"[o],a,c+7))}}function hn(){let n=innerWidth/innerHeight,e=kl(ue,n),t=ue.d*e;Dl.fov=Xt.radToDeg(2*Math.atan(e)),Rt=ue.flat?yd:Dl,Object.assign(yd,{left:-t*n,right:t*n,top:t,bottom:-t}),Dl.aspect=n,Rt.position.setFromSphericalCoords(ue.d,Math.PI/2-ue.pitch,ue.yaw).add(ue.target),Rt.lookAt(ue.target),Rt.updateProjectionMatrix(),Rt.updateMatrixWorld(),document.querySelector("#lens").textContent=ue.flat?"Orthographic":"Perspective \xB7 "+Math.round(bs())+" mm";let i=document.getElementById("pivotMarker");if(i.hidden=!ue.pin||!document.getElementById("showPivot").checked,!i.hidden){let r=new zt().fromArray(ue.pin).project(Rt);i.hidden=Math.abs(r.z)>1,i.style.left=(r.x+1)*50+"%",i.style.top=(1-r.y)*50+"%"}Ad?.(),document.querySelector("#projection").classList.toggle("on",ue.flat),Fy(),zn()}function zn(){Sh||(Sh=!0,requestAnimationFrame(()=>{Sh=!1,go()}))}function Pd(){$t.setPixelRatio(Math.min(2,devicePixelRatio)),$t.setSize(innerWidth,innerHeight,!1),hn()}window.addEventListener("resize",Pd);Pd();function Ih(n,e){return vd.setFromCamera({x:n/innerWidth*2-1,y:1-e/innerHeight*2},Rt),vd}function po(n,e){return Ih(n,e).ray.intersectPlane(new wn().setFromNormalAndCoplanarPoint(Rt.getWorldDirection(new zt),ue.target),new zt)}function yo(n,e,t,i,r){let s=po(n,e);ue.d=Xt.clamp(ue.d*r,.45,400),hn(),ue.target.add(s.sub(po(t,i))),hn()}function Vl(n,e){let t=Fl.target||cn;return t?Ih(n,e).intersectObject(t,!1)[0]?.point:po(n,e)}function Kt(){return 2*ue.d*kl(ue,innerWidth/innerHeight)/innerHeight}function Ld(n,e){let t=new zt,i=Kt();return n.map(r=>{let{p:s}=r,o=new Float64Array(s.length),a=1/0,c=1/0,h=-1/0,u=-1/0;for(let f=0;f<s.length;f+=4){t.fromArray(s,f).applyMatrix4(Rt.matrixWorldInverse);let d=-t.z,m=e+s[f+3]/i*(ue.flat?1:ue.d/Math.max(.01,d));t.applyMatrix4(Rt.projectionMatrix);let g=(t.x+1)*innerWidth/2,v=(1-t.y)*innerHeight/2;o[f]=g,o[f+1]=v,o[f+2]=d,o[f+3]=m,a=Math.min(a,g-m),h=Math.max(h,g+m),c=Math.min(c,v-m),u=Math.max(u,v+m)}return{stroke:r,screen:o,left:a,right:h,top:c,bottom:u}})}function _o(n,e=!1,t=!1){let i=Ld(n,8),r=Kt();return(s,o)=>{let a,c=1/0,h=1/0;for(let{stroke:u,screen:f,left:d,right:m,top:g,bottom:v}of i)if(!(s<d||s>m||o<g||o>v))for(let p=4;p<f.length;p+=4){let l=f[p-4],x=f[p-3],S=f[p]-l,_=f[p+1]-x,M=Xt.clamp(((s-l)*S+(o-x)*_)/(S*S+_*_||1),0,1),y=l+S*M,w=x+_*M,T=Xt.lerp(f[p-2],f[p+2],M),b=Math.hypot(y-s,w-o)-Xt.lerp(f[p-1],f[p+3],M);if(!(T<Rt.near||T>Rt.far||b>0||b>c+.1||Math.abs(b-c)<.1&&T>h)){if((cn||Fl.target)&&!e){let E=Vl(y,w);if(E&&-E.applyMatrix4(Rt.matrixWorldInverse).z+r*2<T)continue}if(a=u,t){let E=ue.flat?M:M*f[p-2]/((1-M)*f[p+2]+M*f[p-2]);a=new zt().fromArray(u.p,p-4).lerp(new zt().fromArray(u.p,p),E)}c=b,h=T}}return a}}function Dd(n,e,t){let i=_o(n,!0,!0)(e,t);if(i)return i;if(!Di.visible)return null;let r=Ih(e,t).ray.intersectPlane(new wn(Md,1.38),new zt);return r&&Math.max(Math.abs(r.x),Math.abs(r.z))<=40?r:null}function Ud(n){if(!n.length)return!1;let e=new Tn,t=new zt,i=0;for(let{p:o}of n)for(let a=0;a<o.length;a+=4)e.expandByPoint(t.fromArray(o,a)),i=Math.max(i,o[a+3]);let r=e.expandByScalar(i).getBoundingSphere(new Ri),s=kl(ue,innerWidth/innerHeight)*Math.min(1,innerWidth/innerHeight);return ue.target.copy(r.center),delete ue.pin,ue.d=Xt.clamp(r.radius*1.12/(ue.flat?s:Math.sin(Math.atan(s))),.45,400),hn(),!0}function Nd(n,e,t){let i=Kt()*2,r=cn||Fl.target?(s,o,a)=>{let c=Vl(s,o);return c&&-c.applyMatrix4(Rt.matrixWorldInverse).z+i<a}:null;return cd(Ld(n,0),{radius:e,vacuum:t,shield:r,flat:ue.flat,near:Rt.near,far:Rt.far})}function Hl(n,e){return{kind:n,center:ue.target.toArray(),q:Rt.quaternion.toArray(),w:Kt()*innerWidth*.76,h:Kt()*innerHeight*.72,points:e}}function Fd(){return cn.geometry.computeBoundingBox(),cn.geometry.boundingBox.getCenter(new zt)}function Od(n){cn.matrixAutoUpdate=!1,cn.matrix.copy(n),cn.matrixWorldNeedsUpdate=!0,zn()}function Ui(n,e=null){if(cn&&(An.remove(cn),cn.traverse(a=>{a.geometry.dispose(),a.material.dispose()}),cn=null),zn(),!n)return;let t=_h(n),i=e||Array.from({length:t.attributes.position.count},()=>1);t.setAttribute("progress",new ut(i,1));let r=n.matrix?n.segments:n.kind==="Sphere"?24:n.kind==="Plane"?Math.max(4,Math.round(12*n.w/n.h)):12,s=n.kind==="Cube"?n.segments:12,o=new Jt({transparent:!0,side:Wt,depthWrite:!1,uniforms:{scale:{value:new at(r,s)}},vertexShader:"attribute float progress;varying float start;varying vec2 v;void main(){start=progress;v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float start;varying vec2 v;uniform vec2 scale;
 void main(){vec2 t=v*scale; vec2 grid=abs(fract(t-.5)-.5)/max(fwidth(t),vec2(.0001));
 float l=1.-smoothstep(.0,1.,min(grid.x,grid.y));
 vec2 e=min(v,1.-v)/max(fwidth(v),vec2(.00001));
 float edge=1.-smoothstep(.4,1.8,min(e.x,e.y));
 gl_FragColor=start<max(.012,2.*fwidth(start))?vec4(1.,.38,.05,.97):vec4(.15,.61,.8,.085+.19*l+.45*edge);}`});cn=new wt(t,o),cn.updateMatrixWorld(),An.add(cn)}var _d,fo=new Ei;for(let n=0;n<3;n++){let e=new zt().setComponent(n,1);fo.add(new js(e,new zt,1,[15293259,2402170,3704796][n]))}function Bd(n){clearTimeout(_d),fo.children.forEach((e,t)=>{e.visible=!!(n&1<<t)}),fo.scale.setScalar(Kt()*135),An.add(fo),zn(),_d=setTimeout(()=>{An.remove(fo),zn()},1200)}function kd(n){let e=Rt.clone(),t=innerWidth/innerHeight,i=new $n,r=Al(i,()=>{}),o=Pr&&!gn&&!Nl?Pr.geometry:Ol(Cr(n)),a=new wt(o,rr),c=n.environment||ci,h=fi(),u=uo.load(c.background==="Photo"?c.backdrop:null);i.add(a);let f=(n.images||[]).filter(v=>v.mode==="trace"||v.mode==="view"),d=!1,m=!1;async function g(v,{background:p,color:l,include:x},S){let _=x&&f.length>0;if(_!==d&&(r.sync(_?f:[],-2),d=_),_&&await r.ready(),await u,m)return;let{width:M,height:y}=v,w=v.getContext("2d");if(!w)throw Error("Canvas unavailable. Choose a lower resolution.");let T=Math.max(M,y*t),b=T/t,E=(T-M)/2,R=(b-y)/2;if(w.clearRect(0,0,M,y),p==="studio"){w.save(),w.translate(T*.48-E,b*.38-R),w.scale(T*.52*Math.SQRT2,b*.62*Math.SQRT2);let Z=w.createRadialGradient(0,0,0,0,0,1);Z.addColorStop(0,"#fbfcfd"),Z.addColorStop(.68,"#edf2f5"),Z.addColorStop(1,"#e0e8ef"),w.fillStyle=Z,w.fillRect(-2,-2,4,4),w.restore()}else p==="solid"&&(w.fillStyle=l,w.fillRect(0,0,M,y));let I=c.render&&p!=="transparent"?Math.min(Math.floor(Math.min(Ct.width,Ct.height)/4),(c.blur?25:0)+(c.pixels?Math.ceil(c.block*T/innerWidth/2)+1:0)):0,D=Math.min(Ct.width-2*I,1536),N=Math.min(Ct.height-2*I,1536);if(!D||!N)throw Error("Reopen the drawing and try again.");let z=Math.ceil(M/D)*Math.ceil(y/N),k=0;for(let Z=0;Z<y;Z+=N)for(let W=0;W<M;W+=D){let ee=Math.min(D,M-W),te=Math.min(N,y-Z),V=$t.getPixelRatio();if(Ct.width<ee||Ct.height<te||$t.getContext().isContextLost())throw Error("Display changed. Reopen Export image and try again.");let Q=E+W-I,ce=R+Z-I,he=ee+2*I,fe=te+2*I;e.setViewOffset(T,b,Q,ce,he,fe);let U=$t.getViewport(new St);try{$t.setViewport(0,0,he/V,fe/V),uo.draw(i,e,c,h,he,fe,{background:p,color:l,x:Q,y:ce,fw:T,fh:b}),w.drawImage(Ct,I,Ct.height-te-I,ee,te,W,Z,ee,te)}finally{$t.setViewport(U),go()}S&&++k<z&&await S(k/z)}}return{draw:g,aspect:t,hasInk:o.index.count>0,planes:f.length,flat:e.isOrthographicCamera,dispose(){m=!0,r.sync(),Pr?.geometry!==o&&o.dispose(),uo.load(null),uo.release()}}}function zd(n,e,{mode:t,radius:i,inner:r,strength:s}){let o=Ul.memory,a=Ms+n.byteLength-o.buffer.byteLength;a>0&&o.grow(Math.ceil(a/65536));let c=new Float64Array(o.buffer,Ms,n.length);c.set(n);let h=!1;for(let[u,f,d,m]of e)Ul.deform(Ms,n.length/3,t,u,f,d,m,i,r,s)&&(h=!0);return h&&n.set(c),h}var lt=n=>document.getElementById(n),Oy=["Push","Pinch","Comb"],Ph=["Size","Range","Strength"];function Vd(){let n=+lt("liqSize").value/2;return{mode:Oy.indexOf(lt("liqMode").value),radius:n,inner:n*lt("liqRange").value/100,strength:lt("liqStrength").value/100}}function By(n,e,t,i){let r=Vd(),s=jn(),o=new O,a=new O(1,0,0).applyQuaternion(s.quaternion),c=new O(0,1,0).applyQuaternion(s.quaternion),h=Kt();function u(x){let S=[],_=1/0,M=1/0,y=-1/0,w=-1/0,T=x.p;for(let b=0;b<T.length;b+=4){o.fromArray(T,b).applyMatrix4(s.matrixWorldInverse);let E=-o.z;o.applyMatrix4(s.projectionMatrix);let R=(o.x+1)*innerWidth/2,I=(1-o.y)*innerHeight/2,D=E>=s.near&&E<=s.far?h*(ue.flat?1:E/ue.d):0;S.push(R,I,D),D&&(_=Math.min(_,R),y=Math.max(y,R),M=Math.min(M,I),w=Math.max(w,I))}return{line:x,coords:new Float64Array(S),left:_,top:M,right:y,bottom:w}}function f(x){if(r.mode===2||e<=0)return x;let{coords:S,line:_}=x,{p:M,flow:y}=_,w=Math.max(8,r.radius*.4),T,b=0;for(let E=3,R=4;E<S.length;E+=3,R+=4){let I=Math.hypot(S[E]-S[E-3],S[E+1]-S[E-2]),D=S[E+2]&&S[E-1]?Math.min(64,Math.ceil(I/w),e-b+1):1;D>1&&!T&&(T={..._,p:M.slice(0,R)},y&&(T.flow=y.slice(0,R/4)));for(let N=1;N<D;N++){let z=N/D,k=z*S[E-1]/((1-z)*S[E+2]+z*S[E-1]);for(let Z=0;Z<4;Z++)T.p.push(M[R+Z-4]*(1-k)+M[R+Z]*k);y&&T.flow.push(y[R/4-1]*(1-k)+y[R/4]*k),b++}T&&(T.p.push(M[R],M[R+1],M[R+2],M[R+3]),y&&T.flow.push(y[R/4]))}return T?{...u(T),added:b}:x}let d=n.map(u),m=n.slice(),g=[],v=!1;function p(x,S){let _=Math.hypot(x-t,S-i);if(_<.35)return;let M=Math.ceil(_/Math.min(6,r.radius*.18)),y=(x-t)/M,w=(S-i)/M;for(let T=0;T<M;T++)g.push([t+(T+.5)*y,i+(T+.5)*w,y,w]);t=x,i=S}function l(){if(!g.length||!r.strength)return!1;let x=!1,S=1/0,_=1/0,M=-1/0,y=-1/0;for(let[w,T]of g)S=Math.min(S,w-r.radius),M=Math.max(M,w+r.radius),_=Math.min(_,T-r.radius),y=Math.max(y,T+r.radius);for(let w=0;w<d.length;w++){let T=d[w];if(T.left>M||T.right<S||T.top>y||T.bottom<_)continue;T.base||(T=f(T),T.base=T.coords.slice());let{coords:b,base:E,line:R}=T;if(zd(b,g,r)){T.edited||(e-=T.added||0,T.edited={...R,p:R.p.slice()},d[w]=T,m[w]=T.edited);for(let I=0,D=0;I<b.length;I+=3,D+=4){let N=b[I+2];if(!N)continue;let z=(b[I]-E[I])*N,k=(E[I+1]-b[I+1])*N;o.fromArray(R.p,D).addScaledVector(a,z).addScaledVector(c,k).toArray(T.edited.p,D)}T.left=Math.min(T.left,S),T.right=Math.max(T.right,M),T.top=Math.min(T.top,_),T.bottom=Math.max(T.bottom,y),x=v=!0}}return g.length=0,x}return{move:p,flush:l,next:m,get changed(){return v}}}function Hd({selected:n,ink:e,total:t,controls:i,exit:r}){let s=[...n],o=e.filter(I=>!n.has(I)),a=lt("liqPanel"),c=lt("liqCursor"),h=lt("liqMode"),u=s,f=null,d=!1,m=!1,g=[],v=[],p=3e5-t+s.reduce((I,D)=>I+D.p.length/4,0),l=["Drag to move nearby points.","Pull points toward the brush center.","Rub over uneven lines to smooth them."];lt("editor").classList.add("liquifying"),lt("liqActions").hidden=!1,lt("liqCount").textContent=s.length+" selected";function x(I,D){c.style.left=I+"px",c.style.top=D+"px",c.hidden=m||d}function S(){c.hidden=!0}function _(){let{radius:I,inner:D,mode:N}=Vd();c.style.width=c.style.height=2*I+"px",lt("liqCore").style.width=lt("liqCore").style.height=2*D+"px",c.dataset.mode=h.value,lt("liqHint").textContent=l[N];for(let z of Ph)lt("liq"+z+"Out").textContent=lt("liq"+z).value+(z==="Size"?" px":"%")}function M(){S(),lt("undo").disabled=!g.length||d,lt("redo").disabled=!v.length||d,lt("liqReset").disabled=lt("liqCompare").disabled=u===s,lt("liqApply").disabled=d,lt("liqCompare").classList.toggle("on",d),lt("liqSwitch").textContent=m?"Liquify":"Transform",a.hidden=m,i.show(m?u.length:0),m?(ui([]),Cn(o,new Set(d?s:u))):ui(d?s:u)}function y(I){g.push(u),g.length>60&&g.shift(),v.length=0,u=I,M()}function w(I){if(d||f)return;let D=I?v:g;D.length&&((I?g:v).push(u),u=D.pop(),M())}function T(){S(),(f||d)&&(f=null,d=!1,M())}function b(I){i.cancel(),T(),lt("editor").classList.remove("liquifying"),a.hidden=lt("liqActions").hidden=!0,ui([]);for(let D of["liqGrip","liqCompare","liqSwitch","liqReset","liqCancel","liqApply",...Ph.map(N=>"liq"+N),"liqMode"]){let N=lt(D);N.onclick=N.oninput=N.onpointerdown=N.onpointermove=N.onpointerup=N.onpointercancel=N.onlostpointercapture=N.onkeydown=N.onkeyup=N.onblur=null}r(I&&u!==s?new Map(s.map((D,N)=>[D,u[N]])):null,I)}h.oninput=_;let E=lt("liqGrip");E.onpointerdown=I=>{E.setPointerCapture(I.pointerId);let D=h.selectedIndex;E.onpointermove=N=>{E.hasPointerCapture(N.pointerId)&&(h.selectedIndex=Math.min(2,Math.max(0,D+Math.round((N.clientY-I.clientY)/30))),_())}};for(let I of Ph){let D=lt("liq"+I);D.oninput=()=>{_(),x(innerWidth/2,innerHeight/2)},D.onpointerup=D.onpointercancel=D.onblur=S}lt("liqReset").onclick=()=>{u!==s&&y(s)},lt("liqSwitch").onclick=()=>{m=!m,m||Cn(o),M()};let R=lt("liqCompare");return R.onpointerdown=I=>{R.setPointerCapture(I.pointerId),d=!0,M()},R.onpointerup=R.onpointercancel=R.onlostpointercapture=R.onblur=()=>{d&&(d=!1,M())},R.onkeydown=I=>{(I.key===" "||I.key==="Enter")&&(I.preventDefault(),d=!0,M())},R.onkeyup=R.onblur,lt("liqApply").onclick=()=>b(!0),lt("liqCancel").onclick=()=>b(!1),Cn(o),_(),M(),{liquid:!0,step:w,hide:S,abort:T,cancel:()=>b(!1),apply:()=>b(!0),get solid(){return m||d},selection:()=>m&&!d?new Set(u):null,transformed:I=>y(u.map(D=>I.get(D)||D)),cursorAt:x,begin(I,D){let N=p-u.reduce((z,k)=>z+k.p.length/4,0);f=By(u,N,I,D),x(I,D)},move(I,D){x(I,D),f.move(I,D)},preview(){f?.flush()&&ui(f.next)},finish(){f.flush();let I=f.changed?f.next:null;f=null,S(),I&&y(I)}}}var Vt=Uint8Array,Rn=Uint16Array,Fh=Int32Array,Oh=new Vt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Bh=new Vt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Gd=new Vt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Kd=function(n,e){for(var t=new Rn(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new Fh(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},jd=Kd(Oh,2),ky=jd.b,Dh=jd.r;ky[28]=258,Dh[258]=28;var Qd=Kd(Bh,0),l1=Qd.b,Wd=Qd.r,Uh=new Rn(32768);for(ct=0;ct<32768;++ct)Ni=(ct&43690)>>1|(ct&21845)<<1,Ni=(Ni&52428)>>2|(Ni&13107)<<2,Ni=(Ni&61680)>>4|(Ni&3855)<<4,Uh[ct]=((Ni&65280)>>8|(Ni&255)<<8)>>1;var Ni,ct,wo=(function(n,e,t){for(var i=n.length,r=0,s=new Rn(e);r<i;++r)n[r]&&++s[n[r]-1];var o=new Rn(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(t){a=new Rn(1<<e);var c=15-e;for(r=0;r<i;++r)if(n[r])for(var h=r<<4|n[r],u=e-n[r],f=o[n[r]-1]++<<u,d=f|(1<<u)-1;f<=d;++f)a[Uh[f]>>c]=h}else for(a=new Rn(i),r=0;r<i;++r)n[r]&&(a[r]=Uh[o[n[r]-1]++]>>15-n[r]);return a}),Dr=new Vt(288);for(ct=0;ct<144;++ct)Dr[ct]=8;var ct;for(ct=144;ct<256;++ct)Dr[ct]=9;var ct;for(ct=256;ct<280;++ct)Dr[ct]=7;var ct;for(ct=280;ct<288;++ct)Dr[ct]=8;var ct,Wl=new Vt(32);for(ct=0;ct<32;++ct)Wl[ct]=5;var ct,zy=wo(Dr,9,0);var Vy=wo(Wl,5,0);var ep=function(n){return(n+7)/8|0},tp=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Vt(n.subarray(e,t))};var Hy=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Vn=function(n,e,t){var i=new Error(e||Hy[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Vn),!t)throw i;return i};var Fi=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8},So=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8,n[i+2]|=t>>16},Lh=function(n,e){for(var t=[],i=0;i<n.length;++i)n[i]&&t.push({s:i,f:n[i]});var r=t.length,s=t.slice();if(!r)return{t:ip,l:0};if(r==1){var o=new Vt(t[0].s+1);return o[t[0].s]=1,{t:o,l:1}}t.sort(function(M,y){return M.f-y.f}),t.push({s:-1,f:25001});var a=t[0],c=t[1],h=0,u=1,f=2;for(t[0]={s:-1,f:a.f+c.f,l:a,r:c};u!=r-1;)a=t[t[h].f<t[f].f?h++:f++],c=t[h!=u&&t[h].f<t[f].f?h++:f++],t[u++]={s:-1,f:a.f+c.f,l:a,r:c};for(var d=s[0].s,i=1;i<r;++i)s[i].s>d&&(d=s[i].s);var m=new Rn(d+1),g=Nh(t[u-1],m,0);if(g>e){var i=0,v=0,p=g-e,l=1<<p;for(s.sort(function(y,w){return m[w.s]-m[y.s]||y.f-w.f});i<r;++i){var x=s[i].s;if(m[x]>e)v+=l-(1<<g-m[x]),m[x]=e;else break}for(v>>=p;v>0;){var S=s[i].s;m[S]<e?v-=1<<e-m[S]++-1:++i}for(;i>=0&&v;--i){var _=s[i].s;m[_]==e&&(--m[_],++v)}g=e}return{t:new Vt(m),l:g}},Nh=function(n,e,t){return n.s==-1?Math.max(Nh(n.l,e,t+1),Nh(n.r,e,t+1)):e[n.s]=t},Xd=function(n){for(var e=n.length;e&&!n[--e];);for(var t=new Rn(++e),i=0,r=n[0],s=1,o=function(c){t[i++]=c},a=1;a<=e;++a)if(n[a]==r&&a!=e)++s;else{if(!r&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(r),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(r);s=1,r=n[a]}return{c:t.subarray(0,i),n:e}},bo=function(n,e){for(var t=0,i=0;i<e.length;++i)t+=n[i]*e[i];return t},np=function(n,e,t){var i=t.length,r=ep(e+2);n[r]=i&255,n[r+1]=i>>8,n[r+2]=n[r]^255,n[r+3]=n[r+1]^255;for(var s=0;s<i;++s)n[r+s+4]=t[s];return(r+4+i)*8},qd=function(n,e,t,i,r,s,o,a,c,h,u){Fi(e,u++,t),++r[256];for(var f=Lh(r,15),d=f.t,m=f.l,g=Lh(s,15),v=g.t,p=g.l,l=Xd(d),x=l.c,S=l.n,_=Xd(v),M=_.c,y=_.n,w=new Rn(19),T=0;T<x.length;++T)++w[x[T]&31];for(var T=0;T<M.length;++T)++w[M[T]&31];for(var b=Lh(w,7),E=b.t,R=b.l,I=19;I>4&&!E[Gd[I-1]];--I);var D=h+5<<3,N=bo(r,Dr)+bo(s,Wl)+o,z=bo(r,d)+bo(s,v)+o+14+3*I+bo(w,E)+2*w[16]+3*w[17]+7*w[18];if(c>=0&&D<=N&&D<=z)return np(e,u,n.subarray(c,c+h));var k,Z,W,ee;if(Fi(e,u,1+(z<N)),u+=2,z<N){k=wo(d,m,0),Z=d,W=wo(v,p,0),ee=v;var te=wo(E,R,0);Fi(e,u,S-257),Fi(e,u+5,y-1),Fi(e,u+10,I-4),u+=14;for(var T=0;T<I;++T)Fi(e,u+3*T,E[Gd[T]]);u+=3*I;for(var V=[x,M],Q=0;Q<2;++Q)for(var ce=V[Q],T=0;T<ce.length;++T){var he=ce[T]&31;Fi(e,u,te[he]),u+=E[he],he>15&&(Fi(e,u,ce[T]>>5&127),u+=ce[T]>>12)}}else k=zy,Z=Dr,W=Vy,ee=Wl;for(var T=0;T<a;++T){var fe=i[T];if(fe>255){var he=fe>>18&31;So(e,u,k[he+257]),u+=Z[he+257],he>7&&(Fi(e,u,fe>>23&31),u+=Oh[he]);var U=fe&31;So(e,u,W[U]),u+=ee[U],U>3&&(So(e,u,fe>>5&8191),u+=Bh[U])}else So(e,u,k[fe]),u+=Z[fe]}return So(e,u,k[256]),u+Z[256]},Gy=new Fh([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),ip=new Vt(0),Wy=function(n,e,t,i,r,s){var o=s.z||n.length,a=new Vt(i+o+5*(1+Math.ceil(o/7e3))+r),c=a.subarray(i,a.length-r),h=s.l,u=(s.r||0)&7;if(e){u&&(c[0]=s.r>>3);for(var f=Gy[e-1],d=f>>13,m=f&8191,g=(1<<t)-1,v=s.p||new Rn(32768),p=s.h||new Rn(g+1),l=Math.ceil(t/3),x=2*l,S=function(Ye){return(n[Ye]^n[Ye+1]<<l^n[Ye+2]<<x)&g},_=new Fh(25e3),M=new Rn(288),y=new Rn(32),w=0,T=0,b=s.i||0,E=0,R=s.w||0,I=0;b+2<o;++b){var D=S(b),N=b&32767,z=p[D];if(v[N]=z,p[D]=N,R<=b){var k=o-b;if((w>7e3||E>24576)&&(k>423||!h)){u=qd(n,c,0,_,M,y,T,E,I,b-I,u),E=w=T=0,I=b;for(var Z=0;Z<286;++Z)M[Z]=0;for(var Z=0;Z<30;++Z)y[Z]=0}var W=2,ee=0,te=m,V=N-z&32767;if(k>2&&D==S(b-V))for(var Q=Math.min(d,k)-1,ce=Math.min(32767,b),he=Math.min(258,k);V<=ce&&--te&&N!=z;){if(n[b+W]==n[b+W-V]){for(var fe=0;fe<he&&n[b+fe]==n[b+fe-V];++fe);if(fe>W){if(W=fe,ee=V,fe>Q)break;for(var U=Math.min(V,fe-2),G=0,Z=0;Z<U;++Z){var J=b-V+Z&32767,ie=v[J],pe=J-ie&32767;pe>G&&(G=pe,z=J)}}}N=z,z=v[N],V+=N-z&32767}if(ee){_[E++]=268435456|Dh[W]<<18|Wd[ee];var Pe=Dh[W]&31,tt=Wd[ee]&31;T+=Oh[Pe]+Bh[tt],++M[257+Pe],++y[tt],R=b+W,++w}else _[E++]=n[b],++M[n[b]]}}for(b=Math.max(b,R);b<o;++b)_[E++]=n[b],++M[n[b]];u=qd(n,c,h,_,M,y,T,E,I,b-I,u),h||(s.r=u&7|c[u/8|0]<<3,u-=7,s.h=p,s.p=v,s.i=b,s.w=R)}else{for(var b=s.w||0;b<o+h;b+=65535){var L=b+65535;L>=o&&(c[u/8|0]=h,L=o),u=np(c,u+1,n.subarray(b,L))}s.i=o}return tp(a,0,i+ep(u)+r)},Xy=(function(){for(var n=new Int32Array(256),e=0;e<256;++e){for(var t=e,i=9;--i;)t=(t&1&&-306674912)^t>>>1;n[e]=t}return n})(),qy=function(){var n=-1;return{p:function(e){for(var t=n,i=0;i<e.length;++i)t=Xy[t&255^e[i]]^t>>>8;n=t},d:function(){return~n}}};var Yy=function(n,e,t,i,r){if(!r&&(r={l:1},e.dictionary)){var s=e.dictionary.subarray(-32768),o=new Vt(s.length+n.length);o.set(s),o.set(n,s.length),n=o,r.w=s.length}return Wy(n,e.level==null?6:e.level,e.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+e.mem,t,i,r)},Zy=function(n,e){var t={};for(var i in n)t[i]=n[i];for(var i in e)t[i]=e[i];return t};var Pt=function(n,e,t){for(;t;++e)n[e]=t,t>>>=8};var Jy=(function(){function n(e,t){if(typeof e=="function"&&(t=e,e={}),this.ondata=t,this.o=e||{},this.s={l:0,i:32768,w:32768,z:32768},this.b=new Vt(98304),this.o.dictionary){var i=this.o.dictionary.subarray(-32768);this.b.set(i,32768-i.length),this.s.i=32768-i.length}}return n.prototype.p=function(e,t){this.ondata(Yy(e,this.o,0,0,this.s),t)},n.prototype.push=function(e,t){this.ondata||Vn(5),this.s.l&&Vn(4);var i=e.length+this.s.z;if(i>this.b.length){if(i>2*this.b.length-32768){var r=new Vt(i&-32768);r.set(this.b.subarray(0,this.s.z)),this.b=r}var s=this.b.length-this.s.z;this.b.set(e.subarray(0,s),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(e.subarray(s),32768),this.s.z=e.length-s+32768,this.s.i=32766,this.s.w=32768}else this.b.set(e,this.s.z),this.s.z+=e.length;this.s.l=t&1,(this.s.z>this.s.w+8191||t)&&(this.p(this.b,t||!1),this.s.w=this.s.i,this.s.i-=2)},n.prototype.flush=function(){this.ondata||Vn(5),this.s.l&&Vn(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2},n})();var Yd=typeof TextEncoder<"u"&&new TextEncoder,$y=typeof TextDecoder<"u"&&new TextDecoder,Ky=0;try{$y.decode(ip,{stream:!0}),Ky=1}catch{}function Zd(n,e){if(e){for(var t=new Vt(n.length),i=0;i<n.length;++i)t[i]=n.charCodeAt(i);return t}if(Yd)return Yd.encode(n);for(var r=n.length,s=new Vt(n.length+(n.length>>1)),o=0,a=function(u){s[o++]=u},i=0;i<r;++i){if(o+5>s.length){var c=new Vt(o+8+(r-i<<1));c.set(s),s=c}var h=n.charCodeAt(i);h<128||e?a(h):h<2048?(a(192|h>>6),a(128|h&63)):h>55295&&h<57344?(h=65536+(h&1047552)|n.charCodeAt(++i)&1023,a(240|h>>18),a(128|h>>12&63),a(128|h>>6&63),a(128|h&63)):(a(224|h>>12),a(128|h>>6&63),a(128|h&63))}return tp(s,0,o)}var jy=function(n){return n==1?3:n<6?2:n==9?1:0};var Gl=function(n){var e=0;if(n)for(var t in n){var i=n[t].length;i>65535&&Vn(9),e+=i+4}return e},Jd=function(n,e,t,i,r,s,o,a){var c=i.length,h=t.extra,u=a&&a.length,f=Gl(h);Pt(n,e,o!=null?33639248:67324752),e+=4,o!=null&&(n[e++]=20,n[e++]=t.os),n[e]=20,e+=2,n[e++]=t.flag<<1|(s<0&&8),n[e++]=r&&8,n[e++]=t.compression&255,n[e++]=t.compression>>8;var d=new Date(t.mtime==null?Date.now():t.mtime),m=d.getFullYear()-1980;if((m<0||m>119)&&Vn(10),Pt(n,e,m<<25|d.getMonth()+1<<21|d.getDate()<<16|d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1),e+=4,s!=-1&&(Pt(n,e,t.crc),Pt(n,e+4,s<0?-s-2:s),Pt(n,e+8,t.size)),Pt(n,e+12,c),Pt(n,e+14,f),e+=16,o!=null&&(Pt(n,e,u),Pt(n,e+6,t.attrs),Pt(n,e+10,o),e+=14),n.set(i,e),e+=c,f)for(var g in h){var v=h[g],p=v.length;Pt(n,e,+g),Pt(n,e+2,p),n.set(v,e+4),e+=4+p}return u&&(n.set(a,e),e+=u),e},Qy=function(n,e,t,i,r){Pt(n,e,101010256),Pt(n,e+8,t),Pt(n,e+10,t),Pt(n,e+12,i),Pt(n,e+16,r)},$d=(function(){function n(e){this.filename=e,this.c=qy(),this.size=0,this.compression=0}return n.prototype.process=function(e,t){this.ondata(null,e,t)},n.prototype.push=function(e,t){this.ondata||Vn(5),this.c.p(e),this.size+=e.length,t&&(this.crc=this.c.d()),this.process(e,t||!1)},n})();var kh=(function(){function n(e,t){var i=this;t||(t={}),$d.call(this,e),this.d=new Jy(t,function(r,s){i.ondata(null,r,s)}),this.compression=8,this.flag=jy(t.level)}return n.prototype.process=function(e,t){try{this.d.push(e,t)}catch(i){this.ondata(i,null,t)}},n.prototype.push=function(e,t){$d.prototype.push.call(this,e,t)},n})();var rp=(function(){function n(e){this.ondata=e,this.u=[],this.d=1}return n.prototype.add=function(e){var t=this;if(this.ondata||Vn(5),this.d&2)this.ondata(Vn(4+(this.d&1)*8,0,1),null,!1);else{var i=Zd(e.filename),r=i.length,s=e.comment,o=s&&Zd(s),a=r!=e.filename.length||o&&s.length!=o.length,c=r+Gl(e.extra)+30;r>65535&&this.ondata(Vn(11,0,1),null,!1);var h=new Vt(c);Jd(h,0,e,i,a,-1);var u=[h],f=function(){for(var p=0,l=u;p<l.length;p++){var x=l[p];t.ondata(null,x,!1)}u=[]},d=this.d;this.d=0;var m=this.u.length,g=Zy(e,{f:i,u:a,o,t:function(){e.terminate&&e.terminate()},r:function(){if(f(),d){var p=t.u[m+1];p?p.r():t.d=1}d=1}}),v=0;e.ondata=function(p,l,x){if(p)t.ondata(p,l,x),t.terminate();else if(v+=l.length,u.push(l),x){var S=new Vt(16);Pt(S,0,134695760),Pt(S,4,e.crc),Pt(S,8,v),Pt(S,12,e.size),u.push(S),g.c=v,g.b=c+v+16,g.crc=e.crc,g.size=e.size,d&&g.r(),d=1}else d&&f()},this.u.push(g)}},n.prototype.end=function(){var e=this;if(this.d&2){this.ondata(Vn(4+(this.d&1)*8,0,1),null,!0);return}this.d?this.e():this.u.push({r:function(){e.d&1&&(e.u.splice(-1,1),e.e())},t:function(){}}),this.d=3},n.prototype.e=function(){for(var e=0,t=0,i=0,r=0,s=this.u;r<s.length;r++){var o=s[r];i+=46+o.f.length+Gl(o.extra)+(o.o?o.o.length:0)}for(var a=new Vt(i+22),c=0,h=this.u;c<h.length;c++){var o=h[c];Jd(a,e,o,o.f,o.u,-o.c-2,t,o.o),e+=46+o.f.length+Gl(o.extra)+(o.o?o.o.length:0),t+=o.b}Qy(a,e,this.u.length,i,t),this.ondata(null,a,!0),this.d=2},n.prototype.terminate=function(){for(var e=0,t=this.u;e<t.length;e++){var i=t[e];i.t()}this.d=2},n})();function op(n,e,t){let i=new Map(n.groups.map(a=>[a.id,{name:a.name,parts:new Map}])),r=0,s=0,o=0;for(let a of Cr(n)){let c=a.brush||kn;if(!c.opacity||a.flow?.every(g=>!g))continue;if(c.material==="Cutout"&&!t){o++;continue}let h=i.get(a.group),u=[c.material,a.color,c.opacity,c.material==="Glow"?c.glow:0,!!a.flow].join("_");h.parts.has(u)||h.parts.set(u,[]);let f=h.parts.get(u),d=f.at(-1),m=a.p.length/4*e;(!d||d.vertices+m>64e3)&&(d={lines:[],vertices:0,brush:c,color:a.color},f.push(d)),d.lines.push(a),d.vertices+=m,r++,s+=m}return{groups:[...i.values()].filter(a=>a.parts.size),sides:e,strokes:r,skipped:o,vertices:s,triangles:2*s-4*r}}function e_(n,e,t){let{lines:i,vertices:r}=n,s=new Float32Array(r*3),o=t?new Float32Array(r*4):null,a=new(r>65535?Uint32Array:Uint16Array)((2*r-4*i.length)*3),c=0,h=0;for(let d of i){let m=d.brush||kn,g=d.p.length/4;if(Th(s,3*c,d.p,Rr.indexOf(m.profile),d.normal||[0,0,1],e),h=Eh(a,h,c,g,e),o){let v=new Ve(d.color);for(let p=0;p<g;p++)for(let l=0;l<e;l++,c++)v.toArray(o,4*c),o[4*c+3]=d.flow?.[p]??1}else c+=g*e}let u=new bt;u.setAttribute("position",new Mt(s,3)),u.setIndex(new Mt(a,1)),u.computeVertexNormals();let f=u.attributes.normal.array;for(let d=0;d<f.length;d+=3)!f[d]&&!f[d+1]&&!f[d+2]&&(f[d+1]=1);return u.computeBoundingBox(),{pos:s,colors:o,normals:f,indices:a,bounds:u.boundingBox}}var zh=n=>new TextEncoder().encode(n),sp=n=>new Ve(n).convertLinearToSRGB().toArray().map(e=>+e.toFixed(7)).join(" ");function ap(n){let{brush:e,color:t}=n;return{name:e.material+"_"+t.slice(1),lit:e.material==="Shaded",glow:e.material==="Glow"?e.glow/100:0,alpha:e.opacity/100}}function t_(){let n={asset:{version:"2.0",generator:"Arcline"},scene:0,scenes:[{nodes:[]}],nodes:[],meshes:[],materials:[],accessors:[],bufferViews:[]},e=[],t=new Map,i=0,r;function s(a,c,h,u){let f=c==="SCALAR"?34963:34962,d=n.bufferViews.push({buffer:0,byteOffset:i,byteLength:a.byteLength,target:f})-1,m=a instanceof Float32Array?5126:a instanceof Uint16Array?5123:5125;e.push(new Blob([a])),i+=a.byteLength;let g=(4-i%4)%4;g&&(e.push(new Uint8Array(g)),i+=g);let v={bufferView:d,componentType:m,count:a.length/h,type:c};return u&&(v.min=u.min.toArray(),v.max=u.max.toArray()),n.accessors.push(v)-1}function o(a){let{name:c,lit:h,alpha:u,glow:f}=ap(a),d=u<1||!!a.lines[0].flow,m=[c,u,f,d].join("_");if(t.has(m))return t.get(m);let g={name:c,pbrMetallicRoughness:{baseColorFactor:[1,1,1,u],metallicFactor:0,roughnessFactor:.78}};d&&(g.alphaMode="BLEND"),a.brush.material==="Glow"?g.emissiveFactor=new Ve(a.color).multiplyScalar(f).toArray():h||(g.extensions={KHR_materials_unlit:{}},n.extensionsUsed=["KHR_materials_unlit"]);let v=n.materials.push(g)-1;return t.set(m,v),v}return{group(a){r=[];let c=n.meshes.push({name:a,primitives:r})-1;n.scenes[0].nodes.push(n.nodes.push({name:a,mesh:c})-1)},add(a,{pos:c,normals:h,colors:u,indices:f,bounds:d}){let m={POSITION:s(c,"VEC3",3,d),NORMAL:s(h,"VEC3",3),COLOR_0:s(u,"VEC4",4)};r.push({attributes:m,indices:s(f,"SCALAR",1),material:o(a)})},end(){n.buffers=[{byteLength:i}];let a=zh(JSON.stringify(n)),c=new Uint8Array((4-a.length%4)%4).fill(32),h=a.length+c.length,u=new Uint32Array([1179937895,2,28+h+i,h,1313821514]);return new Blob([u,a,c,new Uint32Array([i,5130562]),...e],{type:"model/gltf-binary"})}}}function n_(n){let e=[],t=new Map,i=1,r=`# Arcline, Y up
`,s="",o,a=0,c=n?new rp((d,m)=>{d?o=d:e.push(m)}):null,h=n?new kh("model.obj",{level:1}):null;n&&(c.add(h),r+=`mtllib model.mtl
`);function u(d=!1){if(n?h.push(zh(r),d):e.push(new Blob([r])),r="",o)throw o}function f(d,m){let{name:g,lit:v,alpha:p,glow:l}=ap(d),x=p*(m.flow?m.flow.reduce((_,M)=>_+M,0)/m.flow.length:1),S=[g,x,l].join("_");if(!t.has(S)){let _=g+"_"+(t.size+1);t.set(S,_),s+="newmtl "+_+`
Kd `+sp(m.color)+`
d `+x+`
illum `+(v?2:0)+`
`,v&&(s+=`Ks 0.12 0.12 0.12
Ns 18
`),l&&(s+="Ke "+new Ve(m.color).multiplyScalar(l).convertLinearToSRGB().toArray().join(" ")+`
`),s+=`
`}return t.get(S)}return{group(d){r+="o "+ ++a+"_"+d.replace(/[^\p{L}\p{N}_.-]/gu,"_")+`
`},add(d,{pos:m,normals:g,indices:v},p){let l=n?"":" "+sp(d.color);for(let _=0;_<m.length;_+=3)r+="v "+m[_]+" "+m[_+1]+" "+m[_+2]+l+`
`,r+="vn "+g[_]+" "+g[_+1]+" "+g[_+2]+`
`,r.length>262144&&u();let x=0,S;for(let _ of d.lines){let M=x+(_.p.length/4*p*2-4)*3;if(n){let y=f(d,_);y!==S&&(r+="usemtl "+y+`
`),S=y}for(let y=x;y<M;y+=3){let w=i+v[y],T=i+v[y+1],b=i+v[y+2];r+="f "+w+"//"+w+" "+T+"//"+T+" "+b+"//"+b+`
`,r.length>262144&&u()}x=M}i+=m.length/3},end(){if(u(!0),n){let d=new kh("model.mtl",{level:1});if(c.add(d),d.push(zh(s),!0),c.end(),o)throw o}return new Blob(e,{type:n?"application/zip":"model/obj"})}}}async function lp(n,e,t){let i=e==="glb",r=i?t_():n_(e==="zip"),s=0,o=performance.now();for(let a of n.groups){r.group(a.name);for(let c of a.parts.values())for(let h of c)r.add(h,e_(h,n.sides,i),n.sides),s+=h.vertices,performance.now()-o>40&&(await t(s/n.vertices),o=performance.now())}return r.end()}var It=n=>document.getElementById(n),cp=()=>new Promise(n=>requestAnimationFrame(n));function hp(n,e){return n>=1?[e,Math.max(1,Math.round(e/n))]:[Math.max(1,Math.round(e*n)),e]}function Vh(n,e,t){let i=document.createElement("a");i.href=URL.createObjectURL(n),i.download=(e.replace(/[^\p{L}\p{N} _()-]/gu,"-").trim()||"Arcline")+"."+t,document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),6e4)}function up(n,e,t){let i=It("imageExport"),r=It("exportSettings"),s=It("saveImage"),o=It("exportPreview"),a=It("exportStatus"),c=It("exportSize"),h=It("exportFormat"),u=It("exportBackground"),f=It("exportPlanes"),d=It("exportRatio"),m=It("exportCustom");if(i.open)return;n.environment&&(u.value="studio");let g;try{g=kd(n)}catch{t("Unable to prepare image. Try hiding some groups.");return}let v=0,p=!1,l=!1,x,S=Math.min(4096,Math.max(It("stage").width,It("stage").height));It("exportCamera").textContent=g.flat?"Orthographic":"Perspective",It("planeRow").hidden=!g.planes,f.checked=!1,d.value="view",r.disabled=!1;function _(y,w=!1){a.textContent=y,a.classList.toggle("error",w)}async function M(){if(p||l)return;let y=++v;s.disabled=!0;let w=h.value==="png";u.querySelector("[value=transparent]").disabled=!w,!w&&u.value==="transparent"&&(u.value="solid"),s.textContent=w?"Download PNG":"Download JPEG",It("solidRow").hidden=u.value!=="solid",It("customRow").hidden=c.value!=="custom";let T=c.value==="custom"?+m.value:c.value==="screen"?S:+c.value;if(!Number.isInteger(T)||T<64||T>4096){It("exportPixels").textContent="\u2014",_("Choose a whole number from 64 to 4096.",!0);return}let[b,E]=d.value.split(":").map(Number),R=d.value==="view"?g.aspect:b/E,[I,D]=hp(R,T);if(It("exportPixels").textContent=I+" \xD7 "+D+" px",It("exportHint").textContent=(d.value==="view"?"Full camera view. ":"Centered crop. ")+(u.value==="transparent"?"Checkerboard indicates transparency. Glow halos and floor shadows are off.":"Guides, grid and editor controls are omitted."),x={width:I,height:D,background:u.value,color:It("exportColor").value,include:f.checked,format:h.value},_("Preparing preview\u2026"),await cp(),l||v!==y)return;let[N,z]=hp(R,640);o.width=N,o.height=z;try{if(await g.draw(o,x),l||v!==y)return;_(f.checked?"Includes visible reference planes.":g.hasInk?"":"No visible strokes to export."),s.disabled=!1}catch(k){!l&&v===y&&_(k.message,!0)}}r.oninput=M,It("closeExport").onclick=()=>i.close(),i.onclose=()=>{l=!0,v++,g.dispose(),r.oninput=s.onclick=i.onclose=null},s.onclick=async()=>{if(p||s.disabled)return;p=!0,r.disabled=s.disabled=!0;let y=document.createElement("canvas");y.width=x.width,y.height=x.height;let w=async T=>{if(_("Rendering "+Math.round(100*T)+"%"),await cp(),l||!i.open)throw Error("Cancelled")};try{await w(0),await g.draw(y,x,w),_("Encoding image\u2026");let T="image/"+x.format,b=await new Promise(E=>y.toBlob(E,T,.95));if(l||!i.open)return;if(!b||b.type!==T)throw Error("Image too large for this device. Choose a lower resolution.");Vh(b,e,x.format==="jpeg"?"jpg":"png"),i.close(),t("Download requested \xB7 "+y.width+" \xD7 "+y.height+" px")}catch(T){l||_(T.message,!0)}finally{y.width=y.height=1,l||(p=!1,r.disabled=s.disabled=!1)}},i.showModal(),M()}var Hn=n=>document.getElementById(n),i_={glb:"One file with vertex colors, pressure opacity and unlit, shaded or emissive materials.",zip:"Extract both files together and open model.obj beside model.mtl. Pressure opacity is averaged per stroke.",obj:"One OBJ with RGB vertices. Requires a viewer with vertex color support. Choose ZIP for materials and opacity."};function fp(n,e,t){let i=Hn("modelExport"),r=Hn("modelSettings"),s=Hn("saveModel"),o=Hn("modelFormat"),a=Hn("modelDetail"),c=Hn("modelCutters"),h=Hn("modelStatus"),u,f=!1;c.checked=!1,r.disabled=!1;function d(v,p=!1){h.textContent=v,h.classList.toggle("error",p)}function m(){u=op(n,+a.value,c.checked);let{strokes:v,groups:p,triangles:l,vertices:x,skipped:S}=u;Hn("modelGroups").textContent=p.length+" visible "+(p.length===1?"group":"groups")+" \xB7 "+v+" "+(v===1?"stroke":"strokes"),Hn("modelCount").textContent=x.toLocaleString()+" vertices \xB7 "+l.toLocaleString()+" triangles",Hn("modelHint").textContent=i_[o.value],Hn("cutterRow").hidden=!c.checked&&!S,s.textContent="Download "+o.value.toUpperCase(),s.disabled=!v,v?x>5e5?d("Large model. Try Light detail or Solo on tablets."):d(S?S+" Cutout skipped":"Y up \xB7 World scale"):d("No exportable strokes visible.",!0)}r.oninput=m,Hn("closeModel").onclick=()=>i.close(),i.onclose=()=>{f=!0,r.oninput=s.onclick=i.onclose=null};async function g(v){if(d("Building "+Math.round(100*v)+"%"),await new Promise(p=>requestAnimationFrame(p)),f||!i.open)throw Error("Cancelled")}s.onclick=async()=>{if(s.disabled)return;let v=o.value;r.disabled=s.disabled=!0;try{await g(0);let p=await lp(u,v,g);await g(1),Vh(p,e,v),i.close(),t(v==="zip"?"Extract model.obj and model.mtl together":"Download requested \xB7 "+v.toUpperCase())}catch(p){if(f)return;console.error(p),d("Export failed. Try Light detail or fewer groups.",!0),r.disabled=s.disabled=!1}},m(),i.showModal()}var Qn=n=>document.getElementById(n);function dp(n,e,t){let i=Qn("board"),r=Qn("boardFrame"),s=Qn("boardPhoto"),o=Qn("boardAlpha"),a=Qn("boardPick"),c=new Map,h,u,f=!1,d=!1,m=1,g=0,v=0,p;function l(w,T,b){return Math.max(T,Math.min(w,b))}function x(){i.hidden||(i.style.left=l(i.offsetLeft,4,innerWidth-i.offsetWidth-4)+"px",i.style.top=l(i.offsetTop,4,innerHeight-i.offsetHeight-4)+"px")}function S(){let w=r.clientWidth*m*.5,T=r.clientHeight*m*.5;g=l(g,-w,w),v=l(v,-T,T),s.style.transform="translate("+g+"px,"+v+"px) scale("+m+")"}function _(w){d=w,a.classList.toggle("on",w)}function M(w){f=w,Qn("lockBoard").textContent=w?"Unlock":"Lock";for(let T of["gripBoard","boardResize","boardPick","boardAlpha","boardPlace","hideBoard"])Qn(T).disabled=w;_(!1),c.clear()}Qn("lockBoard").onclick=()=>M(!f),Qn("hideBoard").onclick=()=>n("hidden",h),Qn("boardPlace").onclick=()=>n("place",h),o.oninput=()=>{s.style.opacity=o.value/100},o.onchange=()=>n("opacity",h,+o.value),a.onclick=()=>_(!d);for(let w of["gripBoard","boardResize"]){let T=Qn(w);T.onpointerdown=b=>{if(f)return;T.setPointerCapture(b.pointerId);let E=i.offsetLeft,R=i.offsetTop,I=i.offsetWidth,D=i.offsetHeight;T.onpointermove=N=>{if(!T.hasPointerCapture(N.pointerId))return;let z=N.clientX-b.clientX,k=N.clientY-b.clientY;w==="gripBoard"?(i.style.left=E+z+"px",i.style.top=R+k+"px"):(i.style.width=l(I+z,236,innerWidth-E-4)+"px",i.style.height=l(D+k,230,innerHeight-R-4)+"px",S()),x()}}}function y(){let[w,T]=c.values();return w?T?{x:(w.x+T.x)/2,y:(w.y+T.y)/2,len:Math.max(1,Math.hypot(w.x-T.x,w.y-T.y))}:w:null}return r.onpointerdown=w=>{if(!f){if(d){let T=s.getBoundingClientRect(),b=Math.min(T.width/s.naturalWidth,T.height/s.naturalHeight),E=Math.floor((w.clientX-T.left-T.width/2)/b+s.naturalWidth/2),R=Math.floor((w.clientY-T.top-T.height/2)/b+s.naturalHeight/2);if(!(E>=0&&E<s.naturalWidth&&R>=0&&R<s.naturalHeight))return;let I=document.createElement("canvas").getContext("2d");I.drawImage(s,E,R,1,1,0,0,1,1);let D=I.getImageData(0,0,1,1).data.slice(0,3),N="#"+Array.from(D,z=>z.toString(16).padStart(2,"0")).join("");e(N),_(!1),t("Sampled "+N);return}r.setPointerCapture(w.pointerId),c.set(w.pointerId,{x:w.clientX,y:w.clientY}),p=y()}},r.onpointermove=w=>{if(!c.has(w.pointerId))return;c.set(w.pointerId,{x:w.clientX,y:w.clientY});let T=y();g+=T.x-p.x,v+=T.y-p.y,T.len&&p.len&&(m=l(m*T.len/p.len,1,12)),p=T,S()},r.onpointercancel=r.onlostpointercapture=r.onpointerup=w=>{c.delete(w.pointerId),p=y()},r.onwheel=w=>{f||(w.preventDefault(),m=l(m*Math.exp(-w.deltaY*.002),1,12),S())},r.ondblclick=()=>{f||(g=v=0,m=1,S())},window.addEventListener("resize",x),(w=[])=>{h=w.findIndex(b=>b.mode==="board");let T=w[h];if(i.hidden=!T,!T){u=null,s.removeAttribute("src"),c.clear();return}u!==T.data&&(u=T.data,s.src=u,g=v=0,m=1,M(!1),S()),o.value=T.opacity,s.style.opacity=T.opacity/100,x()}}var di=(n,e)=>Math.hypot(n.x-e.x,n.y-e.y),r_=2*Math.PI;function Xl(n,e,t,i){if(!i||!n)return t;let r=1-Math.exp(-di(e,t)/(i*.24));return{...t,x:n.x+(t.x-n.x)*r,y:n.y+(t.y-n.y)*r}}function pp(n){let e=n[0],t=n.at(-1),i=di(e,t),r=e.x,s=e.x,o=e.y,a=e.y,c=0,h=e;for(let y of n)r=Math.min(r,y.x),s=Math.max(s,y.x),o=Math.min(o,y.y),a=Math.max(a,y.y),c+=di(h,y),h=y;let u={x:(r+s)/2,y:(o+a)/2},f=(s-r+a-o)/4;if(f>4&&i<f*.65&&c>f*4.6&&c<f*9&&n.every(y=>Math.abs(di(u,y)-f)<f*.32)){let y=0;for(let w of n)y+=(h.x-u.x)*(w.y-u.y)-(h.y-u.y)*(w.x-u.x),h=w;return{kind:"Circle",center:u,r:f,start:e,sign:Math.sign(y)||1}}if(i<7||c>i*2.15)return null;let d=(t.x-e.x)/i,m=(t.y-e.y)/i,g=y=>(y.y-e.y)*d-(y.x-e.x)*m,v=0,p=0;for(let y of n){let w=g(y);p=Math.min(p,w),v=Math.max(v,w)}let l=Math.max(4,i*.045);if(Math.max(v,-p)<l)return{kind:"Line",a:e,b:t};if(Math.min(v,-p)>l)return null;let x=v>-p?v:p,S={x:(e.x+t.x)/2,y:(e.y+t.y)/2},_={kind:"Arc",a:e,b:t,mid:S,dx:d,dy:m,h:x,length:i},M=mp(_);return n.some(y=>Math.abs(di(y,M.center)-M.r)>Math.max(6,i*.09))?null:_}function mp({length:n,h:e,dx:t,dy:i,mid:r}){let s=e/2-n*n/(8*e);return{center:{x:r.x-i*s,y:r.y+t*s},r:Math.abs(e-s),sweep:-4*Math.atan(2*e/n)}}function gp(n,e,t){let i=e?.shape||pp(n);if(!i)return;let{kind:r,a:s,b:o}=i,a,c;if(r==="Line"||r==="Arc"&&Math.abs(i.h)<.1){let u=r==="Line"&&e?t:o;a=di(s,u)/3,c=f=>({x:s.x+(u.x-s.x)*f,y:s.y+(u.y-s.y)*f})}else{let u=r==="Circle",{center:f,r:d,sweep:m}=u?{...i,sweep:r_*(i.sign||1)}:mp(i),g=u?i.start:s,v=Math.atan2(g.y-f.y,g.x-f.x);a=Math.max(u?32:8,Math.abs(m)*d/3),c=p=>({x:f.x+d*Math.cos(v+m*p),y:f.y+d*Math.sin(v+m*p)})}let h=Math.min(2048,Math.max(2,Math.ceil(a)));return Array.from({length:h+1},(u,f)=>{let d=f/h,m=d*(n.length-1),g=Math.floor(m),v=n[g],p=n[g+1]||v;return{...c(d),pressure:v.pressure+(p.pressure-v.pressure)*(m-g)}})}function vp(n,e,t){if(n.path||(n.path=[]),n.tip=e,n.lock){let{shape:i,anchor:r,h:s}=n.lock;i.kind==="Circle"&&(i.r=di(e,i.center),i.start=e),i.kind==="Arc"&&(i.h=s+(e.y-r.y)*i.dx-(e.x-r.x)*i.dy);return}n.path.length&&di(n.path.at(-1),e)<1||(n.path.push(e),!(n.anchor&&di(n.anchor,e)<5)&&(n.anchor=e,clearTimeout(n.timer),n.timer=setTimeout(()=>{let i=n.path[0],r=n.path.every(s=>di(i,s)<6)?{kind:"Circle",center:i,start:i,r:0}:pp(n.path);r&&(n.lock={shape:r,anchor:n.tip,h:r.h},t(r.kind))},450)))}function Hh(n,e){let t=[];if(!e)return t;for(let i of n){let r=0;for(let s=0;s<i.p.length;s+=4){for(let o=0;o<3;o++)Math.abs(i.p[s+o])>1e-7&&(r|=1<<o);if((r&e)===e)break}for(let s=1;s<=7;s++){if((r&e&s)!==s)continue;let o=(c,h)=>s&1<<h%4?-c:c,a={...i,p:i.p.map(o)};i.normal&&(a.normal=i.normal.map(o)),t.push(a)}}return t}var Ht=n=>document.getElementById(n);function xp(n,e,t){let i=Ht("assistPanel"),r=Ht("smoothQuick"),s=Ht("scratch"),o=s.getContext("2d"),a=[...Ht("planes").children],c=0,h=40,u=!1,f=!1,d=1,m,g,v;try{let M=JSON.parse(localStorage.getItem("arcline-stabilization"));M?.memory>0&&M.memory<=100&&(h=Number(M.memory),c=M.on?h:0)}catch{}function p(){i.hidden=!0}function l(){Ht("smooth").value=c,Ht("strength").textContent=r.textContent=c+"%",r.classList.toggle("on",!!c),Ht("pen").classList.toggle("ruler",u),Ht("aids").classList.toggle("on",u||f),Ht("aids").lastChild.textContent=f?"XYZ".split("").filter((y,w)=>d&1<<w).join(""):"Assist",Ht("reflect").hidden=!f;function M(y,w){y.classList.toggle("on",w),y.setAttribute("aria-pressed",String(w))}M(Ht("correct"),u),M(Ht("mirror"),f),a.forEach((y,w)=>M(y,f&&!!(d&1<<w)))}function x(M){c=Math.min(100,Math.max(0,Math.round(M))),c&&(h=c);try{localStorage.setItem("arcline-stabilization",JSON.stringify({on:!!c,memory:h}))}catch{}l()}Ht("smooth").oninput=M=>x(+M.target.value),r.onpointerdown=M=>{r.setPointerCapture(M.pointerId),m={y:M.clientY,start:c}},r.onpointermove=M=>{if(!m)return;let y=m.y-M.clientY;Math.abs(y)>4&&(m.moved=!0),m.moved&&x(m.start+y)},r.onpointerup=()=>{m&&!m.moved&&x(c?0:h),m=null},r.onpointercancel=()=>{m=null},r.onclick=M=>{M.detail||x(c?0:h)};function S(){u=!u,l(),n(u?"Correction on \xB7 Line, arc or circle":"Freehand")}function _(){f=!f,l(),f&&t(d),n(f?"Mirror \xB7 "+Ht("aids").lastChild.textContent:"Mirror off")}return Ht("correct").onclick=S,Ht("mirror").onclick=_,a.forEach((M,y)=>M.onclick=()=>{let w=f?d^1<<y:1<<y;w&&(d=w),f=!!w,l(),f&&t(d),n(f?"Mirror \xB7 "+Ht("aids").lastChild.textContent:"Mirror off")}),Ht("aids").onclick=()=>{if(!i.hidden)return p();e(),i.hidden=!1,o.clearRect(0,0,540,144),o.fillStyle="#567084",o.font="25px system-ui",o.fillText("Try a stroke here",166,82)},Ht("closeAids").onclick=p,s.onpointerdown=M=>{s.setPointerCapture(M.pointerId),o.clearRect(0,0,540,144),o.beginPath(),o.strokeStyle="#203044",o.lineWidth=5,o.lineCap="round",g=v=null,s.onpointermove(M)},s.onpointermove=M=>{if(!s.hasPointerCapture(M.pointerId))return;let y=s.getBoundingClientRect(),w={x:M.clientX-y.left,y:M.clientY-y.top},T=Xl(g,v,w,c);o.lineTo(T.x*540/y.width,T.y*144/y.height),o.stroke(),g=T,v=w},l(),{hide:p,toggleCorrection:S,toggleMirror:_,get smooth(){return c},get correct(){return u},get mask(){return f?d:0},reset(){p(),f=u=!1,l()}}}var un=n=>document.getElementById(n);function yp({state:n,store:e,toast:t}){let i="World",r=null,s,o=()=>n().doc?.environment||ci;function a(m,g=!0){let v={...o(),...m};vo(v),e(v,g),c(v)}function c(m){if(!s?.isConnected)return;for(let v of s.querySelectorAll("[data-field]")){let p=v.dataset.field,l=m[p];if(v.type==="checkbox")v.checked=l;else if(v.tagName==="BUTTON")v.classList.toggle("on",v.dataset.choice===l);else if(v.tagName==="OUTPUT"){let x=v.dataset.unit;v.textContent=p==="aperture"?"\u0192/"+(l/10).toFixed(1):l+x}else(v!==document.activeElement||v.type!=="text")&&(v.value=l)}for(let v of s.querySelectorAll("[data-when]"))v.hidden=!m[v.dataset.when];!m.render&&r==="tint"&&(r=null,s.querySelector("[data-pick]").textContent="Pick");let g=s.querySelector("fieldset");if(g.disabled=!m.render,s.querySelector(".envOff").hidden=m.render,i==="World")un("envPhoto").disabled=!m.backdrop,un("removeBackdrop").hidden=!m.backdrop,un("photoImport").textContent=m.backdrop?"Replace photo":"Import photo";else if(i==="Lighting"){let v=un("lightPad"),p=m.heading*Math.PI/180,l=m.altitude*Math.PI/180;v.style.setProperty("--x",50+43*Math.sin(p)*Math.cos(l)+"%"),v.style.setProperty("--y",50-43*Math.sin(l)+"%"),v.style.setProperty("--tint",m.tint),un("sunInfo").textContent=m.altitude<=0?"Light is below the horizon. Floor shadows are off.":"Drag the sphere to aim the sun. Use Shaded ink for shadows."}}function h(m,g,v=g){return'<label title="'+v+'"><input type="checkbox" id="env-'+m+'" data-field="'+m+'">'+g+"</label>"}function u(m,g,v="%",p=""){let[l,x]=lo[m];return'<label class="envRange" '+(p?'data-when="'+p+'"':"")+">"+g+'<output data-field="'+m+'" data-unit="'+v+'"></output><input type="range" id="env-'+m+'" data-field="'+m+'" min="'+l+'" max="'+x+'"></label>'}function f(m,g){return'<div class="envLine"><b>'+g+'</b><input type="color" aria-label="'+g+'" data-field="'+m+'"><input type="text" aria-label="'+g+' hex" maxlength="7" data-field="'+m+'"><button data-pick="'+m+'" title="Sample '+g+'">Pick</button></div>'}function d(m){r=null,s=document.createElement("article"),s.className="environment",m.append(s);let g=["World","Lighting","Effects"].map(l=>'<button data-tab="'+l+'" class="'+(l===i?"on":"")+'">'+l+"</button>").join(""),v="",p="";i==="World"?(v='<div class="envLine">'+h("grid","Grid","Floor grid")+h("axes","XYZ axes")+'<button id="envReset">Reset all</button></div><div class="envLine envTypes">'+["Studio","Color","Photo"].map(l=>'<button id="env'+l+'" data-field="background" data-choice="'+l+'">'+l+"</button>").join("")+"</div>"+f("world","World color")+'<div class="envLine"><button id="photoImport"></button><button id="removeBackdrop">Remove photo</button></div><small>Photos stay fixed as you orbit. Fog uses the world color.</small>',p=h("fog","Fog")+u("density","Density","%","fog")):i==="Lighting"?p='<div class="envLine"><div id="lightPad"></div><div><button id="envAlign">Align to camera</button><small id="sunInfo"></small></div></div>'+u("heading","Heading","\xB0")+u("altitude","Altitude","\xB0")+f("tint","Light tint")+u("sun","Sun intensity")+'<div class="envLine">'+h("shadows","Ground shadows")+h("toon","Toon")+"</div>"+u("opacity","Shadow opacity","%","shadows"):p=h("glow","Glow halos")+u("spread","Spread","%","glow")+h("blur","Depth of field")+u("aperture","Aperture","","blur")+'<small data-when="blur">Focus follows the camera pivot. Lower \u0192 values increase blur.</small>'+h("grain","Film grain")+u("noise","Amount","%","grain")+h("pixels","Pixelation")+u("block","Block size"," px","pixels"),s.innerHTML='<div class="envLine">'+h("render","Rendering")+'<button id="envProjection">Projection</button><button id="envHome">Reset view</button></div><nav>'+g+"</nav>"+v+'<small class="envOff">Enable Rendering to adjust lighting and effects.</small><fieldset>'+p+"</fieldset>";for(let l of s.querySelectorAll("[data-tab]"))l.onclick=()=>{i=l.dataset.tab,s.remove(),d(m),m.scrollTop=0};un("envProjection").onclick=()=>un("projection").click(),un("envHome").onclick=()=>un("home").click();for(let l of s.querySelectorAll("[data-choice]"))l.onclick=()=>a({background:l.dataset.choice});for(let l of s.querySelectorAll("[data-pick]"))l.onclick=()=>{!o().render&&i==="Lighting"||(r=r?null:l.dataset.pick,l.textContent=r?"Cancel":"Pick",t(r?"Tap a color on the canvas":""))};for(let l of s.querySelectorAll("input")){let x=l.dataset.field,S=_=>{let M=l.value;if(l.type==="text"||l.type==="color"){if(!/^#?[a-f0-9]{6}$/i.test(M)){l.value=o()[x];return}M.startsWith("#")||(M="#"+M),l.value=M}else M=l.type==="checkbox"?l.checked:+M;a({[x]:M,...x==="world"&&o().background==="Studio"?{background:"Color"}:{}},_)};(l.type==="range"||l.type==="color")&&(l.oninput=()=>S(!1)),l.type==="text"&&(l.onkeydown=_=>{_.key==="Enter"&&l.blur()}),l.onchange=()=>S(!0),l.onpointercancel=()=>a({})}if(i==="World")un("envReset").onclick=()=>{confirm("Reset this environment and remove its backdrop?")&&a(ci)},un("removeBackdrop").onclick=()=>a({backdrop:null,background:o().background==="Photo"?"Color":o().background}),un("photoImport").onclick=()=>{let l=document.createElement("input"),x=n().item;l.type="file",l.accept="image/png,image/jpeg,image/webp",l.onchange=async()=>{if(l.files[0])try{let{data:S,aspect:_}=await El(l.files[0]);x===n().item&&a({backdrop:{data:S,aspect:_},background:"Photo"})}catch(S){t(S.message)}},l.click()};else if(i==="Lighting"){un("envAlign").onclick=()=>a(Ed());let l=un("lightPad"),x;l.onpointerdown=S=>{!o().render||x||(l.setPointerCapture(S.pointerId),x={id:S.pointerId,x:S.clientX,y:S.clientY,...o()})},l.onpointermove=S=>{if(x?.id!==S.pointerId)return;let _=Math.round(x.heading+2*(S.clientX-x.x));a({heading:((_+180)%360+360)%360-180,altitude:Math.max(-90,Math.min(90,Math.round(x.altitude+x.y-S.clientY)))},!1)},l.onlostpointercapture=()=>{x&&(x=null,a({}))}}c(o())}return{mount:d,reset(){r=null,i="World"},grid(){a({grid:!o().grid})},sample(m,g){if(!r||!s?.isConnected||un("stagePanel").hidden)return!1;let v=Td(m,g);return a({[r]:v,...r==="world"?{background:"Color"}:{}}),s.querySelector("[data-pick]").textContent="Pick",r=null,t(v),!0}}}var s_={camera:"M3 6h4l2-3h6l2 3h4v14H3zM8 13a4 4 0 1 0 8 0 4 4 0 1 0-8 0",liquify:"M3 7c6 0 5-4 11-4a7 7 0 0 1 0 14c-6 0-5-4-11-4M3 10h11a2 2 0 1 0-2-2M3 17c5 0 6 4 11 4",check:"M4 12l5 5L20 6",vacuum:"M4 20h16l-2-5H6zM9 15V9a3 3 0 0 1 3-3h4a2 2 0 0 0 2-2V2M13 15v-4a1 1 0 0 1 1-1h2a6 6 0 0 0 6-6V2M8 18h8",assist:"M3 19 18 4l3 3L6 22zM15 7l2 2M11 11l2 2M7 15l2 2M4 3v6M1 6h6",mirror:"M12 2v20M9 5 2 17h7zM15 5l7 12h-7z",layers:"M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",eye:"M2 12Q12 -3 22 12Q12 27 2 12ZM9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0",grip:"M6 9h12M6 15h12",send:"M3 12h16M13 6l6 6-6 6M22 5v14",brush:"M9 14 18 3q2-2 3 1L11 16M10 15C3 11 7 20 2 20q10 3 9-4z",sample:"M14 5l5 5m-6-4 5 5-9 9H4v-5zM15 7l4-4a2 2 0 0 1 3 3l-4 4",select:"M4 3l16 8-7 2 5 7-3 2-5-7-4 5z",copy:"M9 9h12v12H9zM15 6V3H3v12h3",trash:"M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7",move:"M3 12h18M12 3v18M6 9l-3 3 3 3M18 9l3 3-3 3M9 6l3-3 3 3M9 18l3 3 3-3",rotate:"M4 10a8 8 0 1 1 1 7M4 4v6h6",scale:"M4 14v6h6m-6 0L20 4m-6 0h6v6",frame:"M3 9V4h5M16 4h5v5M21 15v5h-5M8 20H3v-5M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",folder:"M2 7V5h7l3 3h10v12H2zM2 10h20",library:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",recent:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2",import:"M12 16V3m-5 5 5-5 5 5M3 14v6h18v-6",search:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6",pen:"M4 20l5-1L21 7a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0L5 15zM14 6l4 4M5 15l4 4",down:"M7 10l5 5 5-5",guide:"M3 18c7 0 3-12 10-12h8c-7 0-3 12-10 12zM3 18V6h10M21 6v12H11",erase:"M9 20l-6-6L15 2l7 7-11 11H9zm-1-11 7 7M10 20h11",undo:"M9 5l-6 6 6 6M3 11h11q6 0 6 7",redo:"M15 5l6 6-6 6m6-6H10q-6 0-6 7",plus:"M12 5v14M5 12h14",force:"M12 2 4 14l4 7h8l4-7zM12 2v10m0 0a2 2 0 1 1-.01 0",home:"M3 10l9-8 9 8v10h-6v-6H9v6H3z",grid:"M6 4h12l4 16H2zM10 4 9 20m5-16 1 16M5 9h14M4 14h16",cube:"M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5m-9 5v10",finger:"M8 13V5a1.7 1.7 0 0 1 3.4 0v7-3a1.7 1.7 0 0 1 3.4 0v3-2a1.7 1.7 0 0 1 3.4 0v3-1a1.6 1.6 0 0 1 3.2 0v4l-3 6H10L3 14q-1-3 2-2l3 3z",plane:"M2 12l10-6 10 6-10 6zM12 6v12M7 9l10 6M7 15l10-6",x:"M6 6l12 12M6 18 18 6"};for(let n of document.querySelectorAll("[data-i]"))Gh(n);function Gh(n){n.insertAdjacentHTML("afterbegin",'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+s_[n.dataset.i]+'"/></svg>'),n.title&&n.setAttribute("aria-label",n.title)}var fn=n=>document.getElementById(n);function Gn(n,e,t=n,i){let r=document.createElement("button");return r.textContent=n,r.onclick=e,r.title=t,r.setAttribute("aria-label",t),i&&(r.dataset.i=i,Gh(r)),r}function _p(n,e){let t,i,r;n.oncontextmenu=s=>s.preventDefault(),n.onpointerdown=s=>{s.button||(i=s.clientX,r=s.clientY,t=setTimeout(e,480))},n.onpointermove=s=>{Math.hypot(i-s.clientX,r-s.clientY)>9&&clearTimeout(t)},n.onpointerup=n.onpointercancel=n.onpointerleave=()=>clearTimeout(t)}function o_(n,e,t){n.onpointerdown=i=>{if(i.button)return;n.setPointerCapture(i.pointerId);let r=fn("rows"),s=n.parentElement,o=e;n.onpointermove=a=>{let c=r.getBoundingClientRect();a.clientY<c.top+22&&(r.scrollTop-=15),a.clientY>c.bottom-22&&(r.scrollTop+=15),o=Math.max(0,Math.min(r.children.length-1,Math.floor((a.clientY-c.top+r.scrollTop)/s.offsetHeight))),r.querySelector(".drop")?.classList.remove("drop"),o!==e&&r.children[o].classList.add("drop")},n.onpointercancel=n.onpointerup=a=>{n.onpointermove=null,r.querySelector(".drop")?.classList.remove("drop"),a.type==="pointerup"&&o!==e&&t(e,o)}}}function Mp({environment:n,state:e,edit:t,activate:i,toast:r,pick:s,saveGuide:o,useGuide:a,hideBrush:c,imageAction:h}){let u=fn("stagePanel"),f=fn("rows"),d=fn("groupActions"),m=[...fn("stageTabs").children],g=new Set,v=0,p=null;function l(){u.hidden=!0,fn("openStage").classList.remove("on"),g.clear(),p=null,v=0,n.reset()}function x(){g.clear(),p=null,_()}fn("closeStage").onclick=l,fn("openStage").onclick=()=>{if(!u.hidden)return l();c(),u.hidden=!1,fn("openStage").classList.add("on"),_()};for(let M of["brushes","size","alpha"])fn(M).addEventListener("click",l);m.forEach((M,y)=>M.onclick=()=>{v=y,x()});function S(M){p=null,g.delete(M)||g.add(M),_()}function _(){if(u.hidden)return;let{doc:M,selected:y}=e(),{groups:w,activeGroup:T,solo:b,strokes:E}=M,R=w.findIndex(U=>U.id===T),I=w.filter(U=>g.size?g.has(U.id):U.id===T),D=new Set(I.map(U=>U.id)),N=f.scrollTop;if(f.replaceChildren(),d.replaceChildren(),m.forEach((U,G)=>U.classList.toggle("on",G===v)),fn("newGroup").hidden=v!==0,fn("importImage").hidden=v!==1,fn("importImage").onclick=()=>h("import"),v===1){for(let[U,G]of(M.images||[]).entries()){let J=document.createElement("article");J.className="resource";let ie=document.createElement("header"),pe=new Image;pe.src=G.data,pe.alt="";let Pe=(Se,st)=>h(Se,U,st),tt=Gn(G.name,()=>Pe("rename"),"Rename "+G.name);ie.append(pe,tt,Gn("",()=>Pe("delete"),"Remove "+G.name,"trash"));let L=document.createElement("div");for(let[Se,st]of[["trace","Trace"],["view","View"],["hidden","Hide"],["board","Board"],["place","Place"]]){let Te=Gn(st,()=>Pe(Se));Te.classList.toggle("on",G.mode===Se),L.append(Te)}let Ye=document.createElement("label"),ge=document.createElement("input"),we=document.createElement("output");ge.type="range",ge.min=0,ge.max=100,ge.value=G.opacity,ge.setAttribute("aria-label","Opacity of "+G.name),we.textContent=G.opacity+"%",ge.oninput=()=>{we.textContent=ge.value+"%",Pe("preview",+ge.value)},ge.onchange=()=>Pe("opacity",+ge.value),ge.onpointercancel=()=>Pe("preview",G.opacity),Ye.append("Opacity",ge,we),J.append(ie,L,Ye),f.append(J)}M.guide&&f.append(Gn("Save "+M.guide.kind+" guide",o));for(let[U,G]of(M.surfaces||[]).entries()){let J=document.createElement("div");J.append(Gn("Use "+(U+1)+" \xB7 "+G.kind,()=>a(G)),Gn("",()=>t({surfaces:M.surfaces.filter(ie=>ie!==G)}),"Remove saved guide","trash")),f.append(J)}M.images?.length||f.append("Add a photo with + Image to trace in 3D or pin to a board."),f.scrollTop=N;return}if(v===2){n.mount(f),f.scrollTop=N;return}function z(U,G=y){g.clear(),p=null,t(U,G)}function k(U){let G=U==="copy",J=U==="merge";if(!J&&w.length+(G?I.length:1)>512)return r("This sketch holds up to 512 groups.");let ie=1,pe=new Set(w.map(ge=>ge.id));function Pe(ge){for(;pe.has(ie);)ie++;return{id:ie++,name:ge,hidden:!1}}let tt=G?I.map(ge=>Pe(ge.name.slice(0,59)+" copy")):[Pe(J?"Merged group":"Group "+(w.length+1))],L=tt[0].id,Ye={activeGroup:L,solo:b?L:null};if(G){let ge=new Map(I.map((we,Se)=>[we.id,tt[Se].id]));Ye.groups=tt.concat(w),Ye.strokes=E.concat(E.filter(we=>D.has(we.group)).map(we=>({...we,group:ge.get(we.group),p:we.p.slice()})))}else J?(Ye.groups=tt.concat(w.filter(ge=>!D.has(ge.id))),Ye.strokes=E.map(ge=>D.has(ge.group)?{...ge,group:L}:ge)):(Ye.groups=w.slice(),Ye.groups.splice(R,0,...tt));z(Ye,J?new Set:y),f.querySelector(".activeGroup")?.scrollIntoView({block:"nearest"}),G&&r("Copied in place \xB7 Select ink to move the copy")}fn("newGroup").onclick=()=>k("new");function Z(U){let G=prompt("Group name",U.name)?.trim();if(!(!G||G===U.name)){if(G.length>64)return r("Use up to 64 characters");z({groups:w.map(J=>J===U?{...J,name:G}:J)})}}function W(U,G){if(G<0||G>=w.length)return;let J=w.slice();J.splice(G,0,...J.splice(U,1)),t({groups:J},y),f.children[G].scrollIntoView({block:"nearest"})}function ee(){if(!confirm("Delete "+I.length+" group(s) and their strokes?"))return;let U=w.filter(G=>!D.has(G.id));U.length||U.push({id:1,name:"Group 1",hidden:!1}),z({groups:U,strokes:E.filter(G=>!D.has(G.group)),activeGroup:D.has(T)?U[0].id:T,solo:D.has(b)?null:b})}let te=new Map,V=new Map;for(let U of E)te.set(U.group,(te.get(U.group)||0)+1);for(let U of y)V.set(U.group,(V.get(U.group)||0)+1);for(let[U,G]of w.entries()){let{id:J,name:ie}=G,pe=_s(M,G),Pe=te.get(J)||0,tt=V.get(J)||0,L=document.createElement("div");L.classList.toggle("activeGroup",U===R),L.classList.toggle("marked",g.has(J));let Ye=Gn("",null,"Reorder "+ie,"grip");Ye.className="grip",o_(Ye,U,W);let ge=Gn(g.has(J)?"\u2713":"",()=>S(J),"Mark "+ie);ge.className="markGroup",ge.setAttribute("aria-pressed",g.has(J));let we=Gn("",()=>{if(g.size)return S(J);let ke=performance.now();if(p?.id===J&&ke-p.time<410){p=null,Z(G);return}p={id:J,time:ke},T!==J&&i({activeGroup:J,solo:b?J:null})},ie);_p(we,()=>S(J)),we.className="groupName";let Se=document.createElement("span"),st=document.createElement("small");if(Se.textContent=ie,st.textContent=(pe?"":"Hidden \xB7 ")+(tt?tt+" of ":"")+Pe+(Pe===1?" stroke":" strokes"),tt&&(st.className=tt===Pe?"full":"partial"),we.append(Se,st),L.append(Ye,ge,we),y.size){let ke=Gn("",()=>{let Ut=E.map(vt=>y.has(vt)?{...vt,group:J}:vt);z({strokes:Ut},new Set),r("Moved to "+ie+(pe?"":" \xB7 Destination hidden"))},"Move strokes to "+ie,"send");ke.className="transfer",L.append(ke)}let Te=Gn("",()=>{b?z({solo:b===J?null:J,activeGroup:J}):t({groups:w.map(ke=>ke===G?{...ke,hidden:!ke.hidden}:ke)},y)},(pe?"Hide ":"Show ")+ie,"eye");Te.classList.toggle("offEye",!pe),_p(Te,()=>z({solo:b===J?null:J,activeGroup:J})),L.append(Te),f.append(L)}f.scrollTop=N;let Q=I.length===1,ce=w.indexOf(I[0]);function he(U,G,J=!1,ie=U,pe){let Pe=Gn(U,G,ie,pe);Pe.disabled=J,d.append(Pe)}g.size&&he("Clear "+g.size,x),b?he("End solo",()=>z({solo:null})):he("Solo",()=>z({solo:I[0].id,activeGroup:I[0].id}),!Q),he("Rename",()=>Z(I[0]),!Q),he("Select ink",()=>{let U=new Set(I.filter(J=>_s(M,J)).map(J=>J.id)),G=E.filter(J=>U.has(J.group));if(!G.length)return r("No visible strokes in these groups");s(G)}),he("\u2191",()=>W(ce,ce-1),!Q||ce===0,"Move group up"),he("\u2193",()=>W(ce,ce+1),!Q||ce===w.length-1,"Move group down"),he("Merge",()=>k("merge"),Q),he("",()=>k("copy"),!1,"Duplicate groups","copy"),he("",ee,!1,"Delete groups","trash");let fe=document.createElement("small");fe.textContent=y.size?"Tap \u2192 to move "+y.size+" selected. Close Stage to transform.":g.size?"Checked groups are ready to copy, merge or delete.":"Hold an eye to isolate \xB7 Check rows for batch edits",d.append(fe)}return{close:l,clear:x,refresh:_,resources(){u.hidden&&fn("openStage").click(),v=1,x()}}}var We=n=>document.getElementById(n),a_={Shadeless:"Flat ink that keeps its color as you orbit.",Shaded:"A fixed light shapes the stroke and casts a shadow on the floor.",Glow:"A luminous core surrounded by a soft halo.",Cutout:"Reveals the background through ink behind this stroke. Previewed on a dark stripe."},l_=["M4 13 Q20 3 48 10","M4 14 Q25 4 48 10","M4 16 L44 5","M4 13 Q14 -2 26 10 T48 6","M2 14 Q22 1 50 10 Q22 8 2 14","M3 13 Q25 2 48 10"],To=(n,e)=>{let t=document.createElement("button");return t.textContent=n,t.type="button",t.onclick=e,t};function Sp({persist:n,pen:e,toast:t}){let i={...kn},r=[],s=!1,o="Size",a=We("studio"),c={};function h(){s||a.hidden||(s=!0,requestAnimationFrame(()=>{if(s=!1,a.hidden)return;let p=Pl(i,[0,0,1]),l=[];i.material==="Cutout"&&l.push({color:"#273750",p:[-2.6,0,-.8,.59,2.6,0,-.8,.59]});for(let x=0;x<100;x++){let S=x/99;Ll(p,[5*S-2.5,Math.sin(S*6.28-.6)*.25,0],.008,.12+.88*Math.sin(S*Math.PI))}l.push(p),Id(We("brushPreview"),l)}))}function u(){let p=i;We("value").textContent=p.width+" px",We("dot").style.width=We("dot").style.height=Math.min(24,p.width+2)+"px",We("alpha").textContent=p.opacity+"%",We("pressure").classList.toggle("on",p.pressure!=="Off"),p.pressure!=="Off"&&(o=p.pressure),We("picker").value=We("studioColor").value=p.color,We("color").style.setProperty("--color",p.color),We("hex").value=p.color.toUpperCase(),We("dynamics").value=p.pressure,We("texture").value=p.pattern;for(let l of We("colors").children)l.classList.toggle("selected",l.title===p.color);for(let l of We("profiles").children)l.classList.toggle("on",l.dataset.profile===p.profile);for(let l of We("materials").children)l.classList.toggle("on",l.textContent===p.material);for(let[l,{slider:x,number:S}]of Object.entries(c))x.value=S.value=p[l];We("responseRange").hidden=p.pressure==="Off",We("glowRange").hidden=p.material!=="Glow",We("textureRow").hidden=p.material==="Cutout"||p.material==="Glow",We("textureRanges").hidden=We("textureRow").hidden||p.pattern==="None",We("materialHint").textContent=a_[p.material],We("brushPreview").classList.toggle("dark",p.material==="Glow"||parseInt(p.color.slice(1,3),16)>210&&parseInt(p.color.slice(3,5),16)>210),h()}function f(p,l=!0){i={...i,...p},u(),l&&n({...i},r)}function d(p){e(),a.hidden=!1,We("brushes").classList.add("on");for(let l of We("brushTabs").children)l.classList.toggle("on",l.dataset.tab===p);for(let l of a.querySelectorAll("[data-pane]"))l.hidden=l.dataset.pane!==p;a.scrollTop=0,u()}function m(){a.hidden=!0,We("brushes").classList.remove("on")}function g(p,l,x){let[S,_]=Mh[l],M=document.createElement("label");M.className="brushRange",M.textContent=x;let y=document.createElement("input"),w=document.createElement("input");y.type="range",w.type="number",w.inputMode="numeric";for(let T of[y,w])T.min=S,T.max=_,T.setAttribute("aria-label",x+(T===w?" value":""));y.oninput=()=>f({[l]:Number(y.value)},!1),y.onchange=()=>f({[l]:Number(y.value)}),w.onchange=()=>{if(!w.value||!w.validity.valid){w.value=i[l];return}f({[l]:Number(w.value)})},w.onkeydown=T=>{T.key==="Enter"&&w.blur()},c[l]={slider:y,number:w},M.append(y,w),We(p).append(M)}g("sizeRanges","width","Width \xB7 px"),g("sizeRanges","opacity","Opacity %"),g("responseRange","response","Response %"),g("glowRange","glow","Glow %"),g("textureRanges","intensity","Intensity %"),g("textureRanges","angle","Angle \xB0"),g("textureRanges","contrast","Contrast %");for(let[p,l]of Rr.entries()){let x=To(l,()=>f({profile:l}));x.dataset.profile=l,x.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 52 20" aria-hidden="true"><path d="'+l_[p]+'" style="stroke-width:'+[5,8,7,3,1,3][p]+";stroke-linecap:"+(p===2?"square":"round")+";fill:"+(p===4?"currentColor":"none")+";stroke-dasharray:"+(p===5?"1 3":"none")+'"/></svg>'),We("profiles").append(x)}for(let p of co)We("materials").append(To(p,()=>f({material:p})));for(let p of ho)We("texture").add(new Option(p,p));We("texture").onchange=p=>f({pattern:p.target.value}),We("dynamics").onchange=p=>f({pressure:p.target.value});for(let p of We("brushTabs").children)p.onclick=()=>d(p.dataset.tab);We("brushes").onclick=()=>a.hidden?d("brush"):m(),We("size").onclick=We("alpha").onclick=()=>d("brush"),We("pressure").onclick=()=>{f({pressure:i.pressure==="Off"?o:"Off"}),t("Pressure \xB7 "+i.pressure)},We("closeBrush").onclick=m,We("resetBrush").onclick=()=>f(kn);for(let p of["#202e42","#f24930","#ffb42c","#1ca689","#317ce2","#9354d8","#ffffff"]){let l=To("",()=>{e(),f({color:p})});l.append(document.createElement("span")),l.title=p,l.style.setProperty("--sw",p),We("colors").append(l)}for(let p of[We("picker"),We("studioColor")])p.oninput=l=>{e(),f({color:l.target.value},!1)},p.onchange=l=>f({color:l.target.value});We("hex").onchange=p=>{let l=p.target.value.replace(/^#/,"");/^[0-9a-f]{6}$/i.test(l)?f({color:"#"+l.toLowerCase()}):u()},We("hex").onkeydown=p=>{p.key==="Enter"&&p.target.blur()};function v(){let p=We("presets");p.replaceChildren(),r.length||(p.textContent="Save this brush to use again in this sketch."),r.forEach(({name:l,brush:x},S)=>{let _=document.createElement("div"),M=To("",()=>{f(x),d("brush")});M.title="Load "+l;let y=document.createElement("i");y.style.background=x.color;let w=document.createElement("span"),T=document.createElement("small");w.textContent=l,T.textContent=x.profile+" \xB7 "+x.width+" px \xB7 "+x.opacity+"% \xB7 "+x.material,w.append(T),M.append(y,w);let b=To("\xD7",()=>{confirm("Remove \u201C"+l+"\u201D from this sketch? Existing strokes will stay.")&&(r=r.filter((E,R)=>R!==S),v(),f({}))});b.title="Remove "+l,_.append(M,b),p.append(_)})}return We("presetForm").onsubmit=p=>{p.preventDefault();let l=We("presetName").value.trim()||i.profile+" "+(r.length+1);if(r.length>=64){t("Remove a preset first. Each sketch holds 64.");return}if(r.some(x=>x.name===l)){t("Choose a different preset name.");return}r=[{name:l,brush:{...i}},...r],We("presetName").value="",v(),f({})},{get:()=>i,hide:m,init(p){m(),i={...p.activeBrush||kn},r=p.presets||[],o="Size",We("presetName").value="",v(),u()},color(p){e(),f({color:p})},sample(p){if(!p)return;let l=Math.max(1,Math.min(100,Math.round(2*p.p[3]/Kt())));e(),f(p.brush||{...kn,color:p.color,width:l,pressure:"Off"}),t("Sampled "+i.profile+" \xB7 "+i.material)}}}function Wh(n,e,t=""){return{name:n,folder:t,id:Xh(),modified:Date.now(),count:e.strokes.length+(e.images?.length||0)}}function Xh(){return crypto.getRandomValues(new Uint32Array(4)).join("-")}function bp(n,e){return new Promise((t,i)=>{let r=indexedDB.open("arcline",2);r.onblocked=e,r.onerror=()=>i(r.error),r.onupgradeneeded=s=>{let o=r.result,a=s.oldVersion?r.transaction.objectStore("docs"):o.createObjectStore("docs"),c=o.createObjectStore("library",{keyPath:"name"});if(o.createObjectStore("folders",{keyPath:"name"}),!s.oldVersion)a.add(n,"Cloud Racer"),c.add(Wh("Cloud Racer",n));else{let h=a.openCursor();h.onsuccess=()=>{let u=h.result;u&&(c.add({...Wh(u.key,u.value),modified:0}),u.continue())}}},r.onsuccess=()=>t(r.result)})}function sr(n,e,t){return new Promise((i,r)=>{let s=n.transaction(e).objectStore(e),o=t===void 0?s.getAll():s.get(t);o.onsuccess=()=>i(o.result),o.onerror=()=>r(o.error)})}function ql(n,e){return new Promise((t,i)=>{let r=n.transaction(["docs","library","folders"],"readwrite"),s,o;r.oncomplete=()=>t(s),r.onabort=()=>i(o||new Error("Could not update the library. Check available storage."));function a(f,d){f.onsuccess=()=>{try{d(f.result)}catch(m){o=m,r.abort()}}}let[c,h,u]=["docs","library","folders"].map(f=>r.objectStore(f));e({docs:c,meta:h,folders:u,next:a,done:f=>{s=f}})})}function qh(n,e,t,i=""){return ql(n,({docs:r,meta:s,folders:o,next:a,done:c})=>{a(o.getAllKeys(),h=>a(s.getAllKeys(),u=>{let f=new Set(u),d=e;for(let g=1;f.has(d);g++)d=e+" ("+g+")";let m=Wh(d,t,h.includes(i)?i:"");r.add(t,d),s.add(m),c(m)}))})}function wp(n,e){if(!e||n.id!==e.id)throw Error("This item changed in another window. Reopen the library.")}function Tp(n,e,t){return ql(n,({docs:i,meta:r,next:s})=>s(r.get(e.name),o=>{wp(e,o),i.put(t,e.name),r.put({...o,modified:Date.now(),count:t.strokes.length+(t.images?.length||0),preview:null})}))}function Ep(n,e,t){return ql(n,({meta:i,next:r})=>r(i.get(e.name),s=>{s?.id===e.id&&s.modified===e.modified&&i.put({...s,preview:t})}))}function Yh(n,e,t,i){return ql(n,({docs:r,meta:s,folders:o,next:a,done:c})=>{let h=e.folder===void 0,u=h?o:s;a(u.get(e.name),f=>{if(e.name&&wp(e,f),t==="move"){a(o.getAllKeys(),d=>{if(i&&!d.includes(i))throw Error("Folder no longer exists.");s.put({...f,folder:i})});return}a(u.getAllKeys(),d=>{if(t==="duplicate"){a(r.get(e.name),g=>{let v=e.name+" copy";for(let p=2;d.includes(v);p++)v=e.name+" copy "+p;r.add(g,v),s.add({...f,name:v,id:Xh(),modified:Date.now()}),c(v)});return}let m=t==="delete";if(!m&&d.includes(i)&&i!==e.name)throw Error("That name is already in use.");if(!(i===e.name&&!m)){if(t==="new"){o.add({name:i,id:Xh()});return}u.delete(e.name),m||u.add({...f,name:i}),h?a(s.getAll(),g=>{for(let v of g)v.folder===e.name&&s.put({...v,folder:m?"":i})}):(m||a(r.get(e.name),g=>r.add(g,i)),r.delete(e.name))}})})})}var Rp=32*1024*1024,Ip="Arcline",Pp=1,Ur=n=>Number.isFinite(n)&&Math.abs(n)<=1e7,ws=n=>Ur(n)&&n>0,pi=(n,e=3)=>Array.isArray(n)&&n.length===e&&n.every(Ur);function Ze(n){if(!n)throw new Error("Invalid Arcline project. Choose an intact backup.")}function Lp({strokes:n,guide:e,camera:t,surfaces:i,presets:r,activeBrush:s,groups:o,activeGroup:a,solo:c,images:h,shots:u,environment:f}){Ze(Array.isArray(n));let d=new Set;o!==void 0&&(Ze(Array.isArray(o)&&o.length>0&&o.length<=512),o=o.map(l=>(Ze(Number.isSafeInteger(l?.id)&&l.id>0&&!d.has(l.id)&&typeof l.name=="string"&&l.name.trim()&&l.name.length<=64&&typeof l.hidden=="boolean"),d.add(l.id),{id:l.id,name:l.name,hidden:l.hidden})),Ze(d.has(a)&&(c==null||d.has(c))));let m=0,g=n.map(l=>{Ze(l&&typeof l.color=="string"&&/^#[0-9a-f]{6}$/i.test(l.color));let{color:x,p:S}=l;if(Ze(Array.isArray(S)&&S.length>=8&&S.length%4===0),m+=S.length/4,m>3e5)throw new Error("Project exceeds the 300,000 point limit.");Ze(S.every((M,y)=>y%4===3?ws(M):Ur(M)));let _={color:x,p:S};return o&&(Ze(d.has(l.group)),_.group=l.group),l.brush!==void 0&&(Ze(Rl(l.brush)&&x===l.brush.color&&pi(l.normal)&&Math.abs(Math.hypot(...l.normal)-1)<.001),_.brush=Il(l.brush),_.normal=l.normal,l.flow!==void 0&&(Ze(pi(l.flow,S.length/4)&&l.flow.every(M=>M>=0&&M<=1)),_.flow=l.flow)),_}),v=Cp(e),p={strokes:g,guide:v,camera:Ap(t)};if(f!==void 0&&(p.environment=ld(f,Ze)),u!==void 0&&(Ze(Array.isArray(u)&&u.length<=64),p.shots=u.map(l=>(Ze(typeof l?.name=="string"&&l.name.trim()&&l.name.length<=64),{name:l.name,camera:Ap(l.camera)}))),o&&Object.assign(p,{groups:o,activeGroup:a,...c!==void 0?{solo:c}:{}}),h!==void 0){Ze(Array.isArray(h)&&h.length<=2),p.images=h.map(l=>{Ze(l&&typeof l.name=="string"&&l.name.trim()&&l.name.length<=80);let{name:x,data:S,aspect:_,mode:M,matrix:y,opacity:w}=l;return Ze(typeof S=="string"&&S.length<=12*1024*1024&&/^data:image\/(webp|png);base64,[A-Za-z0-9+/]+=*$/.test(S)),Ze(ws(_)&&["trace","view","hidden","board"].includes(M)),Ze(Number.isInteger(w)&&w>=0&&w<=100),Ze(pi(y,16)&&y[3]===0&&y[7]===0&&y[11]===0&&y[15]===1),{name:x,data:S,aspect:_,mode:M,matrix:y,opacity:w}});for(let l of["trace","board"])Ze(h.filter(x=>x.mode===l).length<=1)}return s!==void 0&&(Ze(Rl(s)),p.activeBrush=Il(s)),r!==void 0&&(Ze(Array.isArray(r)&&r.length<=64),p.presets=r.map(l=>(Ze(typeof l?.name=="string"&&l.name.trim().length>0&&l.name.length<=48&&Rl(l.brush)),{name:l.name,brush:Il(l.brush)}))),i!==void 0&&(Ze(Array.isArray(i)&&i.length<=12&&i.every(Boolean)),p.surfaces=i.map(Cp)),p}function Ap(n){Ze(n);let{yaw:e,pitch:t,d:i,target:r,flat:s,focal:o,pin:a}=n;Ze(Ur(e)&&Ur(t)&&Math.abs(t)<=Math.PI/2&&ws(i)&&pi(r)&&typeof s=="boolean");let c={yaw:e,pitch:t,d:i,target:r,flat:s};return o!==void 0&&(Ze(Ur(o)&&o>=10&&o<=500),c.focal=o),a!==void 0&&(Ze(pi(a)),c.pin=a),c}function Cp(n){let e=null;if(n?.kind==="Bend"||n?.kind==="Loft"){let{kind:t,pos:i,uv:r,ids:s}=n;Ze(Array.isArray(i)&&i.length>=9&&i.length<=18e4&&i.length%3===0&&i.every(Ur)),Ze(pi(r,i.length/3*2)),Ze(Array.isArray(s)&&s.length>=3&&s.length<=36e4&&s.length%3===0),Ze(s.every(o=>Number.isInteger(o)&&o>=0&&o<i.length/3)),e={kind:t,pos:i,uv:r,ids:s}}else if(n?.matrix!==void 0){let{kind:t,size:i,segments:r,matrix:s}=n;Ze(["Cube","Pyramid","Tube","Sphere"].includes(t)&&ws(i)),Ze(Number.isInteger(r)&&r>=1&&r<=64),Ze(pi(s,16)&&s[3]===0&&s[7]===0&&s[11]===0&&s[15]===1),e={kind:t,size:i,segments:r,matrix:s}}else if(n!==null){Ze(n&&["Curve","Plane","Sphere"].includes(n.kind));let{kind:t,center:i,q:r,w:s,h:o,points:a}=n;Ze(pi(i)&&pi(r,4)&&Math.abs(Math.hypot(...r)-1)<.001&&ws(s)&&ws(o)),t==="Curve"&&Ze(Array.isArray(a)&&a.length>=2&&a.length<=1e5&&a.every(c=>pi(c))),e={kind:t,center:i,q:r,w:s,h:o,points:t==="Curve"?a:void 0}}return e}function Yl(n,e){let t=new Blob([JSON.stringify({format:Ip,version:Pp,name:n,...Lp(e)})],{type:"application/json"});if(t.size>Rp)throw new Error("Project exceeds the 32 MB backup limit.");let i=document.createElement("a");i.download=n.replace(/[^\p{L}\p{N} _()-]/gu,"-")+".arcline.json",i.href=URL.createObjectURL(t),document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),6e4)}async function Dp(n){if(n.size>Rp)throw new Error("Choose a project under 32 MB.");let e=await n.text(),t;try{t=JSON.parse(e)}catch{Ze(!1)}if(Ze(t?.format===Ip),t.version!==Pp)throw new Error("Unsupported backup version. Check for an Arcline update.");Ze(typeof t.name=="string"&&t.name.trim().length>0);let i=t.name.replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,"").trim().slice(0,80);Ze(i);let r=Lp(t);if(r.environment?.backdrop)try{await ir(r.environment.backdrop)}catch{Ze(!1)}if(r.images)try{await Promise.all(r.images.map(ir))}catch{Ze(!1)}return{name:i,data:r}}var Fe=n=>document.getElementById(n);function jt(n,e="",t=""){let i=document.createElement(n);return i.className=e,i.textContent=t,i}function Eo(n,e,t=""){let i=jt("button",t,n);return i.onclick=e,i}function Up(n,{open:e,start:t,toast:i,popup:r}){let s=[],o=[],a="",c=!1,h=0,u=Fe("manage"),f=Fe("entry"),d=Fe("destination"),m=M=>i(M.message,5e3);function g(M="",y=!1){a=M,c=y,Fe("query").value="",Fe("workspace").scrollTop=0,_()}async function v(){let M=++h;[s,o]=await Promise.all([sr(n,"library"),sr(n,"folders")]),o.some(y=>y.name===a)||(a=""),_();for(let y of s)if(!(y.preview||!y.count)){if(await new Promise(requestAnimationFrame),M!==h||Fe("library").hidden)return;try{let w=await sr(n,"docs",y.name);if(M!==h||Fe("library").hidden)return;if(!w)continue;y.preview=await zl(w);for(let T of document.querySelectorAll("#library img[data-key]"))T.dataset.key===y.id&&(T.src=y.preview);await Ep(n,y,y.preview)}catch(w){console.warn("Preview unavailable",w)}}}function p(){Fe("editor").hidden=!0,Fe("library").hidden=!1,Fe("menu").hidden=!0,Fe("query").value="",i(""),v().catch(m)}function l(M,y){let w=M.folder===void 0,T=y==="delete",b=y==="move";Fe("question").textContent=y==="new"?"New folder":b?"Move project":(T?"Delete ":"Rename ")+(w?"folder":"project"),Fe("explain").textContent=T?"\u201C"+M.name+"\u201D"+(w?" will be removed. Its projects will stay in All projects.":" will be permanently deleted from this device. This cannot be undone."):b?M.name:"",f.hidden=T||b,f.value=f.hidden?"":M.name,d.hidden=!b,b&&(d.replaceChildren(new Option("All projects (no folder)",""),...o.map(E=>new Option(E.name,E.name))),d.value=M.folder),Fe("warning").textContent="",Fe("confirm").classList.toggle("danger",T),Fe("confirm").textContent=T?"Delete":b?"Move":y==="new"?"Create":"Save",Fe("change").onsubmit=async E=>{E.preventDefault();let R=b?d.value:f.value.trim();if(!f.hidden&&!R){Fe("warning").textContent="Enter a name.";return}Fe("confirm").disabled=!0;try{await Yh(n,M,y,R),w&&a===M.name&&y!=="new"&&(a=T?"":R),y==="new"&&(c=!1,a=""),Fe("query").value="",u.close(),v().catch(m),b&&i(R?"Moved to "+R:"Removed from folder")}catch(I){Fe("warning").textContent=I.message}finally{Fe("confirm").disabled=!1}},u.showModal(),f.hidden||(f.focus(),f.select())}function x(M){let y=Eo("\u2022\u2022\u2022",()=>{let w=[["Rename",()=>l(M,"rename")]];M.folder!==void 0&&w.push(["Duplicate",async()=>{try{let T=await Yh(n,M,"duplicate");Fe("query").value="",v().catch(m),i("Created "+T)}catch(T){m(T)}}],["Move to folder",()=>l(M,"move")],["Export project",async()=>{try{Yl(M.name,await sr(n,"docs",M.name))}catch(T){m(T)}}]),w.push(["Delete",()=>l(M,"delete")]),r(y,w)},"more");return y.setAttribute("aria-label","Options for "+M.name),y}function S(M){let y=jt("img");return y.alt="",y.dataset.key=M.id,M.preview&&(y.src=M.preview),y}function _(){let M=Fe("query").value.trim().toLowerCase();Fe("all").classList.toggle("on",!c&&!a),Fe("recent").classList.toggle("on",c),Fe("heading").textContent=a||(c?"Recent":"All projects"),Fe("sort").hidden=c,Fe("directories").replaceChildren(),Fe("folderGrid").replaceChildren(),Fe("folderGrid").hidden=!!(c||a||M||!o.length);let y=s.slice().sort((T,b)=>b.modified-T.modified||T.name.localeCompare(b.name));for(let T of o){let b=Eo("",()=>g(T.name),a===T.name?"on":"");b.append(Fe("makeFolder").querySelector("svg").cloneNode(!0),jt("span","",T.name));let E=jt("div","dir");E.append(b,x(T)),Fe("directories").append(E);let R=y.filter(k=>k.folder===T.name),I=jt("article","folderTile"),D=Eo("",()=>g(T.name)),N=jt("div","mosaic");for(let k=0;k<4;k++)N.append(R[k]?.count?S(R[k]):jt("span"));let z=jt("div","caption");z.append(jt("b","",T.name),jt("small","",R.length+" project"+(R.length===1?"":"s"))),D.append(N,z),I.append(D,x(T)),Fe("folderGrid").append(I)}let w=y.filter(T=>(!a||T.folder===a)&&T.name.toLowerCase().includes(M));c?w=w.slice(0,12):Fe("sort").value==="name"&&w.sort((T,b)=>T.name.localeCompare(b.name)),Fe("total").textContent=(M?"Results":"Sketches")+" \xB7 "+w.length,Fe("cards").replaceChildren(),w.length||Fe("cards").append(jt("p","empty",M?"No matching sketches.":"No sketches here yet."));for(let T of w){let b=jt("article","sketch"),E=Eo("",()=>e(T.name).catch(m),"openSketch");E.setAttribute("aria-label","Open "+T.name);let R=jt("div","art");T.count?R.append(S(T)):R.append(jt("span","","Blank sketch"));let I=jt("div","caption"),D=T.modified?new Date(T.modified).toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"}):"On this device";I.append(jt("b","",T.name),jt("small","",[T.folder,D].filter(Boolean).join(" \xB7 "))),E.append(R,I),b.append(E,x(T)),Fe("cards").append(b)}M||Fe("cards").append(Eo("\uFF0B  New sketch",()=>t(),"newTile"))}return Fe("abort").onclick=()=>u.close(),Fe("all").onclick=()=>g(),Fe("recent").onclick=()=>g("",!0),Fe("newFolder").onclick=Fe("makeFolder").onclick=()=>l({name:""},"new"),Fe("sort").onchange=Fe("query").oninput=_,Fe("start").onclick=()=>t(),Fe("bring").onclick=()=>Fe("backup").click(),Fe("learn").onclick=()=>Fe("intro").showModal(),Fe("workspace").onscroll=Fe("directories").onscroll=()=>Fe("menu").hidden=!0,{show:p,folder:()=>a}}function Np(){let n=[],e="#202e42",t="#f24930",i="#ffefcf",r="#ffb42c",{sin:s,cos:o,sqrt:a,PI:c}=Math,h=c*2;function u(l,x,S){n.push({color:l,p:S.flatMap(_=>[..._,x])})}function f(l,x,S,_){u(l,x,Array.from({length:S+1},(M,y)=>_(y/S)))}function d(l,x,S){f(l,x,44,_=>S(_*h))}let m=(l,x,S=0)=>{let _=.12+.4*Math.pow(Math.max(0,1-((l-.48)/2.86)**2),1.2)+S;return[l,.03-.06*l+_*o(x),_*s(x)]};for(let l=0;l<80;l++)f(l>=16&&l<=19||l>=61&&l<=64?t:i,.026,32,x=>m(-2.36+3.99*x,l*h/80));for(let l of[0,1.15,1.6,2.1,c,-1.15,-1.6,-2.1])f(e,.012,35,x=>m(-2.36+4*x,l,.028));for(let l=0;l<22;l++)d(t,.03,x=>m(1.13+l*.025,x,.024));for(let l of[-2.32,-1.78,1.13,1.67])d(e,.02,x=>m(l,x,.053));for(let l=0;l<17;l++)d(e,.032,x=>[1.66,-.07+l*.026*s(x),l*.026*o(x)]);function g(l,x,S,_){let M=(y,w)=>[S+w*_*(1-.12*y*y)*a(Math.max(0,1-Math.pow(y,18))),l+.1*y*y+.06*(1-w*w),x*y];for(let y=0;y<=52;y++)f(y<4?r:t,_/46,64,w=>M(w*2-1,y/26-1));for(let y of[-1,1])f(e,.022,90,w=>{let T=M(w*2-1,y);return T[1]+=.014,T});for(let y of[-.93,-.9,-.87,-.68,-.46,-.24,0,.24,.46,.68,.87,.9,.93])f(Math.abs(y)>=.87?i:"#b43128",Math.abs(y)>=.87?.052:.009,16,w=>{let T=M(y,w*2-1);return T[1]+=.018,T})}g(-.24,3.16,.33,.68),g(1.12,3.3,.52,.71),g(.15,1.18,-1.97,.41);for(let l of[-1,1]){for(let S of[-.1,.83])u(e,.034,[[S,-.18,l*2.15],[S+.19,1.14,l*2.31]]),u(e,.032,[[S,.28,l*.29],[S+.12,1.14,l*.72]]),u(e,.009,[[S,-.18,l*2.15],[S+.12,1.14,l*.72]]),u(e,.009,[[S,-.18,l*.54],[S+.19,1.14,l*2.31]]);let x=l*.57;u(e,.042,[[-.18,-.34,l*.31],[.82,-.96,x],[1.23,-.27,l*.31]]);for(let S=1;S<=9;S++)d(S<4?r:e,.04,_=>[.82+S*.03*o(_),-.96+S*.03*s(_),x]);d(i,.018,S=>[.82+.14*o(S),-.96+.14*s(S),x+l*.04]);for(let S=0;S<3;S++)u(e,.026,[[.75+S*.095,.14,l*.526],[.71+S*.095,-.025,l*.56]])}let v=l=>[-2.08+.39*o(l)+.1*s(l),.23+.82*s(l),0];for(let l=0;l<28;l++)f(t,.024,30,x=>{let[S,_,M]=v(x*c);return[-2.08+(S+2.08)*l/27,_,M]});f(e,.024,40,l=>v(l*c));for(let l=0;l<18;l++)d(l<13?e:r,.024,x=>[-.65+.42*l/17*o(x),.449+.075*o(x),.25*l/17*s(x)]);for(let l=0;l<16;l++)f("#68c9e8",.018,24,x=>[-.31+.14*s(x*c)*l/15,.53+.26*s(x*c),.27*o(x*c)]);f(e,.02,24,l=>[-.31,.53+.26*s(l*c),.27*o(l*c)]);let p=(l,x)=>[1.86,-.07+x*o(l),x*s(l)];for(let l of[-.53,c-.53]){f(e,.078,16,x=>p(l,.1+x*1.03)),u(r,.079,[p(l,1),p(l,1.11)]);for(let x=0;x<2;x++)f("#677b8e",.009,20,S=>p(l+.2+x*.25+S*.86,1.18+x*.09))}for(let l=0;l<11;l++)d(r,.028,x=>[1.84+l*.019,-.07+.19*o(x)*a(1-l*l/101),.19*s(x)*a(1-l*l/101)]);for(let l=0;l<3;l++)f("#8fabb9",.013,22,x=>[-2.6-x*(.65+l*.28),.19+l*.14+.1*x*x,.1*l]);return n}var ei=n=>document.getElementById(n),Zl={X:new O(1,0,0),Y:new O(0,1,0),Z:new O(0,0,1)},Zh={Move:["View","X","Y","Z"],Rotate:["View","X","Y","Z","Free"],Scale:["All","X","Y","Z"]},Jh=new nt;function c_(n,e){let t=new Tn,i=new O;for(let{p:c}of n)for(let h=0;h<c.length;h+=4)t.expandByPoint(i.fromArray(c,h));let r=e||t.getCenter(new O),s=jn(),o=-i.copy(r).applyMatrix4(s.matrixWorldInverse).z,a=Kt()*(ue.flat?1:Math.max(.01,o)/ue.d);return{pivot:r,unit:a,right:Zl.X.clone().applyQuaternion(s.quaternion),up:Zl.Y.clone().applyQuaternion(s.quaternion),normal:Zl.Z.clone().applyQuaternion(s.quaternion)}}function h_({pivot:n,unit:e,right:t,up:i,normal:r},s,o,a,c,h){let u=Zl[o],f=Math.abs(a)>=Math.abs(c)?a:-c,d=new nt,m,g=1;if(s==="Move"){h&&!u&&(Math.abs(a)>=Math.abs(c)?c=0:a=0);let v=u?u.clone().multiplyScalar(f*e):t.multiplyScalar(a*e).addScaledVector(i,-c*e);d.makeTranslation(v),m=(u?o+" "+f.toFixed(0):a.toFixed(0)+" / "+(-c).toFixed(0))+" px"}else{if(s==="Rotate"){let v=o==="Free",p=v?i.multiplyScalar(a).addScaledVector(t,c).normalize():u||r,l=(v?Math.hypot(a,c):f)*.6;h&&(l=Math.round(l/15)*15),l&&d.makeRotationAxis(p,Xt.degToRad(l)),m=l.toFixed(1)+"\xB0"}else{let v=Xt.clamp(2**(f/120),.05,20);u||(g=v),d.makeScale(...["X","Y","Z"].map(p=>!u||o===p?v:1)),m=Math.round(v*100)+"%"}d.premultiply(new nt().makeTranslation(n)),d.multiply(new nt().makeTranslation(-n.x,-n.y,-n.z))}return{matrix:d,radius:g,label:m}}function u_(n,e,t){let i=new O;return new Map([...n].map(r=>{let s=r.p.slice();for(let a=0;a<s.length;a+=4)i.fromArray(s,a).applyMatrix4(e).toArray(s,a),s[a+3]*=t;let o={...r,p:s};return r.normal&&(o.normal=i.fromArray(r.normal).transformDirection(e).toArray()),[r,o]}))}function Fp({begin:n,finish:e,placement:t}){let i="Move",r="View",s=!1,o=null,a=ei("transform"),c=ei("pad"),h=ei("readout"),u=ei("stick");function f(){h.textContent=r==="View"&&i==="Move"||r==="Free"?"Drag in any direction":"Drag right or up to increase",u.style.transform=""}function d(){for(let p of ei("modes").children)p.classList.toggle("on",p.dataset.mode===i);let v=Zh[i].map(p=>{let l=document.createElement("button");return l.textContent=p,l.dataset.dir=p,l.classList.toggle("on",p===r),l.onclick=()=>{r=p,d()},l});ei("directions").replaceChildren(...v),u.replaceChildren(document.querySelector('[data-mode="'+i+'"] svg').cloneNode(!0)),ei("snapEdit").disabled=i==="Scale",ei("snapEdit").classList.toggle("on",s&&i!=="Scale"),f()}for(let v of ei("modes").children)v.onclick=()=>{i=v.dataset.mode,Zh[i].includes(r)||(r=Zh[i][0]),d()};ei("snapEdit").onclick=()=>{s=!s,d()},c.onpointerdown=v=>{if(o||v.button!==0)return;let p=t(),l=p?[]:n();!p&&!l?.size||(c.setPointerCapture(v.pointerId),o={id:v.pointerId,x:v.clientX,y:v.clientY,lines:l,target:p,frame:c_(l,p?.center)},c.classList.add("held"))};function m(v){if(v.pointerId!==o?.id)return;let p=v.clientX-o.x,l=v.clientY-o.y;!o.track&&Math.hypot(p,l)>3&&(o.track=Math.abs(p)>=Math.abs(l)?"x":"y");let x=r!=="Free"&&!(i==="Move"&&r==="View"),S=x&&o.track==="y"?0:p,_=x&&o.track==="x"?0:l,M=h_({...o.frame,right:o.frame.right.clone(),up:o.frame.up.clone()},i,r,S,_,s);h.textContent=M.label;let y=Math.min(1,24/(Math.hypot(p,l)||1));u.style.transform="translate("+p*y+"px,"+l*y+"px)",o.target?o.target.preview(M.matrix):Ah(M.matrix),o.result=M}function g(){o&&(o.target?o.target.preview(Jh):Ah(Jh),o=null,c.classList.remove("held"),f())}return c.onpointermove=m,c.onpointerup=v=>{if(v.pointerId!==o?.id)return;m(v);let{lines:p,result:l,track:x,target:S}=o;g(),x&&!l.matrix.equals(Jh)&&(S?S.commit(l.matrix):e(u_(p,l.matrix,l.radius)))},c.onpointercancel=c.onlostpointercapture=v=>{v.pointerId===o?.id&&g()},c.oncontextmenu=v=>v.preventDefault(),d(),{busy:()=>!!o,cancel:g,reset(){i="Move",r="View",s=!1,d()},show(v){a.hidden=!v,ei("count").textContent=typeof v=="string"?v:v+" selected"}}}var _t=n=>document.getElementById(n);function Op(n,e,t,i,r){let s=_t("amount"),o=_t("guideTip"),a=_t("guideType"),c=n==="Bend",h=n==="Loft",u=Cl.includes(n),f=[],d=null,m,g,v=!1,p=Kt()*Math.min(innerWidth,innerHeight)*.49;function l(y,w,T,b){_t("param").textContent=y,s.min=w,s.max=T,s.value=b}function x(){let y=Number(s.value);_t("measure").textContent=y+(u?"":"%");try{u?(d.segments=y,t.show(d.kind),Ui(d)):h?(o.textContent=f.length+" rails \xB7 Tap strokes in order",_t("undoRail").disabled=!f.length,Cn(e.strokes,new Set(f)),d=f.length<2?null:pd(f,y/100),Ui(d)):(d=g?gd(m,g,y/100):null,Ui(d||m.sheet,m.weights))}catch(w){d=null,Ui(c?m.sheet:null,m?.weights),r(w.message)}_t("doneGuide").disabled=!d}function S(){let y=fd(a.value,p);d&&(y.matrix=d.matrix),d=y,l("Segments",d.kind==="Cube"?1:d.kind==="Sphere"?6:3,d.kind==="Cube"?24:64,d.segments),x()}function _(y){m=md(e.guide,jn(),y),v=y,_t("bendAxis").textContent=y?"Direction \xB7 Down":"Direction \xB7 Across",x()}function M(y){y&&!d||(t.cancel(),_t("editor").classList.remove("building"),_t("builder").hidden=_t("guideActions").hidden=!0,s.oninput=a.onchange=_t("bendAxis").onclick=_t("undoRail").onclick=null,_t("cancelGuide").onclick=_t("doneGuide").onclick=null,i(y?d:null))}return _t("guideTitle").textContent=u?"Primitive shape":n,_t("undoRail").hidden=!h,_t("bendAxis").hidden=!c,a.hidden=!u,c?(o.textContent="Trace an arc from the orange edge. Drag the slider to adjust depth.",l("Bend depth",-200,200,100),_(!1)):h?(l("Tension",0,100,65),x()):(o.textContent="Use the pad to position the guide.",a.value=n,t.reset(),S()),s.oninput=x,a.onchange=S,_t("bendAxis").onclick=()=>{try{_(!v)}catch(y){r(y.message)}},_t("undoRail").onclick=()=>{f.pop(),x()},_t("cancelGuide").onclick=()=>M(!1),_t("doneGuide").onclick=()=>M(!0),_t("editor").classList.add("building"),_t("builder").hidden=_t("guideActions").hidden=!1,{solid:u,isLoft:h,isBend:c,cancel:()=>M(!1),placement(){return!u||!d?null:{center:Fd(),preview:Od,commit:y=>{d.matrix=new nt().fromArray(d.matrix).premultiply(y).toArray(),x()}}},trace(y){if(y.length<3){r("Trace a longer arc.");return}g=y,x()},add(y){for(let w of y)if(!f.includes(w)){if(f.length>=32){r("A loft can use up to 32 rails.");break}f.push(w)}x()}}}var be=n=>document.getElementById(n),$h=(n,e,t)=>Math.max(e,Math.min(t,n)),f_={Front:[0,0],Back:[Math.PI,0],Left:[-Math.PI/2,0],Right:[Math.PI/2,0],Top:[0,Math.PI/2-1e-4],Bottom:[0,-Math.PI/2+1e-4]},Jl=n=>$h(bs(n),10,500);function Bp({state:n,store:e,save:t,toast:i,prepare:r}){let s=be("cameraPanel"),o=be("shotList"),a=be("timeline"),c=-1,h=0,u="Orbit",f=!1,d=!1,m=0,g=1,v=0,p=new Set,l=new WeakMap,x=()=>n().doc?.shots||[],S=()=>!s.hidden;function _(){if(!S())return;let{yaw:V,pitch:Q,d:ce,flat:he,pin:fe}=ue,U=Math.round(Jl(ue));be("perspective").classList.toggle("on",!he),be("ortho").classList.toggle("on",he),be("focalSlider").value=U,document.activeElement!==be("focalNumber")&&(be("focalNumber").value=U);for(let ie of be("lenses").children)ie.classList.toggle("on",!he&&+ie.textContent===U);for(let ie of be("cameraTools").children)ie.classList.toggle("on",!f&&u===ie.textContent);be("pinCam").textContent=f?"Cancel":fe?"Unpin":"Pick pivot",be("pinCam").classList.toggle("on",f||!!fe),be("pinHint").textContent=f?"Tap a stroke or floor point on the canvas.":fe?"Orbit is pinned. Hide the marker with Pivot below.":"Hold one finger on a stroke or the floor to pin the orbit center.";let G=be("camStats");G.hidden=!be("showStats").checked;let J=ie=>Math.round(ie*180/Math.PI);G.textContent="XYZ  "+jn().position.toArray().map(ie=>ie.toFixed(2)).join("  ")+`
Yaw `+J(V)+"\xB0   Pitch "+J(Q)+`\xB0
Distance `+ce.toFixed(2)+"   "+(he?"Ortho":U+" mm")}Cd(_);function M(V=!1){d&&(d=!1,cancelAnimationFrame(m),be("playShots").textContent="Play",V&&t())}function y(){S()&&(M(!0),f=!1,v++,s.hidden=be("thirds").hidden=be("camStats").hidden=!0,be("editor").classList.remove("cameraMode"),o.replaceChildren(),p.clear())}function w(V){M(!0),f=!1,be("navTab").classList.toggle("on",!V),be("shotTab").classList.toggle("on",V),be("navigation").hidden=V,be("shots").hidden=!V,V?Z():v++,_()}be("openCamera").onclick=()=>{l=new WeakMap,r(),s.hidden=!1,be("editor").classList.add("cameraMode"),be("thirds").hidden=!be("showThirds").checked,w(!1)},be("closeCamera").onclick=y,be("navTab").onclick=()=>w(!1),be("shotTab").onclick=()=>w(!0),be("showPivot").onchange=hn,be("showThirds").onchange=()=>{be("thirds").hidden=!be("showThirds").checked},be("showStats").onchange=_;function T(){M(),xo(n().name==="Cloud Racer"),t()}function b(V){M(),ue.focal=$h(Math.round(V),10,500),ue.flat=!1,hn()}function E(V=!ue.flat){M(),ue.flat=V,hn(),t()}be("perspective").onclick=()=>E(!1),be("ortho").onclick=()=>E(!0),be("focalSlider").oninput=V=>b(+V.target.value),be("focalSlider").onchange=t,be("focalNumber").onchange=V=>{b(+V.target.value),V.target.value=ue.focal,t()},be("focalNumber").onkeydown=V=>{V.key==="Enter"&&V.target.blur()};for(let V of be("lenses").children)V.onclick=()=>{b(+V.textContent),t()};for(let V of be("cameraTools").children)V.onclick=()=>{u=V.textContent,f=!1,_()};for(let V of be("cardinal").children)V.onclick=()=>{let[Q,ce]=f_[V.textContent];Object.assign(ue,{yaw:Q,pitch:ce,flat:!0}),ue.pin&&ue.target.fromArray(ue.pin),hn(),t()};be("resetCam").onclick=T,be("frameInk").onclick=()=>{let{ink:V,selected:Q}=n();Ud(Q.size?[...Q]:V)?t():i("No visible strokes to frame")};function R(){delete ue.pin,hn(),t(),i("Pivot released")}be("pinCam").onclick=()=>{if(ue.pin)return R();f=!f,_()};function I(V,Q){let ce=Dd(n().ink,V,Q),he=f;f=!1,ce?(ue.pin=ce.toArray(),ue.target.copy(ce),hn(),t(),i("Pivot pinned")):he?(_(),i("No ink or floor here")):ue.pin?R():(T(),i("View reset"))}function D(){return p.size?[...p].sort((V,Q)=>V-Q):c<0?[]:[c]}function N(){let V=x().length,Q=D();for(let[ce,he]of[...o.children].entries())he.classList.toggle("activeShot",ce===c),he.firstChild.checked=p.has(ce);be("shotUp").disabled=!Q.length||Q[0]===0,be("shotDown").disabled=!Q.length||Q.at(-1)===V-1,be("renameShot").disabled=Q.length!==1,be("deleteShot").disabled=!Q.length,be("updateShot").disabled=c<0||p.size>0,be("addShot").disabled=V>=64,be("playShots").disabled=a.disabled=V<2,be("prevShot").disabled=h<=0,be("nextShot").disabled=h>=V-1,a.max=Math.max(1,V-1),a.value=h}function z(V){M(),x()[V]&&(p.clear(),c=V,h=V,Lr(x()[V].camera),N(),t(),o.children[V]?.scrollIntoView({block:"nearest"}))}function k(V){M(!0),p.delete(V)||p.add(V),N()}async function Z(){let V=++v,Q=x(),ce=n().doc;o.replaceChildren(),Q.length||(o.textContent="Frame the drawing, then save your first view.");for(let[fe,U]of Q.entries()){let G=document.createElement("div"),J=document.createElement("input"),ie=document.createElement("button"),pe=new Image,Pe=document.createElement("span"),tt=document.createElement("small");J.type="checkbox",J.setAttribute("aria-label","Mark "+U.name),J.onchange=()=>k(fe);let L=l.get(U.camera);L&&(pe.src=L),pe.alt="",Pe.textContent=U.name,tt.textContent=U.camera.flat?"Ortho":Math.round(Jl(U.camera))+" mm",ie.append(pe,Pe,tt),ie.title=U.name,ie.setAttribute("aria-label","Recall "+U.name);let Ye,ge;ie.onpointerdown=()=>{ge=!1,Ye=setTimeout(()=>{ge=!0,k(fe)},480)},ie.oncontextmenu=we=>we.preventDefault(),ie.onpointercancel=ie.onpointerup=ie.onpointerleave=()=>clearTimeout(Ye),ie.onclick=()=>{ge||(p.size?k(fe):z(fe)),ge=!1},G.append(J,ie),o.append(G)}N(),o.children[c]?.scrollIntoView({block:"nearest"});let he=innerWidth/innerHeight;for(let[fe,U]of Q.entries())if(!l.has(U.camera)){if(await new Promise(requestAnimationFrame),V!==v)return;try{let G=await zl({...ce,camera:U.camera},Math.round(160*Math.min(1,he)),Math.round(160/Math.max(1,he)));if(V!==v)return;l.set(U.camera,G),o.children[fe].querySelector("img").src=G}catch{V===v&&(o.children[fe].querySelector("img").alt="View")}}}function W(V,Q){M(),p.clear(),c=Q,h=Math.max(0,Q),e(V),Z()}be("addShot").onclick=()=>{let V=x().slice(),Q=c<0?V.length:c+1,ce=1;for(;V.some(he=>he.name==="View "+ce);)ce++;V.splice(Q,0,{name:"View "+ce,camera:fi()}),W(V,Q)},be("updateShot").onclick=()=>{let V=x().slice();confirm("Replace the camera in "+V[c].name+"?")&&(V[c]={...V[c],camera:fi()},W(V,c))},be("renameShot").onclick=()=>{let V=D()[0],Q=x().slice(),ce=prompt("View name",Q[V].name)?.trim().slice(0,64);ce&&(Q[V]={...Q[V],name:ce},W(Q,c))},be("deleteShot").onclick=()=>{let V=D();if(!confirm("Delete "+V.length+" saved view(s)?"))return;let Q=x(),ce=Q.filter((he,fe)=>!V.includes(fe));W(ce,ce.indexOf(Q[c]))};function ee(V){let Q=x().slice(),ce=Q[c],he=D(),fe=p.size;for(let U of V>0?he.reverse():he)Q.splice(U+V,0,Q.splice(U,1)[0]);if(W(Q,Q.indexOf(ce)),fe){for(let U of he)p.add(U+V);N()}}be("shotUp").onclick=()=>ee(-1),be("shotDown").onclick=()=>ee(1),be("prevShot").onclick=()=>z(Math.ceil(h)-1),be("nextShot").onclick=()=>z(Math.floor(h)+1);function te(V){let Q=x(),ce=Math.floor(V),he=Q[ce].camera,fe=Q[ce+1]?.camera,U=V-ce,G=U*U*(3-2*U),J=(ie,pe)=>ie+(pe-ie)*G;if(h=V,!fe||U===0)Lr(he);else{let ie=fe.yaw-he.yaw;Lr({yaw:he.yaw+Math.atan2(Math.sin(ie),Math.cos(ie))*G,pitch:J(he.pitch,fe.pitch),d:Math.exp(J(Math.log(he.d),Math.log(fe.d))),target:he.target.map((pe,Pe)=>J(pe,fe.target[Pe])),focal:J(Jl(he),Jl(fe)),flat:G<.5?he.flat:fe.flat})}c=Math.round(h),N()}return a.oninput=()=>{M(),te(+a.value)},a.onchange=t,be("playShots").onclick=()=>{if(d)return M(!0);p.clear();let V=x().length-1;h>=V&&te(0),d=!0,g=1,be("playShots").textContent="Pause";let Q=performance.now();function ce(he){if(!d)return;let fe=$h(he-Q,0,100);Q=he;let U=h+g*fe*Number(be("shotSpeed").value)/1800;if(U>=V||U<0){let G=be("repeatShots").value;if(G==="Once"){te(U<0?0:V),M(!0);return}G==="Swing"?(g*=-1,U=U>=V?2*V-U:-U):(g=1,U=U>=V?U-V:0)}te(U),m=requestAnimationFrame(ce)}m=requestAnimationFrame(ce)},{open:S,close:y,reset:T,lens:b,projection:E,pin:I,pause:M,resetProject(){y(),h=0,c=-1,u="Orbit"},get mode(){return f?"Pivot":u},get picking(){return f}}}var Co,Nr,He=null,re=n=>document.getElementById(n),ti=re("stage"),In=re("menu"),xn="pen",$l=!1,ki,xe,ar=[],Es=[],kp,sn,jh=0,Ce=null,Lt=new Map,rt=null,Oi=null,Gp=0,pt=new Set,xi=Sp({pen:()=>Dt("pen"),toast:Be,persist(n,e){xe={...xe,activeBrush:n,presets:e},vn()}}),Bi=()=>xn==="select"||xn==="subtract",Qt=[],vi=()=>xe?.images?.find(n=>n.mode==="trace"),Wp=dp(ec,n=>xi.color(n),Be),Qh=yp({state:()=>({doc:xe,item:Nr}),toast:Be,store(n,e){xe={...xe,environment:n},e&&vn()}}),yn=Mp({environment:Qh,imageAction:ec,state:()=>({doc:xe,selected:pt}),toast:Be,edit:Yt,activate(n){xe={...xe,...n},lr(),vn()},pick(n){Dt("select"),Fr(new Set(n))},saveGuide:Jp,useGuide:n=>{if(vi())return nu();Yt({guide:n}),Dt("pen")},hideBrush:()=>xi.hide()}),en=xp(Be,()=>{yn.close(),xi.hide()},Bd),qt=Bp({state:()=>({doc:xe,name:ki,ink:Qt,selected:pt}),save:vn,toast:Be,store(n){xe={...xe,shots:n},vn()},prepare(){yn.close(),en.hide(),xi.hide(),Pn.hidden=!0,Be("")}});for(let n of["openStage","brushes","size","alpha"])re(n).addEventListener("click",en.hide);re("reflect").onclick=()=>{let n=Hh(pt,en.mask);if(!n.length)return Be("Selection lies on the mirror plane");Yt({strokes:xe.strokes.concat(n)},new Set(n))};var zi=Fp({placement:()=>He?.placement?.(),begin:()=>!Ce&&!rt&&Bi()?He?.liquid?He.selection():pt:null,finish:n=>He?.liquid?He.transformed(n):Yt({strokes:xe.strokes.map(e=>n.get(e)||e)},new Set(n.values()))});function Io(n=pt){let e=Bi();re("selection").hidden=!e,re("guideTools").hidden=xn!=="guide",re("bend").disabled=!xe?.guide,re("surface").hidden=e,re("close").hidden=e||!xe?.guide&&!vi(),re("polarity").textContent=xn==="subtract"?"Deselect":"Select",re("select").classList.toggle("on",e),re("editor").classList.toggle("selecting",e);for(let t of["clearPick","duplicate","removePick","reflect","liquify"])re(t).disabled=!n.size;zi.show(e?n.size:0)}function Fr(n){pt=n,yn.refresh(),Cn(Qt,pt),Io()}re("liquify").onclick=()=>{if(!pt.size||He||Ce||rt)return;yn.close(),en.hide(),Be("");let n=xe.strokes.reduce((e,t)=>e+t.p.length/4,0);He=Hd({selected:pt,ink:Qt,total:n,controls:zi,exit(e,t){He=null,t&&(pt=new Set,Dt("pen")),e?Yt({strokes:xe.strokes.map(i=>e.get(i)||i)}):lr()}})};re("pickAll").onclick=()=>Fr(new Set(Qt));re("clearPick").onclick=()=>Fr(new Set);re("duplicate").onclick=()=>{if(!pt.size)return;let n=xe.strokes.filter(e=>pt.has(e)).map(e=>({...e,p:e.p.slice()}));Yt({strokes:xe.strokes.concat(n)},new Set(n)),Be(n.length+" copied in place \xB7 Drag Move to separate",2e3)};re("removePick").onclick=()=>{pt.size&&Yt({strokes:xe.strokes.filter(n=>!pt.has(n))})};function Be(n,e=2400){clearTimeout(kp),re("toast").hidden=!n,re("toast").textContent=n,e&&(kp=setTimeout(()=>Be("",0),e))}async function vn(){let n=++jh;if(re("saved").textContent="Saving\u2026",!sn)return re("saved").textContent="Session only",!1;try{return await Tp(sn,Nr,{...xe,camera:fi()}),n===jh&&(re("saved").textContent="Saved locally"),!0}catch(e){return re("saved").textContent="Save failed",Be(e.message+" Export a backup.",5e3),!1}}function lr(){if(Qt=Cr(xe),pt.size){let n=new Set(Qt);pt=new Set([...pt].filter(e=>n.has(e)))}yn.refresh(),Cn(Qt,pt),Ui(vi()?null:xe.guide),mo(xe.images),Wp(xe.images),re("surface").lastChild.textContent=vi()?"Tracing image":xe.guide?xe.guide.kind+" guide":"Add guide",re("close").hidden=!xe.guide,re("undo").disabled=!ar.length,re("redo").disabled=!Es.length,Io()}function Yt(n,e=new Set){ar.push({doc:xe,selected:pt}),ar.length>60&&ar.shift(),pt=e,Es=[],xe={...xe,...n},lr(),vn()}function Xp(n,e){if(!n.length||Ce||He)return;e.push({doc:xe,selected:pt}),yn.clear();let t=n.pop(),i=xe.shots,r=xe.environment;xe=xe.activeBrush?{...t.doc,activeBrush:xe.activeBrush,...xe.presets?{presets:xe.presets}:{}}:t.doc,i&&(xe={...xe,shots:i}),r&&(xe={...xe,environment:r}),pt=Bi()?t.selected:new Set,lr(),vn()}async function d_(n){let[e,t]=await Promise.all([sr(sn,"library",n),sr(sn,"docs",n)]);if(!e||!t)throw Error("Project unavailable. Refresh the library.");jl(e,t)}function jl(n,e){qt.resetProject(),or=Oi=null,Po(),jh++,pt=new Set,Nr=n,ki=n.name,ar=[],Es=[],yn.close(),en.reset(),xe=hd(e),xi.init(e),re("library").hidden=!0,re("editor").hidden=!1,vo(e.environment),Lr(e.camera),re("name").textContent=ki,Dt("pen"),lr(),re("saved").textContent=sn?"Saved locally":"Session only",sn&&localStorage.setItem("arcline-active",ki),Be(ki==="Cloud Racer"?"Drag to orbit \xB7 Pinch to zoom":"Draw with your pen \xB7 One finger orbits",3e3)}async function qp(){!sn||Ce||await vn()&&(yn.close(),Qt=[],xe=null,ki=null,ar=[],Es=[],pt=new Set,vo(),Cn([]),Ui(null),mo(),Wp(),Co.show())}re("backHome").onclick=qp;function Ts(n,e){let t=(typeof n=="string"?re(n):n).getBoundingClientRect();In.replaceChildren();for(let[i,r]of e){let s=document.createElement("button");s.textContent=i,s.classList.toggle("danger",i==="Delete"),s.onclick=()=>{In.hidden=!0,r()},In.append(s)}In.hidden=!1,In.style.left=Math.max(6,Math.min(innerWidth-In.offsetWidth-6,t.left))+"px",In.style.top=Math.max(4,Math.min(innerHeight-In.offsetHeight-4,t.top<innerHeight/2?t.bottom+10:t.top-In.offsetHeight-10))+"px",In.scrollTop=0}document.addEventListener("pointerdown",n=>{if(zi.busy()||Ce&&n.target!==ti){n.preventDefault(),n.stopPropagation();return}In.contains(n.target)||(In.hidden=!0)},!0);re("files").onclick=()=>Ts("files",[["Project library",qp],["\uFF0B New sketch",eu],["Export image",()=>up(xe,ki,Be)],["Export 3D model",()=>fp(xe,ki,Be)],["Export project",p_],["Import project",()=>re("backup").click()]]);function p_(){try{Yl(ki,{...xe,camera:fi()}),Be("Download requested \xB7 Check Downloads for your .arcline.json file")}catch(n){Be(n.message,5e3)}}re("backup").onchange=async n=>{let e=n.target.files[0];if(n.target.value="",!!e){if(!sn){Be("Device storage unavailable. Enable storage to import.",5e3);return}try{let{name:t,data:i}=await Dp(e),r=await qh(sn,t,i,Co.folder());jl(r,i),Be("Imported as "+r.name,3500)}catch(t){Be(t.message,5e3)}}};async function eu(){try{let n="Sketch "+new Date().toLocaleTimeString("en-GB"),e=fi();xo();let t={strokes:[],guide:Hl("Plane"),camera:fi()};Lr(e);let i=sn?await qh(sn,n,t,Co.folder()):{name:n};jl(i,t)}catch(n){Be(n.message,5e3)}}re("add").onclick=eu;re("undo").onclick=()=>He?.liquid?He.step(!1):Xp(ar,Es);re("redo").onclick=()=>He?.liquid?He.step(!0):Xp(Es,ar);var Pn=re("eraseCursor"),gi=re("eraseSize"),mi=!1;try{let n=Number(localStorage.getItem("arcline-eraser"));n>=2&&n<=160&&(gi.value=n)}catch{}function tu(n,e){Pn.style.left=n+"px",Pn.style.top=e+"px",Pn.hidden=!1}function Ql(){let n=xn==="erase";Pn.hidden=!0,Pn.style.width=Pn.style.height=gi.value+"px",Pn.classList.toggle("whole",mi),re("editor").classList.toggle("erasing",n),re("eraseTools").hidden=!n,re("eraseValue").textContent=gi.value+" px",re("erase").lastChild.textContent=n&&mi?"Vacuum":"Erase",re("eraseTip").textContent=mi?"Remove entire strokes on contact.":"Cut through the center of a stroke.";for(let e of["partial","vacuum"]){let t=e==="vacuum"===mi;re(e).classList.toggle("on",t),re(e).setAttribute("aria-pressed",String(t))}}gi.oninput=()=>{Ql(),tu(innerWidth/2,innerHeight/2);try{localStorage.setItem("arcline-eraser",gi.value)}catch{}};gi.onchange=gi.onpointerup=gi.onblur=()=>{Pn.hidden=!0};re("partial").onclick=()=>{mi=!1,Ql()};re("vacuum").onclick=()=>{mi=!0,Ql()};ti.onpointerleave=()=>{Pn.hidden=!0,He?.hide?.()};function Dt(n){if(n==="guide"&&vi())return nu();if(yn.clear(),!He){n!=="pen"&&xi.hide(),re("inject").classList.toggle("on",n==="inject"),!["select","subtract"].includes(n)&&pt.size&&Fr(new Set),xn=n;for(let e of["pen","guide","erase"])re(e).classList.toggle("on",e===n);Io(),n==="erase"?en.hide():mi=!1,Ql(),ti.style.cursor=n==="erase"?"none":"crosshair",n==="guide"?Be("Trace a profile to make a curved sheet",0):Be("")}}for(let n of["pen","erase","guide"])re(n).onclick=()=>{n==="pen"&&xn==="pen"?en.toggleCorrection():(n==="erase"&&(mi=xn==="erase"&&!mi),Dt(n))};re("select").onclick=()=>{Dt(xn==="select"?"subtract":"select"),Be(xn==="select"?"Sweep across strokes to add \xB7 Tap Select again to subtract":"Sweep across strokes to remove",1900)};function nu(){Be("Tap \xD7 beside Tracing image before making a guide.")}function iu(n){return rd(n,jn(),ue.target,Kt())}function Kl(n,e){let t=(xe.images||[]).map(i=>i.mode===e.mode&&["trace","board"].includes(e.mode)?{...i,mode:"view"}:i);t[n]=e,Yt({images:t})}function Yp(n,e){yn.close(),en.hide(),xi.hide(),Dt("pen"),Ui(null),He=sd(e,n,xe.images||[],zi,mo,iu,t=>{He=null,t?(Kl(n,t),Be(t.mode==="board"?"Drag the board handle to move \xB7 Pinch to zoom":"Trace inside the blue border \xB7 \xD7 stops tracing")):lr()})}function ec(n,e,t){if(He||Ce||!xe)return;let i=xe.images||[],r=i[e];if(n==="import"){if(i.length>=2)return Be("Two images per sketch \xB7 Remove a reference to add another");re("photoFile").click();return}if(r){if(n==="place"){Yp(e,{...r,mode:"trace",matrix:r.mode==="board"?iu(r):r.matrix});return}if(n==="preview"){r.mode==="board"?re("boardPhoto").style.opacity=t/100:mo(i.map((s,o)=>e===o?{...s,opacity:t}:s));return}if(n==="delete"){confirm("Remove "+r.name+"? Traced strokes will stay.")&&Yt({images:i.filter((s,o)=>e!==o)});return}if(n==="rename"){let s=prompt("Image name",r.name)?.trim().slice(0,80);s&&Kl(e,{...r,name:s});return}if(n==="opacity"){Kl(e,{...r,opacity:t});return}Dt("pen"),Kl(e,{...r,mode:n}),(n==="trace"||n==="board")&&yn.close()}}re("photoFile").onchange=async n=>{let e=n.target.files[0],t=Nr;if(n.target.value="",!!e)try{Be("Preparing reference\u2026",0);let i=await El(e);if(!xe||t!==Nr)return;let r=xe.images?.length||0;if(He||Ce||r>=2)return Be("Finish the current action and try importing again.");Yp(r,{...i,matrix:iu(i)})}catch(i){Be(i.message,4500)}};function Ro(n){if(!(He||Ce)){if(vi())return nu();if(n==="Bend"&&!xe.guide){Be("Add a guide before bending.");return}if(n==="Loft"&&Qt.length<2){Be("Draw at least two strokes before lofting.");return}en.hide(),yn.close(),Dt("guide"),Be("");try{He=Op(n,{...xe,strokes:Qt},zi,e=>{He=null,Dt("pen"),e?Yt({guide:e}):lr()},Be)}catch(e){Dt("pen"),lr(),Be(e.message)}}}var Zp=Cl.map(n=>[n,()=>Ro(n)]);function Jp(){let n=xe.surfaces||[];if(n.length>=12){Be("Remove a saved guide first. Each sketch holds 12.");return}Yt({surfaces:[...n,xe.guide],guide:null}),Dt("pen"),Be("Guide saved \xB7 Find it under Add guide")}function m_(){Ts("surface",xe.surfaces.map((n,e)=>[String(e+1)+" \xB7 "+n.kind,()=>{Ts("surface",[["Use "+n.kind+" guide",()=>{Yt({guide:n}),Dt("pen")}],["Remove saved guide",()=>{Yt({surfaces:xe.surfaces.filter((t,i)=>i!==e)}),Be("Removed \xB7 Undo to restore")}]])}]))}re("bend").onclick=()=>Ro("Bend");re("loft").onclick=()=>Ro("Loft");re("shapes").onclick=()=>Ts("shapes",Zp);re("surface").onclick=()=>vi()?yn.resources():Ts("surface",[["Import image",()=>ec("import")],...xe.guide?[["Save guide",Jp]]:[],...xe.surfaces?.length?[["Saved guides ("+xe.surfaces.length+")",m_]]:[],["View-facing plane",()=>g_("Plane")],["Draw a curved guide",()=>Dt("guide")],["Bend",()=>Ro("Bend")],["Loft",()=>Ro("Loft")],...Zp,["Free ink at view depth",$p]]);function g_(n){Yt({guide:Hl(n)}),Dt("pen")}function $p(){xe.guide&&Yt({guide:null}),Dt("pen"),Be("Free ink \xB7 strokes land at orbit depth")}re("close").onclick=()=>vi()?ec("view",xe.images.indexOf(vi())):$p();re("home").onclick=qt.reset;re("axis").onclick=()=>{Ch(),vn()};re("grid").onclick=Qh.grid;re("grid").classList.add("on");re("projection").onclick=()=>qt.projection();re("finger").onclick=()=>{re("finger").classList.toggle("on",$l=!$l),Be($l?"Finger ink on \xB7 Two fingers pan and zoom":"One finger orbits")};re("inject").onclick=()=>{let n=xn!=="inject";Dt(n?"inject":"pen"),n&&Be("Touch a stroke to sample its brush",0)};re("info").onclick=()=>re("intro").showModal();re("dismiss").onclick=()=>re("intro").close();function Po(){zi.cancel(),He?.abort?.(),Pn.hidden=!0,Ce=null,rt=null,Lt.clear(),He?.liquid||ui([]),xe&&!He&&(Cn(Qt,pt),Io())}function ru(n){let e=n.clientX,t=n.clientY,i=Ce;if(i.liquid){He.move(e,t);return}if(i.inject){i.source=i.inject(e,t)||i.source;return}if(i.rails){let s=i.prev||{x:e,y:t},o=Math.max(1,Math.ceil(Math.hypot(e-s.x,t-s.y)/6));for(let a=1;a<=o;a++){let c=i.rails(s.x+(e-s.x)*a/o,s.y+(t-s.y)*a/o);c&&i.hits.add(c)}i.prev={x:e,y:t};return}if(i.pick){let s=i.prev?Math.max(1,Math.ceil(Math.hypot(e-i.prev.x,t-i.prev.y)/6)):1;for(let o=1;o<=s;o++){let a=i.pick(e+((i.prev?.x??e)-e)*(1-o/s),t+((i.prev?.y??t)-t)*(1-o/s));a&&i.working.has(a)!==(i.tool==="select")&&(i.tool==="select"?i.working.add(a):i.working.delete(a),i.dirty=!0)}i.prev={x:e,y:t};return}if(i.erase){tu(e,t),i.erase.sweep(e,t)&&(i.dirty=!0);return}let r={x:e,y:t,pressure:n.pointerType==="pen"?n.pressure:0};en.correct&&(vp(i,r,s=>{Ce===i&&(Be(s==="Circle"?"Drag for radius":s==="Line"?"Move the endpoint":"Drag to bend the arc"),ou())}),i.lock)||(i.filtered=Xl(i.filtered,i.raw,r,en.smooth),i.raw=r,su(i,i.filtered))}function su(n,{x:e,y:t,pressure:i}){let r=n.tool==="guide"?po(e,t):Vl(e,t);if(!r){n.last=null;return}let s=Kt();n.last&&n.last.distanceTo(r)<s*(n.tool==="guide"?4:1.15)||((!n.last||n.tool!=="guide"&&n.last.distanceTo(r)>s*100)&&(n.part=n.tool==="guide"?{color:"#1595bf",p:[]}:Pl(xi.get(),jn().getWorldDirection(r.clone()).negate().toArray()),n.lines.push(n.part)),n.last=r,n.tool==="guide"?n.part.p.push(...r.toArray(),s*1.5):Ll(n.part,r.toArray(),s,i))}function Kp(n){let e=gp(n.path,n.lock,n.tip);if(!e)return;let t={tool:n.tool,lines:[]};for(let i of e)su(t,i);return t.lines}function jp(n){return en.mask?n.concat(Hh(n,en.mask)):n}var Kh=!1;function ou(){Kh||(Kh=!0,requestAnimationFrame(()=>{Kh=!1,v_()}))}function v_(){if(Ce){if(Ce.liquid){He.preview();return}if(Ce.pick){Ce.dirty&&(bd(Qt,Ce.working),Io(Ce.working),Ce.dirty=!1);return}if(Ce.erase)Ce.dirty&&(Cn(Ce.erase.result(Qt)),Ce.dirty=!1);else{let n=(Ce.lock?Kp(Ce):Ce.lines).filter(e=>e.p.length>=8);ui(Ce.tool==="pen"?jp(n):n)}}}function x_(){let n=Ce;if(Ce=null,n.liquid){He.finish();return}if(ui([]),clearTimeout(n.timer),n.raw&&en.smooth&&!n.lock&&su(n,n.raw),n.path&&(n.lines=Kp(n)??n.lines),n.inject){n.source?xi.sample(n.source):Be("No stroke found \xB7 Tap ink or cancel with the pipette");return}if(n.rails){He.add(n.hits);return}if(n.pick){Fr(n.working);return}if(n.erase){Pn.hidden=!0,n.erase.changed&&Yt({strokes:n.erase.result(xe.strokes)});return}if(n.tool==="guide"){let e=n.lines[0]?.p||[],t=[];for(let s=0;s<e.length;s+=4)t.push(e.slice(s,s+3));if(He?.isBend){He.trace(t);return}if(t.length<2){Be("Trace a longer profile");return}Yt({guide:Hl("Curve",t)}),Dt("pen");let i=t[0],r=t.at(-1);Rh(-105,Math.abs(i[1]-r[1])<.45?85:35),vn(),Be("Guide ready \xB7 Draw on the blue sheet");return}if(!n.lines.length){Be(vi()?"Trace inside the image border":"Outside the guide \xB7 Draw on the blue area");return}for(let{p:e,flow:t}of n.lines)e.length===4&&(e.push(e[0]+e[3]*.1,e[1],e[2],e[3]),t&&t.push(t[0]));for(let e of n.lines)e.group=xe.activeGroup;Yt({strokes:xe.strokes.concat(jp(n.lines))})}function Qp(){let[n,e]=Lt.values();return{x:(n.x+e.x)/2,y:(n.y+e.y)/2,len:Math.max(1,Math.hypot(n.x-e.x,n.y-e.y))}}var or=null,zp;function em(){let n=0,e=0;for(let t of Lt.values())n+=t.x,e+=t.y;return{x:n/Lt.size,y:e/Lt.size}}function Vp(n,e,t,i){let r=rt={x:n,y:e,id:t,tx:n,ty:e,lens:bs(),mode:qt.open()?qt.mode:"Orbit",start:i?performance.now():void 0};i&&!He&&r.mode==="Orbit"&&setTimeout(()=>{rt!==r||r.moved||Lt.size!==1||(r.held=!0,Oi=null,qt.pin(n,e))},520)}ti.oncontextmenu=n=>n.preventDefault();ti.onpointerdown=n=>{let e=n.clientX,t=n.clientY,i=n.pointerId;if(!(!Ce&&!rt&&Qh.sample(e,t))){if(qt.pause(!0),ti.setPointerCapture(i),n.pointerType==="touch"){if(Ce?.type==="pen"||performance.now()<Gp)return;if(Pn.hidden=!0,He?.hide?.(),Lt.set(i,{x:e,y:t}),Lt.size>=2){Ce?.type==="touch"&&(Ce.liquid?He.abort():(ui([]),He||Fr(pt)),Ce=null),rt?.blocked||rt?.triple?rt={blocked:!0}:Lt.size===3&&!He?rt={triple:!0,start:performance.now(),...em(),lens:bs()}:rt=Lt.size===2?{pair:Qp()}:{blocked:!0},Oi=null;return}if(!$l||He?.solid||qt.open())return Vp(e,t,i,!0)}else if(n.pointerType==="pen")(Ce||rt)&&Po(),Lt.clear();else if(n.button!==0||n.shiftKey){rt={x:e,y:t,id:i,pan:n.button===1};return}if(!Ce){if(qt.open())return Vp(e,t,i,!1);if(He?.solid){rt={x:e,y:t,id:i};return}if(He?.liquid){Ce={type:n.pointerType,id:i,liquid:!0},He.begin(e,t);return}if(Ce={type:n.pointerType,id:i,tool:!He&&n.button===5?"erase":xn,lines:[]},Ce.tool==="erase"&&(Ce.erase=Nd(Qt,+gi.value/2,mi)),Ce.tool==="pen"&&!_s(xe,xe.groups.find(r=>r.id===xe.activeGroup))){Ce=null,Be("Active group hidden \xB7 Show it in Stage before drawing");return}Ce.tool==="inject"&&(Ce.inject=_o(Qt,!0)),He?.isLoft&&(Ce.rails=_o(Qt,!0),Ce.hits=new Set),Bi()&&Ce.tool!=="erase"&&(Ce.pick=_o(Qt),Ce.working=new Set(pt)),ru(n),ou()}}};ti.onpointermove=n=>{let e=n.pointerId,t=n.clientX,i=n.clientY;if(!Ce&&!rt&&He?.liquid&&n.pointerType!=="touch"&&He.cursorAt(t,i),!qt.open()&&!Ce&&!rt&&xn==="erase"&&n.pointerType!=="touch"&&tu(t,i),Ce?.id===e){Lt.has(e)&&Lt.set(e,{x:t,y:i});let r=n.getCoalescedEvents?.();for(let s of r?.length?r:[n])ru(s);ou();return}if(Lt.has(e)){if(Lt.set(e,{x:t,y:i}),rt?.triple&&Lt.size===3){let r=rt,s=em();Math.hypot(s.x-r.x,s.y-r.y)>8&&(r.moved=!0),r.moved&&(qt.lens(r.lens*Math.exp((s.y-r.y)*.01)),qt.open()||Be(ue.focal+" mm",700));return}if(Lt.size===2&&rt?.pair){let r=rt.pair,s=Qp();yo(r.x,r.y,s.x,s.y,r.len/s.len),rt.pair=s;return}}if(rt?.id===e){let r=rt;if(r.held||r.mode==="Pivot"||!r.moved&&r.start!==void 0&&Math.hypot(t-r.tx,i-r.ty)<5)return;r.moved=!0,r.pan||r.mode==="Pan"?yo(r.x,r.y,t,i,1):r.mode==="Zoom"?yo(r.tx,r.ty,r.tx,r.ty,Math.exp((i-r.y)*.01)):r.mode==="Lens"?qt.lens(r.lens*Math.exp((i-r.ty)*.01)):Rh(t-r.x,i-r.y),r.x=t,r.y=i}};ti.onpointerup=n=>{let e=n.pointerId;if(Lt.delete(e)&&(rt?.triple||rt?.blocked)){if(!Lt.size){let t=rt,i=performance.now();rt=null,t.triple&&!t.moved&&i-t.start<350?or&&i-or.time<450&&Math.hypot(t.x-or.x,t.y-or.y)<80?(qt.projection(),or=null):or={...t,time:i}:(or=null,vn())}return}if(Ce?.id===e&&(Ce.type==="pen"&&(Gp=performance.now()+120),(Ce.pick||Ce.rails||Ce.erase||Ce.liquid)&&ru(n),Ce.lock&&(Ce.tip={x:n.clientX,y:n.clientY,pressure:Ce.tip.pressure}),x_()),rt?.id===e){let t=rt,i=performance.now();t.mode==="Pivot"?qt.pin(t.tx,t.ty):t.mode==="Orbit"&&!t.moved&&!t.held&&i-t.start<300&&(Oi&&i-Oi.time<320&&Math.hypot(t.x-Oi.x,t.y-Oi.y)<30?(Ch(),Oi=null):Oi={x:t.x,y:t.y,time:i}),!t.held&&t.mode!=="Pivot"&&vn(),rt=null}rt?.pair&&Lt.size<2&&(rt=null,vn())};ti.onlostpointercapture=ti.onpointercancel=n=>{(Ce?.id===n.pointerId||rt?.id===n.pointerId||Lt.has(n.pointerId))&&Po()};ti.onwheel=n=>{if(n.preventDefault(),!Ce&&!zi.busy()){qt.pause(),yo(n.clientX,n.clientY,n.clientX,n.clientY,Math.exp(n.deltaY*.001));let e=Nr;clearTimeout(zp),zp=setTimeout(()=>{xe&&Nr===e&&vn()},180)}};window.addEventListener("blur",Po);window.addEventListener("resize",()=>{In.hidden=!0,Po()});window.onkeydown=n=>{if(!xe||re("intro").open||re("imageExport").open||re("modelExport").open||Ce||n.target.tagName==="INPUT"&&n.target!==gi&&!He?.liquid)return;let e=n.key.toLowerCase();if(qt.open()){e==="escape"?qt.close():!re("shots").hidden&&n.target.tagName!=="SELECT"&&["arrowleft","arrowright"].includes(e)&&(n.preventDefault(),re(e==="arrowleft"?"prevShot":"nextShot").click());return}if(zi.busy()){e==="escape"&&zi.cancel();return}if(e==="escape"&&!re("stagePanel").hidden){yn.close();return}if(e==="escape"&&(!re("studio").hidden||xn==="inject")){xi.hide(),Dt("pen");return}if(He?.liquid){e==="escape"?He.cancel():(n.metaKey||n.ctrlKey)&&e==="z"?(n.preventDefault(),He.step(n.shiftKey)):e==="enter"&&!["BUTTON","SELECT"].includes(n.target.tagName)&&He.apply();return}if(He){e==="escape"?He.cancel():e==="Enter"&&n.target.tagName!=="BUTTON"&&re("doneGuide").click();return}if(e==="escape"&&!re("assistPanel").hidden){en.hide();return}if(e==="x"&&n.shiftKey&&!n.ctrlKey&&!n.metaKey){n.preventDefault(),en.toggleMirror();return}if(Bi()&&n.altKey&&n.shiftKey&&e==="d"){n.preventDefault(),en.mask&&re("reflect").click();return}if(Bi()&&e==="escape"){Fr(new Set);return}if(Bi()&&e==="a"&&(n.ctrlKey||n.metaKey)){n.preventDefault(),re("pickAll").click();return}if(Bi()&&e==="d"&&n.shiftKey){n.preventDefault(),re("duplicate").click();return}if(Bi()&&(e==="delete"||e==="backspace")){n.preventDefault(),re("removePick").click();return}if(!n.ctrlKey&&!n.metaKey&&(e==="w"||e==="v")){re("select").click();return}(n.metaKey||n.ctrlKey)&&e==="z"?(n.preventDefault(),re(n.shiftKey?"redo":"undo").click()):!n.ctrlKey&&!n.metaKey&&["p","e","g"].includes(e)&&(e==="e"?re("erase").click():Dt(e==="p"?"pen":"guide"))};xo(!0);var Hp={strokes:Np(),guide:null,camera:fi()};try{sn=await bp(Hp,()=>Be("Close other Arcline tabs to finish the library upgrade.",0)),sn.onversionchange=()=>{sn.close(),Be("Reload Arcline to update the library.",0)},Co=Up(sn,{open:d_,start:eu,toast:Be,popup:Ts}),Co.show()}catch(n){console.error(n),sn=null,jl({name:"Cloud Racer"},Hp),Be("Storage unavailable \xB7 Session only",0)}var Ao=re("offline");Ao.textContent="Offline mode unavailable. Use HTTPS in a supported browser.";"serviceWorker"in navigator&&isSecureContext&&(Ao.textContent="Preparing offline files\u2026",navigator.serviceWorker.register("./sw.js").then(async n=>{let e=n.installing;e&&e.addEventListener("statechange",()=>{e.state==="redundant"&&!n.active&&(Ao.textContent="Offline setup failed. Reopen online and try again.")}),await navigator.serviceWorker.ready,Ao.textContent="Ready offline \xB7 Sketches stay on this device. Clearing site data removes them."}).catch(()=>{Ao.textContent="Offline setup failed. Reopen online and try again."}));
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
