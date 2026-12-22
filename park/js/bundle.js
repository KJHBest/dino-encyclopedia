(()=>{var Nd=0,oh=1,Fd=2;var ls=1,Ud=2,js=3,Gi=0,je=1,Qe=2,cs=0,Qs=1,lh=2,ch=3,hh=4,Od=5;var hs=100,zd=101,Bd=102,kd=103,Hd=104,Vd=200,Gd=201,Wd=202,Xd=203,uh=204,dh=205,qd=206,Yd=207,$d=208,Zd=209,Jd=210,Kd=211,jd=212,Qd=213,tf=214,uo=0,fo=1,po=2,Fs=3,mo=4,go=5,xo=6,_o=7,$o=0,ef=1,nf=2,Hn=0,fh=1,ph=2,mh=3,aa=4,gh=5,xh=6,_h=7,$c="attached",sf="detached",vh=300,us=301,tr=302,Zo=303,Jo=304,Sn=1e3,oi=1001,Us=1002,Ye=1003,rf=1004;var oa=1005;var be=1006,Ko=1007;var ze=1008;var un=1009,yh=1010,Mh=1011,er=1012,jo=1013,Qn=1014,wn=1015,ti=1016,Qo=1017,tl=1018,ds=1020,Sh=35902,bh=35899,wh=1021,Eh=1022,dn=1023,Ei=1026,Ri=1027,nr=1028,el=1029,Wi=1030,nl=1031;var il=1033,la=33776,ca=33777,ha=33778,ua=33779,sl=35840,rl=35841,al=35842,ol=35843,ll=36196,cl=37492,hl=37496,ul=37488,dl=37489,da=37490,fl=37491,pl=37808,ml=37809,gl=37810,xl=37811,_l=37812,vl=37813,yl=37814,Ml=37815,Sl=37816,bl=37817,wl=37818,El=37819,Tl=37820,Al=37821,Rl=36492,Cl=36494,Pl=36495,Il=36283,Ll=36284,fa=36285,Dl=36286;var Cr=2300,vo=2301,lo=2302,Zc=2303,Jc=2400,Kc=2401,jc=2402;var af=3200;var pa=0,of=1,Un="",Be="srgb",Pr="srgb-linear",Ir="linear",ve="srgb";var co=7680;var lf=519,cf=512,hf=513,uf=514,Th=515,df=516,ff=517,Ah=518,Rh=519,Ch=35044,ei=35048;var Ph="300 es",Bn=2e3,Os=2001;function _m(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function vm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pf(){let i=zs("canvas");return i.style.display="block",i}var Ju={},Bs=null;function Lr(...i){let t="THREE."+i.shift();Bs?Bs("log",t,...i):console.log(t,...i)}function mf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=mf(i);let t="THREE."+i.shift();if(Bs)Bs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=mf(i);let t="THREE."+i.shift();if(Bs)Bs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Tr(...i){let t=i.join(" ");t in Ju||(Ju[t]=!0,qt(...i))}function gf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var xf={[uo]:uo,[po]:xo,[mo]:mo,[Fs]:go,[fo]:fo,[xo]:po,[_o]:_o,[go]:Fs},li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mc=Math.PI/180,yo=180/Math.PI;function Ci(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function ym(i,t){return(i%t+t)%t}function Sc(i,t,e){return(1-e)*i+e*t}function _f(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Nl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vf(i,t){if(t.constructor===Float32Array)return i;let e=Nl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function yf(i,t){if(t.constructor===Float32Array)return i;let e=Nl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Uh=class Uh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uh.prototype.isVector2=!0;var ht=Uh,$e=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(u!==v||l!==d||c!==f||h!==m){let p=l*d+c*f+h*m+u*v;p<0&&(d=-d,f=-f,m=-m,v=-v,p=-p);let g=1-o;if(p<.9995){let y=Math.acos(p),w=Math.sin(y);g=Math.sin(g*y)/w,o=Math.sin(o*y)/w,l=l*g+d*o,c=c*g+f*o,h=h*g+m*o,u=u*g+v*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+m*o,u=u*g+v*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-o*f,t[e+2]=c*m+h*f+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Oh=class Oh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ku.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ku.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bc.copy(this).projectOnVector(t),this.sub(bc)}reflect(t){return this.sub(bc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Oh.prototype.isVector3=!0;var L=Oh,bc=new L,Ku=new $e,zh=class zh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],v=s[0],p=s[3],g=s[6],y=s[1],w=s[4],_=s[7],T=s[2],E=s[5],x=s[8];return r[0]=a*v+o*y+l*T,r[3]=a*p+o*w+l*E,r[6]=a*g+o*_+l*x,r[1]=c*v+h*y+u*T,r[4]=c*p+h*w+u*E,r[7]=c*g+h*_+u*x,r[2]=d*v+f*y+m*T,r[5]=d*p+f*w+m*E,r[8]=d*g+f*_+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Tr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wc.makeScale(t,e)),this}rotate(t){return Tr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wc.makeRotation(-t)),this}translate(t,e){return Tr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};zh.prototype.isMatrix3=!0;var Qt=zh,wc=new Qt,ju=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qu=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mm(){let i={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Un?Ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pr]:{primaries:t,whitePoint:n,transfer:Ir,toXYZ:ju,fromXYZ:Qu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:ju,fromXYZ:Qu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),i}var de=Mm();function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ys,Mo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ys===void 0&&(ys=zs("canvas")),ys.width=t.width,ys.height=t.height;let s=ys.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ys}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=wi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wi(e[n]/255)*255):e[n]=wi(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sm=0,ks=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Ci(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ec(s[a].image)):r.push(Ec(s[a]))}else r=Ec(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ec(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var bm=0,Tc=new L,Ze=class i extends li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=oi,s=oi,r=be,a=ze,o=dn,l=un,c=i.DEFAULT_ANISOTROPY,h=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Ci(),this.name="",this.source=new ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tc).x}get height(){return this.source.getSize(Tc).y}get depth(){return this.source.getSize(Tc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sn:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case Us:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sn:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case Us:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=vh;Ze.DEFAULT_ANISOTROPY=1;var Bh=class Bh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,_=(f+1)/2,T=(g+1)/2,E=(h+d)/4,x=(u+v)/4,S=(m+p)/4;return w>_&&w>T?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=E/n,r=x/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-m)*(p-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bh.prototype.isVector4=!0;var xe=Bh,So=class extends li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:be,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ze({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ks(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends So{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ns=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bo=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Yo=class Yo{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,m,v,p)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,m,v,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),a=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,v=c*u;e[0]=d+v*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,f=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wm,t,Em)}lookAt(t,e,n){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),Di.crossVectors(n,In),Di.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Di.crossVectors(n,In)),Di.normalize(),Oa.crossVectors(In,Di),s[0]=Di.x,s[4]=Oa.x,s[8]=In.x,s[1]=Di.y,s[5]=Oa.y,s[9]=In.y,s[2]=Di.z,s[6]=Oa.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],v=n[6],p=n[10],g=n[14],y=n[3],w=n[7],_=n[11],T=n[15],E=s[0],x=s[4],S=s[8],I=s[12],A=s[1],P=s[5],N=s[9],F=s[13],R=s[2],U=s[6],k=s[10],B=s[14],K=s[3],H=s[7],Y=s[11],j=s[15];return r[0]=a*E+o*A+l*R+c*K,r[4]=a*x+o*P+l*U+c*H,r[8]=a*S+o*N+l*k+c*Y,r[12]=a*I+o*F+l*B+c*j,r[1]=h*E+u*A+d*R+f*K,r[5]=h*x+u*P+d*U+f*H,r[9]=h*S+u*N+d*k+f*Y,r[13]=h*I+u*F+d*B+f*j,r[2]=m*E+v*A+p*R+g*K,r[6]=m*x+v*P+p*U+g*H,r[10]=m*S+v*N+p*k+g*Y,r[14]=m*I+v*F+p*B+g*j,r[3]=y*E+w*A+_*R+T*K,r[7]=y*x+w*P+_*U+T*H,r[11]=y*S+w*N+_*k+T*Y,r[15]=y*I+w*F+_*B+T*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],v=t[7],p=t[11],g=t[15],y=l*f-c*d,w=o*f-c*u,_=o*d-l*u,T=a*f-c*h,E=a*d-l*h,x=a*u-o*h;return e*(v*y-p*w+g*_)-n*(m*y-p*T+g*E)+s*(m*w-v*T+g*x)-r*(m*_-v*E+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],v=t[13],p=t[14],g=t[15],y=e*o-n*a,w=e*l-s*a,_=e*c-r*a,T=n*l-s*o,E=n*c-r*o,x=s*c-r*l,S=h*v-u*m,I=h*p-d*m,A=h*g-f*m,P=u*p-d*v,N=u*g-f*v,F=d*g-f*p,R=y*F-w*N+_*P+T*A-E*I+x*S;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/R;return t[0]=(o*F-l*N+c*P)*U,t[1]=(s*N-n*F-r*P)*U,t[2]=(v*x-p*E+g*T)*U,t[3]=(d*E-u*x-f*T)*U,t[4]=(l*A-a*F-c*I)*U,t[5]=(e*F-s*A+r*I)*U,t[6]=(p*_-m*x-g*w)*U,t[7]=(h*x-d*_+f*w)*U,t[8]=(a*N-o*A+c*S)*U,t[9]=(n*A-e*N-r*S)*U,t[10]=(m*E-v*_+g*y)*U,t[11]=(u*_-h*E-f*y)*U,t[12]=(o*I-a*P-l*S)*U,t[13]=(e*P-n*I+s*S)*U,t[14]=(v*w-m*T-p*y)*U,t[15]=(h*T-u*w+d*y)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,v=a*h,p=a*u,g=o*u,y=l*c,w=l*h,_=l*u,T=n.x,E=n.y,x=n.z;return s[0]=(1-(v+g))*T,s[1]=(f+_)*T,s[2]=(m-w)*T,s[3]=0,s[4]=(f-_)*E,s[5]=(1-(d+g))*E,s[6]=(p+y)*E,s[7]=0,s[8]=(m+w)*x,s[9]=(p-y)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ms.set(s[0],s[1],s[2]).length(),o=Ms.set(s[4],s[5],s[6]).length(),l=Ms.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qn.copy(this);let c=1/a,h=1/o,u=1/l;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,e.setFromRotationMatrix(qn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Bn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===Bn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Os)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Bn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===Bn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Os)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Yo.prototype.isMatrix4=!0;var Jt=Yo,Ms=new L,qn=new Jt,wm=new L(0,0,0),Em=new L(1,1,1),Di=new L,Oa=new L,In=new L,td=new Jt,ed=new $e,kn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return td.makeRotationFromQuaternion(t),this.setFromRotationMatrix(td,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ed.setFromEuler(this),this.setFromQuaternion(ed,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Tm=0,nd=new L,Ss=new $e,vi=new Jt,za=new L,yr=new L,Am=new L,Rm=new $e,id=new L(1,0,0),sd=new L(0,1,0),rd=new L(0,0,1),ad={type:"added"},Cm={type:"removed"},bs={type:"childadded",child:null},Ac={type:"childremoved",child:null},Je=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new kn,n=new $e,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Qt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.premultiply(Ss),this}rotateX(t){return this.rotateOnAxis(id,t)}rotateY(t){return this.rotateOnAxis(sd,t)}rotateZ(t){return this.rotateOnAxis(rd,t)}translateOnAxis(t,e){return nd.copy(t).applyQuaternion(this.quaternion),this.position.add(nd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(id,t)}translateY(t){return this.translateOnAxis(sd,t)}translateZ(t){return this.translateOnAxis(rd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?za.copy(t):za.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(yr,za,this.up):vi.lookAt(za,yr,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(vi),this.quaternion.premultiply(Ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ad),bs.child=t,this.dispatchEvent(bs),bs.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cm),Ac.child=t,this.dispatchEvent(Ac),Ac.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ad),bs.child=t,this.dispatchEvent(bs),bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,t,Am),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,Rm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Je.DEFAULT_UP=new L(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ce=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pm={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,n),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},Ba={h:0,s:0,l:0};function Rc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=ym(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Rc(a,r,t+1/3),this.g=Rc(a,r,t),this.b=Rc(a,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let n=Mf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}copyLinearToSRGB(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return de.workingToColorSpace(hn.copy(this),t),Math.round(ae(hn.r*255,0,255))*65536+Math.round(ae(hn.g*255,0,255))*256+Math.round(ae(hn.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(hn.copy(this),e);let n=hn.r,s=hn.g,r=hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=Be){de.workingToColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,s=hn.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(Ba);let n=Sc(Ni.h,Ba.h,e),s=Sc(Ni.s,Ba.s,e),r=Sc(Ni.l,Ba.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new te;te.NAMES=Mf;var Vs=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new te(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ti=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yn=new L,yi=new L,Cc=new L,Mi=new L,ws=new L,Es=new L,od=new L,Pc=new L,Ic=new L,Lc=new L,Dc=new xe,Nc=new xe,Fc=new xe,zi=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Yn.subVectors(t,e),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Yn.subVectors(s,e),yi.subVectors(n,e),Cc.subVectors(t,e);let a=Yn.dot(Yn),o=Yn.dot(yi),l=Yn.dot(Cc),c=yi.dot(yi),h=yi.dot(Cc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(a,Mi.y),l.addScaledVector(o,Mi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Dc.setScalar(0),Nc.setScalar(0),Fc.setScalar(0),Dc.fromBufferAttribute(t,e),Nc.fromBufferAttribute(t,n),Fc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Dc,r.x),a.addScaledVector(Nc,r.y),a.addScaledVector(Fc,r.z),a}static isFrontFacing(t,e,n,s){return Yn.subVectors(n,e),yi.subVectors(t,e),Yn.cross(yi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Yn.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ws.subVectors(s,n),Es.subVectors(r,n),Pc.subVectors(t,n);let l=ws.dot(Pc),c=Es.dot(Pc);if(l<=0&&c<=0)return e.copy(n);Ic.subVectors(t,s);let h=ws.dot(Ic),u=Es.dot(Ic);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ws,a);Lc.subVectors(t,r);let f=ws.dot(Lc),m=Es.dot(Lc);if(m>=0&&f<=m)return e.copy(r);let v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Es,o);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return od.subVectors(r,s),o=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(od,o);let g=1/(p+v+d);return a=v*g,o=d*g,e.copy(n).addScaledVector(ws,a).addScaledVector(Es,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Dn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,$n):$n.fromBufferAttribute(r,a),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ka.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ka.copy(n.boundingBox)),ka.applyMatrix4(t.matrixWorld),this.union(ka)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Mr),Ha.subVectors(this.max,Mr),Ts.subVectors(t.a,Mr),As.subVectors(t.b,Mr),Rs.subVectors(t.c,Mr),Fi.subVectors(As,Ts),Ui.subVectors(Rs,As),Ki.subVectors(Ts,Rs);let e=[0,-Fi.z,Fi.y,0,-Ui.z,Ui.y,0,-Ki.z,Ki.y,Fi.z,0,-Fi.x,Ui.z,0,-Ui.x,Ki.z,0,-Ki.x,-Fi.y,Fi.x,0,-Ui.y,Ui.x,0,-Ki.y,Ki.x,0];return!Uc(e,Ts,As,Rs,Ha)||(e=[1,0,0,0,1,0,0,0,1],!Uc(e,Ts,As,Rs,Ha))?!1:(Va.crossVectors(Fi,Ui),e=[Va.x,Va.y,Va.z],Uc(e,Ts,As,Rs,Ha))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Si=[new L,new L,new L,new L,new L,new L,new L,new L],$n=new L,ka=new Dn,Ts=new L,As=new L,Rs=new L,Fi=new L,Ui=new L,Ki=new L,Mr=new L,Ha=new L,Va=new L,ji=new L;function Uc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ji.fromArray(i,r);let o=s.x*Math.abs(ji.x)+s.y*Math.abs(ji.y)+s.z*Math.abs(ji.z),l=t.dot(ji),c=e.dot(ji),h=n.dot(ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Oe=new L,Ga=new ht,Im=0,Pe=class extends li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Im++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ch,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=t!==void 0?Nl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ga.fromBufferAttribute(this,e),Ga.applyMatrix3(t),this.setXY(e,Ga.x,Ga.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yf(t,this.array)}};var Nr=class extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fr=class extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Lm=new Dn,Sr=new L,Oc=new L,Jn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Lm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sr.subVectors(t,this.center);let e=Sr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Sr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sr.copy(t.center).add(Oc)),this.expandByPoint(Sr.copy(t.center).sub(Oc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Dm=0,zn=new Jt,zc=new Je,Cs=new L,Ln=new Dn,br=new Dn,qe=new L,Ie=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_m(t)?Fr:Nr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,n){return zn.makeTranslation(t,e,n),this.applyMatrix4(zn),this}scale(t,e,n){return zn.makeScale(t,e,n),this.applyMatrix4(zn),this}lookAt(t){return zc.lookAt(t),zc.updateMatrix(),this.applyMatrix4(zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];br.setFromBufferAttribute(o),this.morphTargetsRelative?(qe.addVectors(Ln.min,br.min),Ln.expandByPoint(qe),qe.addVectors(Ln.max,br.max),Ln.expandByPoint(qe)):(Ln.expandByPoint(br.min),Ln.expandByPoint(br.max))}Ln.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qe.fromBufferAttribute(o,c),l&&(Cs.fromBufferAttribute(t,c),qe.add(Cs)),s=Math.max(s,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new L,l[I]=new L;let h=new L,u=new L,d=new L,f=new ht,m=new ht,v=new ht,p=new L,g=new L;function y(I,A,P){c[I]=c[A]=c[P]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,P),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,A),v.fromBufferAttribute(r,P),u.sub(h),d.sub(h),m.sub(f),v.sub(f);let N=1/(m.x*v.y-v.x*m.y);isFinite(N)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(N),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(N),o[I].add(p),o[A].add(p),o[P].add(p),l[I].add(g),l[A].add(g),l[P].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,A=w.length;I<A;++I){let P=w[I],N=P.start,F=P.count;for(let R=N,U=N+F;R<U;R+=3)y(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let _=new L,T=new L,E=new L,x=new L;function S(I){E.fromBufferAttribute(s,I),x.copy(E);let A=o[I];_.copy(A),_.sub(E.multiplyScalar(E.dot(A))).normalize(),T.crossVectors(x,A);let N=T.dot(l[I])<0?-1:1;a.setXYZW(I,_.x,_.y,_.z,N)}for(let I=0,A=n.count;I<A;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new Pe(d,h,u)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},wo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ch,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ld(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ld(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ld(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ci()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var gn=new L,Gs=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Nl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Lr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Lr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yf(t,this.data.array)}},Bc=new L,Nm=new L,Fm=new Qt,Zn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Bc.subVectors(n,e).cross(Nm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Bc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Fm.getNormalMatrix(t),s=this.coplanarPoint(Bc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Um=0,ci=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=Qs,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uh,this.blendDst=dh,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=co,this.stencilZFail=co,this.stencilZPass=co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ht().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var bi=new L,kc=new L,Wa=new L,Xa=new L,Ws=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){kc.copy(t).add(e).multiplyScalar(.5),Wa.copy(e).sub(t).normalize(),Xa.copy(this.origin).sub(kc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Wa),o=Xa.dot(this.direction),l=-Xa.dot(Wa),c=Xa.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(kc).addScaledVector(Wa,d),f}intersectSphere(t,e){if(t.radius<0)return null;bi.subVectors(t.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,m=e.x-a.x,v=e.y-a.y,p=e.z-a.z,g=n.x-a.x,y=n.y-a.y,w=n.z-a.z,_=Math.abs(l),T=Math.abs(c),E=Math.abs(h),x,S,I,A,P,N,F,R,U,k,B,K;if(_>=T&&_>=E?(I=l,N=u,U=m,K=g,l>=0?(x=c,S=h,A=d,P=f,F=v,R=p,k=y,B=w):(x=h,S=c,A=f,P=d,F=p,R=v,k=w,B=y)):T>=E?(I=c,N=d,U=v,K=y,c>=0?(x=h,S=l,A=f,P=u,F=p,R=m,k=w,B=g):(x=l,S=h,A=u,P=f,F=m,R=p,k=g,B=w)):(I=h,N=f,U=p,K=w,h>=0?(x=l,S=c,A=u,P=d,F=m,R=v,k=g,B=y):(x=c,S=l,A=d,P=u,F=v,R=m,k=y,B=g)),I===0)return null;let H=x/I,Y=S/I,j=1/I,nt=A-H*N,wt=P-Y*N,q=F-H*U,ut=R-Y*U,Pt=k-H*K,kt=B-Y*K,gt=Pt*ut-kt*q,Vt=nt*kt-wt*Pt,Mt=q*wt-ut*nt;if(s){if(gt<0||Vt<0||Mt<0)return null}else if((gt<0||Vt<0||Mt<0)&&(gt>0||Vt>0||Mt>0))return null;let xt=gt+Vt+Mt;if(xt===0)return null;let It=j*(gt*N+Vt*U+Mt*K);return(xt>0?It<0:It>0)?null:this.at(It/xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bi=class extends ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=$o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},cd=new Jt,Qi=new Ws,qa=new Jn,hd=new L,Ya=new L,$a=new L,Za=new L,Hc=new L,Ja=new L,ud=new L,Ka=new L,fe=class extends Je{constructor(t=new Ie,e=new Bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ja.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Hc.fromBufferAttribute(u,t),a?Ja.addScaledVector(Hc,h):Ja.addScaledVector(Hc.sub(e),h))}e.add(Ja)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(r),Qi.copy(t.ray).recast(t.near),!(qa.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(qa,hd)===null||Qi.origin.distanceToSquared(hd)>(t.far-t.near)**2))&&(cd.copy(r).invert(),Qi.copy(t.ray).applyMatrix4(cd),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let p=d[m],g=a[p.materialIndex],y=Math.max(p.start,f.start),w=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let _=y,T=w;_<T;_+=3){let E=o.getX(_),x=o.getX(_+1),S=o.getX(_+2);s=ja(this,g,t,n,c,h,u,E,x,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){let y=o.getX(p),w=o.getX(p+1),_=o.getX(p+2);s=ja(this,a,t,n,c,h,u,y,w,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let p=d[m],g=a[p.materialIndex],y=Math.max(p.start,f.start),w=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=y,T=w;_<T;_+=3){let E=_,x=_+1,S=_+2;s=ja(this,g,t,n,c,h,u,E,x,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){let y=p,w=p+1,_=p+2;s=ja(this,a,t,n,c,h,u,y,w,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Om(i,t,e,n,s,r,a,o){let l;if(t.side===je?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Gi,o),l===null)return null;Ka.copy(o),Ka.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ka);return c<e.near||c>e.far?null:{distance:c,point:Ka.clone(),object:i}}function ja(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ya),i.getVertexPosition(l,$a),i.getVertexPosition(c,Za);let h=Om(i,t,e,n,Ya,$a,Za,ud);if(h){let u=new L;zi.getBarycoord(ud,Ya,$a,Za,u),s&&(h.uv=zi.getInterpolatedAttribute(s,o,l,c,u,new ht)),r&&(h.uv1=zi.getInterpolatedAttribute(r,o,l,c,u,new ht)),a&&(h.normal=zi.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};zi.getNormal(Ya,$a,Za,d.normal),h.face=d,h.barycoord=u}return h}var wr=new xe,dd=new xe,fd=new xe,zm=new xe,pd=new Jt,Qa=new L,Vc=new Jn,md=new Jt,Gc=new Ws,Ur=class extends fe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$c,this.bindMatrix=new Jt,this.bindMatrixInverse=new Jt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qa),this.boundingBox.expandByPoint(Qa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qa),this.boundingSphere.expandByPoint(Qa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vc.copy(this.boundingSphere),Vc.applyMatrix4(s),t.ray.intersectsSphere(Vc)!==!1&&(md.copy(s).invert(),Gc.copy(t.ray).applyMatrix4(md),!(this.boundingBox!==null&&Gc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Gc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new xe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===$c?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===sf?this.bindMatrixInverse.copy(this.bindMatrix).invert():qt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;dd.fromBufferAttribute(s.attributes.skinIndex,t),fd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(wr.copy(e),e.set(0,0,0,0)):(wr.set(e.x,e.y,e.z,1),e.set(0,0,0)),wr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=fd.getComponent(r);if(a!==0){let o=dd.getComponent(r);pd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(zm.copy(wr).applyMatrix4(pd),a)}}return e.isVector4&&(e.w=wr.w),e.applyMatrix4(this.bindMatrixInverse)}},Xs=class extends Je{constructor(){super(),this.isBone=!0,this.type="Bone"}},vn=class extends Ze{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ye,h=Ye,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gd=new Jt,Bm=new Jt,Or=class i{constructor(t=[],e=[]){this.uuid=Ci(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){qt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Jt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Jt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Bm;gd.multiplyMatrices(o,e[r]),gd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new vn(e,t,t,dn,wn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(qt("Skeleton: No bone found with UUID:",r),a=new Xs),this.bones.push(a),this.boneInverses.push(new Jt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},hi=class extends Pe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var ts=new Jn,km=new ht(.5,.5),to=new L,bn=class{constructor(t=new Zn,e=new Zn,n=new Zn,s=new Zn,r=new Zn,a=new Zn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],v=r[9],p=r[10],g=r[11],y=r[12],w=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-a,f-h,g-m,T-y).normalize(),s[1].setComponents(c+a,f+h,g+m,T+y).normalize(),s[2].setComponents(c+o,f+u,g+v,T+w).normalize(),s[3].setComponents(c-o,f-u,g-v,T-w).normalize(),n)s[4].setComponents(l,d,p,_).normalize(),s[5].setComponents(c-l,f-d,g-p,T-_).normalize();else if(s[4].setComponents(c-l,f-d,g-p,T-_).normalize(),e===Bn)s[5].setComponents(c+l,f+d,g+p,T+_).normalize();else if(e===Os)s[5].setComponents(l,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){ts.center.set(0,0,0);let e=km.distanceTo(t.center);return ts.radius=.7071067811865476+e,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(to.x=s.normal.x>0?t.max.x:t.min.x,to.y=s.normal.y>0?t.max.y:t.min.y,to.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(to)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xd=new Jt,Eo=class i{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];xd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new bn),n[s].setFromProjectionMatrix(xd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new bn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var To=class extends ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_d=new Jt,Qc=new Ws,eo=new Jn,no=new L,zr=class extends Je{constructor(t=new Ie,e=new To){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(s),eo.radius+=r,t.ray.intersectsSphere(eo)===!1)return;_d.copy(s).invert(),Qc.copy(t.ray).applyMatrix4(_d);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,v=f;m<v;m++){let p=c.getX(m);no.fromBufferAttribute(u,p),vd(no,p,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,v=f;m<v;m++)no.fromBufferAttribute(u,m),vd(no,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function vd(i,t,e,n,s,r,a){let o=Qc.distanceSqToPoint(i);if(o<e){let l=new L;Qc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Br=class extends Ze{constructor(t=[],e=us,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},is=class extends Ze{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ai=class extends Ze{constructor(t,e,n=Qn,s,r,a,o=Ye,l=Ye,c,h=Ei,u=1){if(h!==Ei&&h!==Ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ks(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},kr=class extends Ai{constructor(t,e=Qn,n=us,s,r,a=Ye,o=Ye,l,c=Ei){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Hr=class extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ui=class i extends Ie{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function m(v,p,g,y,w,_,T,E,x,S,I){let A=_/x,P=T/S,N=_/2,F=T/2,R=E/2,U=x+1,k=S+1,B=0,K=0,H=new L;for(let Y=0;Y<k;Y++){let j=Y*P-F;for(let nt=0;nt<U;nt++){let wt=nt*A-N;H[v]=wt*y,H[p]=j*w,H[g]=R,c.push(H.x,H.y,H.z),H[v]=0,H[p]=0,H[g]=E>0?1:-1,h.push(H.x,H.y,H.z),u.push(nt/x),u.push(1-Y/S),B+=1}}for(let Y=0;Y<S;Y++)for(let j=0;j<x;j++){let nt=d+j+U*Y,wt=d+j+U*(Y+1),q=d+(j+1)+U*(Y+1),ut=d+(j+1)+U*Y;l.push(nt,wt,ut),l.push(wt,q,ut),K+=6}o.addGroup(f,K,I),f+=K,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Vr=class i extends Ie{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new ht;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(o,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ss=class i extends Ie{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,v=[],p=n/2,g=0;y(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(f,2));function y(){let _=new L,T=new L,E=0,x=(e-t)/n;for(let S=0;S<=r;S++){let I=[],A=S/r,P=A*(e-t)+t;for(let N=0;N<=s;N++){let F=N/s,R=F*l+o,U=Math.sin(R),k=Math.cos(R);T.x=P*U,T.y=-A*n+p,T.z=P*k,u.push(T.x,T.y,T.z),_.set(U,x,k).normalize(),d.push(_.x,_.y,_.z),f.push(F,1-A),I.push(m++)}v.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let A=v[I][S],P=v[I+1][S],N=v[I+1][S+1],F=v[I][S+1];(t>0||I!==0)&&(h.push(A,P,F),E+=3),(e>0||I!==r-1)&&(h.push(P,N,F),E+=3)}c.addGroup(g,E,0),g+=E}function w(_){let T=m,E=new ht,x=new L,S=0,I=_===!0?t:e,A=_===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,p*A,0),d.push(0,A,0),f.push(.5,.5),m++;let P=m;for(let N=0;N<=s;N++){let R=N/s*l+o,U=Math.cos(R),k=Math.sin(R);x.x=I*k,x.y=p*A,x.z=I*U,u.push(x.x,x.y,x.z),d.push(0,A,0),E.x=U*.5+.5,E.y=k*.5*A+.5,f.push(E.x,E.y),m++}for(let N=0;N<s;N++){let F=T+N,R=P+N;_===!0?h.push(R,R+1,F):h.push(R+1,R,F),S+=3}c.addGroup(g,S,_===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ht:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new Jt;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ae(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ae(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},qs=class extends Nn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ht){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ao=class extends qs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ih(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var yd=new L,Md=new L,Wc=new Ih,Xc=new Ih,qc=new Ih,Ro=class extends Nn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Md.subVectors(s[0],s[1]).add(s[0]),c=Md);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(yd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=yd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),Wc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,v,p),Xc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,v,p),qc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,v,p)}else this.curveType==="catmullrom"&&(Wc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Xc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),qc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Wc.calc(l),Xc.calc(l),qc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Sd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Hm(i,t){let e=1-i;return e*e*t}function Vm(i,t){return 2*(1-i)*i*t}function Gm(i,t){return i*i*t}function Ar(i,t,e,n){return Hm(i,t)+Vm(i,e)+Gm(i,n)}function Wm(i,t){let e=1-i;return e*e*e*t}function Xm(i,t){let e=1-i;return 3*e*e*i*t}function qm(i,t){return 3*(1-i)*i*i*t}function Ym(i,t){return i*i*i*t}function Rr(i,t,e,n,s){return Wm(i,t)+Xm(i,e)+qm(i,n)+Ym(i,s)}var Gr=class extends Nn{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Rr(t,s.x,r.x,a.x,o.x),Rr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Co=class extends Nn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Rr(t,s.x,r.x,a.x,o.x),Rr(t,s.y,r.y,a.y,o.y),Rr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wr=class extends Nn{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Po=class extends Nn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xr=class extends Nn{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ar(t,s.x,r.x,a.x),Ar(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Io=class extends Nn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ar(t,s.x,r.x,a.x),Ar(t,s.y,r.y,a.y),Ar(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qr=class extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Sd(o,l.x,c.x,h.x,u.x),Sd(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this}},th=Object.freeze({__proto__:null,ArcCurve:Ao,CatmullRomCurve3:Ro,CubicBezierCurve:Gr,CubicBezierCurve3:Co,EllipseCurve:qs,LineCurve:Wr,LineCurve3:Po,QuadraticBezierCurve:Xr,QuadraticBezierCurve3:Io,SplineCurve:qr}),Lo=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new th[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new th[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Yr=class extends Lo{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Wr(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Xr(this.currentPoint.clone(),new ht(t,e),new ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Gr(this.currentPoint.clone(),new ht(t,e),new ht(n,s),new ht(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new qr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new qs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ys=class extends Yr{constructor(t){super(t),this.uuid=Ci(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Yr().fromJSON(s))}return this}};function $m(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Sf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Qm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=i[d],m=i[d+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return $r(r,a,e,o,l,c,0),a}function Sf(i,t,e,n,s){let r;if(s===h0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=bd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=bd(a/n|0,i[a],i[a+1],r);return r&&$s(r,r.next)&&(Jr(r),r=r.next),r}function rs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&($s(e,e.next)||Re(e.prev,e,e.next)===0)){if(Jr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function $r(i,t,e,n,s,r,a){if(!i)return;!a&&r&&s0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Jm(i,n,s,r):Zm(i)){t.push(l.i,i.i,c.i),Jr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Km(rs(i),t),$r(i,t,e,n,s,r,2)):a===2&&jm(i,t,e,n,s,r):$r(rs(i),t,e,n,s,r,1);break}}}function Zm(i){let t=i.prev,e=i,n=i.next;if(Re(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Er(s,o,r,l,a,c,m.x,m.y)&&Re(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Jm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Re(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),m=Math.min(h,u,d),v=Math.max(o,l,c),p=Math.max(h,u,d),g=eh(f,m,t,e,n),y=eh(v,p,t,e,n),w=i.prevZ,_=i.nextZ;for(;w&&w.z>=g&&_&&_.z<=y;){if(w.x>=f&&w.x<=v&&w.y>=m&&w.y<=p&&w!==s&&w!==a&&Er(o,h,l,u,c,d,w.x,w.y)&&Re(w.prev,w,w.next)>=0||(w=w.prevZ,_.x>=f&&_.x<=v&&_.y>=m&&_.y<=p&&_!==s&&_!==a&&Er(o,h,l,u,c,d,_.x,_.y)&&Re(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;w&&w.z>=g;){if(w.x>=f&&w.x<=v&&w.y>=m&&w.y<=p&&w!==s&&w!==a&&Er(o,h,l,u,c,d,w.x,w.y)&&Re(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=m&&_.y<=p&&_!==s&&_!==a&&Er(o,h,l,u,c,d,_.x,_.y)&&Re(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Km(i,t){let e=i;do{let n=e.prev,s=e.next.next;!$s(n,s)&&wf(n,e,e.next,s)&&Zr(n,s)&&Zr(s,n)&&(t.push(n.i,e.i,s.i),Jr(e),Jr(e.next),e=i=s),e=e.next}while(e!==i);return rs(e)}function jm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&o0(a,o)){let l=Ef(a,o);a=rs(a,a.next),l=rs(l,l.next),$r(a,t,e,n,s,r,0),$r(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Qm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Sf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(a0(c))}s.sort(t0);for(let r=0;r<s.length;r++)e=e0(s[r],e);return e}function t0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function e0(i,t){let e=n0(i,t);if(!e)return t;let n=Ef(e,i);return rs(n,n.next),rs(e,e.next)}function n0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if($s(i,e))return e;do{if($s(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&bf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Zr(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&i0(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function i0(i,t){return Re(i.prev,i,t.prev)<0&&Re(t.next,i,i.next)<0}function s0(i,t,e,n){let s=i;do s.z===0&&(s.z=eh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,r0(s)}function r0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function eh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function a0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function bf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Er(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&bf(i,t,e,n,s,r,a,o)}function o0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!l0(i,t)&&(Zr(i,t)&&Zr(t,i)&&c0(i,t)&&(Re(i.prev,i,t.prev)||Re(i,t.prev,t))||$s(i,t)&&Re(i.prev,i,i.next)>0&&Re(t.prev,t,t.next)>0)}function Re(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function $s(i,t){return i.x===t.x&&i.y===t.y}function wf(i,t,e,n){let s=so(Re(i,t,e)),r=so(Re(i,t,n)),a=so(Re(e,n,i)),o=so(Re(e,n,t));return!!(s!==r&&a!==o||s===0&&io(i,e,t)||r===0&&io(i,n,t)||a===0&&io(e,i,n)||o===0&&io(e,t,n))}function io(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function so(i){return i>0?1:i<0?-1:0}function l0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&wf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Zr(i,t){return Re(i.prev,i,i.next)<0?Re(i,t,i.next)>=0&&Re(i,i.prev,t)>=0:Re(i,t,i.prev)<0||Re(i,i.next,t)<0}function c0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ef(i,t){let e=nh(i.i,i.x,i.y),n=nh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function bd(i,t,e,n){let s=nh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function nh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function h0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ih=class{static triangulate(t,e,n=2){return $m(t,e,n)}},es=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];wd(t),Ed(n,t);let a=t.length;e.forEach(wd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Ed(n,e[l]);let o=ih.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function wd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ed(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Kr=class i extends Ie{constructor(t=new Ys([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ce(s,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:u0,w,_=!1,T,E,x,S;if(g){w=g.getSpacedPoints(h),_=!0,d=!1;let Z=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,Z),E=new L,x=new L,S=new L}d||(p=0,f=0,m=0,v=0);let I=o.extractPoints(c),A=I.shape,P=I.holes;if(!es.isClockWise(A)){A=A.reverse();for(let Z=0,at=P.length;Z<at;Z++){let it=P[Z];es.isClockWise(it)&&(P[Z]=it.reverse())}}function F(Z){let it=10000000000000001e-36,dt=Z[0];for(let st=1;st<=Z.length;st++){let Nt=st%Z.length,Ct=Z[Nt],zt=Ct.x-dt.x,$t=Ct.y-dt.y,Zt=zt*zt+$t*$t,O=Math.max(Math.abs(Ct.x),Math.abs(Ct.y),Math.abs(dt.x),Math.abs(dt.y)),le=it*O*O;if(Zt<=le){Z.splice(Nt,1),st--;continue}dt=Ct}}F(A),P.forEach(F);let R=P.length,U=A;for(let Z=0;Z<R;Z++){let at=P[Z];A=A.concat(at)}function k(Z,at,it){return at||Kt("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(at,it)}let B=A.length;function K(Z,at,it){let dt,st,Nt,Ct=Z.x-at.x,zt=Z.y-at.y,$t=it.x-Z.x,Zt=it.y-Z.y,O=Ct*Ct+zt*zt,le=Ct*Zt-zt*$t;if(Math.abs(le)>Number.EPSILON){let Bt=Math.sqrt(O),me=Math.sqrt($t*$t+Zt*Zt),lt=at.x-zt/Bt,Ee=at.y+Ct/Bt,Xt=it.x-Zt/me,jt=it.y+$t/me,C=((Xt-lt)*Zt-(jt-Ee)*$t)/(Ct*Zt-zt*$t);dt=lt+Ct*C-Z.x,st=Ee+zt*C-Z.y;let M=dt*dt+st*st;if(M<=2)return new ht(dt,st);Nt=Math.sqrt(M/2)}else{let Bt=!1;Ct>Number.EPSILON?$t>Number.EPSILON&&(Bt=!0):Ct<-Number.EPSILON?$t<-Number.EPSILON&&(Bt=!0):Math.sign(zt)===Math.sign(Zt)&&(Bt=!0),Bt?(dt=-zt,st=Ct,Nt=Math.sqrt(O)):(dt=Ct,st=zt,Nt=Math.sqrt(O/2))}return new ht(dt/Nt,st/Nt)}let H=[];for(let Z=0,at=U.length,it=at-1,dt=Z+1;Z<at;Z++,it++,dt++)it===at&&(it=0),dt===at&&(dt=0),H[Z]=K(U[Z],U[it],U[dt]);let Y=[],j,nt=H.concat();for(let Z=0,at=R;Z<at;Z++){let it=P[Z];j=[];for(let dt=0,st=it.length,Nt=st-1,Ct=dt+1;dt<st;dt++,Nt++,Ct++)Nt===st&&(Nt=0),Ct===st&&(Ct=0),j[dt]=K(it[dt],it[Nt],it[Ct]);Y.push(j),nt=nt.concat(j)}let wt;if(p===0)wt=es.triangulateShape(U,P);else{let Z=[],at=[];for(let it=0;it<p;it++){let dt=it/p,st=f*Math.cos(dt*Math.PI/2),Nt=m*Math.sin(dt*Math.PI/2)+v;for(let Ct=0,zt=U.length;Ct<zt;Ct++){let $t=k(U[Ct],H[Ct],Nt);Vt($t.x,$t.y,-st),dt===0&&Z.push($t)}for(let Ct=0,zt=R;Ct<zt;Ct++){let $t=P[Ct];j=Y[Ct];let Zt=[];for(let O=0,le=$t.length;O<le;O++){let Bt=k($t[O],j[O],Nt);Vt(Bt.x,Bt.y,-st),dt===0&&Zt.push(Bt)}dt===0&&at.push(Zt)}}wt=es.triangulateShape(Z,at)}let q=wt.length,ut=m+v;for(let Z=0;Z<B;Z++){let at=d?k(A[Z],nt[Z],ut):A[Z];_?(x.copy(T.normals[0]).multiplyScalar(at.x),E.copy(T.binormals[0]).multiplyScalar(at.y),S.copy(w[0]).add(x).add(E),Vt(S.x,S.y,S.z)):Vt(at.x,at.y,0)}for(let Z=1;Z<=h;Z++)for(let at=0;at<B;at++){let it=d?k(A[at],nt[at],ut):A[at];_?(x.copy(T.normals[Z]).multiplyScalar(it.x),E.copy(T.binormals[Z]).multiplyScalar(it.y),S.copy(w[Z]).add(x).add(E),Vt(S.x,S.y,S.z)):Vt(it.x,it.y,u/h*Z)}for(let Z=p-1;Z>=0;Z--){let at=Z/p,it=f*Math.cos(at*Math.PI/2),dt=m*Math.sin(at*Math.PI/2)+v;for(let st=0,Nt=U.length;st<Nt;st++){let Ct=k(U[st],H[st],dt);Vt(Ct.x,Ct.y,u+it)}for(let st=0,Nt=P.length;st<Nt;st++){let Ct=P[st];j=Y[st];for(let zt=0,$t=Ct.length;zt<$t;zt++){let Zt=k(Ct[zt],j[zt],dt);_?Vt(Zt.x,Zt.y+w[h-1].y,w[h-1].x+it):Vt(Zt.x,Zt.y,u+it)}}}Pt(),kt();function Pt(){let Z=s.length/3;if(d){let at=0,it=B*at;for(let dt=0;dt<q;dt++){let st=wt[dt];Mt(st[2]+it,st[1]+it,st[0]+it)}at=h+p*2,it=B*at;for(let dt=0;dt<q;dt++){let st=wt[dt];Mt(st[0]+it,st[1]+it,st[2]+it)}}else{for(let at=0;at<q;at++){let it=wt[at];Mt(it[2],it[1],it[0])}for(let at=0;at<q;at++){let it=wt[at];Mt(it[0]+B*h,it[1]+B*h,it[2]+B*h)}}n.addGroup(Z,s.length/3-Z,0)}function kt(){let Z=s.length/3,at=0;gt(U,at),at+=U.length;for(let it=0,dt=P.length;it<dt;it++){let st=P[it];gt(st,at),at+=st.length}n.addGroup(Z,s.length/3-Z,1)}function gt(Z,at){let it=Z.length;for(;--it>=0;){let dt=it,st=it-1;st<0&&(st=Z.length-1);for(let Nt=0,Ct=h+p*2;Nt<Ct;Nt++){let zt=B*Nt,$t=B*(Nt+1),Zt=at+dt+zt,O=at+st+zt,le=at+st+$t,Bt=at+dt+$t;xt(Zt,O,le,Bt)}}}function Vt(Z,at,it){l.push(Z),l.push(at),l.push(it)}function Mt(Z,at,it){It(Z),It(at),It(it);let dt=s.length/3,st=y.generateTopUV(n,s,dt-3,dt-2,dt-1);Lt(st[0]),Lt(st[1]),Lt(st[2])}function xt(Z,at,it,dt){It(Z),It(at),It(dt),It(at),It(it),It(dt);let st=s.length/3,Nt=y.generateSideWallUV(n,s,st-6,st-3,st-2,st-1);Lt(Nt[0]),Lt(Nt[1]),Lt(Nt[3]),Lt(Nt[1]),Lt(Nt[2]),Lt(Nt[3])}function It(Z){s.push(l[Z*3+0]),s.push(l[Z*3+1]),s.push(l[Z*3+2])}function Lt(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return d0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new th[s.type]().fromJSON(s)),new i(n,t.options)}},u0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ht(r,a),new ht(o,l),new ht(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],v=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ht(a,1-l),new ht(c,1-u),new ht(d,1-m),new ht(v,1-g)]:[new ht(o,1-l),new ht(h,1-u),new ht(f,1-m),new ht(p,1-g)]}};function d0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var jr=class i extends Ie{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ae(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new L,d=new ht,f=new L,m=new L,v=new L,p=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-p,f.z=g*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let y=0;y<=e;y++){let w=n+y*h*s,_=Math.sin(w),T=Math.cos(w);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*_,u.y=t[E].y,u.z=t[E].x*T,a.push(u.x,u.y,u.z),d.x=y/e,d.y=E/(t.length-1),o.push(d.x,d.y);let x=l[3*E+0]*_,S=l[3*E+1],I=l[3*E+0]*T;c.push(x,S,I)}}for(let y=0;y<e;y++)for(let w=0;w<t.length-1;w++){let _=w+y*t.length,T=_,E=_+t.length,x=_+t.length+1,S=_+1;r.push(T,E,S),r.push(x,S,E)}this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("uv",new ce(o,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Kn=class i extends Ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],m=[],v=[],p=[];for(let g=0;g<h;g++){let y=g*d-a;for(let w=0;w<c;w++){let _=w*u-r;m.push(_,-y,0),v.push(0,0,1),p.push(w/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let w=y+c*g,_=y+c*(g+1),T=y+1+c*(g+1),E=y+1+c*g;f.push(w,_,E),f.push(_,T,E)}this.setIndex(f),this.setAttribute("position",new ce(m,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Zs=class i extends Ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,d=new L,f=[],m=[],v=[],p=[];for(let g=0;g<=n;g++){let y=[],w=g/n,_=a+w*o,T=t*Math.cos(_),E=Math.sqrt(t*t-T*T),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let I=S/e,A=s+I*r;u.x=-E*Math.cos(A),u.y=T,u.z=E*Math.sin(A),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(I+x,1-w),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let w=h[g][y+1],_=h[g][y],T=h[g+1][y],E=h[g+1][y+1];(g!==0||a>0)&&f.push(w,_,E),(g!==n-1||l<Math.PI)&&f.push(_,T,E)}this.setIndex(f),this.setAttribute("position",new ce(m,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Td(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Td(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function fn(i){let t={};for(let e=0;e<i.length;e++){let n=fs(i[e]);for(let s in n)t[s]=n[s]}return t}function Td(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function f0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Lh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var Fl={clone:fs,merge:fn},p0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,m0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fe=class extends ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=p0,this.fragmentShader=m0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=f0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new te().setHex(s.value);break;case"v2":this.uniforms[n].value=new ht().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Do=class extends Fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},di=class extends ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pa,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ke=class extends ci{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pa,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=$o,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},as=class extends ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},No=class extends ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ps(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ro(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fo=class extends ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jc,endingEnd:Jc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kc:r=t,o=2*e-n;break;case jc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kc:a=t,l=2*n-e;break;case jc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),v=m*m,p=v*m,g=-d*p+2*d*v-d*m,y=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*m+1,w=(-1-f)*p+(1.5+f)*v+.5*m,_=f*p-f*v;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+y*a[c+T]+w*a[l+T]+_*a[u+T];return r}},Uo=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Oo=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zo=class extends ki{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),v=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*v+a[l+p]*m;return r}let d=o*2,f=t-1;for(let m=0;m!==o;++m){let v=a[c+m],p=a[l+m],g=f*d+m*2,y=u[g],w=u[g+1],_=t*d+m*2,T=h[_],E=h[_+1],x=x0(n,e,y,T,s);r[m]=Tf(x,v,w,E,p)}return r}};function Tf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function g0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function x0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Tf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=g0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ps(e,this.TimeBufferType),this.values=Ps(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ps(t.times,Array),values:Ps(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ro(t.settings)&&(n.settings={inTangents:Ps(t.settings.inTangents,Array),outTangents:Ps(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new zo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Cr:e=this.InterpolantFactoryMethodDiscrete;break;case vo:e=this.InterpolantFactoryMethodLinear;break;case lo:e=this.InterpolantFactoryMethodSmooth;break;case Zc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return vo;case this.InterpolantFactoryMethodSmooth:return lo;case this.InterpolantFactoryMethodBezier:return Zc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ro(this.settings)&&(Ad(this.settings.inTangents,t),Ad(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ro(this.settings)&&(Rd(this.settings.inTangents,t),Rd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&vm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===lo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let v=e[u+m];if(v!==e[d+m]||v!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ro(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ad(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Rd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=vo;var Hi=class extends Fn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Cr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};Bo.prototype.ValueTypeName="color";var ko=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};ko.prototype.ValueTypeName="number";var Ho=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)$e.slerpFlat(r,0,a,c-o,a,c,l);return r}},Qr=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ho(this.times,this.values,this.getValueSize(),t)}};Qr.prototype.ValueTypeName="quaternion";Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Fn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Cr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};Vo.prototype.ValueTypeName="vector";var ho={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Cd(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Cd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Cd(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Go=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Af=new Go,Js=class{constructor(t){this.manager=t!==void 0?t:Af,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Js.DEFAULT_MATERIAL_NAME="__DEFAULT";var Is=new WeakMap,Wo=class extends Js{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=ho.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Is.get(a);u===void 0&&(u=[],Is.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=zs("img");function l(){h(),e&&e(this);let u=Is.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Is.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),ho.remove(`image:${t}`);let d=Is.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}Is.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ho.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var ta=class extends Js{constructor(t){super(t)}load(t,e,n,s){let r=new Ze,a=new Wo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ea=class extends Je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},na=class extends ea{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Yc=new Jt,Pd=new L,Id=new L,Xo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bn,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Pd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pd),Id.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Id),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Yc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Yc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Os||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Yc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ao=new L,oo=new $e,ai=new L,ia=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ao,oo,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ao,oo,ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ao,oo,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ao,oo,ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Oi=new L,Ld=new ht,Dd=new ht,xn=class extends ia{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Mc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yo*2*Math.atan(Math.tan(Mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,e){return this.getViewBounds(t,Ld,Dd),e.subVectors(Dd,Ld)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Mc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var os=class extends ia{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},sh=class extends Xo{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sa=class extends ea{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new sh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var jn=class extends Ie{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ls=-90,Ds=1,Ks=class extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(Ls,Ds,t,e);s.layers=this.layers,this.add(s);let r=new xn(Ls,Ds,t,e);r.layers=this.layers,this.add(r);let a=new xn(Ls,Ds,t,e);a.layers=this.layers,this.add(a);let o=new xn(Ls,Ds,t,e);o.layers=this.layers,this.add(o);let l=new xn(Ls,Ds,t,e);l.layers=this.layers,this.add(l);let c=new xn(Ls,Ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Os)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},qo=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Dh="\\[\\]\\.:\\/",_0=new RegExp("["+Dh+"]","g"),Nh="[^"+Dh+"]",v0="[^"+Dh.replace("\\.","")+"]",y0=/((?:WC+[\/:])*)/.source.replace("WC",Nh),M0=/(WCOD+)?/.source.replace("WCOD",v0),S0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nh),b0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nh),w0=new RegExp("^"+y0+M0+S0+b0+"$"),E0=["material","materials","bones","map"],rh=class{constructor(t,e,n){let s=n||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_0,"")}static parseTrackName(t){let e=w0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);E0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=rh;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dM=new Float32Array(1);var ra=class extends wo{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var kh=class kh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};kh.prototype.isMatrix2=!0;var ah=kh;function Fh(i,t,e,n){let s=T0(n);switch(e){case wh:return i*t;case nr:return i*t/s.components*s.byteLength;case el:return i*t/s.components*s.byteLength;case Wi:return i*t*2/s.components*s.byteLength;case nl:return i*t*2/s.components*s.byteLength;case Eh:return i*t*3/s.components*s.byteLength;case dn:return i*t*4/s.components*s.byteLength;case il:return i*t*4/s.components*s.byteLength;case la:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rl:case ol:return Math.max(i,16)*Math.max(t,8)/4;case sl:case al:return Math.max(i,8)*Math.max(t,8)/2;case ll:case cl:case ul:case dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hl:case da:case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Rl:case Cl:case Pl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Il:case Ll:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fa:case Dl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function T0(i){switch(i){case un:case yh:return{byteLength:1,components:1};case er:case Mh:case ti:return{byteLength:2,components:1};case Qo:case tl:return{byteLength:2,components:4};case Qn:case jo:case wn:return{byteLength:4,components:1};case Sh:case bh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Zf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function R0(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],v=u[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var C0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P0=`#ifdef USE_ALPHAHASH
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
#endif`,I0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,F0=`#ifdef USE_AOMAP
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
#endif`,U0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O0=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,z0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,B0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,V0=`#ifdef USE_IRIDESCENCE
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
#endif`,G0=`#ifdef USE_BUMPMAP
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
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,J0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,K0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,j0=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Q0=`vec3 transformedNormal = objectNormal;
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
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",rg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ag=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,og=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lg=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ug=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mg=`#ifdef USE_GRADIENTMAP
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
}`,gg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vg=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,yg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Eg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Tg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ag=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Cg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ug=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zg=`#if defined( USE_POINTS_UV )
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
#endif`,Bg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kg=`#ifdef USE_NORMALMAP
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
#endif`,jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ix=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,sx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ax=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ox=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ux=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,fx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,px=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mx=`#ifdef USE_SKINNING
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
#endif`,gx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xx=`#ifdef USE_SKINNING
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
#endif`,_x=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sx=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,bx=`#ifdef USE_TRANSMISSION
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Ax=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cx=`uniform sampler2D t2D;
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ix=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nx=`#include <common>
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
}`,Fx=`#if DEPTH_PACKING == 3200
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
}`,Ux=`#define DISTANCE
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
}`,Ox=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`uniform float scale;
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
}`,Hx=`uniform vec3 diffuse;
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
}`,Vx=`#include <common>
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Wx=`#define LAMBERT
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
}`,Xx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,qx=`#define MATCAP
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
}`,Yx=`#define MATCAP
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
}`,$x=`#define NORMAL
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
}`,Zx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Jx=`#define PHONG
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
}`,Kx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,jx=`#define STANDARD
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
}`,Qx=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,t_=`#define TOON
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
}`,e_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,n_=`uniform float size;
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
}`,i_=`uniform vec3 diffuse;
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
}`,s_=`#include <common>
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
}`,r_=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,a_=`uniform float rotation;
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
}`,o_=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:C0,alphahash_pars_fragment:P0,alphamap_fragment:I0,alphamap_pars_fragment:L0,alphatest_fragment:D0,alphatest_pars_fragment:N0,aomap_fragment:F0,aomap_pars_fragment:U0,batching_pars_vertex:O0,batching_vertex:z0,begin_vertex:B0,beginnormal_vertex:k0,bsdfs:H0,iridescence_fragment:V0,bumpmap_pars_fragment:G0,clipping_planes_fragment:W0,clipping_planes_pars_fragment:X0,clipping_planes_pars_vertex:q0,clipping_planes_vertex:Y0,color_fragment:$0,color_pars_fragment:Z0,color_pars_vertex:J0,color_vertex:K0,common:j0,defaultnormal_vertex:Q0,displacementmap_pars_vertex:tg,displacementmap_vertex:eg,emissivemap_fragment:ng,emissivemap_pars_fragment:ig,colorspace_fragment:sg,colorspace_pars_fragment:rg,envmap_fragment:ag,envmap_common_pars_fragment:og,envmap_pars_fragment:lg,envmap_pars_vertex:cg,envmap_physical_pars_fragment:yg,envmap_vertex:hg,fog_vertex:ug,fog_pars_vertex:dg,fog_fragment:fg,fog_pars_fragment:pg,gradientmap_pars_fragment:mg,lightmap_pars_fragment:gg,lights_lambert_fragment:xg,lights_lambert_pars_fragment:_g,lights_pars_begin:vg,lights_toon_fragment:Mg,lights_toon_pars_fragment:Sg,lights_phong_fragment:bg,lights_phong_pars_fragment:wg,lights_physical_fragment:Eg,lights_physical_pars_fragment:Tg,lights_fragment_begin:Ag,lights_fragment_maps:Rg,lights_fragment_end:Cg,lightprobes_pars_fragment:Pg,logdepthbuf_fragment:Ig,logdepthbuf_pars_fragment:Lg,logdepthbuf_pars_vertex:Dg,logdepthbuf_vertex:Ng,map_fragment:Fg,map_pars_fragment:Ug,map_particle_fragment:Og,map_particle_pars_fragment:zg,metalnessmap_fragment:Bg,metalnessmap_pars_fragment:kg,morphinstance_vertex:Hg,morphcolor_vertex:Vg,morphnormal_vertex:Gg,morphtarget_pars_vertex:Wg,morphtarget_vertex:Xg,normal_fragment_begin:qg,normal_fragment_maps:Yg,normal_pars_fragment:$g,normal_pars_vertex:Zg,normal_vertex:Jg,normalmap_pars_fragment:Kg,clearcoat_normal_fragment_begin:jg,clearcoat_normal_fragment_maps:Qg,clearcoat_pars_fragment:tx,iridescence_pars_fragment:ex,opaque_fragment:nx,packing:ix,premultiplied_alpha_fragment:sx,project_vertex:rx,dithering_fragment:ax,dithering_pars_fragment:ox,roughnessmap_fragment:lx,roughnessmap_pars_fragment:cx,shadowmap_pars_fragment:hx,shadowmap_pars_vertex:ux,shadowmap_vertex:dx,shadowmask_pars_fragment:fx,skinbase_vertex:px,skinning_pars_vertex:mx,skinning_vertex:gx,skinnormal_vertex:xx,specularmap_fragment:_x,specularmap_pars_fragment:vx,tonemapping_fragment:yx,tonemapping_pars_fragment:Mx,transmission_fragment:Sx,transmission_pars_fragment:bx,uv_pars_fragment:wx,uv_pars_vertex:Ex,uv_vertex:Tx,worldpos_vertex:Ax,background_vert:Rx,background_frag:Cx,backgroundCube_vert:Px,backgroundCube_frag:Ix,cube_vert:Lx,cube_frag:Dx,depth_vert:Nx,depth_frag:Fx,distance_vert:Ux,distance_frag:Ox,equirect_vert:zx,equirect_frag:Bx,linedashed_vert:kx,linedashed_frag:Hx,meshbasic_vert:Vx,meshbasic_frag:Gx,meshlambert_vert:Wx,meshlambert_frag:Xx,meshmatcap_vert:qx,meshmatcap_frag:Yx,meshnormal_vert:$x,meshnormal_frag:Zx,meshphong_vert:Jx,meshphong_frag:Kx,meshphysical_vert:jx,meshphysical_frag:Qx,meshtoon_vert:t_,meshtoon_frag:e_,points_vert:n_,points_frag:i_,shadow_vert:s_,shadow_frag:r_,sprite_vert:a_,sprite_frag:o_},Et={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},pi={basic:{uniforms:fn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:fn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:fn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:fn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:fn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new te(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:fn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:fn([Et.points,Et.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:fn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:fn([Et.common,Et.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:fn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:fn([Et.sprite,Et.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:fn([Et.common,Et.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:fn([Et.lights,Et.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};pi.physical={uniforms:fn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Ul={r:0,b:0,g:0},l_=new Jt,Jf=new Qt;Jf.set(-1,0,0,0,1,0,0,0,1);function c_(i,t,e,n,s,r){let a=new te(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let _=y.backgroundBlurriness>0;w=t.get(w,_)}return w}function m(y){let w=!1,_=f(y);_===null?p(a,o):_&&_.isColor&&(p(_,1),w=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,w){let _=f(w);_&&_.isCubeTexture?(c===void 0&&(c=new fe(new ui(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:fs(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(l_.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jf),c.material.toneMapped=de.getTransfer(_.colorSpace)!==ve,(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new fe(new Kn(2,2),new Fe({name:"BackgroundMaterial",uniforms:fs(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=de.getTransfer(_.colorSpace)!==ve,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,w){y.getRGB(Ul,Lh(i)),e.buffers.color.setClear(Ul.r,Ul.g,Ul.b,w,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,w=1){a.set(y),o=w,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(a,o)},render:m,addToRenderList:v,dispose:g}}function h_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(P,N,F,R,U){let k=!1,B=u(P,R,F,N);r!==B&&(r=B,c(r.object)),k=f(P,R,F,U),k&&m(P,R,F,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,_(P,N,F,R),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,N,F,R){let U=R.wireframe===!0,k=n[N.id];k===void 0&&(k={},n[N.id]=k);let B=P.isInstancedMesh===!0?P.id:0,K=k[B];K===void 0&&(K={},k[B]=K);let H=K[F.id];H===void 0&&(H={},K[F.id]=H);let Y=H[U];return Y===void 0&&(Y=d(l()),H[U]=Y),Y}function d(P){let N=[],F=[],R=[];for(let U=0;U<e;U++)N[U]=0,F[U]=0,R[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:R,object:P,attributes:{},index:null}}function f(P,N,F,R){let U=r.attributes,k=N.attributes,B=0,K=F.getAttributes();for(let H in K)if(K[H].location>=0){let j=U[H],nt=k[H];if(nt===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(nt=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(nt=P.instanceColor)),j===void 0||j.attribute!==nt||nt&&j.data!==nt.data)return!0;B++}return r.attributesNum!==B||r.index!==R}function m(P,N,F,R){let U={},k=N.attributes,B=0,K=F.getAttributes();for(let H in K)if(K[H].location>=0){let j=k[H];j===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(j=P.instanceColor));let nt={};nt.attribute=j,j&&j.data&&(nt.data=j.data),U[H]=nt,B++}r.attributes=U,r.attributesNum=B,r.index=R}function v(){let P=r.newAttributes;for(let N=0,F=P.length;N<F;N++)P[N]=0}function p(P){g(P,0)}function g(P,N){let F=r.newAttributes,R=r.enabledAttributes,U=r.attributeDivisors;F[P]=1,R[P]===0&&(i.enableVertexAttribArray(P),R[P]=1),U[P]!==N&&(i.vertexAttribDivisor(P,N),U[P]=N)}function y(){let P=r.newAttributes,N=r.enabledAttributes;for(let F=0,R=N.length;F<R;F++)N[F]!==P[F]&&(i.disableVertexAttribArray(F),N[F]=0)}function w(P,N,F,R,U,k,B){B===!0?i.vertexAttribIPointer(P,N,F,U,k):i.vertexAttribPointer(P,N,F,R,U,k)}function _(P,N,F,R){v();let U=R.attributes,k=F.getAttributes(),B=N.defaultAttributeValues;for(let K in k){let H=k[K];if(H.location>=0){let Y=U[K];if(Y===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor)),Y!==void 0){let j=Y.normalized,nt=Y.itemSize,wt=t.get(Y);if(wt===void 0)continue;let q=wt.buffer,ut=wt.type,Pt=wt.bytesPerElement,kt=ut===i.INT||ut===i.UNSIGNED_INT||Y.gpuType===jo;if(Y.isInterleavedBufferAttribute){let gt=Y.data,Vt=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,Mt=Y.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let xt=0;xt<H.locationSize;xt++)g(H.location+xt,gt.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let xt=0;xt<H.locationSize;xt++)p(H.location+xt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let xt=0;xt<H.locationSize;xt++)w(H.location+xt,nt/H.locationSize,ut,j,Vt*Pt,(Mt+nt/H.locationSize*xt)*Pt,kt)}else{if(Y.isInstancedBufferAttribute){for(let gt=0;gt<H.locationSize;gt++)g(H.location+gt,Y.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let gt=0;gt<H.locationSize;gt++)p(H.location+gt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let gt=0;gt<H.locationSize;gt++)w(H.location+gt,nt/H.locationSize,ut,j,nt*Pt,nt/H.locationSize*gt*Pt,kt)}}else if(B!==void 0){let j=B[K];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(H.location,j);break;case 3:i.vertexAttrib3fv(H.location,j);break;case 4:i.vertexAttrib4fv(H.location,j);break;default:i.vertexAttrib1fv(H.location,j)}}}}y()}function T(){I();for(let P in n){let N=n[P];for(let F in N){let R=N[F];for(let U in R){let k=R[U];for(let B in k)h(k[B].object),delete k[B];delete R[U]}}delete n[P]}}function E(P){if(n[P.id]===void 0)return;let N=n[P.id];for(let F in N){let R=N[F];for(let U in R){let k=R[U];for(let B in k)h(k[B].object),delete k[B];delete R[U]}}delete n[P.id]}function x(P){for(let N in n){let F=n[N];for(let R in F){let U=F[R];if(U[P.id]===void 0)continue;let k=U[P.id];for(let B in k)h(k[B].object),delete k[B];delete U[P.id]}}}function S(P){for(let N in n){let F=n[N],R=P.isInstancedMesh===!0?P.id:0,U=F[R];if(U!==void 0){for(let k in U){let B=U[k];for(let K in B)h(B[K].object),delete B[K];delete U[k]}delete F[R],Object.keys(F).length===0&&delete n[N]}}}function I(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function u_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function d_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==dn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==un&&x!==wn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:_,maxSamples:T,samples:E}}function f_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Zn,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,w=y*4,_=g.clippingState||null;l.value=_,_=h(m,d,w,f);for(let T=0;T!==w;++T)_[T]=e[T];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,m!==!0||p===null){let g=f+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let w=0,_=f;w!==v;++w,_+=4)a.copy(u[w]).applyMatrix4(y,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var xa=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Br(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ui(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:cs});r.uniforms.tEquirect.value=e;let a=new fe(s,r),o=e.minFilter;return e.minFilter===ze&&(e.minFilter=be),new Ks(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Rf=256,p_=3,m_=20,Kf=256,jf=16,g_=3,x_=new L,__=new te,sr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ks(1,10,null),this._boxMesh=new fe(new ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=x_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(__));let p=new Ks(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=If(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Rf,_f(t))}_fromTexture(t,e){t.mapping===us||t.mapping===tr?this._setSize(t.image.length===0?Rf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Cf(t,!1,!1),n=Math.log2(t)-p_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===us||t.mapping===tr?(this._cubemapMaterial===null&&(this._cubemapMaterial=If()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=v_(),this._integrationMaterial=y_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/jf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-g_)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Kf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=M_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Cf(i,t,e){return new xa(i,{minFilter:ze,generateMipmaps:t,type:ti,colorSpace:Pr,depthBuffer:e})}function _a(i,t,e){return new Fe({name:i,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:je,blending:cs,depthTest:!1,depthWrite:!1})}function v_(){return _a("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function y_(){return _a("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function M_(){return _a("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${m_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Pf(){return _a("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function If(){return _a("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function S_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Zo||f===Jo)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let v=new xa(m.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Zo||f===Jo,v=f===us||f===tr;if(m||v){let p=e.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new sr(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return m&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new sr(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===Zo?d.mapping=us:f===Jo&&(d.mapping=tr),d}function l(d){let f=0,m=6;for(let v=0;v<m;v++)d[v]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function b_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Tr("WebGLRenderer: "+n+" extension not supported."),s}}}function w_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(m){let v=m.attributes;for(let p in v)t.update(v[p],i.ARRAY_BUFFER)}function u(m){let v=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let y=v!==null?v.array.length:p.array.length/3-1,w=p.count>=65535?Fr:Nr,_=new w(Math.ceil(y/3)*6,1),T=_.array;if(v!==null){let x=v.array;g=v.version;for(let S=0,I=0;S<y;S+=3){let A=x[S+0],P=x[S+1],N=x[S+2];T[I++]=A,T[I++]=P,T[I++]=P,T[I++]=N,T[I++]=N,T[I++]=A}}else{g=p.version;for(let x=0,S=0;x<y;x+=3){let I=x+0,A=x+1,P=x+2;T[S++]=I,T[S++]=A,T[S++]=A,T[S++]=P,T[S++]=P,T[S++]=I}}_.version=g;let E=r.get(m);E&&t.remove(E),r.set(m,_)}function d(m){let v=r.get(m);if(v){let p=m.index;p!==null&&v.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function E_(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let p=0;p<f;p++)v+=d[p];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function T_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function A_(i,t,e){let n=new WeakMap,s=new xe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;f===!0&&(w=1),m===!0&&(w=2),v===!0&&(w=3);let _=o.attributes.position.count*w,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let E=new Float32Array(_*T*4*u),x=new ns(E,_,T,u);x.type=wn,x.needsUpdate=!0;let S=w*4;for(let A=0;A<u;A++){let P=p[A],N=g[A],F=y[A],R=_*T*4*A;for(let U=0;U<P.count;U++){let k=U*S;f===!0&&(s.fromBufferAttribute(P,U),E[R+k+0]=s.x,E[R+k+1]=s.y,E[R+k+2]=s.z,E[R+k+3]=0),m===!0&&(s.fromBufferAttribute(N,U),E[R+k+4]=s.x,E[R+k+5]=s.y,E[R+k+6]=s.z,E[R+k+7]=0),v===!0&&(s.fromBufferAttribute(F,U),E[R+k+8]=s.x,E[R+k+9]=s.y,E[R+k+10]=s.z,E[R+k+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new ht(_,T)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function R_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var C_={[fh]:"LINEAR_TONE_MAPPING",[ph]:"REINHARD_TONE_MAPPING",[mh]:"CINEON_TONE_MAPPING",[aa]:"ACES_FILMIC_TONE_MAPPING",[xh]:"AGX_TONE_MAPPING",[_h]:"NEUTRAL_TONE_MAPPING",[gh]:"CUSTOM_TONE_MAPPING"};function P_(i,t,e,n,s,r){let a=new _n(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ie;h.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ce([0,2,0,0,2,0],2));let u=new Do({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new fe(h,u),f=new os(-1,1,1,-1,0,1),m=null,v=null,p=!1,g,y=null,w=[],_=!1;this.setSize=function(T,E){a.setSize(T,E),o!==null&&o.setSize(T,E),l!==null&&l.setSize(T,E);for(let x=0;x<w.length;x++){let S=w[x];S.setSize&&S.setSize(T,E)}},this.setEffects=function(T){w=T,_=w.length>0&&w[0].isRenderPass===!0;let E=a.width,x=a.height;w.length>0&&o===null&&(o=new _n(E,x,{type:ti,depthBuffer:!1,stencilBuffer:!1}),l=new _n(E,x,{type:ti,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&w.some(I=>I.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Ai(E,x),r===!0&&(c.format=Ri,c.type=ds)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let I=0;I<w.length;I++){let A=w[I];A.setSize&&A.setSize(E,x),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(T,E){if(p||T.toneMapping===Hn&&w.length===0)return!1;if(y=E,E!==null){let x=E.width,S=E.height;(a.width!==x||a.height!==S)&&this.setSize(x,S)}return _===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Hn,!0},this.hasRenderPass=function(){return _},this.end=function(T,E){T.toneMapping=g,p=!0;let x=a,S=o;for(let I=0;I<w.length;I++){let A=w[I];A.enabled!==!1&&(A.render(T,S,x,E),A.needsSwap!==!1&&(x=S,S=S===o?l:o))}if(m!==T.outputColorSpace||v!==T.toneMapping){m=T.outputColorSpace,v=T.toneMapping,u.defines={},de.getTransfer(m)===ve&&(u.defines.SRGB_TRANSFER="");let I=C_[v];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(y),T.render(d,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Qf=new Ze,tp=new Ai(1,1),ep=new kr(1),np=new ns,ip=new bo,sp=new Br,Lf=[],Df=[],Nf=new Float32Array(16),Ff=new Float32Array(9),Uf=new Float32Array(4);function rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Lf[s];if(r===void 0&&(r=new Float32Array(s),Lf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Bl(i,t){let e=Df[t];e===void 0&&(e=new Int32Array(t),Df[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function I_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function F_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;Uf.set(n),i.uniformMatrix2fv(this.addr,!1,Uf),He(e,n)}}function U_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;Ff.set(n),i.uniformMatrix3fv(this.addr,!1,Ff),He(e,n)}}function O_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;Nf.set(n),i.uniformMatrix4fv(this.addr,!1,Nf),He(e,n)}}function z_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function V_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function G_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function kl(i){return i.version===0&&(i.compareFunction=Rh,i.needsUpdate=!0),i}function q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=kl(tp):r=Qf,e.setTexture2D(t||r,s)}function Y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ip,s)}function $_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=kl(ep):r=sp,e.setTextureCube(t||r,s)}function Z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||np,s)}function J_(i){switch(i){case 5126:return I_;case 35664:return L_;case 35665:return D_;case 35666:return N_;case 35674:return F_;case 35675:return U_;case 35676:return O_;case 5124:case 35670:return z_;case 35667:case 35671:return B_;case 35668:case 35672:return k_;case 35669:case 35673:return H_;case 5125:return V_;case 36294:return G_;case 36295:return W_;case 36296:return X_;case 35678:case 36198:case 36298:case 36306:case 35682:return q_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return Z_}}function K_(i,t){i.uniform1fv(this.addr,t)}function j_(i,t){let e=rr(t,this.size,2);i.uniform2fv(this.addr,e)}function Q_(i,t){let e=rr(t,this.size,3);i.uniform3fv(this.addr,e)}function tv(i,t){let e=rr(t,this.size,4);i.uniform4fv(this.addr,e)}function ev(i,t){let e=rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function nv(i,t){let e=rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function iv(i,t){let e=rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function sv(i,t){i.uniform1iv(this.addr,t)}function rv(i,t){i.uniform2iv(this.addr,t)}function av(i,t){i.uniform3iv(this.addr,t)}function ov(i,t){i.uniform4iv(this.addr,t)}function lv(i,t){i.uniform1uiv(this.addr,t)}function cv(i,t){i.uniform2uiv(this.addr,t)}function hv(i,t){i.uniform3uiv(this.addr,t)}function uv(i,t){i.uniform4uiv(this.addr,t)}function dv(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=kl(tp):a=Qf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function fv(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ip,r[a])}function pv(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=kl(ep):a=sp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function mv(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||np,r[a])}function gv(i){switch(i){case 5126:return K_;case 35664:return j_;case 35665:return Q_;case 35666:return tv;case 35674:return ev;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return av;case 35669:case 35673:return ov;case 5125:return lv;case 36294:return cv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}var Gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=J_(e.type)}},Wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gv(e.type)}},Xh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Hh=/(\w+)(\])?(\[|\.)?/g;function Of(i,t){i.seq.push(t),i.map[t.id]=t}function xv(i,t,e){let n=i.name,s=n.length;for(Hh.lastIndex=0;;){let r=Hh.exec(n),a=Hh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Of(e,c===void 0?new Gh(o,i,t):new Wh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Xh(o),Of(e,u)),e=u}}}var ir=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);xv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function zf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var _v=37297,vv=0;function yv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Bf=new Qt;function Mv(i){de._getMatrix(Bf,de.workingColorSpace,i);let t=`mat3( ${Bf.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case Ir:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function kf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+yv(i.getShaderSource(t),o)}else return r}function Sv(i,t){let e=Mv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var bv={[fh]:"Linear",[ph]:"Reinhard",[mh]:"Cineon",[aa]:"ACESFilmic",[xh]:"AgX",[_h]:"Neutral",[gh]:"Custom"};function wv(i,t){let e=bv[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ol=new L;function Ev(){de.getLuminanceCoefficients(Ol);let i=Ol.x.toFixed(4),t=Ol.y.toFixed(4),e=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function Av(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Rv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ga(i){return i!==""}function Hf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function qh(i){return i.replace(Cv,Pv)}function Pv(i,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return qh(e)}var Iv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gf(i){return i.replace(Iv,Lv)}function Lv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Dv={[ls]:"SHADOWMAP_TYPE_PCF",[js]:"SHADOWMAP_TYPE_VSM"};function Nv(i){return Dv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fv={[tr]:"ENVMAP_MODE_REFRACTION"};function Uv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Fv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ov={[$o]:"ENVMAP_BLENDING_MULTIPLY",[ef]:"ENVMAP_BLENDING_MIX",[nf]:"ENVMAP_BLENDING_ADD"};function zv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ov[i.combine]||"ENVMAP_BLENDING_NONE"}function Bv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Nv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Uv(e),u=zv(e),d=Tv(e),f=Av(r),m=s.createProgram(),v,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ga).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ga).join(`
`),p.length>0&&(p+=`
`)):(v=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),p=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hn?"#define TONE_MAPPING":"",e.toneMapping!==Hn?ne.tonemapping_pars_fragment:"",e.toneMapping!==Hn?wv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,Sv("linearToOutputTexel",e.outputColorSpace),Ev(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ga).join(`
`)),a=qh(a),a=Hf(a,e),a=Vf(a,e),o=qh(o),o=Hf(o,e),o=Vf(o,e),a=Gf(a),o=Gf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===Ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+v+a,w=g+p+o,_=zf(s,s.VERTEX_SHADER,y),T=zf(s,s.FRAGMENT_SHADER,w);s.attachShader(m,_),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(A){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",N=s.getShaderInfoLog(_)||"",F=s.getShaderInfoLog(T)||"",R=P.trim(),U=N.trim(),k=F.trim(),B=!0,K=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,_,T);else{let H=kf(s,_,"vertex"),Y=kf(s,T,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+R+`
`+H+`
`+Y)}else R!==""?qt("WebGLProgram: Program Info Log:",R):(U===""||k==="")&&(K=!1);K&&(A.diagnostics={runnable:B,programLog:R,vertexShader:{log:U,prefix:v},fragmentShader:{log:k,prefix:p}})}s.deleteShader(_),s.deleteShader(T),x=new ir(s,m),S=Rv(s,m)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,_v)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=T,this}var kv=0,Yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $h(t),e.set(t,n)),n}},$h=class{constructor(t){this.id=kv++,this.code=t,this.usedTimes=0}};function Hv(i){return i===Wi||i===da||i===fa}function Vv(i,t,e,n,s,r){let a=new Dr,o=new Yh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,S,I,A,P,N){let F=A.fog,R=P.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=t.get(x.envMap||U,k),K=d[x.type],H=n.precision;x.precision!==null&&(H=n.getMaxPrecision(x.precision),H!==x.precision&&qt("WebGLProgram.getParameters:",x.precision,"not supported, using",H,"instead."));let Y=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,j=Y!==void 0?Y.length:0,nt=0;R.morphAttributes.position!==void 0&&(nt=1),R.morphAttributes.normal!==void 0&&(nt=2),R.morphAttributes.color!==void 0&&(nt=3);let wt,q,ut,Pt;if(K){let Tt=pi[K];wt=Tt.vertexShader,q=Tt.fragmentShader}else{wt=x.vertexShader,q=x.fragmentShader;let Tt=o.getVertexShaderStage(x),Me=o.getFragmentShaderStage(x);o.update(x,Tt,Me),ut=Tt.id,Pt=Me.id}let kt=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),Vt=P.isInstancedMesh===!0,Mt=P.isBatchedMesh===!0,xt=!!x.map,It=!!x.matcap,Lt=!!B,Z=Lt&&B.isPMREMTexture===!0,at=!!x.aoMap,it=!!x.lightMap,dt=!!x.bumpMap&&x.wireframe===!1,st=!!x.normalMap,Nt=!!x.displacementMap,Ct=!!x.emissiveMap,zt=!!x.metalnessMap,$t=!!x.roughnessMap,Zt=x.anisotropy>0,O=x.clearcoat>0,le=x.diffuseRoughness>0,Bt=x.dispersion>0,me=x.retroreflectivity>0,lt=x.iridescence>0,Ee=x.sheen>0,Xt=x.transmission>0,jt=Zt&&!!x.anisotropyMap,C=O&&!!x.clearcoatMap,M=O&&!!x.clearcoatNormalMap,G=O&&!!x.clearcoatRoughnessMap,rt=le&&!!x.diffuseRoughnessMap,et=lt&&!!x.iridescenceMap,pt=lt&&!!x.iridescenceThicknessMap,St=Ee&&!!x.sheenColorMap,J=Ee&&!!x.sheenRoughnessMap,Q=!!x.specularMap,_t=!!x.specularColorMap,D=!!x.specularIntensityMap,tt=Xt&&!!x.transmissionMap,$=Xt&&!!x.thicknessMap,vt=!!x.gradientMap,ct=!!x.alphaMap,mt=x.alphaTest>0,Ht=!!x.alphaHash,re=!!x.extensions,ot=Hn;x.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(ot=i.toneMapping);let Wt=Z?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,se={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:wt,fragmentShader:q,defines:x.defines,customVertexShaderID:ut,customFragmentShaderID:Pt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:H,batching:Mt,batchingColor:Mt&&P._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&P.instanceColor!==null,instancingMorph:Vt&&P.morphTexture!==null,outputColorSpace:kt===null?i.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:xt,matcap:It,envMap:Lt,envMapMode:Lt&&B.mapping,envMapPMREM:Z,envMapMaxLod:Z?Wt.length-1:null,envMapSize:Z?Wt[0].width:null,aoMap:at,lightMap:it,bumpMap:dt,normalMap:st,displacementMap:Nt,emissiveMap:Ct,normalMapObjectSpace:st&&x.normalMapType===of,normalMapTangentSpace:st&&x.normalMapType===pa,packedNormalMap:st&&x.normalMapType===pa&&Hv(x.normalMap.format),metalnessMap:zt,roughnessMap:$t,anisotropy:Zt,anisotropyMap:jt,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:G,diffuseRoughness:le,diffuseRoughnessMap:rt,dispersion:Bt,retroreflection:me,iridescence:lt,iridescenceMap:et,iridescenceThicknessMap:pt,sheen:Ee,sheenColorMap:St,sheenRoughnessMap:J,specularMap:Q,specularColorMap:_t,specularIntensityMap:D,transmission:Xt,transmissionMap:tt,thicknessMap:$,gradientMap:vt,opaque:x.transparent===!1&&x.blending===Qs&&x.alphaToCoverage===!1,alphaMap:ct,alphaTest:mt,alphaHash:Ht,combine:x.combine,mapUv:xt&&f(x.map.channel),aoMapUv:at&&f(x.aoMap.channel),lightMapUv:it&&f(x.lightMap.channel),bumpMapUv:dt&&f(x.bumpMap.channel),normalMapUv:st&&f(x.normalMap.channel),displacementMapUv:Nt&&f(x.displacementMap.channel),emissiveMapUv:Ct&&f(x.emissiveMap.channel),metalnessMapUv:zt&&f(x.metalnessMap.channel),roughnessMapUv:$t&&f(x.roughnessMap.channel),anisotropyMapUv:jt&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:St&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(x.sheenRoughnessMap.channel),specularMapUv:Q&&f(x.specularMap.channel),specularColorMapUv:_t&&f(x.specularColorMap.channel),specularIntensityMapUv:D&&f(x.specularIntensityMap.channel),transmissionMapUv:tt&&f(x.transmissionMap.channel),thicknessMapUv:$&&f(x.thicknessMap.channel),alphaMapUv:ct&&f(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(st||Zt),vertexNormals:!!R.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!R.attributes.uv&&(xt||ct),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||R.attributes.normal===void 0&&st===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:nt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:xt&&x.map.isVideoTexture===!0&&de.getTransfer(x.map.colorSpace)===ve,decodeVideoTextureEmissive:Ct&&x.emissiveMap.isVideoTexture===!0&&de.getTransfer(x.emissiveMap.colorSpace)===ve,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Qe,flipSided:x.side===je,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:re&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&x.extensions.multiDraw===!0||Mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return se.vertexUv1s=l.has(1),se.vertexUv2s=l.has(2),se.vertexUv3s=l.has(3),l.clear(),se}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)S.push(I),S.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(p(S,x),g(S,x),S.push(i.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function p(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let S=d[x.type],I;if(S){let A=pi[S];I=Fl.clone(A.uniforms)}else I=x.uniforms;return I}function w(x,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new Bv(i,S,x,s),c.push(I),h.set(S,I)),I}function _(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:y,acquireProgram:w,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:E}}function Gv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Wv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Xf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function qf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,v,p,g){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:g},i[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=m,y.materialVariant=a(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=p,y.group=g),t++,y}function l(d,f,m,v,p,g,y){y.reversedDepth===!0&&(p=-p);let w=o(d,f,m,v,p,g);m.transmission>0?n.push(w):m.transparent===!0?s.push(w):e.push(w)}function c(d,f,m,v,p,g){let y=o(d,f,m,v,p,g);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||Wv),n.length>1&&n.sort(f||Xf),s.length>1&&s.sort(f||Xf)}function u(){for(let d=t,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Xv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new qf,i.set(n,[a])):s>=r.length?(a=new qf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function qv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new te};break;case"SpotLight":e={position:new L,direction:new L,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Yv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var $v=0;function Zv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Jv(i){let t=new qv,e=Yv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new Jt,a=new Jt;function o(c){let h=0,u=0,d=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let f=0,m=0,v=0,p=0,g=0,y=0,w=0,_=0,T=0,E=0,x=0,S=0,I=0,A=0;c.sort(Zv);for(let N=0,F=c.length;N<F;N++){let R=c[N],U=R.color,k=R.intensity,B=R.distance,K=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Wi?K=R.shadow.map.texture:K=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=U.r*k,u+=U.g*k,d+=U.b*k;else if(R.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(R.sh.coefficients[H],k);A++}else if(R.isSunLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Y=R.shadow,j=e.get(R);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[m]=j,n.sunShadowMap[m]=K;let nt=Y.getViewportCount();for(let wt=0;wt<nt;wt++)n.sunShadowMatrix[v+wt]=Y.getMatrix(wt),n.sunShadowCascade[v+wt]=Y._cascadeData[wt];v+=nt,m++}n.sun[f]=H,f++}else if(R.isDirectionalLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Y=R.shadow,j=e.get(R);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize=Y.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=K,n.directionalShadowMatrix[p]=R.shadow.matrix,T++}n.directional[p]=H,p++}else if(R.isSpotLight){let H=t.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(U).multiplyScalar(k),H.distance=B,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,n.spot[y]=H;let Y=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,Y.updateMatrices(R),R.castShadow&&I++),n.spotLightMatrix[y]=Y.matrix,R.castShadow){let j=e.get(R);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize=Y.mapSize,n.spotShadow[y]=j,n.spotShadowMap[y]=K,x++}y++}else if(R.isRectAreaLight){let H=t.get(R);H.color.copy(U).multiplyScalar(k),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),n.rectArea[w]=H,w++}else if(R.isPointLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){let Y=R.shadow,j=e.get(R);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize=Y.mapSize,j.shadowCameraNear=Y.camera.near,j.shadowCameraFar=Y.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=R.shadow.matrix,E++}n.point[g]=H,g++}else if(R.isHemisphereLight){let H=t.get(R);H.skyColor.copy(R.color).multiplyScalar(k),H.groundColor.copy(R.groundColor).multiplyScalar(k),n.hemi[_]=H,_++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.sunLength!==f||P.directionalLength!==p||P.pointLength!==g||P.spotLength!==y||P.rectAreaLength!==w||P.hemiLength!==_||P.numSunShadows!==m||P.numDirectionalShadows!==T||P.numPointShadows!==E||P.numSpotShadows!==x||P.numSpotMaps!==S||P.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=p,n.spot.length=y,n.rectArea.length=w,n.point.length=g,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=A,P.sunLength=f,P.directionalLength=p,P.pointLength=g,P.spotLength=y,P.rectAreaLength=w,P.hemiLength=_,P.numSunShadows=m,P.numDirectionalShadows=T,P.numPointShadows=E,P.numSpotShadows=x,P.numSpotMaps=S,P.numLightProbes=A,n.version=$v++)}function l(c,h){let u=0,d=0,f=0,m=0,v=0,p=0,g=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let _=c[y];if(_.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(_.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),m++}else if(_.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function Yf(i){let t=new Jv(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Kv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Yf(i),t.set(s,[o])):r>=a.length?(o=new Yf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ty=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],ey=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],$f=new Jt,ma=new L,Vh=new L;function ny(i,t,e){let n=new bn,s=new ht,r=new ht,a=new xe,o=new as,l=new No,c={},h=e.maxTextureSize,u={[Gi]:je,[je]:Gi,[Qe]:Qe},d=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:jv,fragmentShader:Qv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ie;m.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new fe(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ls;let g=this.type;this.render=function(E,x,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Ud&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ls);let I=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(cs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let F=g!==this.type;F&&x.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(U=>U.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,U=E.length;R<U;R++){let k=E[R],B=k.shadow;if(B===void 0){qt("WebGLShadowMap:",k,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let K=B.getFrameExtents();s.multiply(K),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,B.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=H,B.map===null||F===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===js){if(k.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new _n(s.x,s.y,{format:Wi,type:ti,minFilter:be,magFilter:be,generateMipmaps:!1}),B.map.texture.name=k.name+".shadowMap",B.map.depthTexture=new Ai(s.x,s.y,wn),B.map.depthTexture.name=k.name+".shadowMapDepth",B.map.depthTexture.format=Ei,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ye,B.map.depthTexture.magFilter=Ye}else k.isPointLight?(B.map=new xa(s.x),B.map.depthTexture=new kr(s.x,Qn)):(B.map=new _n(s.x,s.y),B.map.depthTexture=new Ai(s.x,s.y,Qn)),B.map.depthTexture.name=k.name+".shadowMap",B.map.depthTexture.format=Ei,this.type===ls?(B.map.depthTexture.compareFunction=H?Ah:Th,B.map.depthTexture.minFilter=be,B.map.depthTexture.magFilter=be):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ye,B.map.depthTexture.magFilter=Ye);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let Y=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();k.isPointLight!==!0&&B.updateMatrices(k,S);let j=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let nt=0;nt<Y;nt++){let wt=B.getCamera(nt);if(k.isPointLight){let q=B.camera,ut=B.matrix,Pt=k.distance||q.far;Pt!==q.far&&(q.far=Pt,q.updateProjectionMatrix()),ma.setFromMatrixPosition(k.matrixWorld),q.position.copy(ma),Vh.copy(q.position),Vh.add(ty[nt]),q.up.copy(ey[nt]),q.lookAt(Vh),q.updateMatrixWorld(),ut.makeTranslation(-ma.x,-ma.y,-ma.z),$f.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),B._frustum.setFromProjectionMatrix($f,q.coordinateSystem,q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,nt),i.clear();else{nt===0&&(i.setRenderTarget(B.map),i.clear());let q=B.getViewport(nt);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),N.viewport(a)}n=B.getFrustum(nt),_(x,S,wt,k,j,this.type)}B.isPointLightShadow!==!0&&this.type===js&&y(B,S),B.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(I,A,P)};function y(E,x){let S=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new _n(s.x,s.y,{format:Wi,type:ti}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,S,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,S,f,v,null)}function w(E,x,S,I){let A=null,P=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)A=P;else if(A=S.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=A.uuid,F=x.uuid,R=c[N];R===void 0&&(R={},c[N]=R);let U=R[F];U===void 0&&(U=A.clone(),R[F]=U,x.addEventListener("dispose",T)),A=U}if(A.visible=x.visible,A.wireframe=x.wireframe,I===js?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=i.properties.get(A);N.light=S}return A}function _(E,x,S,I,A,P){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&P===js)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let R=t.update(E),U=E.material;if(Array.isArray(U)){let k=R.groups;for(let B=0,K=k.length;B<K;B++){let H=k[B],Y=U[H.materialIndex];if(Y&&Y.visible){let j=w(E,Y,I,P);E.onBeforeShadow(i,E,x,S,R,j,H),i.renderBufferDirect(S,null,R,j,E,H),E.onAfterShadow(i,E,x,S,R,j,H)}}}else if(U.visible){let k=w(E,U,I,P);E.onBeforeShadow(i,E,x,S,R,k,null),i.renderBufferDirect(S,null,R,k,E,null),E.onAfterShadow(i,E,x,S,R,k,null)}}let F=E.children;for(let R=0,U=F.length;R<U;R++)_(F[R],x,S,I,A,P)}function T(E){E.target.removeEventListener("dispose",T);for(let S in c){let I=c[S],A=E.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function iy(i,t){function e(){let D=!1,tt=new xe,$=null,vt=new xe(0,0,0,0);return{setMask:function(ct){$!==ct&&!D&&(i.colorMask(ct,ct,ct,ct),$=ct)},setLocked:function(ct){D=ct},setClear:function(ct,mt,Ht,re,ot){ot===!0&&(ct*=re,mt*=re,Ht*=re),tt.set(ct,mt,Ht,re),vt.equals(tt)===!1&&(i.clearColor(ct,mt,Ht,re),vt.copy(tt))},reset:function(){D=!1,$=null,vt.set(-1,0,0,0)}}}function n(){let D=!1,tt=!1,$=null,vt=null,ct=null;return{setReversed:function(mt){if(tt!==mt){let Ht=t.get("EXT_clip_control");mt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),tt=mt;let re=ct;ct=null,this.setClear(re)}},getReversed:function(){return tt},setTest:function(mt){mt?gt(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(mt){$!==mt&&!D&&(i.depthMask(mt),$=mt)},setFunc:function(mt){if(tt&&(mt=xf[mt]),vt!==mt){switch(mt){case uo:i.depthFunc(i.NEVER);break;case fo:i.depthFunc(i.ALWAYS);break;case po:i.depthFunc(i.LESS);break;case Fs:i.depthFunc(i.LEQUAL);break;case mo:i.depthFunc(i.EQUAL);break;case go:i.depthFunc(i.GEQUAL);break;case xo:i.depthFunc(i.GREATER);break;case _o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=mt}},setLocked:function(mt){D=mt},setClear:function(mt){ct!==mt&&(ct=mt,tt&&(mt=1-mt),i.clearDepth(mt))},reset:function(){D=!1,$=null,vt=null,ct=null,tt=!1}}}function s(){let D=!1,tt=null,$=null,vt=null,ct=null,mt=null,Ht=null,re=null,ot=null;return{setTest:function(Wt){D||(Wt?gt(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(Wt){tt!==Wt&&!D&&(i.stencilMask(Wt),tt=Wt)},setFunc:function(Wt,se,Tt){($!==Wt||vt!==se||ct!==Tt)&&(i.stencilFunc(Wt,se,Tt),$=Wt,vt=se,ct=Tt)},setOp:function(Wt,se,Tt){(mt!==Wt||Ht!==se||re!==Tt)&&(i.stencilOp(Wt,se,Tt),mt=Wt,Ht=se,re=Tt)},setLocked:function(Wt){D=Wt},setClear:function(Wt){ot!==Wt&&(i.clearStencil(Wt),ot=Wt)},reset:function(){D=!1,tt=null,$=null,vt=null,ct=null,mt=null,Ht=null,re=null,ot=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],v=null,p=!1,g=null,y=null,w=null,_=null,T=null,E=null,x=null,S=new te(0,0,0),I=0,A=!1,P=null,N=null,F=null,R=null,U=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,K=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=K>=2);let Y=null,j={},nt=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),q=new xe().fromArray(nt),ut=new xe().fromArray(wt);function Pt(D,tt,$,vt){let ct=new Uint8Array(4),mt=i.createTexture();i.bindTexture(D,mt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<$;Ht++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(tt+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return mt}let kt={};kt[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),kt[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),kt[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(i.DEPTH_TEST),a.setFunc(Fs),dt(!1),st(oh),gt(i.CULL_FACE),at(cs);function gt(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Vt(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Mt(D,tt){return d[D]!==tt?(i.bindFramebuffer(D,tt),d[D]=tt,D===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=tt),D===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function xt(D,tt){let $=m,vt=!1;if(D){$=f.get(tt),$===void 0&&($=[],f.set(tt,$));let ct=D.textures;if($.length!==ct.length||$[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Ht=ct.length;mt<Ht;mt++)$[mt]=i.COLOR_ATTACHMENT0+mt;$.length=ct.length,vt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,vt=!0);vt&&i.drawBuffers($)}function It(D){return v!==D?(i.useProgram(D),v=D,!0):!1}let Lt={[hs]:i.FUNC_ADD,[zd]:i.FUNC_SUBTRACT,[Bd]:i.FUNC_REVERSE_SUBTRACT};Lt[kd]=i.MIN,Lt[Hd]=i.MAX;let Z={[Vd]:i.ZERO,[Gd]:i.ONE,[Wd]:i.SRC_COLOR,[uh]:i.SRC_ALPHA,[Jd]:i.SRC_ALPHA_SATURATE,[$d]:i.DST_COLOR,[qd]:i.DST_ALPHA,[Xd]:i.ONE_MINUS_SRC_COLOR,[dh]:i.ONE_MINUS_SRC_ALPHA,[Zd]:i.ONE_MINUS_DST_COLOR,[Yd]:i.ONE_MINUS_DST_ALPHA,[Kd]:i.CONSTANT_COLOR,[jd]:i.ONE_MINUS_CONSTANT_COLOR,[Qd]:i.CONSTANT_ALPHA,[tf]:i.ONE_MINUS_CONSTANT_ALPHA};function at(D,tt,$,vt,ct,mt,Ht,re,ot,Wt){if(D===cs){p===!0&&(Vt(i.BLEND),p=!1);return}if(p===!1&&(gt(i.BLEND),p=!0),D!==Od){if(D!==g||Wt!==A){if((y!==hs||T!==hs)&&(i.blendEquation(i.FUNC_ADD),y=hs,T=hs),Wt)switch(D){case Qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lh:i.blendFunc(i.ONE,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",D);break}else switch(D){case Qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ch:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hh:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",D);break}w=null,_=null,E=null,x=null,S.set(0,0,0),I=0,g=D,A=Wt}return}ct=ct||tt,mt=mt||$,Ht=Ht||vt,(tt!==y||ct!==T)&&(i.blendEquationSeparate(Lt[tt],Lt[ct]),y=tt,T=ct),($!==w||vt!==_||mt!==E||Ht!==x)&&(i.blendFuncSeparate(Z[$],Z[vt],Z[mt],Z[Ht]),w=$,_=vt,E=mt,x=Ht),(re.equals(S)===!1||ot!==I)&&(i.blendColor(re.r,re.g,re.b,ot),S.copy(re),I=ot),g=D,A=!1}function it(D,tt){D.side===Qe?Vt(i.CULL_FACE):gt(i.CULL_FACE);let $=D.side===je;tt&&($=!$),dt($),D.blending===Qs&&D.transparent===!1?at(cs):at(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let vt=D.stencilWrite;o.setTest(vt),vt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ct(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function dt(D){P!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),P=D)}function st(D){D!==Nd?(gt(i.CULL_FACE),D!==N&&(D===oh?i.cullFace(i.BACK):D===Fd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),N=D}function Nt(D){D!==F&&(B&&i.lineWidth(D),F=D)}function Ct(D,tt,$){D?(gt(i.POLYGON_OFFSET_FILL),(R!==tt||U!==$)&&(R=tt,U=$,a.getReversed()&&(tt=-tt,$=-$),i.polygonOffset(tt,$))):Vt(i.POLYGON_OFFSET_FILL)}function zt(D){D?gt(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function $t(D){D===void 0&&(D=i.TEXTURE0+k-1),Y!==D&&(i.activeTexture(D),Y=D)}function Zt(D,tt,$){$===void 0&&(Y===null?$=i.TEXTURE0+k-1:$=Y);let vt=j[$];vt===void 0&&(vt={type:void 0,texture:void 0},j[$]=vt),(vt.type!==D||vt.texture!==tt)&&(Y!==$&&(i.activeTexture($),Y=$),i.bindTexture(D,tt||kt[D]),vt.type=D,vt.texture=tt)}function O(){let D=j[Y];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function le(){try{i.compressedTexImage2D(...arguments)}catch(D){Kt("WebGLState:",D)}}function Bt(){try{i.compressedTexImage3D(...arguments)}catch(D){Kt("WebGLState:",D)}}function me(){try{i.texSubImage2D(...arguments)}catch(D){Kt("WebGLState:",D)}}function lt(){try{i.texSubImage3D(...arguments)}catch(D){Kt("WebGLState:",D)}}function Ee(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Kt("WebGLState:",D)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Kt("WebGLState:",D)}}function jt(){try{i.texStorage2D(...arguments)}catch(D){Kt("WebGLState:",D)}}function C(){try{i.texStorage3D(...arguments)}catch(D){Kt("WebGLState:",D)}}function M(){try{i.texImage2D(...arguments)}catch(D){Kt("WebGLState:",D)}}function G(){try{i.texImage3D(...arguments)}catch(D){Kt("WebGLState:",D)}}function rt(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function et(D,tt){u[D]!==tt&&(i.pixelStorei(D,tt),u[D]=tt)}function pt(D){q.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),q.copy(D))}function St(D){ut.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ut.copy(D))}function J(D,tt){let $=c.get(tt);$===void 0&&($=new WeakMap,c.set(tt,$));let vt=$.get(D);vt===void 0&&(vt=i.getUniformBlockIndex(tt,D.name),i.uniformBlockBinding(tt,vt,vt),$.set(D,vt))}function Q(D,tt,$){let ct=c.get(tt).get(D);l[ct]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,$),l[ct]=$)}function _t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,j={},d={},l={},f=new WeakMap,m=[],v=null,p=!1,g=null,y=null,w=null,_=null,T=null,E=null,x=null,S=new te(0,0,0),I=0,A=!1,P=null,N=null,F=null,R=null,U=null,q.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:gt,disable:Vt,bindFramebuffer:Mt,drawBuffers:xt,useProgram:It,setBlending:at,setMaterial:it,setFlipSided:dt,setCullFace:st,setLineWidth:Nt,setPolygonOffset:Ct,setScissorTest:zt,activeTexture:$t,bindTexture:Zt,unbindTexture:O,compressedTexImage2D:le,compressedTexImage3D:Bt,texImage2D:M,texImage3D:G,pixelStorei:et,getParameter:rt,updateUBOMapping:J,uniformBlockBinding:Q,texStorage2D:jt,texStorage3D:C,texSubImage2D:me,texSubImage3D:lt,compressedTexSubImage2D:Ee,compressedTexSubImage3D:Xt,scissor:pt,viewport:St,reset:_t}}function sy(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,v=new FinalizationRegistry(C=>m.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,M){return p?new OffscreenCanvas(C,M):zs("canvas")}function y(C,M,G){let rt=1,et=jt(C);if((et.width>G||et.height>G)&&(rt=G/Math.max(et.width,et.height)),rt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let pt=Math.floor(rt*et.width),St=Math.floor(rt*et.height);d===void 0&&(d=g(pt,St));let J=M?g(pt,St):d;return J.width=pt,J.height=St,J.getContext("2d").drawImage(C,0,0,pt,St),qt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+pt+"x"+St+")."),J}else return"data"in C&&qt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function w(C){return C.generateMipmaps}function _(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(C,M,G,rt,et,pt=!1){if(C!==null){if(i[C]!==void 0)return i[C];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let St;rt&&(St=t.get("EXT_texture_norm16"),St||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=M;if(M===i.RED&&(G===i.FLOAT&&(J=i.R32F),G===i.HALF_FLOAT&&(J=i.R16F),G===i.UNSIGNED_BYTE&&(J=i.R8),G===i.UNSIGNED_SHORT&&St&&(J=St.R16_EXT),G===i.SHORT&&St&&(J=St.R16_SNORM_EXT)),M===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.R8UI),G===i.UNSIGNED_SHORT&&(J=i.R16UI),G===i.UNSIGNED_INT&&(J=i.R32UI),G===i.BYTE&&(J=i.R8I),G===i.SHORT&&(J=i.R16I),G===i.INT&&(J=i.R32I)),M===i.RG&&(G===i.FLOAT&&(J=i.RG32F),G===i.HALF_FLOAT&&(J=i.RG16F),G===i.UNSIGNED_BYTE&&(J=i.RG8),G===i.UNSIGNED_SHORT&&St&&(J=St.RG16_EXT),G===i.SHORT&&St&&(J=St.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RG8UI),G===i.UNSIGNED_SHORT&&(J=i.RG16UI),G===i.UNSIGNED_INT&&(J=i.RG32UI),G===i.BYTE&&(J=i.RG8I),G===i.SHORT&&(J=i.RG16I),G===i.INT&&(J=i.RG32I)),M===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGB8UI),G===i.UNSIGNED_SHORT&&(J=i.RGB16UI),G===i.UNSIGNED_INT&&(J=i.RGB32UI),G===i.BYTE&&(J=i.RGB8I),G===i.SHORT&&(J=i.RGB16I),G===i.INT&&(J=i.RGB32I)),M===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),G===i.UNSIGNED_INT&&(J=i.RGBA32UI),G===i.BYTE&&(J=i.RGBA8I),G===i.SHORT&&(J=i.RGBA16I),G===i.INT&&(J=i.RGBA32I)),M===i.RGB&&(G===i.UNSIGNED_SHORT&&St&&(J=St.RGB16_EXT),G===i.SHORT&&St&&(J=St.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),M===i.RGBA){let Q=pt?Ir:de.getTransfer(et);G===i.FLOAT&&(J=i.RGBA32F),G===i.HALF_FLOAT&&(J=i.RGBA16F),G===i.UNSIGNED_BYTE&&(J=Q===ve?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&St&&(J=St.RGBA16_EXT),G===i.SHORT&&St&&(J=St.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(C,M){let G;return C?M===null||M===Qn||M===ds?G=i.DEPTH24_STENCIL8:M===wn?G=i.DEPTH32F_STENCIL8:M===er&&(G=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Qn||M===ds?G=i.DEPTH_COMPONENT24:M===wn?G=i.DEPTH_COMPONENT32F:M===er&&(G=i.DEPTH_COMPONENT16),G}function S(C,M){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ye&&C.minFilter!==be?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function I(C){let M=new WeakRef(C);n.get(C).__ref=M,m.add(M),v.register(C,M,M)}function A(C){let M=n.get(C).__ref;M!==void 0&&(m.delete(M),v.unregister(M))}function P(C){F(C.target)}function N(C){R(C.target)}function F(C){C.removeEventListener("dispose",P),A(C),k(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function R(C){C.removeEventListener("dispose",N),A(C),K(C)}function U(){for(let C of m){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?R(M):F(M))}m.clear(),u.clear()}function k(C){let M=n.get(C);if(M.__webglInit===void 0)return;let G=C.source,rt=f.get(G);if(rt){let et=rt[M.__cacheKey];et.usedTimes--,et.usedTimes===0&&B(C),Object.keys(rt).length===0&&f.delete(G)}n.remove(C)}function B(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let G=C.source,rt=f.get(G);delete rt[M.__cacheKey],a.memory.textures--}function K(C){let M=n.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&F(G),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(M.__webglFramebuffer[et]))for(let pt=0;pt<M.__webglFramebuffer[et].length;pt++)i.deleteFramebuffer(M.__webglFramebuffer[et][pt]);else i.deleteFramebuffer(M.__webglFramebuffer[et]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[et])}else{if(Array.isArray(M.__webglFramebuffer))for(let et=0;et<M.__webglFramebuffer.length;et++)i.deleteFramebuffer(M.__webglFramebuffer[et]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let et=0;et<M.__webglColorRenderbuffer.length;et++)M.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[et]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let rt=C.textures;for(let et=0,pt=rt.length;et<pt;et++){let St=n.get(rt[et]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),a.memory.textures--),n.remove(rt[et])}n.remove(C)}let H=0;function Y(){H=0}function j(){return H}function nt(C){H=C}function wt(){let C=H;return C>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,C}function q(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function ut(C,M){let G=n.get(C);if(C.isVideoTexture&&Ee(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let rt=C.image;if(rt===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{it(G,C,M);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+M)}function Pt(C,M){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){it(G,C,M);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+M)}function kt(C,M){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){it(G,C,M);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+M)}function gt(C,M){let G=n.get(C);if(C.version>0&&G.__version!==C.version){dt(G,C,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+M)}let Vt={[Sn]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[Us]:i.MIRRORED_REPEAT},Mt={[Ye]:i.NEAREST,[rf]:i.NEAREST_MIPMAP_NEAREST,[oa]:i.NEAREST_MIPMAP_LINEAR,[be]:i.LINEAR,[Ko]:i.LINEAR_MIPMAP_NEAREST,[ze]:i.LINEAR_MIPMAP_LINEAR},xt={[cf]:i.NEVER,[Rh]:i.ALWAYS,[hf]:i.LESS,[Th]:i.LEQUAL,[uf]:i.EQUAL,[Ah]:i.GEQUAL,[df]:i.GREATER,[ff]:i.NOTEQUAL};function It(C,M){if(M.type===wn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===be||M.magFilter===Ko||M.magFilter===oa||M.magFilter===ze||M.minFilter===be||M.minFilter===Ko||M.minFilter===oa||M.minFilter===ze)&&qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Vt[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Vt[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Vt[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Mt[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Mt[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,xt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ye||M.minFilter!==oa&&M.minFilter!==ze||M.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Lt(C,M){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",P),I(M));let rt=M.source,et=f.get(rt);et===void 0&&(et={},f.set(rt,et));let pt=q(M);if(pt!==C.__cacheKey){et[pt]===void 0&&(et[pt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),et[pt].usedTimes++;let St=et[C.__cacheKey];St!==void 0&&(et[C.__cacheKey].usedTimes--,St.usedTimes===0&&B(M)),C.__cacheKey=pt,C.__webglTexture=et[pt].texture}return G}function Z(C,M,G){return Math.floor(Math.floor(C/G)/M)}function at(C,M,G,rt){let pt=C.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,G,rt,M.data);else{pt.sort((D,tt)=>D.start-tt.start);let St=0;for(let D=1;D<pt.length;D++){let tt=pt[St],$=pt[D],vt=tt.start+tt.count,ct=Z($.start,M.width,4),mt=Z(tt.start,M.width,4);$.start<=vt+1&&ct===mt&&Z($.start+$.count-1,M.width,4)===ct?tt.count=Math.max(tt.count,$.start+$.count-tt.start):(++St,pt[St]=$)}pt.length=St+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),_t=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let D=0,tt=pt.length;D<tt;D++){let $=pt[D],vt=Math.floor($.start/4),ct=Math.ceil($.count/4),mt=vt%M.width,Ht=Math.floor(vt/M.width),re=ct,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ht),e.texSubImage2D(i.TEXTURE_2D,0,mt,Ht,re,ot,G,rt,M.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t)}}function it(C,M,G){let rt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(rt=i.TEXTURE_3D);let et=Lt(C,M),pt=M.source;e.bindTexture(rt,C.__webglTexture,i.TEXTURE0+G);let St=n.get(pt);if(pt.version!==St.__version||et===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ot=de.getPrimaries(de.workingColorSpace),Wt=M.colorSpace===Un?null:de.getPrimaries(M.colorSpace),se=M.colorSpace===Un||ot===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let Q=y(M.image,!1,s.maxTextureSize);Q=Xt(M,Q);let _t=r.convert(M.format,M.colorSpace),D=r.convert(M.type),tt=E(M.internalFormat,_t,D,M.normalized,M.colorSpace,M.isVideoTexture);It(rt,M);let $,vt=M.mipmaps,ct=M.isVideoTexture!==!0,mt=St.__version===void 0||et===!0,Ht=pt.dataReady,re=S(M,Q);if(M.isDepthTexture)tt=x(M.format===Ri,M.type),mt&&(ct?e.texStorage2D(i.TEXTURE_2D,1,tt,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,tt,Q.width,Q.height,0,_t,D,null));else if(M.isDataTexture)if(vt.length>0){ct&&mt&&e.texStorage2D(i.TEXTURE_2D,re,tt,vt[0].width,vt[0].height);for(let ot=0,Wt=vt.length;ot<Wt;ot++)$=vt[ot],ct?Ht&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,$.width,$.height,_t,D,$.data):e.texImage2D(i.TEXTURE_2D,ot,tt,$.width,$.height,0,_t,D,$.data);M.generateMipmaps=!1}else ct?(mt&&e.texStorage2D(i.TEXTURE_2D,re,tt,Q.width,Q.height),Ht&&at(M,Q,_t,D)):e.texImage2D(i.TEXTURE_2D,0,tt,Q.width,Q.height,0,_t,D,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ct&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,tt,vt[0].width,vt[0].height,Q.depth);for(let ot=0,Wt=vt.length;ot<Wt;ot++)if($=vt[ot],M.format!==dn)if(_t!==null)if(ct){if(Ht)if(M.layerUpdates.size>0){let se=Fh($.width,$.height,M.format,M.type);for(let Tt of M.layerUpdates){let Me=$.data.subarray(Tt*se/$.data.BYTES_PER_ELEMENT,(Tt+1)*se/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,Tt,$.width,$.height,1,_t,Me)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,$.width,$.height,Q.depth,_t,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,tt,$.width,$.height,Q.depth,0,$.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?Ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,$.width,$.height,Q.depth,_t,D,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,tt,$.width,$.height,Q.depth,0,_t,D,$.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ct&&mt&&e.texStorage2D(i.TEXTURE_2D,re,tt,vt[0].width,vt[0].height);for(let ot=0,Wt=vt.length;ot<Wt;ot++)$=vt[ot],M.format!==dn?_t!==null?ct?Ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,$.width,$.height,_t,$.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,tt,$.width,$.height,0,$.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?Ht&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,$.width,$.height,_t,D,$.data):e.texImage2D(i.TEXTURE_2D,ot,tt,$.width,$.height,0,_t,D,$.data)}else if(M.isDataArrayTexture)if(ct){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,tt,Q.width,Q.height,Q.depth),Ht)if(M.layerUpdates.size>0){let ot=Fh(Q.width,Q.height,M.format,M.type);for(let Wt of M.layerUpdates){let se=Q.data.subarray(Wt*ot/Q.data.BYTES_PER_ELEMENT,(Wt+1)*ot/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,Q.width,Q.height,1,_t,D,se)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,_t,D,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,tt,Q.width,Q.height,Q.depth,0,_t,D,Q.data);else if(M.isData3DTexture)ct?(mt&&e.texStorage3D(i.TEXTURE_3D,re,tt,Q.width,Q.height,Q.depth),Ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,_t,D,Q.data)):e.texImage3D(i.TEXTURE_3D,0,tt,Q.width,Q.height,Q.depth,0,_t,D,Q.data);else if(M.isFramebufferTexture){if(mt)if(ct)e.texStorage2D(i.TEXTURE_2D,re,tt,Q.width,Q.height);else{let ot=Q.width,Wt=Q.height;for(let se=0;se<re;se++)e.texImage2D(i.TEXTURE_2D,se,tt,ot,Wt,0,_t,D,null),ot>>=1,Wt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let ot=i.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),Q.parentNode!==ot){ot.appendChild(Q),u.add(M),ot.onpaint=Wt=>{let se=Wt.changedElements;for(let Tt of u)se.includes(Tt.image)&&(Tt.needsUpdate=!0)},ot.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{let se=i.RGBA,Tt=i.RGBA,Me=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,se,Tt,Me,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(ct&&mt){let ot=jt(vt[0]);e.texStorage2D(i.TEXTURE_2D,re,tt,ot.width,ot.height)}for(let ot=0,Wt=vt.length;ot<Wt;ot++)$=vt[ot],ct?Ht&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,_t,D,$):e.texImage2D(i.TEXTURE_2D,ot,tt,_t,D,$);M.generateMipmaps=!1}else if(ct){if(mt){let ot=jt(Q);e.texStorage2D(i.TEXTURE_2D,re,tt,ot.width,ot.height)}Ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,D,Q)}else e.texImage2D(i.TEXTURE_2D,0,tt,_t,D,Q);w(M)&&M.mipmapsAutoUpdate===!0&&_(rt),St.__version=pt.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function dt(C,M,G){if(M.image.length!==6)return;let rt=Lt(C,M),et=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);let pt=n.get(et);if(et.version!==pt.__version||rt===!0){e.activeTexture(i.TEXTURE0+G);let St=de.getPrimaries(de.workingColorSpace),J=M.colorSpace===Un?null:de.getPrimaries(M.colorSpace),Q=M.colorSpace===Un||St===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let _t=M.isCompressedTexture||M.image[0].isCompressedTexture,D=M.image[0]&&M.image[0].isDataTexture,tt=[];for(let Tt=0;Tt<6;Tt++)!_t&&!D?tt[Tt]=y(M.image[Tt],!0,s.maxCubemapSize):tt[Tt]=D?M.image[Tt].image:M.image[Tt],tt[Tt]=Xt(M,tt[Tt]);let $=tt[0],vt=r.convert(M.format,M.colorSpace),ct=r.convert(M.type),mt=E(M.internalFormat,vt,ct,M.normalized,M.colorSpace),Ht=M.isVideoTexture!==!0,re=pt.__version===void 0||rt===!0,ot=et.dataReady,Wt=S(M,$);It(i.TEXTURE_CUBE_MAP,M);let se;if(M.isDepthTexture){if(mt=x(M.format===Ri,M.type),re)if(Ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,$.width,$.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,mt,$.width,$.height,0,vt,ct,null)}else if(_t){Ht&&re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,mt,$.width,$.height);for(let Tt=0;Tt<6;Tt++){se=tt[Tt].mipmaps;for(let Me=0;Me<se.length;Me++){let We=se[Me];M.format!==dn?vt!==null?Ht?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Me,0,0,We.width,We.height,vt,We.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Me,mt,We.width,We.height,0,We.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Me,0,0,We.width,We.height,vt,ct,We.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Me,mt,We.width,We.height,0,vt,ct,We.data)}}}else{if(se=M.mipmaps,Ht&&re){se.length>0&&Wt++;let Tt=jt(tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,mt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(D){Ht?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,tt[Tt].width,tt[Tt].height,vt,ct,tt[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,mt,tt[Tt].width,tt[Tt].height,0,vt,ct,tt[Tt].data);for(let Me=0;Me<se.length;Me++){let Ii=se[Me].image[Tt].image;Ht?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Me+1,0,0,Ii.width,Ii.height,vt,ct,Ii.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Me+1,mt,Ii.width,Ii.height,0,vt,ct,Ii.data)}}else{Ht?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,vt,ct,tt[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,mt,vt,ct,tt[Tt]);for(let Me=0;Me<se.length;Me++){let We=se[Me];Ht?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Me+1,0,0,vt,ct,We.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Me+1,mt,vt,ct,We.image[Tt])}}}w(M)&&M.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),pt.__version=et.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function st(C,M,G,rt,et,pt){let St=r.convert(G.format,G.colorSpace),J=r.convert(G.type),Q=E(G.internalFormat,St,J,G.normalized,G.colorSpace),_t=n.get(M),D=n.get(G);if(D.__renderTarget=M,!_t.__hasExternalTextures){let tt=Math.max(1,M.width>>pt),$=Math.max(1,M.height>>pt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,pt,Q,tt,$,M.depth,0,St,J,null):e.texImage2D(et,pt,Q,tt,$,0,St,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),lt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,et,D.__webglTexture,0,me(M)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,et,D.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(C,M,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let rt=M.depthTexture,et=rt&&rt.isDepthTexture?rt.type:null,pt=x(M.stencilBuffer,et),St=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(M),pt,M.width,M.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(M),pt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,pt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,C)}else{let rt=M.textures;for(let et=0;et<rt.length;et++){let pt=rt[et],St=r.convert(pt.format,pt.colorSpace),J=r.convert(pt.type),Q=E(pt.internalFormat,St,J,pt.normalized,pt.colorSpace);lt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(M),Q,M.width,M.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(M),Q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Q,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(C,M,G){let rt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(M.depthTexture);et.__renderTarget=M;let pt=rt?M.depthTexture.image[0]:M.depthTexture.image;(!et.__webglTexture||pt.width!==M.width||pt.height!==M.height)&&(pt.width=M.width,pt.height=M.height,M.depthTexture.needsUpdate=!0),rt?gt(M.depthTexture,0):ut(M.depthTexture,0);let St=et.__webglTexture,J=me(M),Q=rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,_t=M.depthTexture.format===Ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ei)lt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,Q,St,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,_t,Q,St,0);else if(M.depthTexture.format===Ri)lt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,Q,St,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,_t,Q,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function zt(C){let M=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let rt=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),rt){let et=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,rt.removeEventListener("dispose",et)};rt.addEventListener("dispose",et),M.__depthDisposeCallback=et}M.__boundDepthTexture=rt}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(G)for(let rt=0;rt<6;rt++)Ct(M.__webglFramebuffer[rt],C,rt);else C.texture.mipmaps.length>0?Ct(M.__webglFramebuffer[0],C,0):Ct(M.__webglFramebuffer,C,0);else if(G){M.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[rt]),M.__webglDepthbuffer[rt]===void 0)M.__webglDepthbuffer[rt]=i.createRenderbuffer(),Nt(M.__webglDepthbuffer[rt],C,!1);else{let et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=M.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,pt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Nt(M.__webglDepthbuffer,C,!1);else{let et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(C,M,G){let rt=n.get(C);M!==void 0&&st(rt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&zt(C)}function Zt(C){let M=C.texture,G=n.get(C),rt=n.get(M);C.addEventListener("dispose",N),I(C);let et=C.textures,pt=C.isWebGLCubeRenderTarget===!0,St=et.length>1;if(St||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=M.version,a.memory.textures++),pt){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(M.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let Q=0;Q<M.mipmaps.length;Q++)G.__webglFramebuffer[J][Q]=i.createFramebuffer()}else G.__webglFramebuffer[J]=i.createFramebuffer()}else{if(M.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<M.mipmaps.length;J++)G.__webglFramebuffer[J]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(St)for(let J=0,Q=et.length;J<Q;J++){let _t=n.get(et[J]);_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&lt(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<et.length;J++){let Q=et[J];G.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let _t=r.convert(Q.format,Q.colorSpace),D=r.convert(Q.type),tt=E(Q.internalFormat,_t,D,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),$=me(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,tt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,G.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Nt(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),It(i.TEXTURE_CUBE_MAP,M);for(let J=0;J<6;J++)if(M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)st(G.__webglFramebuffer[J][Q],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else st(G.__webglFramebuffer[J],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(M)?_(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(St){for(let J=0,Q=et.length;J<Q;J++){let _t=et[J],D=n.get(_t),tt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(tt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,D.__webglTexture),It(tt,_t),st(G.__webglFramebuffer,C,_t,i.COLOR_ATTACHMENT0+J,tt,0),w(_t)&&_(tt)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,rt.__webglTexture),It(J,M),M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)st(G.__webglFramebuffer[Q],C,M,i.COLOR_ATTACHMENT0,J,Q);else st(G.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,J,0);w(M)?_(J):M.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&zt(C)}function O(C){let M=C.textures;for(let G=0,rt=M.length;G<rt;G++){let et=M[G];if(w(et)&&et.mipmapsAutoUpdate===!0){let pt=T(C),St=n.get(et).__webglTexture;e.bindTexture(pt,St),_(pt),e.unbindTexture()}}}let le=[];function Bt(C){if(C.samples>0){if(lt(C)===!1){let M=C.textures,G=C.width,rt=C.height,et=i.COLOR_BUFFER_BIT,pt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(C),J=M.length>1;if(J)for(let _t=0;_t<M.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let _t=0;_t<M.length;_t++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[_t]);let D=n.get(M[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,G,rt,0,0,G,rt,et,i.NEAREST),l===!0&&(le.length=0,le.push(i.COLOR_ATTACHMENT0+_t),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&le.push(pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let _t=0;_t<M.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,St.__webglColorRenderbuffer[_t]);let D=n.get(M[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,D,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function me(C){return Math.min(s.maxSamples,C.samples)}function lt(C){let M=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ee(C){let M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function Xt(C,M){let G=C.colorSpace,rt=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Pr&&G!==Un&&(de.getTransfer(G)===ve?(rt!==dn||et!==un)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",G)),M}function jt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=wt,this.resetTextureUnits=Y,this.getTextureUnits=j,this.setTextureUnits=nt,this.setTexture2D=ut,this.setTexture2DArray=Pt,this.setTexture3D=kt,this.setTextureCube=gt,this.rebindTextures=$t,this.setupRenderTarget=Zt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=lt,this.dispose=U}function ry(i,t){function e(n,s=Un){let r,a=de.getTransfer(s);if(n===un)return i.UNSIGNED_BYTE;if(n===Qo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yh)return i.BYTE;if(n===Mh)return i.SHORT;if(n===er)return i.UNSIGNED_SHORT;if(n===jo)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===ti)return i.HALF_FLOAT;if(n===wh)return i.ALPHA;if(n===Eh)return i.RGB;if(n===dn)return i.RGBA;if(n===Ei)return i.DEPTH_COMPONENT;if(n===Ri)return i.DEPTH_STENCIL;if(n===nr)return i.RED;if(n===el)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===nl)return i.RG_INTEGER;if(n===il)return i.RGBA_INTEGER;if(n===la||n===ca||n===ha||n===ua)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sl||n===rl||n===al||n===ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ll||n===cl||n===hl||n===ul||n===dl||n===da||n===fl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ll||n===cl)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ul)return r.COMPRESSED_R11_EAC;if(n===dl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===da)return r.COMPRESSED_RG11_EAC;if(n===fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===pl||n===ml||n===gl||n===xl||n===_l||n===vl||n===yl||n===Ml||n===Sl||n===bl||n===wl||n===El||n===Tl||n===Al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ml)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_l)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ml)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Al)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rl||n===Cl||n===Pl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Rl)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Il||n===Ll||n===fa||n===Dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Il)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ay=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oy=`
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

}`,Zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Hr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fe({vertexShader:ay,fragmentShader:oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new Kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jh=class extends li{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,v=typeof XRWebGLBinding<"u",p=new Zh,g={},y=e.getContextAttributes(),w=null,_=null,T=[],E=[],x=new ht,S=null,I=null,A=new xn;A.viewport=new xe;let P=new xn;P.viewport=new xe;let N=[A,P],F=new qo,R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ut=T[q];return ut===void 0&&(ut=new Hs,T[q]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(q){let ut=T[q];return ut===void 0&&(ut=new Hs,T[q]=ut),ut.getGripSpace()},this.getHand=function(q){let ut=T[q];return ut===void 0&&(ut=new Hs,T[q]=ut),ut.getHandSpace()};function k(q){let ut=E.indexOf(q.inputSource);if(ut===-1)return;let Pt=T[ut];Pt!==void 0&&(Pt.update(q.inputSource,q.frame,c||a),Pt.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",K);for(let q=0;q<T.length;q++){let ut=E[q];ut!==null&&(E[q]=null,T[q].disconnect(ut))}R=null,U=null,p.reset();for(let q in g)delete g[q];if(t.setRenderTarget(w),f=null,d=null,u=null,s=null,_=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),I!==null){let q=I.camera;q.fov=I.fov,q.zoom=I.zoom,q.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",B),s.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,kt=null,gt=null;y.depth&&(gt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=y.stencil?Ri:Ei,kt=y.stencil?ds:Qn);let Vt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Vt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new _n(d.textureWidth,d.textureHeight,{format:dn,type:un,depthTexture:new Ai(d.textureWidth,d.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Pt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new _n(f.framebufferWidth,f.framebufferHeight,{format:dn,type:un,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),wt.setContext(s),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(q){for(let ut=0;ut<q.removed.length;ut++){let Pt=q.removed[ut],kt=E.indexOf(Pt);kt>=0&&(E[kt]=null,T[kt].disconnect(Pt))}for(let ut=0;ut<q.added.length;ut++){let Pt=q.added[ut],kt=E.indexOf(Pt);if(kt===-1){for(let Vt=0;Vt<T.length;Vt++)if(Vt>=E.length){E.push(Pt),kt=Vt;break}else if(E[Vt]===null){E[Vt]=Pt,kt=Vt;break}if(kt===-1)break}let gt=T[kt];gt&&gt.connect(Pt)}}function H(q,ut){ut===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ut.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ut=q.near,Pt=q.far;p.texture!==null&&(p.depthNear>0&&(ut=p.depthNear),p.depthFar>0&&(Pt=p.depthFar)),F.near=P.near=A.near=ut,F.far=P.far=A.far=Pt,(R!==F.near||U!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),R=F.near,U=F.far),F.layers.mask=q.layers.mask|6,A.layers.mask=F.layers.mask&-5,P.layers.mask=F.layers.mask&-3;let kt=q.parent,gt=F.cameras;H(F,kt);for(let Vt=0;Vt<gt.length;Vt++)H(gt[Vt],kt);F.projectionMatrix.copy(A.projectionMatrix),F.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&q.isPerspectiveCamera&&(I={camera:q,fov:q.fov,zoom:q.zoom}),Y(q,F,kt)};function Y(q,ut,Pt){Pt===null?q.matrix.copy(ut.matrixWorld):(q.matrix.copy(Pt.matrixWorld),q.matrix.invert(),q.matrix.multiply(ut.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ut.projectionMatrix),q.projectionMatrixInverse.copy(ut.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=yo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(q){return g[q]};let j=null;function nt(q,ut){if(h=ut.getViewerPose(c||a),m=ut,h!==null){let Pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let kt=!1;Pt.length!==F.cameras.length&&(F.cameras.length=0,kt=!0);for(let xt=0;xt<Pt.length;xt++){let It=Pt[xt],Lt=null;if(f!==null)Lt=f.getViewport(It);else{let at=u.getViewSubImage(d,It);Lt=at.viewport,xt===0&&(t.setRenderTargetTextures(_,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(_))}let Z=N[xt];Z===void 0&&(Z=new xn,Z.layers.enable(xt),Z.viewport=new xe,N[xt]=Z),Z.matrix.fromArray(It.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(It.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),xt===0&&(F.matrix.copy(Z.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),kt===!0&&F.cameras.push(Z)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let xt=u.getDepthInformation(Pt[0]);xt&&xt.isValid&&xt.texture&&p.init(xt,s.renderState)}if(gt&&gt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let xt=0;xt<Pt.length;xt++){let It=Pt[xt].camera;if(It){let Lt=g[It];Lt||(Lt=new Hr,g[It]=Lt);let Z=u.getCameraImage(It);Lt.sourceTexture=Z}}}}for(let Pt=0;Pt<T.length;Pt++){let kt=E[Pt],gt=T[Pt];kt!==null&&gt!==void 0&&gt.update(kt,ut,c||a)}j&&j(q,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),m=null}let wt=new Zf;wt.setAnimationLoop(nt),this.setAnimationLoop=function(q){j=q},this.dispose=function(){}}},ly=new Jt,rp=new Qt;rp.set(-1,0,0,0,1,0,0,0,1);function cy(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Lh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,w,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,_)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,y,w):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===je&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===je&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=t.get(g),w=y.envMap,_=y.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(ly.makeRotationFromEuler(_)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(rp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,w){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=w*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===je&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){let y=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hy(i,t,e,n){let s={},r={};function a(y,w){let _=w.program;n.uniformBlockBinding(y,_,s[y.id])}function o(y,w){let _=s[y.id];_===void 0&&(m(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",p));let T=w.program;n.updateUBOMapping(y,T);let E=t.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let w=i.createBuffer(),_=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,_,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],_=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let E=0,x=_.length;E<x;E++){let S=_[E];if(Array.isArray(S))for(let I=0,A=S.length;I<A;I++)h(S[I],E,I,T);else h(S,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,w,_,T){if(d(y,w,_,T)===!0){let E=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let I=0;I<x.length;I++){let A=x[I],P=v(A,!0);u(A,y.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,y.__data)}}function u(y,w,_){typeof y=="number"||typeof y=="boolean"?w[_]=y:y.isMatrix3?(w[_]=y.elements[0],w[_+1]=y.elements[1],w[_+2]=y.elements[2],w[_+3]=0,w[_+4]=y.elements[3],w[_+5]=y.elements[4],w[_+6]=y.elements[5],w[_+7]=0,w[_+8]=y.elements[6],w[_+9]=y.elements[7],w[_+10]=y.elements[8],w[_+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-_),_):y.toArray(w,_)}function d(y,w,_,T){let E=y.value,x=w+"_"+_;if(Array.isArray(E)){T[x]===void 0&&(T[x]=[]);let S=T[x],I=!1;for(let A=0;A<E.length;A++)f(E[A],S,A)===!0&&(I=!0);return I}return f(E,T,x)}function f(y,w,_){if(w[_]===void 0)return typeof y=="number"||typeof y=="boolean"?w[_]=y:ArrayBuffer.isView(y)?w[_]=y.slice():w[_]=y.clone(),!0;{let T=w[_];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return w[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function m(y){let w=y.uniforms,_=0,T=16;for(let x=0,S=w.length;x<S;x++){let I=Array.isArray(w[x])?w[x]:[w[x]];for(let A=0,P=I.length;A<P;A++){let N=I[A],F=Array.isArray(N.value)?N.value:[N.value],R=Array.isArray(w[x])||Array.isArray(N.value),U=_;for(let B=0,K=F.length;B<K;B++){let H=F[B],Y=v(H,R),j=_%T,nt=j%Y.boundary,wt=j+nt;_+=nt,wt!==0&&T-wt<Y.storage&&(_+=T-wt),B===0&&(U=_),_+=Y.storage}let k=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new k((_-U)/Float32Array.BYTES_PER_ELEMENT),N.__offset=U}}let E=_%T;return E>0&&(_+=T-E),y.__size=_,y.__cache={},this}function v(y,w){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(y){let w=y.target;w.removeEventListener("dispose",p),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var uy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function dy(){return fi===null&&(fi=new vn(uy,16,16,Wi,ti),fi.name="DFG_LUT",fi.minFilter=be,fi.magFilter=be,fi.wrapS=oi,fi.wrapT=oi,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var zl=class{constructor(t={}){let{canvas:e=pf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=un}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=f,p=new Set([il,nl,el]),g=new Set([un,Qn,er,ds,Qo,tl]),y=new Uint32Array(4),w=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},T=null,E=null,x=[],S=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,N=null,F=null,R=null,U=null;this._outputColorSpace=Be;let k=0,B=0,K=null,H=-1,Y=null,j=new xe,nt=new xe,wt=null,q=new te(0),ut=0,Pt=e.width,kt=e.height,gt=1,Vt=null,Mt=null,xt=new xe(0,0,Pt,kt),It=new xe(0,0,Pt,kt),Lt=!1,Z=new bn,at=new Eo,it=!1,dt=!1,st=new Jt,Nt=new L,Ct=new xe,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function Zt(){return K===null?gt:1}let O=n;function le(b,z){return e.getContext(b,z)}let Bt,me,lt,Ee,Xt,jt,C,M,G,rt,et,pt,St,J,Q,_t,D,tt,$,vt,ct,mt,Ht;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",se,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),O===null){let z="webgl2";if(O=le(z,b),O===null)throw le(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(b){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Kt("WebGLRenderer: "+b.message),b}function re(){Bt=new b_(O),Bt.init(),ct=new ry(O,Bt),me=new d_(O,Bt,t,ct),lt=new iy(O,Bt),me.reversedDepthBuffer&&d&&lt.buffers.depth.setReversed(!0),F=O.createFramebuffer(),R=O.createFramebuffer(),U=O.createFramebuffer(),Ee=new T_(O),Xt=new Gv,jt=new sy(O,Bt,lt,Xt,me,ct,Ee),C=new S_(A),M=new R0(O),mt=new h_(O,M),G=new w_(O,M,Ee,mt),rt=new R_(O,G,M,mt,Ee),tt=new A_(O,me,jt),Q=new f_(Xt),et=new Vv(A,C,Bt,me,mt,Q),pt=new cy(A,Xt),St=new Xv,J=new Kv(Bt),D=new c_(A,C,lt,rt,m,l),_t=new ny(A,rt,me),Ht=new hy(O,Ee,me,lt),$=new u_(O,Bt,Ee),vt=new E_(O,Bt,Ee),Ee.programs=et.programs,A.capabilities=me,A.extensions=Bt,A.properties=Xt,A.renderLists=St,A.shadowMap=_t,A.state=lt,A.info=Ee}v!==un&&(I=new P_(v,e.width,e.height,o,s,r));let ot=new Jh(A,O);this.xr=ot,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let b=Bt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Bt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(b){b!==void 0&&(gt=b,this.setSize(Pt,kt,!1))},this.getSize=function(b){return b.set(Pt,kt)},this.setSize=function(b,z,X=!0){if(ot.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=b,kt=z,e.width=Math.floor(b*gt),e.height=Math.floor(z*gt),X===!0&&(e.style.width=b+"px",e.style.height=z+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,b,z)},this.getDrawingBufferSize=function(b){return b.set(Pt*gt,kt*gt).floor()},this.setDrawingBufferSize=function(b,z,X){Pt=b,kt=z,gt=X,e.width=Math.floor(b*X),e.height=Math.floor(z*X),this.setViewport(0,0,b,z)},this.setEffects=function(b){if(v===un){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let z=0;z<b.length;z++)if(b[z].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(j)},this.getViewport=function(b){return b.copy(xt)},this.setViewport=function(b,z,X,V){b.isVector4?xt.set(b.x,b.y,b.z,b.w):xt.set(b,z,X,V),lt.viewport(j.copy(xt).multiplyScalar(Zt()).round())},this.getScissor=function(b){return b.copy(It)},this.setScissor=function(b,z,X,V){b.isVector4?It.set(b.x,b.y,b.z,b.w):It.set(b,z,X,V),lt.scissor(nt.copy(It).multiplyScalar(Zt()).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(b){lt.setScissorTest(Lt=b)},this.setOpaqueSort=function(b){Vt=b},this.setTransparentSort=function(b){Mt=b},this.getClearColor=function(b){return b.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(b=!0,z=!0,X=!0){let V=0;if(b){let W=!1;if(K!==null){let bt=K.texture.format;W=p.has(bt)}if(W){let bt=K.texture.type,Dt=g.has(bt),yt=D.getClearColor(),Rt=D.getClearAlpha(),Ot=yt.r,ee=yt.g,he=yt.b;Dt?(y[0]=Ot,y[1]=ee,y[2]=he,y[3]=Rt,O.clearBufferuiv(O.COLOR,0,y)):(w[0]=Ot,w[1]=ee,w[2]=he,w[3]=Rt,O.clearBufferiv(O.COLOR,0,w))}else V|=O.COLOR_BUFFER_BIT}z&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),N=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),D.dispose(),St.dispose(),J.dispose(),jt.dispose(),Xt.dispose(),C.dispose(),rt.dispose(),G.dispose(),mt.dispose(),Ht.dispose(),et.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",ku),ot.removeEventListener("sessionend",Hu),$i.stop()};function Wt(b){b.preventDefault(),Lr("WebGLRenderer: Context Lost."),P=!0}function se(){Lr("WebGLRenderer: Context Restored."),P=!1;let b=Ee.autoReset,z=_t.enabled,X=_t.autoUpdate,V=_t.needsUpdate,W=_t.type;re(),Ee.autoReset=b,_t.enabled=z,_t.autoUpdate=X,_t.needsUpdate=V,_t.type=W}function Tt(b){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Me(b){let z=b.target;z.removeEventListener("dispose",Me),We(z)}function We(b){Ii(b),Xt.remove(b)}function Ii(b){let z=Xt.get(b).programs;z!==void 0&&(z.forEach(function(X){et.releaseProgram(X)}),b.isShaderMaterial&&et.releaseShaderCache(b))}this.renderBufferDirect=function(b,z,X,V,W,bt){z===null&&(z=zt);let Dt=W.isMesh&&W.matrixWorld.determinantAffine()<0,yt=mm(b,z,X,V,W);lt.setMaterial(V,Dt);let Rt=X.index,Ot=1;if(V.wireframe===!0){if(Rt=G.getWireframeAttribute(X),Rt===void 0)return;Ot=2}let ee=X.drawRange,he=X.attributes.position,Ft=ee.start*Ot,ue=(ee.start+ee.count)*Ot;bt!==null&&(Ft=Math.max(Ft,bt.start*Ot),ue=Math.min(ue,(bt.start+bt.count)*Ot)),Rt!==null?(Ft=Math.max(Ft,0),ue=Math.min(ue,Rt.count)):he!=null&&(Ft=Math.max(Ft,0),ue=Math.min(ue,he.count));let Ue=ue-Ft;if(Ue<0||Ue===1/0)return;mt.setup(W,V,yt,X,Rt);let we,Se=$;if(Rt!==null&&(we=M.get(Rt),Se=vt,Se.setIndex(we)),W.isMesh)V.wireframe===!0?(lt.setLineWidth(V.wireframeLinewidth*Zt()),Se.setMode(O.LINES)):Se.setMode(O.TRIANGLES);else if(W.isLine){let on=V.linewidth;on===void 0&&(on=1),lt.setLineWidth(on*Zt()),W.isLineSegments?Se.setMode(O.LINES):W.isLineLoop?Se.setMode(O.LINE_LOOP):Se.setMode(O.LINE_STRIP)}else W.isPoints?Se.setMode(O.POINTS):W.isSprite&&Se.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(Bt.get("WEBGL_multi_draw"))Se.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let on=W._multiDrawStarts,Ut=W._multiDrawCounts,mn=W._multiDrawCount,_e=Rt?M.get(Rt).bytesPerElement:1,Zi=Xt.get(V).currentProgram.getUniforms();for(let ln=0;ln<mn;ln++)Zi.setValue(O,"_gl_DrawID",ln),Se.render(on[ln]/_e,Ut[ln])}else if(W.isInstancedMesh)Se.renderInstances(Ft,Ue,W.count);else if(X.isInstancedBufferGeometry){let on=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ut=Math.min(X.instanceCount,on);Se.renderInstances(Ft,Ue,Ut)}else Se.render(Ft,Ue)};function Bu(b,z,X,V){N!==null&&b.isNodeMaterial&&N.setObject(V,b),it===!0&&Q.setState(b,X,!1),b.transparent===!0&&b.side===Qe&&b.forceSinglePass===!1?(b.side=je,b.needsUpdate=!0,vr(b,z,V),b.side=Gi,b.needsUpdate=!0,vr(b,z,V),b.side=Qe):vr(b,z,V)}this.compile=function(b,z,X=null){X===null&&(X=b),N!==null&&N.renderStart(b,z,X),E=J.get(X),E.init(z),S.push(E),X.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),b!==X&&b.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights(),N!==null&&N.updateLights(E.state.lightsArray),dt=this.localClippingEnabled,it=Q.init(this.clippingPlanes,dt),it===!0&&Q.setGlobalState(this.clippingPlanes,z),N!==null&&_t.render(E.state.shadowsArray,X,z);let V=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let bt=W.material;if(bt)if(Array.isArray(bt))for(let Dt=0;Dt<bt.length;Dt++){let yt=bt[Dt];Bu(yt,X,z,W),V.add(yt)}else Bu(bt,X,z,W),V.add(bt)}),E=S.pop(),N!==null&&N.renderEnd(),V},this.compileAsync=function(b,z,X=null){let V=this.compile(b,z,X);return new Promise(W=>{function bt(){if(V.forEach(function(Dt){let Rt=Xt.get(Dt).currentProgram;(Rt===void 0||Rt.isReady())&&V.delete(Dt)}),V.size===0){W(b);return}setTimeout(bt,10)}Bt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let vc=null;function fm(b){vc&&vc(b)}function ku(){$i.stop()}function Hu(){$i.start()}let $i=new Zf;$i.setAnimationLoop(fm),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(b){vc=b,ot.setAnimationLoop(b),b===null?$i.stop():$i.start()},ot.addEventListener("sessionstart",ku),ot.addEventListener("sessionend",Hu),this.render=function(b,z){if(z!==void 0&&z.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(b,z);let X=ot.enabled===!0&&ot.isPresenting===!0,V=I!==null&&(K===null||X)&&I.begin(A,K);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(z),z=ot.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,z,K),E=J.get(b,S.length),E.init(z),E.state.textureUnits=jt.getTextureUnits(),S.push(E),st.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?at.setFromArrayCamera(z):Z.setFromProjectionMatrix(st,Bn,z.reversedDepth),dt=this.localClippingEnabled,it=Q.init(this.clippingPlanes,dt),T=St.get(b,x.length),T.init(),x.push(T),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Dt=A.xr.getDepthSensingMesh();Dt!==null&&yc(Dt,z,-1/0,A.sortObjects)}yc(b,z,0,A.sortObjects),T.finish(),N!==null&&N.updateLights(E.state.lightsArray),A.sortObjects===!0&&T.sort(Vt,Mt),$t=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,$t&&D.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),it===!0&&Q.beginShadows();let W=E.state.shadowsArray;if(_t.render(W,b,z),it===!0&&Q.endShadows(),(V&&I.hasRenderPass())===!1){let Dt=T.opaque,yt=T.transmissive;if(E.setupLights(),z.isArrayCamera){let Rt=z.cameras;if(yt.length>0)for(let Ot=0,ee=Rt.length;Ot<ee;Ot++){let he=Rt[Ot];Gu(Dt,yt,b,he)}$t&&D.render(b);for(let Ot=0,ee=Rt.length;Ot<ee;Ot++){let he=Rt[Ot];Vu(T,b,he,he.viewport)}}else yt.length>0&&Gu(Dt,yt,b,z),$t&&D.render(b),Vu(T,b,z)}K!==null&&B===0&&(jt.updateMultisampleRenderTarget(K),jt.updateRenderTargetMipmap(K)),V&&I.end(A),b.isScene===!0&&b.onAfterRender(A,b,z),mt.resetDefaultState(),H=-1,Y=null,S.pop(),S.length>0?(E=S[S.length-1],jt.setTextureUnits(E.state.textureUnits),it===!0&&Q.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,N!==null&&N.renderEnd()};function yc(b,z,X,V){if(b.visible===!1)return;if(b.layers.test(z.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(z);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){let Dt=z.isArrayCamera?at:Z;if(!b.frustumCulled||b.intersectsFrustum(Dt)){V&&Ct.setFromMatrixPosition(b.matrixWorld).applyMatrix4(st);let yt=rt.update(b),Rt=b.material;Rt.visible&&T.push(b,yt,Rt,X,Ct.z,null,z)}}else if(b.isMesh||b.isLine||b.isPoints){let Dt=z.isArrayCamera?at:Z;if(!b.frustumCulled||b.intersectsFrustum(Dt)){let yt=rt.update(b),Rt=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ct.copy(b.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Ct.copy(yt.boundingSphere.center)),Ct.applyMatrix4(b.matrixWorld).applyMatrix4(st)),Array.isArray(Rt)){let Ot=yt.groups;for(let ee=0,he=Ot.length;ee<he;ee++){let Ft=Ot[ee],ue=Rt[Ft.materialIndex];ue&&ue.visible&&T.push(b,yt,ue,X,Ct.z,Ft,z)}}else Rt.visible&&T.push(b,yt,Rt,X,Ct.z,null,z)}}}let bt=b.children;for(let Dt=0,yt=bt.length;Dt<yt;Dt++)yc(bt[Dt],z,X,V)}function Vu(b,z,X,V){let{opaque:W,transmissive:bt,transparent:Dt}=b;E.setupLightsView(X),it===!0&&Q.setGlobalState(A.clippingPlanes,X),V&&lt.viewport(j.copy(V)),W.length>0&&Fa(W,z,X),bt.length>0&&Fa(bt,z,X),Dt.length>0&&Fa(Dt,z,X),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Gu(b,z,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[V.id]===void 0){let Ft=Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[V.id]=new _n(1,1,{generateMipmaps:!0,type:Ft?ti:un,minFilter:ze,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let bt=E.state.transmissionRenderTarget[V.id],Dt=V.viewport||j;bt.setSize(Dt.z*A.transmissionResolutionScale,Dt.w*A.transmissionResolutionScale);let yt=A.getRenderTarget(),Rt=A.getActiveCubeFace(),Ot=A.getActiveMipmapLevel();A.setRenderTarget(bt),A.getClearColor(q),ut=A.getClearAlpha(),ut<1&&A.setClearColor(16777215,.5),A.clear(),$t&&D.render(X);let ee=A.toneMapping;A.toneMapping=Hn;let he=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),E.setupLightsView(V),it===!0&&Q.setGlobalState(A.clippingPlanes,V),Fa(b,X,V),jt.updateMultisampleRenderTarget(bt),jt.updateRenderTargetMipmap(bt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let ue=0,Ue=z.length;ue<Ue;ue++){let we=z[ue],{object:Se,geometry:on,material:Ut,group:mn}=we;if(Ut.side===Qe&&Se.layers.test(V.layers)){let _e=Ut.side;Ut.side=je,Ut.needsUpdate=!0,Wu(Se,X,V,on,Ut,mn),Ut.side=_e,Ut.needsUpdate=!0,Ft=!0}}Ft===!0&&(jt.updateMultisampleRenderTarget(bt),jt.updateRenderTargetMipmap(bt))}A.setRenderTarget(yt,Rt,Ot),A.setClearColor(q,ut),he!==void 0&&(V.viewport=he),A.toneMapping=ee}function Fa(b,z,X){let V=z.isScene===!0?z.overrideMaterial:null;for(let W=0,bt=b.length;W<bt;W++){let Dt=b[W],{object:yt,geometry:Rt,group:Ot}=Dt,ee=Dt.material;ee.allowOverride===!0&&V!==null&&(ee=V),yt.layers.test(X.layers)&&Wu(yt,z,X,Rt,ee,Ot)}}function Wu(b,z,X,V,W,bt){N!==null&&W.isNodeMaterial&&N.setObject(b,W),b.onBeforeRender(A,z,X,V,W,bt),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(A,z,X,V,b,bt),W.transparent===!0&&W.side===Qe&&W.forceSinglePass===!1?(W.side=je,W.needsUpdate=!0,A.renderBufferDirect(X,z,V,W,b,bt),W.side=Gi,W.needsUpdate=!0,A.renderBufferDirect(X,z,V,W,b,bt),W.side=Qe):A.renderBufferDirect(X,z,V,W,b,bt),b.onAfterRender(A,z,X,V,W,bt)}function Xu(b){let z=0;for(let X of b)X.texture!==null&&z++;return z}function vr(b,z,X){z.isScene!==!0&&(z=zt);let V=Xt.get(b),W=E.state.lights,bt=E.state.shadowsArray,Dt=W.state.version,yt=et.getParameters(b,W.state,bt,z,X,E.state.lightProbeGridArray),Rt=et.getProgramCacheKey(yt),Ot=V.programs;V.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?z.environment:null,V.fog=z.fog;let ee=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;V.envMap=C.get(b.envMap||V.environment,ee),V.envMapRotation=V.environment!==null&&b.envMap===null?z.environmentRotation:b.envMapRotation,Ot===void 0&&(b.addEventListener("dispose",Me),Ot=new Map,V.programs=Ot,V.programVariants=new Map);let he=Ot.get(Rt);if(he!==void 0){if(V.currentProgram===he&&V.lightsStateVersion===Dt)return Yu(b,yt),he}else yt.uniforms=et.getUniforms(b),N!==null&&b.isNodeMaterial&&N.build(b,X,yt),b.onBeforeCompile(yt,A),he=et.acquireProgram(yt,Rt),Ot.set(Rt,he),V.uniforms=yt.uniforms;let Ft=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ft.clippingPlanes=Q.uniform),Yu(b,yt),V.needsLights=xm(b),V.lightsStateVersion=Dt,V.needsLights&&(Ft.ambientLightColor.value=W.state.ambient,Ft.lightProbe.value=W.state.probe,Ft.sunLights.value=W.state.sun,Ft.sunLightShadows.value=W.state.sunShadow,Ft.directionalLights.value=W.state.directional,Ft.directionalLightShadows.value=W.state.directionalShadow,Ft.spotLights.value=W.state.spot,Ft.spotLightShadows.value=W.state.spotShadow,Ft.rectAreaLights.value=W.state.rectArea,Ft.ltc_1.value=W.state.rectAreaLTC1,Ft.ltc_2.value=W.state.rectAreaLTC2,Ft.pointLights.value=W.state.point,Ft.pointLightShadows.value=W.state.pointShadow,Ft.hemisphereLights.value=W.state.hemi,Ft.sunShadowMatrix.value=W.state.sunShadowMatrix,Ft.sunShadowCascade.value=W.state.sunShadowCascade,Ft.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ft.spotLightMatrix.value=W.state.spotLightMatrix,Ft.spotLightMap.value=W.state.spotLightMap,Ft.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Xu(E.state.lightProbeGridArray),V.currentProgram=he,V.uniformsList=null,he}function pm(b,z,X,V,W){let bt=Xt.get(b),Dt=bt.currentProgram.id+","+V+","+W,yt=bt.programVariants.get(Dt);return yt===void 0?(yt=vr(b,z,X),bt.programVariants.set(Dt,yt)):(bt.currentProgram=yt,bt.uniformsList=null,bt.outputColorSpace=V,bt.toneMapping=W),yt}function qu(b){if(b.uniformsList===null){let z=b.currentProgram.getUniforms();b.uniformsList=ir.seqWithValue(z.seq,b.uniforms)}return b.uniformsList}function Yu(b,z){let X=Xt.get(b);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function mm(b,z,X,V,W){z.isScene!==!0&&(z=zt),jt.resetTextureUnits();let bt=z.fog,Dt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?z.environment:null,yt=K===null?A.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:de.workingColorSpace,Rt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ot=C.get(V.envMap||Dt,Rt),ee=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,he=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ft=!!X.morphAttributes.position,ue=!!X.morphAttributes.normal,Ue=!!X.morphAttributes.color,we=Hn;V.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(we=A.toneMapping);let Se=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,on=Se!==void 0?Se.length:0,Ut=Xt.get(V),mn=E.state.lights;if(it===!0&&(dt===!0||b!==Y)){let Ae=b===Y&&V.id===H;Q.setState(V,b,Ae)}let _e=!1,Zi=!1;V.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==mn.state.version||W.isBatchedMesh&&Ut.batching===!1||!W.isBatchedMesh&&Ut.batching===!0||W.isBatchedMesh&&Ut.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ut.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ut.instancing===!1||!W.isInstancedMesh&&Ut.instancing===!0||W.isSkinnedMesh&&Ut.skinning===!1||!W.isSkinnedMesh&&Ut.skinning===!0||W.isInstancedMesh&&Ut.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ut.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ut.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ut.instancingMorph===!1&&W.morphTexture!==null||Ut.envMap!==Ot||V.fog===!0&&Ut.fog!==bt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==Q.numPlanes||Ut.numIntersection!==Q.numIntersection)||Ut.vertexAlphas!==ee||Ut.vertexTangents!==he||Ut.morphTargets!==Ft||Ut.morphNormals!==ue||Ut.morphColors!==Ue||Ut.morphTargetsCount!==on||Ut.numLightProbeGrids!==Xu(E.state.lightProbeGridArray)?_e=!0:(Ut.outputColorSpace!==yt||Ut.toneMapping!==we)&&(Zi=!0):(_e=!0,Ut.__version=V.version);let ln=Ut.currentProgram;(_e===!0||Zi===!0)&&(ln=Zi===!0?pm(V,z,W,yt,we):vr(V,z,W),N&&V.isNodeMaterial&&N.onUpdateProgram(V,ln,Ut));let Ua=!1,Li=!1,Ji=!1,ge=ln.getUniforms(),en=Ut.uniforms;if(lt.useProgram(ln.program)&&(Ua=!0,Li=!0,Ji=!0),V.id!==H&&(H=V.id,Li=!0),Ua||Y!==b){lt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ge.setValue(O,"projectionMatrix",b.projectionMatrix),ge.setValue(O,"viewMatrix",b.matrixWorldInverse);let Xe=ge.map.cameraPosition;Xe!==void 0&&Xe.setValue(O,Nt.setFromMatrixPosition(b.matrixWorld)),me.logarithmicDepthBuffer&&ge.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ge.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),Y!==b&&(Y=b,Li=!0,Ji=!0)}if(Ut.needsLights&&(mn.state.sunShadowMap.length>0&&ge.setValue(O,"sunShadowMap",mn.state.sunShadowMap,jt),mn.state.directionalShadowMap.length>0&&ge.setValue(O,"directionalShadowMap",mn.state.directionalShadowMap,jt),mn.state.spotShadowMap.length>0&&ge.setValue(O,"spotShadowMap",mn.state.spotShadowMap,jt),mn.state.pointShadowMap.length>0&&ge.setValue(O,"pointShadowMap",mn.state.pointShadowMap,jt)),W.isSkinnedMesh){ge.setOptional(O,W,"bindMatrix"),ge.setOptional(O,W,"bindMatrixInverse");let Ae=W.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),ge.setValue(O,"boneTexture",Ae.boneTexture,jt))}W.isBatchedMesh&&(ge.setOptional(O,W,"batchingTexture"),ge.setValue(O,"batchingTexture",W._matricesTexture,jt),ge.setOptional(O,W,"batchingIdTexture"),ge.setValue(O,"batchingIdTexture",W._indirectTexture,jt),ge.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&ge.setValue(O,"batchingColorTexture",W._colorsTexture,jt));let Xn=X.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&tt.update(W,X,ln),(Li||Ut.receiveShadow!==W.receiveShadow)&&(Ut.receiveShadow=W.receiveShadow,ge.setValue(O,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&z.environment!==null&&(en.envMapIntensity.value=z.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=dy()),Li){if(ge.setValue(O,"toneMappingExposure",A.toneMappingExposure),Ut.needsLights&&gm(en,Ji),bt&&V.fog===!0&&pt.refreshFogUniforms(en,bt),pt.refreshMaterialUniforms(en,V,gt,kt,E.state.transmissionRenderTarget[b.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let Ae=_,Xe=0;for(let _i of E.state.lightProbeGridArray)_i.texture!==null&&(Ae.textures[Xe]=_i.texture,Ae.min[Xe]=_i.boundingBox.min,Ae.max[Xe]=_i.boundingBox.max,Ae.resolution[Xe]=_i.resolution,Xe++);for(let _i in Ae)Ae[_i].length=Xe;en.probesSH.value=Ae.textures,en.probesMin.value=Ae.min,en.probesMax.value=Ae.max,en.probesResolution.value=Ae.resolution}ir.upload(O,qu(Ut),en,jt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ir.upload(O,qu(Ut),en,jt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ge.setValue(O,"center",W.center),ge.setValue(O,"modelViewMatrix",W.modelViewMatrix),ge.setValue(O,"normalMatrix",W.normalMatrix),ge.setValue(O,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Ae=V.uniformsGroups;for(let Xe=0,_i=Ae.length;Xe<_i;Xe++){let Zu=Ae[Xe];Ht.update(Zu,ln),Ht.bind(Zu,ln)}}return ln}function gm(b,z){b.ambientLightColor.needsUpdate=z,b.lightProbe.needsUpdate=z,b.sunLights.needsUpdate=z,b.sunLightShadows.needsUpdate=z,b.directionalLights.needsUpdate=z,b.directionalLightShadows.needsUpdate=z,b.pointLights.needsUpdate=z,b.pointLightShadows.needsUpdate=z,b.spotLights.needsUpdate=z,b.spotLightShadows.needsUpdate=z,b.rectAreaLights.needsUpdate=z,b.hemisphereLights.needsUpdate=z}function xm(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(b,z,X){let V=Xt.get(b);V.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Xt.get(b.texture).__webglTexture=z,Xt.get(b.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,z){let X=Xt.get(b);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(b,z=0,X=0){K=b,k=z,B=X;let V=null,W=!1,bt=!1;if(b){let yt=Xt.get(b);if(yt.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(O.FRAMEBUFFER,yt.__webglFramebuffer),j.copy(b.viewport),nt.copy(b.scissor),wt=b.scissorTest,lt.viewport(j),lt.scissor(nt),lt.setScissorTest(wt),H=-1;return}else if(yt.__webglFramebuffer===void 0)jt.setupRenderTarget(b);else if(yt.__hasExternalTextures)jt.rebindTextures(b,Xt.get(b.texture).__webglTexture,Xt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let ee=b.depthTexture;if(yt.__boundDepthTexture!==ee){if(ee!==null&&Xt.has(ee)&&(b.width!==ee.image.width||b.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(b)}}let Rt=b.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(bt=!0);let Ot=Xt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ot[z])?V=Ot[z][X]:V=Ot[z],W=!0):b.samples>0&&jt.useMultisampledRTT(b)===!1?V=Xt.get(b).__webglMultisampledFramebuffer:Array.isArray(Ot)?V=Ot[X]:V=Ot,j.copy(b.viewport),nt.copy(b.scissor),wt=b.scissorTest}else j.copy(xt).multiplyScalar(gt).floor(),nt.copy(It).multiplyScalar(gt).floor(),wt=Lt;if(X!==0&&(V=F),lt.bindFramebuffer(O.FRAMEBUFFER,V)&&lt.drawBuffers(b,V),lt.viewport(j),lt.scissor(nt),lt.setScissorTest(wt),W){let yt=Xt.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+z,yt.__webglTexture,X)}else if(bt){let yt=z;for(let Rt=0;Rt<b.textures.length;Rt++){let Ot=Xt.get(b.textures[Rt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Rt,Ot.__webglTexture,X,yt)}}else if(b!==null&&X!==0){let yt=Xt.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,yt.__webglTexture,X)}H=-1};function $u(b){let z=Xt.get(b);return(z.__readFormat!==b.format||z.__readType!==b.type)&&(z.__readFormat=b.format,z.__readType=b.type,z.__formatReadable=me.textureFormatReadable(b.format),z.__typeReadable=me.textureTypeReadable(b.type)),z}this.readRenderTargetPixels=function(b,z,X,V,W,bt,Dt,yt=0){if(!(b&&b.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Xt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Dt!==void 0&&(Rt=Rt[Dt],Array.isArray(Rt)&&(Rt=Rt[0])),Rt){lt.bindFramebuffer(O.FRAMEBUFFER,Rt);try{let Ot=b.textures[yt],ee=Ot.format,he=Ot.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+yt);let Ft=$u(Ot);if(Ft.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=b.width-V&&X>=0&&X<=b.height-W&&O.readPixels(z,X,V,W,ct.convert(ee),ct.convert(he),bt)}finally{let Ot=K!==null?Xt.get(K).__webglFramebuffer:null;lt.bindFramebuffer(O.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(b,z,X,V,W,bt,Dt,yt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Xt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Dt!==void 0&&(Rt=Rt[Dt],Array.isArray(Rt)&&(Rt=Rt[0])),Rt)if(z>=0&&z<=b.width-V&&X>=0&&X<=b.height-W){lt.bindFramebuffer(O.FRAMEBUFFER,Rt);let Ot=b.textures[yt],ee=Ot.format,he=Ot.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+yt);let Ft=$u(Ot);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ue),O.bufferData(O.PIXEL_PACK_BUFFER,bt.byteLength,O.STREAM_READ),O.readPixels(z,X,V,W,ct.convert(ee),ct.convert(he),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Ue=K!==null?Xt.get(K).__webglFramebuffer:null;lt.bindFramebuffer(O.FRAMEBUFFER,Ue);let we=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await gf(O,we,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ue),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,bt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ue),O.deleteSync(we),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,z=null,X=0){let V=Math.pow(2,-X),W=Math.floor(b.image.width*V),bt=Math.floor(b.image.height*V),Dt=z!==null?z.x:0,yt=z!==null?z.y:0;jt.setTexture2D(b,0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,Dt,yt,W,bt),lt.unbindTexture()},this.copyTextureToTexture=function(b,z,X=null,V=null,W=0,bt=0){let Dt,yt,Rt,Ot,ee,he,Ft,ue,Ue,we=b.isCompressedTexture?b.mipmaps[bt]:b.image;if(X!==null)Dt=X.max.x-X.min.x,yt=X.max.y-X.min.y,Rt=X.isBox3?X.max.z-X.min.z:1,Ot=X.min.x,ee=X.min.y,he=X.isBox3?X.min.z:0;else{let ge=Math.pow(2,-W);Dt=Math.floor(we.width*ge),yt=Math.floor(we.height*ge),b.isDataArrayTexture?Rt=we.depth:b.isData3DTexture?Rt=Math.floor(we.depth*ge):Rt=1,Ot=0,ee=0,he=0}V!==null?(Ft=V.x,ue=V.y,Ue=V.z):(Ft=0,ue=0,Ue=0);let Se=ct.convert(z.format),on=ct.convert(z.type),Ut;z.isData3DTexture?(jt.setTexture3D(z,0),Ut=O.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(jt.setTexture2DArray(z,0),Ut=O.TEXTURE_2D_ARRAY):(jt.setTexture2D(z,0),Ut=O.TEXTURE_2D),lt.activeTexture(O.TEXTURE0),lt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,z.flipY),lt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),lt.pixelStorei(O.UNPACK_ALIGNMENT,z.unpackAlignment);let mn=lt.getParameter(O.UNPACK_ROW_LENGTH),_e=lt.getParameter(O.UNPACK_IMAGE_HEIGHT),Zi=lt.getParameter(O.UNPACK_SKIP_PIXELS),ln=lt.getParameter(O.UNPACK_SKIP_ROWS),Ua=lt.getParameter(O.UNPACK_SKIP_IMAGES);lt.pixelStorei(O.UNPACK_ROW_LENGTH,we.width),lt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,we.height),lt.pixelStorei(O.UNPACK_SKIP_PIXELS,Ot),lt.pixelStorei(O.UNPACK_SKIP_ROWS,ee),lt.pixelStorei(O.UNPACK_SKIP_IMAGES,he);let Li=b.isDataArrayTexture||b.isData3DTexture,Ji=z.isDataArrayTexture||z.isData3DTexture;if(b.isDepthTexture){let ge=Xt.get(b),en=Xt.get(z),Xn=Xt.get(ge.__renderTarget),Ae=Xt.get(en.__renderTarget);lt.bindFramebuffer(O.READ_FRAMEBUFFER,Xn.__webglFramebuffer),lt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Xe=0;Xe<Rt;Xe++)Li&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xt.get(b).__webglTexture,W,he+Xe),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xt.get(z).__webglTexture,bt,Ue+Xe)),O.blitFramebuffer(Ot,ee,Ot+Dt,ee+yt,Ft,ue,Ft+Dt,ue+yt,O.DEPTH_BUFFER_BIT,O.NEAREST);lt.bindFramebuffer(O.READ_FRAMEBUFFER,null),lt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||Xt.has(b)){let ge=Xt.get(b),en=Xt.get(z);lt.bindFramebuffer(O.READ_FRAMEBUFFER,R),lt.bindFramebuffer(O.DRAW_FRAMEBUFFER,U);for(let Xn=0;Xn<Rt;Xn++)Li?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ge.__webglTexture,W,he+Xn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ge.__webglTexture,W),Ji?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,en.__webglTexture,bt,Ue+Xn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,en.__webglTexture,bt),W!==0?O.blitFramebuffer(Ot,ee,Ot+Dt,ee+yt,Ft,ue,Ft+Dt,ue+yt,O.COLOR_BUFFER_BIT,O.NEAREST):Ji?O.copyTexSubImage3D(Ut,bt,Ft,ue,Ue+Xn,Ot,ee,Dt,yt):O.copyTexSubImage2D(Ut,bt,Ft,ue,Ot,ee,Dt,yt);lt.bindFramebuffer(O.READ_FRAMEBUFFER,null),lt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ji?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(Ut,bt,Ft,ue,Ue,Dt,yt,Rt,Se,on,we.data):z.isCompressedArrayTexture?O.compressedTexSubImage3D(Ut,bt,Ft,ue,Ue,Dt,yt,Rt,Se,we.data):O.texSubImage3D(Ut,bt,Ft,ue,Ue,Dt,yt,Rt,Se,on,we):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,bt,Ft,ue,Dt,yt,Se,on,we.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,bt,Ft,ue,we.width,we.height,Se,we.data):O.texSubImage2D(O.TEXTURE_2D,bt,Ft,ue,Dt,yt,Se,on,we);lt.pixelStorei(O.UNPACK_ROW_LENGTH,mn),lt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_e),lt.pixelStorei(O.UNPACK_SKIP_PIXELS,Zi),lt.pixelStorei(O.UNPACK_SKIP_ROWS,ln),lt.pixelStorei(O.UNPACK_SKIP_IMAGES,Ua),bt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&O.generateMipmap(Ut),lt.unbindTexture()},this.initRenderTarget=function(b){Xt.get(b).__webglFramebuffer===void 0&&jt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?jt.setTextureCube(b,0):b.isData3DTexture?jt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?jt.setTexture2DArray(b,0):jt.setTexture2D(b,0),lt.unbindTexture()},this.resetState=function(){k=0,B=0,K=null,lt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var ap={size:1024,h0:-24,h1:136,n:513,radius:405,sun:[.5215,.7421,.4212],zones:{plaza:{name:"\uC2DC\uC791 \uAD11\uC7A5",emoji:"\u{1F3D5}\uFE0F",x:0,z:20,r:42},korea:{name:"\uC6B0\uB9AC\uB098\uB77C \uACF5\uB8E1 \uB3D9\uC0B0",emoji:"\u{1F33A}",x:-98,z:-42,r:46},cret:{name:"\uBC31\uC545\uAE30 \uD3C9\uC6D0",emoji:"\u{1F996}",x:150,z:128,r:72},crest:{name:"\uBCCF \uACF5\uB8E1 \uAC15\uAC00",emoji:"\u{1F3DE}\uFE0F",x:15,z:240,r:62},gobi:{name:"\uACE0\uBE44 \uC0AC\uB9C9",emoji:"\u{1F3DC}\uFE0F",x:-190,z:215,r:88},tria:{name:"\uD2B8\uB77C\uC774\uC544\uC2A4\uAE30 \uBD89\uC740 \uACC4\uACE1",emoji:"\u{1F9F1}",x:-292,z:22,r:72},jura:{name:"\uC950\uB77C\uAE30 \uB300\uD3C9\uC6D0",emoji:"\u{1F995}",x:-85,z:-205,r:88},forest:{name:"\uC950\uB77C\uAE30 \uC548\uAC1C \uC232",emoji:"\u{1F332}",x:92,z:-222,r:62},snow:{name:"\uB208 \uC5B8\uB355",emoji:"\u2744\uFE0F",x:236,z:-262,r:66},lake:{name:"\uC2A4\uD53C\uB178 \uB2AA",emoji:"\u{1F40A}",x:240,z:-78,r:78},pampa:{name:"\uB0A8\uCABD \uB098\uB77C \uCD08\uC6D0",emoji:"\u{1F33E}",x:300,z:78,r:62},feather:{name:"\uAE43\uD138 \uC232",emoji:"\u{1FAB6}",x:-122,z:78,r:46},sea:{name:"\uBC14\uB2E4 \uC804\uB9DD\uB300",emoji:"\u{1F30A}",x:262,z:300,r:80},sky:{name:"\uD558\uB298",emoji:"\u2601\uFE0F",x:0,z:0,r:190}},volcano:{x:-252,z:-190,r:118,h:88},pier:{x:206,z:268,x2:238,z2:292},bay:{x:300,z:330,r:118},ponds:[[268,-86,54,40,5],[212,-112,20,15,1.6],[222,-44,18,14,1.5],[300,-128,20,16,1.6],[-46,-246,21,15,2.2],[-128,-66,13,10,1.8],[-222,252,16,12,1.8],[192,162,18,13,2],[-88,104,11,8,1.4]],kinds:[{id:"conifer",high:22,hit:.75},{id:"redwood",high:30,hit:1.1},{id:"araucaria",high:22,hit:.8},{id:"broadleaf",high:12,hit:.7},{id:"ginkgo",high:13,hit:.6},{id:"treefern",high:5.5,hit:.35},{id:"palm",high:9,hit:.4},{id:"cycad",high:2.4,hit:.4},{id:"snowpine",high:17,hit:.7},{id:"dead",high:9,hit:.45},{id:"bush",high:1.5,hit:0},{id:"fern",high:1.1,hit:0},{id:"horsetail",high:1.8,hit:0},{id:"shrub",high:1,hit:0},{id:"reed",high:1.7,hit:0},{id:"log",high:1,hit:1.3},{id:"boulder",high:1.6,hit:1},{id:"redrock",high:2,hit:1.1},{id:"mossrock",high:1.3,hit:.9}],layers:["meadow","forest","dirt","sand","red","rock","snow","dry"],sets:[["cabin",-22.5,1.5,.832,1],["skeleton",21.5,6.5,-.946,1],["tower",36.5,24.5,-1.639,1],["tent",-31.5,26.5,1.713,1],["tent",-22.5,40.5,2.259,.9],["tower",169.5,145.5,-1.223,1.1],["tower",-51.5,-187.5,3.076,1.1],["tower",-160.5,197.5,-.5,1],["tower",291.5,64.5,-1.586,1],["tower",-264.5,-24.5,-2.016,1],["bones",-209.5,191.5,2.496,1.2],["bones",-159.5,232.5,2.754,1],["bones",-227.5,150.5,-.703,.8],["nest",-135.5,77.5,-2.909,1.2],["nest",-107.5,53.5,.327,1.1],["nest",-91.5,-56.5,-1.248,1.2],["nest",-108.5,-46.5,2.015,1],["nest",-178.5,208.5,2.648,1.1],["nest",141.5,129.5,1.907,1.6],["nest",28.5,248.5,-.107,1.4],["nest",-103.5,-203.5,.146,1.7],["nest",264.5,90.5,1.1,1.5],["fossil",-83.5,-25.5,2.703,1],["fossil",-108.5,-54.5,1.813,.8],["cabin",222.5,-233.5,2.659,.95],["tent",97.5,-207.5,-2.749,1],["tent",183.5,-96.5,-1.786,1]],roads:[{id:"loop",w:3.2,closed:!0,pts:[[150,112],[149.4,115.6],[149.8,119.8],[151,124.7],[152.8,130.2],[155.2,136],[157.9,142.2],[160.9,148.6],[163.9,155.2],[167,161.9],[169.8,168.5],[172.3,174.9],[174.2,181.2],[175.6,187.2],[176.3,193.2],[176.9,199.8],[177.3,206.6],[177.5,213.6],[177.5,220.6],[177.3,227.5],[176.7,234.2],[175.7,240.5],[174.4,246.4],[172.6,251.8],[170.4,256.5],[167.6,260.4],[164.2,263.4],[159.9,265.6],[155.1,266.9],[149.6,267.5],[143.7,267.5],[137.4,267],[130.8,266.3],[123.9,265.3],[116.9,264.2],[109.9,263.3],[102.9,262.5],[96,262],[90.5,261.8],[84.8,261.6],[79.1,261.4],[73.3,261.1],[67.4,260.9],[61.4,260.6],[55.4,260.3],[49.3,259.9],[43.1,259.5],[36.9,259],[30.6,258.4],[24.3,257.8],[18,257.1],[11.6,256.2],[5.8,255.4],[.1,254.5],[-5.7,253.7],[-11.5,252.8],[-17.3,251.8],[-23.2,250.8],[-29.2,249.7],[-35.1,248.6],[-41.1,247.4],[-47.1,246.1],[-53.1,244.8],[-59.1,243.4],[-65.1,241.9],[-71.1,240.3],[-77.1,238.7],[-83,236.9],[-88.8,235.1],[-94.4,233.3],[-100.1,231.5],[-105.7,229.6],[-111.4,227.7],[-117.2,225.7],[-122.9,223.6],[-128.6,221.5],[-134.3,219.3],[-140,217],[-145.6,214.6],[-151.2,212.1],[-156.7,209.6],[-162.2,206.9],[-167.6,204.2],[-172.9,201.3],[-178.1,198.3],[-183.3,195.2],[-188.4,192],[-193.6,188.7],[-198.8,185.2],[-204.1,181.7],[-209.3,178],[-214.4,174.3],[-219.5,170.4],[-224.5,166.5],[-229.4,162.5],[-234.2,158.4],[-238.8,154.2],[-243.2,150],[-247.5,145.7],[-251.5,141.4],[-255.3,137],[-258.8,132.5],[-262,128],[-265.4,122.8],[-268.5,117.4],[-271.4,112],[-274,106.3],[-276.4,100.6],[-278.6,94.8],[-280.5,88.9],[-282.2,83],[-283.7,77.1],[-285,71.1],[-286,65.1],[-286.9,59.1],[-287.5,53.2],[-287.8,47.3],[-288,41.4],[-287.9,35.6],[-287.6,29.7],[-287.1,23.7],[-286.3,17.7],[-285.3,11.6],[-284,5.5],[-282.6,-.6],[-280.9,-6.6],[-279,-12.6],[-276.9,-18.5],[-274.6,-24.2],[-272.2,-29.8],[-269.5,-35.3],[-266.6,-40.5],[-263.6,-45.6],[-260.3,-50.4],[-256.7,-54.9],[-252.6,-59.1],[-248.2,-63.1],[-243.5,-66.9],[-238.5,-70.6],[-233.4,-74.2],[-228.2,-77.7],[-222.9,-81.1],[-217.6,-84.6],[-212.3,-88.1],[-207.2,-91.6],[-202.3,-95.2],[-197.5,-99],[-193.1,-102.9],[-188.9,-107.1],[-184.9,-111.9],[-181,-116.9],[-177.3,-122.2],[-173.8,-127.6],[-170.5,-133.1],[-167.2,-138.6],[-164,-144.1],[-160.8,-149.4],[-157.6,-154.7],[-154.3,-159.6],[-150.9,-164.3],[-147.5,-168.7],[-143.8,-172.6],[-140,-176],[-134.8,-179.9],[-129.5,-183.1],[-124.2,-185.8],[-118.9,-188],[-113.3,-189.8],[-107.7,-191.3],[-101.9,-192.5],[-95.9,-193.5],[-89.6,-194.4],[-83.1,-195.3],[-76.7,-196.2],[-71.3,-196.7],[-65.7,-196.9],[-59.9,-197],[-53.9,-196.9],[-47.8,-196.7],[-41.6,-196.4],[-35.3,-196.1],[-29,-195.8],[-22.7,-195.5],[-16.4,-195.3],[-10.1,-195.2],[-4,-195.2],[2.1,-195.5],[8,-196],[14.1,-196.7],[20.3,-197.6],[26.4,-198.7],[32.5,-199.8],[38.5,-201.1],[44.5,-202.4],[50.5,-203.9],[56.4,-205.4],[62.3,-206.9],[68.1,-208.5],[73.9,-210],[79.6,-211.6],[85.2,-213.2],[91,-214.9],[97,-216.8],[102.9,-218.8],[108.7,-220.9],[114.4,-223.1],[120.1,-225.4],[125.7,-227.6],[131.3,-229.7],[136.9,-231.8],[142.5,-233.7],[148.1,-235.5],[153.7,-237],[159.5,-238.3],[165.9,-239.7],[172.5,-241.2],[179.3,-242.7],[186.1,-244.1],[192.9,-245.4],[199.5,-246.3],[205.9,-247],[212,-247.2],[217.6,-246.9],[222.6,-246],[227,-244.5],[231.4,-241.7],[235.6,-237.5],[239.3,-232.2],[242.3,-226.2],[244.8,-219.7],[246.5,-212.8],[247.4,-205.9],[247.5,-199.2],[246.7,-192.9],[245.2,-187.8],[242.7,-183.5],[239.4,-179.3],[235.3,-175.2],[230.6,-171.2],[225.6,-167.1],[220.3,-163.1],[215,-158.9],[209.8,-154.7],[205,-150.4],[200.6,-145.9],[196.8,-141.2],[193.5,-136.2],[190.2,-130.9],[187,-125.5],[183.9,-120],[180.9,-114.4],[178.3,-108.7],[176,-102.8],[174.2,-97],[172.8,-91],[172,-85],[171.8,-79],[172.3,-73.4],[173.2,-68.1],[174.6,-62.5],[176.3,-56.9],[178.5,-51.1],[181,-45.4],[183.8,-39.6],[186.8,-33.9],[190.1,-28.2],[193.6,-22.7],[197.3,-17.4],[201.1,-12.3],[205,-7.4],[209,-2.9],[213.4,1.1],[218.4,4.8],[223.9,8.3],[229.8,11.6],[235.9,14.7],[242,17.8],[248.2,20.7],[254.1,23.7],[259.8,26.7],[265,29.8],[269.7,33],[273.6,36.4],[276.8,40.1],[279.3,44.7],[281.3,50.8],[282.3,57.4],[282.5,64.4],[281.9,71.5],[280.7,78.5],[278.9,85.2],[276.5,91.4],[273.7,96.9],[270.6,101.4],[267.1,104.7],[262.8,106.9],[257.8,108],[252,108.3],[245.7,108],[239,107.3],[232.2,106.3],[225.3,105.3],[218.5,104.4],[212,103.9],[206,104],[199.3,104.2],[192,103.9],[184.5,103.5],[177,103.2],[169.9,103.2],[163.4,103.7],[157.8,105],[153.4,107.3],[150.5,110.9]]},{id:"east",w:2.8,closed:!1,pts:[[8,18],[14,17.3],[20,16.7],[25.9,16.3],[31.9,15.9],[37.9,15.3],[43.9,14.6],[49.9,13.5],[55.9,12],[62,10],[67.1,7.9],[72.3,5.5],[77.5,2.9],[82.8,0],[88,-3],[93.3,-6.3],[98.5,-9.8],[103.8,-13.4],[109,-17.1],[114.1,-21],[119.1,-24.9],[123.6,-28.6],[128,-32.4],[132.5,-36.5],[136.9,-40.7],[141.3,-45],[145.7,-49.4],[150.1,-53.9],[154.4,-58.4],[158.8,-62.9],[163.2,-67.3],[167.6,-71.7],[172,-76]]},{id:"south",w:2.8,closed:!1,pts:[[4,30],[5.8,35.7],[7.8,41.3],[10,46.9],[12.2,52.4],[14.3,57.9],[16.4,63.5],[18.2,69.2],[19.8,75],[21,81],[21.8,87.2],[22,93.3],[21.7,98.7],[21,104.2],[20,109.8],[18.7,115.6],[17.2,121.4],[15.5,127.3],[13.8,133.2],[12.1,139.3],[10.4,145.4],[8.9,151.5],[7.7,157.6],[6.7,163.8],[6,170],[5.7,175.8],[5.5,181.7],[5.5,187.6],[5.7,193.6],[5.9,199.6],[6.3,205.6],[6.7,211.7],[7.2,217.8],[7.7,224],[8.2,230.1],[8.7,236.2],[9.2,242.3],[9.6,248.4],[9.9,254.5]]},{id:"south_east",w:2.8,closed:!1,pts:[[8,26],[12.9,29.5],[17.8,33.1],[22.8,36.7],[27.7,40.3],[32.6,43.9],[37.6,47.5],[42.4,51],[47.3,54.5],[52.1,57.9],[56.8,61.2],[62,64.7],[67.2,68.4],[72.4,71.9],[77.5,75.4],[82.5,78.8],[87.6,82.2],[92.6,85.3],[97.6,88.4],[102.7,91.3],[108.2,94.2],[113.8,96.9],[119.3,99.4],[124.9,101.8],[130.5,104],[136.1,106.3],[141.6,108.5],[147.2,110.8]]},{id:"west",w:2.8,closed:!1,pts:[[-6,24],[-11.6,26.4],[-17.1,28.9],[-22.7,31.4],[-28.2,33.9],[-33.8,36.4],[-39.3,38.8],[-44.9,41.2],[-50.5,43.6],[-56.2,45.8],[-62,48],[-67.6,50],[-73.2,51.9],[-78.8,53.8],[-84.5,55.6],[-90.2,57.3],[-95.9,59],[-101.8,60.6],[-107.8,62.3],[-114,63.9],[-120.4,65.6],[-126.1,67],[-131.7,68.1],[-137.5,69.1],[-143.4,70],[-149.5,70.9],[-155.6,71.8],[-161.7,72.7],[-167.8,73.8],[-173.9,75.1],[-180,76.5],[-185.9,78.2],[-191.7,80.2],[-197.3,82.6],[-202.5,85.2],[-207.7,88.1],[-212.7,91.2],[-217.8,94.5],[-222.7,98.1],[-227.7,101.7],[-232.6,105.5],[-237.4,109.3],[-242.3,113.2],[-247.2,117],[-252.1,120.8],[-257,124.4],[-262,128]]},{id:"north",w:2.8,closed:!1,pts:[[0,10],[-4.2,5.8],[-8.2,1.4],[-12.1,-3],[-16,-7.4],[-20.2,-11.7],[-24.7,-15.7],[-29.8,-19.5],[-35.2,-22.6],[-40.4,-24.6],[-46.3,-26.1],[-52.7,-27.2],[-59.4,-28.2],[-66,-29.3],[-72.6,-30.5],[-78.7,-32.1],[-84.3,-34.3],[-89.1,-37.2],[-92.8,-41],[-95.7,-45.2],[-98.2,-49.9],[-100.2,-55.1],[-101.9,-60.7],[-103.1,-66.6],[-104,-72.9],[-104.6,-79.4],[-104.8,-86.2],[-104.7,-93.2],[-104.3,-100.4],[-103.7,-106.5],[-103,-111.7],[-102,-117],[-100.8,-122.6],[-99.3,-128.2],[-97.7,-134.1],[-96,-140],[-94.1,-146],[-92.1,-152],[-90.1,-158.2],[-88.1,-164.3],[-86,-170.4],[-84,-176.5],[-82,-182.6],[-80.2,-188.6],[-78.4,-194.5]]}]};var ie=ap,Le=ie.zones,ye=ie.n,ni=ie.size/2,ya=ie.size/(ye-1),Tn=null;function Yt(i,t){let e=Math.max(0,Math.min(ye-1.001,(i+ni)/ya)),n=Math.max(0,Math.min(ye-1.001,(t+ni)/ya)),s=e|0,r=n|0,a=e-s,o=n-r,l=r*ye+s;return(Tn[l]*(1-a)+Tn[l+1]*a)*(1-o)+(Tn[l+ye]*(1-a)+Tn[l+ye+1]*a)*o}var En=ie.pier,Kh=Math.hypot(En.x2-En.x,En.z2-En.z),sn={x:-6,z:3.5,yaw:.83,half:7.4,start:23},pe={y:1.9,w:3.6,end:9.5,dx:(En.x2-En.x)/Kh,dz:(En.z2-En.z)/Kh,x:En.x-(En.x2-En.x)*.42,z:En.z-(En.z2-En.z)*.42,len:Kh*1.95},Xi=null;function lp(i,t,e=0){let n=i-pe.x,s=t-pe.z,r=n*pe.dx+s*pe.dz,a=Math.abs(n*pe.dz-s*pe.dx);if(r>-40&&r<pe.len+20&&a<40){if(r>-3&&r<pe.len+pe.end&&a<pe.w+e)return!0;if(!Xi){let l=or(pe.x,pe.z);Xi={x:l.x-pe.x,z:l.z-pe.z}}let o=Math.min(1,Math.max(0,(n*Xi.x+s*Xi.z)/(Xi.x**2+Xi.z**2)));return Math.hypot(n-Xi.x*o,s-Xi.z*o)<pe.w+e}return!1}function Gn(i,t,e=0){let n=Yt(i,t),s=i-pe.x,r=t-pe.z,a=s*pe.dx+r*pe.dz,o=Math.abs(s*pe.dz-r*pe.dx);return a>0&&a<pe.len&&o<pe.w-e||Math.hypot(a-pe.len,o)<pe.end-e?Math.max(n,pe.y):n}var jh=3;function Qh(i,t,e,n,s){let r=pe,a=(i-r.x)*r.dx+(t-r.z)*r.dz,o=(i-r.x)*r.dz-(t-r.z)*r.dx;if(a<jh||a>r.len-r.end*.82||Math.abs(o)>r.w+s)return null;let l=(e-r.x)*r.dz-(n-r.z)*r.dx,c=r.w-.05,h=o;return Math.abs(l)<c?h=Math.sign(o)*Math.min(Math.abs(o),Math.max(.3,c-s)):h=Math.sign(l)*(c+s),h===o?null:[r.x+r.dx*a+r.dz*h,r.z+r.dz*a-r.dx*h]}function Gl(i,t,e=600){let n=0;for(let s=0;s<200&&n<e;s++){let r=i.y+t.y*n-Math.max(0,Yt(i.x+t.x*n,i.z+t.z*n));if(r<.05)return n;n+=Math.max(.4,r*.6)}return 1/0}function or(i,t){let e=null,n=1/0;for(let s of ie.roads)s.pts.forEach((r,a)=>{let o=Math.hypot(r[0]-i,r[1]-t);o<n&&(n=o,e={x:r[0],z:r[1],road:s,i:a,d:o})});return e.d=n,e}var va=null;function Wl(i,t){if(!va){va=new Float32Array(257*257).fill(24);for(let a of ie.roads)for(let[o,l]of a.pts){let c=Math.round((o+ni)/4),h=Math.round((l+ni)/4);for(let u=Math.max(0,h-6);u<=Math.min(256,h+6);u++)for(let d=Math.max(0,c-6);d<=Math.min(256,c+6);d++){let f=Math.hypot(d*4-ni-o,u*4-ni-l);f<va[u*257+d]&&(va[u*257+d]=f)}}}let s=Math.max(0,Math.min(256,Math.round((i+ni)/4))),r=Math.max(0,Math.min(256,Math.round((t+ni)/4)));return va[r*257+s]}function cp(i,t){let e=null,n=1.12;for(let[s,r]of Object.entries(Le)){if(s==="sky")continue;let a=Math.hypot(i-r.x,t-r.z)/r.r;a<n&&(n=a,e=s)}return e}function hp(i){return new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=()=>e(new Error(`${i} \uADF8\uB9BC\uC744 \uBABB \uBD88\uB7EC\uC654\uC5B4\uC694`)),n.src=i})}async function op(i,t,e){let n=await hp(i),s=document.createElement("canvas");s.width=t||n.width,s.height=e||n.height;let r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(n,0,0,s.width,s.height);let a=r.getImageData(0,0,s.width,s.height);return s.width=s.height=0,a}async function tu(i,t){let e=await op(i),n=await op(t,e.width,e.height);for(let s=3;s<e.data.length;s+=4)e.data[s]=n.data[s-1];return{data:new Uint8Array(e.data.buffer),width:e.width,height:e.height}}async function Hl(i,t){let e=new Ze(await hp(i));return e.colorSpace=t?Be:Un,e.flipY=!1,e.generateMipmaps=t,e.minFilter=t?ze:be,e.needsUpdate=!0,e}var nn={mesh:null,uniforms:null,tex:{}};async function up(i){let t=await fetch(`${i}/height.bin`).then(s=>{if(!s.ok)throw new Error("height.bin");return s.arrayBuffer()}),e=new Uint16Array(t),n=(ie.h1-ie.h0)/65535;Tn=new Float32Array(ye*ye);for(let s=0;s<Tn.length;s++)Tn[s]=ie.h0+e[s]*n}var ar=64,Vl=ie.size/ar;function py(i){let t=32>>i,e=2<<i,n=t+3,s=new Float32Array(n*n*3),r=[];for(let l=0;l<n;l++)for(let c=0;c<n;c++){let h=Math.min(t,Math.max(0,c-1)),u=Math.min(t,Math.max(0,l-1)),d=c===0||l===0||c===n-1||l===n-1;if(s.set([h*e,d?-(.8+i*2.5):0,u*e],(l*n+c)*3),c<n-1&&l<n-1){let f=l*n+c;(c+l)%2?r.push(f,f+n,f+1,f+1,f+n,f+n+1):r.push(f,f+n,f+n+1,f,f+n+1,f+1)}}let a=new jn;a.setAttribute("position",new Pe(s,3)),a.setIndex(r);let o=new hi(new Float32Array(Vl*Vl*2),2);return o.setUsage(ei),a.setAttribute("aOff",o),a.instanceCount=0,a}var my=`
varying vec3 vW;
uniform sampler2D tSplat0, tSplat1, tSplat2, tTint, tNorm;
uniform highp sampler2DArray tGround;
uniform float uTile;
float gHeight;
vec3 gNormal;
`,gy=`
{
  vec2 g = vW.xz / ${ie.size.toFixed(1)} + 0.5;
  gNormal = normalize(texture2D(tNorm, g * ${((ye-1)/ye).toFixed(6)} + ${(.5/ye).toFixed(6)}).xyz * 2.0 - 1.0);
  vec3 s0 = texture2D(tSplat0, g).rgb, s1 = texture2D(tSplat1, g).rgb, s2 = texture2D(tSplat2, g).rgb;
  // \uC544\uC8FC \uAC00\uD30C\uB978 \uACF3\uC740 \uD759\uC774\uB098 \uD480 \uB300\uC2E0 \uBC14\uC704
  float steep = smoothstep(0.80, 0.62, gNormal.y);
  s1.g = max(s1.g, steep * (1.0 - s1.r) * 0.9);
  s0 *= 1.0 - steep;
  s2 *= 1.0 - steep;
  vec2 uv = vW.xz * uTile, dx = dFdx(uv), dy = dFdy(uv);
  float far = smoothstep(14.0, 55.0, vFar);
  vec3 col = vec3(0.0);
  float sum = 0.0, hs = 0.0;
  vec4 t;
  float b;
#ifdef FAR_TILE
  // \uBA40\uB9AC\uC11C\uB294 \uD070 \uBB34\uB2AC\uB85C \uBC14\uAFD4 \uBC14\uB451\uD310\uCC98\uB7FC \uBCF4\uC774\uC9C0 \uC54A\uAC8C
  #define TAP(i) t = textureGrad(tGround, vec3(uv, i), dx, dy); if (far > 0.01) t = mix(t, textureGrad(tGround, vec3(uv * 0.23 + 0.37, i), dx * 0.23, dy * 0.23), far * 0.75);
#else
  #define TAP(i) t = textureGrad(tGround, vec3(uv, i), dx, dy);
#endif
  #define LAYER(w, i) if (w > 0.03) { TAP(i) b = w * w * (0.12 + t.a * t.a * 1.6); col += t.rgb * b; sum += b; hs += t.a * b; }
  LAYER(s0.r, 0.0)
  LAYER(s0.g, 1.0)
  LAYER(s0.b, 2.0)
  LAYER(s2.r, 3.0)
  LAYER(s1.b, 6.0)
  LAYER(s2.g, 7.0)
  // \uAC00\uD30C\uB978 \uACF3\uC740 \uC606\uC5D0\uC11C \uBB34\uB2AC\uB97C \uC785\uD600\uC694 (\uB298\uC5B4\uB098\uC9C0 \uC54A\uAC8C). \uD06C\uAE30\uAC00 \uB2E4\uB978 \uB450 \uBB34\uB2AC\uB97C \uACB9\uCCD0 \uB418\uD480\uC774\uAC00 \uC548 \uBCF4\uC774\uAC8C
  if (s1.r > 0.03 || s1.g > 0.03) {
    vec2 a = abs(gNormal.xz);
    a = a * a;
    float side = smoothstep(0.35, 0.65, a.x / (a.x + a.y + 1e-4));
    vec2 uw = vec2(side > 0.5 ? vW.z : vW.x, -vW.y) * uTile * 0.42, wx = dFdx(uw), wy = dFdy(uw);
    if (side > 0.5) { wx = dFdx(vec2(vW.z, -vW.y)) * uTile * 0.42; wy = dFdy(vec2(vW.z, -vW.y)) * uTile * 0.42; } else { wx = dFdx(vec2(vW.x, -vW.y)) * uTile * 0.42; wy = dFdy(vec2(vW.x, -vW.y)) * uTile * 0.42; }
    for (int k = 0; k < 2; k++) {
      float w = k == 0 ? s1.r : s1.g, i = k == 0 ? 4.0 : 5.0;
      if (w < 0.03) continue;
      t = vec4(0.0);
      if (steep < 0.99) {
        vec4 r = textureGrad(tGround, vec3(uv, i), dx, dy);
        // \uBC14\uC704 \uBB34\uB2AC\uB294 \uB418\uD480\uC774\uAC00 \uB208\uC5D0 \uC798 \uB744\uC5B4\uC11C \uC61B \uAE30\uAE30\uC5D0\uC11C\uB3C4 \uC11E\uC5B4\uC694
        r = mix(r, textureGrad(tGround, vec3(uv.yx * 0.21 + 0.37, i), dx.yx * 0.21, dy.yx * 0.21), 0.3 + far * 0.45);
        t += r * (1.0 - steep);
      }
      if (steep > 0.01) {
        vec4 r = textureGrad(tGround, vec3(uw, i), wx, wy);
        vec4 r2 = textureGrad(tGround, vec3(vec2(uw.x * 0.31 - uw.y * 0.12, uw.y * 0.31 + uw.x * 0.12) + 0.31, i), wx * 0.33, wy * 0.33);
        r = clamp((r * 0.45 + r2 * 0.55 - 0.45) * 1.35 + 0.45, 0.0, 1.0);
        // \uBD89\uC740 \uD611\uACE1\uC740 \uCE35\uCE35\uC774 \uC313\uC778 \uC904\uBB34\uB2AC
        float ly = vW.y + sin(vW.x * 0.045) * 1.3 + sin(vW.z * 0.06) * 1.1;
        float band = sin(ly * 1.15) * 0.5 + sin(ly * 2.7 + 1.0) * 0.32 + sin(ly * 6.1) * 0.18;
        r.rgb *= k == 0 ? 1.0 + band * vec3(0.17, 0.2, 0.2) : vec3(1.0 + band * 0.07);
        t += r * steep;
      }
      b = w * w * (0.12 + t.a * t.a * 1.6);
      col += t.rgb * b; sum += b; hs += t.a * b;
    }
  }
  gHeight = hs / max(sum, 1e-4);
#ifdef FAR_TILE
  // \uC0AC\uB9C9 \uBAA8\uB798\uC5D0\uB294 \uBC14\uB78C\uC774 \uB9CC\uB4E0 \uBB3C\uACB0\uBB34\uB2AC
  if (s2.r > 0.05) {
    float warp = sin(vW.x * 0.23 + 1.7 * sin(vW.z * 0.13)) * 1.6 + sin(vW.z * 0.31 + vW.x * 0.07) * 1.1;
    float rip = sin(vW.x * 2.6 + vW.z * 4.1 + warp * 1.5) * 0.65 + sin(vW.x * 0.62 + vW.z * 1.05 + warp) * 0.35;
    rip *= smoothstep(0.05, 0.6, s2.r) * (1.0 - smoothstep(18.0, 70.0, vFar)) * smoothstep(1.0, 3.0, vW.y);
    gHeight += rip * 0.22;
    col *= 1.0 + rip * 0.07;
  }
#endif
  vec3 tint = texture2D(tTint, g).rgb * 2.0;
  col /= max(sum, 1e-4);
  col = col * (col * (col * 0.305306011 + 0.682171111) + 0.012522878); // \uD654\uBA74 \uC0C9 \u2192 \uBE5B\uC758 \uC591
  diffuseColor.rgb = col * tint;
}
`;async function dp(i,t,{low:e}){let n=e?"_lo":"",[s,r,a,o,l]=await Promise.all([Hl(`${t}/splat0.webp`),Hl(`${t}/splat1.webp`),Hl(`${t}/splat2.webp`),Hl(`${t}/tint.webp`,!0),tu(`${t}/ground${n}.webp`,`${t}/ground_h${n}.webp`)]),c=new ns(l.data,l.width,l.width,8);c.format=dn,c.type=un,c.wrapS=c.wrapT=Sn,c.minFilter=ze,c.magFilter=be,c.generateMipmaps=!0,c.anisotropy=e?2:Math.min(8,i.capabilities.getMaxAnisotropy()),c.needsUpdate=!0,c.onUpdate=()=>{c.image.data=null};let h=new vn(Tn,ye,ye,nr,wn);h.needsUpdate=!0;let u=new Uint8Array(ye*ye*4),d=new Uint8Array(ye*ye);for(let A=0;A<ye;A++)for(let P=0;P<ye;P++){let N=A*ye+P,F=Tn[N-(P>0?1:0)],R=Tn[N+(P<ye-1?1:0)],U=Tn[N-(A>0?ye:0)],k=Tn[N+(A<ye-1?ye:0)],B=F-R,K=U-k,H=2*ya,Y=127.5/Math.hypot(B,H,K);u[N*4]=127.5+B*Y,u[N*4+1]=127.5+H*Y,u[N*4+2]=127.5+K*Y,u[N*4+3]=255,d[N]=Math.round(Math.sqrt(Math.max(0,Math.min(1,(.25-Tn[N])/14)))*255)}let f=A=>(A.magFilter=be,A.minFilter=be,A.needsUpdate=!0,A),m=f(new vn(u,ye,ye));m.generateMipmaps=!0,m.minFilter=ze;let v=new vn(d,ye,ye,nr);v.unpackAlignment=1,f(v),nn.tex={height:h,normal:m,depth:v};let p={tSplat0:{value:s},tSplat1:{value:r},tSplat2:{value:a},tTint:{value:o},tNorm:{value:m},tHeight:{value:h},tGround:{value:c},uTile:{value:1/3.6}},g=new Ke({color:"#ffffff"});e||(g.defines={FAR_TILE:1,BUMP:1}),g.onBeforeCompile=A=>{Object.assign(A.uniforms,p),A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aOff;
uniform highp sampler2D tHeight;
varying vec3 vW;
varying float vFar;`).replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(0.0, 1.0, 0.0);").replace("#include <begin_vertex>",`vec3 transformed = vec3(position.x + aOff.x, 0.0, position.z + aOff.y);
ivec2 cellAt = ivec2((transformed.xz + ${ni.toFixed(1)}) / ${ya.toFixed(1)} + 0.5);
transformed.y = texelFetch(tHeight, clamp(cellAt, ivec2(0), ivec2(${ye-1})), 0).r + position.y;
vW = transformed;
vFar = distance(cameraPosition, transformed);`),A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
varying float vFar;${my}`).replace("#include <map_fragment>",gy).replace("#include <normal_fragment_begin>",`vec3 normal = gNormal;
#ifdef BUMP
{
  // \uC7AC\uC9C8\uC758 \uB192\uB0AE\uC774\uB85C \uC791\uC740 \uC6B8\uD241\uBD88\uD241\uD568 \uB9CC\uB4E4\uAE30
  vec3 px = dFdx(vW), py = dFdy(vW);
  float k = 0.05 * (1.0 - smoothstep(16.0, 50.0, vFar));
  vec3 r1 = cross(py, normal), r2 = cross(normal, px);
  float det = dot(px, r1);
  vec3 grad = sign(det) * (dFdx(gHeight) * r1 + dFdy(gHeight) * r2) * k;
  normal = normalize(abs(det) * normal - grad);
}
#endif
normal = normalize((viewMatrix * vec4(normal, 0.0)).xyz);
vec3 nonPerturbedNormal = normal;`)};let y=new Ce;y.name="land";let w=[0,1,2,3].map(A=>{let P=new fe(py(A),g);return P.frustumCulled=!1,P.receiveShadow=!e,P.matrixAutoUpdate=!1,y.add(P),P}),_=[];for(let A=0;A<Vl;A++)for(let P=0;P<Vl;P++){let N=1/0,F=-1/0,R=ar/ya;for(let B=0;B<=R;B++)for(let K=0;K<=R;K++){let H=Tn[(A*R+B)*ye+P*R+K];H<N&&(N=H),H>F&&(F=H)}if(F<-9)continue;let U=P*ar-ni,k=A*ar-ni;_.push({x:U,z:k,box:new Dn(new L(U,N-2,k),new L(U+ar,F,k+ar))})}let T=e?[40,95,190]:[90,190,360],E=new bn,x=new Jt,S=new L,I=(A,P)=>{E.setFromProjectionMatrix(x.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse));let N=[0,0,0,0];for(let F of _){let R=F.box.distanceToPoint(A.position);if(R>P||!E.intersectsBox(F.box))continue;let U=R<T[0]?0:R<T[1]?1:R<T[2]?2:3;w[U].geometry.attributes.aOff.setXY(N[U]++,F.x,F.z)}w.forEach((F,R)=>{F.geometry.instanceCount=N[R],F.visible=N[R]>0,F.geometry.attributes.aOff.needsUpdate=!0})};return nn.mesh=y,nn.update=I,nn.uniforms=p,nn}var xy={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},_y={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16};async function mi(i){let t=await fetch(i);if(!t.ok)throw new Error(`${i} ${t.status}`);return vy(await t.arrayBuffer())}function vy(i){let t=new DataView(i);if(t.getUint32(0,!0)!==1179937895)throw new Error("GLB \uD30C\uC77C\uC774 \uC544\uB2C8\uC5D0\uC694");let e=t.getUint32(12,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(i,20,e))),s=20+e+8,r=c=>{let h=n.accessors[c],u=n.bufferViews[h.bufferView],d=xy[h.componentType],f=u.byteStride?u.byteStride/d.BYTES_PER_ELEMENT:_y[h.type],m=s+(u.byteOffset||0)+(h.byteOffset||0);return{array:new d(i,m,h.count*f),k:f,normalized:!!h.normalized}},a=n.meshes.map(c=>{let h=c.primitives[0],u=new Ie,d={POSITION:"position",NORMAL:"normal",TEXCOORD_0:"uv",COLOR_0:"color",JOINTS_0:"skinIndex",WEIGHTS_0:"skinWeight"};for(let[f,m]of Object.entries(h.attributes)){let v=r(m);d[f]&&u.setAttribute(d[f],new Pe(v.array,v.k,v.normalized))}return u.setIndex(new Pe(r(h.indices).array,1)),u}),o=n.scenes[n.scene||0],l={json:n,geos:a,extras:o.extras||{}};if(n.skins){let c=r(n.skins[0].inverseBindMatrices).array,h=n.skins[0].joints;l.bones=h.map(u=>{let d=n.nodes[u];return{name:d.name,pos:d.translation||[0,0,0],parent:h.findIndex(f=>(n.nodes[f].children||[]).includes(u))}}),l.inverses=h.map((u,d)=>new Jt().fromArray(c,d*16))}else l.matrices=n.nodes.filter(c=>c.mesh!==void 0).map(c=>new Jt().compose(new L(...c.translation||[0,0,0]),new $e,new L(...c.scale||[1,1,1]))),l.matrix=l.matrices[0];return l}var yy=new ta;async function rn(i,{srgb:t=!0,aniso:e=4,max:n=0,repeat:s=!1}={}){let r=await yy.loadAsync(i);r.colorSpace=t?Be:Un,r.flipY=!1,r.anisotropy=e,s&&(r.wrapS=r.wrapT=Sn);let a=r.image;if(n&&a&&a.width>n){let o=document.createElement("canvas");o.width=n,o.height=Math.round(a.height/a.width*n),o.getContext("2d").drawImage(a,0,0,o.width,o.height),r.image=o,r.needsUpdate=!0}return r}var ps=new L(...ie.sun).normalize(),eu=new te("#b7d0e2");ne.fog_fragment=ne.fog_fragment.replace("gl_FragColor.rgb = mix(",`#ifndef FULL_FOG
fogFactor *= 0.8;
#endif
gl_FragColor.rgb = mix(`);var fp=`
vec2 skyUv(vec3 d) { return vec2(atan(d.z, d.x) * 0.31830989 + 0.5, 1.0 - pow(clamp(d.y, 0.0, 1.0), 0.62)); }
`;async function pp(i,t,e,{low:n}){let s=await rn(`${e}/sky${n?"_lo":""}.webp`,{aniso:1});s.wrapS=Sn;let r={tSky:{value:s},uHaze:{value:eu},uSun:{value:ps},uTurn:{value:0}},a=new Zs(1,48,24,0,Math.PI*2,0,Math.PI*.62),o=new Fe({side:je,depthWrite:!1,depthTest:!1,fog:!1,uniforms:r,vertexShader:`
varying vec3 vD;
void main() {
  vD = position;
  vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.0);
  gl_Position = p.xyww;
}`,fragmentShader:`
uniform sampler2D tSky; uniform vec3 uHaze, uSun; uniform float uTurn;
varying vec3 vD;
void main() {
  vec3 d = normalize(vD);
  // \uD55C \uBC14\uD034 \uB3C4\uB294 \uC790\uB9AC\uC758 \uC774\uC74C\uC0C8\uAC00 \uBCF4\uC774\uC9C0 \uC54A\uAC8C \uB450 \uAC00\uC9C0\uB85C \uACC4\uC0B0\uD574\uC11C \uACE0\uB974\uAE30
  float a = atan(d.z, d.x) * 0.31830989, b = fract(a * 0.5) * 2.0; // \uD558\uB298 \uC0AC\uC9C4 \uB450 \uC7A5\uC774 \uD55C \uBC14\uD034
  float v = 1.0 - pow(clamp(d.y, 0.0, 1.0), 0.62);
  vec2 g = fwidth(a) < fwidth(b) ? vec2(dFdx(a), dFdy(a)) : vec2(dFdx(b), dFdy(b));
  vec3 c = textureGrad(tSky, vec2(a + 0.5 + uTurn, v), vec2(g.x, dFdx(v)), vec2(g.y, dFdy(v))).rgb;
  // \uC0AC\uC9C4 \uD558\uB298\uC744 \uD55C\uB0AE\uCC98\uB7FC \uBC1D\uAC8C
  c = mix(vec3(dot(c, vec3(0.3, 0.55, 0.15))), c, 1.12) * vec3(1.42, 1.46, 1.5);
  c = mix(uHaze, max(c, 0.0), smoothstep(-0.02, 0.09, d.y) * 0.96);
  float s = max(dot(d, uSun), 0.0);
  c += vec3(1.0, 0.86, 0.62) * (pow(s, 1400.0) * 9.0 + pow(s, 90.0) * 0.45 + pow(s, 9.0) * 0.12);
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`}),l=new fe(a,o);l.frustumCulled=!1,l.renderOrder=-10,t.add(l),t.fog=n?new Vs(eu,60,285):new Vs(eu,130,640);let c=new sa("#ffe9c8",n?2.7:3.1);t.add(c,c.target);let h=new na("#d8e9ff","#7d7a58",n?1.6:1.4);if(t.add(h),!n){let u=new Ti,d=l.clone();d.material=o.clone(),d.material.uniforms={...r},d.material.depthTest=!1;let f=new fe(new Zs(5,24,12,0,Math.PI*2,Math.PI*.5,Math.PI*.5),new Bi({color:"#8a8462",side:je}));f.renderOrder=1,u.add(d,f);let m=new sr(i),v=i.toneMapping;i.toneMapping=Hn,t.environment=m.fromScene(u,.03,.1,100).texture,i.toneMapping=v,t.environmentIntensity=.55,m.dispose()}return{tex:s,sun:c,hemi:h,uniforms:r,update(u){r.uTurn.value=(r.uTurn.value+u*45e-5)%1}}}function My(i=256){let t=new Uint8Array(i*i*4),e=new Float32Array(i*i),n=5,s=()=>(n=n*16807%2147483647)/2147483647;for(let a=0;a<46;a++){let o=1+Math.floor(s()*s()*15),l=s()*Math.PI*2,c=Math.round(Math.cos(l)*o),h=Math.round(Math.sin(l)*o),u=s()*6.28,d=1/(1.2+Math.hypot(c,h));if(!(!c&&!h))for(let f=0;f<i;f++)for(let m=0;m<i;m++)e[f*i+m]+=Math.sin((c*m+h*f)/i*Math.PI*2+u)*d}for(let a=0;a<i;a++)for(let o=0;o<i;o++){let l=a*i+o,c=e[a*i+(o+1)%i]-e[l],h=e[(a+1)%i*i+o]-e[l];t[l*4]=Math.max(0,Math.min(255,127.5-c*420)),t[l*4+1]=Math.max(0,Math.min(255,127.5-h*420)),t[l*4+2]=Math.max(0,Math.min(255,127.5+e[l]*34)),t[l*4+3]=255}let r=new vn(t,i,i);return r.wrapS=r.wrapT=Sn,r.magFilter=be,r.minFilter=ze,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}function mp(i,t,{low:e}){let n=Fl.merge([Et.fog,{uTime:{value:0}}]);n.tDepth={value:nn.tex.depth},n.tWave={value:My(e?128:256)},n.tSky={value:t.tex},n.uSun={value:ps},n.uTurn=t.uniforms.uTurn;let s=new Fe({uniforms:n,fog:!0,transparent:!0,depthWrite:!1,defines:e?{LOW:1,FULL_FOG:1}:{FULL_FOG:1},vertexShader:`
varying vec3 vP;
#include <fog_pars_vertex>
void main() {
  vP = (modelMatrix * vec4(position, 1.0)).xyz;
  vec4 mvPosition = viewMatrix * vec4(vP, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,fragmentShader:`
uniform sampler2D tDepth, tWave, tSky;
uniform vec3 uSun;
uniform float uTime, uTurn;
varying vec3 vP;
#include <common>
#include <fog_pars_fragment>
${fp}
void main() {
  vec2 g = vP.xz / ${ie.size.toFixed(1)} + 0.5;
  float e = texture2D(tDepth, g).r;
  float inside = step(max(abs(g.x - 0.5), abs(g.y - 0.5)), 0.498);
  float d = mix(14.0, e * e * 14.0 - 0.25, inside);      // \uBB3C \uAE4A\uC774 (m)
  float far = length(vP - cameraPosition);
  // \uC12C \uC548\uCABD\uC758 \uAC15\uACFC \uB2AA\uC740 \uD480\uBE5B, \uBC14\uAE65 \uBC14\uB2E4\uB294 \uD478\uB978\uBE5B
  float sea = smoothstep(330.0, 400.0, length(vP.xz)) * 0.999 + smoothstep(2.6, 7.0, d) * 0.35;
  sea = clamp(sea, 0.0, 1.0);
  vec3 w1 = texture2D(tWave, vP.xz * 0.055 + uTime * vec2(0.010, 0.014)).xyz * 2.0 - 1.0;
  vec3 w2 = texture2D(tWave, vP.zx * 0.019 - uTime * vec2(0.006, 0.004)).xyz * 2.0 - 1.0;
  vec2 n = w1.xy * 0.55 + w2.xy * 0.9;
#ifndef LOW
  vec3 w3 = texture2D(tWave, vP.xz * 0.19 + uTime * vec2(-0.03, 0.022)).xyz * 2.0 - 1.0;
  n += w3.xy * 0.45 * smoothstep(60.0, 10.0, far);
#endif
  float rough = mix(0.16, 0.3, sea);
  vec3 N = normalize(vec3(n.x * rough, 1.0, n.y * rough));
  vec3 V = normalize(cameraPosition - vP);
  float fres = 0.025 + 0.72 * pow(1.0 - max(dot(N, V), 0.0), 4.0);
  vec3 R = reflect(-V, N);
  R.y = abs(R.y) + 0.03;
  vec3 sky = textureLod(tSky, skyUv(normalize(R)) + vec2(uTurn, 0.0), 3.0).rgb * vec3(0.66, 0.84, 1.02); // \uBB3C\uC5D0 \uBE44\uCE5C \uD558\uB298\uC740 \uC870\uAE08 \uB354 \uD478\uB974\uAC8C
  vec3 shallow = mix(vec3(0.085, 0.165, 0.105), vec3(0.045, 0.27, 0.28), sea);
  vec3 deep = mix(vec3(0.012, 0.075, 0.072), vec3(0.006, 0.062, 0.125), sea);
  vec3 body = mix(shallow, deep, 1.0 - exp(-max(d, 0.0) * mix(0.75, 0.36, sea)));
  float a = 1.0 - exp(-max(d, 0.0) * mix(1.7, 0.8, sea));
  vec3 col = mix(body, sky, fres);
  float sp = pow(max(dot(normalize(R), uSun), 0.0), 260.0);
  col += vec3(1.0, 0.9, 0.7) * sp * 2.2;
  // \uBB3C\uAC00\uC758 \uD558\uC580 \uAC70\uD488
  float wob = w1.z * 0.12 + w2.z * 0.10;
  float line = smoothstep(0.30, 0.02, d + wob + 0.10 * sin(uTime * 0.7 + (vP.x + vP.z) * 0.06)) * mix(0.32, 0.85, sea);
  float ring = smoothstep(0.075, 0.0, abs(d - 0.42 - 0.20 * sin(uTime * 0.45 + (vP.x - vP.z) * 0.03) + wob)) * sea * 0.55;
  float foam = clamp(line + ring, 0.0, 1.0) * smoothstep(-0.2, 0.06, d);
  col = mix(col, vec3(0.86, 0.92, 0.94), foam);
  a = clamp(max(max(a * 0.96, fres), foam), 0.0, 1.0) * smoothstep(-0.12, 0.05, d);
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`}),r=new Kn(3e3,3e3,12,12).rotateX(-Math.PI/2),a=new fe(r,s);return a.renderOrder=5,a.name="water",i.add(a),{mesh:a,update(o){n.uTime.value+=o}}}var gp={conifer:.984,redwood:.709,araucaria:.924,broadleaf:1,ginkgo:1,frond:.853,palm:.506,cycad:.337,snowpine:.996,bush:1,horsetail:.748,reed:.891,shrub:1.287,grass:1.044,drygrass:.926,twig:.979,flowers:1.61,fern:1.421,moss:.954};var Zl=Math.PI*2,Ve=Object.fromEntries(["conifer","redwood","araucaria","broadleaf","ginkgo","frond","palm","cycad","snowpine","bush","horsetail","reed","shrub","grass","drygrass","twig","flowers","fern","moss","bark"].map((i,t)=>[i,t])),lr=8/512,nu=(i,t,e)=>[(i%5+lr+t*(1-2*lr))/5,(Math.floor(i/5)+lr+e*(1-2*lr))/4];function su(i){let t=i;return()=>(t=t*16807%2147483647)/2147483647}var An=(i,t,e)=>i+(t-i)*e,$l=class{constructor(t){this.pos=[],this.nor=[],this.uv=[],this.ex=[],this.idx=[],this.r=su(t)}vert(t,e,n,s,r){this.pos.push(t.x,t.y,t.z);let a=Math.hypot(e.x,e.y,e.z)||1;return this.nor.push(e.x/a,e.y/a,e.z/a),this.uv.push(n[0],n[1]),this.ex.push(s,r),this.pos.length/3-1}card({base:t,dir:e,up:n,len:s,width:r,cell:a,segs:o=1,drop:l=0,center:c,ao0:h=.6,ao1:u=1,sway:d=.1,taper:f=1}){let m=new L().crossVectors(e,n).normalize(),v=null,p=this.r()<.5;for(let g=0;g<=o;g++){let y=g/o,w=t.clone().addScaledVector(e,s*y);w.y-=l*s*y*y;let _=r/2*An(1,f,y),T=w.clone().sub(c).multiply(new L(1,.9,1)).normalize().addScaledVector(n,.25),E=An(h,u,y),x=w.clone().addScaledVector(m,-_),S=w.clone().addScaledVector(m,_),I=[this.vert(x,T,nu(a,p?1:0,1-y),E,d*y),this.vert(S,T,nu(a,p?0:1,1-y),E,d*y)];v&&this.idx.push(v[0],v[1],I[0],I[0],v[1],I[1]),v=I}}trunk(t,e,n,{rows:s=5,sides:r=6,ao:a=.75,flare:o=0}={}){for(let l=0;l<s;l++){let c=[0,1].map(h=>{let u=(l+h)/s,d=t(u),f=e(u)*(1+o*Math.max(0,1-u*9)),m=[];for(let v=0;v<=r;v++){let p=v/r*Zl,g=new L(Math.cos(p),.1,Math.sin(p)),y=v/r,w=(n+.04+.92*(y<.5?y*2:2-y*2))/4,_=l%2?h:1-h;m.push(this.vert(d.clone().add(new L(g.x*f,0,g.z*f)),g,nu(Ve.bark,w,_),a,0))}return m});for(let h=0;h<r;h++)this.idx.push(c[0][h],c[1][h],c[0][h+1],c[0][h+1],c[1][h],c[1][h+1])}}geometry(){let t=new jn;return t.setAttribute("position",new ce(this.pos,3)),t.setAttribute("normal",new ce(this.nor,3)),t.setAttribute("uv",new ce(this.uv,2)),t.setAttribute("aEx",new ce(this.ex,2)),t.setIndex(this.idx),t}},oe=(i,t,e)=>new L(i,t,e),by=oe(0,1,0);function Xl(i,t,e){let n=i.r;i.trunk(r=>oe(0,t.h*.97*r,0),r=>t.r*(1-r*.93),t.bark,{rows:e?3:6,sides:e?6:8,flare:.5});let s=e?Math.round(t.rings*.72):t.rings;for(let r=0;r<s;r++){let a=r/(s-1),o=t.h*An(t.from,.965,Math.pow(a,.94)),l=(t.len*Math.pow(1-a,t.cone)+t.h*.032)*(.86+.28*n()),c=Math.max(3,Math.round(An(t.per,3,a)));for(let h=0;h<c;h++){let u=h/c*Zl+r*1.7+n()*.5,d=An(t.pitch[0],t.pitch[1],a)+(n()-.5)*.16,f=oe(Math.cos(u)*Math.cos(d),Math.sin(d),Math.sin(u)*Math.cos(d)),m=oe(-Math.cos(u)*Math.sin(d),Math.cos(d),-Math.sin(u)*Math.sin(d)),v=(n()-.5)*.9,p=oe(0,o+(n()-.5)*.4,0),g=new L().crossVectors(f,m),y=l*Math.min(.95,t.ratio)*t.wide,w={base:p,dir:f,len:l*(.9+.2*n()),cell:t.cell,drop:t.drop,center:oe(0,o-l*.35,0),ao0:.5,ao1:1,sway:.012*l};i.card({...w,up:m.clone().multiplyScalar(Math.cos(v)).addScaledVector(g,Math.sin(v)),width:y,segs:e?1:2}),(!e||h%2===0)&&i.card({...w,up:g.clone().multiplyScalar(Math.cos(v)).addScaledVector(m,-Math.sin(v)),width:y*.62,segs:1})}}for(let r of[0,1.05,2.1])i.card({base:oe(0,t.h*.9,0),dir:by,up:oe(Math.cos(r),0,Math.sin(r)),len:t.h*.115,width:t.h*.06,cell:t.cell,center:oe(0,t.h*.86,0),ao0:.8})}function xp(i,t,e){let n=i.r,s=oe(0,t.cy,0);i.trunk(o=>oe(Math.sin(o*2.2)*.22,t.cy*1.05*o,Math.sin(o*1.4)*.16),o=>t.r*(1-o*.72),t.bark,{rows:3,sides:e?6:8,flare:.4});for(let o=0;o<5;o++){let l=o*1.257+n()*.5,c=oe(Math.cos(l)*t.rx*.6,t.cy+t.ry*(n()*.7-.1),Math.sin(l)*t.rx*.6),h=oe(.05,t.cy*(.5+.09*o),.05);i.trunk(u=>h.clone().lerp(c,u).add(oe(0,Math.sin(u*3.14)*.3,0)),u=>t.r*.42*(1-u*.75),t.bark,{rows:1,sides:4,ao:.6})}let r=e?Math.round(t.cards*.55):t.cards,a=e?t.size*1.25:t.size;for(let o=0;o<r;o++){let l=1-2*(o+.5)/r,c=Math.sqrt(1-l*l),h=o*2.39996+n()*.3,u=Math.pow(n(),1.6),d=1-u*.5,f=An(1,t.cone,(l+1)/2),m=oe(Math.cos(h)*c*t.rx*d*f,l*t.ry*d*(l<0?.72:1),Math.sin(h)*c*t.rx*d*f).add(s),v=m.clone().sub(s).normalize(),p=v.clone().multiplyScalar(.7).add(oe(n()-.5,n()*.8-.1,n()-.5)).normalize(),g=new L().crossVectors(p,oe(n()-.5,n()-.5,n()-.5)).normalize(),y=a*(.8+.5*n()),w=An(.42,1,1-u)*An(.62,1.06,(l+1)/2);i.card({base:m.clone().addScaledVector(p,-y*.5),dir:p,up:g,len:y,width:y*Math.min(1.25,t.ratio),cell:t.cell,center:s,ao0:w*.8,ao1:w,sway:.07})}}function iu(i,t,e){let n=i.r,s=t.lean||0,r=l=>oe(Math.sin(l*1.3)*s,t.stem*l,Math.sin(l*.8)*s*.5);i.trunk(r,l=>t.r*(1-l*.35),2,{rows:Math.max(1,Math.round(t.stem/1.8)),sides:6,flare:.35,ao:.8});let a=r(1),o=e?Math.round(t.leaves*.65):t.leaves;for(let l=0;l<o;l++){let c=l/(o-1),h=l*2.39996+n()*.35,u=An(t.pitch[1],t.pitch[0],Math.pow(c,.8))+(n()-.5)*.15,d=oe(Math.cos(h)*Math.cos(u),Math.sin(u),Math.sin(h)*Math.cos(u)),f=oe(-Math.cos(h)*Math.sin(u),Math.cos(u),-Math.sin(h)*Math.sin(u)),m=new L().crossVectors(d,f),v=(n()-.5)*.7,p=t.len*(.82+.3*n());i.card({base:a.clone().add(oe(0,.05-c*t.r,0)),dir:d,up:f.multiplyScalar(Math.cos(v)).addScaledVector(m,Math.sin(v)),len:p,width:p*t.wide,cell:t.cell,segs:e?2:4,drop:t.drop*(.8+.5*n()),center:a.clone().add(oe(0,-t.len*.55,0)),ao0:.5,ao1:An(1.05,.72,c),sway:.05*p})}}function wy(i,t,e){let n=i.r,s=r=>oe(Math.sin(r*2.6)*.5,t.h*.78*r,Math.sin(r*1.7)*.4);i.trunk(s,r=>.3*(1-r*.8),3,{rows:3,sides:6,flare:.6,ao:.95});for(let r=0;r<(e?9:15);r++){let a=An(.35,1,r/14),o=r*2.4,l=An(.35,1.1,a)+(n()-.5)*.4,c=oe(Math.cos(o)*Math.cos(l),Math.sin(l),Math.sin(o)*Math.cos(l)),h=new L().crossVectors(c,oe(n()-.5,n()-.5,n()-.5)).normalize(),u=An(2.8,2.1,a)*(.8+.4*n());i.card({base:s(Math.min(1,a)),dir:c,up:h,len:u,width:u*.75,cell:Ve.twig,center:oe(0,t.h*.4,0),ao0:.9,ao1:1,sway:.02})}}function ql(i,t,e,n,s,r=.1,a=1){for(let o=0;o<s;o++){let l=o/s*Math.PI+.3,c=oe(Math.cos(l),0,Math.sin(l)),h=oe(c.x*r,1,c.z*r).normalize();i.card({base:oe(c.x*-r*n*.3,-n*.04,c.z*-r*n*.3),dir:h,up:c,len:n,width:e,cell:t,center:oe(0,-n*.9,0),ao0:.45*a,ao1:1.05*a,sway:.1*n})}}function Ey(i,t,e){let n=i.r,s=oe(0,t.cy,0),r=e?Math.round(t.cards*.5):t.cards,a=t.size*(e?1.3:1);for(let o=0;o<r;o++){let l=1-1.5*(o+.5)/r,c=Math.sqrt(Math.max(.05,1-l*l)),h=o*2.39996+n()*.4,u=.45+.4*n(),d=oe(Math.cos(h)*c*t.rx*u,l*t.ry*u,Math.sin(h)*c*t.rx*u).add(s),f=d.clone().sub(s).normalize(),m=oe(f.x*.7,.8+.4*n(),f.z*.7).normalize(),v=new L().crossVectors(m,oe(-Math.sin(h)+n()-.5,n()*.4,Math.cos(h)+n()-.5)).normalize(),p=a*(.8+.4*n()),g=An(.55,1,(l+.5)/1.5);i.card({base:d.addScaledVector(m,-p*.5),dir:m,up:v,len:p,width:p*t.ratio,cell:t.cell,center:oe(0,t.cy-t.ry*.6,0),ao0:g*.55,ao1:g,sway:.05})}}var gi=(i,t=.7)=>gp[i]||t,Ma={conifer:(i,t)=>Xl(i,{h:22,r:.42,bark:0,from:.1,rings:17,per:6,len:4.6,cone:.9,pitch:[-.22,.5],drop:.14,wide:.95,ratio:gi("conifer"),cell:Ve.conifer},t),redwood:(i,t)=>Xl(i,{h:30,r:.95,bark:1,from:.3,rings:17,per:6,len:4.4,cone:.7,pitch:[-.35,.45],drop:.2,wide:1,ratio:gi("redwood"),cell:Ve.redwood},t),araucaria:(i,t)=>Xl(i,{h:22,r:.5,bark:0,from:.45,rings:10,per:7,len:5.6,cone:.42,pitch:[-.1,.62],drop:-.1,wide:.72,ratio:gi("araucaria"),cell:Ve.araucaria},t),broadleaf:(i,t)=>xp(i,{cy:7.4,rx:5,ry:4.1,r:.42,bark:0,cards:120,size:2.9,cone:.9,ratio:gi("broadleaf",1),cell:Ve.broadleaf},t),ginkgo:(i,t)=>xp(i,{cy:7.8,rx:3.9,ry:5,r:.36,bark:0,cards:110,size:2.6,cone:.55,ratio:gi("ginkgo",1),cell:Ve.ginkgo},t),treefern:(i,t)=>iu(i,{stem:3.7,r:.17,lean:.35,leaves:20,len:2.9,wide:Math.min(.5,gi("frond",.4)),pitch:[-.25,1.05],drop:.42,cell:Ve.frond},t),palm:(i,t)=>iu(i,{stem:7.4,r:.2,lean:.9,leaves:24,len:3.6,wide:Math.min(.55,gi("palm",.4)),pitch:[-.55,1.15],drop:.36,cell:Ve.palm},t),cycad:(i,t)=>iu(i,{stem:.75,r:.26,leaves:26,len:1.85,wide:Math.min(.42,gi("cycad",.34)),pitch:[.05,1.2],drop:.3,cell:Ve.cycad},t),snowpine:(i,t)=>Xl(i,{h:17,r:.36,bark:0,from:.07,rings:14,per:6,len:4,cone:.95,pitch:[-.3,.45],drop:.2,wide:1,ratio:gi("snowpine"),cell:Ve.snowpine},t),dead:(i,t)=>wy(i,{h:9},t)},_p={bush:(i,t)=>Ey(i,{cy:.62,rx:1.15,ry:.85,cards:15,size:1.15,ratio:gi("bush",1.2),cell:Ve.bush},t),fern:(i,t)=>ql(i,Ve.fern,1.9,1.2,t?2:3,.28,.82),horsetail:(i,t)=>ql(i,Ve.horsetail,1.15,1.6,2,.05,.66),shrub:(i,t)=>ql(i,Ve.shrub,1.6,1.1,t?2:3,.14),reed:(i,t)=>ql(i,Ve.reed,1.5,2,t?2:3,.12,.85)},vp=["log","boulder","redrock","mossrock"],cr=Object.keys(Ma),Mp=`
attribute vec4 iA; // x, y, z, \uD06C\uAE30
attribute vec4 iB; // cos, sin, \uBC1D\uAE30, \uC885\uB958
attribute vec2 aEx;
uniform float uTime;
varying vec2 vLeaf;
varying vec2 vShade;
varying float vFade;
uniform vec2 uFade;
vec3 place(vec3 p, float sway) {
  p *= iA.w;
  p = vec3(p.x * iB.x + p.z * iB.y, p.y, p.z * iB.x - p.x * iB.y) + iA.xyz;
  float w = sin(uTime * 1.25 + iA.x * 0.31 + iA.z * 0.23) + 0.45 * sin(uTime * 3.1 + p.x * 0.9 + p.y * 1.3);
  p.xz += vec2(0.8, 0.5) * w * sway * iA.w;
  return p;
}
`,ru=`
float dither(vec2 p) { return fract(52.9829189 * fract(dot(floor(p), vec2(0.06711056, 0.00583715)))); }
`,Yl={value:new xe(0,-999,0,0)},Sp=`
uniform vec4 uCar;
float inWay(vec3 p) {
  vec3 a = uCar.xyz - cameraPosition, q = p - cameraPosition;
  float t = clamp(dot(q, a) / max(dot(a, a), 0.01), 0.0, 1.0);
  return uCar.w * (1.0 - smoothstep(mix(0.9, 2.6, t), mix(2.6, 5.4, t), distance(q, a * t))) * (1.0 - smoothstep(0.84, 0.97, t));
}
`,au=i=>`
  vec4 leaf = texture2D(tLeaf, vLeaf);
  {
    vec2 q = vLeaf * ${i};
    vec2 qx = dFdx(q), qy = dFdy(q);
    float lod = max(0.0, 0.5 * log2(max(dot(qx, qx), dot(qy, qy))));
    leaf.a *= 1.0 + lod * 0.28; // \uBA40\uC5B4\uC9C8\uC218\uB85D \uC78E\uC774 \uC131\uAE00\uC5B4\uC9C0\uC9C0 \uC54A\uAC8C
  }
`,ou="leaf.rgb = leaf.rgb * (leaf.rgb * (leaf.rgb * 0.305306011 + 0.682171111) + 0.012522878);",bp=i=>`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
{
  float facing = dot(normal, directionalLights[0].direction);
  reflectedLight.directDiffuse += BRDF_Lambert(diffuseColor.rgb * vec3(1.0, 1.06, 0.8)) * directionalLights[0].color * (0.17 + 0.13 * facing) * ${i.toFixed(2)};
}
#endif`;function yp(i,{low:t,size:e,glow:n=1}){let s=new Ke({side:Qe});return s.alphaToCoverage=!t,s.onBeforeCompile=r=>{Object.assign(r.uniforms,i),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
${Mp}${Sp}`).replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(normal.x * iB.x + normal.z * iB.y, normal.y, normal.z * iB.x - normal.x * iB.y);").replace("#include <begin_vertex>",`vec3 transformed = place(position, aEx.y);
vLeaf = uv;
vShade = vec2(aEx.x * iB.z, clamp(aEx.y * 6.0, 0.0, 1.0));
vFade = max(smoothstep(uFade.x, uFade.y, distance(cameraPosition.xz, iA.xz)), max(1.0 - smoothstep(2.5, 7.5, distance(cameraPosition, transformed)), inWay(transformed)));`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tLeaf;
varying vec2 vLeaf;
varying vec2 vShade;
varying float vFade;
${ru}`).replace("#include <map_fragment>",`${au(e)}
if (vFade > 0.0 && dither(gl_FragCoord.xy) < vFade) discard; // \uBA40\uC5B4\uC9C0\uAC70\uB098 \uCE74\uBA54\uB77C\uC5D0 \uB108\uBB34 \uAC00\uAE4C\uC6B0\uBA74 \uC810\uC810 \uC0AC\uB77C\uC838\uC694
${t?"if (leaf.a < 0.42) discard; float cover = 1.0;":"float cover = clamp((leaf.a - 0.42) / max(fwidth(leaf.a), 0.001) + 0.5, 0.0, 1.0); if (cover < 0.02) discard;"}
${ou}
diffuseColor = vec4(leaf.rgb * vShade.x, cover);`).replace("#include <normal_fragment_begin>",`vec3 normal = normalize(vNormal);
vec3 nonPerturbedNormal = normal;`).replace("#include <lights_fragment_end>",bp(n))},s}function Ty(i,{size:t}){let e=new as({side:Qe});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,i),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${Mp}`).replace("#include <begin_vertex>",`vec3 transformed = place(position, aEx.y);
vLeaf = uv;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tLeaf;
varying vec2 vLeaf;`).replace("#include <map_fragment>",`${au(t)}
if (leaf.a < 0.42) discard;`)},e}var wp=4;function Ay(i){let t=new Ke({side:Qe});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 iA, iB;
uniform vec4 uKind[${cr.length}]; // \uBC18\uB108\uBE44, \uB192\uC774, \uCF1C\uC9C0\uB294 \uAC70\uB9AC, \uBC14\uB2E5
uniform float uTime;
varying vec2 vLeaf;
varying float vShade, vFade;`).replace("#include <beginnormal_vertex>",`vec3 toCam = vec3(cameraPosition.x - iA.x, 0.0, cameraPosition.z - iA.z);
float camD = length(toCam);
toCam /= max(camD, 0.001);
vec3 right = vec3(toCam.z, 0.0, -toCam.x);
vec3 objectNormal = normalize(toCam * 0.55 + right * position.x * 0.95 + vec3(0.0, position.y * 1.1 - 0.05, 0.0));`).replace("#include <begin_vertex>",`int kind = int(iB.w + 0.5);
vec4 K = uKind[kind];
vec3 transformed = iA.xyz + right * position.x * K.x * iA.w + vec3(0.0, (K.w + position.y * K.y) * iA.w, 0.0);
transformed.xz += vec2(0.8, 0.5) * sin(uTime * 1.25 + iA.x * 0.31 + iA.z * 0.23) * 0.05 * position.y * iA.w;
float turn = atan(toCam.x, toCam.z) - atan(iB.y, iB.x);
float view = mod(floor(turn / 1.5707963 + 0.5) + 8.0, 4.0);
vLeaf = vec2((view + 0.5 + position.x * 0.5) / 4.0, (float(kind) + position.y) / ${cr.length.toFixed(1)});
vShade = iB.z;
vFade = smoothstep(K.z - ${wp.toFixed(1)}, K.z, camD);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tFar;
varying vec2 vLeaf;
varying float vShade, vFade;
${ru}`).replace("#include <map_fragment>",`vec4 leaf = texture2D(tFar, vLeaf);
if (leaf.a < 0.36 || dither(gl_FragCoord.xy) >= vFade) discard;
leaf.rgb /= max(leaf.a, 0.05);
diffuseColor = vec4(leaf.rgb * leaf.rgb * vShade, 1.0);`).replace("#include <normal_fragment_begin>",`vec3 normal = normalize(vNormal);
vec3 nonPerturbedNormal = normal;`).replace("#include <lights_fragment_end>",bp(1))},t}function Ry(i,t,e){let n=new Ke({map:i});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 iA, iB;
varying float vShade;
varying vec3 vAt;`).replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(normal.x * iB.x + normal.z * iB.y, normal.y, normal.z * iB.x - normal.x * iB.y);").replace("#include <begin_vertex>",`vec3 q = position * iA.w;
vec3 transformed = vec3(q.x * iB.x + q.z * iB.y, q.y, q.z * iB.x - q.x * iB.y) + iA.xyz;
vAt = transformed;
vShade = iB.z * mix(0.42, 1.0, smoothstep(iB.w - 0.03, iB.w + 0.4, position.y)); // \uB545\uC5D0 \uB2FF\uB294 \uACF3\uC740 \uC5B4\uB461\uAC8C (iB.w = \uB545\uC5D0 \uBB3B\uD78C \uB192\uC774)`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying float vShade;
varying vec3 vAt;
${ru}${Sp}`).replace("#include <map_fragment>",`#include <map_fragment>
if (uCar.w > 0.0 && dither(gl_FragCoord.xy) < inWay(vAt)) discard;
diffuseColor.rgb *= vShade;`).replace("#include <emissivemap_fragment>",`totalEmissiveRadiance += diffuseColor.rgb * ${e.toFixed(2)};`)},n}function Cy(){let i=new as;return i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 iA, iB;`).replace("#include <begin_vertex>",`vec3 q = position * iA.w;
vec3 transformed = vec3(q.x * iB.x + q.z * iB.y, q.y, q.z * iB.x - q.x * iB.y) + iA.xyz;`)},i}var Sa=class{constructor(t,e,n){this.geo=t,this.data=new Float32Array(n*8),this.buf=new ra(this.data,8),this.buf.setUsage(ei),t.setAttribute("iA",new Gs(this.buf,4,0)),t.setAttribute("iB",new Gs(this.buf,4,4)),t.instanceCount=0,this.mesh=new fe(t,e),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.max=n,this.n=this.near=0,this.mesh.onBeforeShadow=()=>{t.instanceCount=this.casting},this.mesh.onAfterShadow=()=>{t.instanceCount=this.drawn}}push(t,e,n=!0){if(this.n>=this.max)return;let s=this.data,r=this.n++*8;if(n){let a=this.near++*8;a!==r&&s.copyWithin(r,a,a+8),r=a}for(let a=0;a<8;a++)s[r+a]=t[e+a]}flush(){this.geo.instanceCount=this.drawn=this.n,this.casting=this.near,this.mesh.visible=this.n>0,this.n&&(this.buf.clearUpdateRanges(),this.buf.addUpdateRange(0,this.n*8),this.buf.needsUpdate=!0),this.n=this.near=0}},Ge={grid:new Map,size:8,add(i,t,e){let n=Math.floor(i/this.size)*4096+Math.floor(t/this.size);this.grid.has(n)||this.grid.set(n,[]),this.grid.get(n).push({x:i,z:t,r:e})},near(i,t,e=[]){let n=Math.floor(i/this.size),s=Math.floor(t/this.size);for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++){let o=this.grid.get((n+r)*4096+s+a);if(o)for(let l of o)e.push(l)}return e}},Py={redrock:[1.5,.55],boulder:[1.15,.45],mossrock:[1.1,.35]};function Iy(i,t,e,n,s){let r=Yt(t,e);if(i.id==="log"){let h=Yt(t+1,e)-Yt(t-1,e),u=Yt(t,e+1)-Yt(t,e-1);Math.hypot(h,u)>.12&&(s=Math.atan2(-u,h));let f=Math.sin(s)*.8*n,m=Math.cos(s)*.8*n,v=Math.cos(s)*.3*n,p=-Math.sin(s)*.3*n,g=Math.min(r,Yt(t+f,e+m),Yt(t-f,e-m),Yt(t+v,e+p),Yt(t-v,e-p));return[Math.max(g,r-.4*n)-.04*n,s,.04]}let a=i.high*.62*n,o=r;for(let h=0;h<6;h++)o=Math.min(o,Yt(t+Math.cos(h*1.047)*a,e+Math.sin(h*1.047)*a));let c=(.13+.26*Math.min(1,Math.hypot(Yt(t+1,e)-Yt(t-1,e),Yt(t,e+1)-Yt(t,e-1))/2))*i.high;return[Math.max(o,r-i.high*.6*n)-c*n,s,c]}function Ly(i,t,e){let n=i-sn.x,s=t-sn.z,r=Math.cos(sn.yaw),a=Math.sin(sn.yaw),o=Math.abs(n*r-s*a),l=n*a+s*r;return Math.abs(l)>40||o>30?!1:Math.hypot(o-sn.half-.8,l)<e+.8||e>3&&o<6&&l>-12&&l<sn.start+4}async function Ep(i,t,e,{low:n,tier:s}){let r=n?"_lo":"",[a,o]=await Promise.all([fetch(`${e}/plants.bin`).then(Mt=>{if(!Mt.ok)throw new Error("plants.bin");return Mt.arrayBuffer()}),tu(`${e}/leaves${r}.webp`,`${e}/leaves_a${r}.webp`)]),l=new vn(o.data,o.width,o.height,dn);l.magFilter=be,l.minFilter=ze,l.generateMipmaps=!0,l.anisotropy=n?1:4,l.needsUpdate=!0;let c=`vec2(${o.width.toFixed(1)}, ${o.height.toFixed(1)})`,h=new Ce;h.name="flora",t.add(h);let u=n?46:118,d=n?48:105,f=n?30:s==="mid"?42:75,m=n?130:300,v=s==="mid"?78:100,p={value:0},g=(Mt,xt)=>({tLeaf:{value:l},uTime:p,uCar:Yl,uFade:{value:new ht(Mt,xt)}}),y=ie.kinds.map((Mt,xt)=>({...Mt,i:xt})),w=!n,_=64,T=new Map,E=new DataView(a),x=a.byteLength/8,S=su(3);for(let Mt=0;Mt<x;Mt++){let xt=Mt*8,It=E.getUint16(xt,!0)/60-512,Lt=E.getUint16(xt+2,!0)/60-512,Z=E.getUint8(xt+4)/80,at=E.getUint8(xt+6),it=E.getUint8(xt+5)/256*Zl,dt=y[at],st=Math.floor(It/_)*100+Math.floor(Lt/_);if(Ly(It,Lt,dt.hit?4.2:1.6)||lp(It,Lt,dt.hit?2.4:.2))continue;T.has(st)||T.set(st,{box:new Dn,list:y.map(()=>[])});let Nt=T.get(st),Ct=Yt(It,Lt),zt=Ct-.06*Z,$t=Math.max(0,cr.indexOf(dt.id));vp.includes(dt.id)&&([zt,it,$t]=Iy(dt,It,Lt,Z,it)),Nt.list[at].push(It,zt,Lt,Z,Math.cos(it),Math.sin(it),.82+.34*S(),$t),Nt.box.expandByPoint(oe(It-3,Ct-1,Lt-3)),Nt.box.expandByPoint(oe(It+3,Ct+dt.high*Z,Lt+3));let Zt=Py[dt.id];if(Zt)for(let O of[-1,1])Ge.add(It+O*Math.sin(it)*Zt[1]*Z,Lt+O*Math.cos(it)*Zt[1]*Z,Zt[0]*Z);else dt.hit&&Ge.add(It,Lt,dt.hit*Z)}let I=y.map(Mt=>{let xt=0;for(let It of T.values())xt+=It.list[Mt.i].length/8;return xt});for(let Mt of T.values())Mt.list=Mt.list.map(xt=>xt.length?new Float32Array(xt):null);let A=y.map(()=>null),P=y.map(()=>null),N=yp(g(u-wp,u),{low:n,size:c}),F=yp(g(d*.75,d),{low:n,size:c,glow:.3}),R=w?Ty(g(0,1),{size:c}):null;y.forEach(Mt=>{let xt=Ma[Mt.id]||_p[Mt.id];if(!xt)return;let It=new $l(11+Mt.i*7);xt(It,n);let Lt=new Sa(It.geometry(),Ma[Mt.id]?N:F,Math.min(I[Mt.i],Ma[Mt.id]?700:2600));Lt.mesh.castShadow=w,Lt.mesh.receiveShadow=w,R&&(Lt.mesh.customDepthMaterial=R),Lt.mesh.name=Mt.id,h.add(Lt.mesh),A[Mt.i]=Lt});let U=[],k=n?192:256,B=new _n(k*4,k*cr.length,{generateMipmaps:!0,minFilter:ze,magFilter:be,depthBuffer:!0});{let Mt=new Fe({side:Qe,uniforms:{tLeaf:{value:l},uRot:{value:0}},vertexShader:`attribute vec2 aEx; uniform float uRot; varying vec2 vLeaf; varying float vAo;
void main() { vLeaf = uv; vAo = aEx.x; float c = cos(uRot), s = sin(uRot);
  gl_Position = projectionMatrix * viewMatrix * vec4(position.x * c - position.z * s, position.y, position.z * c + position.x * s, 1.0); }`,fragmentShader:`uniform sampler2D tLeaf; varying vec2 vLeaf; varying float vAo;
void main() { vec4 leaf = texture2D(tLeaf, vLeaf); if (leaf.a < 0.4) discard; ${ou}
  gl_FragColor = vec4(sqrt(clamp(leaf.rgb * vAo, 0.0, 1.0)), 1.0); }`}),xt=new Ti,It=new os(-1,1,1,0,.1,200),Lt=new te;It.position.set(0,0,80),i.getClearColor(Lt);let Z=i.getClearAlpha(),at=i.autoClear;i.setRenderTarget(B),i.setClearColor(0,0),i.clear(),i.autoClear=!1,cr.forEach((it,dt)=>{let st=A[y.findIndex(Bt=>Bt.id===it)].geo;st.computeBoundingBox();let Nt=st.boundingBox,Ct=Math.max(-Nt.min.x,Nt.max.x,-Nt.min.z,Nt.max.z)*1.02,zt=Nt.max.y-Math.min(0,Nt.min.y),$t=Nt.max.y+zt*.035,Zt=Math.min(0,Nt.min.y)-zt*.03;U.push(new xe(Ct,$t-Zt,u,Zt)),Object.assign(It,{left:-Ct,right:Ct,top:$t,bottom:Zt}),It.updateProjectionMatrix();let O=new Ie;for(let Bt of["position","uv","aEx"])O.setAttribute(Bt,st.attributes[Bt]);O.setIndex(st.index);let le=new fe(O,Mt);le.frustumCulled=!1,xt.add(le);for(let Bt=0;Bt<4;Bt++)Mt.uniforms.uRot.value=Bt*Math.PI/2,B.viewport.set(Bt*k,dt*k,k,k),B.scissor.set(Bt*k,dt*k,k,k),B.scissorTest=!0,i.setRenderTarget(B),i.render(xt,It);xt.remove(le)}),B.scissorTest=!1,B.viewport.set(0,0,k*4,k*cr.length),i.setRenderTarget(null),i.setClearColor(Lt,Z),i.autoClear=at,Mt.dispose()}let K=new jn;K.setAttribute("position",new ce([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),K.setAttribute("normal",new ce([0,0,1,0,0,1,0,0,1,0,0,1],3)),K.setIndex([0,1,2,2,1,3]);let H=new Sa(K,Ay({tFar:{value:B.texture},uKind:{value:U},uTime:p}),4200);H.mesh.name="far-trees",h.add(H.mesh);let Y=w?Cy():null;await Promise.all(vp.map(async Mt=>{let xt=y.find(It=>It.id===Mt);try{let[It,Lt,Z,at]=await Promise.all([n?null:mi(`${e}/${Mt}.glb`),mi(`${e}/${Mt}_lo.glb`),n?null:rn(`${e}/${Mt}.webp`),rn(`${e}/${Mt}_lo.webp`)]),it=(dt,st,Nt)=>{let Ct=dt.geos[0].clone(),zt=new jn,$t=Ct.attributes.position,Zt=new Float32Array($t.count*3),O=new L;for(let me=0;me<$t.count;me++)O.fromBufferAttribute($t,me).applyMatrix4(dt.matrix).toArray(Zt,me*3);zt.setAttribute("position",new Pe(Zt,3)),zt.setAttribute("normal",Ct.attributes.normal),zt.setAttribute("uv",Ct.attributes.uv),zt.setIndex(Ct.index);let le=Ry(st,{uCar:Yl},n?.14:.05);Mt==="redrock"&&le.color.setRGB(1.6,1.42,.8);let Bt=new Sa(zt,le,Nt);return Bt.mesh.castShadow=Bt.mesh.receiveShadow=w,Y&&(Bt.mesh.customDepthMaterial=Y),Bt.mesh.name=Mt,h.add(Bt.mesh),Bt};It&&(A[xt.i]=it(It,Z,Math.min(400,I[xt.i]))),P[xt.i]=it(Lt,at,I[xt.i]),It||(A[xt.i]=P[xt.i])}catch(It){console.warn(`${Mt}: \uBC14\uC704 \uBAA8\uB378\uC774 \uC5C6\uC5B4\uC694`,It.message)}}));let j=Dy({tLeaf:l,uTime:p,low:n,mid:s==="mid",size:c});h.add(j.mesh);let nt=new bn,wt=new Jt,q=oe(1e9,0,0),ut=new $e,Pt=[...new Set([...A,...P,H].filter(Boolean))],kt=y.map(Mt=>Ma[Mt.id]?0:_p[Mt.id]?1:2),gt={density:1};function Vt(Mt,xt,It,Lt){if(p.value+=xt,Lt?Yl.value.set(Lt.x,Lt.y+1.4,Lt.z,1):Yl.value.w=0,j.update(Mt),q.distanceToSquared(Mt.position)<.35&&Math.abs(ut.dot(Mt.quaternion))>.99996)return;q.copy(Mt.position),ut.copy(Mt.quaternion),nt.setFromProjectionMatrix(wt.multiplyMatrices(Mt.projectionMatrix,Mt.matrixWorldInverse));let Z=Mt.position.x,at=Mt.position.z,it=d*gt.density,dt=u-9;for(let st of T.values()){let Nt=st.box.distanceToPoint(Mt.position);Nt>It||!nt.intersectsBox(st.box)&&(!w||Nt>60)||st.list.forEach((zt,$t)=>{if(!zt)return;let Zt=kt[$t],O=A[$t];if(!(Zt===1&&Nt>it)&&!(Zt===2&&Nt>m))for(let le=0;le<zt.length;le+=8){let Bt=zt[le]-Z,me=zt[le+2]-at,lt=Math.sqrt(Bt*Bt+me*me);if(Zt===0)lt<u&&O.push(zt,le,lt<v),lt>dt&&H.push(zt,le);else if(Zt===1)lt<it&&O.push(zt,le,lt<v);else if(O){let Ee=Math.max(.3,Math.min(1,y[$t].high*zt[le+3]/2.6));lt<m*Ee&&(lt<f*Ee?O:P[$t]).push(zt,le,lt<v)}}})}for(let st of Pt)st.flush()}return{group:h,update:Vt,near:u,setDensity(Mt){gt.density=Mt,F.userData.k=Mt,q.x=1e9,j.setDensity(Mt)}}}function Dy({tLeaf:i,uTime:t,low:e,mid:n,size:s}){let r=e?52:n?120:180,a=e?.8:n?.66:.54,o=r*a,l=new $l(5),c=e?1:n?2:3;for(let w=0;w<c;w++){let _=w/c*Zl*(c===2?.75:1)+.4,T=Math.cos(_),E=Math.sin(_),x=l.pos.length/3;[[-.5,0],[.5,0],[-.5,1],[.5,1]].forEach(([S,I])=>{let A=.05+I*.3;e?l.pos.push(S,I,-A):l.pos.push(S*T-A*E,I,S*E+A*T),l.nor.push(0,1,0),l.uv.push(S+.5,1-I),l.ex.push(1,I)}),l.idx.push(x,x+1,x+2,x+2,x+1,x+3)}let h=l.geometry(),u=su(77),d=new Float32Array(r*r*4),f=[...Array(r*r).keys()];for(let w=f.length-1;w>0;w--){let _=Math.floor(u()*(w+1));[f[w],f[_]]=[f[_],f[w]]}f.forEach((w,_)=>d.set([w%r*a+u()*a,Math.floor(w/r)*a+u()*a,u(),u()],_*4)),h.setAttribute("iC",new hi(d,4)),h.instanceCount=r*r;let m=new Ke({side:Qe});m.alphaToCoverage=!e;let v=ie.n,p={tLeaf:{value:i},uTime:t,tHeight:nn.uniforms.tHeight,tSplat0:nn.uniforms.tSplat0,tSplat2:nn.uniforms.tSplat2,tTint:nn.uniforms.tTint,tNorm:nn.uniforms.tNorm,uMid:{value:new ht}};m.onBeforeCompile=w=>{Object.assign(w.uniforms,p),w.vertexShader=w.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 iC;
attribute vec2 aEx;
uniform highp sampler2D tHeight;
uniform sampler2D tSplat0, tSplat2, tTint, tNorm;
uniform vec2 uMid;
uniform float uTime;
varying vec2 vLeaf;
varying vec3 vTint;
float hAt(vec2 p) {
  vec2 q = (p + ${(ie.size/2).toFixed(1)}) / ${(ie.size/(v-1)).toFixed(1)}, f = fract(q);
  ivec2 i = ivec2(floor(q));
  float a = texelFetch(tHeight, i, 0).r, b = texelFetch(tHeight, i + ivec2(1, 0), 0).r, c = texelFetch(tHeight, i + ivec2(0, 1), 0).r, d = texelFetch(tHeight, i + ivec2(1, 1), 0).r;
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}`).replace("#include <beginnormal_vertex>",`vec2 at = iC.xy + floor((uMid - iC.xy) / ${o.toFixed(3)} + 0.5) * ${o.toFixed(3)};
vec2 g01 = at / ${ie.size.toFixed(1)} + 0.5;
vec3 objectNormal = normalize(textureLod(tNorm, g01, 0.0).xyz * 2.0 - 1.0);`).replace("#include <begin_vertex>",`float meadow = textureLod(tSplat0, g01, 0.0).r, dry = textureLod(tSplat2, g01, 0.0).g;
float want = smoothstep(0.1, 0.6, max(meadow, dry));
float keep = step(iC.z * 0.92 + 0.06, want) * smoothstep(${(o*.5).toFixed(2)}, ${(o*.36).toFixed(2)}, distance(at, uMid));
float hh = hAt(at);
keep *= step(0.25, hh);
float high = mix(0.26, 0.62, iC.w * iC.w) * mix(0.7, 1.1, want) * keep;
${e?"vec2 look = normalize(cameraPosition.xz - at); float ca = look.y, sa = -look.x;":"float ca = cos(iC.z * 40.0), sa = sin(iC.z * 40.0);"}
vec3 p = vec3(position.x * ca - position.z * sa, position.y, position.z * ca + position.x * sa) * vec3(high * 1.3 + 0.35 * keep, high, high * 1.3 + 0.35 * keep);
float gust = sin(uTime * 1.6 + at.x * 0.24 + at.y * 0.17) + 0.5 * sin(uTime * 3.7 + at.x * 1.1);
p.xz += vec2(0.11, 0.07) * gust * aEx.y * high;
vec3 transformed = vec3(at.x, hh - 0.03, at.y) + p;
float cell = dry > meadow ? ${Ve.drygrass}.0 : (fract(iC.w * 37.0) > 0.955 ? ${Ve.flowers}.0 : ${Ve.grass}.0);
vec2 cuv = vec2(mod(cell, 5.0), floor(cell / 5.0));
vLeaf = (cuv + ${lr.toFixed(5)} + uv * ${(1-2*lr).toFixed(5)}) / vec2(5.0, 4.0);
vTint = textureLod(tTint, g01, 0.0).rgb * 2.0 * mix(0.5, 0.8, aEx.y) * (0.86 + 0.28 * fract(iC.w * 7.0)) * (dry > meadow ? vec3(1.0) : vec3(0.98, 0.9, 0.72));`),w.fragmentShader=w.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tLeaf;
varying vec2 vLeaf;
varying vec3 vTint;`).replace("#include <map_fragment>",`${au(s)}
${e?"if (leaf.a < 0.4) discard; float cover = 1.0;":"float cover = clamp((leaf.a - 0.4) / max(fwidth(leaf.a), 0.001) + 0.5, 0.0, 1.0); if (cover < 0.02) discard;"}
${ou}
diffuseColor = vec4(leaf.rgb * vTint, cover);`).replace("#include <normal_fragment_begin>",`vec3 normal = normalize(vNormal);
vec3 nonPerturbedNormal = normal;`)};let g=new fe(h,m);g.frustumCulled=!1,g.receiveShadow=!e,g.name="grass";let y=new L;return{mesh:g,update(w){w.getWorldDirection(y);let _=Math.hypot(y.x,y.z)||1,T=o*.4;p.uMid.value.set(w.position.x+y.x/_*T,w.position.z+y.z/_*T)},setDensity(w){h.instanceCount=Math.round(r*r*w),g.visible=w>.05}}}var ba=class{constructor(){this.p=[],this.n=[],this.u=[],this.i=[]}add(t,e,n=[1,1]){let s=t.clone().applyMatrix4(e),r=this.p.length/3,a=s.attributes;for(let o=0;o<a.position.count;o++)this.p.push(a.position.getX(o),a.position.getY(o),a.position.getZ(o)),this.n.push(a.normal.getX(o),a.normal.getY(o),a.normal.getZ(o)),this.u.push(a.uv.getX(o)*n[0],a.uv.getY(o)*n[1]);for(let o=0;o<s.index.count;o++)this.i.push(r+s.index.getX(o))}box(t,e,n,s,r,a,o=0,l=0,c=0){let h=new Jt().compose(new L(t,e,n),new $e().setFromEuler(new kn(l,o,c,"YXZ")),new L(1,1,1));this.add(new ui(s,r,a),h,[Math.max(s,a)/2.4,Math.max(r,Math.min(s,a))/2.4])}log(t,e,n,s=8){let r=e.clone().sub(t),a=r.length(),o=new Jt().compose(t.clone().add(e).multiplyScalar(.5),new $e().setFromUnitVectors(new L(0,1,0),r.normalize()),new L(1,1,1)),l=new ss(n*.94,n,a,s),c=l.attributes.uv,h=Math.max(.14,Math.min(2,n*6.28/1.5)),u=(t.x*.37+t.z*.23)%1;for(let d=0;d<c.count;d++)c.setXY(d,u+h*Math.abs(2*c.getX(d)-1),u+c.getY(d)*a/1.7);this.add(l,o)}mesh(t,e){let n=new Ie;n.setAttribute("position",new ce(this.p,3)),n.setAttribute("normal",new ce(this.n,3)),n.setAttribute("uv",new ce(this.u,2)),n.setIndex(this.i);let s=new fe(n,t);return s.castShadow=s.receiveShadow=e,s}},On=(i,t,e)=>new L(i,t,e);function lu(i,t,e,n,s){let r=document.createElement("canvas");r.width=Math.round(e*s),r.height=Math.round(n*s);let a=r.getContext("2d");if(i){let c=r.height*1.1;for(let h=0;h<r.width;h+=c)a.drawImage(i,h,0,c,c)}else a.fillStyle="#7a5636",a.fillRect(0,0,r.width,r.height);a.fillStyle="rgba(38,20,8,0.34)",a.fillRect(0,0,r.width,r.height),a.strokeStyle="rgba(20,10,4,0.55)",a.lineWidth=r.height*.05,a.strokeRect(0,0,r.width,r.height),a.textAlign="center",a.textBaseline="middle";let o=r.height*(t.length>1?.34:.53);t.forEach((c,h)=>{let u=r.height*(t.length>1?h?.2:.38:.56),d=()=>a.font=`900 ${u}px "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", sans-serif`;d();let f=a.measureText(c).width;f>r.width*.9&&(u*=r.width*.9/f,d()),a.fillStyle="rgba(0,0,0,0.55)",a.fillText(c,r.width/2+u*.045,o+u*.06),a.fillStyle=h?"#f2dfb4":"#fff3d2",a.fillText(c,r.width/2,o),o+=r.height*.38});let l=new is(r);return l.colorSpace=Be,l.anisotropy=4,l}var Ny={cabin:[[0,-2.4,2.5],[0,0,2.5],[0,2.4,2.5]],tower:[[0,0,2.1]],skeleton:[[-3.4,0,1.5],[0,0,1.7],[3.4,0,1.5]],nest:[[0,0,1.9]],tent:[[-.9,0,1.6],[.9,0,1.6]],bones:[[-1.8,0,1.6],[1.4,0,1.8]],fossil:[[-.8,0,1],[.8,0,1]]};function Fy(i,t,e,n,s){let r=11,a=()=>((r=r*16807%2147483647)-1)/2147483646,o=new ba,l=i?34:96;for(let m=0;m<l;m++){let v=m/l,p=m*2.39996,g=1.86-v*.16+(a()-.5)*.34,y=p+Math.PI/2+(a()-.5)*.8,w=.45+a()*.4,_=On(Math.cos(p)*g,.06+v*.44+a()*.06,Math.sin(p)*g),T=On(Math.cos(y)*w,(a()-.5)*.24,Math.sin(y)*w);o.log(_.clone().sub(T),_.clone().add(T),.026+a()*.03,i?4:6)}let c=[[2.75,-.7],[2.42,.02],[2.1,.3],[1.86,.38],[1.6,.26],[1.35,.08],[0,.04]].map(([m,v])=>new ht(m,v)),h=new jr(c,i?16:28),u=h.attributes.position;for(let m=0;m<u.count;m++){let v=Math.atan2(u.getZ(m),u.getX(m)),p=1+.045*Math.sin(v*3+1)+.03*Math.sin(v*7);u.setXYZ(m,u.getX(m)*p,u.getY(m)*(1+.16*Math.sin(v*5)),u.getZ(m)*p)}for(let m=0;m<u.count;m++)h.attributes.uv.setXY(m,u.getX(m)/1.5,u.getZ(m)/1.5);let d=new fe(h,new n({map:e,...s}));d.name="soil";let f=o.mesh(t,!i);return d.receiveShadow=d.castShadow=!i,[d,f]}var Uy=new Set(["nest","bones","fossil"]),Ap=.42,Tp={skeleton:[["\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4 \uD654\uC11D","\uBF08\uAC00 \uC624\uB79C \uC2DC\uAC04\uC744 \uC9C0\uB098 \uB3CC\uC774 \uB418\uC5C8\uC5B4\uC694"],4.2,3.9],bones:[["\uBAA8\uB798\uC5D0 \uBB3B\uD78C \uACF5\uB8E1 \uBF08","\uC0B4\uC0B4 \uD138\uBA74 \uBF08\uAC00 \uB4DC\uB7EC\uB098\uC694"],3.1,3.3],fossil:[["\uACF5\uB8E1 \uBC1C\uC790\uAD6D \uD654\uC11D","\uC9C4\uD759\uC5D0 \uCC0D\uD78C \uBC1C\uC790\uAD6D\uC774 \uB3CC\uC774 \uB418\uC5C8\uC5B4\uC694"],2.6,1.6]};async function Oy(i,t,{low:e,Mat:n,opt:s,barkMat:r}){let a=e?"_lo":"",o=ie.sets||[],l=[];return await Promise.all([...new Set(o.map(c=>c[0]))].map(async c=>{try{let[h,u]=await Promise.all([mi(`${t}/${c}${a}.glb`),rn(`${t}/${c}${a}.webp`)]),d=new n({map:u,emissive:"#ffffff",emissiveMap:u,emissiveIntensity:e?.32:.12,...s}),f=c==="nest"?Fy(e,r,await rn(`${t}/mud.webp`,{repeat:!0}),n,s):[];for(let[m,v,p,g,y]of o){if(m!==c)continue;let w=new fe(h.geos[0],d);w.applyMatrix4(h.matrix),w.castShadow=w.receiveShadow=!e;let _=new Ce;if(_.add(w,...f.map(x=>x.clone())),_.position.set(v,Yt(v,p)+(c==="skeleton"?Ap:0),p),_.rotation.y=g,Uy.has(c)){let x=On(Yt(v-1.5,p)-Yt(v+1.5,p),3,Yt(v,p-1.5)-Yt(v,p+1.5)).normalize();_.quaternion.premultiply(new $e().setFromUnitVectors(On(0,1,0),x))}if(c==="nest"&&Math.hypot(v-Le.gobi.x,p-Le.gobi.z)<Le.gobi.r){let x=_.getObjectByName("soil");x.material=x.material.clone(),x.material.color.setRGB(2,2.3,2.6)}_.scale.setScalar(y),_.name=c,_.updateMatrixWorld(!0),_.traverse(x=>x.matrixAutoUpdate=!1),i.add(_),l.push({g:_,x:v,z:p});let T=Math.cos(g),E=Math.sin(g);for(let[x,S,I]of Ny[c]||[])Ge.add(v+(x*T+S*E)*y,p+(S*T-x*E)*y,I*y)}}catch(h){console.warn(`${c}: \uBAA8\uB378\uC774 \uC5C6\uC5B4\uC694`,h.message)}})),l}async function Rp(i,t,{low:e}){let n=!e,[s,r]=await Promise.all(["wood","bark"].map(_=>rn(`${t}/${_}.webp`,{repeat:!0,max:e?512:0}).catch(T=>(console.warn("\uB098\uBB34 \uADF8\uB9BC\uC774 \uC5C6\uC5B4\uC694",_,T.message),null)))),a=e?Ke:di,o=e?{}:{roughness:.85},l=(_,T="#ffffff")=>e&&_?{emissiveMap:_,emissive:T,emissiveIntensity:.3}:{},c=new a({map:s,color:s?"#d9cbb8":"#8a6440",...l(s,"#d9cbb8"),...o});r&&(r.wrapS=r.wrapT=Us);let h=new a({map:r,color:r?"#e2d3c2":"#6d4c34",...l(r,"#e2d3c2"),...o}),u=new Ce;u.name="props",i.add(u);let d=new ba,f=new ba,m=(_,T,E,x,S,I,A,P=.17)=>{for(let N of[1,-1]){let F=new fe(new Kn(T,E),new a({map:_,...l(_),...o}));F.position.set(x+Math.sin(A)*P*N,S,I+Math.cos(A)*P*N),F.rotation.y=A+(N<0?Math.PI:0),F.receiveShadow=n,u.add(F)}};{let{x:_,z:T,yaw:E,half:x}=sn,S=Yt(_,T),I=Math.cos(E),A=Math.sin(E),P=(F,R,U=0)=>On(_+F*I+U*A,S+R,T-F*A+U*I),N=(F,R,U,k,B,K)=>{let H=P(F,0,B);H.y=Yt(H.x,H.z)-.6,f.log(H,P(R,U,B*.7),k,K),Ge.add(H.x,H.z,k+.2)};for(let F of[-1,1])N(F*x,F*(x-.35),12.7,.82,0,e?10:16),N(F*(x+1.65),F*(x+1.1),9.4,.52,.4,e?8:12),f.log(P(F*(x+1.7),8.6),P(F*(x-3),12),.28);f.log(P(-x-2.4,12),P(x+2.4,12),.5,e?8:12),f.log(P(-x-1.4,8.5),P(x+1.4,8.5),.36,e?8:12),d.box(_,S+10.25,T,12,2.85,.34,E),m(lu(s?.image,["\uB2E4\uC774\uB178 \uD30C\uD06C","\uACF5\uB8E1\uB4E4\uC774 \uC0AC\uB294 \uC12C"],11.8,2.66,e?62:104),11.8,2.66,_,S+10.25,T,E,.19)}for(let[_,T]of Object.entries(Le)){if(_==="sky"||_==="plaza")continue;let E=or(T.x,T.z),x=E.road.pts,S=x.length,I=(E.i-7+S)%S,A=x[I],P=x[(I+1)%S],N=P[0]-A[0],F=P[1]-A[1],R=Math.hypot(N,F)||1,U=null;for(let nt of[1,-1])for(let wt of[6.4,7.6]){let q=A[0]+-F/R*wt*nt,ut=A[1]+N/R*wt*nt,Pt=Yt(q,ut);if(Pt<.5||Wl(q,ut)<4)continue;let kt=Math.abs(Pt-Yt(A[0],A[1]))+Ge.near(q,ut).filter(gt=>Math.hypot(gt.x-q,gt.z-ut)<4+gt.r).length*2;(!U||kt<U.score)&&(U={x:q,z:ut,h:Pt,score:kt})}if(!U)continue;let{x:k,z:B,h:K}=U,H=Math.atan2(N,F)+.32,Y=Math.cos(H),j=Math.sin(H);for(let nt of[-1,1])f.log(On(k+Y*2.15*nt,K-.6,B-j*2.15*nt),On(k+Y*2.1*nt,K+3.5,B-j*2.1*nt),.17);d.box(k,K+2.55,B,4.9,1.4,.26,H),d.box(k,K+3.42,B,5.4,.12,.75,H),m(lu(s?.image,[`${T.emoji} ${T.name}`],4.7,1.25,e?90:140),4.7,1.25,k,K+2.55,B,H),Ge.add(k+Y*2.1,B-j*2.1,.35),Ge.add(k-Y*2.1,B+j*2.1,.35)}for(let[_,T,E,x,S]of ie.sets||[]){if(!Tp[_])continue;let[I,A,P]=Tp[_],N=Math.cos(x),F=Math.sin(x);if(_==="skeleton")for(let B=-2;B<=2;B++)d.box(T+B*.92*F,Yt(T,E)+Ap-.5,E+B*.92*N,12.8,1,.9,x);let R=T+(A*N+P*F)*S,U=E+(P*N-A*F)*S,k=Yt(R,U);for(let B of[-1,1])f.log(On(R+N*1.15*B,k-.4,U-F*1.15*B),On(R+N*1.15*B,k+1.65,U-F*1.15*B),.08,6);d.box(R,k+1.2,U,2.7,.82,.12,x),m(lu(s?.image,I,2.6,.76,e?130:200),2.6,.76,R,k+1.2,U,x,.07),Ge.add(R,U,1)}{let _=pe,T=Math.atan2(_.dx,_.dz),E=(F,R)=>[_.x+_.dx*F+_.dz*R,_.z+_.dz*F-_.dx*R],x=e?1.6:.8;for(let F=x/2;F<_.len-_.end*.9;F+=x){let[R,U]=E(F,0);d.box(R,_.y-.09,U,_.w*2,.16,x-.05,T)}let[S,I]=E(_.len,0);for(let F=-_.end+x/2;F<_.end;F+=x){let R=2*Math.sqrt(_.end*_.end-F*F),U=S+_.dx*F,k=I+_.dz*F;d.box(U,_.y-.09,k,R,.16,x-.05,T)}let A=(F,R)=>{let U=Yt(F,R);f.log(On(F,Math.max(U-.5,-9),R),On(F,_.y+1.15,R),.16,6)},P=(F,R)=>{for(let U of[.55,1.05])f.log(On(F[0],_.y+U,F[1]),On(R[0],_.y+U,R[1]),.07,6)};for(let F of[-1,1]){let R=null;for(let U=jh;U<_.len-_.end*.82;U+=4.5){let k=E(U,F*(_.w-.05));A(...k),R?P(R,k):Ge.add(k[0],k[1],.25),R=k}}let N=null;for(let F=0;F<=22;F++){let R=T+Math.PI+.42+F/22*(Math.PI*2-.84),U=[S+Math.sin(R)*_.end,I+Math.cos(R)*_.end];A(...U),N&&P(N,U),N=U}}u.add(d.mesh(c,n),f.mesh(h,n));let v=ie.volcano,p=Yt(v.x,v.z),g=new fe(new Vr(9.5,24).rotateX(-Math.PI/2),new Fe({uniforms:{uTime:{value:0}},fog:!1,vertexShader:"varying vec2 vP; void main() { vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uTime; varying vec2 vP;
void main() { vec2 p = vP * 0.55; float t = uTime * 0.25;
  float n = sin(p.x * 1.7 + t) * sin(p.y * 1.9 - t * 0.8) + 0.6 * sin(p.x * 3.9 - p.y * 2.6 + t * 1.7) + 0.4 * sin(p.y * 6.1 + t * 2.0);
  gl_FragColor = vec4(mix(vec3(0.10, 0.02, 0.01), vec3(4.2, 1.05, 0.12), smoothstep(-0.3, 0.9, n)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`}));g.position.set(v.x,p+2.2,v.z),u.add(g);let y=await Oy(u,t,{low:e,Mat:a,opt:o,barkMat:h}),w=e?190:420;return{group:u,volcano:{x:v.x,z:v.z,top:p+8},update(_,T){g.material.uniforms.uTime.value+=_;for(let E of y)E.g.visible=Math.hypot(E.x-T.x,E.z-T.z)<w}}}function zy(){let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,31);return e.addColorStop(0,"rgba(255,255,255,0.95)"),e.addColorStop(.45,"rgba(255,255,255,0.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new is(i)}var Jl=class{constructor(t,{max:e=260}={}){this.max=e,this.list=[],this.pos=new Float32Array(e*3),this.col=new Float32Array(e*4),this.size=new Float32Array(e);let n=new Ie;n.setAttribute("position",new Pe(this.pos,3).setUsage(ei)),n.setAttribute("aCol",new Pe(this.col,4).setUsage(ei)),n.setAttribute("aSize",new Pe(this.size,1).setUsage(ei)),this.uniforms={tDot:{value:zy()},uPx:{value:600}},this.points=new zr(n,new Fe({uniforms:this.uniforms,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 aCol; attribute float aSize; uniform float uPx; varying vec4 vCol;
void main() { vCol = aCol; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; gl_PointSize = min(aSize * uPx / max(-p.z, 0.1), 500.0); }`,fragmentShader:`uniform sampler2D tDot; varying vec4 vCol;
void main() { float a = texture2D(tDot, gl_PointCoord).a * vCol.a; if (a < 0.004) discard; gl_FragColor = vec4(vCol.rgb, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`})),this.points.frustumCulled=!1,this.points.renderOrder=8,t.add(this.points),this.smokeT=0}add(t){this.list.length<this.max&&this.list.push({t:0,vx:0,vy:0,vz:0,g:0,drag:0,grow:0,...t})}dust(t,e,n,s,r){let a=Math.random;this.add({x:t+(a()-.5)*.4,y:e+.15,z:n+(a()-.5)*.4,vx:(a()-.5)*.8,vy:.5+a()*.8,vz:(a()-.5)*.8,life:.8+a()*.7,size:.5+a()*.5,grow:1.5,c:r?[.75,.84,.86]:[.52,.42,.29],a:(r?.5:.26)*s,drag:1.2})}splash(t,e,n){for(let s=0;s<34;s++){let r=Math.random()*6.283,a=1.2+Math.random()*2.4*Math.sqrt(n);this.add({x:t+Math.cos(r)*n*.5,y:.1,z:e+Math.sin(r)*n*.5,vx:Math.cos(r)*a,vy:2+Math.random()*3.6*Math.sqrt(n),vz:Math.sin(r)*a,g:9,life:.7+Math.random()*.8,size:.35+Math.random()*n*.5,grow:.9,c:[.86,.93,.95],a:.6})}}smoke(t,e,n){if(this.smokeT-=t,this.smokeT>0)return;this.smokeT=.5;let s=Math.random,r=.24+s()*.12;this.add({x:e.x+(s()-.5)*9,y:n,z:e.z+(s()-.5)*9,vx:1.6+s()*.8,vy:4.2+s()*1.6,vz:.6+s()*.5,life:15+s()*6,size:13+s()*6,grow:2.6,c:[r,r*.95,r*.92],a:.42,drag:.03,soft:!0})}update(t,e,n){this.uniforms.uPx.value=n/(2*Math.tan(e.fov*Math.PI/360));let s=0,r=this.list;for(let o=r.length-1;o>=0;o--){let l=r[o];if(l.t+=t,l.t>l.life){r[o]=r[r.length-1],r.pop();continue}let c=Math.max(0,1-l.drag*t);l.vx*=c,l.vz*=c,l.vy=l.vy*c-l.g*t,l.x+=l.vx*t,l.y+=l.vy*t,l.z+=l.vz*t}for(let o of r){let l=o.t/o.life;this.pos.set([o.x,o.y,o.z],s*3),this.col.set([o.c[0],o.c[1],o.c[2],o.a*(o.soft?Math.min(1,l*5):1)*(1-l)**1.3],s*4),this.size[s++]=o.size*(1+o.grow*l)}let a=this.points.geometry;if(a.setDrawRange(0,s),this.points.visible=s>0,s)for(let o of["position","aCol","aSize"])a.attributes[o].needsUpdate=!0}},Kl=class{constructor(t,e=22){let n=new jn,s=new Kn(2,2,8,8).rotateX(-Math.PI/2);n.setAttribute("position",s.attributes.position),n.setIndex(s.index),this.a=new hi(new Float32Array(e*4),4).setUsage(ei),this.b=new hi(new Float32Array(e*3),3).setUsage(ei),n.setAttribute("aA",this.a),n.setAttribute("aB",this.b);let r=ie.n;this.mesh=new fe(n,new Fe({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-8,uniforms:{tHeight:nn.uniforms.tHeight},vertexShader:`attribute vec4 aA; attribute vec3 aB; uniform highp sampler2D tHeight; varying vec2 vP; varying float vK;
float hAt(vec2 p) { vec2 q = (p + ${(ie.size/2).toFixed(1)}) / ${(ie.size/(r-1)).toFixed(1)}, f = fract(q); ivec2 i = ivec2(floor(q));
  return mix(mix(texelFetch(tHeight, i, 0).r, texelFetch(tHeight, i + ivec2(1, 0), 0).r, f.x), mix(texelFetch(tHeight, i + ivec2(0, 1), 0).r, texelFetch(tHeight, i + ivec2(1, 1), 0).r, f.x), f.y); }
void main() { vP = position.xz; vK = aB.z; vec2 l = position.xz * aB.xy; vec2 w = aA.xy + vec2(l.x * aA.z + l.y * aA.w, l.y * aA.z - l.x * aA.w);
  gl_Position = projectionMatrix * viewMatrix * vec4(w.x, max(hAt(w), 0.0) + 0.07, w.y, 1.0); }`,fragmentShader:"varying vec2 vP; varying float vK; void main() { float d = 1.0 - clamp(length(vP), 0.0, 1.0); gl_FragColor = vec4(0.02, 0.03, 0.01, d * d * (3.0 - 2.0 * d) * vK); }"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.max=e,t.add(this.mesh)}update(t){let e=0;for(let n of t){if(e>=this.max)break;this.a.setXYZW(e,n.x,n.z,Math.cos(n.yaw),Math.sin(n.yaw)),this.b.setXYZ(e++,n.w,n.l,n.k??.62)}this.mesh.geometry.instanceCount=e,this.mesh.visible=e>0,this.a.needsUpdate=this.b.needsUpdate=!0}};var Rn={jeep:{name:"\uC9C0\uD504",emoji:"\u{1F699}",maxSpeed:16,radius:1.7,camDist:13.5,length:4.6},dino:{name:"\uACF5\uB8E1\uCC28",emoji:"\u{1F996}",maxSpeed:15,radius:1.8,camDist:14,length:5.2},bus:{name:"\uC0AC\uD30C\uB9AC \uBC84\uC2A4",emoji:"\u{1F68C}",maxSpeed:13,radius:2.4,camDist:18,length:8.4},buggy:{name:"\uBC88\uAC1C \uBC84\uAE30",emoji:"\u{1F3CE}\uFE0F",maxSpeed:21,radius:1.5,camDist:12,length:3.8},monster:{name:"\uBAAC\uC2A4\uD130 \uD2B8\uB7ED",emoji:"\u{1F6FB}",maxSpeed:16,radius:2.1,camDist:16.5,length:5.6}},Cp={};function By(i,t,e){return Cp[i]=Cp[i]||Promise.all([mi(`${t}/${i}.glb`),rn(`${t}/${i}.webp`,{aniso:4,max:e?1024:0})]).then(([n,s])=>{let r=e?new Ke({map:s,emissiveMap:s,emissive:"#ffffff",emissiveIntensity:.26}):new di({map:s,roughness:.5,metalness:.15});return{glb:n,mat:r}})}function hu(i,t,e){let n=new Ce,s=new Ce,r=Rn[i];return n.add(s),n.userData={body:s,wheels:[],kind:i},n.rotation.order="YXZ",By(i,t,e).then(({glb:a,mat:o})=>{let l=r.length,c=new Ke({color:"#0d0d0d"}),h=d=>{let f=new fe(a.geos[d],o);return f.applyMatrix4(a.matrices[d]),f.castShadow=f.receiveShadow=!e,f},u=new Ce;u.scale.setScalar(l),u.add(h(0)),s.add(u);for(let d of a.extras.wheels||[]){let f=new Ce,m=new Ce,v=new Ce;f.position.set(d.x*l,d.y*l,d.z*l),v.scale.set(l*(d.r/a.extras.wheel.r)*(d.x<0?-1:1),l*(d.r/a.extras.wheel.r),l*(d.r/a.extras.wheel.r)),v.add(h(1)),m.add(v),f.add(m),n.add(f),n.userData.wheels.push({steer:f,spin:m,front:d.z>0,r:d.r*l,x:d.x*l,z:d.z*l,y:d.y*l});let p=new fe(new ss(d.r*l*.74,d.r*l*.74,.02,24).rotateZ(Math.PI/2),c);p.position.x=-(Math.abs(d.x)-d.in)*l*Math.sign(d.x)*.86,m.add(p)}}).catch(a=>{console.warn(`${i}: \uCC28 \uBAA8\uB378\uC744 \uBABB \uBD88\uB7EC\uC654\uC5B4\uC694`,a.message);let o=new fe(new ui(r.radius*1.1,1.2,r.length),new Ke({color:"#f28c28"}));o.position.y=1.1,s.add(o)}),n}var cu=i=>Math.atan2(Math.sin(i),Math.cos(i)),hr=(i,t,e)=>Math.max(t,Math.min(e,i)),Pp=[],jl=class{constructor(t,e){this.pos=new L(sn.x+Math.sin(sn.yaw)*sn.start,0,sn.z+Math.cos(sn.yaw)*sn.start),this.heading=sn.yaw-Math.PI,this.speed=0,this.reversing=!1,this.spin=0,this.steer=0,this.bump=0,this.pitch=0,this.roll=0,this.lean=[0,0],this.leanV=[0,0],this.obstacles=[],this.tour=null,this.wet=!1,this.setVehicle(t,e),this.pos.y=Gn(this.pos.x,this.pos.z)}setVehicle(t,e){this.mesh=t,this.maxSpeed=e.maxSpeed,this.maxReverse=Math.round(e.maxSpeed*.45),this.radius=e.radius,this.length=e.length}startTour(){let t=ie.roads.find(r=>r.id==="loop"),e=0,n=1/0;t.pts.forEach((r,a)=>{let o=Math.hypot(r[0]-this.pos.x,r[1]-this.pos.z);o<n&&(n=o,e=a)});let s=[];if(n>30){let r=null;for(let d of ie.roads)d!==t&&d.pts.forEach((f,m)=>{let v=Math.hypot(f[0]-this.pos.x,f[1]-this.pos.z);(!r||v<r.d)&&(r={d:v,r:d,k:m})});let a=r.r.pts,o=a[a.length-1],l=a[0],c=Math.min(...t.pts.map(d=>Math.hypot(d[0]-l[0],d[1]-l[1])));s=Math.min(...t.pts.map(d=>Math.hypot(d[0]-o[0],d[1]-o[1])))<=c?a.slice(r.k):a.slice(0,r.k+1).reverse();let u=s[s.length-1];n=1/0,t.pts.forEach((d,f)=>{let m=Math.hypot(d[0]-u[0],d[1]-u[1]);m<n&&(n=m,e=f)})}this.tour={road:t,i:e,path:s,wait:0}}tourInput(t){let e=this.tour,n=e.road.pts.length,s=()=>e.path.length?e.path[0]:e.road.pts[e.i],r=s(),a=0;for(;Math.hypot(r[0]-this.pos.x,r[1]-this.pos.z)<7&&a++<40;)e.path.length?e.path.shift():e.i=(e.i+1)%n,r=s();let o=1,l=Math.sin(this.heading),c=Math.cos(this.heading);for(let h of this.obstacles){let u=h.x-this.pos.x,d=h.z-this.pos.z,f=u*l+d*c,m=Math.abs(u*c-d*l);f>0&&f<10+h.r+this.length&&m<h.r+this.radius+.4&&(o=Math.min(o,hr((f-h.r-this.length*.7-1.5)/8,0,1)))}return e.wait=o<.05?e.wait+t:0,e.wait>4&&(o=.35),{want:Math.atan2(r[0]-this.pos.x,r[1]-this.pos.z),mag:.52*o}}update(t,e,n,s){let r=0,a=0,o=null,l=0;if(e.mag>.05?(this.tour=null,o=n-Math.atan2(e.x,-e.y),l=e.mag):this.tour&&({want:o,mag:l}=this.tourInput(t)),o!==null&&l>0){let nt=cu(o-this.heading);this.reversing=!this.tour&&Math.abs(nt)>(this.reversing?1.75:2.05);let wt=2.1*Math.min(1,.3+Math.abs(this.speed)/6),q=this.reversing?cu(o+Math.PI-this.heading):nt;a=hr(q*6,-wt,wt),this.heading=cu(this.heading+a*t),this.reversing?r=-this.maxReverse*l*(1-Math.min(.6,Math.abs(q)/Math.PI)):r=this.maxSpeed*l*(1-Math.min(.7,Math.abs(nt)/Math.PI))}else this.reversing=!1;let c={x:Math.sin(this.heading),z:Math.cos(this.heading)},h=this.speed<0||this.speed===0&&r<0?-1:1,u=(Gn(this.pos.x+c.x*2.5*h,this.pos.z+c.z*2.5*h)-this.pos.y)/2.5;u>.25&&(r*=hr(1.25-u,0,1));let d=!this.onDeck()&&Yt(this.pos.x,this.pos.z)<-.05;d&&(r*=.6),d&&!this.wet&&Math.abs(this.speed)>4&&s?.splash(this.pos.x,this.pos.z,1.6),this.wet=d;let m=Math.abs(r)>Math.abs(this.speed)&&r*this.speed>=0?8.5:14,v=this.speed;this.speed+=hr(r-this.speed,-m*t,m*t),u>.95&&this.speed*h>0&&(this.speed=0);let p=this.pos.x+c.x*this.speed*t,g=this.pos.z+c.z*this.speed*t,y=(nt,wt)=>Math.max(0,-.6-Gn(nt,wt,.9))+Math.max(0,Math.hypot(nt,wt)-ie.radius-60),w=this.pos.x,_=this.pos.z,T=y(w,_),E=[p+c.x*2*h,g+c.z*2*h];E=Qh(...E,w,_,1.3)||E;let x=y(...E);x>0&&!(T&&x<=T+.01)&&(p=w,g=_,this.speed*=.3,Math.abs(v)>3&&(this.bump=.25)),Pp.length=0;for(let nt of Ge.near(p,g,Pp))this.push(nt,p,g,(wt,q)=>{p=wt,g=q});for(let nt of this.obstacles)this.push(nt,p,g,(wt,q)=>{p=wt,g=q});let S=Qh(p,g,w,_,this.radius*.8);S&&(Math.hypot(S[0]-p,S[1]-g)>.05&&Math.abs(this.speed)>4&&(this.bump=.2),[p,g]=S,this.speed*=Math.pow(.35,t)),y(p,g)>0&&!T&&(p=w,g=_),this.pos.x=p,this.pos.z=g;let I=this.length*.32,A=this.radius*.55,P=Gn(p+c.x*I,g+c.z*I),N=Gn(p-c.x*I,g-c.z*I),F=Gn(p+c.z*A,g-c.x*A),R=Gn(p-c.z*A,g+c.x*A),U=Math.max(-.55,(P+N+F+R)/4),k=Math.min(1,t*14);this.pos.y+=(U-this.pos.y)*(Math.abs(U-this.pos.y)>2?1:k),this.pitch+=(-Math.atan2(P-N,2*I)-this.pitch)*k,this.roll+=(Math.atan2(F-R,2*A)-this.roll)*k;let B=this.mesh;B.position.copy(this.pos),B.rotation.set(this.pitch,this.heading,this.roll);let K=[-((this.speed-v)/Math.max(t,.001))*.0055,hr(a*this.speed,-14,14)*.0052];for(let nt of[0,1])this.leanV[nt]+=((K[nt]-this.lean[nt])*90-this.leanV[nt]*9)*t,this.lean[nt]+=this.leanV[nt]*t;this.bump=Math.max(0,this.bump-t);let H=performance.now()/1e3,Y=Math.min(1,Math.abs(this.speed)/9),j=B.userData.body;j.position.y=(Math.sin(H*17)*.012+Math.sin(H*29)*.008)*Y+Math.sin(H*40)*this.bump*.12,j.rotation.set(this.lean[0],0,this.lean[1]),this.spin+=this.speed*t,this.steer+=(hr((this.reversing?-a:a)*.3,-.5,.5)-this.steer)*Math.min(1,t*9);for(let nt of B.userData.wheels)nt.spin.rotation.x=this.spin/nt.r,nt.steer.rotation.y=nt.front?this.steer:0;if(s&&Y>.35&&(this.dustT=(this.dustT||0)-t*Y)<0&&!this.onDeck()){this.dustT=.045;let nt=Math.random()<.5?-1:1,wt=this.radius*.62;s.dust(p-c.x*I*h+c.z*wt*nt,this.pos.y,g-c.z*I*h-c.x*wt*nt,Y,d)}}onDeck(){return Gn(this.pos.x,this.pos.z)>Yt(this.pos.x,this.pos.z)+.05}push(t,e,n,s){let r=e-t.x,a=n-t.z,o=Math.hypot(r,a),l=t.r+this.radius*.86;o>=l||o<1e-4||(s(t.x+r/o*l,t.z+a/o*l),Math.abs(this.speed)>3&&(this.bump=.2),this.speed*=.72)}jump(t,e,n){this.pos.set(t,Gn(t,e),e),this.heading=n,this.speed=0,this.tour=null}};var Ql=class{constructor(t,e){this.el=t,this.joy=e,this.knob=e.querySelector(".knob"),this.move={x:0,y:0,mag:0},this.zoom=0,this.orbit=0,this.onTap=null,this.onFirstDrive=null,this.pointers=new Map,this.drive=null,this.pinch=null,this.keys=new Set,this.R=70,t.addEventListener("pointerdown",n=>this.down(n)),window.addEventListener("pointermove",n=>this.moveEv(n),{passive:!0}),window.addEventListener("pointerup",n=>this.up(n)),window.addEventListener("pointercancel",n=>this.up(n,!0)),t.addEventListener("wheel",n=>{n.preventDefault(),this.zoom+=n.deltaY*.01},{passive:!1}),t.addEventListener("touchstart",n=>n.preventDefault(),{passive:!1}),t.addEventListener("touchmove",n=>n.preventDefault(),{passive:!1}),["gesturestart","gesturechange"].forEach(n=>document.addEventListener(n,s=>s.preventDefault())),window.addEventListener("keydown",n=>{n.target.closest&&n.target.closest("input, textarea")||this.keys.add(n.key.toLowerCase())}),window.addEventListener("keyup",n=>this.keys.delete(n.key.toLowerCase())),window.addEventListener("blur",()=>{this.keys.clear(),this.release()})}down(t){try{this.el.setPointerCapture(t.pointerId)}catch{}if(this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.pointers.size===1)this.drive={id:t.pointerId,x0:t.clientX,y0:t.clientY,x:t.clientX,y:t.clientY,t0:performance.now(),moved:!1};else if(this.pointers.size===2){this.release();let[e,n]=[...this.pointers.values()];this.pinch={d:Math.hypot(e.x-n.x,e.y-n.y),mx:(e.x+n.x)/2}}}moveEv(t){if(!this.pointers.has(t.pointerId))return;if(this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.pinch&&this.pointers.size>=2){let[r,a]=[...this.pointers.values()],o=Math.hypot(r.x-a.x,r.y-a.y),l=(r.x+a.x)/2;this.zoom-=(o-this.pinch.d)*.03,this.orbit+=(l-this.pinch.mx)*.008,this.pinch.d=o,this.pinch.mx=l;return}let e=this.drive;if(!e||e.id!==t.pointerId)return;e.x=t.clientX,e.y=t.clientY;let n=e.x-e.x0,s=e.y-e.y0;if(!e.moved&&Math.hypot(n,s)>12&&(e.moved=!0,this.joy.hidden=!1,this.joy.style.transform=`translate(${e.x0}px, ${e.y0}px)`,this.onFirstDrive?.()),e.moved){let r=Math.hypot(n,s),a=Math.min(1,r/this.R);if(r>this.R*1.4){let c=(r-this.R*1.4)/r;e.x0+=n*c,e.y0+=s*c,this.joy.style.transform=`translate(${e.x0}px, ${e.y0}px)`}let o=r?n/r:0,l=r?s/r:0;this.move={x:o,y:l,mag:a},this.knob.style.transform=`translate(${o*a*this.R}px, ${l*a*this.R}px)`}}up(t,e){let n=this.pointers.get(t.pointerId);this.pointers.delete(t.pointerId);let s=!!this.pinch;if(this.pointers.size<2&&(this.pinch=null),s&&this.pointers.size===1&&!this.drive){let[[a,o]]=[...this.pointers];this.drive={id:a,x0:o.x,y0:o.y,x:o.x,y:o.y,t0:-1/0,moved:!1};return}let r=this.drive;r&&r.id===t.pointerId&&(!e&&!r.moved&&performance.now()-r.t0<1200&&n&&this.onTap?.(n.x,n.y),this.release())}release(){this.drive=null,this.move={x:0,y:0,mag:0},this.joy.hidden=!0,this.knob.style.transform=""}state(){let t=this.keys,e=0,n=0;(t.has("a")||t.has("arrowleft"))&&(e-=1),(t.has("d")||t.has("arrowright"))&&(e+=1),(t.has("w")||t.has("arrowup"))&&(n-=1),(t.has("s")||t.has("arrowdown"))&&(n+=1);let s=this.move;if(e||n){let a=Math.hypot(e,n);s={x:e/a,y:n/a,mag:1},this.onFirstDrive?.()}t.has("q")&&(this.orbit-=.03),t.has("e")&&(this.orbit+=.03);let r={move:s,zoom:this.zoom,orbit:this.orbit};return this.zoom=0,this.orbit=0,r}};var ur=/iphone|ipad|ipod/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,ky=ur&&!(window.CSS&&CSS.supports&&CSS.supports("container-type","inline-size")),Ip=ky||navigator.deviceMemory!==void 0&&navigator.deviceMemory<=2;var qi=Math.PI*2,ii=(i,t,e)=>Math.max(t,Math.min(e,i)),yn=(i,t,e)=>i+(t-i)*e,wa=i=>i*i*(3-2*i),uu=(i,t)=>Math.atan2(t,-i),Hy={theropod:{knee:.94,stride:.37,duty:.6,lift:.17,roll:.035,sway:.3,yaw:.06,bob:.018,tail:.085,meta:1},ostrich:{knee:.91,stride:.46,duty:.55,lift:.2,roll:.025,sway:.2,yaw:.05,bob:.022,tail:.05,meta:1},ornitho:{knee:.92,stride:.42,duty:.58,lift:.17,roll:.03,sway:.25,yaw:.05,bob:.018,tail:.07,meta:1},hadro:{knee:.95,stride:.32,duty:.66,lift:.13,roll:.022,sway:.12,yaw:.03,bob:.01,tail:.06,meta:.7},sauropod:{knee:.99,stride:.26,duty:.7,lift:.1,roll:.018,sway:.08,yaw:.022,bob:.006,tail:.1,meta:.35},stego:{knee:.97,stride:.3,duty:.68,lift:.12,roll:.025,sway:.1,yaw:.03,bob:.008,tail:.09,meta:.45},ankylo:{knee:.95,stride:.34,duty:.68,lift:.14,roll:.022,sway:.1,yaw:.035,bob:.008,tail:.1,meta:.45},cera:{knee:.96,stride:.34,duty:.66,lift:.14,roll:.022,sway:.1,yaw:.03,bob:.01,tail:.06,meta:.45},croc:{knee:.9,stride:.42,duty:.66,lift:.18,roll:.02,sway:.1,yaw:.1,bob:.006,tail:.13,meta:.4}},tc=class{constructor(t){this.bones=t.bones,this.inverses=t.inverses,this.geo=t.geos[0];let e=t.extras;this.kind=e.rig,this.style=Hy[e.rig]||null,this.lo=e.lo,this.hi=e.hi,this.index={},this.bones.forEach((n,s)=>this.index[n.name]=s),this.rest=[],this.bones.forEach((n,s)=>{let r=n.parent>=0?this.rest[n.parent]:[0,0,0];this.rest[s]=[r[0]+n.pos[0],r[1]+n.pos[1],r[2]+n.pos[2]]}),this.snout=e.snout,this.hipY=this.rest[0][1],this.tails=this.bones.filter(n=>n.name.startsWith("tail")).map(n=>this.index[n.name]),this.necks=this.bones.filter(n=>n.name.startsWith("neck")||n.name==="head").map(n=>this.index[n.name]),this.legs=[],this.limbs=[];for(let[n,s]of Object.entries(e.tips)){let r=["thigh","shank","foot","toe"].map(a=>this.index[`${n}_${a}`]);if(r[0]!==void 0)this.legs.push(this._leg(n,r,s));else{let a=[1,2,3].map(o=>this.index[`${n}_${o}`]).filter(o=>o!==void 0);this.limbs.push({name:n,ids:a,side:n.endsWith("L")?1:-1,front:n.includes("front"),arm:n.startsWith("arm"),wing:n.startsWith("wing")})}}this._stance(),this._graze(),this.spine=this.index.spine}_leg(t,e,n){let s=this.rest,r=e.map(l=>s[l]).concat([n]),a=[],o=[];for(let l=0;l<4;l++){let c=r[l+1][1]-r[l][1],h=r[l+1][2]-r[l][2];a.push(Math.hypot(c,h)||1e-4),o.push(uu(c,h))}return{name:t,ids:e,len:a,th:o,hip:r[0],toe:r[3],front:t.startsWith("front"),side:t.endsWith("L")?1:-1}}_stance(){for(let t of[!1,!0]){let e=this.legs.filter(h=>h.front===t);if(!e.length)continue;let n=h=>e.reduce((u,d)=>u+h(d),0)/e.length,s=n(h=>h.hip[1]),r=n(h=>h.toe[2]-h.hip[2]),a=n(h=>h.len[0]+h.len[1]+h.len[2]*.8),o=n(h=>h.th[2]),l=Math.PI/2-.05,c=Math.min(...e.map(h=>h.toe[1]));for(let h of e)Object.assign(h,{z0:ii(r,-.35*s,(t?.24:.35)*s),legLen:a,height:s,groundY:c,metaTh:ii(o,-.2,.75),toeTh:Math.min(h.th[3],l)})}if(this.legLen=this.legs.length?this.legs.filter(t=>!t.front)[0].legLen:.3,this.lift=0,this.legs.length&&this.style){let t=this.legs.map(e=>{let n=(e.len[0]+e.len[1])*this.style.knee,s=e.z0-e.len[2]*Math.sin(e.metaTh);return e.groundY+e.len[2]*Math.cos(e.metaTh)+Math.sqrt(Math.max(1e-6,n*n-s*s))-e.hip[1]});this.lift=ii(Math.min(...t),-.02,.06)}if(this.stride=1,this.legs.length===4&&this.style)for(;this.stride>.5&&this.reach(this.legLen*this.style.stride*this.stride)<Math.min(this.lift,0)-.05*this.legLen;)this.stride-=.05}reach(t){let e=9;for(let n of this.legs){let s=(n.len[0]+n.len[1])*.992;for(let[r,a]of[[t,.12],[-t,-.62]]){let o=n.metaTh+a*this.style.meta,l=n.z0+r*(n.front?.9:1)-n.len[2]*Math.sin(o);e=Math.min(e,n.groundY+n.len[2]*Math.cos(o)+Math.sqrt(Math.max(1e-6,s*s-l*l))-n.hip[1])}}return e}_graze(){let t=this.necks.length;if(!t||!this.legs.length){this.grazeAngle=0;return}let e=this.necks.map(r=>this.rest[r]).concat([this.snout]),n=r=>{let a=e[0][1],o=e[0][2],l=0;for(let c=0;c<t;c++){l+=r*(c===t-1?.5:1);let h=e[c+1][1]-e[c][1],u=e[c+1][2]-e[c][2];a+=h*Math.cos(l)-u*Math.sin(l),o+=h*Math.sin(l)+u*Math.cos(l)}return a},s=0;for(let r=0;r<1.3&&(s=r,!(n(r)<.015));r+=.02);this.grazeAngle=Math.min(s,t>3?.62:t>2?.75:.85)}},Vy=new L,ec=class{constructor(t,e,{shadow:n=!0}={}){this.m=t,this.root=new Ce,this.nodes=t.bones.map(s=>{let r=new Xs;return r.name=s.name,r.position.fromArray(s.pos),r}),t.bones.forEach((s,r)=>(s.parent>=0?this.nodes[s.parent]:this.root).add(this.nodes[r])),this.skeleton=new Or(this.nodes,t.inverses),this.mesh=this._mesh(t.geo,e,n),this.base=this.nodes[0].position.clone(),this.phase=Math.random(),this.walk=0,this.graze=0,this.lookY=0,this.lookX=0,this.turn=0,this.seed=Math.random()*100}_mesh(t,e,n){let s=new Ur(t,e);return s.bind(this.skeleton,new Jt),s.frustumCulled=!1,s.castShadow=s.receiveShadow=n,this.root.add(s),s}swap(t,e){this.mesh.geometry=t,this.mesh.material=e}update(t,e,n,s={}){let r=this.m,a=r.kind,o=e+this.seed;if(this.turn=yn(this.turn,s.turn||0,Math.min(1,t*3)),this.lookY=yn(this.lookY,s.lookY||0,Math.min(1,t*2.2)),this.lookX=yn(this.lookX,s.lookX||0,Math.min(1,t*2.2)),this.graze=yn(this.graze,s.graze||0,Math.min(1,t*1.6)),a==="ptero")return this._fly(t,o,s);if(!r.style)return this._swim(t,o,n,s);this._walk(t,o,n,s)}_walk(t,e,n,s){let r=this.m,a=r.style,o=this.nodes,l=r.legLen,c=ii((n/l-1.1)/1.6,0,1),h=l*a.stride*r.stride*(.72+.28*ii(n/l,0,1)+c*.55),u=yn(a.duty,.4,c);this.walk=yn(this.walk,n>.01?1:0,Math.min(1,t*(n>.01?5:3.5)));let d=this.walk;this.phase=(this.phase+n*t*u/(2*h))%1;let f=this.phase,m=Math.sin(f*qi),v=Math.cos(f*qi),p=Math.sin(f*qi*2+.6),g=r.legs.length===4,y=yn(r.lift,Math.min(r.lift,r.reach(h)),d),w=Math.sin(e*(1.1+.25/(l+.2))),_=o[0],T=r.legs[0],E=-m*a.sway*Math.abs(T.hip[0])*d;_.position.set(this.base.x+E,this.base.y+y-(.5-.5*p)*a.bob*l*d+w*.0016,this.base.z);let x=-.02*c+w*.003,S=m*a.roll*d,I=v*a.yaw*d;_.rotation.set(x,I,S),o[r.spine].rotation.set(w*.006,-I*1.5+this.turn*.1,-S*.9);for(let R of r.legs){let U=f+(R.side>0?0:.5);R.front&&(U+=yn(.27,.45,c)),U=(U%1+1)%1;let k,B=0,K;if(U<u){let wt=U/u;k=h*(1-2*wt),K=yn(.12,0,wa(ii(wt/.35,0,1)))-.62*wa(ii((wt-.55)/.45,0,1))}else{let wt=(U-u)/(1-u);k=-h+2*h*wa(wt),B=l*a.lift*(1+c*.7)*Math.sin(Math.PI*Math.pow(wt,.75)),K=wt<.4?yn(-.62,-1,wa(wt/.4)):yn(-1,.12,wa((wt-.4)/.6))}let H=(R.side>0?1:-1)*(R.front?-.05:.07)*l,Y=R.hip[2]+R.z0+yn(H,k*(R.front?.9:1),d),j=R.groundY+B*d,nt=R.metaTh+K*a.meta*d;this._ik(R,Y,j,nt,B>0?d:0,_,x+(R.front?w*.006:0))}let A=r.tails.length;r.tails.forEach((R,U)=>{let k=(U+1)/A,B=Math.sin(f*qi-k*2.1)*a.tail*d+Math.sin(e*.55-k*1.9)*.05+Math.sin(e*.23+2)*.03;o[R].rotation.set(Math.sin(e*.8-k*1.5)*.012+p*.012*d,B*(.6+.6*k)+this.turn*.16,0)});let P=r.necks.length,N=this.graze*r.grazeAngle*(1-.6*d),F=this.graze>.6?Math.sin(e*5)*.025:0;r.necks.forEach((R,U)=>{let k=U===P-1,B=k?1.2:1,K=N*(k?.5:1)+(k?F:0)-this.lookX*B/P+w*.006-p*.014*d,H=this.lookY*B/P+(U===0?I*.6:0)+Math.sin(e*.31+U*.4)*.02*(1-this.graze)+this.turn*.12;o[R].rotation.set(K,H,k?-S*.5+this.lookY*.12:0)});for(let R of r.limbs){let[U,k]=R.ids,B=Math.sin(f*qi+(R.side>0?Math.PI:0))*.12*d+Math.sin(e*.9+R.side)*.03;o[U].rotation.set(B,0,R.side*Math.sin(e*.7)*.02),k!==void 0&&o[k].rotation.set(B*.8-.05*d,0,0)}g&&(o[r.spine].rotation.x+=Math.sin(f*qi*2)*.008*d)}_ik(t,e,n,s,r,a,o){let l=this.nodes,[c,h,u,d]=t.ids,[f,m,v]=t.len,p=t.hip[1]+(a.position.y-this.base.y),g=t.hip[2],y=n+v*Math.cos(s),w=e-v*Math.sin(s),_=y-p,T=w-g,E=Math.hypot(_,T),x=(f+m)*.999,S=Math.abs(f-m)*1.02+1e-4;E=ii(E,S,x);let I=uu(_,T),A=ii((f*f+E*E-m*m)/(2*f*E),-1,1),P=t.front?-1:1,N=I+P*Math.acos(A),F=-f*Math.cos(N),R=f*Math.sin(N),U=Math.cos(I)*-E,k=Math.sin(I)*E,B=uu(U-F,k-R),K=yn(t.toeTh,t.toeTh-.75,r*ii(n-t.groundY,0,.03)/.03),H=t.th[0]-N,Y=t.th[1]-B,j=t.th[2]-s,nt=t.th[3]-K;l[c].rotation.x=H-o,l[h].rotation.x=Y-H,l[u].rotation.x=j-Y,l[d].rotation.x=nt-j}_fly(t,e,n){let s=this.m,r=this.nodes;this.walk=yn(this.walk,n.flap?1:0,Math.min(1,t*1.8));let a=this.walk;this.phase=(this.phase+t*(n.flapRate||1.1)*(.4+.6*a))%1;let o=this.phase*qi,l=Math.sin(o)*.52*a+.06+Math.sin(e*.9)*.03;r[0].position.y=this.base.y-Math.sin(o)*.035*a,r[0].rotation.set(-.04-.05*a,0,0);for(let c of s.limbs){if(!c.wing)continue;let h=[0,.9,1.7];c.ids.forEach((u,d)=>{let f=d===0?l:Math.sin(o-h[d])*(d===1?.3:.36)*a+.02*Math.sin(e*1.3-d)-.03*d;r[u].rotation.set(d===0?-.08*a*Math.cos(o):0,d?c.side*-.1*a*Math.max(0,Math.cos(o-h[d])):0,c.side*f)})}s.necks.forEach((c,h)=>r[c].rotation.set(Math.sin(o+1)*.03*a+Math.sin(e*.7+h)*.02-this.lookX*.3,this.lookY*.4+Math.sin(e*.4+h)*.04,0)),s.tails.forEach(c=>r[c].rotation.set(Math.sin(o+2)*.05*a,Math.sin(e*.6)*.05,0))}_swim(t,e,n,s){let r=this.m,a=this.nodes,o=r.kind==="plesio"||r.kind==="turtle";this.walk=yn(this.walk,ii(n*4,.25,1),Math.min(1,t*1.5));let l=this.walk;this.phase=(this.phase+t*(o?.34:.5)*(.5+l))%1;let c=this.phase*qi;a[0].rotation.set(0,Math.sin(c)*(o?.01:.05)*l,0),a[0].position.y=this.base.y+Math.sin(c*(o?1:.5))*.008,r.tails.forEach((d,f)=>{let m=(f+1)/r.tails.length;a[d].rotation.set(0,Math.sin(c-m*2.6)*(o?.05:.16)*(.4+m)*l+this.turn*.12,0)}),a[r.spine].rotation.set(0,Math.sin(c+1.2)*(o?.01:.04)*l,0);let h=r.necks.length;r.necks.forEach((d,f)=>a[d].rotation.set(Math.sin(e*.5+f*.7)*.025-this.lookX/h,Math.sin(c+2.2+f*.5)*(o?.03:.035)+this.lookY/h+this.turn*.12,0));let u=r.kind==="turtle"?.36:.6;for(let d of r.limbs){let[f,m]=d.ids,v=d.front?0:2.2,p=o?.42:.12;a[f].rotation.set(Math.cos(c-v)*(o?.28:.08),0,d.side*Math.sin(c-v)*p),m!==void 0&&a[m].rotation.set(0,0,d.side*Math.sin(c-v-.8)*p*u)}}headPosition(t=Vy){return t.setFromMatrixPosition(this.nodes[this.m.necks[this.m.necks.length-1]].matrixWorld)}dispose(){this.skeleton.dispose()}};var Gy=new Set("velociraptor deinonychus microraptor citipati gallimimus deinocheirus therizinosaurus yutyrannus doolysaurus".split(" ")),Wy=i=>Gy.has(i.id)?"feather":["marine","ptero","sauro"].includes(i.group)?"wrinkle":"scale",Xy={scale:[14,.4,.013,.82],feather:[9,.34,.01,.92],wrinkle:[15,.3,.012,.84]},du=new Map,fu=1.6;function qy(i){let t=i.image.width,e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d",{willReadFrequently:!0});n.drawImage(i.image,0,0);let s=n.getImageData(0,0,t,t).data,r=new Uint8Array(t*t*4),a=(l,c)=>s[((c+t)%t*t+(l+t)%t)*4];for(let l=0,c=0;l<t;l++)for(let h=0;h<t;h++,c+=4)r[c]=s[c],r[c+1]=Math.max(0,Math.min(255,127.5+(a(h+1,l)-a(h-1,l))*.5*fu)),r[c+2]=Math.max(0,Math.min(255,127.5+(a(h,l+1)-a(h,l-1))*.5*fu)),r[c+3]=255;i.dispose();let o=new vn(r,t,t);return o.wrapS=o.wrapT=Sn,o.magFilter=be,o.minFilter=ze,o.generateMipmaps=!0,o.anisotropy=4,o.needsUpdate=!0,o}var pu=`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * `;function Lp(i,t){return i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <emissivemap_fragment>",pu+t.toFixed(3)+";")},i}function mu(i){let t=i.onBeforeCompile;return i.transparent=!0,i.customProgramCacheKey=()=>"wet"+t.toString(),i.onBeforeCompile=(e,n)=>{t.call(i,e,n),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWet;`).replace("#include <project_vertex>",`#include <project_vertex>
vWet = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWet;`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
{
  float line = 0.05 * sin(vWet.x * 1.9 + vWet.z * 1.3), under = max(0.0, line - vWet.y);
  float clear = exp(-0.3 * under / max(0.24, normalize(cameraPosition - vWet).y));  // \uBB3C\uC18D\uC744 \uC9C0\uB098\uC628 \uAE38\uC774\uB9CC\uD07C
  gl_FragColor.rgb = mix(vec3(0.008, 0.095, 0.15), gl_FragColor.rgb, mix(1.0, clear * 0.9, step(0.001, under)));
  gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.78, 0.88, 0.92), (0.24 + 0.2 * sin(vWet.x * 7.3) * sin(vWet.z * 6.1)) * smoothstep(0.055, 0.0, abs(vWet.y - line)));  // \uBB3C\uC5D0 \uB2FF\uC740 \uC790\uB9AC\uC758 \uAC70\uD488
  gl_FragColor.a = mix(1.0, 0.82 * clear, smoothstep(0.0, 0.05, under));
}`)},i}async function gu(i,t,e,n=!1,s=0){let r=Wy(t),[a,o,l,c]=Xy[r],h=`${e}/skin_${r}.webp`;du.has(h)||du.set(h,rn(h,{srgb:!1,aniso:4,repeat:!0}).then(d=>n?d:qy(d)).catch(()=>null));let u=await du.get(h);return u&&n?(i.onBeforeCompile=d=>{d.uniforms.tSkin={value:u},d.uniforms.uSkin={value:[a*.7,o]},d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSkinQ;
uniform vec2 uSkin;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSkinQ = vec3(position.zy * uSkin.x, normal.x * normal.x * uSkin.y);`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSkinQ;
uniform sampler2D tSkin;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb *= 1.0 + (texture2D(tSkin, vSkinQ.xy).r - 0.5) * vSkinQ.z;`).replace("#include <emissivemap_fragment>",pu+s.toFixed(3)+";")},i):(i.roughness=t.group==="marine"?.42:c,u&&(i.onBeforeCompile=d=>{d.uniforms.tSkin={value:u},d.uniforms.uSkin={value:[a,o,l*u.image.width/fu]},d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSkinP, vSkinN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSkinP = position; vSkinN = normal;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSkinP, vSkinN;
uniform sampler2D tSkin;
uniform vec3 uSkin;
float skinH;
vec3 skinG;`).replace("#include <map_fragment>",`#include <map_fragment>
{
  vec3 w = abs(normalize(vSkinN)), q = vSkinP * uSkin.x;
  w = w * w * w;
  w /= w.x + w.y + w.z;
  vec3 a = texture2D(tSkin, q.zy).rgb - 0.5, b = texture2D(tSkin, q.zx + 0.37).rgb - 0.5, c = texture2D(tSkin, q.xy + 0.71).rgb - 0.5;
  skinH = a.r * w.x + b.r * w.y + c.r * w.z;
  skinG = vec3(0.0, a.b, a.g) * w.x + vec3(b.b, 0.0, b.g) * w.y + vec3(c.g, c.b, 0.0) * w.z;
  diffuseColor.rgb *= 1.0 + skinH * uSkin.y;
}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor *= 1.0 - skinH * 0.3;`).replace("#include <emissivemap_fragment>",pu+s.toFixed(3)+";").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{
  // \uBB34\uB2AC\uC758 \uB192\uB0AE\uC774\uB9CC\uD07C \uBE5B\uC774 \uB2E4\uB974\uAC8C \uBE44\uCCD0\uC694 (\uBAB8 \uD06C\uAE30\uAC00 \uB2EC\uB77C\uB3C4 \uAC19\uC740 \uC138\uAE30\uB85C)
  vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), qx = dFdx(vSkinP), qy = dFdy(vSkinP);
  float k = sqrt((dot(px, px) + dot(py, py)) / max(dot(qx, qx) + dot(qy, qy), 1e-12)) * uSkin.z;
  vec3 r1 = cross(py, normal), r2 = cross(normal, px);
  float det = dot(px, r1);
  normal = normalize(abs(det) * normal - sign(det) * (dot(skinG, qx) * r1 + dot(skinG, qy) * r2) * k);
}`)}),i)}var Cn=(i,t,e)=>Math.max(t,Math.min(e,i)),dr=i=>Math.atan2(Math.sin(i),Math.cos(i)),Dp={x:292,z:322},xu=.13,_u=class{constructor(t){this.d=t,this.hi=null,this.busy=!1,this.lastUsed=0}async loadLow(t,e){let[n,s]=await Promise.all([mi(`${t}/${this.d.id}_lo.glb`),rn(`${t}/${this.d.id}_lo.webp`,{aniso:e==="low"?1:4})]);this.model=new tc(n);let r=e==="low"?await gu(new Ke({map:s}),this.d,`${t}/../world`,!0,xu*.6):Lp(new di({map:s,roughness:.84}),xu);this.swim=!!this.model.kind&&["swim","plesio","turtle"].includes(this.model.kind),this.lo={geo:this.model.geo,mat:this.swim?mu(r):r};let{lo:a,hi:o}=this.model;this.width=o[0]-a[0],this.high=o[1]-a[1],this.scale=this.d.group==="ptero"?this.d.len/this.width:this.d.len,this.fly=this.model.kind==="ptero"}async loadHigh(t,e){if(!(this.busy||this.hi)){this.busy=!0;try{let n=e==="mid"?1024:0,[s,r,a]=await Promise.all([mi(`${t}/${this.d.id}.glb`),rn(`${t}/${this.d.id}.webp`,{aniso:8,max:n}),rn(`${t}/${this.d.id}_n.webp`,{srgb:!1,aniso:4,max:1024})]),o=await gu(new di({map:r,normalMap:a}),this.d,`${t}/../world`,!1,xu);this.hi={geo:s.geos[0],mat:this.swim?mu(o):o}}catch(n){console.warn(`${this.d.id}: \uACE0\uC6B4 \uBAA8\uB378\uC744 \uBABB \uBD88\uB7EC\uC654\uC5B4\uC694`,n.message),this.failed=!0}this.busy=!1}}dropHigh(){this.hi&&(this.hi.geo.dispose(),this.hi.mat.map.dispose(),this.hi.mat.normalMap.dispose(),this.hi.mat.dispose(),this.hi=null)}},Yy={mosasaurus:[-.022,.03],elasmosaurus:[-.012,.022],ophthalmosaurus:[-.035,.045],archelon:[-.05,.035]},vu=class{constructor(t,e){this.zone=Le[t.d.zone],this.sp=t,this.rnd=e,this.members=[],this.water=t.d.zone==="lake",this.spread=3.5+t.d.len*.9*Math.sqrt(t.d.count),this.at={x:this.zone.x,z:this.zone.z},this.move(!0)}ok(t,e,n){return Yt(t,e)<(this.water?-.9:.4)||Math.hypot(t,e)>ie.radius-14?!1:Wl(t,e)>n}free(t,e){gs.length=0;let n=this.sp.width*this.sp.scale*.5;return!Ge.near(t,e,gs).some(s=>s.r>.8&&Math.hypot(s.x-t,s.z-e)<s.r+n)}move(t){this.timer=45+this.rnd()*70;let e=5+Math.min(12,this.sp.d.len*.5);for(let n=0;n<40;n++){let s=this.rnd()*6.283,r=Math.sqrt(this.rnd())*this.zone.r*.86,a=this.zone.x+Math.cos(s)*r,o=this.zone.z+Math.sin(s)*r;if(this.ok(a,o,e)&&!(this.sp.d.id==="sarcosuchus"&&Yt(a,o)>.6)){this.at={x:a,z:o};return}}t&&(this.at={x:this.zone.x,z:this.zone.z})}point(t,e=1){for(let n=0;n<14;n++){let s=this.rnd()*6.283,r=Math.sqrt(this.rnd())*this.spread*e,a=this.at.x+Math.cos(s)*r,o=this.at.z+Math.sin(s)*r;if(this.ok(a,o,4)&&this.free(a,o))return t.set(a,0,o)}return t.set(this.at.x,0,this.at.z)}},yu=class{constructor(t,e,n,s){let r=t.d;this.data=r,this.sp=t,this.herd=e,this.rnd=s,this.baby=r.count>2&&n===r.count-1&&!t.fly&&!t.swim,this.scale=t.scale*(this.baby?.42+s()*.1:.88+s()*.18),this.len=r.len*(this.scale/t.scale),this.kind=t.fly?"flyer":t.swim?"swimmer":"walker",this.plant=r.diet==="\uCD08\uC2DD"||r.diet==="\uC7A1\uC2DD"&&s()<.6,this.radius=Math.max(.3,t.width*this.scale*.42);let a=t.model.hipY*this.scale;if(this.walkSpeed=Cn(Math.sqrt(1.5*a),.5,2.6)*(.9+s()*.2),this.runSpeed=this.walkSpeed*(r.group==="sauro"&&r.len>12?1.5:r.group==="ankylo"||r.group==="stego"?1.8:2.9),this.shy=r.len<5||this.baby,this.pos=new L,this.target=new L,this.yaw=s()*6.283,this.state="idle",this.timer=s()*6,this.speed=0,this.act={graze:0,lookY:0,lookX:0,turn:0,flap:!1,flapRate:1},this.skip=0,this.lag=0,this.pitch=0,this.roll=0,this.visible=!1,this.rig=null,this.t0=s()*60,this.kind==="walker"?e.point(this.pos):this.kind==="swimmer"?Object.assign(this,{a:s()*6.283,r:14+s()*26+r.len*.8,dir:n%2?1:-1,next:6+s()*14,leap:-1}):Object.assign(this,{a:s()*6.283,r:r.zone==="sky"?34+n*17+r.len*2:13+n*5,dir:n%2?-1:1,alt:r.zone==="sky"?15+n*5+r.len:6+n*2,cx:e.zone.x,cz:e.zone.z}),this.stuck=this.beat=0,this.deep=!1,this.kind==="walker"){for(let o=0;o<10&&this.dodge(this.pos,9,9);o++);this.pos.y=Yt(this.pos.x,this.pos.z)}}dodge(t,e,n){let s=Math.sin(this.yaw),r=Math.cos(this.yaw),{lo:a,hi:o}=this.sp.model,l=this.scale,c=Math.min(-.1,a[2]*.88*l),h=Math.max(.1,o[2]*.94*l);gs.length=0,Ge.near(t.x,t.z,gs),h>5&&Ge.near(t.x+s*h,t.z+r*h,gs),c<-5&&Ge.near(t.x+s*c,t.z+r*c,gs);let u=0,d=0,f=0;for(let p of gs){if(p.r<this.radius*.3)continue;let g=p.x-t.x,y=p.z-t.z,w=Cn(g*s+y*r,c,h),_=g-s*w,T=y-r*w,E=Math.hypot(_,T),x=this.radius*(w<0?.8-.6*(w/c):.8-.35*(w/h)),S=p.r*.95+x-E;if(S<=0||E<.001)continue;let I=-_/E,A=-T/E,P=Math.min(.8,Math.abs(w)/(h-c));if(Math.abs(w)>.3){let N=(I*r-A*s)*S*P/w;Math.abs(N)>Math.abs(u)&&(u=N)}Math.abs(I*S)>Math.abs(d)&&(d=I*S*(1-P*.7)),Math.abs(A*S)>Math.abs(f)&&(f=A*S*(1-P*.7))}if(!u&&!d&&!f)return!1;let m=Math.hypot(d,f),v=m>n?n/m:1;return t.x+=d*v,t.z+=f*v,this.yaw=dr(this.yaw+Cn(u,-e,e)),!0}ensureRig(t){this.rig||(this.rig=new ec(this.sp.model,this.sp.lo.mat,{shadow:t}),this.rig.root.scale.setScalar(this.scale),this.rig.root.rotation.order="YXZ",this.sp.swim&&(this.rig.mesh.renderOrder=6),this.detail="lo")}setDetail(t){let e=t&&this.sp.hi?"hi":"lo";e!==this.detail&&(this.detail=e,this.rig.swap(this.sp[e].geo,this.sp[e].mat))}walk(t,e,n){let s=this.pos,r=this.act,a=e.pos.x-s.x,o=e.pos.z-s.z,l=Math.hypot(a,o),c=Math.abs(e.speed);if(this.shy&&l<6+this.radius+c*.7&&c>2.5||n&&this.shy&&l<34){let E=l||1,x=this.rnd()-.5,S=-a/E+o/E*x,I=-o/E-a/E*x;for(let A of[16,9,5]){let P=s.x+S*A,N=s.z+I*A;if(Yt(P,N)>(this.herd.water?-.8:.3)){this.target.set(P,0,N),this.state="flee",this.timer=3.5;break}}}else if(n&&l<60+this.len)this.state="look",this.timer=3+this.rnd()*2.5;else if(l<this.radius+e.radius+1.6&&c>1&&this.state!=="flee"){let E=l||1;this.target.set(s.x-a/E*(4+this.radius),0,s.z-o/E*(4+this.radius)),this.state="walk",this.timer=4}this.timer-=t;let h=0,u=0;r.graze=0,r.lookX=0,r.lookY=0;let d=l<18+this.radius*3;if(this.state==="idle"||this.state==="look"){this.timer<=0&&(this.rnd()<.55||Math.hypot(this.herd.at.x-s.x,this.herd.at.z-s.z)>this.herd.spread*1.25?(this.herd.point(this.target),this.state="walk",this.timer=40):(this.state="idle",this.timer=5+this.rnd()*9),this.mood=this.rnd());let E=dr(Math.atan2(a,o)-this.yaw);this.state==="look"||d&&this.mood>.4?(r.lookY=Cn(E,-1,1),r.lookX=this.len>7?-.12:.1,Math.abs(E)>1.1&&(u=Math.sign(E)*.35)):this.plant&&this.mood<.72?(r.graze=this.data.group==="sauro"&&this.mood>.4?0:1,r.graze||(r.lookX=.35)):r.lookY=Math.sin((this.t0+performance.now()/1e3)*.5)*.7}else{let E=this.target.x-s.x,x=this.target.z-s.z;if(Math.hypot(E,x)<.6+this.radius*.5||this.timer<=0)this.state="idle",this.timer=5+this.rnd()*12,this.mood=this.rnd();else{let I=this.state==="flee",A=dr(Math.atan2(E,x)-this.yaw),P=(I?2.6:.75)/(1+this.len*.03);u=Cn(A*2,-P,P),h=(I?this.runSpeed:this.walkSpeed)*(this.baby?1.25:1)*Cn(1.25-Math.abs(A)*.7,.25,1),d&&(r.lookY=Cn(dr(Math.atan2(a,o)-this.yaw),-.6,.6))}}if(this.speed+=Cn(h-this.speed,-t*3.5,t*(this.state==="flee"?9:1.6)),this.speed<.02&&h===0&&(this.speed=0),this.yaw=dr(this.yaw+u*t*(h?1:.8)),r.turn=Cn(u*1.2,-1,1),this.speed>0){ms.x=s.x+Math.sin(this.yaw)*this.speed*t,ms.z=s.z+Math.cos(this.yaw)*this.speed*t;let E=l<160?1:6;if(this.beat=(this.beat+1)%E,!this.beat){let P=t*E;this.deep=this.dodge(ms,P*1.1,Math.max(this.speed,.7)*P*1.4);let N=(ms.x-s.x)*Math.sin(this.yaw)+(ms.z-s.z)*Math.cos(this.yaw);this.stuck=N<this.speed*t*.3?this.stuck+P:0,this.stuck>1.6&&(this.stuck=0,this.herd.point(this.target))}let x=ms.x,S=ms.z,I=Yt(x,S),A=this.herd.water?-1.1:.25;I>A||I>s.y?(s.x=x,s.z=S):(this.state="idle",this.timer=1,this.herd.point(this.target))}else(u||this.deep)&&(this.deep=this.dodge(s,t,t*.6));let f=this.len*.24,m=Math.sin(this.yaw),v=Math.cos(this.yaw),p=this.sp.model.legs.length===4,g=Yt(s.x+m*f,s.z+v*f),y=Yt(s.x-m*f,s.z-v*f),w=Yt(s.x,s.z),_=-Math.atan2(g-y,2*f)*(p?.95:.3);this.pitch+=(_-this.pitch)*Math.min(1,t*4);let T=(p?(g+y)/2:w)-.012*this.len;s.y=Math.abs(s.y-T)>3?T:s.y+(T-s.y)*Math.min(1,t*8),this.roll=0}swim(t,e,n,s,r){let a=this.data,o=this.pos,l=a.len<6,c=a.id==="archelon"?1.3:l?5.5:3.6,h=Math.sin(e*.13+this.t0)*.35,u=o.x,d=o.z;this.a+=this.dir*c*t/this.r,o.x=Dp.x+Math.cos(this.a)*this.r*1.15,o.z=Dp.z+Math.sin(this.a)*this.r*(.8+h*.3),(u||d)&&(this.yaw+=dr(Math.atan2(o.x-u,o.z-d)-this.yaw)*Math.min(1,t*5)),this.speed=c;let f=this.sp.high*this.scale,[m,v]=Yy[a.id]||[-.03,.03],p=this.scale*(m+Math.sin(e*.35+this.t0)*v);this.pitch=-Math.cos(e*.35+this.t0)*.05,this.next-=t;let g=Math.hypot(n.pos.x-o.x,n.pos.z-o.z)<120;if((a.id==="ophthalmosaurus"||a.id==="mosasaurus")&&this.leap<0&&g&&(this.next<0||s&&this.next<12)&&(this.leap=0,this.vy=Math.sqrt(2*9.8*a.len*(l?.62:.4)),r?.splash(o.x,o.z,a.len*.3)),this.leap>=0){this.leap+=t;let w=9.8,_=this.leap,T=2*this.vy/w,E=Cn(_/T,0,1);p=p*(1-Math.sin(E*Math.PI))+Math.max(0,this.vy*_-w/2*_*_)-f*.35*Math.sin(E*Math.PI),this.pitch=-Math.atan2(this.vy-w*_,c*1.6)*.8,E>=1&&(this.leap=-1,this.next=10+this.rnd()*14,r?.splash(o.x,o.z,a.len*.42))}o.y+=(p-o.y)*Math.min(1,t*(this.leap>=0?14:2.5)),this.act.turn=this.dir*-.25,this.act.lookY=0,this.act.lookX=a.id==="elasmosaurus"?.2+.16*Math.sin(e*.21+this.t0):0,this.roll=this.dir*-.06}soar(t,e,n){let s=this.pos,r=this.data.zone==="sky",a=r?7+this.data.len*.35:5.5;if(r){let m=n.pos.x-this.cx,v=n.pos.z-this.cz,p=Math.hypot(m,v);if(p>30){let g=Math.min(p-30,5*t);this.cx+=m/p*g,this.cz+=v/p*g}}let o=this.r*(1+.22*Math.sin(e*.11+this.t0)),l=s.x,c=s.z;this.a+=this.dir*a*t/o,s.x=this.cx+Math.cos(this.a)*o,s.z=this.cz+Math.sin(this.a)*o;let h=Math.max(0,Yt(s.x,s.z)),u=h+this.alt+Math.sin(e*.23+this.t0)*this.alt*.22,d=Cn(u-s.y,-3,4);!l&&!c&&(s.y=u),s.y+=d*t*.7,(l||c)&&(this.yaw=Math.atan2(s.x-l,s.z-c));let f=(e*(this.data.len<2?1.6:1)+this.t0)%11;this.act.flap=f<4.2||d>1.5,this.act.flapRate=Cn(3.4/Math.sqrt(this.data.len),.8,3.2),this.pitch=-Cn(d*.06,-.2,.25),this.roll=this.dir*Cn(a*a/(o*9.8),.12,.45),this.act.lookY=this.dir*-.2,this.speed=a}},gs=[],ms={x:0,z:0},nc=class{constructor(t,e,n){this.scene=t,this.tier=n,this.list=e,this.dinos=[],this.herds=[],this.species=new Map,this.time=0,this.honkT=0,this.fr=new bn,this.pm=new Jt,this.ball=new Jn,this.far=n==="low"?230:n==="mid"?330:520,this.hiFar=n==="mid"?55:95,this.hiMax=n==="mid"?5:14;let s=7;this.rnd=()=>(s=s*16807%2147483647,(s-1)/2147483646)}async load(t,e){this.base=t;let n=0,s=this.list.map(a=>new _u(a)),r=[...s];await Promise.all([...Array(6)].map(async()=>{for(;s.length;){let a=s.shift();try{await a.loadLow(t,this.tier),this.species.set(a.d.id,a)}catch(o){console.warn(`${a.d.id}: 3D \uBAA8\uB378\uC774 \uC5C6\uC5B4\uC694`,o.message)}e?.(++n/r.length)}})),this.list=this.list.filter(a=>this.species.has(a.id));for(let a of this.list){let o=this.species.get(a.id),l=new vu(o,this.rnd);this.herds.push(l);let c=this.tier==="low"?Math.ceil(a.count*.6):a.count;for(let h=0;h<c;h++){let u=new yu(o,l,h===c-1?a.count-1:h,this.rnd);l.members.push(u),this.dinos.push(u)}}}honk(){this.honkT=.1}update(t,e,n,s){this.time+=t;let r=this.honkT>0,a=this.time;this.honkT-=t;for(let o of this.herds)(o.timer-=t)<0&&o.move();for(let o of this.dinos)o.kind==="walker"?o.walk(t,e,r):o.kind==="swimmer"?o.swim(t,a,e,r,s):o.soar(t,a,e);this.separate(e),this.show(t,a,n)}separate(t){let e=this.walkers||(this.walkers=this.dinos.filter(s=>s.kind==="walker"));for(let s=0;s<e.length;s++){let r=e[s];if(!(Math.abs(r.pos.x-t.pos.x)+Math.abs(r.pos.z-t.pos.z)>260))for(let a=s+1;a<e.length;a++){let o=e[a];if(r.data.zone!==o.data.zone)continue;let l=o.pos.x-r.pos.x,c=o.pos.z-r.pos.z,h=(r.radius+o.radius)*1.15;if(Math.abs(l)>h||Math.abs(c)>h)continue;let u=Math.hypot(l,c);if(u>=h||u<.001)continue;let d=r.radius/(r.radius+o.radius),f=Math.min(h-u,.12);r.pos.x-=l/u*f*(1-d),r.pos.z-=c/u*f*(1-d),o.pos.x+=l/u*f*d,o.pos.z+=c/u*f*d}}let n=t.obstacles;n.length=0;for(let s of e)Math.abs(s.pos.x-t.pos.x)<30&&Math.abs(s.pos.z-t.pos.z)<30&&n.push({x:s.pos.x,z:s.pos.z,r:s.radius*.8})}show(t,e,n){let{fr:s,ball:r,tier:a}=this,o=n.position;s.setFromProjectionMatrix(this.pm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));let l=[];for(let u of this.dinos){let d=u.pos.distanceTo(o),f=u.len/Math.max(1,d);r.center.set(u.pos.x,u.pos.y+u.sp.high*u.scale*.45,u.pos.z),r.radius=u.len*.62;let m=d<this.far&&f>(a==="low"?.02:.01)&&(s.intersectsSphere(r)||a==="high"&&d<45);if(u.dist=d,m!==u.visible&&(u.visible=m,m?(u.ensureRig(a!=="low"),this.scene.add(u.rig.root),u.lag=1):this.scene.remove(u.rig.root)),!m)continue;let v=u.rig.root;v.position.copy(u.pos),v.rotation.set(u.pitch,u.yaw,u.roll),u.lag+=t;let p=f>.12?1:f>.05?2:a==="low"?4:3;if((++u.skip>=p||u.lag>.5)&&(u.rig.update(Math.min(u.lag,.1),e,u.speed/u.scale,u.act),u.skip=0,u.lag=0),a!=="low"){let g=d<this.hiFar+u.len*2;g&&(u.sp.lastUsed=e,l.push([d,u.sp])),u.setDetail(g),u.rig.mesh.castShadow=d<75}}if(a==="low"||(this.checkT=(this.checkT||0)-t)>0)return;this.checkT=.4;let c=[...this.species.values()].filter(u=>u.hi);if(c.length>this.hiMax){let u=c.filter(d=>e-d.lastUsed>4).sort((d,f)=>d.lastUsed-f.lastUsed)[0];if(u){for(let d of this.dinos)d.sp===u&&d.rig&&d.setDetail(!1);u.dropHigh()}}if([...this.species.values()].filter(u=>u.busy).length>=2)return;let h=l.sort((u,d)=>u[0]-d[0]).map(u=>u[1]).find(u=>!u.hi&&!u.busy&&!u.failed);h&&h.loadHigh(this.base,a)}nearest(t,e){let n=null,s=e;for(let r of this.dinos){let a=r.kind==="flyer"?14+r.alt*.4:r.kind==="swimmer"?45:0,o=Math.hypot(r.pos.x-t.x,r.pos.z-t.z)-r.radius-r.len*.12-a;o<s&&(s=o,n=r)}return n?{dino:n,dist:s}:null}pick(t,e,n,s,r){let a=new L,o=new L,l=r/2/Math.tan(t.fov*Math.PI/360),c=null,h=1e9;for(let u of this.dinos){if(!u.visible)continue;let d=1e9,f=Math.sin(u.yaw),m=Math.cos(u.yaw),v=u.sp.high*u.scale*.5;for(let y of[-.4,-.2,0,.2,.42]){let w=u.kind==="flyer"?y*.6:y;a.set(u.pos.x+f*w*u.len,u.pos.y+v*(y===.42?1.4:1),u.pos.z+m*w*u.len);let _=a.distanceTo(t.position);if(a.project(t),a.z>1)continue;let T=(u.kind==="flyer"?u.len*.3:Math.max(v,u.radius)*.8)*(l/_);d=Math.min(d,Math.hypot((a.x*.5+.5)*s-e,(-a.y*.5+.5)*r-n)-T)}if(d>34)continue;o.set(u.pos.x,u.pos.y+v,u.pos.z).sub(t.position);let p=o.length();if(u.kind==="walker"&&Gl(t.position,o.normalize(),p-u.radius)<p-u.radius-1)continue;let g=Math.max(0,d)*4+u.dist;g<h&&(h=g,c=u)}return c}find(t,e){let n=null,s=1/0;for(let r of this.dinos)if(r.data.id===t&&!r.baby){let a=Math.hypot(r.pos.x-e.x,r.pos.z-e.z);a<s&&(s=a,n=r)}return n}};var fr="speechSynthesis"in window&&"SpeechSynthesisUtterance"in window,Ea=null,Np=0,xi=null,ic=null,sc=()=>{};function Fp(){if(ur||!fr)return;let i=speechSynthesis.getVoices().filter(t=>/^ko/i.test(t.lang));Ea=i.find(t=>/natural|online|google/i.test(t.name))||i[0]||null}fr&&(Fp(),speechSynthesis.addEventListener?.("voiceschanged",Fp),window.addEventListener("pagehide",()=>speechSynthesis.cancel()));var tn={ok:fr,rate:1,setHelp(i){sc=i},unlock(i=""){if(!fr)return;let t=new SpeechSynthesisUtterance(i||" ");t.lang="ko-KR",t.volume=i?1:0,Ea&&(t.voice=Ea),speechSynthesis.resume(),speechSynthesis.speak(t)},stop(){if(!fr)return!1;clearTimeout(Np);let i=speechSynthesis.speaking||speechSynthesis.pending;i&&speechSynthesis.cancel(),xi=null;let t=ic;return ic=null,t?.(!1),i},speaking(i){return xi!==null&&(i===void 0||xi===i)},currentId(){return xi},say(i,{id:t=i,onEnd:e,onStart:n}={}){if(!fr)return sc(),!1;let s=xi===t,r=this.stop();if(s&&r)return e?.(!1),!1;let a=new SpeechSynthesisUtterance(i);a.lang="ko-KR",a.rate=this.rate,a.volume=1,Ea&&(a.voice=Ea);let o=!1;xi=t,ic=e||null;let l=h=>{xi===t&&(xi=null,ic=null,e?.(h))};a.onstart=()=>{o=!0,n?.()},a.onend=()=>l(!0),a.onerror=h=>{h.error!=="interrupted"&&h.error!=="canceled"&&sc(),l(!1)};let c=()=>{xi===t&&(speechSynthesis.resume(),speechSynthesis.speak(a),setTimeout(()=>{!o&&xi===t&&!speechSynthesis.speaking&&(sc(),l(!1))},3e3))};return r?Np=setTimeout(c,250):c(),!0}};function rc(i){let t=i.charCodeAt(i.length-1)-44032,e=t>=0&&t<=11171&&t%28!==0;return i+(e?"\uC774\uC5D0\uC694":"\uC608\uC694")}function Up(i){let t=i.charCodeAt(i.length-1)-44032,e=t>=0&&t<=11171&&t%28!==0;return i+(e?"\uC744":"\uB97C")}function Op(i){let t=i.note?i.note.replace("\uACF5\uB8E1\uC774 \uC544\uB2CC ",""):"\uACF5\uB8E1";return`${i.name}. \uC774\uB984\uC758 \uB73B\uC740, ${i.meaning}. ${i.era}\uC5D0 \uC0B4\uC558\uB358 ${i.diet} ${rc(t)}. ${i.desc}`}var De=null;function Mu(){try{De=De||new(window.AudioContext||window.webkitAudioContext),De.resume()}catch{}return De}function zp(){if(!Mu())return;let i=De.currentTime;[0,.28].forEach(t=>{let e=De.createGain();e.gain.setValueAtTime(1e-4,i+t),e.gain.exponentialRampToValueAtTime(.18,i+t+.02),e.gain.exponentialRampToValueAtTime(1e-4,i+t+.22),e.connect(De.destination),[415,523].forEach(n=>{let s=De.createOscillator();s.type="square",s.frequency.value=n,s.connect(e),s.start(i+t),s.stop(i+t+.25)})})}var Ta=null;function $y(){if(Ta)return Ta;Ta=De.createBuffer(1,De.sampleRate*2,De.sampleRate);let i=Ta.getChannelData(0),t=0;for(let e=0;e<i.length;e++)i[e]=(t=t*.92+(Math.random()*2-1)*.3)*1.6;return Ta}function Su(i,t=1){if(!De||De.state!=="running"||t<.03)return;let e=De.currentTime,n=Math.min(1,Math.log2(1+i.len)/4.6),s=i.len<3.2?"chirp":/parasaur|corytho/.test(i.id)?"horn":i.diet==="\uC721\uC2DD"?"roar":"call",r=s==="chirp"?.35:.9+n*1.1,a=s==="chirp"?620-i.len*90:s==="horn"?150:190-n*135,o=De.createGain(),l=De.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(a*4,e),l.frequency.linearRampToValueAtTime(a*(s==="roar"?11:6),e+r*.3),l.frequency.linearRampToValueAtTime(a*3,e+r),l.Q.value=3,o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(.22*t,e+r*.16),o.gain.setValueAtTime(.2*t,e+r*.55),o.gain.exponentialRampToValueAtTime(1e-4,e+r),l.connect(o),o.connect(De.destination);let c=De.createOscillator(),h=De.createGain();if(c.frequency.value=s==="roar"?27:s==="chirp"?14:6,h.gain.value=a*(s==="roar"?.22:s==="horn"?.02:.08),c.connect(h),c.start(e),c.stop(e+r),(s==="horn"?[1,1.5,2.01]:[1,1.01,2.03]).forEach((u,d)=>{let f=De.createOscillator(),m=De.createGain();f.type=s==="horn"?"triangle":"sawtooth",f.frequency.setValueAtTime(a*u*.8,e),f.frequency.linearRampToValueAtTime(a*u*(s==="chirp"?1.5:1.15),e+r*.3),f.frequency.linearRampToValueAtTime(a*u*.7,e+r),h.connect(f.frequency),m.gain.value=d?.35:.6,f.connect(m),m.connect(l),f.start(e),f.stop(e+r)}),s==="roar"||s==="call"){let u=De.createBufferSource(),d=De.createGain();u.buffer=$y(),u.playbackRate.value=.55+(1-n)*.6,d.gain.value=s==="roar"?1.1:.3,u.connect(d),d.connect(l),u.start(e),u.stop(e+r)}}var Bp=[{id:"tyrannosaurus",name:"\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4",latin:"Tyrannosaurus rex",meaning:"\uD3ED\uAD70 \uB3C4\uB9C8\uBC40 \uC655",era:"\uBC31\uC545\uAE30",diet:"\uC721\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 12m",place:"\uBD81\uC544\uBA54\uB9AC\uCE74 (\uBBF8\uAD6D, \uCE90\uB098\uB2E4)",desc:"\uAC00\uC7A5 \uC720\uBA85\uD55C \uC721\uC2DD \uACF5\uB8E1\uC774\uC5D0\uC694. \uBC14\uB098\uB098\uB9CC \uD55C \uC774\uBE68\uACFC \uC5C4\uCCAD\uB098\uAC8C \uC13C \uD131\uC73C\uB85C \uBF08\uAE4C\uC9C0 \uBD80\uC220 \uC218 \uC788\uC5C8\uC5B4\uC694. \uD314\uC740 \uC9E7\uC558\uC9C0\uB9CC \uADFC\uC721\uC774 \uC544\uC8FC \uD2BC\uD2BC\uD588\uB2F5\uB2C8\uB2E4.",group:"tyranno",len:12,kg:8800,from:68,to:66,at:[-107,47.5],region:"na"},{id:"triceratops",name:"\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4",latin:"Triceratops",meaning:"\uBFD4\uC774 \uC138 \uAC1C \uB2EC\uB9B0 \uC5BC\uAD74",era:"\uBC31\uC545\uAE30",diet:"\uCD08\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 9m",place:"\uBD81\uC544\uBA54\uB9AC\uCE74 (\uBBF8\uAD6D, \uCE90\uB098\uB2E4)",desc:"\uC5BC\uAD74\uC5D0 \uBFD4\uC774 \uC138 \uAC1C, \uBA38\uB9AC \uB4A4\uC5D0\uB294 \uCEE4\uB2E4\uB780 \uBC29\uD328 \uAC19\uC740 \uD504\uB9B4\uC774 \uC788\uC5B4\uC694. \uC575\uBB34\uC0C8\uCC98\uB7FC \uC0DD\uAE34 \uBD80\uB9AC\uB85C \uB2E8\uB2E8\uD55C \uC2DD\uBB3C\uC744 \uB72F\uC5B4 \uBA39\uC5C8\uC5B4\uC694. \uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4\uC640 \uAC19\uC740 \uC2DC\uB300\uC5D0 \uC0B4\uC558\uB2F5\uB2C8\uB2E4.",group:"cera",len:8.5,kg:7e3,from:68,to:66,at:[-105,46.5],region:"na"},{id:"stegosaurus",name:"\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4",latin:"Stegosaurus",meaning:"\uC9C0\uBD95 \uB3C4\uB9C8\uBC40",era:"\uC950\uB77C\uAE30",diet:"\uCD08\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 9m",place:"\uBBF8\uAD6D, \uD3EC\uB974\uD22C\uAC08",desc:"\uB4F1\uC5D0 \uCEE4\uB2E4\uB780 \uACE8\uD310\uC774 \uB450 \uC904\uB85C \uC19F\uC544 \uC788\uC5B4\uC694. \uAF2C\uB9AC \uB05D\uC5D0\uB294 \uBFB0\uC871\uD55C \uAC00\uC2DC\uAC00 \uB124 \uAC1C \uC788\uC5B4\uC11C \uC801\uC744 \uBB3C\uB9AC\uCE60 \uB54C \uD718\uB458\uB800\uC5B4\uC694. \uBAB8\uC740 \uBC84\uC2A4\uB9CC\uD07C \uCEF8\uC9C0\uB9CC \uB1CC\uB294 \uD638\uB450\uB9CC\uD07C \uC791\uC558\uB300\uC694.",group:"stego",len:9,kg:5e3,from:155,to:145,at:[-105.2,38.6],region:"na"},{id:"brachiosaurus",name:"\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4",latin:"Brachiosaurus",meaning:"\uD314 \uB3C4\uB9C8\uBC40",era:"\uC950\uB77C\uAE30",diet:"\uCD08\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 22m",place:"\uBBF8\uAD6D",desc:"\uC55E\uB2E4\uB9AC\uAC00 \uB4B7\uB2E4\uB9AC\uBCF4\uB2E4 \uAE38\uC5B4\uC11C \uAE30\uB9B0\uCC98\uB7FC \uBAA9\uC744 \uB192\uC774 \uB4E4 \uC218 \uC788\uC5C8\uC5B4\uC694. \uB192\uC740 \uB098\uBB47\uAC00\uC9C0\uC758 \uC78E\uB3C4 \uC27D\uAC8C \uBA39\uC5C8\uC5B4\uC694. \uBA38\uB9AC \uB192\uC774\uAC00 4\uCE35 \uAC74\uBB3C\uB9CC\uD07C \uB192\uC558\uB2F5\uB2C8\uB2E4.",group:"sauro",len:22,kg:35e3,from:154,to:150,at:[-108.7,39.1],region:"na"},{id:"velociraptor",name:"\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974",latin:"Velociraptor",meaning:"\uB0A0\uC318 \uB3C4\uB451",era:"\uBC31\uC545\uAE30",diet:"\uC721\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 2m",place:"\uBABD\uACE8, \uC911\uAD6D",desc:"\uCE60\uBA74\uC870\uBCF4\uB2E4 \uC870\uAE08 \uD070 \uBAB8\uC5D0 \uAE43\uD138\uC774 \uB36E\uC5EC \uC788\uC5C8\uC5B4\uC694. \uB4B7\uBC1C\uC5D0 \uB0AB\uCC98\uB7FC \uD71C \uD070 \uBC1C\uD1B1\uC774 \uC788\uC5B4\uC11C \uC0AC\uB0E5\uD560 \uB54C \uC37C\uC5B4\uC694. \uC544\uC8FC \uBE60\uB974\uACE0 \uB611\uB611\uD55C \uC0AC\uB0E5\uAFBC\uC774\uC5C8\uB2F5\uB2C8\uB2E4.",group:"raptor",len:2,kg:15,from:75,to:71,at:[103.7,44.1],region:"as"},{id:"spinosaurus",name:"\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4",latin:"Spinosaurus",meaning:"\uAC00\uC2DC \uB3C4\uB9C8\uBC40",era:"\uBC31\uC545\uAE30",diet:"\uC721\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 15m",place:"\uBD81\uC544\uD504\uB9AC\uCE74 (\uC774\uC9D1\uD2B8, \uBAA8\uB85C\uCF54)",desc:"\uB4F1\uC5D0 \uCEE4\uB2E4\uB780 \uB3DB\uC774 \uC788\uB294 \uAC70\uB300\uD55C \uC721\uC2DD \uACF5\uB8E1\uC774\uC5D0\uC694. \uC545\uC5B4\uCC98\uB7FC \uAE34 \uC8FC\uB465\uC774\uB85C \uBB3C\uC18D\uC758 \uD070 \uBB3C\uACE0\uAE30\uB97C \uC7A1\uC544\uBA39\uC5C8\uC5B4\uC694. \uB178\uCC98\uB7FC \uB113\uC801\uD55C \uAF2C\uB9AC\uB85C \uD5E4\uC5C4\uB3C4 \uC798 \uCCE4\uB2F5\uB2C8\uB2E4.",group:"thero",len:15,kg:7400,from:99,to:93.5,at:[28.9,28.3],region:"af"},{id:"ankylosaurus",name:"\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4",latin:"Ankylosaurus",meaning:"\uB2E8\uB2E8\uD558\uAC8C \uBD99\uC740 \uB3C4\uB9C8\uBC40",era:"\uBC31\uC545\uAE30",diet:"\uCD08\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 7m",place:"\uBD81\uC544\uBA54\uB9AC\uCE74 (\uBBF8\uAD6D, \uCE90\uB098\uB2E4)",desc:"\uC628\uBAB8\uC774 \uB2E8\uB2E8\uD55C \uBF08 \uAC11\uC637\uC73C\uB85C \uB36E\uC5EC \uC788\uC5B4\uC11C \uAC78\uC5B4 \uB2E4\uB2C8\uB294 \uD0F1\uD06C \uAC19\uC558\uC5B4\uC694. \uAF2C\uB9AC \uB05D\uC758 \uCEE4\uB2E4\uB780 \uACE4\uBD09\uC744 \uD718\uB458\uB7EC \uC721\uC2DD \uACF5\uB8E1\uC744 \uCAD3\uC544\uB0C8\uC5B4\uC694.",group:"ankylo",len:7,kg:6e3,from:68,to:66,at:[-107,47],region:"na"},{id:"pachycephalosaurus",name:"\uD30C\uD0A4\uCF00\uD314\uB85C\uC0AC\uC6B0\uB8E8\uC2A4",latin:"Pachycephalosaurus",meaning:"\uB450\uAEBC\uC6B4 \uBA38\uB9AC \uB3C4\uB9C8\uBC40",era:"\uBC31\uC545\uAE30",diet:"\uCD08\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 4.5m",place:"\uBD81\uC544\uBA54\uB9AC\uCE74 (\uBBF8\uAD6D)",desc:"\uBA38\uB9AC\uBF08\uAC00 \uB465\uADFC \uB3D4\uCC98\uB7FC \uC544\uC8FC \uB450\uAEBC\uC6E0\uC5B4\uC694. \uB450\uAED8\uAC00 20cm\uAC00 \uB118\uC744 \uC815\uB3C4\uC600\uB300\uC694. \uB450 \uBC1C\uB85C \uAC78\uC5C8\uACE0, \uBA38\uB9AC \uB458\uB808\uC5D0\uB294 \uC791\uC740 \uD639\uACFC \uBFD4\uC774 \uB098 \uC788\uC5C8\uC5B4\uC694.",group:"pachy",len:4.5,kg:400,from:68,to:66,at:[-106,46],region:"na"},{id:"parasaurolophus",name:"\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4",latin:"Parasaurolophus",meaning:"\uBCCF \uB3C4\uB9C8\uBC40\uACFC \uB2EE\uC740",era:"\uBC31\uC545\uAE30",diet:"\uCD08\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 9.5m",place:"\uBD81\uC544\uBA54\uB9AC\uCE74 (\uBBF8\uAD6D, \uCE90\uB098\uB2E4)",desc:"\uBA38\uB9AC \uB4A4\uB85C \uAE38\uAC8C \uD718\uC5B4\uC9C4 \uAD00 \uBAA8\uC591\uC758 \uBCCF\uC774 \uC788\uC5B4\uC694. \uBCCF \uC18D\uC774 \uBE44\uC5B4 \uC788\uC5B4\uC11C \uB098\uD314\uCC98\uB7FC '\uBFCC\uC6B0' \uD558\uACE0 \uD070 \uC18C\uB9AC\uB97C \uB0C8\uC744 \uAC70\uB77C\uACE0 \uD574\uC694. \uC624\uB9AC\uCC98\uB7FC \uB113\uC801\uD55C \uBD80\uB9AC\uB97C \uAC00\uC84C\uC5B4\uC694.",group:"ornitho",len:9.5,kg:4e3,from:77,to:73.5,at:[-111.5,50.7],region:"na"},{id:"iguanodon",name:"\uC774\uAD6C\uC544\uB178\uB3C8",latin:"Iguanodon",meaning:"\uC774\uAD6C\uC544\uB098 \uC774\uBE68",era:"\uBC31\uC545\uAE30",diet:"\uCD08\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 10m",place:"\uC720\uB7FD (\uBCA8\uAE30\uC5D0, \uC601\uAD6D)",desc:"\uC544\uC8FC \uC624\uB798\uC804\uC5D0 \uBC1C\uACAC\uB41C \uACF5\uB8E1 \uC911 \uD558\uB098\uC608\uC694. \uC5C4\uC9C0\uC190\uAC00\uB77D\uC5D0 \uBFB0\uC871\uD55C \uAC00\uC2DC\uAC00 \uC788\uC5C8\uC5B4\uC694. \uCC98\uC74C\uC5D0\uB294 \uC774 \uAC00\uC2DC\uAC00 \uCF54 \uC704\uC758 \uBFD4\uC778 \uC904 \uC54C\uC558\uB300\uC694.",group:"ornitho",len:10,kg:4500,from:126,to:122,at:[3.7,50.5],region:"eu"},{id:"diplodocus",name:"\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4",latin:"Diplodocus",meaning:"\uB450 \uAC1C\uC758 \uB4E4\uBCF4",era:"\uC950\uB77C\uAE30",diet:"\uCD08\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 26m",place:"\uBBF8\uAD6D",desc:"\uBAA9\uACFC \uAF2C\uB9AC\uAC00 \uC544\uC8FC \uAE38\uC5B4\uC11C \uBAB8\uAE38\uC774\uAC00 \uD14C\uB2C8\uC2A4\uC7A5\uB9CC \uD588\uC5B4\uC694. \uCC44\uCC0D \uAC19\uC740 \uAF2C\uB9AC\uB97C \uD718\uB450\uB974\uBA74 '\uD0C1' \uD558\uACE0 \uD070 \uC18C\uB9AC\uAC00 \uB0AC\uC744\uC9C0\uB3C4 \uBAB0\uB77C\uC694. \uC5F0\uD544\uCC98\uB7FC \uAC00\uB294 \uC774\uBE68\uB85C \uC78E\uC744 \uD6D1\uC5B4 \uBA39\uC5C8\uC5B4\uC694.",group:"sauro",len:26,kg:14e3,from:154,to:150,at:[-109,40.4],region:"na"},{id:"allosaurus",name:"\uC54C\uB85C\uC0AC\uC6B0\uB8E8\uC2A4",latin:"Allosaurus",meaning:"\uD2B9\uC774\uD55C \uB3C4\uB9C8\uBC40",era:"\uC950\uB77C\uAE30",diet:"\uC721\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 9m",place:"\uBBF8\uAD6D, \uD3EC\uB974\uD22C\uAC08",desc:"\uC950\uB77C\uAE30 \uC2DC\uB300\uC758 \uAC00\uC7A5 \uBB34\uC11C\uC6B4 \uC0AC\uB0E5\uAFBC\uC774\uC5C8\uC5B4\uC694. \uB208 \uC704\uC5D0 \uC791\uC740 \uBFD4 \uAC19\uC740 \uB3CC\uAE30\uAC00 \uC788\uC5C8\uC5B4\uC694. \uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4 \uAC19\uC740 \uD070 \uCD08\uC2DD \uACF5\uB8E1\uB3C4 \uC0AC\uB0E5\uD588\uB2F5\uB2C8\uB2E4.",group:"thero",len:9,kg:2e3,from:155,to:145,at:[-110.7,39.3],region:"na"},{id:"giganotosaurus",name:"\uAE30\uAC00\uB178\uD1A0\uC0AC\uC6B0\uB8E8\uC2A4",latin:"Giganotosaurus",meaning:"\uAC70\uB300\uD55C \uB0A8\uCABD \uB3C4\uB9C8\uBC40",era:"\uBC31\uC545\uAE30",diet:"\uC721\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 12~13m",place:"\uB0A8\uC544\uBA54\uB9AC\uCE74 (\uC544\uB974\uD5E8\uD2F0\uB098)",desc:"\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4\uB9CC\uD07C \uD06C\uAC70\uB098 \uC870\uAE08 \uB354 \uAE38\uC5C8\uB358 \uAC70\uB300\uD55C \uC721\uC2DD \uACF5\uB8E1\uC774\uC5D0\uC694. \uAE38\uACE0 \uB0A0\uC52C\uD55C \uBA38\uB9AC\uC5D0 \uCE7C\uB0A0 \uAC19\uC740 \uC774\uBE68\uC774 \uC788\uC5C8\uC5B4\uC694. \uC544\uC8FC \uD070 \uCD08\uC2DD \uACF5\uB8E1\uB3C4 \uC0AC\uB0E5\uD588\uC744 \uAC70\uC608\uC694.",group:"thero",len:12.5,kg:7e3,from:99.6,to:95,at:[-69,-39.4],region:"sa"},{id:"argentinosaurus",name:"\uC544\uB974\uD5E8\uD2F0\uB178\uC0AC\uC6B0\uB8E8\uC2A4",latin:"Argentinosaurus",meaning:"\uC544\uB974\uD5E8\uD2F0\uB098 \uB3C4\uB9C8\uBC40",era:"\uBC31\uC545\uAE30",diet:"\uCD08\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 30~35m",place:"\uB0A8\uC544\uBA54\uB9AC\uCE74 (\uC544\uB974\uD5E8\uD2F0\uB098)",desc:"\uC9C0\uAD6C\uC5D0 \uC0B4\uC558\uB358 \uAC00\uC7A5 \uD070 \uC721\uC9C0 \uB3D9\uBB3C \uC911 \uD558\uB098\uC608\uC694. \uBAB8\uBB34\uAC8C\uAC00 \uCF54\uB07C\uB9AC \uC5F4 \uB9C8\uB9AC\uBCF4\uB2E4 \uB354 \uBB34\uAC70\uC6E0\uC5B4\uC694. \uB4F1\uBF08 \uD558\uB098\uAC00 \uC5B4\uB978 \uD0A4\uBCF4\uB2E4 \uCEF8\uB2F5\uB2C8\uB2E4.",group:"sauro",len:33,kg:7e4,from:96,to:92,at:[-69.2,-38.9],region:"sa"},{id:"pteranodon",name:"\uD504\uD14C\uB77C\uB178\uB3C8",latin:"Pteranodon",meaning:"\uC774\uBE68 \uC5C6\uB294 \uB0A0\uAC1C",era:"\uBC31\uC545\uAE30",diet:"\uC721\uC2DD",size:"\uB0A0\uAC1C \uD3ED \uC57D 6~7m",place:"\uBD81\uC544\uBA54\uB9AC\uCE74 (\uBBF8\uAD6D)",desc:"\uD558\uB298\uC744 \uB0A0\uB358 \uD30C\uCDA9\uB958\uC778 \uC775\uB8E1\uC774\uC5D0\uC694. \uACF5\uB8E1\uACFC \uAC19\uC740 \uC2DC\uB300\uC5D0 \uC0B4\uC558\uC9C0\uB9CC \uACF5\uB8E1\uC740 \uC544\uB2C8\uC5D0\uC694. \uC774\uBE68 \uC5C6\uB294 \uAE34 \uBD80\uB9AC\uB85C \uBC14\uB2E4\uC758 \uBB3C\uACE0\uAE30\uB97C \uC7A1\uC544\uBA39\uC5C8\uC5B4\uC694.",note:"\uACF5\uB8E1\uC774 \uC544\uB2CC \uC775\uB8E1",group:"ptero",len:6.5,kg:25,from:86,to:83,at:[-100,38.9],region:"na"},{id:"mosasaurus",name:"\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4",latin:"Mosasaurus",meaning:"\uBAFC\uC988\uAC15 \uB3C4\uB9C8\uBC40",era:"\uBC31\uC545\uAE30",diet:"\uC721\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 12~17m",place:"\uC720\uB7FD (\uB124\uB35C\uB780\uB4DC), \uBD81\uC544\uBA54\uB9AC\uCE74",desc:"\uBC14\uB2E4\uC5D0 \uC0B4\uB358 \uAC70\uB300\uD55C \uD30C\uCDA9\uB958\uB85C, \uACF5\uB8E1\uC740 \uC544\uB2C8\uC5D0\uC694. \uC9C0\uB290\uB7EC\uBBF8 \uAC19\uC740 \uB2E4\uB9AC\uC640 \uC0C1\uC5B4 \uAC19\uC740 \uAF2C\uB9AC\uB85C \uD5E4\uC5C4\uCCE4\uC5B4\uC694. \uBB3C\uACE0\uAE30\uC640 \uAC70\uBD81, \uB2E4\uB978 \uBC14\uB2E4 \uD30C\uCDA9\uB958\uB97C \uC7A1\uC544\uBA39\uC5C8\uC5B4\uC694.",note:"\uACF5\uB8E1\uC774 \uC544\uB2CC \uBC14\uB2E4 \uD30C\uCDA9\uB958",group:"marine",len:13,kg:1e4,from:82,to:66,at:[5.7,50.85],region:"eu"},{id:"dilophosaurus",name:"\uB51C\uB85C\uD3EC\uC0AC\uC6B0\uB8E8\uC2A4",latin:"Dilophosaurus",meaning:"\uBCCF\uC774 \uB450 \uAC1C\uC778 \uB3C4\uB9C8\uBC40",era:"\uC950\uB77C\uAE30",diet:"\uC721\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 7m",place:"\uBBF8\uAD6D (\uC560\uB9AC\uC870\uB098)",desc:"\uBA38\uB9AC \uC704\uC5D0 \uC587\uC740 \uBCCF\uC774 \uB450 \uC904 \uB098\uB780\uD788 \uC788\uC5B4\uC694. \uC601\uD654\uC5D0\uC11C\uB294 \uB3C5\uC744 \uBC49\uC9C0\uB9CC \uC2E4\uC81C\uB85C \uADF8\uB7AC\uB2E4\uB294 \uC99D\uAC70\uB294 \uC5C6\uC5B4\uC694. \uC950\uB77C\uAE30 \uCD08\uAE30\uC758 \uCEE4\uB2E4\uB780 \uC0AC\uB0E5\uAFBC\uC774\uC5C8\uC5B4\uC694.",group:"thero",len:7,kg:400,from:193,to:183,at:[-111,36],region:"na"},{id:"carnotaurus",name:"\uCE74\uB974\uB178\uD0C0\uC6B0\uB8E8\uC2A4",latin:"Carnotaurus",meaning:"\uACE0\uAE30 \uBA39\uB294 \uD669\uC18C",era:"\uBC31\uC545\uAE30",diet:"\uC721\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 8m",place:"\uB0A8\uC544\uBA54\uB9AC\uCE74 (\uC544\uB974\uD5E8\uD2F0\uB098)",desc:"\uB208 \uC704\uC5D0 \uD669\uC18C\uCC98\uB7FC \uAD75\uC740 \uBFD4\uC774 \uB450 \uAC1C \uC788\uC5B4\uC694. \uD314\uC740 \uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4\uBCF4\uB2E4\uB3C4 \uD6E8\uC52C \uC9E7\uC558\uC5B4\uC694. \uB2E4\uB9AC\uAC00 \uAE38\uACE0 \uD2BC\uD2BC\uD574\uC11C \uBE68\uB9AC \uB2EC\uB838\uC744 \uAC70\uC608\uC694.",group:"thero",len:8,kg:1500,from:72,to:69,at:[-67,-43],region:"sa"},{id:"therizinosaurus",name:"\uD14C\uB9AC\uC9C0\uB178\uC0AC\uC6B0\uB8E8\uC2A4",latin:"Therizinosaurus",meaning:"\uB0AB \uB3C4\uB9C8\uBC40",era:"\uBC31\uC545\uAE30",diet:"\uCD08\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 9~10m",place:"\uBABD\uACE8",desc:"\uC190\uC5D0 \uB0AB\uCC98\uB7FC \uC0DD\uAE34 \uC544\uC8FC \uAE34 \uBC1C\uD1B1\uC774 \uC788\uC5C8\uC5B4\uC694. \uBC1C\uD1B1 \uAE38\uC774\uAC00 1m \uAC00\uAE4C\uC774 \uB410\uB300\uC694. \uBB34\uC12D\uAC8C \uC0DD\uACBC\uC9C0\uB9CC \uC774 \uBC1C\uD1B1\uC73C\uB85C \uB098\uBB47\uAC00\uC9C0\uB97C \uB04C\uC5B4\uB2F9\uACA8 \uC78E\uC744 \uBA39\uC5C8\uC5B4\uC694.",group:"raptor",len:9.5,kg:5e3,from:70,to:68,at:[100.3,43.5],region:"as"},{id:"herrerasaurus",name:"\uD5E4\uB808\uB77C\uC0AC\uC6B0\uB8E8\uC2A4",latin:"Herrerasaurus",meaning:"\uD5E4\uB808\uB77C\uC758 \uB3C4\uB9C8\uBC40",era:"\uD2B8\uB77C\uC774\uC544\uC2A4\uAE30",diet:"\uC721\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 4~6m",place:"\uB0A8\uC544\uBA54\uB9AC\uCE74 (\uC544\uB974\uD5E8\uD2F0\uB098)",desc:"\uCD08\uAE30 \uACF5\uB8E1 \uAC00\uC6B4\uB370 \uBAB8\uC9D1\uC774 \uD070 \uC0AC\uB0E5\uAFBC\uC774\uC5C8\uC5B4\uC694. \uD654\uC11D\uC744 \uCC98\uC74C \uBC1C\uACAC\uD55C \uBAA9\uB3D9 \uD5E4\uB808\uB77C \uC544\uC800\uC528\uC758 \uC774\uB984\uC744 \uB544\uC5B4\uC694. \uB0A0\uCE74\uB85C\uC6B4 \uC774\uBE68\uACFC \uAC08\uACE0\uB9AC \uBC1C\uD1B1\uC73C\uB85C \uB3D9\uBB3C\uC744 \uC0AC\uB0E5\uD588\uC5B4\uC694.",group:"early",len:4.5,kg:270,from:231,to:229,at:[-67.9,-30.2],region:"sa"},{id:"coelophysis",name:"\uCF54\uC5D8\uB85C\uD53C\uC2DC\uC2A4",latin:"Coelophysis",meaning:"\uC18D\uC774 \uBE48 \uBAA8\uC591",era:"\uD2B8\uB77C\uC774\uC544\uC2A4\uAE30",diet:"\uC721\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 3m",place:"\uBD81\uC544\uBA54\uB9AC\uCE74 (\uBBF8\uAD6D)",desc:"\uBF08 \uC18D\uC774 \uC0C8\uCC98\uB7FC \uBE44\uC5B4 \uC788\uC5B4\uC11C \uBAB8\uC774 \uC544\uC8FC \uAC00\uBCBC\uC6E0\uC5B4\uC694. \uB0A0\uC52C\uD55C \uBAB8\uC73C\uB85C \uBE60\uB974\uAC8C \uB2EC\uB9AC\uBA70 \uC791\uC740 \uB3D9\uBB3C\uC744 \uC7A1\uC544\uBA39\uC5C8\uC5B4\uC694. \uD55C \uACF3\uC5D0\uC11C \uC218\uBC31 \uB9C8\uB9AC\uC758 \uD654\uC11D\uC774 \uD568\uAED8 \uBC1C\uACAC\uB418\uAE30\uB3C4 \uD588\uC5B4\uC694.",group:"thero",len:3,kg:20,from:208,to:201,at:[-106.5,36.3],region:"na"},{id:"plateosaurus",name:"\uD50C\uB77C\uD14C\uC624\uC0AC\uC6B0\uB8E8\uC2A4",latin:"Plateosaurus",meaning:"\uB113\uC801\uD55C \uB3C4\uB9C8\uBC40",era:"\uD2B8\uB77C\uC774\uC544\uC2A4\uAE30",diet:"\uCD08\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 5~10m",place:"\uC720\uB7FD (\uB3C5\uC77C, \uC2A4\uC704\uC2A4)",desc:"\uD2B8\uB77C\uC774\uC544\uC2A4\uAE30\uC5D0 \uC0B4\uC558\uB358 \uD070 \uCD08\uC2DD \uACF5\uB8E1\uC774\uC5D0\uC694. \uB4B7\uB2E4\uB9AC\uB85C \uC11C\uC11C \uAE34 \uBAA9\uC744 \uBED7\uC5B4 \uB192\uC740 \uACF3\uC758 \uC78E\uC744 \uBA39\uC5C8\uC5B4\uC694. \uB098\uC911\uC5D0 \uB098\uD0C0\uB09C \uAC70\uB300\uD55C \uBAA9 \uAE34 \uACF5\uB8E1\uB4E4\uC758 \uCE5C\uCC99\uC774\uC5D0\uC694.",group:"sauro",len:8,kg:2e3,from:214,to:204,at:[8.6,48.1],region:"eu"},{id:"ceratosaurus",name:"\uCF00\uB77C\uD1A0\uC0AC\uC6B0\uB8E8\uC2A4",latin:"Ceratosaurus",meaning:"\uBFD4 \uB3C4\uB9C8\uBC40",era:"\uC950\uB77C\uAE30",diet:"\uC721\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 6~7m",place:"\uBD81\uC544\uBA54\uB9AC\uCE74 (\uBBF8\uAD6D), \uD3EC\uB974\uD22C\uAC08",desc:"\uCF54 \uC704\uC5D0 \uBFD4\uC774 \uD558\uB098, \uB208 \uC704\uC5D0\uB3C4 \uC791\uC740 \uBFD4\uC774 \uC788\uC5C8\uC5B4\uC694. \uB4F1\uC5D0\uB294 \uC791\uC740 \uBF08 \uB3CC\uAE30\uAC00 \uC904\uC9C0\uC5B4 \uC788\uC5C8\uC5B4\uC694. \uD070 \uC774\uBE68\uB85C \uBB3C\uACE0\uAE30\uC640 \uB2E4\uB978 \uB3D9\uBB3C\uC744 \uC0AC\uB0E5\uD588\uC5B4\uC694.",group:"thero",len:6.5,kg:700,from:155,to:145,at:[-105.2,38.6],region:"na"},{id:"mamenchisaurus",name:"\uB9C8\uBA58\uD0A4\uC0AC\uC6B0\uB8E8\uC2A4",latin:"Mamenchisaurus",meaning:"\uB9C8\uBA3C\uC2DC\uC758 \uB3C4\uB9C8\uBC40",era:"\uC950\uB77C\uAE30",diet:"\uCD08\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 20~26m",place:"\uC544\uC2DC\uC544 (\uC911\uAD6D)",desc:"\uBAA9\uC774 \uBAB8\uAE38\uC774\uC758 \uC808\uBC18\uCBE4 \uB420 \uB9CC\uD07C \uC544\uC8FC \uAE38\uC5C8\uC5B4\uC694. \uBAA9 \uAE38\uC774\uB9CC 10m\uAC00 \uB118\uB294 \uC885\uB958\uB3C4 \uC788\uC5C8\uB300\uC694. \uAE34 \uBAA9\uC744 \uBED7\uC5B4 \uBA40\uB9AC \uC788\uB294 \uB098\uBB47\uC78E\uAE4C\uC9C0 \uBA39\uC5C8\uC5B4\uC694.",group:"sauro",len:22,kg:16e3,from:160,to:145,at:[106.3,30],region:"as"},{id:"compsognathus",name:"\uCF64\uD504\uC18C\uADF8\uB098\uD22C\uC2A4",latin:"Compsognathus",meaning:"\uC608\uC05C \uD131",era:"\uC950\uB77C\uAE30",diet:"\uC721\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 1m",place:"\uC720\uB7FD (\uB3C5\uC77C, \uD504\uB791\uC2A4)",desc:"\uB2ED\uB9CC \uD55C \uC544\uC8FC \uC791\uC740 \uACF5\uB8E1\uC774\uC5D0\uC694. \uAC00\uBCCD\uACE0 \uB0A0\uC318 \uBAB8\uC73C\uB85C \uB3C4\uB9C8\uBC40\uC774\uB098 \uACE4\uCDA9\uC744 \uC7A1\uC544\uBA39\uC5C8\uC5B4\uC694. \uBC30 \uC18D\uC5D0\uC11C \uB3C4\uB9C8\uBC40 \uD654\uC11D\uC774 \uBC1C\uACAC\uB418\uAE30\uB3C4 \uD588\uC5B4\uC694.",group:"raptor",len:1,kg:2.5,from:151,to:148,at:[11.9,48.9],region:"eu"},{id:"kentrosaurus",name:"\uCF04\uD2B8\uB85C\uC0AC\uC6B0\uB8E8\uC2A4",latin:"Kentrosaurus",meaning:"\uBFB0\uC871\uD55C \uB3C4\uB9C8\uBC40",era:"\uC950\uB77C\uAE30",diet:"\uCD08\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 4~4.5m",place:"\uC544\uD504\uB9AC\uCE74 (\uD0C4\uC790\uB2C8\uC544)",desc:"\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4\uC758 \uCE5C\uCC99\uC774\uC5D0\uC694. \uB4F1\uC5D0\uB294 \uC791\uC740 \uACE8\uD310\uC774, \uD5C8\uB9AC\uBD80\uD130 \uAF2C\uB9AC\uAE4C\uC9C0\uB294 \uB0A0\uCE74\uB85C\uC6B4 \uAC00\uC2DC\uAC00 \uC904\uC9C0\uC5B4 \uC788\uC5C8\uC5B4\uC694. \uC5B4\uAE68\uC5D0\uB3C4 \uAE34 \uAC00\uC2DC\uAC00 \uC788\uC5B4\uC11C \uBAB8\uC744 \uC9C0\uCF30\uC5B4\uC694.",group:"stego",len:4.5,kg:1e3,from:155,to:150,at:[39.2,-9.7],region:"af"},{id:"cryolophosaurus",name:"\uD06C\uB9AC\uC62C\uB85C\uD3EC\uC0AC\uC6B0\uB8E8\uC2A4",latin:"Cryolophosaurus",meaning:"\uCC28\uAC00\uC6B4 \uBCCF \uB3C4\uB9C8\uBC40",era:"\uC950\uB77C\uAE30",diet:"\uC721\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 6~7m",place:"\uB0A8\uADF9",desc:"\uB0A8\uADF9\uC5D0\uC11C \uBC1C\uACAC\uB41C \uC721\uC2DD \uACF5\uB8E1\uC774\uC5D0\uC694. \uBA38\uB9AC \uC704\uC5D0 \uBD80\uCC44\uCC98\uB7FC \uD3BC\uCCD0\uC9C4 \uBCCF\uC774 \uC788\uC5C8\uC5B4\uC694. \uADF8 \uC2DC\uC808 \uB0A8\uADF9\uC740 \uC9C0\uAE08\uBCF4\uB2E4 \uB530\uB73B\uD574\uC11C \uC232\uC774 \uC788\uC5C8\uB300\uC694.",group:"thero",len:6.5,kg:460,from:190,to:183,at:[166.5,-84.3],region:"an"},{id:"rhamphorhynchus",name:"\uB78C\uD3EC\uB9B0\uCFE0\uC2A4",latin:"Rhamphorhynchus",meaning:"\uBD80\uB9AC \uC8FC\uB465\uC774",era:"\uC950\uB77C\uAE30",diet:"\uC721\uC2DD",size:"\uB0A0\uAC1C \uD3B8 \uAE38\uC774 \uC57D 1~1.8m",place:"\uC720\uB7FD (\uB3C5\uC77C)",desc:"\uAF2C\uB9AC \uB05D\uC5D0 \uB9C8\uB984\uBAA8 \uBAA8\uC591 \uB0A0\uAC1C\uAC00 \uB2EC\uB9B0 \uC775\uB8E1\uC774\uC5D0\uC694. \uC55E\uC73C\uB85C \uBED7\uC740 \uBFB0\uC871\uD55C \uC774\uBE68\uB85C \uBB3C\uACE0\uAE30\uB97C \uC7A1\uC558\uC5B4\uC694. \uACF5\uB8E1\uACFC \uAC19\uC740 \uC2DC\uB300\uC5D0 \uD558\uB298\uC744 \uB0A0\uC558\uC5B4\uC694.",note:"\uACF5\uB8E1\uC774 \uC544\uB2CC \uC775\uB8E1",group:"ptero",len:1.5,kg:1,from:151,to:148,at:[11.1,48.9],region:"eu"},{id:"deinonychus",name:"\uB370\uC774\uB178\uB2C8\uCFE0\uC2A4",latin:"Deinonychus",meaning:"\uBB34\uC11C\uC6B4 \uBC1C\uD1B1",era:"\uBC31\uC545\uAE30",diet:"\uC721\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 3~3.4m",place:"\uBD81\uC544\uBA54\uB9AC\uCE74 (\uBBF8\uAD6D)",desc:"\uB4B7\uBC1C\uC5D0 \uB0AB\uCC98\uB7FC \uD71C \uCEE4\uB2E4\uB780 \uBC1C\uD1B1\uC774 \uC788\uC5C8\uC5B4\uC694. \uC774 \uACF5\uB8E1 \uB355\uBD84\uC5D0 \uACF5\uB8E1\uC774 \uC0C8\uCC98\uB7FC \uD65C\uBC1C\uD55C \uB3D9\uBB3C\uC774\uB77C\uB294 \uC0DD\uAC01\uC774 \uD37C\uC84C\uC5B4\uC694. \uBAB8\uC5D0 \uAE43\uD138\uC774 \uC788\uC5C8\uC744 \uAC70\uB77C\uACE0 \uD574\uC694.",group:"raptor",len:3.3,kg:75,from:115,to:108,at:[-108.5,45.3],region:"na"},{id:"microraptor",name:"\uBBF8\uD06C\uB85C\uB78D\uD1A0\uB974",latin:"Microraptor",meaning:"\uC791\uC740 \uC57D\uD0C8\uC790",era:"\uBC31\uC545\uAE30",diet:"\uC721\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 80cm",place:"\uC544\uC2DC\uC544 (\uC911\uAD6D)",desc:"\uD314\uACFC \uB2E4\uB9AC\uC5D0 \uBAA8\uB450 \uB0A0\uAC1C\uAE43\uC774 \uC788\uB294 '\uB124 \uB0A0\uAC1C \uACF5\uB8E1'\uC774\uC5D0\uC694. \uB098\uBB34 \uC0AC\uC774\uB97C \uBBF8\uB044\uB7EC\uC9C0\uB4EF \uB0A0\uC558\uC5B4\uC694. \uAE43\uD138\uC740 \uAE4C\uB9C8\uADC0\uCC98\uB7FC \uBC18\uC9DD\uC774\uB294 \uAC80\uC740\uC0C9\uC774\uC5C8\uB300\uC694.",group:"raptor",len:.8,kg:1,from:125,to:120,at:[120.4,41.5],region:"as"},{id:"gallimimus",name:"\uAC08\uB9AC\uBBF8\uBB34\uC2A4",latin:"Gallimimus",meaning:"\uB2ED\uC744 \uB2EE\uC740",era:"\uBC31\uC545\uAE30",diet:"\uC7A1\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 6m",place:"\uC544\uC2DC\uC544 (\uBABD\uACE8)",desc:"\uD0C0\uC870\uCC98\uB7FC \uAE34 \uB2E4\uB9AC\uB85C \uC544\uC8FC \uBE60\uB974\uAC8C \uB2EC\uB838\uC5B4\uC694. \uC774\uBE68 \uC5C6\uB294 \uBD80\uB9AC\uB85C \uC2DD\uBB3C\uACFC \uC791\uC740 \uB3D9\uBB3C\uC744 \uBA39\uC5C8\uC5B4\uC694. \uACF5\uB8E1 \uC911\uC5D0\uC11C \uC190\uAF3D\uD788\uB294 \uB2EC\uB9AC\uAE30 \uC120\uC218\uC608\uC694.",group:"raptor",len:6,kg:440,from:70,to:68,at:[100.3,43.5],region:"as"},{id:"deinocheirus",name:"\uB370\uC774\uB178\uCF00\uC774\uB8E8\uC2A4",latin:"Deinocheirus",meaning:"\uBB34\uC11C\uC6B4 \uC190",era:"\uBC31\uC545\uAE30",diet:"\uC7A1\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 11m",place:"\uC544\uC2DC\uC544 (\uBABD\uACE8)",desc:"\uCC98\uC74C\uC5D4 2.4m\uB098 \uB418\uB294 \uAC70\uB300\uD55C \uD314 \uD654\uC11D\uB9CC \uBC1C\uACAC\uB418\uC5B4 \uC624\uB7AB\uB3D9\uC548 \uC218\uC218\uAED8\uB07C\uC600\uC5B4\uC694. \uB098\uC911\uC5D0 \uC628\uBAB8 \uD654\uC11D\uC774 \uB098\uC640 \uBCF4\uB2C8 \uB4F1\uC5D0 \uD639\uC774 \uC788\uACE0 \uC624\uB9AC \uAC19\uC740 \uBD80\uB9AC\uB97C \uAC00\uC9C4 \uC2E0\uAE30\uD55C \uACF5\uB8E1\uC774\uC5C8\uC5B4\uC694. \uC6B0\uB9AC\uB098\uB77C \uD559\uC790\uB4E4\uC774 \uC5F0\uAD6C\uB97C \uC774\uB04C\uC5C8\uC5B4\uC694.",group:"raptor",len:11,kg:6400,from:70,to:68,at:[100.3,43.5],region:"as"},{id:"baryonyx",name:"\uBC14\uB9AC\uC624\uB2C9\uC2A4",latin:"Baryonyx",meaning:"\uBB34\uAC70\uC6B4 \uBC1C\uD1B1",era:"\uBC31\uC545\uAE30",diet:"\uC721\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 8~10m",place:"\uC720\uB7FD (\uC601\uAD6D)",desc:"\uC5C4\uC9C0\uC190\uAC00\uB77D\uC5D0 30cm\uCBE4 \uB418\uB294 \uCEE4\uB2E4\uB780 \uBC1C\uD1B1\uC774 \uC788\uC5C8\uC5B4\uC694. \uC545\uC5B4\uCC98\uB7FC \uAE34 \uC8FC\uB465\uC774\uB85C \uBB3C\uACE0\uAE30\uB97C \uC7A1\uC544\uBA39\uC5C8\uC5B4\uC694. \uBC30 \uC18D\uC5D0\uC11C \uBB3C\uACE0\uAE30 \uBE44\uB298 \uD654\uC11D\uC774 \uBC1C\uACAC\uB410\uC5B4\uC694.",group:"thero",len:9,kg:1500,from:130,to:125,at:[-.4,51.2],region:"eu"},{id:"yutyrannus",name:"\uC720\uD2F0\uB77C\uB204\uC2A4",latin:"Yutyrannus",meaning:"\uAE43\uD138 \uB2EC\uB9B0 \uD3ED\uAD70",era:"\uBC31\uC545\uAE30",diet:"\uC721\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 9m",place:"\uC544\uC2DC\uC544 (\uC911\uAD6D)",desc:"\uAE43\uD138\uC774 \uC788\uC5C8\uB2E4\uB294 \uC99D\uAC70\uAC00 \uBC1C\uACAC\uB41C \uAC00\uC7A5 \uD070 \uACF5\uB8E1 \uAC00\uC6B4\uB370 \uD558\uB098\uC608\uC694. \uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4\uC758 \uCE5C\uCC99\uC774\uC5D0\uC694. \uCD94\uC6B4 \uACF3\uC5D0 \uC0B4\uC544\uC11C \uAE43\uD138\uB85C \uBAB8\uC744 \uB530\uB73B\uD558\uAC8C \uD588\uC744 \uAC70\uC608\uC694.",group:"tyranno",len:9,kg:1400,from:125,to:121,at:[120.8,41.8],region:"as"},{id:"protoceratops",name:"\uD504\uB85C\uD1A0\uCF00\uB77C\uD1B1\uC2A4",latin:"Protoceratops",meaning:"\uCD5C\uCD08\uC758 \uBFD4 \uC5BC\uAD74",era:"\uBC31\uC545\uAE30",diet:"\uCD08\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 1.8~2m",place:"\uC544\uC2DC\uC544 (\uBABD\uACE8)",desc:"\uC591\uB9CC \uD55C \uD06C\uAE30\uC758 \uBFD4 \uACF5\uB8E1 \uCE5C\uCC99\uC774\uC5D0\uC694. \uD070 \uBFD4\uC740 \uC5C6\uC5C8\uC9C0\uB9CC \uBAA9 \uB4A4\uC5D0 \uC791\uC740 \uD504\uB9B4\uC774 \uC788\uC5C8\uC5B4\uC694. \uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974\uC640 \uC2F8\uC6B0\uB2E4 \uD568\uAED8 \uD654\uC11D\uC774 \uB41C \uBAA8\uC2B5\uC774 \uBC1C\uACAC\uB418\uC5C8\uC5B4\uC694.",group:"cera",len:2,kg:80,from:75,to:71,at:[103.7,44.1],region:"as"},{id:"psittacosaurus",name:"\uD504\uC2DC\uD0C0\uCF54\uC0AC\uC6B0\uB8E8\uC2A4",latin:"Psittacosaurus",meaning:"\uC575\uBB34\uC0C8 \uB3C4\uB9C8\uBC40",era:"\uBC31\uC545\uAE30",diet:"\uCD08\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 1~2m",place:"\uC544\uC2DC\uC544 (\uBABD\uACE8, \uC911\uAD6D)",desc:"\uC575\uBB34\uC0C8\uCC98\uB7FC \uC0DD\uAE34 \uBD80\uB9AC\uB97C \uAC00\uC84C\uC5B4\uC694. \uAF2C\uB9AC \uC704\uC5D0 \uD138 \uAC19\uC740 \uAE34 \uAE43\uC774 \uC19F\uC544 \uC788\uC5C8\uC5B4\uC694. \uD654\uC11D\uC744 \uC5F0\uAD6C\uD574\uC11C \uB4F1\uC740 \uC5B4\uB461\uACE0 \uBC30\uB294 \uBC1D\uC740 \uC0C9\uC774\uC5C8\uB2E4\uB294 \uAC78 \uC54C\uC544\uB0C8\uC5B4\uC694.",group:"cera",len:1.8,kg:20,from:126,to:101,at:[102.5,45.2],region:"as"},{id:"styracosaurus",name:"\uC2A4\uD2F0\uB77C\uCF54\uC0AC\uC6B0\uB8E8\uC2A4",latin:"Styracosaurus",meaning:"\uAC00\uC2DC \uB3C4\uB9C8\uBC40",era:"\uBC31\uC545\uAE30",diet:"\uCD08\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 5.5m",place:"\uBD81\uC544\uBA54\uB9AC\uCE74 (\uCE90\uB098\uB2E4)",desc:"\uCF54 \uC704\uC5D0 \uCEE4\uB2E4\uB780 \uBFD4\uC774 \uD558\uB098 \uC788\uACE0, \uBAA9 \uD504\uB9B4 \uB05D\uC5D0 \uAE34 \uAC00\uC2DC\uAC00 \uC5EC\uB7EC \uAC1C \uBED7\uC5B4 \uC788\uC5C8\uC5B4\uC694. \uBA4B\uC9C4 \uAC00\uC2DC\uB85C \uCE5C\uAD6C\uB4E4\uC5D0\uAC8C \uBF50\uB0B4\uACE0 \uC801\uC744 \uAC81\uC8FC\uC5C8\uC744 \uAC70\uC608\uC694. \uBB34\uB9AC \uC9C0\uC5B4 \uC0B4\uC558\uC5B4\uC694.",group:"cera",len:5.5,kg:2200,from:75.5,to:74.5,at:[-111.5,50.7],region:"na"},{id:"pachyrhinosaurus",name:"\uD30C\uD0A4\uB9AC\uB178\uC0AC\uC6B0\uB8E8\uC2A4",latin:"Pachyrhinosaurus",meaning:"\uB450\uAEBC\uC6B4 \uCF54 \uB3C4\uB9C8\uBC40",era:"\uBC31\uC545\uAE30",diet:"\uCD08\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 6~8m",place:"\uBD81\uC544\uBA54\uB9AC\uCE74 (\uCE90\uB098\uB2E4, \uBBF8\uAD6D \uC54C\uB798\uC2A4\uCE74)",desc:"\uBFD4 \uB300\uC2E0 \uCF54 \uC704\uC5D0 \uB450\uAECD\uACE0 \uC6B8\uD241\uBD88\uD241\uD55C \uBF08 \uD639\uC774 \uC788\uC5C8\uC5B4\uC694. \uCD94\uC6B4 \uC54C\uB798\uC2A4\uCE74 \uADFC\uCC98\uC5D0\uC11C\uB3C4 \uC0B4\uC558\uC5B4\uC694. \uD070 \uBB34\uB9AC\uB97C \uC9C0\uC5B4 \uC774\uB3D9\uD588\uC5B4\uC694.",group:"cera",len:7,kg:3500,from:73.5,to:68.5,at:[-119.2,55],region:"na"},{id:"edmontosaurus",name:"\uC5D0\uB4DC\uBAAC\uD1A0\uC0AC\uC6B0\uB8E8\uC2A4",latin:"Edmontosaurus",meaning:"\uC5D0\uB4DC\uBA3C\uD134\uC758 \uB3C4\uB9C8\uBC40",era:"\uBC31\uC545\uAE30",diet:"\uCD08\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 9~12m",place:"\uBD81\uC544\uBA54\uB9AC\uCE74 (\uBBF8\uAD6D, \uCE90\uB098\uB2E4)",desc:"\uC624\uB9AC\uCC98\uB7FC \uB113\uC801\uD55C \uBD80\uB9AC\uB97C \uAC00\uC9C4 \uACF5\uB8E1\uC774\uC5D0\uC694. \uC785\uC548\uC5D0 \uC774\uBE68\uC774 \uC218\uBC31 \uAC1C\uB098 \uC788\uC5B4\uC11C \uC9C8\uAE34 \uC2DD\uBB3C\uB3C4 \uC798 \uAC08\uC544 \uBA39\uC5C8\uC5B4\uC694. \uD070 \uBB34\uB9AC\uB97C \uC9C0\uC5B4 \uC0B4\uC558\uC5B4\uC694.",group:"ornitho",len:11,kg:5600,from:73,to:66,at:[-112.9,51.5],region:"na"},{id:"corythosaurus",name:"\uCF54\uB9AC\uD1A0\uC0AC\uC6B0\uB8E8\uC2A4",latin:"Corythosaurus",meaning:"\uD22C\uAD6C \uB3C4\uB9C8\uBC40",era:"\uBC31\uC545\uAE30",diet:"\uCD08\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 8~9m",place:"\uBD81\uC544\uBA54\uB9AC\uCE74 (\uCE90\uB098\uB2E4)",desc:"\uBA38\uB9AC \uC704\uC5D0 \uBC18\uB2EC \uBAA8\uC591\uC758 \uD22C\uAD6C \uAC19\uC740 \uBCCF\uC774 \uC788\uC5C8\uC5B4\uC694. \uBCCF \uC548\uC774 \uBE44\uC5B4 \uC788\uC5B4\uC11C \uB098\uD314\uCC98\uB7FC \uC18C\uB9AC\uB97C \uB0BC \uC218 \uC788\uC5C8\uC5B4\uC694. \uC624\uB9AC \uBD80\uB9AC \uACF5\uB8E1\uC758 \uD55C \uC885\uB958\uC608\uC694.",group:"ornitho",len:8.5,kg:3500,from:77,to:75.7,at:[-111.5,50.7],region:"na"},{id:"amargasaurus",name:"\uC544\uB9C8\uB974\uAC00\uC0AC\uC6B0\uB8E8\uC2A4",latin:"Amargasaurus",meaning:"\uB77C \uC544\uB9C8\uB974\uAC00\uC758 \uB3C4\uB9C8\uBC40",era:"\uBC31\uC545\uAE30",diet:"\uCD08\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 9~10m",place:"\uB0A8\uC544\uBA54\uB9AC\uCE74 (\uC544\uB974\uD5E8\uD2F0\uB098)",desc:"\uBAA9\uACFC \uB4F1\uC5D0 \uAE38\uACE0 \uBFB0\uC871\uD55C \uAC00\uC2DC\uAC00 \uB450 \uC904\uB85C \uC19F\uC544 \uC788\uC5C8\uC5B4\uC694. \uBAA9 \uAE34 \uACF5\uB8E1\uCE58\uACE0\uB294 \uBAB8\uC9D1\uC774 \uC791\uC740 \uD3B8\uC774\uC5C8\uC5B4\uC694. \uC774 \uAC00\uC2DC\uB85C \uBAB8\uC744 \uC9C0\uD0A4\uAC70\uB098 \uBF50\uB0C8\uC744 \uAC70\uC608\uC694.",group:"sauro",len:9.5,kg:3e3,from:130,to:120,at:[-70,-39.5],region:"sa"},{id:"koreanosaurus",name:"\uCF54\uB9AC\uC544\uB178\uC0AC\uC6B0\uB8E8\uC2A4",latin:"Koreanosaurus",meaning:"\uD55C\uAD6D\uC758 \uB3C4\uB9C8\uBC40",era:"\uBC31\uC545\uAE30",diet:"\uCD08\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 2m",place:"\uB300\uD55C\uBBFC\uAD6D (\uC804\uB77C\uB0A8\uB3C4 \uBCF4\uC131)",desc:"\uC6B0\uB9AC\uB098\uB77C \uBCF4\uC131\uC5D0\uC11C \uBC1C\uACAC\uB41C \uC791\uC740 \uACF5\uB8E1\uC774\uC5D0\uC694. \uC55E\uB2E4\uB9AC\uAC00 \uD2BC\uD2BC\uD574\uC11C \uB545\uC5D0 \uAD74\uC744 \uD320\uC744\uC9C0\uB3C4 \uBAA8\uB978\uB300\uC694. \uBCF4\uC131\uC5D0\uC11C\uB294 \uACF5\uB8E1 \uC54C \uD654\uC11D\uB3C4 \uB9CE\uC774 \uB098\uC640\uC694.",group:"ornitho",len:2,kg:30,from:85,to:81,at:[127.1,34.7],region:"kr"},{id:"koreaceratops",name:"\uCF54\uB9AC\uC544\uCF00\uB77C\uD1B1\uC2A4",latin:"Koreaceratops",meaning:"\uD55C\uAD6D\uC758 \uBFD4 \uC5BC\uAD74",era:"\uBC31\uC545\uAE30",diet:"\uCD08\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 1.7~2.3m",place:"\uB300\uD55C\uBBFC\uAD6D (\uACBD\uAE30\uB3C4 \uD654\uC131)",desc:"\uC6B0\uB9AC\uB098\uB77C \uD654\uC131\uC5D0\uC11C \uBC1C\uACAC\uB41C \uBFD4 \uACF5\uB8E1\uC758 \uCE5C\uCC99\uC774\uC5D0\uC694. \uAF2C\uB9AC\uBF08 \uC704\uCABD\uC774 \uB192\uAC8C \uC19F\uC544 \uC788\uC5B4\uC11C \uD5E4\uC5C4\uC744 \uC798 \uCCE4\uC744\uC9C0\uB3C4 \uBAB0\uB77C\uC694. \uD070 \uBFD4\uC740 \uC5C6\uACE0 \uC791\uC740 \uBAB8\uC9D1\uC774\uC5C8\uC5B4\uC694.",group:"cera",len:2,kg:35,from:112,to:100,at:[126.8,37.2],region:"kr"},{id:"citipati",name:"\uD0A4\uD2F0\uD30C\uD2F0",latin:"Citipati",meaning:"\uD654\uC7A5\uD130\uC758 \uC8FC\uC778 (\uC804\uC124 \uC18D \uC218\uD638\uC2E0)",era:"\uBC31\uC545\uAE30",diet:"\uC7A1\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 2.5~3m",place:"\uC544\uC2DC\uC544 (\uBABD\uACE8)",desc:"\uC54C \uB465\uC9C0 \uC704\uC5D0\uC11C \uD314\uC744 \uD3BC\uCCD0 \uC54C\uC744 \uD488\uC740 \uCC44\uB85C \uD654\uC11D\uC774 \uB418\uC5C8\uC5B4\uC694. \uC0C8\uCC98\uB7FC \uC54C\uC744 \uD488\uACE0 \uC9C0\uD0A4\uB294 \uACF5\uB8E1\uC774\uC5C8\uB2E4\uB294 \uAC78 \uBCF4\uC5EC \uC918\uC694. \uBA38\uB9AC\uC5D0 \uB192\uC740 \uBCCF\uC774 \uC788\uC5C8\uC5B4\uC694.",group:"raptor",len:2.7,kg:80,from:75,to:71,at:[103.7,44.1],region:"as"},{id:"kosmoceratops",name:"\uCF54\uC2A4\uBAA8\uCF00\uB77C\uD1B1\uC2A4",latin:"Kosmoceratops",meaning:"\uC7A5\uC2DD\uB41C \uBFD4 \uC5BC\uAD74",era:"\uBC31\uC545\uAE30",diet:"\uCD08\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 4.5m",place:"\uBD81\uC544\uBA54\uB9AC\uCE74 (\uBBF8\uAD6D)",desc:"\uBA38\uB9AC\uC5D0 \uBFD4\uACFC \uC7A5\uC2DD\uC774 15\uAC1C\uB098 \uC788\uC5B4\uC11C \uAC00\uC7A5 \uD654\uB824\uD55C \uBFD4 \uACF5\uB8E1\uC73C\uB85C \uAF3D\uD600\uC694. \uD504\uB9B4 \uC704\uCABD \uC7A5\uC2DD\uC774 \uC55E\uC73C\uB85C \uAD6C\uBD80\uB7EC\uC838 \uC55E\uBA38\uB9AC\uCC98\uB7FC \uBCF4\uC600\uC5B4\uC694. \uBBF8\uAD6D \uC720\uD0C0\uC8FC\uC5D0\uC11C \uBC1C\uACAC\uB410\uC5B4\uC694.",group:"cera",len:4.5,kg:1200,from:76.5,to:75.5,at:[-111.5,37.5],region:"na"},{id:"quetzalcoatlus",name:"\uCF00\uCC30\uCF54\uC544\uD2C0\uB8E8\uC2A4",latin:"Quetzalcoatlus",meaning:"\uAE43\uD138 \uB2EC\uB9B0 \uBC40 \uC2E0 (\uC544\uC988\uD14D \uC2E0\uD654)",era:"\uBC31\uC545\uAE30",diet:"\uC721\uC2DD",size:"\uB0A0\uAC1C \uD3B8 \uAE38\uC774 \uC57D 10~11m",place:"\uBD81\uC544\uBA54\uB9AC\uCE74 (\uBBF8\uAD6D)",desc:"\uD558\uB298\uC744 \uB0A0\uC558\uB358 \uB3D9\uBB3C \uAC00\uC6B4\uB370 \uAC00\uC7A5 \uD070 \uD3B8\uC5D0 \uB4E4\uC5B4\uC694. \uB545\uC5D0 \uC11C\uBA74 \uAE30\uB9B0\uB9CC\uD07C \uD0A4\uAC00 \uCEF8\uC5B4\uC694. \uB545\uC5D0\uC11C\uB294 \uB124 \uBC1C\uB85C \uAC78\uC73C\uBA70 \uC791\uC740 \uB3D9\uBB3C\uC744 \uC7A1\uC544\uBA39\uC5C8\uC5B4\uC694.",note:"\uACF5\uB8E1\uC774 \uC544\uB2CC \uC775\uB8E1",group:"ptero",len:10.5,kg:225,from:68,to:66,at:[-103.2,29.3],region:"na"},{id:"elasmosaurus",name:"\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4",latin:"Elasmosaurus",meaning:"\uC587\uC740 \uD310 \uB3C4\uB9C8\uBC40",era:"\uBC31\uC545\uAE30",diet:"\uC721\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 10~11m",place:"\uBD81\uC544\uBA54\uB9AC\uCE74 (\uBBF8\uAD6D)",desc:"\uBAA9\uC774 \uBAB8\uAE38\uC774\uC758 \uC808\uBC18\uC774 \uB118\uC744 \uB9CC\uD07C \uC544\uC8FC \uAE38\uC5C8\uC5B4\uC694. \uBAA9\uBF08\uAC00 70\uAC1C \uB118\uAC8C \uC788\uC5C8\uC5B4\uC694. \uB124 \uAC1C\uC758 \uC9C0\uB290\uB7EC\uBBF8\uB85C \uD5E4\uC5C4\uCE58\uBA70 \uBB3C\uACE0\uAE30\uB97C \uC7A1\uC544\uBA39\uC5C8\uC5B4\uC694.",note:"\uACF5\uB8E1\uC774 \uC544\uB2CC \uBC14\uB2E4 \uD30C\uCDA9\uB958",group:"marine",len:10.5,kg:2e3,from:80.5,to:77,at:[-101,38.8],region:"na"},{id:"archelon",name:"\uC544\uB974\uCF08\uB860",latin:"Archelon",meaning:"\uC9C0\uBC30\uC790 \uAC70\uBD81",era:"\uBC31\uC545\uAE30",diet:"\uC721\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 4m",place:"\uBD81\uC544\uBA54\uB9AC\uCE74 (\uBBF8\uAD6D)",desc:"\uC9C0\uAE08\uAE4C\uC9C0 \uC54C\uB824\uC9C4 \uAC00\uC7A5 \uD070 \uAC70\uBD81 \uAC00\uC6B4\uB370 \uD558\uB098\uC608\uC694. \uB4F1\uB531\uC9C0\uAC00 \uB2E8\uB2E8\uD55C \uD310\uC774 \uC544\uB2C8\uB77C \uAC00\uC8FD\uCC98\uB7FC \uB36E\uC5EC \uC788\uC5C8\uC5B4\uC694. \uD574\uD30C\uB9AC \uAC19\uC740 \uBD80\uB4DC\uB7EC\uC6B4 \uBA39\uC774\uB97C \uBA39\uC5C8\uC744 \uAC70\uC608\uC694.",note:"\uACF5\uB8E1\uC774 \uC544\uB2CC \uBC14\uB2E4\uAC70\uBD81",group:"marine",len:4,kg:2200,from:80,to:74,at:[-103,43.7],region:"na"},{id:"doolysaurus",name:"\uB458\uB9AC\uC0AC\uC6B0\uB8E8\uC2A4",latin:"Doolysaurus",meaning:"'\uC544\uAE30\uACF5\uB8E1 \uB458\uB9AC'\uC758 \uB3C4\uB9C8\uBC40",era:"\uBC31\uC545\uAE30",diet:"\uC7A1\uC2DD",size:"\uCE60\uBA74\uC870\uB9CC \uD55C \uC544\uAE30 \uACF5\uB8E1",place:"\uB300\uD55C\uBBFC\uAD6D (\uC804\uB77C\uB0A8\uB3C4 \uC2E0\uC548)",desc:"2026\uB144\uC5D0 \uC774\uB984\uC774 \uBD99\uC740 \uC6B0\uB9AC\uB098\uB77C \uACF5\uB8E1\uC774\uC5D0\uC694. \uB9CC\uD654 '\uC544\uAE30\uACF5\uB8E1 \uB458\uB9AC'\uC5D0\uC11C \uC774\uB984\uC744 \uB530\uC654\uC5B4\uC694. \uC2E0\uC548 \uC555\uD574\uB3C4\uC5D0\uC11C \uB098\uC628 \uC544\uAE30 \uACF5\uB8E1\uC778\uB370, \uBCD1\uC544\uB9AC\uCC98\uB7FC \uBCF4\uC1A1\uBCF4\uC1A1\uD55C \uD138\uC774 \uC788\uC5C8\uC744\uC9C0\uB3C4 \uBAB0\uB77C\uC694.",group:"ornitho",len:1.1,kg:8,from:113,to:94,at:[126.3,34.9],region:"kr"},{id:"ophthalmosaurus",name:"\uC635\uD0C8\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4",latin:"Ophthalmosaurus",meaning:"\uB208 \uB3C4\uB9C8\uBC40",era:"\uC950\uB77C\uAE30",diet:"\uC721\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 5m",place:"\uC601\uAD6D",desc:"\uB208\uC774 \uCD95\uAD6C\uACF5\uB9CC\uD07C \uCEE4\uC11C \uAE4A\uACE0 \uC5B4\uB450\uC6B4 \uBC14\uB2F7\uC18D\uC5D0\uC11C\uB3C4 \uC798 \uBCF4\uC558\uC5B4\uC694. \uB3CC\uACE0\uB798\uCC98\uB7FC \uC0DD\uACBC\uC9C0\uB9CC \uD30C\uCDA9\uB958\uB78D\uB2C8\uB2E4. \uC624\uC9D5\uC5B4 \uCE5C\uCC99\uB4E4\uC744 \uC7A1\uC544\uBA39\uC5C8\uC5B4\uC694.",note:"\uACF5\uB8E1\uC774 \uC544\uB2CC \uBC14\uB2E4 \uD30C\uCDA9\uB958",group:"marine",len:5,kg:1e3,from:165,to:155,at:[-.2,52.5],region:"eu"},{id:"sarcosuchus",name:"\uC0AC\uB974\uCF54\uC218\uCFE0\uC2A4",latin:"Sarcosuchus",meaning:"\uC0B4\uC744 \uBA39\uB294 \uC545\uC5B4",era:"\uBC31\uC545\uAE30",diet:"\uC721\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 9.5m",place:"\uB2C8\uC81C\uB974",desc:"\uBAB8\uAE38\uC774\uAC00 \uBC84\uC2A4\uB9CC \uD55C \uC5B4\uB9C8\uC5B4\uB9C8\uD558\uAC8C \uD070 \uC545\uC5B4 \uCE5C\uCC99\uC774\uC5D0\uC694. \uC8FC\uB465\uC774 \uB05D\uC774 \uB465\uAE00\uAC8C \uBD80\uD480\uC5B4 \uC788\uC5C8\uC5B4\uC694. \uAC15\uAC00\uC5D0 \uC228\uC5B4 \uC788\uB2E4\uAC00 \uBB3C\uACE0\uAE30\uC640 \uACF5\uB8E1\uC744 \uB365\uC11D \uBB3C\uC5C8\uB2F5\uB2C8\uB2E4.",note:"\uACF5\uB8E1\uC774 \uC544\uB2CC \uC545\uC5B4 \uCE5C\uCC99",group:"croc",len:9.5,kg:4e3,from:125,to:112,at:[9.3,16.8],region:"af"},{id:"postosuchus",name:"\uD3EC\uC2A4\uD1A0\uC218\uCFE0\uC2A4",latin:"Postosuchus",meaning:"\uD3EC\uC2A4\uD2B8 \uB9C8\uC744\uC758 \uC545\uC5B4",era:"\uD2B8\uB77C\uC774\uC544\uC2A4\uAE30",diet:"\uC721\uC2DD",size:"\uBAB8\uAE38\uC774 \uC57D 4.5m",place:"\uBBF8\uAD6D",desc:"\uACF5\uB8E1\uC774 \uC544\uC9C1 \uC791\uC558\uB358 \uB54C\uC5D0 \uAC00\uC7A5 \uBB34\uC11C\uC6B4 \uC0AC\uB0E5\uAFBC\uC774\uC5C8\uC5B4\uC694. \uC545\uC5B4\uC758 \uCE5C\uCC99\uC778\uB370 \uB2E4\uB9AC\uAC00 \uBAB8 \uC544\uB798\uB85C \uACE7\uAC8C \uBED7\uC5B4 \uC788\uC5C8\uC5B4\uC694. \uB4F1\uC5D0\uB294 \uB2E8\uB2E8\uD55C \uBF08\uD310\uC774 \uC904\uC9C0\uC5B4 \uC788\uC5C8\uB2F5\uB2C8\uB2E4.",note:"\uACF5\uB8E1\uC774 \uC544\uB2CC \uC545\uC5B4 \uCE5C\uCC99",group:"croc",len:4.5,kg:280,from:221,to:203,at:[-101.4,33.2],region:"na"}];var Zy={tria:{coelophysis:5,plateosaurus:3,herrerasaurus:2,postosuchus:2},jura:{brachiosaurus:3,diplodocus:3,stegosaurus:3,allosaurus:1,ceratosaurus:1,compsognathus:5},forest:{kentrosaurus:3,mamenchisaurus:2,dilophosaurus:2},cret:{tyrannosaurus:2,triceratops:4,ankylosaurus:2,pachycephalosaurus:3,edmontosaurus:4},crest:{parasaurolophus:4,corythosaurus:3,styracosaurus:3,kosmoceratops:2},gobi:{velociraptor:4,protoceratops:5,therizinosaurus:2,gallimimus:5,citipati:2,deinocheirus:1},pampa:{carnotaurus:1,giganotosaurus:1,argentinosaurus:2,amargasaurus:3},lake:{spinosaurus:1,baryonyx:1,iguanodon:3,sarcosuchus:2},snow:{yutyrannus:2,pachyrhinosaurus:4,cryolophosaurus:1},korea:{koreaceratops:4,koreanosaurus:3,doolysaurus:5},feather:{deinonychus:3,psittacosaurus:4,microraptor:2},sea:{mosasaurus:1,elasmosaurus:2,ophthalmosaurus:3,archelon:2},sky:{pteranodon:4,quetzalcoatlus:2,rhamphorhynchus:4}},pr=Object.entries(Zy).flatMap(([i,t])=>Object.entries(t).map(([e,n])=>{let s=Bp.find(r=>r.id===e);if(!s)throw new Error(`\uBC31\uACFC\uC0AC\uC804\uC5D0 ${e}\uAC00 \uC5C6\uC5B4\uC694`);return{...s,zone:i,count:n}}));var ft=i=>document.querySelector(i),Pa=new URLSearchParams(location.search),vs=Pa.has("low")?"low":Pa.has("mid")?"mid":Pa.has("high")?"high":Ip?"low":ur||matchMedia("(pointer: coarse)").matches?"mid":"high",ri=vs==="low",Yp=ft("#c"),Mn=new zl({canvas:Yp,antialias:!ri,powerPreference:"high-performance"}),Pi=Math.min(window.devicePixelRatio||1,ri?1:vs==="mid"?1.5:2);Mn.setPixelRatio(Pi);Mn.toneMapping=aa;Mn.toneMappingExposure=1;Mn.shadowMap.enabled=!ri;Mn.shadowMap.type=ls;var pn=new Ti,Ne=new xn(55,1,.4,2600);function cc(){let i=window.innerWidth,t=window.innerHeight;Mn.setSize(i,t,!1),Ne.aspect=i/t,Ne.fov=i<t?68:52,Ne.updateProjectionMatrix()}window.addEventListener("resize",cc);cc();var Tu="dinopark-vehicle",xr=Rn[localStorage.getItem(Tu)]?localStorage.getItem(Tu):"jeep",La="models/car",Gt,Yi,$p,hc,oc,Ca,Zp,Pn=new nc(pn,pr,vs),_s=vs==="mid"?42:55,Au=new L().crossVectors(new L(0,1,0),ps).normalize(),kp=new L().crossVectors(ps,Au).normalize(),mr=new L;function Jy(i){i.castShadow=!ri;let t=vs==="mid"?1536:3072,e=i.shadow.camera;i.shadow.mapSize.set(t,t),Object.assign(e,{left:-_s,right:_s,top:_s,bottom:-_s,near:10,far:320}),i.shadow.bias=-5e-4,i.shadow.normalBias=.09}function Ky(i){mr.set(i.x+Math.sin(an)*_s*.42,i.y,i.z+Math.cos(an)*_s*.42);let t=2*_s/Yi.sun.shadow.mapSize.x,e=mr.dot(Au),n=mr.dot(kp);mr.addScaledVector(Au,Math.round(e/t)*t-e).addScaledVector(kp,Math.round(n/t)*t-n),Yi.sun.position.copy(mr).addScaledVector(ps,160),Yi.sun.target.position.copy(mr)}var uc=(()=>{let i=new Ys;[[0,2.2],[1.5,.4],[.55,.4],[.55,-1.6],[-.55,-1.6],[-.55,.4],[-1.5,.4]].forEach(([n,s],r)=>r?i.lineTo(n,s):i.moveTo(n,s)),i.closePath();let t=new Kr(i,{depth:.25,bevelEnabled:!1}).rotateX(Math.PI/2),e=new fe(t,new Bi({color:"#ffd34d",depthTest:!1,transparent:!0,opacity:.92,side:Qe,fog:!1}));return e.renderOrder=20,e.scale.setScalar(.7),e.visible=!1,pn.add(e),e})(),Jp="dinopark-found",jy=()=>{try{return JSON.parse(localStorage.getItem(Jp)||"[]")}catch{return[]}},Wn=new Set(jy().filter(i=>pr.some(t=>t.id===i))),At={started:!1,autoVoice:localStorage.getItem("dinopark-voice")!=="off",selected:null,selectedUntil:0,cardDino:null,guide:null,camDist:Rn[xr].camDist,wide:0,orbit:0,orbitHold:0,zone:null,cryAt:0},Cu=()=>Pn.list.length;function Pu(){ft("#found-n").textContent=[...Wn].filter(i=>Pn.list.some(t=>t.id===i)).length,ft("#found-total").textContent=ft("#start-total").textContent=Cu()}Pu();tn.setHelp(()=>{let i=ft("#notice");i.textContent=ur?"\uC18C\uB9AC\uAC00 \uC548 \uB4E4\uB9AC\uBA74: \uC81C\uC5B4 \uC13C\uD130\uC5D0\uC11C \uBB34\uC74C \uBAA8\uB4DC(\u{1F514})\uB97C \uB044\uACE0 \uBCFC\uB968\uC744 \uC62C\uB824 \uC8FC\uC138\uC694. \uADF8\uB798\uB3C4 \uC548 \uB418\uBA74 \uC124\uC815 \u2192 \uC190\uC26C\uC6B4 \uC0AC\uC6A9 \u2192 \uC77D\uAE30 \uBC0F \uB9D0\uD558\uAE30 \u2192 \uC74C\uC131 \u2192 \uD55C\uAD6D\uC5B4\uC5D0\uC11C \uC74C\uC131\uC744 \uB0B4\uB824\uBC1B\uC544 \uC8FC\uC138\uC694.":"\uC74C\uC131\uC744 \uC7AC\uC0DD\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uAE30\uAE30\uC758 \uC18C\uB9AC\uB97C \uCF1C \uBCF4\uC138\uC694.",i.hidden=!1,clearTimeout(i._t),i._t=setTimeout(()=>i.hidden=!0,9e3)});var Hp=0;function _r(i,t=3200,e=""){let n=ft("#toast");n.innerHTML=i,n.className=`toast ${e}`,n.hidden=!1,n.style.animation="none",n.offsetWidth,n.style.animation="",clearTimeout(Hp),Hp=setTimeout(()=>n.hidden=!0,t)}function Ia(i,t){i.classList.toggle("speaking",t),i.textContent=t?"\u23F9 \uADF8\uB9CC":i.dataset.label}ft("#card-speak").dataset.label="\u{1F50A} \uC774\uC57C\uAE30";ft("#detail-speak").dataset.label="\u{1F50A} \uC77D\uC5B4\uC8FC\uAE30";function Iu(i,t){Ia(t,!0),tn.say(Op(i),{id:`story-${i.id}`,onEnd:()=>Ia(t,!1)})||Ia(t,!1)}var Kp=()=>(tn.currentId()||"").startsWith("story-"),jp=new URL(document.currentScript.src).search,Lu=i=>`../images/thumb/${i}_wide.webp${jp}`;function Ru(i){let t=i.data;_c(),At.cardDino!==t&&(At.cardDino=t,ft("#card-img").src=Lu(t.id),ft("#card-name").textContent=t.name,ft("#card-sub").textContent=`${t.meaning} \xB7 ${t.era} \xB7 ${t.diet} \xB7 ${t.size.replace("\uBAB8\uAE38\uC774 ","")}`,Ia(ft("#card-speak"),tn.speaking(`story-${t.id}`))),ft("#card").hidden=!1}function Qy(){At.cardDino&&(At.cardDino=null,ft("#card").hidden=!0)}ft("#card-speak").addEventListener("click",()=>At.cardDino&&Iu(At.cardDino,ft("#card-speak")));ft("#card-book").addEventListener("click",()=>At.cardDino&&Fu(At.cardDino.id));function Qp(i,{silent:t=!1}={}){let e=i.data;Wn.has(e.id)||(Wn.add(e.id),localStorage.setItem(Jp,JSON.stringify([...Wn])),Pu(),_r(`\u{1F389} \uC0C8 \uCE5C\uAD6C \uBC1C\uACAC!<br>${e.name}<small>\uB3C4\uAC10\uC5D0 \uAE30\uB85D\uD588\uC5B4\uC694 (${ft("#found-n").textContent} / ${Cu()})</small>`),At.guide&&At.guide.id===e.id&&Du(),At.autoVoice&&!t&&!Kp()&&tn.say(`\uC0C8\uB85C\uC6B4 \uCE5C\uAD6C\uB97C \uCC3E\uC558\uC5B4\uC694! ${rc(e.name)}. ${e.desc.split(".")[0]}.`,{id:`found-${e.id}`}),Su(e,.8),ft("#book").hidden||(Nu(),gc===e.id&&Uu(e)),Pn.list.every(n=>Wn.has(n.id))&&tm())}function tm(){if(tn.currentId()){setTimeout(tm,600);return}_r("\u{1F3C6} \uCD95\uD558\uD574\uC694!<br>\uACF5\uB8E1 \uCE5C\uAD6C\uB97C \uBAA8\uB450 \uCC3E\uC558\uC5B4\uC694!<small>\uC9C4\uC9DC \uACF5\uB8E1 \uBC15\uC0AC\uB2D8\uC774\uC5D0\uC694</small>",6e3),At.autoVoice&&tn.say("\uCD95\uD558\uD574\uC694! \uACF5\uB8E1 \uCE5C\uAD6C\uB4E4\uC744 \uBAA8\uB450 \uCC3E\uC558\uC5B4\uC694. \uC9C4\uC9DC \uACF5\uB8E1 \uBC15\uC0AC\uB2D8\uC774\uC5D0\uC694!",{id:"all"})}function em(i,t){At.guide=i,ft("#guide").hidden=!1,uc.visible=!0,im(),xc(),At.autoVoice&&t&&tn.say(t,{id:"guide"})}var tM=i=>em({id:i.id,name:i.name,dino:Pn.find(i.id,Gt.pos)},`${Up(i.name)} \uCC3E\uC73C\uB7EC \uAC00\uC694! \uB178\uB780 \uD654\uC0B4\uD45C\uB97C \uB530\uB77C\uAC00\uC138\uC694.`);function Du(i){At.guide=null,ft("#guide").hidden=!0,uc.visible=!1,i&&_r("\u{1F9ED} \uB3C4\uCC29\uD588\uC5B4\uC694!",1800)}ft("#guide-x").addEventListener("click",()=>Du());function nm(){let i=At.guide;return i.dino?i.dino.pos:i}function eM(){let i=At.guide;if(!i)return;let t=nm(),e=t.x-Gt.pos.x,n=t.z-Gt.pos.z,s=Math.hypot(e,n);if(s<(i.dino?20+i.dino.radius+i.dino.len*.3+(i.dino.kind==="walker"?0:35):26)){Du(!0);return}let r=Math.atan2(e,n);uc.position.set(Gt.pos.x,Gt.pos.y+4.6+Math.sin(performance.now()/250)*.2,Gt.pos.z),uc.rotation.set(0,r,0),ft("#guide-arrow").style.transform=`rotate(${an-r}rad)`,ft("#guide-text").textContent=`${i.name}\uAE4C\uC9C0 ${Math.round(s)}m`}var gc=null,Vp=i=>Le[i.zone]?`${Le[i.zone].emoji} ${Le[i.zone].name}`:"";function Nu(){let i=ft("#book-grid");i.innerHTML="";for(let t of Object.keys(Le)){let e=Pn.list.filter(r=>r.zone===t);if(!e.length)continue;let n=document.createElement("li");n.className="zone-head",n.textContent=`${Le[t].emoji} ${Le[t].name} `;let s=document.createElement("small");s.textContent=`${e.filter(r=>Wn.has(r.id)).length} / ${e.length}`,n.append(s),i.append(n);for(let r of e){let a=document.createElement("li"),o=document.createElement("button"),l=Wn.has(r.id);o.type="button",o.className=l?"":"unknown";let c;l?(c=document.createElement("img"),c.src=Lu(r.id),c.alt=r.name,c.loading="lazy"):(c=document.createElement("div"),c.className="egg",c.textContent="\u{1F95A}");let h=document.createElement("span");h.className="name",h.textContent=l?r.name:"???",o.append(c,h),o.addEventListener("click",()=>Uu(r)),a.append(o),i.append(a)}}ft("#book-count").textContent=`${ft("#found-n").textContent} / ${Cu()}`}function Fu(i){Nu(),xc(),ft("#book").hidden=!1,ft("#detail").hidden=!0,Na.release(),i&&Uu(pr.find(t=>t.id===i))}function im(){ft("#book").hidden=!0,gc=null}function Uu(i){gc=i.id;let t=Wn.has(i.id),e=ft("#detail");ft("#detail-img").hidden=!t,t&&(ft("#detail-img").src=`../images/${i.id}_wide.webp${jp}`),ft("#detail-egg").hidden=t,ft("#detail-note").hidden=!(t&&i.note),ft("#detail-note").textContent=i.note||"",ft("#detail-name").textContent=t?i.name:"??? (\uC544\uC9C1 \uBABB \uB9CC\uB0AC\uC5B4\uC694)",ft("#detail-latin").textContent=t?i.latin:"";let n=ft("#detail-info"),s=document.createElement("p");if(n.innerHTML="",t){let r=document.createElement("dl");[["\uC774\uB984 \uB73B",i.meaning],["\uC2DC\uB300",i.era],["\uBA39\uC774",i.diet],["\uD06C\uAE30",i.size],["\uBC1C\uACAC \uC7A5\uC18C",i.place],["\uC12C\uC5D0\uC11C \uC0AC\uB294 \uACF3",Vp(i)]].forEach(([a,o])=>{let l=document.createElement("dt"),c=document.createElement("dd");l.textContent=a,c.textContent=o,r.append(l,c)}),s.textContent=i.desc,n.append(s,r)}else s.textContent=`${Vp(i)} \uCABD\uC5D0 \uC0B4\uACE0 \uC788\uC5B4\uC694. \uCC28\uB97C \uD0C0\uACE0 \uCC3E\uC73C\uB7EC \uAC00 \uBCFC\uAE4C\uC694?`,n.append(s);ft("#detail-speak").hidden=!t,Ia(ft("#detail-speak"),tn.speaking(`story-${i.id}`)),e.hidden=!1,e.scrollTop=0}var dc=()=>pr.find(i=>i.id===gc);ft("#b-book").addEventListener("click",()=>Fu());ft("#found").addEventListener("click",()=>Fu());ft("#book-close").addEventListener("click",im);ft("#detail-back").addEventListener("click",()=>{ft("#detail").hidden=!0,Nu()});ft("#detail-speak").addEventListener("click",()=>dc()&&Iu(dc(),ft("#detail-speak")));ft("#detail-go").addEventListener("click",()=>dc()&&tM(dc()));var lc=new Image,fc=null,pc=i=>`${(i/ie.size+.5)*100}%`;Object.entries(Le).forEach(([i,t])=>{if(i==="sky")return;let e=document.createElement("button");e.type="button",e.className="map-zone",e.dataset.zone=i,e.style.left=pc(t.x),e.style.top=pc(t.z),e.innerHTML=`<span>${t.emoji}</span><small>${t.name}</small>`,e.addEventListener("click",()=>nM(i)),ft("#big-map").append(e)});function nM(i){fc=i;let t=Le[i],e=Pn.list.filter(n=>n.zone===i);document.querySelectorAll(".map-zone").forEach(n=>n.classList.toggle("on",n.dataset.zone===i)),ft("#map-name").textContent=`${t.emoji} ${t.name}`,ft("#map-info").textContent=e.length?`${e.map(n=>Wn.has(n.id)?n.name:"???").join(", ")} \xB7 ${e.filter(n=>Wn.has(n.id)).length} / ${e.length} \uCC3E\uC558\uC5B4\uC694`:"\uC5EC\uAE30\uC5D0\uC11C \uCD9C\uBC1C\uD588\uC5B4\uC694",ft("#map-card").hidden=!1}function sm(){ft("#mapview").hidden=!1,ft("#map-card").hidden=!0,document.querySelectorAll(".map-zone").forEach(i=>i.classList.remove("on")),Object.assign(ft("#map-me").style,{left:pc(Gt.pos.x),top:pc(Gt.pos.z),transform:`translate(-50%, -50%) rotate(${Math.PI-Gt.heading}rad)`}),Na.release()}function xc(){ft("#mapview").hidden=!0}ft("#map").addEventListener("click",sm);ft("#b-map").addEventListener("click",sm);ft("#map-close").addEventListener("click",xc);function rm(i){if(i==="sea")return{x:pe.x-pe.dx*8,z:pe.z-pe.dz*8,yaw:Math.atan2(pe.dx,pe.dz)};let t=Le[i],e=or(t.x,t.z),n=e.road.pts,s=n[(e.i-9+n.length)%n.length],r=n[(e.i-8+n.length)%n.length];return{x:s[0],z:s[1],yaw:Math.atan2(r[0]-s[0],r[1]-s[1])}}ft("#map-fly").addEventListener("click",()=>{let i=rm(fc);xc(),ft("#fade").classList.add("on"),setTimeout(()=>{Gt.jump(i.x,i.z,i.yaw),an=Gt.heading,At.orbit=0,mc=!0,ft("#fade").classList.remove("on")},380)});ft("#map-guide").addEventListener("click",()=>{let i=Le[fc],t=fc==="sea"?rm("sea"):or(i.x,i.z);em({name:i.name,x:t.x,z:t.z},`${i.name}${um(i.name)?"\uC73C\uB85C":"\uB85C"} \uAC00\uC694! \uB178\uB780 \uD654\uC0B4\uD45C\uB97C \uB530\uB77C\uAC00\uC138\uC694.`)});ft("#b-honk").addEventListener("click",()=>{zp(),Pn.honk(),At.cryAt=performance.now()+700});function am(i){At.autoVoice=i,localStorage.setItem("dinopark-voice",i?"on":"off"),ft("#b-voice").setAttribute("aria-pressed",String(i)),ft("#b-voice").querySelector("span").textContent=i?"\u{1F50A}":"\u{1F507}",i||tn.stop()}ft("#b-voice").addEventListener("click",()=>am(!At.autoVoice));am(At.autoVoice);ft("#b-tour").addEventListener("click",()=>{if(Gt.tour){Gt.tour=null;return}Gt.startTour(),_c(),_r("\u{1F6A9} \uC790\uB3D9 \uC6B4\uC804 \uC2DC\uC791!<small>\uC12C\uC744 \uD55C \uBC14\uD034 \uB3CC\uC544\uC694. \uD654\uBA74\uC744 \uB04C\uBA74 \uB2E4\uC2DC \uC9C1\uC811 \uC6B4\uC804\uD574\uC694</small>",3200),At.autoVoice&&tn.say("\uC790\uB3D9 \uC6B4\uC804\uC744 \uC2DC\uC791\uD574\uC694. \uD3B8\uD558\uAC8C \uC549\uC544\uC11C \uACF5\uB8E1\uC744 \uAD6C\uACBD\uD558\uC138\uC694!",{id:"tour"})});var Na=new Ql(Yp,ft("#joy"));Na.onTap=(i,t)=>{if(!At.started)return;let e=Pn.pick(Ne,i,t,window.innerWidth,window.innerHeight);e&&(At.selected=e,At.selectedUntil=performance.now()+15e3,Ru(e),Math.hypot(e.pos.x-Gt.pos.x,e.pos.z-Gt.pos.z)<90&&Qp(e,{silent:!0}),Iu(e.data,ft("#card-speak")))};var Gp=!0;function _c(){if(!Gp)return;Gp=!1;let i=ft("#hint");i.classList.add("gone"),setTimeout(()=>i.hidden=!0,700)}Na.onFirstDrive=_c;var an=Math.PI,ac=null,mc=!0,si=new L,xs=new L,fw=new L;function iM(i,t){At.camDist=Math.max(6,Math.min(46,At.camDist+t.zoom*1.4)),t.orbit&&(At.orbit=Math.atan2(Math.sin(At.orbit+t.orbit),Math.cos(At.orbit+t.orbit)),At.orbitHold=3),At.orbitHold-=i,At.orbitHold<=0&&Math.abs(Gt.speed)>1&&(At.orbit*=Math.exp(-i*1.2));let e=Math.atan2(Math.sin(Gt.heading+At.orbit-an),Math.cos(Gt.heading+At.orbit-an));an+=e*Math.min(1,i*(Math.abs(Gt.speed)>.5?2.2:4)),At.wide+=((At.big||0)-At.wide)*Math.min(1,i*1.2);let n=At.camDist*(1+At.wide*.4),s=.185+Math.max(0,n-14)*.008-At.wide*.07;si.set(Gt.pos.x,Gt.pos.y+2.2+At.wide*1.6+n*.045,Gt.pos.z),xs.set(si.x-Math.sin(an)*Math.cos(s)*n,si.y+Math.sin(s)*n,si.z-Math.cos(an)*Math.cos(s)*n);let r=0;for(let a=1;a<=6;a++){let o=a/6,l=si.x+(xs.x-si.x)*o,c=si.z+(xs.z-si.z)*o;r=Math.max(r,(Math.max(0,Yt(l,c))+1.2-(si.y+(xs.y-si.y)*o))/o)}xs.y+=r,mc?(Ne.position.copy(xs),mc=!1):Ne.position.lerp(xs,1-Math.exp(-i*7)),Ne.lookAt(si)}var Wp=0;function sM(i){Wp+=i;let t=Wp*.05+2.4,e=64,n=-70+Math.sin(t)*e,s=-168+Math.cos(t)*e;Ne.position.set(n,Math.max(Yt(n,s),0)+8,s),Ne.lookAt(-86,Yt(-86,-205)+5,-205),an=Math.atan2(-86-n,-205-s)}var om=ft("#map"),rM=om.getContext("2d"),bu=0;function lm(){let i=rM,t=om.width,e=t/2/150,n=lc.complete&&lc.width?lc:null;i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,t,t),i.save(),i.beginPath(),i.arc(t/2,t/2,t/2,0,Math.PI*2),i.clip(),i.fillStyle="#2c6f93",i.fillRect(0,0,t,t),i.translate(t/2,t/2),i.rotate(an-Math.PI),i.scale(e,e),i.translate(-Gt.pos.x,-Gt.pos.z),n&&i.drawImage(n,-ie.size/2,-ie.size/2,ie.size,ie.size);let s=Math.PI-an,r=(a,o,l)=>{i.save(),i.translate(a,o),i.rotate(s),i.scale(1/e,1/e),l(),i.restore()};for(let a of Pn.dinos)!Wn.has(a.data.id)||a.kind==="flyer"||Math.abs(a.pos.x-Gt.pos.x)>160||Math.abs(a.pos.z-Gt.pos.z)>160||(i.fillStyle=a.data.diet==="\uC721\uC2DD"?"#ff6a4d":"#b8ff7a",i.beginPath(),i.arc(a.pos.x,a.pos.z,3.2,0,Math.PI*2),i.fill());i.font=`${Math.round(t*.1)}px sans-serif`,i.textAlign="center",i.textBaseline="middle";for(let[a,o]of Object.entries(Le))a!=="sky"&&r(o.x,o.z,()=>i.fillText(o.emoji,0,0));if(i.restore(),At.guide){let a=nm(),o=Math.atan2(a.x-Gt.pos.x,a.z-Gt.pos.z)-an,l=Math.min(t/2-14,Math.hypot(a.x-Gt.pos.x,a.z-Gt.pos.z)*e);i.fillStyle="#ffd34d",i.strokeStyle="#5b4300",i.lineWidth=3,i.beginPath(),i.arc(t/2-Math.sin(o)*l,t/2-Math.cos(o)*l,11,0,Math.PI*2),i.fill(),i.stroke()}i.save(),i.translate(t/2,t/2),i.rotate(an-Gt.heading),i.fillStyle="#ff8a3d",i.strokeStyle="#fff",i.lineWidth=4,i.beginPath(),i.moveTo(0,-17),i.lineTo(11,12),i.lineTo(0,6),i.lineTo(-11,12),i.closePath(),i.fill(),i.stroke(),i.restore()}var Xp=0;function aM(i){if((Xp-=i)>0)return;Xp=.5;let t=cp(Gt.pos.x,Gt.pos.z);if(!t||t===At.zone)return;let e=At.zone===null;At.zone=t,!(e&&t==="plaza")&&(_r(`${Le[t].emoji} ${Le[t].name}`,2400,"zone"),At.autoVoice&&!tn.currentId()&&tn.say(`\uC5EC\uAE30\uB294 ${rc(Le[t].name)}.`,{id:`zone-${t}`}))}var Aa=0,wu=5,qp=[()=>Pi>1.01&&(Pi=Math.max(1,Pi-.5),Mn.setPixelRatio(Pi),cc(),!0),()=>hc.setDensity(.5),()=>{Mn.shadowMap.enabled&&(Mn.shadowMap.enabled=!1,Yi.sun.castShadow=!1,pn.traverse(i=>i.material&&(i.material.needsUpdate=!0)))},()=>Pi>.76&&(Pi=.75,Mn.setPixelRatio(Pi),cc(),!1),()=>hc.setDensity(0)],Eu=0;function oM(i){if(wu>0){wu-=i;return}i>1/25?Aa+=i:Aa=Math.max(0,Aa-i*.5),!(Aa<3||Eu>=qp.length||Pa.has("hold"))&&(Aa=0,wu=1.5,qp[Eu]()!==!0&&Eu++)}var Da=performance.now(),Ou=!1,lM={x:0,y:0,mag:0};function cm(i,t){let e=(i-Da)/1e3,n=Math.max(0,Math.min(.05,e));if(Da=i,!Ou||document.hidden&&!t)return;let s=Na.state(),r=At.started&&ft("#book").hidden&&ft("#mapview").hidden;s.move.mag>.05?ac===null&&(ac=an):ac=null,(r||!At.started)&&Gt.update(n,r?s.move:lM,ac??an,Ca),At.look?(Ne.position.set(...At.look.slice(0,3)),Ne.lookAt(...At.look.slice(3))):At.started?iM(n,s):sM(n),Ne.updateMatrixWorld(),Pn.update(n,Gt,Ne,Ca);let a=pn.fog.far+20;if(nn.update(Ne,2e3),hc.update(Ne,n,a,At.started&&!At.look?Gt.pos:null),$p.update(n),Yi.update(n),oc.update(n,Ne.position),Ca.smoke(n,oc.volcano,oc.volcano.top),Ca.update(n,Ne,window.innerHeight*Pi),ri){let o=Pn.dinos.filter(l=>l.visible&&l.kind==="walker").sort((l,c)=>l.dist-c.dist).slice(0,20).map(l=>({x:l.pos.x,z:l.pos.z,yaw:l.yaw,w:l.radius*1.9,l:l.len*.42}));Gt.onDeck()||o.unshift({x:Gt.pos.x,z:Gt.pos.z,yaw:Gt.heading,w:Gt.radius*.85,l:Gt.length*.6,k:.8}),Zp.update(o)}else Ky(At.started?Gt.pos:{x:Ne.position.x,y:Yt(Ne.position.x,Ne.position.z),z:Ne.position.z});if(At.started){let o=Pn.nearest(Gt.pos,30);At.big=o&&o.dist<26&&o.dino.kind==="walker"?Math.max(0,Math.min(1,(o.dino.len-9)/12))*(1-o.dist/26):0,o&&o.dist<19&&r&&Qp(o.dino),At.selected&&i<At.selectedUntil?Ru(At.selected):o?(At.selected=null,Ru(o.dino)):(At.selected=null,Qy()),o&&i>At.cryAt&&r&&(Su(o.dino.data,Math.max(.15,.7-o.dist/50)),At.cryAt=i+9e3+Math.random()*12e3),eM(),r&&aM(n),ft("#b-tour").setAttribute("aria-pressed",String(!!Gt.tour)),bu-=n,bu<=0&&(lm(),bu=ri?.12:.05),oM(Math.min(e,.2))}Mn.render(pn,Ne)}function hm(i){requestAnimationFrame(hm),cm(i)}function um(i){let t=i.charCodeAt(i.length-1)-44032;return t>=0&&t<=11171&&t%28!==0&&t%28!==8}function zu(i,t){if(xr=i,localStorage.setItem(Tu,i),document.querySelectorAll(".pick-car").forEach(s=>s.setAttribute("aria-pressed",String(s.dataset.kind===i))),ft("#b-car").querySelector("span").textContent=Rn[i].emoji,At.camDist=Rn[i].camDist,!Gt||Gt.mesh.userData.kind===i)return;pn.remove(Gt.mesh);let e=hu(i,La,ri);if(pn.add(e),Gt.setVehicle(e,Rn[i]),!t)return;let n=`${Rn[i].name}${um(Rn[i].name)?"\uC73C\uB85C":"\uB85C"} \uBC14\uAFE8\uC5B4\uC694!`;_r(`${Rn[i].emoji} ${n}`,1800),At.autoVoice&&!Kp()&&tn.say(n,{id:"car"})}Object.entries(Rn).forEach(([i,t])=>{let e=document.createElement("button");e.type="button",e.className="pick-car",e.dataset.kind=i,e.innerHTML=`<img src="${La}/${i}_pic.webp" alt="" /><span class="pick-name">${t.name}</span>`,e.addEventListener("click",()=>zu(i,!1)),ft("#car-picker").append(e)});ft("#b-car").addEventListener("click",()=>{let i=Object.keys(Rn);zu(i[(i.indexOf(xr)+1)%i.length],!0)});zu(xr,!1);var gr=ft("#go"),Ra=i=>ft("#bar-fill").style.width=`${Math.round(i*100)}%`;async function cM(){let i="models/world",t={low:ri,tier:vs};await up(i),Ra(.08),lc.src=`${i}/map.webp`,Yi=await pp(Mn,pn,i,t),Jy(Yi.sun),Ra(.14),pn.add((await dp(Mn,i,t)).mesh),Ra(.26),$p=mp(pn,Yi,t),hc=await Ep(Mn,pn,i,t),Ra(.42),oc=await Rp(pn,i,t),Ca=new Jl(pn,{max:ri?140:300}),ri&&(Zp=new Kl(pn)),Gt=new jl(hu(xr,La,ri),Rn[xr]),pn.add(Gt.mesh),await Pn.load("models/dino",e=>Ra(.45+e*.55)),Pu(),window.__park.jeep=Gt,Ou=!0,Da=performance.now(),ft("#start").classList.add("ready"),gr.disabled=!1,gr.textContent="\u{1F699} \uCD9C\uBC1C!",setTimeout(uM,8e3)}cM().catch(i=>{console.error(i),ft("#start-msg").textContent="\uC12C\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC778\uD130\uB137\uC744 \uD655\uC778\uD558\uACE0 \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.",gr.textContent="\uB2E4\uC2DC \uC5F4\uAE30",gr.disabled=!1,gr.onclick=()=>location.reload()});requestAnimationFrame(hm);gr.addEventListener("click",()=>{Ou&&(At.autoVoice?tn.unlock("\uACF5\uB8E1\uC758 \uC12C\uC5D0 \uC628 \uAC78 \uD658\uC601\uD574\uC694! \uD654\uBA74\uC744 \uB04C\uC5B4\uC11C \uCC28\uB97C \uC6C0\uC9C1\uC5EC \uBCF4\uC138\uC694."):tn.unlock(),Mu(),At.started=!0,At.cryAt=performance.now()+6e3,an=Gt.heading,mc=!0,ft("#start").classList.add("hide"),setTimeout(()=>ft("#start").hidden=!0,700),ft("#hud").hidden=!1,lm(),setTimeout(_c,15e3))});document.addEventListener("visibilitychange",()=>{document.hidden&&tn.stop(),Da=performance.now()});var dm="serviceWorker"in navigator&&location.protocol!=="file:"&&!Pa.has("hold"),hM=dm&&new Promise(i=>window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").then(i,()=>{})));async function uM(){if(!dm)return;let i=await hM,t=performance.getEntriesByType("resource").map(r=>r.name).filter(r=>r.startsWith(location.origin)&&/\/(models|images)\//.test(r));for(let r of Object.keys(Rn))t.push(`${La}/${r}.glb`,`${La}/${r}.webp`);for(let r of pr)t.push(`models/dino/${r.id}_lo.glb`,`models/dino/${r.id}_lo.webp`,Lu(r.id));let e=[...new Set(t.map(r=>new URL(r,location.href).href))],n=null,s=r=>{if(!r||r===n)return;n=r;let a=()=>r.state!=="redundant"&&r.postMessage(e);r.state==="installing"?r.addEventListener("statechange",a,{once:!0}):a()};s(i.installing||i.waiting||i.active),i.addEventListener("updatefound",()=>s(i.installing))}window.__park={TIER:vs,park:Pn,jeep:Gt,state:At,found:Wn,camera:Ne,scene:pn,renderer:Mn,heightAt:Yt,driveHeight:Gn,rayGround:Gl,colliders:Ge,tick(i=1,t=16.7){for(let e=0;e<i;e++)cm(Da+t,!0)},look(i,t,e,n,s=0){let r=Math.max(0,Yt(i,t))+e;At.look=[i,r,t,i+Math.sin(n)*10,r+Math.tan(s)*10,t+Math.cos(n)*10],this.tick(4)}};})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
