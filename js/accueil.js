(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ph=0,Bl=1,Lh=2;var Hi=1,Dh=2,Ts=3,Ii=0,dn=1,fn=2,Vi=0,As=1,zl=2,kl=3,Gl=4,Nh=5;var Wi=100,Uh=101,Fh=102,Oh=103,Bh=104,zh=200,kh=201,Gh=202,Hh=203,Hl=204,Vl=205,Vh=206,Wh=207,Xh=208,qh=209,Yh=210,Zh=211,Jh=212,Kh=213,jh=214,ma=0,ga=1,xa=2,ms=3,_a=4,va=5,ya=6,Ma=7,Wl=0,Qh=1,$h=2,ei=0,Xl=1,ql=2,Yl=3,Zl=4,Jl=5,Kl=6,xr=7;var jl=300,mi=301,Pi=302,_r=303,vr=304,Sa=1e3,Zn=1001,ba=1002,Ie=1003,Ja=1004;var Ql=1005;var un=1006,tu=1007;var Xi=1008;var xn=1009,$l=1010,tc=1011,Rs=1012,Ka=1013,kn=1014,En=1015,Gn=1016,ja=1017,Qa=1018,qi=1020,ec=35902,nc=35899,ic=1021,sc=1022,Hn=1023,Kn=1026,ni=1027,$a=1028,to=1029,Li=1030,eo=1031;var no=1033,yr=33776,Mr=33777,Sr=33778,br=33779,io=35840,so=35841,ro=35842,ao=35843,oo=36196,lo=37492,co=37496,ho=37488,uo=37489,Er=37490,fo=37491,po=37808,mo=37809,go=37810,xo=37811,_o=37812,vo=37813,yo=37814,Mo=37815,So=37816,bo=37817,Eo=37818,wo=37819,To=37820,Ao=37821,Ro=36492,Co=36494,Io=36495,Po=36283,Lo=36284,wr=36285,Do=36286;var qs=2300,Ea=2301,fa=2302,Il=2303,Pl=2400,Ll=2401,Dl=2402;var eu=3200;var No=0,nu=1,gi="",De="srgb",Ys="srgb-linear",Zs="linear",ge="srgb";var pa=7680;var iu=519,su=512,ru=513,au=514,rc=515,ou=516,lu=517,ac=518,oc=519,cu=35044;var lc="300 es",Cn=2e3,gs=2001;function Wd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Xd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Xd.Float16Array=Float16Array);function qd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hu(){let i=Js("canvas");return i.style.display="block",i}var jc={},xs=null;function cc(...i){let t="THREE."+i.shift();xs?xs("log",t,...i):console.log(t,...i)}function uu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=uu(i);let t="THREE."+i.shift();if(xs)xs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=uu(i);let t="THREE."+i.shift();if(xs)xs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Jn(...i){let t=i.join(" ");t in jc||(jc[t]=!0,qt(...i))}function du(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var fu={[ma]:ma,[xa]:ya,[_a]:_a,[ms]:va,[ga]:ga,[ya]:xa,[Ma]:Ma,[va]:ms},jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rl=Math.PI/180,wa=180/Math.PI;function Tr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function Yd(i,t){return(i%t+t)%t}function al(i,t,e){return(1-e)*i+e*t}function Uo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function hc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=hc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Jd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=hc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var te=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],x=r[a+2],v=r[a+3];if(f!==v||l!==u||c!==d||h!==x){let m=l*u+c*d+h*x+f*v;m<0&&(u=-u,d=-d,x=-x,v=-v,m=-m);let g=1-o;if(m<.9995){let M=Math.acos(m),T=Math.sin(M);g=Math.sin(g*M)/T,o=Math.sin(o*M)/T,l=l*g+u*o,c=c*g+d*o,h=h*g+x*o,f=f*g+v*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+x*o,f=f*g+v*o;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],x=r[a+3];return t[e]=o*x+h*f+l*d-c*u,t[e+1]=l*x+h*u+c*f-o*d,t[e+2]=c*x+h*d+o*u-l*f,t[e+3]=h*x-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f-u*d*x;break;case"YXZ":this._x=u*h*f+c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f+u*d*x;break;case"ZXY":this._x=u*h*f-c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f-u*d*x;break;case"ZYX":this._x=u*h*f-c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f+u*d*x;break;case"YZX":this._x=u*h*f+c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f-u*d*x;break;case"XZY":this._x=u*h*f-c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f+u*d*x;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ol.copy(this).projectOnVector(t),this.sub(ol)}reflect(t){return this.sub(ol.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ol=new Y,Qc=new Mn,Qt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],x=n[8],v=s[0],m=s[3],g=s[6],M=s[1],T=s[4],E=s[7],A=s[2],b=s[5],p=s[8];return r[0]=a*v+o*M+l*A,r[3]=a*m+o*T+l*b,r[6]=a*g+o*E+l*p,r[1]=c*v+h*M+f*A,r[4]=c*m+h*T+f*b,r[7]=c*g+h*E+f*p,r[2]=u*v+d*M+x*A,r[5]=u*m+d*T+x*b,r[8]=u*g+d*E+x*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,x=e*f+n*u+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ll.makeScale(t,e)),this}rotate(t){return Jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ll.makeRotation(-t)),this}translate(t,e){return Jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ll.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ll=new Qt,$c=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),th=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kd(){let i={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ge&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?Zs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ys]:{primaries:t,whitePoint:n,transfer:Zs,toXYZ:$c,fromXYZ:th,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:$c,fromXYZ:th,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:De}}}),i}var re=Kd();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ts,Ta=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ts===void 0&&(ts=Js("canvas")),ts.width=t.width,ts.height=t.height;let s=ts.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Js("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(di(e[n]/255)*255):e[n]=di(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jd=0,_s=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Tr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(cl(s[a].image)):r.push(cl(s[a]))}else r=cl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function cl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ta.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var Qd=0,hl=new Y,Be=class i extends jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Zn,s=Zn,r=un,a=Xi,o=Hn,l=xn,c=i.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Tr(),this.name="",this.source=new _s(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hl).x}get height(){return this.source.getSize(hl).y}get depth(){return this.source.getSize(hl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sa:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sa:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=jl;Be.DEFAULT_ANISOTROPY=1;var we=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],x=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(x+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,E=(d+1)/2,A=(g+1)/2,b=(h+u)/4,p=(f+v)/4,w=(x+m)/4;return T>E&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=p/n):E>A?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=b/s,r=w/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=p/r,s=w/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-x)*(m-x)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(f-v)/M,this.z=(u-h)/M,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Aa=class extends jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Be({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new _s(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends Aa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ks=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ra=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var de=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,x,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,x,v,m)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,x,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=x,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/es.setFromMatrixColumn(t,0).length(),r=1/es.setFromMatrixColumn(t,1).length(),a=1/es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,x=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+x*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=x+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,x=c*h,v=c*f;e[0]=u+v*o,e[4]=x*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-x,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,x=c*h,v=c*f;e[0]=u-v*o,e[4]=-a*f,e[8]=x+d*o,e[1]=d+x*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,x=o*h,v=o*f;e[0]=l*h,e[4]=x*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,x=o*l,v=o*c;e[0]=l*h,e[4]=v-u*f,e[8]=x*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+x,e[10]=u-v*f}else if(t.order==="XZY"){let u=a*l,d=a*c,x=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=a*h,e[9]=d*f-x,e[2]=x*f-d,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($d,t,tf)}lookAt(t,e,n){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Mi.crossVectors(n,_n),Mi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Mi.crossVectors(n,_n)),Mi.normalize(),Or.crossVectors(_n,Mi),s[0]=Mi.x,s[4]=Or.x,s[8]=_n.x,s[1]=Mi.y,s[5]=Or.y,s[9]=_n.y,s[2]=Mi.z,s[6]=Or.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],x=n[2],v=n[6],m=n[10],g=n[14],M=n[3],T=n[7],E=n[11],A=n[15],b=s[0],p=s[4],w=s[8],L=s[12],C=s[1],B=s[5],q=s[9],F=s[13],Z=s[2],Q=s[6],ct=s[10],J=s[14],ht=s[3],it=s[7],ot=s[11],k=s[15];return r[0]=a*b+o*C+l*Z+c*ht,r[4]=a*p+o*B+l*Q+c*it,r[8]=a*w+o*q+l*ct+c*ot,r[12]=a*L+o*F+l*J+c*k,r[1]=h*b+f*C+u*Z+d*ht,r[5]=h*p+f*B+u*Q+d*it,r[9]=h*w+f*q+u*ct+d*ot,r[13]=h*L+f*F+u*J+d*k,r[2]=x*b+v*C+m*Z+g*ht,r[6]=x*p+v*B+m*Q+g*it,r[10]=x*w+v*q+m*ct+g*ot,r[14]=x*L+v*F+m*J+g*k,r[3]=M*b+T*C+E*Z+A*ht,r[7]=M*p+T*B+E*Q+A*it,r[11]=M*w+T*q+E*ct+A*ot,r[15]=M*L+T*F+E*J+A*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],x=t[3],v=t[7],m=t[11],g=t[15],M=l*d-c*u,T=o*d-c*f,E=o*u-l*f,A=a*d-c*h,b=a*u-l*h,p=a*f-o*h;return e*(v*M-m*T+g*E)-n*(x*M-m*A+g*b)+s*(x*T-v*A+g*p)-r*(x*E-v*b+m*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],x=t[12],v=t[13],m=t[14],g=t[15],M=e*o-n*a,T=e*l-s*a,E=e*c-r*a,A=n*l-s*o,b=n*c-r*o,p=s*c-r*l,w=h*v-f*x,L=h*m-u*x,C=h*g-d*x,B=f*m-u*v,q=f*g-d*v,F=u*g-d*m,Z=M*F-T*q+E*B+A*C-b*L+p*w;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/Z;return t[0]=(o*F-l*q+c*B)*Q,t[1]=(s*q-n*F-r*B)*Q,t[2]=(v*p-m*b+g*A)*Q,t[3]=(u*b-f*p-d*A)*Q,t[4]=(l*C-a*F-c*L)*Q,t[5]=(e*F-s*C+r*L)*Q,t[6]=(m*E-x*p-g*T)*Q,t[7]=(h*p-u*E+d*T)*Q,t[8]=(a*q-o*C+c*w)*Q,t[9]=(n*C-e*q-r*w)*Q,t[10]=(x*b-v*E+g*M)*Q,t[11]=(f*E-h*b-d*M)*Q,t[12]=(o*L-a*B-l*w)*Q,t[13]=(e*B-n*L+s*w)*Q,t[14]=(v*T-x*A-m*M)*Q,t[15]=(h*A-f*T+u*M)*Q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,x=r*f,v=a*h,m=a*f,g=o*f,M=l*c,T=l*h,E=l*f,A=n.x,b=n.y,p=n.z;return s[0]=(1-(v+g))*A,s[1]=(d+E)*A,s[2]=(x-T)*A,s[3]=0,s[4]=(d-E)*b,s[5]=(1-(u+g))*b,s[6]=(m+M)*b,s[7]=0,s[8]=(x+T)*p,s[9]=(m-M)*p,s[10]=(1-(u+v))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=es.set(s[0],s[1],s[2]).length(),o=es.set(s[4],s[5],s[6]).length(),l=es.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Nn.copy(this);let c=1/a,h=1/o,f=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=f,Nn.elements[9]*=f,Nn.elements[10]*=f,e.setFromRotationMatrix(Nn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Cn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),x,v;if(l)x=r/(a-r),v=a*r/(a-r);else if(o===Cn)x=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===gs)x=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Cn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),x,v;if(l)x=1/(a-r),v=a/(a-r);else if(o===Cn)x=-2/(a-r),v=-(a+r)/(a-r);else if(o===gs)x=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},es=new Y,Nn=new de,$d=new Y(0,0,0),tf=new Y(1,1,1),Mi=new Y,Or=new Y,_n=new Y,eh=new de,nh=new Mn,In=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return eh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(eh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nh.setFromEuler(this),this.setFromQuaternion(nh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var js=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ef=0,ih=new Y,ns=new Mn,oi=new de,Br=new Y,zs=new Y,nf=new Y,sf=new Mn,sh=new Y(1,0,0),rh=new Y(0,1,0),ah=new Y(0,0,1),oh={type:"added"},rf={type:"removed"},is={type:"childadded",child:null},ul={type:"childremoved",child:null},dl=!0,fl=!0,tn=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new In,n=new Mn,s=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Qt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=dl,this.matrixWorldAutoUpdate=fl,this.matrixWorldNeedsUpdate=!1,this.layers=new js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.multiply(ns),this}rotateOnWorldAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.premultiply(ns),this}rotateX(t){return this.rotateOnAxis(sh,t)}rotateY(t){return this.rotateOnAxis(rh,t)}rotateZ(t){return this.rotateOnAxis(ah,t)}translateOnAxis(t,e){return ih.copy(t).applyQuaternion(this.quaternion),this.position.add(ih.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sh,t)}translateY(t){return this.translateOnAxis(rh,t)}translateZ(t){return this.translateOnAxis(ah,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Br.copy(t):Br.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(zs,Br,this.up):oi.lookAt(Br,zs,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),ns.setFromRotationMatrix(oi),this.quaternion.premultiply(ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(oh),is.child=t,this.dispatchEvent(is),is.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rf),ul.child=t,this.dispatchEvent(ul),ul.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(oh),is.child=t,this.dispatchEvent(is),is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,nf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,sf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),dl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),dl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fl=t}};tn.DEFAULT_UP=new Y(0,1,0);var oe=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},af={type:"move"},vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,x=.005;c.inputState.pinching&&u>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(af)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Oi={h:0,s:0,l:0};function pl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=Yd(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=pl(a,r,t+1/3),this.g=pl(a,r,t),this.b=pl(a,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=De){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){let n=pu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return re.workingToColorSpace($e.copy(this),t),Math.round(ae($e.r*255,0,255))*65536+Math.round(ae($e.g*255,0,255))*256+Math.round(ae($e.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace($e.copy(this),e);let n=$e.r,s=$e.g,r=$e.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=De){re.workingToColorSpace($e.copy(this),t);let e=$e.r,n=$e.g,s=$e.b;return t!==De?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(Oi),Un.s===0&&(Un.h=Oi.h),Oi.s===0&&(Oi.h=Un.h);let n=al(Un.h,Oi.h,e),s=al(Un.s,Oi.s,e),r=al(Un.l,Oi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new Yt;Yt.NAMES=pu;var ys=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Yt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Qs=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fn=new Y,li=new Y,ml=new Y,ci=new Y,ss=new Y,rs=new Y,lh=new Y,gl=new Y,xl=new Y,_l=new Y,vl=new we,yl=new we,Ml=new we,$s=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fn.subVectors(t,e),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fn.subVectors(s,e),li.subVectors(n,e),ml.subVectors(t,e);let a=Fn.dot(Fn),o=Fn.dot(li),l=Fn.dot(ml),c=li.dot(li),h=li.dot(ml),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,x=(a*h-o*l)*u;return r.set(1-d-x,x,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(a,ci.y),l.addScaledVector(o,ci.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return vl.setScalar(0),yl.setScalar(0),Ml.setScalar(0),vl.fromBufferAttribute(t,e),yl.fromBufferAttribute(t,n),Ml.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(vl,r.x),a.addScaledVector(yl,r.y),a.addScaledVector(Ml,r.z),a}static isFrontFacing(t,e,n,s){return Fn.subVectors(n,e),li.subVectors(t,e),Fn.cross(li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Fn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ss.subVectors(s,n),rs.subVectors(r,n),gl.subVectors(t,n);let l=ss.dot(gl),c=rs.dot(gl);if(l<=0&&c<=0)return e.copy(n);xl.subVectors(t,s);let h=ss.dot(xl),f=rs.dot(xl);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ss,a);_l.subVectors(t,r);let d=ss.dot(_l),x=rs.dot(_l);if(x>=0&&d<=x)return e.copy(r);let v=d*c-l*x;if(v<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(rs,o);let m=h*x-d*f;if(m<=0&&f-h>=0&&d-x>=0)return lh.subVectors(r,s),o=(f-h)/(f-h+(d-x)),e.copy(s).addScaledVector(lh,o);let g=1/(m+v+u);return a=v*g,o=u*g,e.copy(n).addScaledVector(ss,a).addScaledVector(rs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qn=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zr.copy(n.boundingBox)),zr.applyMatrix4(t.matrixWorld),this.union(zr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ks),kr.subVectors(this.max,ks),as.subVectors(t.a,ks),os.subVectors(t.b,ks),ls.subVectors(t.c,ks),!Sl(of,as,os,ls,kr)))return!1;Si.subVectors(os,as),bi.subVectors(ls,os),Bi.subVectors(as,ls);let e=[0,-Si.z,Si.y,0,-bi.z,bi.y,0,-Bi.z,Bi.y,Si.z,0,-Si.x,bi.z,0,-bi.x,Bi.z,0,-Bi.x,-Si.y,Si.x,0,-bi.y,bi.x,0,-Bi.y,Bi.x,0];return Sl(e,as,os,ls,kr)?(Gr.crossVectors(Si,bi),e=[Gr.x,Gr.y,Gr.z],Sl(e,as,os,ls,kr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],On=new Y,zr=new Qn,as=new Y,os=new Y,ls=new Y,Si=new Y,bi=new Y,Bi=new Y,ks=new Y,kr=new Y,Gr=new Y,zi=new Y,of=[1,0,0,0,1,0,0,0,1];function Sl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){zi.fromArray(i,r);let o=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),l=t.dot(zi),c=e.dot(zi),h=n.dot(zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Oe=new Y,Hr=new te,lf=0,gn=class extends jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cu,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=t!==void 0?hc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Hr.fromBufferAttribute(this,e),Hr.applyMatrix3(t),this.setXY(e,Hr.x,Hr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Zd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Jd(t,this.array)}};var tr=class extends gn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var er=class extends gn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var be=class extends gn{constructor(t,e,n){super(new Float32Array(t),e,n)}},cf=new Qn,Gs=new Y,bl=new Y,$n=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):cf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gs.subVectors(t,this.center);let e=Gs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gs.copy(t.center).add(bl)),this.expandByPoint(Gs.copy(t.center).sub(bl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hf=0,Rn=new de,El=new tn,cs=new Y,vn=new Qn,Hs=new Qn,qn=new Y,Vr=new Y,Wr=new Y,ke=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wd(t)?er:tr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,n){return Rn.makeTranslation(t,e,n),this.applyMatrix4(Rn),this}scale(t,e,n){return Rn.makeScale(t,e,n),this.applyMatrix4(Rn),this}lookAt(t){return El.lookAt(t),El.updateMatrix(),this.applyMatrix4(El.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new be(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vr.addVectors(this.boundingBox.min,vn.min),Wr.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Vr),this.boundingBox.expandByPoint(Wr)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Hs.setFromBufferAttribute(o),this.morphTargetsRelative?(Vr.addVectors(vn.min,Hs.min),Wr.addVectors(vn.max,Hs.max),vn.expandByPoint(Vr),vn.expandByPoint(Wr)):(vn.expandByPoint(Hs.min),vn.expandByPoint(Hs.max))}vn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)qn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qn.fromBufferAttribute(o,c),l&&(cs.fromBufferAttribute(t,c),qn.add(cs)),s=Math.max(s,n.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new Y,l[L]=new Y;let h=new Y,f=new Y,u=new Y,d=new te,x=new te,v=new te,m=new Y,g=new Y;function M(L,C,B){c[L]=c[C]=c[B]=1,h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,C),u.fromBufferAttribute(n,B),d.fromBufferAttribute(r,L),x.fromBufferAttribute(r,C),v.fromBufferAttribute(r,B),f.sub(h),u.sub(h),x.sub(d),v.sub(d);let q=1/(x.x*v.y-v.x*x.y);isFinite(q)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(u,-x.y).multiplyScalar(q),g.copy(u).multiplyScalar(x.x).addScaledVector(f,-v.x).multiplyScalar(q),o[L].add(m),o[C].add(m),o[B].add(m),l[L].add(g),l[C].add(g),l[B].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let L=0,C=T.length;L<C;++L){let B=T[L],q=B.start,F=B.count;for(let Z=q,Q=Math.min(t.count,q+F);Z<Q;Z+=3)M(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let E=new Y,A=new Y,b=new Y,p=new Y;function w(L){b.fromBufferAttribute(s,L),p.copy(b);let C=o[L];E.copy(C),E.sub(b.multiplyScalar(b.dot(C))).normalize(),E.lengthSq()===0&&(Math.abs(p.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(p,E).normalize()),A.crossVectors(p,C);let q=A.dot(l[L])<0?-1:1;a.setXYZW(L,E.x,E.y,E.z,q)}for(let L=0,C=n.count;L<C;++L)c[L]&&w(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new gn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new Y,r=new Y,a=new Y,o=new Y,l=new Y,c=new Y,h=new Y,f=new Y;if(t)for(let u=0,d=t.count;u<d;u+=3){let x=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qn.fromBufferAttribute(t,e),qn.normalize(),t.setXYZ(e,qn.x,qn.y,qn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,x=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let g=0;g<h;g++)u[x++]=c[d++]}return new gn(u,h,f)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wl=new Y,uf=new Y,df=new Qt,yn=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=wl.subVectors(n,e).cross(uf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(wl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||df.getNormalMatrix(t),s=this.coplanarPoint(wl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ff=0,Bn=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=Tr(),this.name="",this.type="Material",this.blending=As,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hl,this.blendDst=Vl,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pa,this.stencilZFail=pa,this.stencilZPass=pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new te().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new te().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ui=new Y,Tl=new Y,Xr=new Y,qr=new Y,Ms=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Tl.copy(t).add(e).multiplyScalar(.5),Xr.copy(e).sub(t).normalize(),qr.copy(this.origin).sub(Tl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Xr),o=qr.dot(this.direction),l=-qr.dot(Xr),c=qr.lengthSq(),h=Math.abs(1-a*a),f,u,d,x;if(h>0)if(f=a*l-o,u=a*o-l,x=r*h,f>=0)if(u>=-x)if(u<=x){let v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-x?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=x?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Tl).addScaledVector(Xr,u),d}intersectSphere(t,e){if(t.radius<0)return null;ui.subVectors(t.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,x=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,M=n.y-a.y,T=n.z-a.z,E=Math.abs(l),A=Math.abs(c),b=Math.abs(h),p,w,L,C,B,q,F,Z,Q,ct,J,ht;if(E>=A&&E>=b?(L=l,q=f,Q=x,ht=g,l>=0?(p=c,w=h,C=u,B=d,F=v,Z=m,ct=M,J=T):(p=h,w=c,C=d,B=u,F=m,Z=v,ct=T,J=M)):A>=b?(L=c,q=u,Q=v,ht=M,c>=0?(p=h,w=l,C=d,B=f,F=m,Z=x,ct=T,J=g):(p=l,w=h,C=f,B=d,F=x,Z=m,ct=g,J=T)):(L=h,q=d,Q=m,ht=T,h>=0?(p=l,w=c,C=f,B=u,F=x,Z=v,ct=g,J=M):(p=c,w=l,C=u,B=f,F=v,Z=x,ct=M,J=g)),L===0)return null;let it=p/L,ot=w/L,k=1/L,R=C-it*q,D=B-ot*q,P=F-it*Q,H=Z-ot*Q,at=ct-it*ht,xt=J-ot*ht,lt=at*H-xt*P,_t=R*xt-D*at,bt=P*D-H*R;if(s){if(lt<0||_t<0||bt<0)return null}else if((lt<0||_t<0||bt<0)&&(lt>0||_t>0||bt>0))return null;let vt=lt+_t+bt;if(vt===0)return null;let Gt=k*(lt*q+_t*Q+bt*ht);return(vt>0?Gt<0:Gt>0)?null:this.at(Gt/vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pn=class extends Bn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ch=new de,ki=new Ms,Yr=new $n,hh=new Y,Zr=new Y,Jr=new Y,Kr=new Y,uh=new Y,dh=new Y,fh=new Y,jr=new te,Qr=new te,$r=new te,Al=new we,ta=new we,ph=new Y,ea=new Y,_e=class extends tn{constructor(t=new ke,e=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ta.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Al.fromBufferAttribute(a[c],e),o?ta.addScaledVector(Al,f):ta.addScaledVector(Al.sub(n),f))}n.add(ta)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(r),ki.copy(t.ray).recast(t.near),!(Yr.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Yr,hh)===null||ki.origin.distanceToSquared(hh)>(t.far-t.near)**2))&&(ch.copy(r).invert(),ki.copy(t.ray).applyMatrix4(ch),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=u.length;x<v;x++){let m=u[x],g=a[m.materialIndex],M=Math.max(m.start,d.start),T=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let E=M,A=T;E<A;E+=3){let b=o.getX(E),p=o.getX(E+1),w=o.getX(E+2);s=na(this,g,t,n,c,h,f,b,p,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=x,g=v;m<g;m+=3){let M=o.getX(m),T=o.getX(m+1),E=o.getX(m+2);s=na(this,a,t,n,c,h,f,M,T,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=u.length;x<v;x++){let m=u[x],g=a[m.materialIndex],M=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let E=M,A=T;E<A;E+=3){let b=E,p=E+1,w=E+2;s=na(this,g,t,n,c,h,f,b,p,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=x,g=v;m<g;m+=3){let M=m,T=m+1,E=m+2;s=na(this,a,t,n,c,h,f,M,T,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function pf(i,t,e,n,s,r,a,o){let l;if(t.side===dn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ii,o),l===null)return null;ea.copy(o),ea.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ea);return c<e.near||c>e.far?null:{distance:c,point:ea.clone(),object:i}}function na(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Zr),i.getVertexAttribute("position",l,Jr),i.getVertexAttribute("position",c,Kr);let h=pf(i,t,e,n,Zr,Jr,Kr,ph);if(h){let f=new Y;$s.getBarycoord(ph,Zr,Jr,Kr,f),s&&(i.getVertexAttribute("uv",o,jr),i.getVertexAttribute("uv",l,Qr),i.getVertexAttribute("uv",c,$r),h.uv=new te().addScaledVector(jr,f.x).addScaledVector(Qr,f.y).addScaledVector($r,f.z)),r&&(i.getVertexAttribute("uv1",o,jr),i.getVertexAttribute("uv1",l,Qr),i.getVertexAttribute("uv1",c,$r),h.uv1=new te().addScaledVector(jr,f.x).addScaledVector(Qr,f.y).addScaledVector($r,f.z)),a&&(i.getVertexAttribute("normal",o,uh),i.getVertexAttribute("normal",l,dh),i.getVertexAttribute("normal",c,fh),h.normal=new Y().addScaledVector(uh,f.x).addScaledVector(dh,f.y).addScaledVector(fh,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new Y,materialIndex:0};$s.getNormal(Zr,Jr,Kr,u.normal),h.face=u,h.barycoord=f}return h}var nr=class extends Be{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ie,h=Ie,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ir=class extends gn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},hs=new de,mh=new de,ia=[],gh=new Qn,mf=new de,Vs=new _e,Ws=new $n,sr=class extends _e{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ir(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,mf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hs),gh.copy(t.boundingBox).applyMatrix4(hs),this.boundingBox.union(gh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $n),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hs),Ws.copy(t.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(Ws)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(n),t.ray.intersectsSphere(Ws)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hs),mh.multiplyMatrices(n,hs),Vs.matrixWorld=mh,Vs.raycast(t,ia);for(let a=0,o=ia.length;a<o;a++){let l=ia[a];l.instanceId=r,l.object=this,e.push(l)}ia.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new nr(new Float32Array(s*this.count),s,this.count,$a,En));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gi=new $n,gf=new te(.5,.5),sa=new Y,wi=class{constructor(t=new yn,e=new yn,n=new yn,s=new yn,r=new yn,a=new yn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Cn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],x=r[8],v=r[9],m=r[10],g=r[11],M=r[12],T=r[13],E=r[14],A=r[15];if(s[0].setComponents(c-a,d-h,g-x,A-M).normalize(),s[1].setComponents(c+a,d+h,g+x,A+M).normalize(),s[2].setComponents(c+o,d+f,g+v,A+T).normalize(),s[3].setComponents(c-o,d-f,g-v,A-T).normalize(),n)s[4].setComponents(l,u,m,E).normalize(),s[5].setComponents(c-l,d-u,g-m,A-E).normalize();else if(s[4].setComponents(c-l,d-u,g-m,A-E).normalize(),e===Cn)s[5].setComponents(c+l,d+u,g+m,A+E).normalize();else if(e===gs)s[5].setComponents(l,u,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){Gi.center.set(0,0,0);let e=gf.distanceTo(t.center);return Gi.radius=.7071067811865476+e,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(sa.x=s.normal.x>0?t.max.x:t.min.x,sa.y=s.normal.y>0?t.max.y:t.min.y,sa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xh=new de,Ca=class i{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];xh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new wi),n[s].setFromProjectionMatrix(xh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new wi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ss=class extends Bn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ia=new Y,Pa=new Y,_h=new de,Xs=new Ms,ra=new $n,Rl=new Y,vh=new Y,La=class extends tn{constructor(t=new ke,e=new Ss){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ia.fromBufferAttribute(e,s-1),Pa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ia.distanceTo(Pa);t.setAttribute("lineDistance",new be(n,1))}else qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(s),ra.radius+=r,t.ray.intersectsSphere(ra)===!1)return;_h.copy(s).invert(),Xs.copy(t.ray).applyMatrix4(_h);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let v=d,m=x-1;v<m;v+=c){let g=h.getX(v),M=h.getX(v+1),T=aa(this,t,Xs,l,g,M,v);T&&e.push(T)}if(this.isLineLoop){let v=h.getX(x-1),m=h.getX(d),g=aa(this,t,Xs,l,v,m,x-1);g&&e.push(g)}}else{let d=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let v=d,m=x-1;v<m;v+=c){let g=aa(this,t,Xs,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=aa(this,t,Xs,l,x-1,d,x-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function aa(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Ia.fromBufferAttribute(o,s),Pa.fromBufferAttribute(o,r),e.distanceSqToSegment(Ia,Pa,Rl,vh)>n)return;Rl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Rl);if(!(c<t.near||c>t.far))return{distance:c,point:vh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var yh=new Y,Mh=new Y,rr=class extends La{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)yh.fromBufferAttribute(e,s),Mh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+yh.distanceTo(Mh);t.setAttribute("lineDistance",new be(n,1))}else qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var bs=class extends Bn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Sh=new de,Nl=new Ms,oa=new $n,la=new Y,ar=class extends tn{constructor(t=new ke,e=new bs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(s),oa.radius+=r,t.ray.intersectsSphere(oa)===!1)return;Sh.copy(s).invert(),Nl.copy(t.ray).applyMatrix4(Sh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let x=u,v=d;x<v;x++){let m=c.getX(x);la.fromBufferAttribute(f,m),bh(la,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let x=u,v=d;x<v;x++)la.fromBufferAttribute(f,x),bh(la,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function bh(i,t,e,n,s,r,a){let o=Nl.distanceSqToPoint(i);if(o<e){let l=new Y;Nl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var or=class extends Be{constructor(t=[],e=mi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ti=class extends Be{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fi=class extends Be{constructor(t,e,n=kn,s,r,a,o=Ie,l=Ie,c,h=Kn,f=1){if(h!==Kn&&h!==ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _s(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},lr=class extends fi{constructor(t,e=kn,n=mi,s,r,a=Ie,o=Ie,l,c=Kn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},cr=class extends Be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Es=class i extends ke{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(f,2));function x(v,m,g,M,T,E,A,b,p,w,L){let C=E/p,B=A/w,q=E/2,F=A/2,Z=b/2,Q=p+1,ct=w+1,J=0,ht=0,it=new Y;for(let ot=0;ot<ct;ot++){let k=ot*B-F;for(let R=0;R<Q;R++){let D=R*C-q;it[v]=D*M,it[m]=k*T,it[g]=Z,c.push(it.x,it.y,it.z),it[v]=0,it[m]=0,it[g]=b>0?1:-1,h.push(it.x,it.y,it.z),f.push(R/p),f.push(1-ot/w),J+=1}}for(let ot=0;ot<w;ot++)for(let k=0;k<p;k++){let R=u+k+Q*ot,D=u+k+Q*(ot+1),P=u+(k+1)+Q*(ot+1),H=u+(k+1)+Q*ot;l.push(R,D,H),l.push(D,P,H),ht+=6}o.addGroup(d,ht,L),d+=ht,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ge=class i extends ke{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],x=0,v=[],m=n/2,g=0;M(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new be(f,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(d,2));function M(){let E=new Y,A=new Y,b=0,p=(e-t)/n;for(let w=0;w<=r;w++){let L=[],C=w/r,B=C*(e-t)+t;for(let q=0;q<=s;q++){let F=q/s,Z=F*l+o,Q=Math.sin(Z),ct=Math.cos(Z);A.x=B*Q,A.y=-C*n+m,A.z=B*ct,f.push(A.x,A.y,A.z),E.set(Q,p,ct).normalize(),u.push(E.x,E.y,E.z),d.push(F,1-C),L.push(x++)}v.push(L)}for(let w=0;w<s;w++)for(let L=0;L<r;L++){let C=v[L][w],B=v[L+1][w],q=v[L+1][w+1],F=v[L][w+1];(t>0||L!==0)&&(h.push(C,B,F),b+=3),(e>0||L!==r-1)&&(h.push(B,q,F),b+=3)}c.addGroup(g,b,0),g+=b}function T(E){let A=x,b=new te,p=new Y,w=0,L=E===!0?t:e,C=E===!0?1:-1;for(let q=1;q<=s;q++)f.push(0,m*C,0),u.push(0,C,0),d.push(.5,.5),x++;let B=x;for(let q=0;q<=s;q++){let Z=q/s*l+o,Q=Math.cos(Z),ct=Math.sin(Z);p.x=L*ct,p.y=m*C,p.z=L*Q,f.push(p.x,p.y,p.z),u.push(0,C,0),b.x=Q*.5+.5,b.y=ct*.5*C+.5,d.push(b.x,b.y),x++}for(let q=0;q<s;q++){let F=A+q,Z=B+q;E===!0?h.push(Z,Z+1,F):h.push(Z+1,Z,F),w+=3}c.addGroup(g,w,E===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Da=class i extends ke{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new be(r,3)),this.setAttribute("normal",new be(r.slice(),3)),this.setAttribute("uv",new be(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let T=new Y,E=new Y,A=new Y;for(let b=0;b<e.length;b+=3)d(e[b+0],T),d(e[b+1],E),d(e[b+2],A),l(T,E,A,M)}function l(M,T,E,A){let b=A+1,p=[];for(let w=0;w<=b;w++){p[w]=[];let L=M.clone().lerp(E,w/b),C=T.clone().lerp(E,w/b),B=b-w;for(let q=0;q<=B;q++)q===0&&w===b?p[w][q]=L:p[w][q]=L.clone().lerp(C,q/B)}for(let w=0;w<b;w++)for(let L=0;L<2*(b-w)-1;L++){let C=Math.floor(L/2);L%2===0?(u(p[w][C+1]),u(p[w+1][C]),u(p[w][C])):(u(p[w][C+1]),u(p[w+1][C+1]),u(p[w+1][C]))}}function c(M){let T=new Y;for(let E=0;E<r.length;E+=3)T.x=r[E+0],T.y=r[E+1],T.z=r[E+2],T.normalize().multiplyScalar(M),r[E+0]=T.x,r[E+1]=T.y,r[E+2]=T.z}function h(){let M=new Y;for(let T=0;T<r.length;T+=3){M.x=r[T+0],M.y=r[T+1],M.z=r[T+2];let E=m(M)/2/Math.PI+.5,A=g(M)/Math.PI+.5;a.push(E,1-A)}x(),f()}function f(){for(let M=0;M<a.length;M+=6){let T=a[M+0],E=a[M+2],A=a[M+4],b=Math.max(T,E,A),p=Math.min(T,E,A);b>.9&&p<.1&&(T<.2&&(a[M+0]+=1),E<.2&&(a[M+2]+=1),A<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function d(M,T){let E=M*3;T.x=t[E+0],T.y=t[E+1],T.z=t[E+2]}function x(){let M=new Y,T=new Y,E=new Y,A=new Y,b=new te,p=new te,w=new te;for(let L=0,C=0;L<r.length;L+=9,C+=6){M.set(r[L+0],r[L+1],r[L+2]),T.set(r[L+3],r[L+4],r[L+5]),E.set(r[L+6],r[L+7],r[L+8]),b.set(a[C+0],a[C+1]),p.set(a[C+2],a[C+3]),w.set(a[C+4],a[C+5]),A.copy(M).add(T).add(E).divideScalar(3);let B=m(A);v(b,C+0,M,B),v(p,C+2,T,B),v(w,C+4,E,B)}}function v(M,T,E,A){A<0&&M.x===1&&(a[T]=M.x-1),E.x===0&&E.z===0&&(a[T]=A/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var pi=class i extends Da{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var en=class i extends ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],x=[],v=[],m=[];for(let g=0;g<h;g++){let M=g*u-a;for(let T=0;T<c;T++){let E=T*f-r;x.push(E,-M,0),v.push(0,0,1),m.push(T/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){let T=M+c*g,E=M+c*(g+1),A=M+1+c*(g+1),b=M+1+c*g;d.push(T,E,b),d.push(E,A,b)}this.setIndex(d),this.setAttribute("position",new be(x,3)),this.setAttribute("normal",new be(v,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var hr=class extends Bn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Yt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Yi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Eh(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Eh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let n=Yi(i[e]);for(let s in n)t[s]=n[s]}return t}function Eh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var mu={clone:Yi,merge:nn},_f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ti=class extends Bn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_f,this.fragmentShader=vf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yi(t.uniforms),this.uniformsGroups=xf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[n].value=new te().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new we().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new de().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Na=class extends ti{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zn=class extends Bn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ua=class extends Bn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fa=class extends Bn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function us(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ca(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ai=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oa=class extends Ai{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pl,endingEnd:Pl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ll:r=t,o=2*e-n;break;case Dl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ll:a=t,l=2*n-e;break;case Dl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,x=(n-e)/(s-e),v=x*x,m=v*x,g=-u*m+2*u*v-u*x,M=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*x+1,T=(-1-d)*m+(1.5+d)*v+.5*x,E=d*m-d*v;for(let A=0;A!==o;++A)r[A]=g*a[h+A]+M*a[c+A]+T*a[l+A]+E*a[f+A];return r}},Ba=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},za=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ka=class extends Ai{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let x=(n-e)/(s-e),v=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*x;return r}let u=o*2,d=t-1;for(let x=0;x!==o;++x){let v=a[c+x],m=a[l+x],g=d*u+x*2,M=f[g],T=f[g+1],E=t*u+x*2,A=h[E],b=h[E+1],p=Mf(n,e,M,A,s);r[x]=gu(p,v,T,b,m)}return r}};function gu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function yf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Mf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=gu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=yf(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=us(e,this.TimeBufferType),this.values=us(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:us(t.times,Array),values:us(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ca(t.settings)&&(n.settings={inTangents:us(t.settings.inTangents,Array),outTangents:us(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ka(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case qs:e=this.InterpolantFactoryMethodDiscrete;break;case Ea:e=this.InterpolantFactoryMethodLinear;break;case fa:e=this.InterpolantFactoryMethodSmooth;break;case Il:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qs;case this.InterpolantFactoryMethodLinear:return Ea;case this.InterpolantFactoryMethodSmooth:return fa;case this.InterpolantFactoryMethodBezier:return Il}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ca(this.settings)&&(wh(this.settings.inTangents,t),wh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ca(this.settings)&&(Th(this.settings.inTangents,t),Th(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&qd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let x=0;x!==n;++x){let v=e[f+x];if(v!==e[u+x]||v!==e[d+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ca(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Th(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=Ea;var Ri=class extends bn{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=qs;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}};Ga.prototype.ValueTypeName="color";var Ha=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}};Ha.prototype.ValueTypeName="number";var Va=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Mn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ur=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Va(this.times,this.values,this.getValueSize(),t)}};ur.prototype.ValueTypeName="quaternion";ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends bn{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=qs;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}};Wa.prototype.ValueTypeName="vector";var Xa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],x=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xu=new Xa,qa=class{constructor(t){this.manager=t!==void 0?t:xu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};qa.DEFAULT_MATERIAL_NAME="__DEFAULT";var dr=class extends tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},fr=class extends dr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Cl=new de,Ah=new Y,Rh=new Y,Ya=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wi,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ah.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ah),Rh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Cl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Cl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===gs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Cl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ha=new Y,ua=new Mn,Yn=new Y,pr=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ha,ua,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,Yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ha,ua,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,Yn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ei=new Y,Ch=new te,Ih=new te,hn=class extends pr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(rl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wa*2*Math.atan(Math.tan(rl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,Ch,Ih),e.subVectors(Ih,Ch)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(rl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var mr=class extends pr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ul=class extends Ya{constructor(){super(new mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gr=class extends dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Ul}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ds=-90,fs=1,ws=class extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(ds,fs,t,e);s.layers=this.layers,this.add(s);let r=new hn(ds,fs,t,e);r.layers=this.layers,this.add(r);let a=new hn(ds,fs,t,e);a.layers=this.layers,this.add(a);let o=new hn(ds,fs,t,e);o.layers=this.layers,this.add(o);let l=new hn(ds,fs,t,e);l.layers=this.layers,this.add(l);let c=new hn(ds,fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Za=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var dc="\\[\\]\\.:\\/",Sf=new RegExp("["+dc+"]","g"),fc="[^"+dc+"]",bf="[^"+dc.replace("\\.","")+"]",Ef=/((?:WC+[\/:])*)/.source.replace("WC",fc),wf=/(WCOD+)?/.source.replace("WCOD",bf),Tf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fc),Af=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fc),Rf=new RegExp("^"+Ef+wf+Tf+Af+"$"),Cf=["material","materials","bones","map"],da=["__proto__","constructor","prototype"],Fl=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sf,"")}static parseTrackName(t){let e=Rf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Cf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(da.includes(n)||da.includes(e.objectIndex)||da.includes(s)||da.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Fl;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qx=new Float32Array(1);var Ol=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function pc(i,t,e,n){let s=If(n);switch(e){case ic:return i*t;case $a:return i*t/s.components*s.byteLength;case to:return i*t/s.components*s.byteLength;case Li:return i*t*2/s.components*s.byteLength;case eo:return i*t*2/s.components*s.byteLength;case sc:return i*t*3/s.components*s.byteLength;case Hn:return i*t*4/s.components*s.byteLength;case no:return i*t*4/s.components*s.byteLength;case yr:case Mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sr:case br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case so:case ao:return Math.max(i,16)*Math.max(t,8)/4;case io:case ro:return Math.max(i,8)*Math.max(t,8)/2;case oo:case lo:case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case co:case Er:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case go:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case vo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case yo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case bo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case To:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ao:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ro:case Co:case Io:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Po:case Lo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wr:case Do:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function If(i){switch(i){case xn:case $l:return{byteLength:1,components:1};case Rs:case tc:case Gn:return{byteLength:2,components:1};case ja:case Qa:return{byteLength:2,components:4};case kn:case Ka:case En:return{byteLength:4,components:1};case ec:case nc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Lf(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let x=1;x<u.length;x++){let v=u[d],m=u[x];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,u[d]=m)}u.length=d+1;for(let x=0,v=u.length;x<v;x++){let m=u[x];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nf=`#ifdef USE_ALPHAHASH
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
#endif`,Uf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ff=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Of=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gf=`#ifdef USE_BATCHING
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
#endif`,Hf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qf=`#ifdef USE_IRIDESCENCE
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
#endif`,Yf=`#ifdef USE_BUMPMAP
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
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,np=`#define PI 3.141592653589793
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
} // validated`,ip=`vec3 transformedNormal = objectNormal;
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
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",cp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hp=`#ifdef USE_ENVMAP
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
#endif`,up=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dp=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_p=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ep=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cp=`PhysicalMaterial material;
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
#endif`,Ip=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Pp=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Np=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hp=`#if defined( USE_POINTS_UV )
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
#endif`,Vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Yp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zp=`#ifdef USE_MORPHTARGETS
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
#endif`,Jp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,em=`#ifdef USE_NORMALMAP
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
#endif`,nm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,im=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,om=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xm=`float getShadowMask() {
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
}`,_m=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mm=`#ifdef USE_SKINNING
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
#endif`,Sm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,Am=`#ifdef USE_TRANSMISSION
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dm=`uniform sampler2D t2D;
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Um=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Om=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bm=`#include <common>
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
}`,zm=`#if DEPTH_PACKING == 3200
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
}`,km=`#define DISTANCE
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
}`,Gm=`#define DISTANCE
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`uniform float scale;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,qm=`#include <common>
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Zm=`#define LAMBERT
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
}`,Jm=`#define LAMBERT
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
}`,Km=`#define MATCAP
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
}`,jm=`#define MATCAP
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
}`,Qm=`#define NORMAL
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
}`,$m=`#define NORMAL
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
}`,t0=`#define PHONG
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
}`,e0=`#define PHONG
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
}`,n0=`#define STANDARD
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
}`,i0=`#define STANDARD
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
}`,s0=`#define TOON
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
}`,r0=`#define TOON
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
}`,a0=`uniform float size;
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
}`,o0=`uniform vec3 diffuse;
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
}`,l0=`#include <common>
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
}`,c0=`uniform vec3 color;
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
}`,h0=`uniform float rotation;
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
}`,u0=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:Df,alphahash_pars_fragment:Nf,alphamap_fragment:Uf,alphamap_pars_fragment:Ff,alphatest_fragment:Of,alphatest_pars_fragment:Bf,aomap_fragment:zf,aomap_pars_fragment:kf,batching_pars_vertex:Gf,batching_vertex:Hf,begin_vertex:Vf,beginnormal_vertex:Wf,bsdfs:Xf,iridescence_fragment:qf,bumpmap_pars_fragment:Yf,clipping_planes_fragment:Zf,clipping_planes_pars_fragment:Jf,clipping_planes_pars_vertex:Kf,clipping_planes_vertex:jf,color_fragment:Qf,color_pars_fragment:$f,color_pars_vertex:tp,color_vertex:ep,common:np,defaultnormal_vertex:ip,displacementmap_pars_vertex:sp,displacementmap_vertex:rp,emissivemap_fragment:ap,emissivemap_pars_fragment:op,colorspace_fragment:lp,colorspace_pars_fragment:cp,envmap_fragment:hp,envmap_common_pars_fragment:up,envmap_pars_fragment:dp,envmap_pars_vertex:fp,envmap_physical_pars_fragment:Ep,envmap_vertex:pp,fog_vertex:mp,fog_pars_vertex:gp,fog_fragment:xp,fog_pars_fragment:_p,gradientmap_pars_fragment:vp,lightmap_pars_fragment:yp,lights_lambert_fragment:Mp,lights_lambert_pars_fragment:Sp,lights_pars_begin:bp,lights_toon_fragment:wp,lights_toon_pars_fragment:Tp,lights_phong_fragment:Ap,lights_phong_pars_fragment:Rp,lights_physical_fragment:Cp,lights_physical_pars_fragment:Ip,lights_fragment_begin:Pp,lights_fragment_maps:Lp,lights_fragment_end:Dp,lightprobes_pars_fragment:Np,logdepthbuf_fragment:Up,logdepthbuf_pars_fragment:Fp,logdepthbuf_pars_vertex:Op,logdepthbuf_vertex:Bp,map_fragment:zp,map_pars_fragment:kp,map_particle_fragment:Gp,map_particle_pars_fragment:Hp,metalnessmap_fragment:Vp,metalnessmap_pars_fragment:Wp,morphinstance_vertex:Xp,morphcolor_vertex:qp,morphnormal_vertex:Yp,morphtarget_pars_vertex:Zp,morphtarget_vertex:Jp,normal_fragment_begin:Kp,normal_fragment_maps:jp,normal_pars_fragment:Qp,normal_pars_vertex:$p,normal_vertex:tm,normalmap_pars_fragment:em,clearcoat_normal_fragment_begin:nm,clearcoat_normal_fragment_maps:im,clearcoat_pars_fragment:sm,iridescence_pars_fragment:rm,opaque_fragment:am,packing:om,premultiplied_alpha_fragment:lm,project_vertex:cm,dithering_fragment:hm,dithering_pars_fragment:um,roughnessmap_fragment:dm,roughnessmap_pars_fragment:fm,shadowmap_pars_fragment:pm,shadowmap_pars_vertex:mm,shadowmap_vertex:gm,shadowmask_pars_fragment:xm,skinbase_vertex:_m,skinning_pars_vertex:vm,skinning_vertex:ym,skinnormal_vertex:Mm,specularmap_fragment:Sm,specularmap_pars_fragment:bm,tonemapping_fragment:Em,tonemapping_pars_fragment:wm,transmission_fragment:Tm,transmission_pars_fragment:Am,uv_pars_fragment:Rm,uv_pars_vertex:Cm,uv_vertex:Im,worldpos_vertex:Pm,background_vert:Lm,background_frag:Dm,backgroundCube_vert:Nm,backgroundCube_frag:Um,cube_vert:Fm,cube_frag:Om,depth_vert:Bm,depth_frag:zm,distance_vert:km,distance_frag:Gm,equirect_vert:Hm,equirect_frag:Vm,linedashed_vert:Wm,linedashed_frag:Xm,meshbasic_vert:qm,meshbasic_frag:Ym,meshlambert_vert:Zm,meshlambert_frag:Jm,meshmatcap_vert:Km,meshmatcap_frag:jm,meshnormal_vert:Qm,meshnormal_frag:$m,meshphong_vert:t0,meshphong_frag:e0,meshphysical_vert:n0,meshphysical_frag:i0,meshtoon_vert:s0,meshtoon_frag:r0,points_vert:a0,points_frag:o0,shadow_vert:l0,shadow_frag:c0,sprite_vert:h0,sprite_frag:u0},Cr=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new or(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Es(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Vi});r.uniforms.tEquirect.value=e;let a=new _e(s,r),o=e.minFilter;return e.minFilter===Xi&&(e.minFilter=un),new ws(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Bo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ws(1,10,null),this._boxMesh=new _e(new Es(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===mi||t.mapping===Pi?(this._cubemapMaterial===null&&(this._cubemapMaterial=vu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_u(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_u(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function zo(i,t,e){return new Cr(i,{minFilter:Xi,generateMipmaps:t,type:Gn,colorSpace:Ys,depthBuffer:e})}function Is(i,t,e){return new ti({name:i,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:dn,blending:Vi,depthTest:!1,depthWrite:!1})}function _u(i){return Is(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vu(i){return Is(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var d0=256,yu=256,f0=512,xc=class{constructor(t){this._cubeMapGenerator=new Bo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Uo(6/r),16),d0),o=Math.min(2*a,yu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=zo(a,!1,!1),n.texture.minFilter=un);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=p0());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===mi||t.mapping===Pi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Uo(s),yu),f0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function p0(){return Is("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Pt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},si={basic:{uniforms:nn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:nn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:nn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:nn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:nn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:nn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:nn([Pt.points,Pt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:nn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:nn([Pt.common,Pt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:nn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:nn([Pt.sprite,Pt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:nn([Pt.common,Pt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:nn([Pt.lights,Pt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};si.physical={uniforms:nn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Fo={r:0,b:0,g:0},m0=new de,ku=new Qt;ku.set(-1,0,0,0,1,0,0,0,1);function g0(i,t,e,n,s,r){let a=new Yt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,x=null;function v(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let p=b.mapping;(p===mi||p===Pi||p===_r||p===vr)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(A):b=t.get(b)}return b}function m(A){let b=A.background,p=d.get(A);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(A,p));let w=A.backgroundBlurriness;if(p.texture!==b||p.version!==b.pmremVersion||p.blurriness!==w){let L=b.image;if(!(L&&(b.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;x===null&&(x=new xc(i)),p.renderTarget=x.fromTexture(b,w,p.renderTarget),p.texture!==b&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),b.addEventListener("dispose",p.onTextureDispose),p.texture=b),p.version=b.pmremVersion,p.blurriness=w}return p.renderTarget.texture}function g(A){let b=!1,p=v(A);p===null?T(a,o):p&&p.isColor&&(T(p,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(A,b){let p=v(b);p&&p.isCubeTexture?(c===void 0&&(c=new _e(new Es(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:Yi(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(m0.makeRotationFromEuler(b.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ku),c.material.toneMapped=re.getTransfer(p.colorSpace)!==ge,(h!==p||f!==p.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,f=p.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new _e(new en(2,2),new ti({name:"BackgroundMaterial",uniforms:Yi(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=re.getTransfer(p.colorSpace)!==ge,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||f!==p.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,f=p.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function T(A,b){A.getRGB(Fo,uc(i)),e.buffers.color.setClear(Fo.r,Fo.g,Fo.b,b,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,T(a,o)},render:g,addToRenderList:M,dispose:E}}function x0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(B,q,F,Z,Q){let ct=!1,J=f(B,Z,F,q);r!==J&&(r=J,c(r.object)),ct=d(B,Z,F,Q),ct&&x(B,Z,F,Q),Q!==null&&t.update(Q,i.ELEMENT_ARRAY_BUFFER),(ct||a)&&(a=!1,E(B,q,F,Z),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function l(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function h(B){return i.deleteVertexArray(B)}function f(B,q,F,Z){let Q=Z.wireframe===!0,ct=n[q.id];ct===void 0&&(ct={},n[q.id]=ct);let J=B.isInstancedMesh===!0?B.id:0,ht=ct[J];ht===void 0&&(ht={},ct[J]=ht);let it=ht[F.id];it===void 0&&(it={},ht[F.id]=it);let ot=it[Q];return ot===void 0&&(ot=u(l()),it[Q]=ot),ot}function u(B){let q=[],F=[],Z=[];for(let Q=0;Q<e;Q++)q[Q]=0,F[Q]=0,Z[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:F,attributeDivisors:Z,object:B,attributes:{},index:null}}function d(B,q,F,Z){let Q=r.attributes,ct=q.attributes,J=0,ht=F.getAttributes();for(let it in ht)if(ht[it].location>=0){let k=Q[it],R=ct[it];if(R===void 0&&(it==="instanceMatrix"&&B.instanceMatrix&&(R=B.instanceMatrix),it==="instanceColor"&&B.instanceColor&&(R=B.instanceColor)),k===void 0||k.attribute!==R||R&&k.data!==R.data)return!0;J++}return r.attributesNum!==J||r.index!==Z}function x(B,q,F,Z){let Q={},ct=q.attributes,J=0,ht=F.getAttributes();for(let it in ht)if(ht[it].location>=0){let k=ct[it];k===void 0&&(it==="instanceMatrix"&&B.instanceMatrix&&(k=B.instanceMatrix),it==="instanceColor"&&B.instanceColor&&(k=B.instanceColor));let R={};R.attribute=k,k&&k.data&&(R.data=k.data),Q[it]=R,J++}r.attributes=Q,r.attributesNum=J,r.index=Z}function v(){let B=r.newAttributes;for(let q=0,F=B.length;q<F;q++)B[q]=0}function m(B){g(B,0)}function g(B,q){let F=r.newAttributes,Z=r.enabledAttributes,Q=r.attributeDivisors;F[B]=1,Z[B]===0&&(i.enableVertexAttribArray(B),Z[B]=1),Q[B]!==q&&(i.vertexAttribDivisor(B,q),Q[B]=q)}function M(){let B=r.newAttributes,q=r.enabledAttributes;for(let F=0,Z=q.length;F<Z;F++)q[F]!==B[F]&&(i.disableVertexAttribArray(F),q[F]=0)}function T(B,q,F,Z,Q,ct,J){J===!0?i.vertexAttribIPointer(B,q,F,Q,ct):i.vertexAttribPointer(B,q,F,Z,Q,ct)}function E(B,q,F,Z){v();let Q=Z.attributes,ct=F.getAttributes(),J=q.defaultAttributeValues;for(let ht in ct){let it=ct[ht];if(it.location>=0){let ot=Q[ht];if(ot===void 0&&(ht==="instanceMatrix"&&B.instanceMatrix&&(ot=B.instanceMatrix),ht==="instanceColor"&&B.instanceColor&&(ot=B.instanceColor)),ot!==void 0){let k=ot.normalized,R=ot.itemSize,D=t.get(ot);if(D===void 0)continue;let P=D.buffer,H=D.type,at=D.bytesPerElement,xt=H===i.INT||H===i.UNSIGNED_INT||ot.gpuType===Ka;if(ot.isInterleavedBufferAttribute){let lt=ot.data,_t=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,bt=ot.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let vt=0;vt<it.locationSize;vt++)g(it.location+vt,lt.meshPerAttribute);B.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let vt=0;vt<it.locationSize;vt++)m(it.location+vt);i.bindBuffer(i.ARRAY_BUFFER,P);for(let vt=0;vt<it.locationSize;vt++)T(it.location+vt,R/it.locationSize,H,k,_t*at,(bt+R/it.locationSize*vt)*at,xt)}else{if(ot.isInstancedBufferAttribute){for(let lt=0;lt<it.locationSize;lt++)g(it.location+lt,ot.meshPerAttribute);B.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let lt=0;lt<it.locationSize;lt++)m(it.location+lt);i.bindBuffer(i.ARRAY_BUFFER,P);for(let lt=0;lt<it.locationSize;lt++)T(it.location+lt,R/it.locationSize,H,k,R*at,R/it.locationSize*lt*at,xt)}}else if(J!==void 0){let k=J[ht];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(it.location,k);break;case 3:i.vertexAttrib3fv(it.location,k);break;case 4:i.vertexAttrib4fv(it.location,k);break;default:i.vertexAttrib1fv(it.location,k)}}}}M()}function A(){L();for(let B in n){let q=n[B];for(let F in q){let Z=q[F];for(let Q in Z){let ct=Z[Q];for(let J in ct)h(ct[J].object),delete ct[J];delete Z[Q]}}delete n[B]}}function b(B){if(n[B.id]===void 0)return;let q=n[B.id];for(let F in q){let Z=q[F];for(let Q in Z){let ct=Z[Q];for(let J in ct)h(ct[J].object),delete ct[J];delete Z[Q]}}delete n[B.id]}function p(B){for(let q in n){let F=n[q];for(let Z in F){let Q=F[Z];if(Q[B.id]===void 0)continue;let ct=Q[B.id];for(let J in ct)h(ct[J].object),delete ct[J];delete Q[B.id]}}}function w(B){for(let q in n){let F=n[q],Z=B.isInstancedMesh===!0?B.id:0,Q=F[Z];if(Q!==void 0){for(let ct in Q){let J=Q[ct];for(let ht in J)h(J[ht].object),delete J[ht];delete Q[ct]}delete F[Z],Object.keys(F).length===0&&delete n[q]}}}function L(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:p,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function _0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function v0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Hn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let w=p===Gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==xn&&p!==En&&!w&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:E,maxSamples:A,samples:b}}function y0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new yn,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let x=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,T=M*4,E=g.clippingState||null;l.value=E,E=h(x,u,T,d);for(let A=0;A!==T;++A)E[A]=e[A];g.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,x){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,x!==!0||m===null){let g=d+v*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,E=d;T!==v;++T,E+=4)a.copy(f[T]).applyMatrix4(M,o),a.normal.toArray(m,E),m[E+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Mu=256,M0=3,S0=20,Gu=256,Hu=16,b0=3,E0=new Y,w0=new Yt,ko=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=E0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,x=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(w0));let m=new ws(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=x,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Mu,Uo(t))}_fromTexture(t,e){t.mapping===mi||t.mapping===Pi?this._setSize(t.image.length===0?Mu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=zo(t,!1,!1),n=Math.log2(t)-M0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=T0(),this._integrationMaterial=A0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Hu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-b0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Gu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=R0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function T0(){return Is("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gu}u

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
	`)}function A0(){return Is("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hu}},`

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
	`)}function R0(){return Is("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${S0}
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
	`)}function C0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===_r||d===vr)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let v=new Cr(x.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,x=d===_r||d===vr,v=d===mi||d===Pi;if(x||v){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new ko(i)),m=x?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return x&&M&&M.height>0||v&&M&&l(M)?(n===null&&(n=new ko(i)),m=x?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===_r?u.mapping=mi:d===vr&&(u.mapping=Pi),u}function l(u){let d=0,x=6;for(let v=0;v<x;v++)u[v]!==void 0&&d++;return d===x}function c(u){let d=u.target;d.removeEventListener("dispose",c);let x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function I0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Jn("WebGLRenderer: "+n+" extension not supported."),s}}}function P0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let v=r.get(x);v&&(t.remove(v),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(x){let v=x.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function f(x){let v=x.index,m=x.attributes.position,g=0;if(m===void 0)return;let M=v!==null?v.count:m.count-1,T=m.count>=65535?er:tr,E=new T(Math.ceil(M/3)*6,1),A=E.array;if(v!==null){let p=v.array;g=v.version;for(let w=0,L=0;w<M;w+=3){let C=p[w+0],B=p[w+1],q=p[w+2];A[L++]=C,A[L++]=B,A[L++]=B,A[L++]=q,A[L++]=q,A[L++]=C}}else{g=m.version;for(let p=0,w=0;p<M;p+=3){let L=p+0,C=p+1,B=p+2;A[w++]=L,A[w++]=C,A[w++]=C,A[w++]=B,A[w++]=B,A[w++]=L}}E.version=g;let b=r.get(x);b&&t.remove(b),r.set(x,E)}function u(x){let v=r.get(x);if(v){let m=x.index;m!==null&&v.version<m.version&&f(x)}else f(x);return r.get(x)}function d(){for(let x in s){let v=s[x].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function L0(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let v=0;for(let m=0;m<d;m++)v+=u[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function D0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function N0(i,t,e){let n=new WeakMap,s=new we;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let L=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],T=0;d===!0&&(T=1),x===!0&&(T=2),v===!0&&(T=3);let E=o.attributes.position.count*T,A=1;E>t.maxTextureSize&&(A=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let b=new Float32Array(E*A*4*f),p=new Ks(b,E,A,f);p.type=En,p.needsUpdate=!0;let w=T*4;for(let C=0;C<f;C++){let B=m[C],q=g[C],F=M[C],Z=E*A*4*C;for(let Q=0;Q<B.count;Q++){let ct=Q*w;d===!0&&(s.fromBufferAttribute(B,Q),b[Z+ct+0]=s.x,b[Z+ct+1]=s.y,b[Z+ct+2]=s.z,b[Z+ct+3]=0),x===!0&&(s.fromBufferAttribute(q,Q),b[Z+ct+4]=s.x,b[Z+ct+5]=s.y,b[Z+ct+6]=s.z,b[Z+ct+7]=0),v===!0&&(s.fromBufferAttribute(F,Q),b[Z+ct+8]=s.x,b[Z+ct+9]=s.y,b[Z+ct+10]=s.z,b[Z+ct+11]=F.itemSize===4?s.w:1)}}u={count:f,texture:p,size:new te(E,A)},n.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let x=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function U0(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var F0={[Xl]:"LINEAR_TONE_MAPPING",[ql]:"REINHARD_TONE_MAPPING",[Yl]:"CINEON_TONE_MAPPING",[Zl]:"ACES_FILMIC_TONE_MAPPING",[Kl]:"AGX_TONE_MAPPING",[xr]:"NEUTRAL_TONE_MAPPING",[Jl]:"CUSTOM_TONE_MAPPING"};function O0(i,t,e,n,s,r){let a=new Sn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ke;h.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new be([0,2,0,0,2,0],2));let f=new Na({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new _e(h,f),d=new mr(-1,1,1,-1,0,1),x=null,v=null,m=!1,g,M=null,T=[],E=!1,A=performance.now();this.setSize=function(b,p){a.setSize(b,p),o!==null&&o.setSize(b,p),l!==null&&l.setSize(b,p);for(let w=0;w<T.length;w++){let L=T[w];L.setSize&&L.setSize(b,p)}},this.setEffects=function(b){T=b,E=T.length>0&&T[0].isRenderPass===!0;let p=a.width,w=a.height;T.length>0&&o===null&&(o=new Sn(p,w,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(p,w,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&T.some(C=>C.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new fi(p,w),r===!0&&(c.format=ni,c.type=qi)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let C=0;C<T.length;C++){let B=T[C];B.setSize&&B.setSize(p,w),L&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(b,p){if(m||b.toneMapping===ei&&T.length===0)return!1;if(M=p,p!==null){let w=p.width,L=p.height;(a.width!==w||a.height!==L)&&this.setSize(w,L)}return E===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=ei,!0},this.hasRenderPass=function(){return E},this.end=function(b){b.toneMapping=g,m=!0;let p=performance.now(),w=(p-A)/1e3;A=p;let L=a,C=o;for(let B=0;B<T.length;B++){let q=T[B];q.enabled!==!1&&(q.render(b,C,L,w),q.needsSwap!==!1&&(L=C,C=C===o?l:o))}if(x!==b.outputColorSpace||v!==b.toneMapping){x=b.outputColorSpace,v=b.toneMapping,f.defines={},re.getTransfer(x)===ge&&(f.defines.SRGB_TRANSFER="");let B=F0[v];B&&(f.defines[B]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,b.setRenderTarget(M),b.render(u,d),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Vu=new Be,Wu=new fi(1,1),Xu=new lr(1),qu=new Ks,Yu=new Ra,Zu=new or,Su=[],bu=[],Eu=new Float32Array(16),wu=new Float32Array(9),Tu=new Float32Array(4);function Ps(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Su[s];if(r===void 0&&(r=new Float32Array(s),Su[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ho(i,t){let e=bu[t];e===void 0&&(e=new Int32Array(t),bu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function B0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function k0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function G0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function H0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;Tu.set(n),i.uniformMatrix2fv(this.addr,!1,Tu),Ve(e,n)}}function V0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;wu.set(n),i.uniformMatrix3fv(this.addr,!1,wu),Ve(e,n)}}function W0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;Eu.set(n),i.uniformMatrix4fv(this.addr,!1,Eu),Ve(e,n)}}function X0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function Y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function Z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function J0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function K0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function j0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function Q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function Vo(i){return i.version===0&&(i.compareFunction=oc,i.needsUpdate=!0),i}function $0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Vo(Wu):r=Vu,e.setTexture2D(t||r,s)}function tg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Yu,s)}function eg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Vo(Xu):r=Zu,e.setTextureCube(t||r,s)}function ng(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||qu,s)}function ig(i){switch(i){case 5126:return B0;case 35664:return z0;case 35665:return k0;case 35666:return G0;case 35674:return H0;case 35675:return V0;case 35676:return W0;case 5124:case 35670:return X0;case 35667:case 35671:return q0;case 35668:case 35672:return Y0;case 35669:case 35673:return Z0;case 5125:return J0;case 36294:return K0;case 36295:return j0;case 36296:return Q0;case 35678:case 36198:case 36298:case 36306:case 35682:return $0;case 35679:case 36299:case 36307:return tg;case 35680:case 36300:case 36308:case 36293:return eg;case 36289:case 36303:case 36311:case 36292:return ng}}function sg(i,t){i.uniform1fv(this.addr,t)}function rg(i,t){let e=Ps(t,this.size,2);i.uniform2fv(this.addr,e)}function ag(i,t){let e=Ps(t,this.size,3);i.uniform3fv(this.addr,e)}function og(i,t){let e=Ps(t,this.size,4);i.uniform4fv(this.addr,e)}function lg(i,t){let e=Ps(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function cg(i,t){let e=Ps(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hg(i,t){let e=Ps(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ug(i,t){i.uniform1iv(this.addr,t)}function dg(i,t){i.uniform2iv(this.addr,t)}function fg(i,t){i.uniform3iv(this.addr,t)}function pg(i,t){i.uniform4iv(this.addr,t)}function mg(i,t){i.uniform1uiv(this.addr,t)}function gg(i,t){i.uniform2uiv(this.addr,t)}function xg(i,t){i.uniform3uiv(this.addr,t)}function _g(i,t){i.uniform4uiv(this.addr,t)}function vg(i,t,e){let n=this.cache,s=t.length,r=Ho(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Vo(Wu):a=Vu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function yg(i,t,e){let n=this.cache,s=t.length,r=Ho(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Yu,r[a])}function Mg(i,t,e){let n=this.cache,s=t.length,r=Ho(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Vo(Xu):a=Zu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Sg(i,t,e){let n=this.cache,s=t.length,r=Ho(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||qu,r[a])}function bg(i){switch(i){case 5126:return sg;case 35664:return rg;case 35665:return ag;case 35666:return og;case 35674:return lg;case 35675:return cg;case 35676:return hg;case 5124:case 35670:return ug;case 35667:case 35671:return dg;case 35668:case 35672:return fg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return gg;case 36295:return xg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return Sg}}var _c=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ig(e.type)}},vc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bg(e.type)}},yc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},mc=/(\w+)(\])?(\[|\.)?/g;function Au(i,t){i.seq.push(t),i.map[t.id]=t}function Eg(i,t,e){let n=i.name,s=n.length;for(mc.lastIndex=0;;){let r=mc.exec(n),a=mc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Au(e,c===void 0?new _c(o,i,t):new vc(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new yc(o),Au(e,f)),e=f}}}var Cs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Eg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ru(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var wg=37297,Tg=0;function Ag(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Cu=new Qt;function Rg(i){re._getMatrix(Cu,re.workingColorSpace,i);let t=`mat3( ${Cu.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case Zs:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Iu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ag(i.getShaderSource(t),o)}else return r}function Cg(i,t){let e=Rg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ig={[Xl]:"Linear",[ql]:"Reinhard",[Yl]:"Cineon",[Zl]:"ACESFilmic",[Kl]:"AgX",[xr]:"Neutral",[Jl]:"Custom"};function Pg(i,t){let e=Ig[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Oo=new Y;function Lg(){re.getLuminanceCoefficients(Oo);let i=Oo.x.toFixed(4),t=Oo.y.toFixed(4),e=Oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function Ng(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ug(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Rr(i){return i!==""}function Pu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Lu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mc(i){return i.replace(Fg,Og)}function Og(i,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Mc(e)}var Bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Du(i){return i.replace(Bg,zg)}function zg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var kg={[Hi]:"SHADOWMAP_TYPE_PCF",[Ts]:"SHADOWMAP_TYPE_VSM"};function Gg(i){return kg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Hg={[Pi]:"ENVMAP_MODE_REFRACTION"};function Vg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Hg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Wg={[Wl]:"ENVMAP_BLENDING_MULTIPLY",[Qh]:"ENVMAP_BLENDING_MIX",[$h]:"ENVMAP_BLENDING_ADD"};function Xg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Wg[i.combine]||"ENVMAP_BLENDING_NONE"}function qg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Gg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Vg(e),f=Xg(e),u=Dg(e),d=Ng(r),x=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Rr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Rr).join(`
`),m.length>0&&(m+=`
`)):(v=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),m=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?ne.tonemapping_pars_fragment:"",e.toneMapping!==ei?Pg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,Cg("linearToOutputTexel",e.outputColorSpace),Lg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rr).join(`
`)),a=Mc(a),a=Pu(a,e),a=Lu(a,e),o=Mc(o),o=Pu(o,e),o=Lu(o,e),a=Du(a),o=Du(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+v+a,T=g+m+o,E=Ru(s,s.VERTEX_SHADER,M),A=Ru(s,s.FRAGMENT_SHADER,T);s.attachShader(x,E),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(C){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(x)||"",q=s.getShaderInfoLog(E)||"",F=s.getShaderInfoLog(A)||"",Z=B.trim(),Q=q.trim(),ct=F.trim(),J=!0,ht=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,A);else{let it=Iu(s,E,"vertex"),ot=Iu(s,A,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+Z+`
`+it+`
`+ot)}else Z!==""?qt("WebGLProgram: Program Info Log:",Z):(Q===""||ct==="")&&(ht=!1);ht&&(C.diagnostics={runnable:J,programLog:Z,vertexShader:{log:Q,prefix:v},fragmentShader:{log:ct,prefix:m}})}s.deleteShader(E),s.deleteShader(A),p=new Cs(s,x),w=Ug(s,x)}let p;this.getUniforms=function(){return p===void 0&&b(this),p};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(x,wg)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=A,this}var Yg=0,Sc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bc(t),e.set(t,n)),n}},bc=class{constructor(t){this.id=Yg++,this.code=t,this.usedTimes=0}};function Zg(i){return i===Li||i===Er||i===wr}function Jg(i,t,e,n,s,r){let a=new js,o=new Sc,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function x(p,w,L,C,B,q){let F=C.fog,Z=B.geometry,Q=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?C.environment:null,ct=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,J=t.get(p.envMap||Q,ct),ht=u[p.type],it=n.precision;p.precision!==null&&(it=n.getMaxPrecision(p.precision),it!==p.precision&&qt("WebGLProgram.getParameters:",p.precision,"not supported, using",it,"instead."));let ot=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,k=ot!==void 0?ot.length:0,R=0;Z.morphAttributes.position!==void 0&&(R=1),Z.morphAttributes.normal!==void 0&&(R=2),Z.morphAttributes.color!==void 0&&(R=3);let D,P,H,at;if(ht){let At=si[ht];D=At.vertexShader,P=At.fragmentShader}else{D=p.vertexShader,P=p.fragmentShader;let At=o.getVertexShaderStage(p),$t=o.getFragmentShaderStage(p);o.update(p,At,$t),H=At.id,at=$t.id}let xt=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),_t=B.isInstancedMesh===!0,bt=B.isBatchedMesh===!0,vt=!!p.map,Gt=!!p.matcap,Ht=!!J,kt=Ht&&J.isPMREMTexture===!0,ce=!!p.aoMap,Zt=!!p.lightMap,Me=!!p.bumpMap&&p.wireframe===!1,fe=!!p.normalMap,Je=!!p.displacementMap,ee=!!p.emissiveMap,We=!!p.metalnessMap,Ne=!!p.roughnessMap,Fe=p.anisotropy>0,z=p.clearcoat>0,Ue=p.diffuseRoughness>0,he=p.dispersion>0,me=p.retroreflectivity>0,Mt=p.iridescence>0,N=p.sheen>0,G=p.transmission>0,V=Fe&&!!p.anisotropyMap,y=z&&!!p.clearcoatMap,_=z&&!!p.clearcoatNormalMap,U=z&&!!p.clearcoatRoughnessMap,st=Ue&&!!p.diffuseRoughnessMap,W=Mt&&!!p.iridescenceMap,et=Mt&&!!p.iridescenceThicknessMap,tt=N&&!!p.sheenColorMap,X=N&&!!p.sheenRoughnessMap,$=!!p.specularMap,gt=!!p.specularColorMap,dt=!!p.specularIntensityMap,I=G&&!!p.transmissionMap,nt=G&&!!p.thicknessMap,ft=!!p.gradientMap,pt=!!p.alphaMap,St=p.alphaTest>0,yt=!!p.alphaHash,zt=!!p.extensions,mt=ei;p.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(mt=i.toneMapping);let Xt=kt?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,Ft={shaderID:ht,shaderType:p.type,shaderName:p.name,vertexShader:D,fragmentShader:P,defines:p.defines,customVertexShaderID:H,customFragmentShaderID:at,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:it,batching:bt,batchingColor:bt&&B._colorsTexture!==null,instancing:_t,instancingColor:_t&&B.instanceColor!==null,instancingMorph:_t&&B.morphTexture!==null,outputColorSpace:xt===null?i.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:vt,matcap:Gt,envMap:Ht,envMapMode:Ht&&J.mapping,envMapPMREM:kt,envMapMaxLod:kt?Xt.length-1:null,envMapSize:kt?Xt[0].width:null,aoMap:ce,lightMap:Zt,bumpMap:Me,normalMap:fe,displacementMap:Je,emissiveMap:ee,normalMapObjectSpace:fe&&p.normalMapType===nu,normalMapTangentSpace:fe&&p.normalMapType===No,packedNormalMap:fe&&p.normalMapType===No&&Zg(p.normalMap.format),metalnessMap:We,roughnessMap:Ne,anisotropy:Fe,anisotropyMap:V,clearcoat:z,clearcoatMap:y,clearcoatNormalMap:_,clearcoatRoughnessMap:U,diffuseRoughness:Ue,diffuseRoughnessMap:st,dispersion:he,retroreflection:me,iridescence:Mt,iridescenceMap:W,iridescenceThicknessMap:et,sheen:N,sheenColorMap:tt,sheenRoughnessMap:X,specularMap:$,specularColorMap:gt,specularIntensityMap:dt,transmission:G,transmissionMap:I,thicknessMap:nt,gradientMap:ft,opaque:p.transparent===!1&&p.blending===As&&p.alphaToCoverage===!1,alphaMap:pt,alphaTest:St,alphaHash:yt,combine:p.combine,mapUv:vt&&d(p.map.channel),aoMapUv:ce&&d(p.aoMap.channel),lightMapUv:Zt&&d(p.lightMap.channel),bumpMapUv:Me&&d(p.bumpMap.channel),normalMapUv:fe&&d(p.normalMap.channel),displacementMapUv:Je&&d(p.displacementMap.channel),emissiveMapUv:ee&&d(p.emissiveMap.channel),metalnessMapUv:We&&d(p.metalnessMap.channel),roughnessMapUv:Ne&&d(p.roughnessMap.channel),anisotropyMapUv:V&&d(p.anisotropyMap.channel),clearcoatMapUv:y&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:_&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:W&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:et&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:X&&d(p.sheenRoughnessMap.channel),specularMapUv:$&&d(p.specularMap.channel),specularColorMapUv:gt&&d(p.specularColorMap.channel),specularIntensityMapUv:dt&&d(p.specularIntensityMap.channel),transmissionMapUv:I&&d(p.transmissionMap.channel),thicknessMapUv:nt&&d(p.thicknessMap.channel),alphaMapUv:pt&&d(p.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(fe||Fe),vertexNormals:!!Z.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Z.attributes.uv&&(vt||pt),fog:!!F,useFog:p.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||Z.attributes.normal===void 0&&fe===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:lt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:R,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:vt&&p.map.isVideoTexture===!0&&re.getTransfer(p.map.colorSpace)===ge,decodeVideoTextureEmissive:ee&&p.emissiveMap.isVideoTexture===!0&&re.getTransfer(p.emissiveMap.colorSpace)===ge,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===fn,flipSided:p.side===dn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:zt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&p.extensions.multiDraw===!0||bt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function v(p){let w=[];if(p.shaderID?w.push(p.shaderID):(w.push(p.customVertexShaderID),w.push(p.customFragmentShaderID)),p.defines!==void 0)for(let L in p.defines)w.push(L),w.push(p.defines[L]);return p.isRawShaderMaterial===!1&&(m(w,p),g(w,p)),w.push(p.customProgramCacheKey),w.join()}function m(p,w){p.push(w.precision),p.push(w.outputColorSpace),p.push(w.envMapMode),p.push(w.envMapPMREM),p.push(w.envMapMaxLod),p.push(w.envMapSize),p.push(w.mapUv),p.push(w.alphaMapUv),p.push(w.lightMapUv),p.push(w.aoMapUv),p.push(w.bumpMapUv),p.push(w.normalMapUv),p.push(w.displacementMapUv),p.push(w.emissiveMapUv),p.push(w.metalnessMapUv),p.push(w.roughnessMapUv),p.push(w.anisotropyMapUv),p.push(w.clearcoatMapUv),p.push(w.clearcoatNormalMapUv),p.push(w.clearcoatRoughnessMapUv),p.push(w.diffuseRoughnessMapUv),p.push(w.iridescenceMapUv),p.push(w.iridescenceThicknessMapUv),p.push(w.sheenColorMapUv),p.push(w.sheenRoughnessMapUv),p.push(w.specularMapUv),p.push(w.specularColorMapUv),p.push(w.specularIntensityMapUv),p.push(w.transmissionMapUv),p.push(w.thicknessMapUv),p.push(w.combine),p.push(w.fogExp2),p.push(w.sizeAttenuation),p.push(w.morphTargetsCount),p.push(w.numSunLights),p.push(w.numDirLights),p.push(w.numPointLights),p.push(w.numSpotLights),p.push(w.numSpotLightMaps),p.push(w.numHemiLights),p.push(w.numRectAreaLights),p.push(w.numSunLightShadows),p.push(w.numDirLightShadows),p.push(w.numPointLightShadows),p.push(w.numSpotLightShadows),p.push(w.numSpotLightShadowsWithMaps),p.push(w.numLightProbeGrids),p.push(w.shadowMapType),p.push(w.toneMapping),p.push(w.numClippingPlanes),p.push(w.numClipIntersection),p.push(w.depthPacking)}function g(p,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function M(p){let w=u[p.type],L;if(w){let C=si[w];L=mu.clone(C.uniforms)}else L=p.uniforms;return L}function T(p,w){let L=h.get(w);return L!==void 0?++L.usedTimes:(L=new qg(i,w,p,s),c.push(L),h.set(w,L)),L}function E(p){if(--p.usedTimes===0){let w=c.indexOf(p);c[w]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function A(p){o.remove(p)}function b(){o.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:M,acquireProgram:T,releaseProgram:E,releaseShaderCache:A,programs:c,dispose:b}}function Kg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function jg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Uu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Fu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,x,v,m,g){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:d,material:x,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},i[t]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=x,M.materialVariant=a(u),M.groupOrder=v,M.renderOrder=u.renderOrder,M.z=m,M.group=g),t++,M}function l(u,d,x,v,m,g,M){M.reversedDepth===!0&&(m=-m);let T=o(u,d,x,v,m,g);x.transmission>0?n.push(T):x.transparent===!0?s.push(T):e.push(T)}function c(u,d,x,v,m,g){let M=o(u,d,x,v,m,g);x.transmission>0?n.unshift(M):x.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,d){e.length>1&&e.sort(u||jg),n.length>1&&n.sort(d||Uu),s.length>1&&s.sort(d||Uu)}function f(){for(let u=t,d=i.length;u<d;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Qg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Fu,i.set(n,[a])):s>=r.length?(a=new Fu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function $g(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new Yt};break;case"SpotLight":e={position:new Y,direction:new Y,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function tx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ex=0;function nx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ix(i){let t=new $g,e=tx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new de,a=new de;function o(c){let h=0,f=0,u=0,d=0,x=0,v=0,m=0,g=0,M=0,T=0,E=0,A=0,b=0,p=0,w=0,L=0;c.sort(nx);for(let B=0,q=c.length;B<q;B++){let F=c[B],Z=F.color,Q=F.intensity,ct=F.distance,J=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Li?J=F.shadow.map.texture:J=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=Z.r*Q,f+=Z.g*Q,u+=Z.b*Q;else if(F.isSunLight){let ht=t.get(F);if(ht.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let it=F.shadow,ot=e.get(F);ot.shadowIntensity=it.intensity,ot.shadowBias=it.bias,ot.shadowNormalBias=it.normalBias,ot.shadowRadius=it.radius,ot.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),n.sunShadow[x]=ot,n.sunShadowMap[x]=J;let k=it.getViewportCount();for(let R=0;R<k;R++)n.sunShadowMatrix[v+R]=it.getMatrix(R),n.sunShadowCascade[v+R]=it._cascadeData[R];v+=k,x++}n.sun[d]=ht,d++}else if(F.isDirectionalLight){let ht=t.get(F);if(ht.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let it=F.shadow,ot=e.get(F);ot.shadowIntensity=it.intensity,ot.shadowBias=it.bias,ot.shadowNormalBias=it.normalBias,ot.shadowRadius=it.radius,ot.shadowMapSize=it.mapSize,n.directionalShadow[m]=ot,n.directionalShadowMap[m]=J,n.directionalShadowMatrix[m]=F.shadow.matrix,A++}n.directional[m]=ht,m++}else if(F.isSpotLight){let ht=t.get(F);ht.position.setFromMatrixPosition(F.matrixWorld),ht.color.copy(Z).multiplyScalar(Q),ht.distance=ct,ht.coneCos=Math.cos(F.angle),ht.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ht.decay=F.decay,n.spot[M]=ht;let it=F.shadow;if(F.map&&(n.spotLightMap[w]=F.map,w++,it.updateMatrices(F),F.castShadow&&L++),n.spotLightMatrix[M]=it.matrix,F.castShadow){let ot=e.get(F);ot.shadowIntensity=it.intensity,ot.shadowBias=it.bias,ot.shadowNormalBias=it.normalBias,ot.shadowRadius=it.radius,ot.shadowMapSize=it.mapSize,n.spotShadow[M]=ot,n.spotShadowMap[M]=J,p++}M++}else if(F.isRectAreaLight){let ht=t.get(F);ht.color.copy(Z).multiplyScalar(Q),ht.halfWidth.set(F.width*.5,0,0),ht.halfHeight.set(0,F.height*.5,0),n.rectArea[T]=ht,T++}else if(F.isPointLight){let ht=t.get(F);if(ht.color.copy(F.color).multiplyScalar(F.intensity),ht.distance=F.distance,ht.decay=F.decay,F.castShadow){let it=F.shadow,ot=e.get(F);ot.shadowIntensity=it.intensity,ot.shadowBias=it.bias,ot.shadowNormalBias=it.normalBias,ot.shadowRadius=it.radius,ot.shadowMapSize=it.mapSize,ot.shadowCameraNear=it.camera.near,ot.shadowCameraFar=it.camera.far,n.pointShadow[g]=ot,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=F.shadow.matrix,b++}n.point[g]=ht,g++}else if(F.isHemisphereLight){let ht=t.get(F);ht.skyColor.copy(F.color).multiplyScalar(Q),ht.groundColor.copy(F.groundColor).multiplyScalar(Q),n.hemi[E]=ht,E++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let C=n.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==M||C.rectAreaLength!==T||C.hemiLength!==E||C.numSunShadows!==x||C.numDirectionalShadows!==A||C.numPointShadows!==b||C.numSpotShadows!==p||C.numSpotMaps!==w)&&(n.sun.length=d,n.directional.length=m,n.spot.length=M,n.rectArea.length=T,n.point.length=g,n.hemi.length=E,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+w-L,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=L,C.sunLength=d,C.directionalLength=m,C.pointLength=g,C.spotLength=M,C.rectAreaLength=T,C.hemiLength=E,C.numSunShadows=x,C.numDirectionalShadows=A,C.numPointShadows=b,C.numSpotShadows=p,C.numSpotMaps=w,n.version=ex++)}function l(c,h){let f=0,u=0,d=0,x=0,v=0,m=0,g=h.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let E=c[M];if(E.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(g),f++}else if(E.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),u++}else if(E.isSpotLight){let A=n.spot[x];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),x++}else if(E.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(E.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(E.width*.5,0,0),A.halfHeight.set(0,E.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(E.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(g),d++}else if(E.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Ou(i){let t=new ix(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function sx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ou(i),t.set(s,[o])):r>=a.length?(o=new Ou(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ax=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ox=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],lx=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Bu=new de,Ar=new Y,gc=new Y;function cx(i,t,e){let n=new wi,s=new te,r=new te,a=new we,o=new Ua,l=new Fa,c={},h=e.maxTextureSize,f={[Ii]:dn,[dn]:Ii,[fn]:fn},u=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:rx,fragmentShader:ax}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let x=new ke;x.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new _e(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hi;let g=this.type;this.render=function(b,p,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Dh&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hi);let L=i.getRenderTarget(),C=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),q=i.state;q.setBlending(Vi),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let F=g!==this.type;F&&p.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(Q=>Q.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,Q=b.length;Z<Q;Z++){let ct=b[Z],J=ct.shadow;if(J===void 0){qt("WebGLShadowMap:",ct,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let ht=J.getFrameExtents();s.multiply(ht),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,J.mapSize.y=r.y));let it=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=it,J.map===null||F===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Ts){if(ct.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new Sn(s.x,s.y,{format:Li,type:Gn,minFilter:un,magFilter:un,generateMipmaps:!1}),J.map.texture.name=ct.name+".shadowMap",J.map.depthTexture=new fi(s.x,s.y,En),J.map.depthTexture.name=ct.name+".shadowMapDepth",J.map.depthTexture.format=Kn,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Ie,J.map.depthTexture.magFilter=Ie}else ct.isPointLight?(J.map=new Cr(s.x),J.map.depthTexture=new lr(s.x,kn)):(J.map=new Sn(s.x,s.y),J.map.depthTexture=new fi(s.x,s.y,kn)),J.map.depthTexture.name=ct.name+".shadowMap",J.map.depthTexture.format=Kn,this.type===Hi?(J.map.depthTexture.compareFunction=it?ac:rc,J.map.depthTexture.minFilter=un,J.map.depthTexture.magFilter=un):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Ie,J.map.depthTexture.magFilter=Ie);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let ot=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();ct.isPointLight!==!0&&J.updateMatrices(ct,w);let k=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:w.layers;for(let R=0;R<ot;R++){let D=J.getCamera(R);if(ct.isPointLight){let P=J.camera,H=J.matrix,at=ct.distance||P.far;at!==P.far&&(P.far=at,P.updateProjectionMatrix()),Ar.setFromMatrixPosition(ct.matrixWorld),P.position.copy(Ar),gc.copy(P.position),gc.add(ox[R]),P.up.copy(lx[R]),P.lookAt(gc),P.updateMatrixWorld(),H.makeTranslation(-Ar.x,-Ar.y,-Ar.z),Bu.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),J._frustum.setFromProjectionMatrix(Bu,P.coordinateSystem,P.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,R),i.clear();else{R===0&&(i.setRenderTarget(J.map),i.clear());let P=J.getViewport(R);a.set(r.x*P.x,r.y*P.y,r.x*P.z,r.y*P.w),q.viewport(a)}n=J.getFrustum(R),E(p,w,D,ct,k,this.type)}J.isPointLightShadow!==!0&&this.type===Ts&&M(J,w),J.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(L,C,B)};function M(b,p){let w=t.update(v);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Sn(s.x,s.y,{format:Li,type:Gn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(p,null,w,u,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(p,null,w,d,v,null)}function T(b,p,w,L){let C=null,B=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(B!==void 0)C=B;else if(C=w.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let q=C.uuid,F=p.uuid,Z=c[q];Z===void 0&&(Z={},c[q]=Z);let Q=Z[F];Q===void 0&&(Q=C.clone(),Z[F]=Q,p.addEventListener("dispose",A)),C=Q}if(C.visible=p.visible,C.wireframe=p.wireframe,L===Ts?C.side=p.shadowSide!==null?p.shadowSide:p.side:C.side=p.shadowSide!==null?p.shadowSide:f[p.side],C.alphaMap=p.alphaMap,C.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,C.map=p.map,C.clipShadows=p.clipShadows,C.clippingPlanes=p.clippingPlanes,C.clipIntersection=p.clipIntersection,C.displacementMap=p.displacementMap,C.displacementScale=p.displacementScale,C.displacementBias=p.displacementBias,C.wireframeLinewidth=p.wireframeLinewidth,C.linewidth=p.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let q=i.properties.get(C);q.light=w}return C}function E(b,p,w,L,C,B){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&B===Ts)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let Z=t.update(b),Q=b.material;if(Array.isArray(Q)){let ct=Z.groups;for(let J=0,ht=ct.length;J<ht;J++){let it=ct[J],ot=Q[it.materialIndex];if(ot&&ot.visible){let k=T(b,ot,L,B);b.onBeforeShadow(i,b,p,w,Z,k,it),i.renderBufferDirect(w,null,Z,k,b,it),b.onAfterShadow(i,b,p,w,Z,k,it)}}}else if(Q.visible){let ct=T(b,Q,L,B);b.onBeforeShadow(i,b,p,w,Z,ct,null),i.renderBufferDirect(w,null,Z,ct,b,null),b.onAfterShadow(i,b,p,w,Z,ct,null)}}let F=b.children;for(let Z=0,Q=F.length;Z<Q;Z++)E(F[Z],p,w,L,C,B)}function A(b){b.target.removeEventListener("dispose",A);for(let w in c){let L=c[w],C=b.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function hx(i,t){function e(){let I=!1,nt=new we,ft=null,pt=new we(0,0,0,0);return{setMask:function(St){ft!==St&&!I&&(i.colorMask(St,St,St,St),ft=St)},setLocked:function(St){I=St},setClear:function(St,yt,zt,mt,Xt){Xt===!0&&(St*=mt,yt*=mt,zt*=mt),nt.set(St,yt,zt,mt),pt.equals(nt)===!1&&(i.clearColor(St,yt,zt,mt),pt.copy(nt))},reset:function(){I=!1,ft=null,pt.set(-1,0,0,0)}}}function n(){let I=!1,nt=!1,ft=null,pt=null,St=null;return{setReversed:function(yt){if(nt!==yt){let zt=t.get("EXT_clip_control");yt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),nt=yt;let mt=St;St=null,this.setClear(mt)}},getReversed:function(){return nt},setTest:function(yt){yt?lt(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(yt){ft!==yt&&!I&&(i.depthMask(yt),ft=yt)},setFunc:function(yt){if(nt&&(yt=fu[yt]),pt!==yt){switch(yt){case ma:i.depthFunc(i.NEVER);break;case ga:i.depthFunc(i.ALWAYS);break;case xa:i.depthFunc(i.LESS);break;case ms:i.depthFunc(i.LEQUAL);break;case _a:i.depthFunc(i.EQUAL);break;case va:i.depthFunc(i.GEQUAL);break;case ya:i.depthFunc(i.GREATER);break;case Ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=yt}},setLocked:function(yt){I=yt},setClear:function(yt){St!==yt&&(St=yt,nt&&(yt=1-yt),i.clearDepth(yt))},reset:function(){I=!1,ft=null,pt=null,St=null,nt=!1}}}function s(){let I=!1,nt=null,ft=null,pt=null,St=null,yt=null,zt=null,mt=null,Xt=null;return{setTest:function(Ft){I||(Ft?lt(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(Ft){nt!==Ft&&!I&&(i.stencilMask(Ft),nt=Ft)},setFunc:function(Ft,At,$t){(ft!==Ft||pt!==At||St!==$t)&&(i.stencilFunc(Ft,At,$t),ft=Ft,pt=At,St=$t)},setOp:function(Ft,At,$t){(yt!==Ft||zt!==At||mt!==$t)&&(i.stencilOp(Ft,At,$t),yt=Ft,zt=At,mt=$t)},setLocked:function(Ft){I=Ft},setClear:function(Ft){Xt!==Ft&&(i.clearStencil(Ft),Xt=Ft)},reset:function(){I=!1,nt=null,ft=null,pt=null,St=null,yt=null,zt=null,mt=null,Xt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,x=[],v=null,m=!1,g=null,M=null,T=null,E=null,A=null,b=null,p=null,w=new Yt(0,0,0),L=0,C=!1,B=null,q=null,F=null,Z=null,Q=null,ct=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ht=0,it=i.getParameter(i.VERSION);it.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(it)[1]),J=ht>=1):it.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),J=ht>=2);let ot=null,k={},R=i.getParameter(i.SCISSOR_BOX),D=i.getParameter(i.VIEWPORT),P=new we().fromArray(R),H=new we().fromArray(D);function at(I,nt,ft,pt){let St=new Uint8Array(4),yt=i.createTexture();i.bindTexture(I,yt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<ft;zt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(nt+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return yt}let xt={};xt[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(ms),fe(!1),Je(Bl),lt(i.CULL_FACE),Zt(Vi);function lt(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function _t(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function bt(I,nt){return I===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===nt&&u[i.READ_FRAMEBUFFER]===nt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,nt),u[i.DRAW_FRAMEBUFFER]=nt,u[i.READ_FRAMEBUFFER]=nt,!0):u[I]===nt?!1:(i.bindFramebuffer(I,nt),u[I]=nt,!0)}function vt(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),u[I]||null}function Gt(I,nt){let ft=x,pt=!1;if(I){ft=d.get(nt),ft===void 0&&(ft=[],d.set(nt,ft));let St=I.textures;if(ft.length!==St.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,zt=St.length;yt<zt;yt++)ft[yt]=i.COLOR_ATTACHMENT0+yt;ft.length=St.length,pt=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,pt=!0);pt&&i.drawBuffers(ft)}function Ht(I){return v!==I?(i.useProgram(I),v=I,!0):!1}let kt={[Wi]:i.FUNC_ADD,[Uh]:i.FUNC_SUBTRACT,[Fh]:i.FUNC_REVERSE_SUBTRACT};kt[Oh]=i.MIN,kt[Bh]=i.MAX;let ce={[zh]:i.ZERO,[kh]:i.ONE,[Gh]:i.SRC_COLOR,[Hl]:i.SRC_ALPHA,[Yh]:i.SRC_ALPHA_SATURATE,[Xh]:i.DST_COLOR,[Vh]:i.DST_ALPHA,[Hh]:i.ONE_MINUS_SRC_COLOR,[Vl]:i.ONE_MINUS_SRC_ALPHA,[qh]:i.ONE_MINUS_DST_COLOR,[Wh]:i.ONE_MINUS_DST_ALPHA,[Zh]:i.CONSTANT_COLOR,[Jh]:i.ONE_MINUS_CONSTANT_COLOR,[Kh]:i.CONSTANT_ALPHA,[jh]:i.ONE_MINUS_CONSTANT_ALPHA};function Zt(I,nt,ft,pt,St,yt,zt,mt,Xt,Ft){if(I===Vi){m===!0&&(_t(i.BLEND),m=!1);return}if(m===!1&&(lt(i.BLEND),m=!0),I!==Nh){if(I!==g||Ft!==C){if((M!==Wi||A!==Wi)&&(i.blendEquation(i.FUNC_ADD),M=Wi,A=Wi),Ft)switch(I){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zl:i.blendFunc(i.ONE,i.ONE);break;case kl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",I);break}else switch(I){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kl:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gl:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",I);break}T=null,E=null,b=null,p=null,w.set(0,0,0),L=0,g=I,C=Ft}return}St=St||nt,yt=yt||ft,zt=zt||pt,(nt!==M||St!==A)&&(i.blendEquationSeparate(kt[nt],kt[St]),M=nt,A=St),(ft!==T||pt!==E||yt!==b||zt!==p)&&(i.blendFuncSeparate(ce[ft],ce[pt],ce[yt],ce[zt]),T=ft,E=pt,b=yt,p=zt),(mt.equals(w)===!1||Xt!==L)&&(i.blendColor(mt.r,mt.g,mt.b,Xt),w.copy(mt),L=Xt),g=I,C=!1}function Me(I,nt){I.side===fn?_t(i.CULL_FACE):lt(i.CULL_FACE);let ft=I.side===dn;nt&&(ft=!ft),fe(ft),I.blending===As&&I.transparent===!1?Zt(Vi):Zt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let pt=I.stencilWrite;o.setTest(pt),pt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),We(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(I){B!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),B=I)}function Je(I){I!==Ph?(lt(i.CULL_FACE),I!==q&&(I===Bl?i.cullFace(i.BACK):I===Lh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),q=I}function ee(I){I!==F&&(J&&i.lineWidth(I),F=I)}function We(I,nt,ft){I?(lt(i.POLYGON_OFFSET_FILL),(Z!==nt||Q!==ft)&&(Z=nt,Q=ft,a.getReversed()&&(nt=-nt,ft=-ft),i.polygonOffset(nt,ft))):_t(i.POLYGON_OFFSET_FILL)}function Ne(I){I?lt(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function Fe(I){I===void 0&&(I=i.TEXTURE0+ct-1),ot!==I&&(i.activeTexture(I),ot=I)}function z(I,nt,ft){ft===void 0&&(ot===null?ft=i.TEXTURE0+ct-1:ft=ot);let pt=k[ft];pt===void 0&&(pt={type:void 0,texture:void 0},k[ft]=pt),(pt.type!==I||pt.texture!==nt)&&(ot!==ft&&(i.activeTexture(ft),ot=ft),i.bindTexture(I,nt||xt[I]),pt.type=I,pt.texture=nt)}function Ue(){let I=k[ot];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function he(){try{i.compressedTexImage2D(...arguments)}catch(I){Jt("WebGLState:",I)}}function me(){try{i.compressedTexImage3D(...arguments)}catch(I){Jt("WebGLState:",I)}}function Mt(){try{i.texSubImage2D(...arguments)}catch(I){Jt("WebGLState:",I)}}function N(){try{i.texSubImage3D(...arguments)}catch(I){Jt("WebGLState:",I)}}function G(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Jt("WebGLState:",I)}}function V(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Jt("WebGLState:",I)}}function y(){try{i.texStorage2D(...arguments)}catch(I){Jt("WebGLState:",I)}}function _(){try{i.texStorage3D(...arguments)}catch(I){Jt("WebGLState:",I)}}function U(){try{i.texImage2D(...arguments)}catch(I){Jt("WebGLState:",I)}}function st(){try{i.texImage3D(...arguments)}catch(I){Jt("WebGLState:",I)}}function W(I){return f[I]!==void 0?f[I]:i.getParameter(I)}function et(I,nt){f[I]!==nt&&(i.pixelStorei(I,nt),f[I]=nt)}function tt(I){P.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),P.copy(I))}function X(I){H.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),H.copy(I))}function $(I,nt){let ft=c.get(nt);ft===void 0&&(ft=new WeakMap,c.set(nt,ft));let pt=ft.get(I);pt===void 0&&(pt=i.getUniformBlockIndex(nt,I.name),i.uniformBlockBinding(nt,pt,pt),ft.set(I,pt))}function gt(I,nt,ft){let St=c.get(nt).get(I);l[St]!==ft&&(i.bindBufferBase(i.UNIFORM_BUFFER,St,ft),l[St]=ft)}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},ot=null,k={},u={},l={},d=new WeakMap,x=[],v=null,m=!1,g=null,M=null,T=null,E=null,A=null,b=null,p=null,w=new Yt(0,0,0),L=0,C=!1,B=null,q=null,F=null,Z=null,Q=null,P.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:_t,bindFramebuffer:bt,getBoundFramebuffer:vt,drawBuffers:Gt,useProgram:Ht,setBlending:Zt,setMaterial:Me,setFlipSided:fe,setCullFace:Je,setLineWidth:ee,setPolygonOffset:We,setScissorTest:Ne,activeTexture:Fe,bindTexture:z,unbindTexture:Ue,compressedTexImage2D:he,compressedTexImage3D:me,texImage2D:U,texImage3D:st,pixelStorei:et,getParameter:W,updateUBOMapping:$,uniformBlockBinding:gt,texStorage2D:y,texStorage3D:_,texSubImage2D:Mt,texSubImage3D:N,compressedTexSubImage2D:G,compressedTexSubImage3D:V,scissor:tt,viewport:X,reset:dt}}function ux(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new te,h=new WeakMap,f=new Set,u,d=new WeakMap,x=new Set,v=new FinalizationRegistry(y=>x.delete(y)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,_){return m?new OffscreenCanvas(y,_):Js("canvas")}function M(y,_,U){let st=1,W=V(y);if((W.width>U||W.height>U)&&(st=U/Math.max(W.width,W.height)),st<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let et=Math.floor(st*W.width),tt=Math.floor(st*W.height);u===void 0&&(u=g(et,tt));let X=_?g(et,tt):u;return X.width=et,X.height=tt,X.getContext("2d").drawImage(y,0,0,et,tt),qt("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+et+"x"+tt+")."),X}else return"data"in y&&qt("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),y;return y}function T(y){return y.type===En&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:y.generateMipmaps}function E(y){i.generateMipmap(y)}function A(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(y,_,U,st,W,et=!1){if(y!==null){if(i[y]!==void 0)return i[y];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let tt;st&&(tt=t.get("EXT_texture_norm16"),tt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=_;if(_===i.RED&&(U===i.FLOAT&&(X=i.R32F),U===i.HALF_FLOAT&&(X=i.R16F),U===i.UNSIGNED_BYTE&&(X=i.R8),U===i.UNSIGNED_SHORT&&tt&&(X=tt.R16_EXT),U===i.SHORT&&tt&&(X=tt.R16_SNORM_EXT)),_===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.R8UI),U===i.UNSIGNED_SHORT&&(X=i.R16UI),U===i.UNSIGNED_INT&&(X=i.R32UI),U===i.BYTE&&(X=i.R8I),U===i.SHORT&&(X=i.R16I),U===i.INT&&(X=i.R32I)),_===i.RG&&(U===i.FLOAT&&(X=i.RG32F),U===i.HALF_FLOAT&&(X=i.RG16F),U===i.UNSIGNED_BYTE&&(X=i.RG8),U===i.UNSIGNED_SHORT&&tt&&(X=tt.RG16_EXT),U===i.SHORT&&tt&&(X=tt.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.RG8UI),U===i.UNSIGNED_SHORT&&(X=i.RG16UI),U===i.UNSIGNED_INT&&(X=i.RG32UI),U===i.BYTE&&(X=i.RG8I),U===i.SHORT&&(X=i.RG16I),U===i.INT&&(X=i.RG32I)),_===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.RGB8UI),U===i.UNSIGNED_SHORT&&(X=i.RGB16UI),U===i.UNSIGNED_INT&&(X=i.RGB32UI),U===i.BYTE&&(X=i.RGB8I),U===i.SHORT&&(X=i.RGB16I),U===i.INT&&(X=i.RGB32I)),_===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),U===i.UNSIGNED_INT&&(X=i.RGBA32UI),U===i.BYTE&&(X=i.RGBA8I),U===i.SHORT&&(X=i.RGBA16I),U===i.INT&&(X=i.RGBA32I)),_===i.RGB&&(U===i.UNSIGNED_SHORT&&tt&&(X=tt.RGB16_EXT),U===i.SHORT&&tt&&(X=tt.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),_===i.RGBA){let $=et?Zs:re.getTransfer(W);U===i.FLOAT&&(X=i.RGBA32F),U===i.HALF_FLOAT&&(X=i.RGBA16F),U===i.UNSIGNED_BYTE&&(X=$===ge?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&tt&&(X=tt.RGBA16_EXT),U===i.SHORT&&tt&&(X=tt.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function p(y,_){let U;return y?_===null||_===kn||_===qi?U=i.DEPTH24_STENCIL8:_===En?U=i.DEPTH32F_STENCIL8:_===Rs&&(U=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===kn||_===qi?U=i.DEPTH_COMPONENT24:_===En?U=i.DEPTH_COMPONENT32F:_===Rs&&(U=i.DEPTH_COMPONENT16),U}function w(y,_){return T(y)===!0||y.isFramebufferTexture&&y.minFilter!==Ie&&y.minFilter!==un?Math.log2(Math.max(_.width,_.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?_.mipmaps.length:1}function L(y){let _=new WeakRef(y);n.get(y).__ref=_,x.add(_),v.register(y,_,_)}function C(y){let _=n.get(y).__ref;_!==void 0&&(x.delete(_),v.unregister(_))}function B(y){F(y.target)}function q(y){Z(y.target)}function F(y){y.removeEventListener("dispose",B),C(y),ct(y),y.isVideoTexture&&h.delete(y),y.isHTMLTexture&&f.delete(y)}function Z(y){y.removeEventListener("dispose",q),C(y),ht(y)}function Q(){for(let y of x){let _=y.deref();_!==void 0&&(_.isRenderTarget===!0?Z(_):F(_))}x.clear(),f.clear()}function ct(y){let _=n.get(y);if(_.__webglInit===void 0)return;let U=y.source,st=d.get(U);if(st){let W=st[_.__cacheKey];W.usedTimes--,W.usedTimes===0&&J(y),Object.keys(st).length===0&&d.delete(U)}n.remove(y)}function J(y){let _=n.get(y);i.deleteTexture(_.__webglTexture);let U=y.source,st=d.get(U);delete st[_.__cacheKey],a.memory.textures--}function ht(y){let _=n.get(y);_.__depthDisposeCallback&&_.__depthDisposeCallback();let U=y.depthTexture;if(U&&U.renderTarget===y&&F(U),y.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(_.__webglFramebuffer[W]))for(let et=0;et<_.__webglFramebuffer[W].length;et++)i.deleteFramebuffer(_.__webglFramebuffer[W][et]);else i.deleteFramebuffer(_.__webglFramebuffer[W]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[W])}else{if(Array.isArray(_.__webglFramebuffer))for(let W=0;W<_.__webglFramebuffer.length;W++)i.deleteFramebuffer(_.__webglFramebuffer[W]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let W=0;W<_.__webglColorRenderbuffer.length;W++)_.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[W]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let st=y.textures;for(let W=0,et=st.length;W<et;W++){let tt=n.get(st[W]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),a.memory.textures--),n.remove(st[W])}n.remove(y)}let it=0;function ot(){it=0}function k(){return it}function R(y){it=y}function D(){let y=it;return y>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+s.maxTextures),it+=1,y}function P(y){let _=[];return _.push(y.wrapS),_.push(y.wrapT),_.push(y.wrapR||0),_.push(y.magFilter),_.push(y.minFilter),_.push(y.anisotropy),_.push(y.internalFormat),_.push(y.format),_.push(y.type),_.push(y.generateMipmaps),_.push(y.mipmapsAutoUpdate),_.push(y.premultiplyAlpha),_.push(y.flipY),_.push(y.unpackAlignment),_.push(y.colorSpace),_.join()}function H(y,_){let U=n.get(y);if(y.isVideoTexture&&N(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&U.__version!==y.version){let st=y.image;if(st===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{Zt(U,y,_);return}}else y.isExternalTexture&&(U.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+_)}function at(y,_){let U=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&U.__version!==y.version){Zt(U,y,_);return}else y.isExternalTexture&&(U.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+_)}function xt(y,_){let U=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&U.__version!==y.version){Zt(U,y,_);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+_)}function lt(y,_){let U=n.get(y);if(y.version>0&&U.__version!==y.version){Me(U,y,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+_)}let _t={[Sa]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[ba]:i.MIRRORED_REPEAT},bt={[Ie]:i.NEAREST,[Ja]:i.NEAREST_MIPMAP_NEAREST,[Ql]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[tu]:i.LINEAR_MIPMAP_NEAREST,[Xi]:i.LINEAR_MIPMAP_LINEAR},vt={[su]:i.NEVER,[oc]:i.ALWAYS,[ru]:i.LESS,[rc]:i.LEQUAL,[au]:i.EQUAL,[ac]:i.GEQUAL,[ou]:i.GREATER,[lu]:i.NOTEQUAL};function Gt(y,_){let U=_.magFilter,st=_.minFilter;if(_.type===En&&_.format!==Kn&&_.format!==ni&&t.has("OES_texture_float_linear")===!1&&((U!==Ie||st!==Ie&&st!==Ja)&&Jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),U=Ie,st=st!==Ie&&st!==un&&_.mipmaps.length>0?Ja:Ie),i.texParameteri(y,i.TEXTURE_WRAP_S,_t[_.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,_t[_.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,_t[_.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,bt[U]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,bt[st]),_.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,vt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ie||_.minFilter!==Ql&&_.minFilter!==Xi||_.type===En&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(y,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Ht(y,_){let U=!1;y.__webglInit===void 0&&(y.__webglInit=!0,_.addEventListener("dispose",B),L(_));let st=_.source,W=d.get(st);W===void 0&&(W={},d.set(st,W));let et=P(_);if(et!==y.__cacheKey){W[et]===void 0&&(W[et]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),W[et].usedTimes++;let tt=W[y.__cacheKey];tt!==void 0&&(W[y.__cacheKey].usedTimes--,tt.usedTimes===0&&J(_)),y.__cacheKey=et,y.__webglTexture=W[et].texture}return U}function kt(y,_,U){return Math.floor(Math.floor(y/U)/_)}function ce(y,_,U,st){let et=y.updateRanges;if(et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,U,st,_.data);else{et.sort((dt,I)=>dt.start-I.start);let tt=0;for(let dt=1;dt<et.length;dt++){let I=et[tt],nt=et[dt],ft=I.start+I.count,pt=kt(nt.start,_.width,4),St=kt(I.start,_.width,4);nt.start<=ft+1&&pt===St&&kt(nt.start+nt.count-1,_.width,4)===pt?I.count=Math.max(I.count,nt.start+nt.count-I.start):(++tt,et[tt]=nt)}et.length=tt+1;let X=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let dt=0,I=et.length;dt<I;dt++){let nt=et[dt],ft=Math.floor(nt.start/4),pt=Math.ceil(nt.count/4),St=ft%_.width,yt=Math.floor(ft/_.width),zt=pt,mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,St),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(i.TEXTURE_2D,0,St,yt,zt,mt,U,st,_.data)}y.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,X),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function Zt(y,_,U){let st=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(st=i.TEXTURE_3D);let W=Ht(y,_),et=_.source;e.bindTexture(st,y.__webglTexture,i.TEXTURE0+U);let tt=n.get(et);if(et.version!==tt.__version||W===!0){if(e.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let mt=re.getPrimaries(re.workingColorSpace),Xt=_.colorSpace===gi?null:re.getPrimaries(_.colorSpace),Ft=_.colorSpace===gi||mt===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let $=M(_.image,!1,s.maxTextureSize);$=G(_,$);let gt=r.convert(_.format,_.colorSpace),dt=r.convert(_.type),I=b(_.internalFormat,gt,dt,_.normalized,_.colorSpace,_.isVideoTexture);Gt(st,_);let nt,ft=_.mipmaps,pt=_.isVideoTexture!==!0,St=tt.__version===void 0||W===!0,yt=et.dataReady,zt=w(_,$);if(_.isDepthTexture)I=p(_.format===ni,_.type),St&&(pt?e.texStorage2D(i.TEXTURE_2D,1,I,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,I,$.width,$.height,0,gt,dt,null));else if(_.isDataTexture)if(ft.length>0){pt&&St&&e.texStorage2D(i.TEXTURE_2D,zt,I,ft[0].width,ft[0].height);for(let mt=0,Xt=ft.length;mt<Xt;mt++)nt=ft[mt],pt?yt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,nt.width,nt.height,gt,dt,nt.data):e.texImage2D(i.TEXTURE_2D,mt,I,nt.width,nt.height,0,gt,dt,nt.data);_.generateMipmaps=!1}else pt?(St&&e.texStorage2D(i.TEXTURE_2D,zt,I,$.width,$.height),yt&&ce(_,$,gt,dt)):e.texImage2D(i.TEXTURE_2D,0,I,$.width,$.height,0,gt,dt,$.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){pt&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,I,ft[0].width,ft[0].height,$.depth);for(let mt=0,Xt=ft.length;mt<Xt;mt++)if(nt=ft[mt],_.format!==Hn)if(gt!==null)if(pt){if(yt)if(_.layerUpdates.size>0){let Ft=pc(nt.width,nt.height,_.format,_.type);for(let At of _.layerUpdates){let $t=nt.data.subarray(At*Ft/nt.data.BYTES_PER_ELEMENT,(At+1)*Ft/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,At,nt.width,nt.height,1,gt,$t)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,nt.width,nt.height,$.depth,gt,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,I,nt.width,nt.height,$.depth,0,nt.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,nt.width,nt.height,$.depth,gt,dt,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,I,nt.width,nt.height,$.depth,0,gt,dt,nt.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{pt&&St&&e.texStorage2D(i.TEXTURE_2D,zt,I,ft[0].width,ft[0].height);for(let mt=0,Xt=ft.length;mt<Xt;mt++)nt=ft[mt],_.format!==Hn?gt!==null?pt?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,nt.width,nt.height,gt,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,I,nt.width,nt.height,0,nt.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?yt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,nt.width,nt.height,gt,dt,nt.data):e.texImage2D(i.TEXTURE_2D,mt,I,nt.width,nt.height,0,gt,dt,nt.data)}else if(_.isDataArrayTexture)if(pt){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,I,$.width,$.height,$.depth),yt)if(_.layerUpdates.size>0){let mt=pc($.width,$.height,_.format,_.type);for(let Xt of _.layerUpdates){let Ft=$.data.subarray(Xt*mt/$.data.BYTES_PER_ELEMENT,(Xt+1)*mt/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,$.width,$.height,1,gt,dt,Ft)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,gt,dt,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,I,$.width,$.height,$.depth,0,gt,dt,$.data);else if(_.isData3DTexture)pt?(St&&e.texStorage3D(i.TEXTURE_3D,zt,I,$.width,$.height,$.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,gt,dt,$.data)):e.texImage3D(i.TEXTURE_3D,0,I,$.width,$.height,$.depth,0,gt,dt,$.data);else if(_.isFramebufferTexture){if(St)if(pt)e.texStorage2D(i.TEXTURE_2D,zt,I,$.width,$.height);else{let mt=$.width,Xt=$.height;for(let Ft=0;Ft<zt;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,I,mt,Xt,0,gt,dt,null),mt>>=1,Xt>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let mt=i.canvas;if(mt.getAttribute("content")!=="drawable"&&mt.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==mt){mt.appendChild($),f.add(_),mt.onpaint=$t=>{let Ce=$t.changedElements;for(let ut of f)Ce.includes(ut.image)&&(ut.needsUpdate=!0)},mt.requestPaint();return}let Xt;try{Xt=mt.getElementImageDefaultSize($)}catch($t){if($t.name!=="InvalidStateError")throw $t;mt.requestPaint();return}let Ft=Math.ceil(Xt.width),At=Math.ceil(Xt.height);if(Ft===0||At===0)return;(St||y.__width!==Ft||y.__height!==At)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ft,At,0,i.RGBA,i.UNSIGNED_BYTE,null),y.__width=Ft,y.__height=At),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Ft,height:At}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ft.length>0){if(pt&&St){let mt=V(ft[0]);e.texStorage2D(i.TEXTURE_2D,zt,I,mt.width,mt.height)}for(let mt=0,Xt=ft.length;mt<Xt;mt++)nt=ft[mt],pt?yt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,gt,dt,nt):e.texImage2D(i.TEXTURE_2D,mt,I,gt,dt,nt);_.generateMipmaps=!1}else if(pt){if(St){let mt=V($);e.texStorage2D(i.TEXTURE_2D,zt,I,mt.width,mt.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,dt,$)}else e.texImage2D(i.TEXTURE_2D,0,I,gt,dt,$);T(_)&&_.mipmapsAutoUpdate===!0&&E(st),tt.__version=et.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function Me(y,_,U){if(_.image.length!==6)return;let st=Ht(y,_),W=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+U);let et=n.get(W);if(W.version!==et.__version||st===!0){e.activeTexture(i.TEXTURE0+U);let tt=re.getPrimaries(re.workingColorSpace),X=_.colorSpace===gi?null:re.getPrimaries(_.colorSpace),$=_.colorSpace===gi||tt===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let gt=_.isCompressedTexture||_.image[0].isCompressedTexture,dt=_.image[0]&&_.image[0].isDataTexture,I=[];for(let At=0;At<6;At++)!gt&&!dt?I[At]=M(_.image[At],!0,s.maxCubemapSize):I[At]=dt?_.image[At].image:_.image[At],I[At]=G(_,I[At]);let nt=I[0],ft=r.convert(_.format,_.colorSpace),pt=r.convert(_.type),St=b(_.internalFormat,ft,pt,_.normalized,_.colorSpace),yt=_.isVideoTexture!==!0,zt=et.__version===void 0||st===!0,mt=W.dataReady,Xt=w(_,nt);Gt(i.TEXTURE_CUBE_MAP,_);let Ft;if(_.isDepthTexture){if(St=p(_.format===ni,_.type),zt)if(yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,St,nt.width,nt.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,St,nt.width,nt.height,0,ft,pt,null)}else if(gt){yt&&zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,St,nt.width,nt.height);for(let At=0;At<6;At++){Ft=I[At].mipmaps;for(let $t=0;$t<Ft.length;$t++){let Ce=Ft[$t];_.format!==Hn?ft!==null?yt?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t,0,0,Ce.width,Ce.height,ft,Ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t,St,Ce.width,Ce.height,0,Ce.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t,0,0,Ce.width,Ce.height,ft,pt,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t,St,Ce.width,Ce.height,0,ft,pt,Ce.data)}}}else{if(Ft=_.mipmaps,yt&&zt){Ft.length>0&&Xt++;let At=V(I[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,St,At.width,At.height)}for(let At=0;At<6;At++)if(dt){yt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,I[At].width,I[At].height,ft,pt,I[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,St,I[At].width,I[At].height,0,ft,pt,I[At].data);for(let $t=0;$t<Ft.length;$t++){let ut=Ft[$t].image[At].image;yt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t+1,0,0,ut.width,ut.height,ft,pt,ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t+1,St,ut.width,ut.height,0,ft,pt,ut.data)}}else{yt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,ft,pt,I[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,St,ft,pt,I[At]);for(let $t=0;$t<Ft.length;$t++){let Ce=Ft[$t];yt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t+1,0,0,ft,pt,Ce.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t+1,St,ft,pt,Ce.image[At])}}}T(_)&&_.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),et.__version=W.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function fe(y,_,U,st,W,et){let tt=r.convert(U.format,U.colorSpace),X=r.convert(U.type),$=b(U.internalFormat,tt,X,U.normalized,U.colorSpace),gt=n.get(_),dt=n.get(U);if(dt.__renderTarget=_,!gt.__hasExternalTextures){let I=Math.max(1,_.width>>et),nt=Math.max(1,_.height>>et);W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?e.texImage3D(W,et,$,I,nt,_.depth,0,tt,X,null):e.texImage2D(W,et,$,I,nt,0,tt,X,null)}e.bindFramebuffer(i.FRAMEBUFFER,y),Mt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,W,dt.__webglTexture,0,me(_)):(W===i.TEXTURE_2D||W>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,W,dt.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(y,_,U){if(i.bindRenderbuffer(i.RENDERBUFFER,y),_.depthBuffer){let st=_.depthTexture,W=st&&st.isDepthTexture?st.type:null,et=p(_.stencilBuffer,W),tt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Mt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(_),et,_.width,_.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(_),et,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,et,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,y)}else{let st=_.textures;for(let W=0;W<st.length;W++){let et=st[W],tt=r.convert(et.format,et.colorSpace),X=r.convert(et.type),$=b(et.internalFormat,tt,X,et.normalized,et.colorSpace);Mt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(_),$,_.width,_.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(_),$,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,$,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ee(y,_,U){let st=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,y),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W=n.get(_.depthTexture);W.__renderTarget=_;let et=st?_.depthTexture.image[0]:_.depthTexture.image;(!W.__webglTexture||et.width!==_.width||et.height!==_.height)&&(et.width=_.width,et.height=_.height,_.depthTexture.needsUpdate=!0),st?lt(_.depthTexture,0):H(_.depthTexture,0);let tt=W.__webglTexture,X=me(_),$=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,gt=_.depthTexture.format===ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===Kn)Mt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,$,tt,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,gt,$,tt,0);else if(_.depthTexture.format===ni)Mt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,$,tt,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,gt,$,tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(y){let _=n.get(y),U=y.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==y.depthTexture){let st=y.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),st){let W=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,st.removeEventListener("dispose",W)};st.addEventListener("dispose",W),_.__depthDisposeCallback=W}_.__boundDepthTexture=st}if(y.depthTexture&&!_.__autoAllocateDepthBuffer)if(U)for(let st=0;st<6;st++)ee(_.__webglFramebuffer[st],y,st);else y.texture.mipmaps.length>0?ee(_.__webglFramebuffer[0],y,0):ee(_.__webglFramebuffer,y,0);else if(U){_.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[st]),_.__webglDepthbuffer[st]===void 0)_.__webglDepthbuffer[st]=i.createRenderbuffer(),Je(_.__webglDepthbuffer[st],y,!1);else{let W=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=_.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,et)}}else if(y.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Je(_.__webglDepthbuffer,y,!1);else{let W=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(y,_,U){let st=n.get(y);_!==void 0&&fe(st.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&We(y)}function Fe(y){let _=y.texture,U=n.get(y),st=n.get(_);y.addEventListener("dispose",q),L(y);let W=y.textures,et=y.isWebGLCubeRenderTarget===!0,tt=W.length>1;if(tt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=_.version,a.memory.textures++),et){U.__webglFramebuffer=[];for(let X=0;X<6;X++)if(_.mipmaps.length>0){U.__webglFramebuffer[X]=[];for(let $=0;$<_.mipmaps.length;$++)U.__webglFramebuffer[X][$]=i.createFramebuffer()}else U.__webglFramebuffer[X]=i.createFramebuffer()}else{if(_.mipmaps.length>0){U.__webglFramebuffer=[];for(let X=0;X<_.mipmaps.length;X++)U.__webglFramebuffer[X]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(tt)for(let X=0,$=W.length;X<$;X++){let gt=n.get(W[X]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&Mt(y)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let X=0;X<W.length;X++){let $=W[X];U.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[X]);let gt=r.convert($.format,$.colorSpace),dt=r.convert($.type),I=b($.internalFormat,gt,dt,$.normalized,$.colorSpace,y.isXRRenderTarget===!0),nt=me(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,I,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,U.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(U.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),Gt(i.TEXTURE_CUBE_MAP,_);for(let X=0;X<6;X++)if(_.mipmaps.length>0)for(let $=0;$<_.mipmaps.length;$++)fe(U.__webglFramebuffer[X][$],y,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,$);else fe(U.__webglFramebuffer[X],y,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);T(_)?E(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(tt){for(let X=0,$=W.length;X<$;X++){let gt=W[X],dt=n.get(gt),I=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(I=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(I,dt.__webglTexture),Gt(I,gt),fe(U.__webglFramebuffer,y,gt,i.COLOR_ATTACHMENT0+X,I,0),T(gt)&&E(I)}e.unbindTexture()}else{let X=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(X=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(X,st.__webglTexture),Gt(X,_),_.mipmaps.length>0)for(let $=0;$<_.mipmaps.length;$++)fe(U.__webglFramebuffer[$],y,_,i.COLOR_ATTACHMENT0,X,$);else fe(U.__webglFramebuffer,y,_,i.COLOR_ATTACHMENT0,X,0);T(_)?E(X):_.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}y.depthBuffer&&We(y)}function z(y){let _=y.textures;for(let U=0,st=_.length;U<st;U++){let W=_[U];if(T(W)&&W.mipmapsAutoUpdate===!0){let et=A(y),tt=n.get(W).__webglTexture;e.bindTexture(et,tt),E(et),e.unbindTexture()}}}let Ue=[];function he(y){if(y.samples>0){if(Mt(y)===!1){let _=y.textures,U=y.width,st=y.height,W=i.COLOR_BUFFER_BIT,et=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=n.get(y),X=_.length>1;if(X)for(let gt=0;gt<_.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,tt.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let gt=0;gt<_.length;gt++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(W|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(W|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,tt.__webglColorRenderbuffer[gt]);let dt=n.get(_[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,dt,0)}i.blitFramebuffer(0,0,U,st,0,0,U,st,W,i.NEAREST),l===!0&&(Ue.length=0,Ue.push(i.COLOR_ATTACHMENT0+gt),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&Ue.push(et),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ue))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let gt=0;gt<_.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,tt.__webglColorRenderbuffer[gt]);let dt=n.get(_[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&l){let _=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function me(y){return Math.min(s.maxSamples,y.samples)}function Mt(y){let _=n.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function N(y){let _=a.render.frame;h.get(y)!==_&&(h.set(y,_),y.update())}function G(y,_){let U=y.colorSpace,st=y.format,W=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||U!==Ys&&U!==gi&&(re.getTransfer(U)===ge?(st!==Hn||W!==xn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",U)),_}function V(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=ot,this.getTextureUnits=k,this.setTextureUnits=R,this.setTexture2D=H,this.setTexture2DArray=at,this.setTexture3D=xt,this.setTextureCube=lt,this.rebindTextures=Ne,this.setupRenderTarget=Fe,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Mt,this.dispose=Q}function dx(i,t){function e(n,s=gi){let r,a=re.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ec)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$l)return i.BYTE;if(n===tc)return i.SHORT;if(n===Rs)return i.UNSIGNED_SHORT;if(n===Ka)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===Gn)return i.HALF_FLOAT;if(n===ic)return i.ALPHA;if(n===sc)return i.RGB;if(n===Hn)return i.RGBA;if(n===Kn)return i.DEPTH_COMPONENT;if(n===ni)return i.DEPTH_STENCIL;if(n===$a)return i.RED;if(n===to)return i.RED_INTEGER;if(n===Li)return i.RG;if(n===eo)return i.RG_INTEGER;if(n===no)return i.RGBA_INTEGER;if(n===yr||n===Mr||n===Sr||n===br)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===io||n===so||n===ro||n===ao)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===so)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oo||n===lo||n===co||n===ho||n===uo||n===Er||n===fo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oo||n===lo)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===co)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ho)return r.COMPRESSED_R11_EAC;if(n===uo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Er)return r.COMPRESSED_RG11_EAC;if(n===fo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===po||n===mo||n===go||n===xo||n===_o||n===vo||n===yo||n===Mo||n===So||n===bo||n===Eo||n===wo||n===To||n===Ao)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===po)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===go)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_o)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===So)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Eo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===To)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ao)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ro||n===Co||n===Io)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ro)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Co)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Io)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Po||n===Lo||n===wr||n===Do)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Po)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Do)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var fx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,px=`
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

}`,Ec=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new cr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ti({vertexShader:fx,fragmentShader:px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _e(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wc=class extends jn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,x=null,v=typeof XRWebGLBinding<"u",m=new Ec,g={},M=e.getContextAttributes(),T=null,E=null,A=[],b=[],p=new te,w=null,L=null,C=new hn;C.viewport=new we;let B=new hn;B.viewport=new we;let q=[C,B],F=new Za,Z=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(P){let H=A[P];return H===void 0&&(H=new vs,A[P]=H),H.getTargetRaySpace()},this.getControllerGrip=function(P){let H=A[P];return H===void 0&&(H=new vs,A[P]=H),H.getGripSpace()},this.getHand=function(P){let H=A[P];return H===void 0&&(H=new vs,A[P]=H),H.getHandSpace()};function ct(P){let H=b.indexOf(P.inputSource);if(H===-1)return;let at=A[H];at!==void 0&&(at.update(P.inputSource,P.frame,c||a),at.dispatchEvent({type:P.type,data:P.inputSource}))}function J(){s.removeEventListener("select",ct),s.removeEventListener("selectstart",ct),s.removeEventListener("selectend",ct),s.removeEventListener("squeeze",ct),s.removeEventListener("squeezestart",ct),s.removeEventListener("squeezeend",ct),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",ht);for(let P=0;P<A.length;P++){let H=b[P];H!==null&&(b[P]=null,A[P].disconnect(H))}Z=null,Q=null,m.reset();for(let P in g)delete g[P];if(t.setRenderTarget(T),d=null,u=null,f=null,s=null,E=null,D.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(p.width,p.height,!1),L!==null){let P=L.camera;P.fov=L.fov,P.zoom=L.zoom,P.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(P){r=P,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(P){o=P,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(P){c=P},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(P){if(s=P,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",ct),s.addEventListener("selectstart",ct),s.addEventListener("selectend",ct),s.addEventListener("squeeze",ct),s.addEventListener("squeezestart",ct),s.addEventListener("squeezeend",ct),s.addEventListener("end",J),s.addEventListener("inputsourceschange",ht),M.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(p),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,xt=null,lt=null;M.depth&&(lt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=M.stencil?ni:Kn,xt=M.stencil?qi:kn);let _t={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(_t),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),E=new Sn(u.textureWidth,u.textureHeight,{format:Hn,type:xn,depthTexture:new fi(u.textureWidth,u.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let at={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new Sn(d.framebufferWidth,d.framebufferHeight,{format:Hn,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),D.setContext(s),D.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ht(P){for(let H=0;H<P.removed.length;H++){let at=P.removed[H],xt=b.indexOf(at);xt>=0&&(b[xt]=null,A[xt].disconnect(at))}for(let H=0;H<P.added.length;H++){let at=P.added[H],xt=b.indexOf(at);if(xt===-1){for(let _t=0;_t<A.length;_t++)if(_t>=b.length){b.push(at),xt=_t;break}else if(b[_t]===null){b[_t]=at,xt=_t;break}if(xt===-1)break}let lt=A[xt];lt&&lt.connect(at)}}function it(P,H){H===null?P.matrixWorld.copy(P.matrix):P.matrixWorld.multiplyMatrices(H.matrixWorld,P.matrix),P.matrixWorldInverse.copy(P.matrixWorld).invert()}this.updateCamera=function(P){if(s===null)return;let H=P.near,at=P.far;m.texture!==null&&(m.depthNear>0&&(H=m.depthNear),m.depthFar>0&&(at=m.depthFar)),F.near=B.near=C.near=H,F.far=B.far=C.far=at,(Z!==F.near||Q!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),Z=F.near,Q=F.far),F.layers.mask=P.layers.mask|6,C.layers.mask=F.layers.mask&-5,B.layers.mask=F.layers.mask&-3;let xt=P.parent,lt=F.cameras;it(F,xt);for(let _t=0;_t<lt.length;_t++)it(lt[_t],xt);F.projectionMatrix.copy(C.projectionMatrix),F.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&P.isPerspectiveCamera&&(L={camera:P,fov:P.fov,zoom:P.zoom}),ot(P,F,xt)};function ot(P,H,at){at===null?P.matrix.copy(H.matrixWorld):(P.matrix.copy(at.matrixWorld),P.matrix.invert(),P.matrix.multiply(H.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(H.projectionMatrix),P.projectionMatrixInverse.copy(H.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=wa*2*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(P){l=P,u!==null&&(u.fixedFoveation=P),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=P)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(P){return g[P]};let k=null;function R(P,H){if(h=H.getViewerPose(c||a),x=H,h!==null){let at=h.views;d!==null&&(t.setRenderTargetFramebuffer(E,d.framebuffer),t.setRenderTarget(E));let xt=!1;at.length!==F.cameras.length&&(F.cameras.length=0,xt=!0);for(let vt=0;vt<at.length;vt++){let Gt=at[vt],Ht=null;if(d!==null)Ht=d.getViewport(Gt);else{let ce=f.getViewSubImage(u,Gt);Ht=ce.viewport,vt===0&&(t.setRenderTargetTextures(E,ce.colorTexture,ce.depthStencilTexture),t.setRenderTarget(E))}let kt=q[vt];kt===void 0&&(kt=new hn,kt.layers.enable(vt),kt.viewport=new we,q[vt]=kt),kt.matrix.fromArray(Gt.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Gt.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),vt===0&&(F.matrix.copy(kt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),xt===!0&&F.cameras.push(kt)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let vt=f.getDepthInformation(at[0]);vt&&vt.isValid&&vt.texture&&m.init(vt,s.renderState)}if(lt&&lt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let vt=0;vt<at.length;vt++){let Gt=at[vt].camera;if(Gt){let Ht=g[Gt];Ht||(Ht=new cr,g[Gt]=Ht);let kt=f.getCameraImage(Gt);Ht.sourceTexture=kt}}}}for(let at=0;at<A.length;at++){let xt=b[at],lt=A[at];xt!==null&&lt!==void 0&&lt.update(xt,H,c||a)}k&&k(P,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),x=null}let D=new zu;D.setAnimationLoop(R),this.setAnimationLoop=function(P){k=P},this.dispose=function(){}}},mx=new de,Ju=new Qt;Ju.set(-1,0,0,0,1,0,0,0,1);function gx(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,uc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,T,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,E)):g.isMeshMatcapMaterial?(r(m,g),x(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,M,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===dn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===dn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=t.get(g),T=M.envMap,E=M.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(mx.makeRotationFromEuler(E)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ju),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=T*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===dn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let M=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xx(i,t,e,n){let s={},r={};function a(M,T){let E=T.program;n.uniformBlockBinding(M,E,s[M.id])}function o(M,T){let E=s[M.id];E===void 0&&(x(M),E=l(M),s[M.id]=E,M.addEventListener("dispose",m));let A=T.program;n.updateUBOMapping(M,A);let b=t.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function l(M){let T=i.createBuffer(),E=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,E,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(M){let T=s[M.id],E=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,p=E.length;b<p;b++){let w=E[b];if(Array.isArray(w))for(let L=0,C=w.length;L<C;L++)h(w[L],b,L,A);else h(w,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,T,E,A){if(u(M,T,E,A)===!0){let b=M.__offset,p=M.value;if(Array.isArray(p)){let w=0;for(let L=0;L<p.length;L++){let C=p[L],B=v(C,!0);f(C,M.__data,w),w+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function f(M,T,E){typeof M=="number"||typeof M=="boolean"?T[E]=M:M.isMatrix3?(T[E]=M.elements[0],T[E+1]=M.elements[1],T[E+2]=M.elements[2],T[E+3]=0,T[E+4]=M.elements[3],T[E+5]=M.elements[4],T[E+6]=M.elements[5],T[E+7]=0,T[E+8]=M.elements[6],T[E+9]=M.elements[7],T[E+10]=M.elements[8],T[E+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-E),E):M.toArray(T,E)}function u(M,T,E,A){let b=M.value,p=T+"_"+E;if(Array.isArray(b)){A[p]===void 0&&(A[p]=[]);let w=A[p],L=!1;for(let C=0;C<b.length;C++)d(b[C],w,C)===!0&&(L=!0);return L}return d(b,A,p)}function d(M,T,E){if(T[E]===void 0)return typeof M=="number"||typeof M=="boolean"?T[E]=M:ArrayBuffer.isView(M)?T[E]=M.slice():T[E]=M.clone(),!0;{let A=T[E];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return T[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function x(M){let T=M.uniforms,E=0,A=16;for(let p=0,w=T.length;p<w;p++){let L=Array.isArray(T[p])?T[p]:[T[p]];for(let C=0,B=L.length;C<B;C++){let q=L[C],F=Array.isArray(q.value)?q.value:[q.value],Z=Array.isArray(T[p])||Array.isArray(q.value),Q=E;for(let J=0,ht=F.length;J<ht;J++){let it=F[J],ot=v(it,Z),k=E%A,R=k%ot.boundary,D=k+R;E+=R,D!==0&&A-D<ot.storage&&(E+=A-D),J===0&&(Q=E),E+=ot.storage}let ct=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new ct((E-Q)/Float32Array.BYTES_PER_ELEMENT),q.__offset=Q}}let b=E%A;return b>0&&(E+=A-b),M.__size=E,M.__cache={},this}function v(M,T){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(M){let T=M.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}var _x=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function vx(){return ii===null&&(ii=new nr(_x,16,16,Li,Gn),ii.name="DFG_LUT",ii.minFilter=un,ii.magFilter=un,ii.wrapS=Zn,ii.wrapT=Zn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var Go=class{constructor(t={}){let{canvas:e=hu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=xn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let v=d,m=new Set([no,eo,to]),g=new Set([xn,kn,Rs,qi,ja,Qa]),M=new Uint32Array(4),T=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,p=[],w=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,B=!1,q=null,F=null,Z=null,Q=null;this._outputColorSpace=De;let ct=0,J=0,ht=null,it=-1,ot=null,k=new we,R=new we,D=null,P=new Yt(0),H=0,at=e.width,xt=e.height,lt=1,_t=null,bt=null,vt=new we(0,0,at,xt),Gt=new we(0,0,at,xt),Ht=!1,kt=new wi,ce=new Ca,Zt=!1,Me=!1,fe=new de,Je=new Y,ee=new we,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Fe(){return ht===null?lt:1}let z=n;function Ue(S,O){return e.getContext(S,O)}let he,me,Mt,N,G,V,y,_,U,st,W,et,tt,X,$,gt,dt,I,nt,ft,pt,St,yt;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",At,!1),z===null){let O="webgl2";if(z=Ue(O,S),z===null)throw Ue(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}zt()}catch(S){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Jt("WebGLRenderer: "+S.message),S}function zt(){he=new I0(z),he.init(),pt=new dx(z,he),me=new v0(z,he,t,pt),Mt=new hx(z,he),me.reversedDepthBuffer&&u&&Mt.buffers.depth.setReversed(!0),F=z.createFramebuffer(),Z=z.createFramebuffer(),Q=z.createFramebuffer(),N=new D0(z),G=new Kg,V=new ux(z,he,Mt,G,me,pt,N),y=new C0(C),_=new Lf(z),St=new x0(z,_),U=new P0(z,_,N,St),st=new U0(z,U,_,St,N),I=new N0(z,me,V),$=new y0(G),W=new Jg(C,y,he,me,St,$),et=new gx(C,G),tt=new Qg,X=new sx(he),dt=new g0(C,y,Mt,st,x,l),gt=new cx(C,st,me),yt=new xx(z,N,me,Mt),nt=new _0(z,he,N),ft=new L0(z,he,N),N.programs=W.programs,C.capabilities=me,C.extensions=he,C.properties=G,C.renderLists=tt,C.shadowMap=gt,C.state=Mt,C.info=N}v!==xn&&(L=new O0(v,e.width,e.height,o,s,r));let mt=new wc(C,z);this.xr=mt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let S=he.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=he.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(S){S===void 0||S===lt||(lt=S,this.setSize(at,xt,!1))},this.getSize=function(S){return S.set(at,xt)},this.setSize=function(S,O,rt=!0){if(mt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}at=S,xt=O,e.width=Math.floor(S*lt),e.height=Math.floor(O*lt),rt===!0&&(e.style.width=S+"px",e.style.height=O+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(at*lt,xt*lt).floor()},this.setDrawingBufferSize=function(S,O,rt){at=S,xt=O,lt=rt,e.width=Math.floor(S*rt),e.height=Math.floor(O*rt),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,S,O)},this.setEffects=function(S){if(v===xn){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let O=0;O<S.length;O++)if(S[O].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(k)},this.getViewport=function(S){return S.copy(vt)},this.setViewport=function(S,O,rt,K){S.isVector4?vt.set(S.x,S.y,S.z,S.w):vt.set(S,O,rt,K),Mt.viewport(k.copy(vt).multiplyScalar(Fe()).round())},this.getScissor=function(S){return S.copy(Gt)},this.setScissor=function(S,O,rt,K){S.isVector4?Gt.set(S.x,S.y,S.z,S.w):Gt.set(S,O,rt,K),Mt.scissor(R.copy(Gt).multiplyScalar(Fe()).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(S){Mt.setScissorTest(Ht=S)},this.setOpaqueSort=function(S){_t=S},this.setTransparentSort=function(S){bt=S},this.getClearColor=function(S){return S.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor(...arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha(...arguments)},this.clear=function(S=!0,O=!0,rt=!0){let K=0;if(S){let j=!1;if(ht!==null){let wt=ht.texture.format;j=m.has(wt)}if(j){let wt=ht.texture.type,Nt=g.has(wt),Tt=dt.getClearColor(),Lt=dt.getClearAlpha(),Wt=Tt.r,Kt=Tt.g,se=Tt.b;Nt?(M[0]=Wt,M[1]=Kt,M[2]=se,M[3]=Lt,z.clearBufferuiv(z.COLOR,0,M)):(T[0]=Wt,T[1]=Kt,T[2]=se,T[3]=Lt,z.clearBufferiv(z.COLOR,0,T))}else K|=z.COLOR_BUFFER_BIT}O&&(K|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(K|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&z.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),q=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",At,!1),L!==null&&L.dispose(),dt.dispose(),tt.dispose(),X.dispose(),V.dispose(),G.dispose(),y.dispose(),st.dispose(),U.dispose(),St.dispose(),yt.dispose(),W.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Dt),mt.removeEventListener("sessionend",jt),Vt.stop()};function Xt(S){S.preventDefault(),cc("WebGLRenderer: Context Lost."),B=!0}function Ft(){cc("WebGLRenderer: Context Restored."),B=!1;let S=N.autoReset,O=gt.enabled,rt=gt.autoUpdate,K=gt.needsUpdate,j=gt.type;zt(),N.autoReset=S,gt.enabled=O,gt.autoUpdate=rt,gt.needsUpdate=K,gt.type=j}function At(S){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function $t(S){let O=S.target;O.removeEventListener("dispose",$t),Ce(O)}function Ce(S){ut(S),G.remove(S)}function ut(S){let O=G.get(S).programs;O!==void 0&&(O.forEach(function(rt){W.releaseProgram(rt)}),(S.isShaderMaterial||S.isNodeMaterial)&&W.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,rt,K,j,wt){O===null&&(O=We);let Nt=j.isMesh&&j.matrixWorld.determinantAffine()<0,Tt=Gd(S,O,rt,K,j);Mt.setMaterial(K,Nt);let Lt=rt.index,Wt=1;if(K.wireframe===!0){if(Lt=U.getWireframeAttribute(rt),Lt===void 0)return;Wt=2}let Kt=rt.drawRange,se=rt.attributes.position,Bt=Kt.start*Wt,ie=(Kt.start+Kt.count)*Wt;wt!==null&&(Bt=Math.max(Bt,wt.start*Wt),ie=Math.min(ie,(wt.start+wt.count)*Wt)),Lt!==null?(Bt=Math.max(Bt,0),ie=Math.min(ie,Lt.count)):se!=null&&(Bt=Math.max(Bt,0),ie=Math.min(ie,se.count));let Le=ie-Bt;if(Le<0||Le===1/0)return;St.setup(j,K,Tt,rt,Lt);let Ee,Se=nt;if(Lt!==null&&(Ee=_.get(Lt),Se=ft,Se.setIndex(Ee)),j.isMesh)K.wireframe===!0?(Mt.setLineWidth(K.wireframeLinewidth*Fe()),Se.setMode(z.LINES)):Se.setMode(z.TRIANGLES);else if(j.isLine){let Ke=K.linewidth;Ke===void 0&&(Ke=1),Mt.setLineWidth(Ke*Fe()),j.isLineSegments?Se.setMode(z.LINES):j.isLineLoop?Se.setMode(z.LINE_LOOP):Se.setMode(z.LINE_STRIP)}else j.isPoints?Se.setMode(z.POINTS):j.isSprite&&Se.setMode(z.TRIANGLES);if(j.isBatchedMesh)if(he.get("WEBGL_multi_draw"))Se.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Ke=j._multiDrawStarts,Ut=j._multiDrawCounts,cn=j._multiDrawCount,pe=Lt?_.get(Lt).bytesPerElement:1,Ui=G.get(K).currentProgram.getUniforms();for(let je=0;je<cn;je++)Ui.setValue(z,"_gl_DrawID",je),Se.render(Ke[je]/pe,Ut[je])}else if(j.isInstancedMesh)Se.renderInstances(Bt,Le,j.count);else if(rt.isInstancedBufferGeometry){let Ke=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Ut=Math.min(rt.instanceCount,Ke);Se.renderInstances(Bt,Le,Ut)}else Se.render(Bt,Le)};function Et(S,O,rt,K){q!==null&&S.isNodeMaterial&&q.setObject(K,S),Zt===!0&&$.setState(S,rt,!1),S.transparent===!0&&S.side===fn&&S.forceSinglePass===!1?(S.side=dn,S.needsUpdate=!0,vi(S,O,K),S.side=Ii,S.needsUpdate=!0,vi(S,O,K),S.side=fn):vi(S,O,K)}this.compile=function(S,O,rt=null){rt===null&&(rt=S),q!==null&&q.renderStart(S,O,rt),b=X.get(rt),b.init(O),w.push(b),rt.traverseVisible(function(j){j.isLight&&j.layers.test(O.layers)&&(b.pushLight(j),j.castShadow&&b.pushShadow(j))}),S!==rt&&S.traverseVisible(function(j){j.isLight&&j.layers.test(O.layers)&&(b.pushLight(j),j.castShadow&&b.pushShadow(j))}),b.setupLights(),q!==null&&q.updateLights(b.state.lightsArray),Me=this.localClippingEnabled,Zt=$.init(this.clippingPlanes,Me),Zt===!0&&$.setGlobalState(this.clippingPlanes,O),q!==null&&gt.render(b.state.shadowsArray,rt,O);let K=new Set;return S.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let wt=j.material;if(wt)if(Array.isArray(wt))for(let Nt=0;Nt<wt.length;Nt++){let Tt=wt[Nt];Et(Tt,rt,O,j),K.add(Tt)}else Et(wt,rt,O,j),K.add(wt)}),b=w.pop(),q!==null&&q.renderEnd(),K},this.compileAsync=function(S,O,rt=null){let K=this.compile(S,O,rt);return new Promise(j=>{function wt(){if(K.forEach(function(Nt){let Lt=G.get(Nt).currentProgram;(Lt===void 0||Lt.isReady())&&K.delete(Nt)}),K.size===0){j(S);return}setTimeout(wt,10)}he.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Ct=null;function Rt(S){Ct&&Ct(S)}function Dt(){Vt.stop()}function jt(){Vt.start()}let Vt=new zu;Vt.setAnimationLoop(Rt),typeof self<"u"&&Vt.setContext(self),this.setAnimationLoop=function(S){Ct=S,mt.setAnimationLoop(S),S===null?Vt.stop():Vt.start()},mt.addEventListener("sessionstart",Dt),mt.addEventListener("sessionend",jt),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;q!==null&&q.renderStart(S,O);let rt=mt.enabled===!0&&mt.isPresenting===!0,K=L!==null&&(ht===null||rt)&&L.begin(C,ht);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(O),O=mt.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,O,ht),b=X.get(S,w.length),b.init(O),b.state.textureUnits=V.getTextureUnits(),w.push(b),fe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ce.setFromArrayCamera(O):kt.setFromProjectionMatrix(fe,Cn,O.reversedDepth),Me=this.localClippingEnabled,Zt=$.init(this.clippingPlanes,Me),A=tt.get(S,p.length),A.init(),p.push(A),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let Nt=C.xr.getDepthSensingMesh();Nt!==null&&Te(Nt,O,-1/0,C.sortObjects)}Te(S,O,0,C.sortObjects),A.finish(),q!==null&&q.updateLights(b.state.lightsArray),C.sortObjects===!0&&A.sort(_t,bt),Ne=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Ne&&dt.addToRenderList(A,S),this.info.autoReset===!0&&this.info.reset(),Zt===!0&&$.beginShadows();let j=b.state.shadowsArray;if(gt.render(j,S,O),Zt===!0&&$.endShadows(),(K&&L.hasRenderPass())===!1){let Nt=A.opaque,Tt=A.transmissive;if(b.setupLights(),O.isArrayCamera){let Lt=O.cameras;if(Tt.length>0)for(let Wt=0,Kt=Lt.length;Wt<Kt;Wt++){let se=Lt[Wt];an(Nt,Tt,S,se)}Ne&&dt.render(S);for(let Wt=0,Kt=Lt.length;Wt<Kt;Wt++){let se=Lt[Wt];Ye(A,S,se,se.viewport)}}else Tt.length>0&&an(Nt,Tt,S,O),Ne&&dt.render(S),Ye(A,S,O)}ht!==null&&J===0&&(V.updateMultisampleRenderTarget(ht),V.updateRenderTargetMipmap(ht)),K&&L.end(C),S.isScene===!0&&S.onAfterRender(C,S,O),St.resetDefaultState(),it=-1,ot=null,w.pop(),w.length>0?(b=w[w.length-1],V.setTextureUnits(b.state.textureUnits),Zt===!0&&$.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,p.pop(),p.length>0?A=p[p.length-1]:A=null,q!==null&&q.renderEnd()};function Te(S,O,rt,K){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)rt=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)b.pushLight(S),S.castShadow&&b.pushShadow(S);else if(S.isSprite){let Nt=O.isArrayCamera?ce:kt;if(!S.frustumCulled||S.intersectsFrustum(Nt)){K&&ee.setFromMatrixPosition(S.matrixWorld).applyMatrix4(fe);let Tt=st.update(S),Lt=S.material;Lt.visible&&A.push(S,Tt,Lt,rt,ee.z,null,O)}}else if(S.isMesh||S.isLine||S.isPoints){let Nt=O.isArrayCamera?ce:kt;if(!S.frustumCulled||S.intersectsFrustum(Nt)){let Tt=st.update(S),Lt=S.material;if(K&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ee.copy(S.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),ee.copy(Tt.boundingSphere.center)),ee.applyMatrix4(S.matrixWorld).applyMatrix4(fe)),Array.isArray(Lt)){let Wt=Tt.groups;for(let Kt=0,se=Wt.length;Kt<se;Kt++){let Bt=Wt[Kt],ie=Lt[Bt.materialIndex];ie&&ie.visible&&A.push(S,Tt,ie,rt,ee.z,Bt,O)}}else Lt.visible&&A.push(S,Tt,Lt,rt,ee.z,null,O)}}}let wt=S.children;for(let Nt=0,Tt=wt.length;Nt<Tt;Nt++)Te(wt[Nt],O,rt,K)}function Ye(S,O,rt,K){let{opaque:j,transmissive:wt,transparent:Nt}=S;b.setupLightsView(rt),Zt===!0&&$.setGlobalState(C.clippingPlanes,rt),K&&Mt.viewport(k.copy(K)),j.length>0&&An(j,O,rt),wt.length>0&&An(wt,O,rt),Nt.length>0&&An(Nt,O,rt),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function an(S,O,rt,K){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[K.id]===void 0){let Bt=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[K.id]=new Sn(1,1,{generateMipmaps:!0,type:Bt?Gn:xn,minFilter:Xi,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let wt=b.state.transmissionRenderTarget[K.id],Nt=K.viewport||k;wt.setSize(Nt.z*C.transmissionResolutionScale,Nt.w*C.transmissionResolutionScale);let Tt=C.getRenderTarget(),Lt=C.getActiveCubeFace(),Wt=C.getActiveMipmapLevel();C.setRenderTarget(wt),C.getClearColor(P),H=C.getClearAlpha(),H<1&&C.setClearColor(16777215,.5),C.clear(),Ne&&dt.render(rt);let Kt=C.toneMapping;C.toneMapping=ei;let se=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),b.setupLightsView(K),Zt===!0&&$.setGlobalState(C.clippingPlanes,K),An(S,rt,K),V.updateMultisampleRenderTarget(wt),V.updateRenderTargetMipmap(wt),he.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let ie=0,Le=O.length;ie<Le;ie++){let Ee=O[ie],{object:Se,geometry:Ke,material:Ut,group:cn}=Ee;if(Ut.side===fn&&Se.layers.test(K.layers)){let pe=Ut.side;Ut.side=dn,Ut.needsUpdate=!0,on(Se,rt,K,Ke,Ut,cn),Ut.side=pe,Ut.needsUpdate=!0,Bt=!0}}Bt===!0&&(V.updateMultisampleRenderTarget(wt),V.updateRenderTargetMipmap(wt))}C.setRenderTarget(Tt,Lt,Wt),C.setClearColor(P,H),se!==void 0&&(K.viewport=se),C.toneMapping=Kt}function An(S,O,rt){let K=O.isScene===!0?O.overrideMaterial:null;for(let j=0,wt=S.length;j<wt;j++){let Nt=S[j],{object:Tt,geometry:Lt,group:Wt}=Nt,Kt=Nt.material;Kt.allowOverride===!0&&K!==null&&(Kt=K),Tt.layers.test(rt.layers)&&on(Tt,O,rt,Lt,Kt,Wt)}}function on(S,O,rt,K,j,wt){q!==null&&j.isNodeMaterial&&q.setObject(S,j),S.onBeforeRender(C,O,rt,K,j,wt),S.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),j.onBeforeRender(C,O,rt,K,S,wt),j.transparent===!0&&j.side===fn&&j.forceSinglePass===!1?(j.side=dn,j.needsUpdate=!0,C.renderBufferDirect(rt,O,K,j,S,wt),j.side=Ii,j.needsUpdate=!0,C.renderBufferDirect(rt,O,K,j,S,wt),j.side=fn):C.renderBufferDirect(rt,O,K,j,S,wt),S.onAfterRender(C,O,rt,K,j,wt)}function ln(S){let O=0;for(let rt of S)rt.texture!==null&&O++;return O}function vi(S,O,rt){O.isScene!==!0&&(O=We);let K=G.get(S),j=b.state.lights,wt=b.state.shadowsArray,Nt=j.state.version,Tt=W.getParameters(S,j.state,wt,O,rt,b.state.lightProbeGridArray),Lt=W.getProgramCacheKey(Tt),Wt=K.programs;K.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?O.environment:null,K.fog=O.fog;let Kt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;K.envMap=y.get(S.envMap||K.environment,Kt),K.envMapRotation=K.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,Wt===void 0&&(S.addEventListener("dispose",$t),Wt=new Map,K.programs=Wt,K.programVariants=new Map);let se=Wt.get(Lt);if(se!==void 0){if(K.currentProgram===se&&K.lightsStateVersion===Nt)return Zc(S,Tt),se}else Tt.uniforms=W.getUniforms(S),q!==null&&S.isNodeMaterial&&q.build(S,rt,Tt),S.onBeforeCompile(Tt,C),se=W.acquireProgram(Tt,Lt),Wt.set(Lt,se),K.uniforms=Tt.uniforms;let Bt=K.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Bt.clippingPlanes=$.uniform),Zc(S,Tt),K.needsLights=Vd(S),K.lightsStateVersion=Nt,K.needsLights&&(Bt.ambientLightColor.value=j.state.ambient,Bt.sunLights.value=j.state.sun,Bt.sunLightShadows.value=j.state.sunShadow,Bt.directionalLights.value=j.state.directional,Bt.directionalLightShadows.value=j.state.directionalShadow,Bt.spotLights.value=j.state.spot,Bt.spotLightShadows.value=j.state.spotShadow,Bt.rectAreaLights.value=j.state.rectArea,Bt.ltc_1.value=j.state.rectAreaLTC1,Bt.ltc_2.value=j.state.rectAreaLTC2,Bt.pointLights.value=j.state.point,Bt.pointLightShadows.value=j.state.pointShadow,Bt.hemisphereLights.value=j.state.hemi,Bt.sunShadowMatrix.value=j.state.sunShadowMatrix,Bt.sunShadowCascade.value=j.state.sunShadowCascade,Bt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Bt.spotLightMatrix.value=j.state.spotLightMatrix,Bt.spotLightMap.value=j.state.spotLightMap,Bt.pointShadowMatrix.value=j.state.pointShadowMatrix),K.numLightProbeGrids=ln(b.state.lightProbeGridArray),K.currentProgram=se,K.uniformsList=null,se}function $i(S,O,rt,K,j){let wt=G.get(S),Nt=wt.currentProgram.id+","+K+","+j,Tt=wt.programVariants.get(Nt);return Tt===void 0?(Tt=vi(S,O,rt),wt.programVariants.set(Nt,Tt)):(wt.currentProgram=Tt,wt.uniformsList=null,wt.outputColorSpace=K,wt.toneMapping=j),Tt}function Yc(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=Cs.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function Zc(S,O){let rt=G.get(S);rt.outputColorSpace=O.outputColorSpace,rt.batching=O.batching,rt.batchingColor=O.batchingColor,rt.instancing=O.instancing,rt.instancingColor=O.instancingColor,rt.instancingMorph=O.instancingMorph,rt.skinning=O.skinning,rt.morphTargets=O.morphTargets,rt.morphNormals=O.morphNormals,rt.morphColors=O.morphColors,rt.morphTargetsCount=O.morphTargetsCount,rt.numClippingPlanes=O.numClippingPlanes,rt.numIntersection=O.numClipIntersection,rt.vertexAlphas=O.vertexAlphas,rt.vertexTangents=O.vertexTangents,rt.toneMapping=O.toneMapping}function Gd(S,O,rt,K,j){O.isScene!==!0&&(O=We),V.resetTextureUnits();let wt=O.fog,Nt=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?O.environment:null,Tt=ht===null?C.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:re.workingColorSpace,Lt=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Wt=y.get(K.envMap||Nt,Lt),Kt=K.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,se=!!rt.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Bt=!!rt.morphAttributes.position,ie=!!rt.morphAttributes.normal,Le=!!rt.morphAttributes.color,Ee=ei;K.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Ee=C.toneMapping);let Se=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Ke=Se!==void 0?Se.length:0,Ut=G.get(K),cn=b.state.lights;if(Zt===!0&&(Me===!0||S!==ot)){let Ae=S===ot&&K.id===it;$.setState(K,S,Ae)}let pe=!1,Ui=!1;K.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==cn.state.version||j.isBatchedMesh&&Ut.batching===!1||!j.isBatchedMesh&&Ut.batching===!0||j.isBatchedMesh&&Ut.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ut.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ut.instancing===!1||!j.isInstancedMesh&&Ut.instancing===!0||j.isSkinnedMesh&&Ut.skinning===!1||!j.isSkinnedMesh&&Ut.skinning===!0||j.isInstancedMesh&&Ut.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ut.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ut.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ut.instancingMorph===!1&&j.morphTexture!==null||Ut.envMap!==Wt||K.fog===!0&&Ut.fog!==wt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==$.numPlanes||Ut.numIntersection!==$.numIntersection)||Ut.vertexAlphas!==Kt||Ut.vertexTangents!==se||Ut.morphTargets!==Bt||Ut.morphNormals!==ie||Ut.morphColors!==Le||Ut.morphTargetsCount!==Ke||Ut.numLightProbeGrids!==ln(b.state.lightProbeGridArray)?pe=!0:(Ut.outputColorSpace!==Tt||Ut.toneMapping!==Ee)&&(Ui=!0):(pe=!0,Ut.__version=K.version);let je=Ut.currentProgram;(pe===!0||Ui===!0)&&(je=Ui===!0?$i(K,O,j,Tt,Ee):vi(K,O,j),q&&K.isNodeMaterial&&q.onUpdateProgram(K,je,Ut));let Fr=!1,yi=!1,Fi=!1,ue=je.getUniforms(),Xe=Ut.uniforms;if(Mt.useProgram(je.program)&&(Fr=!0,yi=!0,Fi=!0),K.id!==it&&(it=K.id,yi=!0),Fr||ot!==S){Mt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ue.setValue(z,"projectionMatrix",S.projectionMatrix),ue.setValue(z,"viewMatrix",S.matrixWorldInverse);let ze=ue.map.cameraPosition;ze!==void 0&&ze.setValue(z,Je.setFromMatrixPosition(S.matrixWorld)),me.logarithmicDepthBuffer&&ue.setValue(z,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ue.setValue(z,"isOrthographic",S.isOrthographicCamera===!0),ot!==S&&(ot=S,yi=!0,Fi=!0)}if(Ut.needsLights&&(cn.state.sunShadowMap.length>0&&ue.setValue(z,"sunShadowMap",cn.state.sunShadowMap,V),cn.state.directionalShadowMap.length>0&&ue.setValue(z,"directionalShadowMap",cn.state.directionalShadowMap,V),cn.state.spotShadowMap.length>0&&ue.setValue(z,"spotShadowMap",cn.state.spotShadowMap,V),cn.state.pointShadowMap.length>0&&ue.setValue(z,"pointShadowMap",cn.state.pointShadowMap,V)),j.isSkinnedMesh){ue.setOptional(z,j,"bindMatrix"),ue.setOptional(z,j,"bindMatrixInverse");let Ae=j.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),ue.setValue(z,"boneTexture",Ae.boneTexture,V))}j.isBatchedMesh&&(ue.setOptional(z,j,"batchingTexture"),ue.setValue(z,"batchingTexture",j._matricesTexture,V),ue.setOptional(z,j,"batchingIdTexture"),ue.setValue(z,"batchingIdTexture",j._indirectTexture,V),ue.setOptional(z,j,"batchingColorTexture"),j._colorsTexture!==null&&ue.setValue(z,"batchingColorTexture",j._colorsTexture,V));let Dn=rt.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&I.update(j,rt,je),(yi||Ut.receiveShadow!==j.receiveShadow)&&(Ut.receiveShadow=j.receiveShadow,ue.setValue(z,"receiveShadow",j.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&O.environment!==null&&(Xe.envMapIntensity.value=O.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=vx()),yi){if(ue.setValue(z,"toneMappingExposure",C.toneMappingExposure),Ut.needsLights&&Hd(Xe,Fi),wt&&K.fog===!0&&et.refreshFogUniforms(Xe,wt),et.refreshMaterialUniforms(Xe,K,lt,xt,b.state.transmissionRenderTarget[S.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let Ae=E,ze=0;for(let Xn of b.state.lightProbeGridArray)Xn.texture!==null&&(Ae.textures[ze]=Xn.texture,Ae.min[ze]=Xn.boundingBox.min,Ae.max[ze]=Xn.boundingBox.max,Ae.resolution[ze]=Xn.resolution,Ae.intensity[ze]=Xn.intensity,ze++);for(let Xn in Ae)Ae[Xn].length=ze;Xe.probesSH.value=Ae.textures,Xe.probesMin.value=Ae.min,Xe.probesMax.value=Ae.max,Xe.probesResolution.value=Ae.resolution,Xe.probesIntensity.value=Ae.intensity}Cs.upload(z,Yc(Ut),Xe,V)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Cs.upload(z,Yc(Ut),Xe,V),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ue.setValue(z,"center",j.center),ue.setValue(z,"modelViewMatrix",j.modelViewMatrix),ue.setValue(z,"normalMatrix",j.normalMatrix),ue.setValue(z,"modelMatrix",j.matrixWorld),K.uniformsGroups!==void 0){let Ae=K.uniformsGroups;for(let ze=0,Xn=Ae.length;ze<Xn;ze++){let Kc=Ae[ze];yt.update(Kc,je),yt.bind(Kc,je)}}return je}function Hd(S,O){S.ambientLightColor.needsUpdate=O,S.sunLights.needsUpdate=O,S.sunLightShadows.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function Vd(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return ct},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return ht},this.setRenderTargetTextures=function(S,O,rt){let K=G.get(S);K.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),G.get(S.texture).__webglTexture=O,G.get(S.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:rt,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,O){let rt=G.get(S);rt.__webglFramebuffer=O,rt.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,rt=0){ht=S,ct=O,J=rt;let K=null,j=!1,wt=!1;if(S){let Tt=G.get(S);if(Tt.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(z.FRAMEBUFFER,Tt.__webglFramebuffer),k.copy(S.viewport),R.copy(S.scissor),D=S.scissorTest,Mt.viewport(k),Mt.scissor(R),Mt.setScissorTest(D),it=-1;return}else if(Tt.__webglFramebuffer===void 0)V.setupRenderTarget(S);else if(Tt.__hasExternalTextures)V.rebindTextures(S,G.get(S.texture).__webglTexture,G.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Kt=S.depthTexture;if(Tt.__boundDepthTexture!==Kt){if(Kt!==null&&G.has(Kt)&&(S.width!==Kt.image.width||S.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");V.setupDepthRenderbuffer(S)}}let Lt=S.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(wt=!0);let Wt=G.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Wt[O])?K=Wt[O][rt]:K=Wt[O],j=!0):S.samples>0&&V.useMultisampledRTT(S)===!1?K=G.get(S).__webglMultisampledFramebuffer:Array.isArray(Wt)?K=Wt[rt]:K=Wt,k.copy(S.viewport),R.copy(S.scissor),D=S.scissorTest}else k.copy(vt).multiplyScalar(lt).round(),R.copy(Gt).multiplyScalar(lt).round(),D=Ht;if(rt!==0&&(K=F),Mt.bindFramebuffer(z.FRAMEBUFFER,K)&&Mt.drawBuffers(S,K),Mt.viewport(k),Mt.scissor(R),Mt.setScissorTest(D),j){let Tt=G.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,Tt.__webglTexture,rt)}else if(wt){let Tt=O;for(let Lt=0;Lt<S.textures.length;Lt++){let Wt=G.get(S.textures[Lt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Lt,Wt.__webglTexture,rt,Tt)}}else if(S!==null&&rt!==0){let Tt=G.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Tt.__webglTexture,rt)}it=-1};function Jc(S){let O=G.get(S);return(O.__readFormat!==S.format||O.__readType!==S.type)&&(O.__readFormat=S.format,O.__readType=S.type,O.__formatReadable=me.textureFormatReadable(S.format),O.__typeReadable=me.textureTypeReadable(S.type)),O}this.readRenderTargetPixels=function(S,O,rt,K,j,wt,Nt,Tt=0){if(!(S&&S.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=G.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Nt!==void 0&&(Lt=Lt[Nt]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let Wt=Mt.getBoundFramebuffer(z.READ_FRAMEBUFFER);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,Lt);try{let Kt=S.textures[Tt],se=Kt.format,Bt=Kt.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Tt);let ie=Jc(Kt);if(ie.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-K&&rt>=0&&rt<=S.height-j&&z.readPixels(O,rt,K,j,pt.convert(se),pt.convert(Bt),wt)}finally{Mt.bindFramebuffer(z.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(S,O,rt,K,j,wt,Nt,Tt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=G.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Nt!==void 0&&(Lt=Lt[Nt]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(O>=0&&O<=S.width-K&&rt>=0&&rt<=S.height-j){let Wt=Mt.getBoundFramebuffer(z.READ_FRAMEBUFFER);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,Lt);let Kt=S.textures[Tt],se=Kt.format,Bt=Kt.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Tt);let ie=Jc(Kt);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Le=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Le),z.bufferData(z.PIXEL_PACK_BUFFER,wt.byteLength,z.STREAM_READ),z.readPixels(O,rt,K,j,pt.convert(se),pt.convert(Bt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),Mt.bindFramebuffer(z.READ_FRAMEBUFFER,Wt);let Ee=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await du(z,Ee,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Le),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,wt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Le),z.deleteSync(Ee),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,O=null,rt=0){let K=Math.pow(2,-rt),j=Math.floor(S.image.width*K),wt=Math.floor(S.image.height*K),Nt=O!==null?O.x:0,Tt=O!==null?O.y:0;V.setTexture2D(S,0),Mt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,rt,0,0,Nt,Tt,j,wt),Mt.unbindTexture()},this.copyTextureToTexture=function(S,O,rt=null,K=null,j=0,wt=0){let Nt,Tt,Lt,Wt,Kt,se,Bt,ie,Le,Ee=S.isCompressedTexture?S.mipmaps[wt]:S.image;if(rt!==null)Nt=rt.max.x-rt.min.x,Tt=rt.max.y-rt.min.y,Lt=rt.isBox3?rt.max.z-rt.min.z:1,Wt=rt.min.x,Kt=rt.min.y,se=rt.isBox3?rt.min.z:0;else{let ue=Math.pow(2,-j);Nt=Math.floor(S.width*ue),Tt=Math.floor(S.height*ue),S.isDataArrayTexture?Lt=Ee.depth:S.isData3DTexture?Lt=Math.floor(Ee.depth*ue):Lt=1,Wt=0,Kt=0,se=0}K!==null?(Bt=K.x,ie=K.y,Le=K.z):(Bt=0,ie=0,Le=0);let Se=pt.convert(O.format),Ke=pt.convert(O.type),Ut;O.isData3DTexture?(V.setTexture3D(O,0),Ut=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(V.setTexture2DArray(O,0),Ut=z.TEXTURE_2D_ARRAY):(V.setTexture2D(O,0),Ut=z.TEXTURE_2D),Mt.activeTexture(z.TEXTURE0),Mt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),Mt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Mt.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let cn=Mt.getParameter(z.UNPACK_ROW_LENGTH),pe=Mt.getParameter(z.UNPACK_IMAGE_HEIGHT),Ui=Mt.getParameter(z.UNPACK_SKIP_PIXELS),je=Mt.getParameter(z.UNPACK_SKIP_ROWS),Fr=Mt.getParameter(z.UNPACK_SKIP_IMAGES);Mt.pixelStorei(z.UNPACK_ROW_LENGTH,Ee.width),Mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ee.height),Mt.pixelStorei(z.UNPACK_SKIP_PIXELS,Wt),Mt.pixelStorei(z.UNPACK_SKIP_ROWS,Kt),Mt.pixelStorei(z.UNPACK_SKIP_IMAGES,se);let yi=S.isDataArrayTexture||S.isData3DTexture,Fi=O.isDataArrayTexture||O.isData3DTexture;if(S.isDepthTexture){let ue=G.get(S),Xe=G.get(O),Dn=G.get(ue.__renderTarget),Ae=G.get(Xe.__renderTarget);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,Dn.__webglFramebuffer),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let ze=0;ze<Lt;ze++)yi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,G.get(S).__webglTexture,j,se+ze),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,G.get(O).__webglTexture,wt,Le+ze)),z.blitFramebuffer(Wt,Kt,Wt+Nt,Kt+Tt,Bt,ie,Bt+Nt,ie+Tt,z.DEPTH_BUFFER_BIT,z.NEAREST);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(j!==0||S.isRenderTargetTexture||G.has(S)){let ue=G.get(S),Xe=G.get(O);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,Z),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Q);for(let Dn=0;Dn<Lt;Dn++)yi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ue.__webglTexture,j,se+Dn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ue.__webglTexture,j),Fi?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xe.__webglTexture,wt,Le+Dn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Xe.__webglTexture,wt),j!==0?z.blitFramebuffer(Wt,Kt,Wt+Nt,Kt+Tt,Bt,ie,Bt+Nt,ie+Tt,z.COLOR_BUFFER_BIT,z.NEAREST):Fi?z.copyTexSubImage3D(Ut,wt,Bt,ie,Le+Dn,Wt,Kt,Nt,Tt):z.copyTexSubImage2D(Ut,wt,Bt,ie,Wt,Kt,Nt,Tt);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Fi?S.isDataTexture||S.isData3DTexture?z.texSubImage3D(Ut,wt,Bt,ie,Le,Nt,Tt,Lt,Se,Ke,Ee.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Ut,wt,Bt,ie,Le,Ee.width,Ee.height,Lt,Se,Ee.data):z.texSubImage3D(Ut,wt,Bt,ie,Le,Nt,Tt,Lt,Se,Ke,Ee):S.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,wt,Bt,ie,Nt,Tt,Se,Ke,Ee.data):S.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,wt,Bt,ie,Ee.width,Ee.height,Se,Ee.data):z.texSubImage2D(z.TEXTURE_2D,wt,Bt,ie,Nt,Tt,Se,Ke,Ee);Mt.pixelStorei(z.UNPACK_ROW_LENGTH,cn),Mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pe),Mt.pixelStorei(z.UNPACK_SKIP_PIXELS,Ui),Mt.pixelStorei(z.UNPACK_SKIP_ROWS,je),Mt.pixelStorei(z.UNPACK_SKIP_IMAGES,Fr),wt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(Ut),Mt.unbindTexture()},this.initRenderTarget=function(S){G.get(S).__webglFramebuffer===void 0&&V.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?V.setTextureCube(S,0):S.isData3DTexture?V.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?V.setTexture2DArray(S,0):V.setTexture2D(S,0),Mt.unbindTexture()},this.resetState=function(){ct=0,J=0,ht=null,Mt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var Tc=i=>{let t=new Yt(i);return[t.r,t.g,t.b]},yx={mur:"#fbf0d9",pierre:"#ead9b4",soub:"#d3c19b",volet:"#4f82ad",porte:"#2f5f86",vitre:["#3a5a68","#466b7a","#34525f"],blanc:"#fbf8ef",toit:"#c4573a",tuiles:["#c4573a","#b84d33","#d06a48","#c96042","#ad4a33"],brique:"#b9654a",herbe:"#a5c77d",allee:"#eadfca",socle:"#fdfcf7",bois:"#8a6a4d",feuilles:["#5d9a58","#6daa62","#528c50"],haie:"#5b9356"},Ot=yx,ve=class{constructor(){this.p=[],this.c=[]}tri(t,e,n,s){this.p.push(...t,...e,...n);for(let r=0;r<3;r++)this.c.push(...s);return this}quad(t,e,n,s,r){return this.tri(t,e,n,r),this.tri(t,n,s,r)}boite(t,e,n,s,r,a,o){let l=Tc(o),c=t-s/2,h=t+s/2,f=e,u=e+r,d=n-a/2,x=n+a/2;return this.quad([c,f,x],[h,f,x],[h,u,x],[c,u,x],l),this.quad([h,f,d],[c,f,d],[c,u,d],[h,u,d],l),this.quad([h,f,x],[h,f,d],[h,u,d],[h,u,x],l),this.quad([c,f,d],[c,f,x],[c,u,x],[c,u,d],l),this.quad([c,u,x],[h,u,x],[h,u,d],[c,u,d],l),this.quad([c,f,d],[h,f,d],[h,f,x],[c,f,x],l)}extrude(t,e,n,s){let r=Tc(s),a=t.length;for(let o=1;o<a-1;o++)this.tri([...t[0],n],[...t[o],n],[...t[o+1],n],r),this.tri([...t[0],e],[...t[o+1],e],[...t[o],e],r);return t.forEach((o,l)=>{let c=t[(l+1)%a];this.quad([...o,e],[...c,e],[...c,n],[...o,n],r)}),this}ajoute(t,e,n){let s=t.index?t.toNonIndexed():t,r=s.attributes.position,a=new Y,o=Tc(e);for(let l=0;l<r.count;l++)a.fromBufferAttribute(r,l),n&&a.applyMatrix4(n),this.p.push(a.x,a.y,a.z),this.c.push(...o);return this}geo(){let t=new ke;return t.setAttribute("position",new be(this.p,3)),t.setAttribute("color",new be(this.c,3)),t.computeVertexNormals(),t}},ju=()=>new zn({vertexColors:!0,roughness:.92,metalness:0}),pn=(i=0,t=0,e=0,n=0,s=0,r=0)=>new de().compose(new Y(i,t,e),new Mn().setFromEuler(new In(n,s,r)),new Y(1,1,1)),qe={sortie:i=>1-Math.pow(1-i,3),rebond:i=>1+(1.7+1)*Math.pow(i-1,3)+1.7*Math.pow(i-1,2),entre:i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2},Ls=i=>Math.max(0,Math.min(1,i));function Ac({nu:i=!1}={}){let t=ju(),e=new oe,n=[],s=[],r=(k,R=e)=>{let D=new _e(k.geo(),t);return D.castShadow=D.receiveShadow=!0,R.add(D),D},a=(k,R,D,P=qe.sortie)=>n.push({t0:k,d:R,fn:D,ease:P}),o=(k,R,D,P)=>{if(i)return;let H=new oe;R.add(H),r(k,H),s.push({g:H,t0:P,axe:D})},l=10.6,c=8.4,h=5.7,f=.72,u=h+c/2*f,d=Math.atan(f),x=.5,v=new oe;e.add(v);{let k=new ve;k.boite(.9,-.75,.6,21,.75,16.6,Ot.socle),k.boite(.9,0,.6,20.3,.1,15.9,Ot.herbe);{let R=new ve;R.boite(0,.1,6.35,1.9,.05,4.3,Ot.allee),R.boite(7.9,.1,5.6,3,.05,5.9,Ot.allee);for(let D=0;D<5;D++)R.boite(0,.15,4.75+D*.86,1.5,.035,.62,D%2?"#dccfb4":"#e3d8c0");for(let[D,P]of[[-5.65,7.1],[3.7,3.4]])R.boite(D,.1,8.1,P,.62,.34,Ot.pierre),R.boite(D,.72,8.1,P+.1,.1,.46,Ot.soub);for(let D of[-1.85,1.75,5.65])R.boite(D,.1,8.1,.5,1.15,.5,Ot.pierre),R.boite(D,1.25,8.1,.64,.12,.64,Ot.soub);for(let D of[-1,1]){let P=-.05+D*.8;for(let H=-3;H<=3;H++)R.boite(P+H*.2,.25,8.1,.05,.86,.05,Ot.volet);R.boite(P,.4,8.1,1.4,.06,.07,Ot.volet),R.boite(P,.95,8.1,1.4,.06,.07,Ot.volet)}for(let D=0;D<8;D++){let H=-6+D*1.52;R.boite(-8.6,.1,H+.6,.75+D%3*.05,1.05+D%2*.08,1.52-.05,Ot.haie)}for(let D=0;D<12;D++)R.boite(-7.4+D*1.5,.1,-6.75,1.46,1.1+D%3*.06,.75,Ot.haie);o(R,v,"y",.25)}r(k,v)}a(0,.7,k=>{v.position.y=(1-k)*5,v.scale.setScalar(.92+.08*k),v.visible=k>0});let m=[],g=(k,R,D,P,H,at,xt=!0,lt=2)=>{let _t=new oe;_t.position.set(R,D,0),k.add(_t);let bt=new ve,vt=.17;bt.boite(-P/2-vt/2,-vt,.045,vt,H+2*vt,.09,Ot.pierre),bt.boite(P/2+vt/2,-vt,.045,vt,H+2*vt,.09,Ot.pierre),bt.boite(0,H,.045,P,vt,.09,Ot.pierre),bt.boite(0,H-.02,.075,.3,vt+.1,.15,Ot.pierre),bt.boite(0,-vt,.12,P+.52,vt*.8,.24,Ot.pierre);for(let Gt=0;Gt<2;Gt++)for(let Ht=0;Ht<lt+1;Ht++)bt.boite((Gt-.5)*P/2,Ht*H/(lt+1),.012,P/2,H/(lt+1),.024,Ot.vitre[(Gt+2*Ht)%3]);bt.boite(0,0,.035,.09,H,.05,Ot.blanc);for(let Gt=0;Gt<=lt+1;Gt++)bt.boite(0,Gt*(H-.06)/(lt+1),.035,P,Gt&&Gt<=lt?.05:.07,.05,Ot.blanc);if(bt.boite(-P/2+.035,0,.035,.07,H,.05,Ot.blanc),bt.boite(P/2-.035,0,.035,.07,H,.05,Ot.blanc),r(bt,_t),xt)for(let Gt of[-1,1]){let Ht=new oe;Ht.position.set(Gt*P/2,0,.12),_t.add(Ht);let kt=new ve,ce=P/2-.02;kt.boite(-Gt*ce/2,0,0,ce,H,.05,Ot.volet);let Zt=Math.round(H/.17);for(let Me=0;Me<Zt;Me++)for(let fe of[-1,1])kt.boite(-Gt*ce/2,.09+Me*(H-.16)/Zt,fe*.034,ce-.13,.075,.03,"#5f93bf");r(kt,Ht),m.push({piv:Ht,s:Gt,t0:at})}return s.push({g:_t,t0:at,axe:"z"}),_t},M=(k,R,D)=>{let P=new oe;P.position.set(k,.1,R),P.rotation.y=D,e.add(P);let H=new oe;return P.add(H),H},T=(k,R)=>a(R,.75,D=>{k.rotation.x=(1-D)*Math.PI/2,k.visible=D>.001},qe.rebond),E=M(0,c/2,0),A=M(0,-c/2,Math.PI);for(let[k,R]of[[E,1],[A,0]]){let D=new ve;D.boite(0,0,-.15,l,h,.3,Ot.mur);{let at=new ve;at.boite(0,0,.03,l+.1,x,.1,Ot.soub),at.boite(0,h-.26,.05,l+.2,.26,.14,Ot.pierre),at.boite(0,2.98,.02,l,.14,.06,Ot.pierre),o(at,k,"chaine",0)}r(D,k);let P=new ve;for(let at of[-1,1])for(let xt=0;xt<11;xt++){let lt=xt%2?.42:.66;P.boite(at*(l/2-lt/2+.03),x+xt*.45,-.12,lt,.4,.32,Ot.pierre)}let H=new oe;if(k.add(H),r(P,H),s.push({g:H,t0:0,axe:"chaine"}),R){for(let at of[-3.35,3.35])g(k,at,1.12,1.15,1.62,Math.abs(at)*.05);for(let at of[-3.35,0,3.35])g(k,at,3.62,1.05,1.42,.35+Math.abs(at)*.05)}else for(let at of[-3,0,3])g(k,at,3.62,1.05,1.42,.4),g(k,at,1.12,1.15,1.62,.2)}{let k=new oe;E.add(k);let R=new ve;R.boite(0,x,.03,1.2,2.2,.06,Ot.porte);for(let[D,P,H]of[[-.28,x+.18,.62],[.28,x+.18,.62],[-.28,x+.96,.98],[.28,x+.96,.98]])R.boite(D,P,.07,.4,H,.04,"#3b71a0");R.boite(0,x+2.2,.025,1.2,.36,.05,Ot.vitre[1]),R.boite(0,x+2.17,.05,1.2,.07,.07,Ot.blanc);for(let D of[-1,1])R.boite(D*.72,x,.07,.24,2.68,.14,Ot.pierre);R.boite(0,x+2.56,.08,1.86,.3,.18,Ot.pierre),R.boite(.47,x+1,.1,.07,.07,.08,"#e8c35a"),R.boite(1.2,x+1.62,.03,.42,.3,.05,"#1f4f9c"),R.boite(1.13,x+1.69,.06,.05,.16,.02,Ot.blanc),R.boite(1.26,x+1.69,.06,.1,.16,.02,Ot.blanc),r(R,k),s.push({g:k,t0:.12,axe:"z"})}if(!i){let k=new oe;e.add(k),k.position.set(0,.1,c/2);let R=new ve;for(let D=0;D<3;D++)R.boite(0,0,.3+(2-D)*.17,2.1+(2-D)*.34,x/3*(D+1),.6+(2-D)*.34,D%2?Ot.pierre:Ot.soub);o(R,k,"y",.1),a(1.55,.4,D=>{k.scale.set(1,Math.max(.001,D),1),k.visible=D>0},qe.rebond)}let b=M(-l/2,0,-Math.PI/2),p=M(l/2,0,Math.PI/2);for(let k of[b,p]){let R=new ve,D=c/2-.3;R.extrude([[-c/2+.3,0],[D,0],[D,h],[0,u-.12],[-D,h]],-.3,0,Ot.mur);{let at=new ve;at.boite(0,0,.03,c,x,.1,Ot.soub),o(at,k,"chaine",0)}r(R,k),g(k,-1.7,3.62,1,1.35,.5),g(k,1.7,3.62,1,1.35,.55);let P=new oe;P.position.set(0,6.55,0),k.add(P);let H=new ve;H.ajoute(new Ge(.42,.42,.1,20),Ot.pierre,pn(0,0,.03,Math.PI/2)),H.ajoute(new Ge(.29,.29,.1,20),Ot.vitre[1],pn(0,0,.045,Math.PI/2)),r(H,P),s.push({g:P,t0:.6,axe:"z"})}T(A,.55),T(b,.7),T(p,.82),T(E,.98);let w=(k,R,D,P,H,at=.1)=>{let xt=Math.round(R/.37),lt=Math.round(D/.46),_t=R/xt,bt=D/lt,vt=new Ge(_t*.52,_t*.44,bt*1.18,7,1,!0,0,Math.PI),Gt=xt*lt;vt.rotateZ(Math.PI/2),vt.rotateY(Math.PI/2),vt.scale(1,.62,1);let Ht=new sr(vt,new zn({roughness:.85,side:fn}),Gt),kt=new de,ce=new Mn,Zt=new Yt;ce.setFromEuler(new In(.05,0,0)),Ht.castShadow=Ht.receiveShadow=!0,Ht.frustumCulled=!1;for(let ee=0;ee<Gt;ee++)Ht.setColorAt(ee,Zt.set(Ot.tuiles[(ee*7+(ee/xt|0)*3+ee*ee%11)%5]));k.add(Ht);let Me=-1,fe=(ee,We)=>{let Ne=ee*We;if(Ne===Me)return;Me=Ne,Ht.visible=Ne>1e-4;let Fe=new Y,z=new Y;for(let Ue=0;Ue<lt;Ue++)for(let he=0;he<xt;he++){let me=Ls((Ne-Ue*H-he*.004)/.28),Mt=qe.sortie(me);Fe.set(-R/2+(he+.5)*_t,at+(1-Mt)*.9,D-(Ue+.5)*bt),z.setScalar(me>0?.3+.7*Mt:0),kt.compose(Fe,ce,z),Ht.setMatrixAt(Ue*xt+he,kt)}Ht.instanceMatrix.needsUpdate=!0},Je=lt*H+xt*.004+.3;return{pose:fe,tot:Je,t0:P}},L=new oe;L.position.y=u+.1,e.add(L);let C=c/2/Math.cos(d)+.62,B=l+1,q=[],F=[];for(let k of[1,-1]){let R=new oe;L.add(R),k<0&&(R.rotation.y=Math.PI);let D=new oe;R.add(D);let P=new ve;P.boite(0,0,C/2,B,.13,C,Ot.toit),P.boite(0,-.07,C/2,B-.06,.07,C-.05,Ot.bois);{let lt=new ve;for(let _t=0;_t<15;_t++)lt.boite(-B/2+.35+_t*(B-.7)/14,-.17,C-.32,.1,.12,.6,Ot.bois);o(lt,D,"y",.4)}r(P,D),q.push(D);let H=w(D,B,C,2.05,.055);F.push(H),s.push({tuiles:H,t0:.15});let at=new oe;D.add(at);let xt=new ve;xt.ajoute(new Ge(.11,.11,B+.1,8,1,!1),"#dfe4e2",pn(0,-.06,C+.08,0,0,Math.PI/2)),r(xt,at),s.push({g:at,t0:.5,axe:"z"})}{let k=new oe;k.position.y=.17,L.add(k);let R=new ve,D=24;for(let P=0;P<D;P++)R.ajoute(new Ge(.2,.17,B/D*1.12,8,1,!1),Ot.tuiles[P%4],pn(-B/2+(P+.5)*B/D,0,0,0,0,Math.PI/2));r(R,k),s.push({g:k,t0:.85,axe:"y"})}a(1.45,.75,k=>{L.visible=k>0,L.position.y=u+.1+(1-k)*5.5;for(let R of q)R.rotation.x=d*k+(1-k)*1.45});for(let[k,R,D,P]of[[-3.7,-.55,1.75,2],[4.35,0,1.35,2.12]]){let H=new oe;e.add(H),H.position.set(k,u-1.1,R);let at=new ve;at.boite(0,0,0,1.05,1.1+D,.68,Ot.brique);let xt=new ve;for(let lt=0;lt<3;lt++)xt.boite(0,1.25+lt*.36,0,1.075,.05,.705,"#c97a5e");at.boite(0,1.1+D,0,1.25,.14,.88,Ot.pierre);for(let lt of[-.26,.26])xt.ajoute(new Ge(.13,.16,.5,10),Ot.tuiles[2],pn(lt,1.45+D,0));o(xt,H,"y",.7),r(at,H),a(P,.5,lt=>{H.visible=lt>0,H.position.y=u-1.1+(1-lt)*4},qe.rebond)}{let k=new oe;e.add(k),k.position.set(l/2+2.05,.1,-.3);let R=new ve,D=4.1,P=6.4,H=2.55,at=3.95;R.extrude([[-D/2,0],[D/2,0],[D/2,H],[-D/2,at]],-P/2,P/2,Ot.mur);{let Zt=new ve;Zt.boite(.03,0,0,D+.1,x*.7,P+.1,Ot.soub),o(Zt,k,"y",.1)}r(R,k),a(1.15,.6,Zt=>{k.scale.y=Math.max(.001,Zt),k.visible=Zt>0},qe.rebond);let xt=new oe;xt.position.set(.05,0,P/2),k.add(xt);let lt=new ve;lt.boite(0,0,.03,2.5,2.1,.06,Ot.porte);for(let Zt=0;Zt<8;Zt++)lt.boite(-1.09+Zt*.312,.06,.07,.26,1.98,.04,"#3b71a0");for(let Zt of[-1,1])lt.boite(Zt*1.36,0,.05,.24,2.1,.12,Ot.pierre);lt.boite(0,2.1,.05,2.96,.26,.14,Ot.pierre),r(lt,xt),s.push({g:xt,t0:.3,axe:"z"});let _t=Math.atan((at-H)/D),bt=D/Math.cos(_t)+.42,vt=new oe;vt.position.set(l/2,.1+at+.03,-.3),e.add(vt);let Gt=new oe;Gt.rotation.y=Math.PI/2,vt.add(Gt);let Ht=new oe;Ht.rotation.x=_t,Gt.add(Ht);let kt=new ve;kt.boite(0,0,bt/2,P+.6,.12,bt,Ot.toit),kt.boite(0,-.06,bt/2,P+.52,.06,bt-.04,Ot.bois),r(kt,Ht);let ce=w(Ht,P+.6,bt,2.35,.055,.09);F.push(ce),s.push({tuiles:ce,t0:.4}),a(1.75,.55,Zt=>{vt.visible=Zt>0,vt.position.y=.13+at+(1-Zt)*3},qe.sortie)}let Z=new oe;Z.position.set(-7.05,.1,5.75),e.add(Z);{let k=new ve;k.ajoute(new Ge(.2,.34,3.3,8),Ot.bois,pn(0,1.6,0));{let D=new ve;D.ajoute(new Ge(.1,.13,2.9,7),Ot.bois,pn(1.05,2.95,.15,0,0,-1.3)),o(D,Z,"y",.6)}let R=[[0,4.6,0,1.75,0],[-1.05,3.9,.45,1.2,1],[.85,4.05,-.75,1.3,2],[.4,5.55,.35,1.25,1],[-.65,5.2,-.7,1.15,2],[.75,4.5,.95,1,0]];for(let[D,P,H,at,xt]of R){let lt=new pi(at,2),_t=lt.attributes.position;for(let bt=0;bt<_t.count;bt++){let vt=1+.09*Math.sin(_t.getX(bt)*5.1+at*9)*Math.cos(_t.getY(bt)*4.3)+.05*Math.sin(_t.getZ(bt)*7.7);_t.setXYZ(bt,_t.getX(bt)*vt,_t.getY(bt)*vt,_t.getZ(bt)*vt)}k.ajoute(lt,Ot.feuilles[xt],pn(D,P,H))}r(k,Z)}let Q=new oe;Q.position.set(1.75,3.12,.2),Z.add(Q);{let k=new ve;for(let R of[-1,1])k.boite(0,-2.35,R*.34,.035,2.4,.035,"#efe6d2");k.boite(0,-2.4,0,.42,.07,.86,"#d9483b"),o(k,Q,"y",.75)}a(1.25,.8,k=>{Z.visible=k>0,Z.scale.setScalar(Math.max(.001,k))},qe.rebond);{let k=new oe;e.add(k);let R=new ve;for(let[D,P,H,at]of[[-3.2,4.75,.45,1],[-2.35,4.8,.36,0],[2.4,4.75,.4,2],[3.3,4.8,.48,1],[4.3,4.75,.38,0],[-4.3,4.8,.4,2]])R.ajoute(new pi(H,1),Ot.feuilles[at],pn(D,.1+H*.7,P));for(let[D,P]of[[-3.2,5.2],[-2.5,5.15],[2.5,5.12],[3.4,5.25],[4.2,5.1],[-4.2,5.15]])R.ajoute(new pi(.13,0),"#f2c14b",pn(D,.3,P));r(R,k),s.push({g:k,t0:.7,axe:"y"}),a(1.9,.5,D=>{k.visible=D>0})}let ct=4.35,J=new Map,ht=1e9,it=1e9,ot=()=>{for(let k of n){let R=Ls((it-k.t0)/k.d);k.fn(R<=0?0:R>=1?1:k.ease(R))}for(let k of s){if(k.tuiles){let H=k.tuiles,at=Ls((it-H.t0)/H.tot),xt=Ls((ht-k.t0)/(H.tot*.8));H.pose(Math.min(at,xt),H.tot);continue}let R=1,D=qe.sortie(Ls((ht-k.t0)/.4)),P=Math.min(R,D);k.g.visible=P>.001,k.axe==="z"?k.g.scale.set(.6+.4*P,.6+.4*P,Math.max(.001,P)):k.axe==="y"?k.g.scale.set(1,Math.max(.001,P),1):(k.g.scale.set(1,1,1),k.g.position.z=(P-1)*.08)}for(let k of m){let R=qe.entre(Ls((Math.min(it-3,ht-.55)-k.t0)/.7));k.piv.rotation.y=-k.s*R*(Math.PI-.06)}};return{G:e,bal:Q,fin:ct,finDetail:1.9,matiere:t,monte:k=>{it=k,ot()},detaille:k=>{ht=k,ot()},regle:(k,R)=>{it=k,ht=R,ot()},dims:{L:l,P:c,faite:u}}}function Qu(){let i=new ve,t=.42,e=15;i.ajoute(new Ge(t,t,e,6),"#f4b92f",pn(0,0,0,0,0,Math.PI/2)),i.ajoute(new Ge(t*1.02,t*1.02,.9,12),"#cfd6d3",pn(-e/2-.4,0,0,0,0,Math.PI/2)),i.ajoute(new Ge(t*.98,t*.98,.9,12),"#e58a86",pn(-e/2-1.25,0,0,0,0,Math.PI/2)),i.ajoute(new Ge(.1,t,1.5,12),"#f0d9b0",pn(e/2+.75,0,0,0,0,-Math.PI/2)),i.ajoute(new Ge(.01,.11,.42,10),"#33403c",pn(e/2+1.7,0,0,0,0,-Math.PI/2));let n=new _e(i.geo(),ju());return n.castShadow=n.receiveShadow=!0,n}function Rc({l:i=96,p:t=72,fond:e="#1e5b4f",trait:n="#3b7e6d",fort:s="#5b9d8b"}={}){let a=document.createElement("canvas");a.width=i*24,a.height=t*24;let o=a.getContext("2d");o.fillStyle=e,o.fillRect(0,0,a.width,a.height);let l=(d,x,v,m,g,M)=>{o.strokeStyle=M,o.lineWidth=g,o.beginPath(),o.moveTo(d,x),o.lineTo(v,m),o.stroke()};for(let d=0;d<=i;d++)d%5&&l(d*24,0,d*24,a.height,1,n);for(let d=0;d<=t;d++)d%5&&l(0,d*24,a.width,d*24,1,n);o.globalAlpha=.9;for(let d=0;d<=i;d+=5)l(d*24,0,d*24,a.height,2,s);for(let d=0;d<=t;d+=5)l(0,d*24,a.width,d*24,2,s);o.globalAlpha=.45;let c=a.width/2,h=a.height/2;for(let d of[45,60])for(let x of[-1,1]){let v=d*Math.PI/180,m=816;l(c-Math.cos(v)*m*x,h+Math.sin(v)*m,c+Math.cos(v)*m*x,h-Math.sin(v)*m,1.6,s)}o.globalAlpha=.95,o.fillStyle=s,o.font=`600 ${24*.95}px "Bricolage Grotesque", sans-serif`;for(let d=5;d<i;d+=5)for(let x of[t/2+15,t/2-15])o.fillText(String(Math.abs(d-48)|0),d*24+5,x*24-6);let f=new Ti(a);f.colorSpace=De,f.anisotropy=8;let u=new _e(new en(i,t),new zn({map:f,roughness:1}));return u.rotation.x=-Math.PI/2,u.receiveShadow=!0,u}var xi=(()=>{try{let i=document.createElement("canvas").getContext("webgl2",{failIfMajorPerformanceCaveat:!0});if(!i)return!!document.createElement("canvas").getContext("webgl2");let t=i.getExtension("WEBGL_debug_renderer_info"),e=String(i.getParameter(t?t.UNMASKED_RENDERER_WEBGL:i.RENDERER));return i.getExtension("WEBGL_lose_context")?.loseContext(),/llvmpipe|softpipe|swiftshader|software|basic render/i.test(e)}catch{return!1}})(),sn=xi||matchMedia("(prefers-reduced-motion: reduce)").matches,Vn=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),Wo="#1e5b4f",Ir=class{constructor(t,e={}){this.cv=t,this.lent=xi,this.o={fov:26,a:.5,e:.4,r:42,bas:.06,haut:1.4,cible:[0,2.6,0],decal:()=>[0,0],berce:.26,...e},this.r=new Go({canvas:t,antialias:!0,alpha:!e.fond,powerPreference:"high-performance"}),this.r.debug.checkShaderErrors=!1,this.r.shadowMap.enabled=!0,this.r.shadowMap.type=Hi,this.r.toneMapping=xr,this.r.toneMappingExposure=1.12,this.s=new Qs,e.fond&&(this.s.background=new Yt(e.fond)),this.cam=new hn(this.o.fov,1,.5,400),this.a=this.o.a,this.e=this.o.e,this.d=this.o.r,this.va=0,this.t=0,this.repos=9,this.zoom=1,this.zv=1,this.ciel=new fr("#f4fbff","#b3c9b9",1.75),this.s.add(this.ciel),this.jour=new gr("#fff1d6",2.9),this.jour.castShadow=!0,this.s.add(this.jour,this.jour.target),this.ombre(22,[-14,24,17]),this.prise(),new ResizeObserver(()=>this.taille()).observe(t.parentElement),this.taille(),new IntersectionObserver(n=>{this.vu=n.at(-1).isIntersecting,this.vu&&this.lance()},{rootMargin:"80px"}).observe(t),t.addEventListener("webglcontextlost",n=>{n.preventDefault(),this.perdu=!0}),t.addEventListener("webglcontextrestored",()=>{this.perdu=!1,this.lance()})}ombre(t,e,n=2048){xi&&(n=1024);let s=this.jour,r=s.shadow.camera;s.position.set(...e),s.shadow.mapSize.set(n,n),Object.assign(r,{left:-t,right:t,top:t,bottom:-t,near:1,far:t*5}),r.updateProjectionMatrix(),s.shadow.normalBias=this.nb0||.04,s.shadow.radius=3}taille(){let t=this.cv.parentElement,e=t.clientWidth,n=t.clientHeight;if(!e||!n)return;this.w=e,this.h=n;let s=Math.min(devicePixelRatio||1,2,Math.sqrt(26e5/(e*n)))*(this.lent?.65:1);this.r.setPixelRatio(s),this.r.setSize(e,n,!1),this.cam.aspect=e/n,this.o.dist?this.d=this.o.dist(e,n):this.rayon&&(this.d=this.recul(),this.s.fog&&(this.s.fog.near=this.d*1.35,this.s.fog.far=this.d*2.7)),this.s.fog&&this.o.dist&&(this.s.fog.near=this.d*1.12,this.s.fog.far=this.d*2.05);let[r,a]=this.o.decal(e,n);r||a?this.cam.setViewOffset(e,n,r*e,a*n,e,n):this.cam.clearViewOffset(),this.cam.updateProjectionMatrix(),this.sale=!0,this.lance()}prise(){let t=this.cv,e=null,n=0,s=0,r=0,a=new Map,o=0;t.addEventListener("pointerdown",c=>{if(a.set(c.pointerId,[c.clientX,c.clientY]),a.size===1)e=c.pointerId,n=c.clientX,s=c.clientY,r=c.timeStamp,this.va=0,this.tient=!0,t.setPointerCapture(e),t.classList.add("tenu");else if(a.size===2){let[h,f]=[...a.values()];o=Math.hypot(h[0]-f[0],h[1]-f[1])}this.lance()}),t.addEventListener("pointermove",c=>{if(!a.has(c.pointerId))return;if(a.set(c.pointerId,[c.clientX,c.clientY]),a.size===2&&this.o.zoom){let[d,x]=[...a.values()],v=Math.hypot(d[0]-x[0],d[1]-x[1]);o&&(this.zv=Vn(this.zv*o/v,.45,1.7)),o=v;return}if(c.pointerId!==e)return;let h=c.clientX-n,f=c.clientY-s,u=Math.max(1,c.timeStamp-r);n=c.clientX,s=c.clientY,r=c.timeStamp,this.fige(),this.a-=h*.0085,this.va=-h*.0085/u*1e3,(c.pointerType==="mouse"||this.o.zoom)&&(this.e=Vn(this.e+f*.006,this.o.bas,this.o.haut)),this.repos=0});let l=c=>{a.delete(c.pointerId),c.pointerId===e&&(e=null,this.tient=!1,t.classList.remove("tenu"),c.timeStamp-r>90&&(this.va=0),this.repos=0)};t.addEventListener("pointerup",l),t.addEventListener("pointercancel",l),t.addEventListener("keydown",c=>{let h={ArrowLeft:[.16,0],ArrowRight:[-.16,0],ArrowUp:[0,.09],ArrowDown:[0,-.09]}[c.key];h&&(c.preventDefault(),this.fige(),this.a+=h[0],this.e=Vn(this.e+h[1],this.o.bas,this.o.haut),this.repos=0,this.lance())})}fige(){this.libre||(this.libre=!0,this.a=this.am??this.a)}chauffe(){if(this.prep)return;this.prep=!0;let t=()=>{this.pret||(this.pret=!0,this.lance())};if(!this.r.extensions.has("KHR_parallel_shader_compile"))return t();setTimeout(t,1200);try{this.cadre(),this.r.compileAsync(this.s,this.cam).then(t,t)}catch{t()}}lance(){if(!(this.rq||!this.vu||this.arret)){if(!this.pret)return this.chauffe();this.av=0,this.rq=requestAnimationFrame(t=>this.tour(t))}}tour(t){if(this.rq=0,!this.vu||this.perdu||this.arret)return;let e=this.av?Math.min(.05,(t-this.av)/1e3):.016;this.av&&!this.lent&&this.nb<45&&(this.nb=(this.nb||0)+1,this.nb>8&&(this.som=(this.som||0)+(t-this.av)),this.nb===45&&this.som/37>34&&(this.lent=!0,this.taille())),this.av=t,this.pas(e),!(xi&&!this.tient&&Math.abs(this.va)<.03&&Math.abs(this.zv-this.zoom)<.004&&!(this.rt<4))&&(this.rq=requestAnimationFrame(n=>this.tour(n)))}pas(t){this.t+=t,this.tient||(this.a+=this.va*t,this.va*=Math.pow(.04,t),this.repos+=t,this.libre&&this.repos>6&&!sn&&(this.libre=!1,this.o.a=this.a,this.t0=this.t)),this.zoom+=(this.zv-this.zoom)*Math.min(1,t*9),this.anime?.(t),this.am=this.libre||sn?this.a:this.o.a+Math.sin((this.t-(this.t0||0))*.32)*this.o.berce,this.libre||(this.a=this.am),this.dessine()}cadre(){let t=this.o.cible,e=this.e+(this.de||0),n=this.d*this.zoom*(this.dr||1),s=this.am??this.a;this.cam.position.set(t[0]+Math.sin(s)*Math.cos(e)*n,t[1]+Math.sin(e)*n,t[2]+Math.cos(s)*Math.cos(e)*n),this.cam.lookAt(t[0],t[1],t[2])}dessine(){this.cadre(),this.r.render(this.s,this.cam)}sommeil(){this.arret=!0,cancelAnimationFrame(this.rq),this.rq=0}reveil(){this.arret=!1,this.lance()}},Xo=class extends Ir{constructor(t,e){super(t,{fond:Wo,r:47,a:.56,e:.4,cible:[.8,2.2,.6],...e}),this.s.fog=new ys(Wo,52,96);let n=Rc();n.position.y=-.76,this.s.add(n),this.m=Ac(),this.s.add(this.m.G);let s=Qu();s.position.set(9.5,-.35,13.6),s.rotation.y=.2,this.s.add(s),this.mt=sn?99:-.15,this.m.regle(this.mt,99),this.r.shadowMap.autoUpdate=!1,this.r.shadowMap.needsUpdate=!0}anime(t){this.mt<this.m.fin+.6&&(this.mt+=t,this.m.monte(this.mt),this.r.shadowMap.needsUpdate=!0);let e=sn?1:qe.entre(Vn(this.mt/4.2));this.dr=1+(1-e)*.24,this.de=(1-e)*.22,sn||(this.m.bal.rotation.x=Math.sin(this.t*1.7)*.16)}},qo=class extends Ir{constructor(t,e){super(t,{r:45,a:.52,e:.34,cible:[.9,2.9,.4],berce:.3,...e}),this.m=Ac(),this.s.add(this.m.G);let n=new _e(new en(90,90),new hr({color:"#12302a",opacity:.16}));n.rotation.x=-Math.PI/2,n.position.y=-.76,n.receiveShadow=!0,this.s.add(n),this.dt=99,this.but=1,this.m.regle(99,99),this.r.shadowMap.autoUpdate=!1,this.r.shadowMap.needsUpdate=!0}choisit(t){this.but=t?1:0;let e=this.m.finDetail;sn?this.dt=t?99:0:this.dt>e&&(this.dt=e),this.lance()}anime(t){let e=this.m.finDetail,n=this.but;(n&&this.dt<e||!n&&this.dt>0)&&(this.dt=n?Math.min(e,this.dt+t):Math.max(0,this.dt-t*2.1),this.m.detaille(this.dt),this.r.shadowMap.needsUpdate=!0),sn||(this.m.bal.rotation.x=Math.sin(this.t*1.7)*.16)}},Ds=class extends Ir{constructor(t,e){super(t,{fond:Wo,zoom:!0,r:40,a:.5,e:.5,berce:.2,...e}),this.s.fog=new ys(Wo,90,170),this.sol=Rc({l:130,p:100}),this.sol.position.y=-1.78,this.s.add(this.sol),this.g=new oe,this.s.add(this.g),this.nb0=.11,this.coupe=new yn(new Y(0,-1,0),999),this.r.localClippingEnabled=!0,this.rt=99,this.r.shadowMap.autoUpdate=!1}attente(t,e,n){this.vide(),this.m=null;let s=new Be(t);s.colorSpace=De,s.needsUpdate=!0;let r=e/2,a=new _e(new en(r,r),new Pn({map:s,toneMapped:!1}));a.rotation.x=-Math.PI/2,a.position.y=-1.7,this.g.add(a),this.balai=new _e(new en(r,1.1),new Pn({color:"#ffc72c",transparent:!0,opacity:.85,toneMapped:!1})),this.balai.rotation.x=-Math.PI/2,this.balai.position.y=-1.64,this.balai.userData.c=r,this.g.add(this.balai),(n||xi)&&(this.balai.visible=!1),this.o.cible=[0,0,0],this.rayon=r*.62,this.taille(),this.e=.95,this.zv=this.zoom=1,this.libre=!1,this.t0=this.t,this.o.a=0,this.rt=99,this.lance()}vide(){this.g.traverse(t=>{t.geometry?.dispose(),t.material&&(t.material.map?.dispose(),t.material.dispose())}),this.g.clear(),this.pts=this.balai=null}montre(t,e,n={toit:"#aebbb6",mur:"#f3f6f4",sol:"#d3ddd8",socle:"#fbfcfa",arbre:"#c3d0c9",trait:"#4c625a"}){this.vide();let s=t.bornes,r=(s.U0+s.U1)/2,a=(s.V0+s.V1)/2,o=s.U1-s.U0,l=s.V1-s.V0;this.dim={du:o,dv:l,...s},this.m=t;let c=new oe;c.position.set(-r,0,a),c.rotation.x=-Math.PI/2,this.g.add(c),this.G=c,this.mats={};for(let T of["toit","mur","sol","socle"]){let E=new ke;E.setAttribute("position",new be(t.T[T],3)),E.computeVertexNormals();let A=new _e(E,new zn({color:n[T],roughness:.95,side:fn,clippingPlanes:[this.coupe],clipShadows:!0}));A.castShadow=A.receiveShadow=!0,c.add(A),this.mats[T]=A.material}let h=new ke;h.setAttribute("position",new be(t.lignes,3)),c.add(new rr(h,new Ss({color:n.trait,transparent:!0,opacity:.75,clippingPlanes:[this.coupe]})));let f=new zn({color:n.arbre,roughness:1,flatShading:!0,clippingPlanes:[this.coupe],clipShadows:!0});this.mats.arbre=f,this.gris=n,this.ck=this.cv2=0;for(let T of t.arbres){let E=Math.max(T.r,T.h*.36),A=Math.max(.5,T.h-E),b=new _e(new Ge(.09+T.r*.05,.13+T.r*.07,A,7),f);b.rotation.x=Math.PI/2,b.position.set(T.u,T.v,T.z+A/2);let p=new _e(new pi(T.r,1),f);p.position.set(T.u,T.v,T.z+Math.max(E,T.h-E)),p.scale.z=E/T.r;for(let w of[b,p])w.castShadow=w.receiveShadow=!0,c.add(w)}let u=t.nuage.length/4,d=new Float32Array(u*3),x=new Float32Array(u*3),v=new Yt("#ffc72c"),m=new Yt("#e9f2ee");for(let T=0;T<u;T++){d[T*3]=t.nuage[T*4],d[T*3+1]=t.nuage[T*4+1],d[T*3+2]=t.nuage[T*4+2];let E=t.nuage[T*4+3]?v:m;x.set([E.r,E.g,E.b],T*3)}let g=new ke;g.setAttribute("position",new gn(d,3)),g.setAttribute("color",new gn(x,3)),this.zn=Float32Array.from({length:u},(T,E)=>d[E*3+2]),this.rd=Float32Array.from({length:u},()=>Math.random()),this.pts=new ar(g,new bs({size:this.gros||.24,vertexColors:!0,transparent:!0,toneMapped:!1})),this.pts.frustumCulled=!1,c.add(this.pts),this.ecrit(e),this.nord(t.theta),this.rt=sn?9:0;let M=Math.hypot(o,l)/2;this.o.cible=[0,s.zmax*.3-.9,0],this.rayon=M,this.taille(),this.e=.46,this.heure(this.h0??17);{let T=this.jour.position,E=Math.atan2(T.x,T.z),A=p=>Math.atan2(Math.sin(p),Math.cos(p)),b=-9;for(let p=0;p<4;p++)for(let w of[-.62,.62]){let L=p*Math.PI/2+w,C=-Math.abs(Math.abs(A(L-E))-.55)+(p%2===0==o>=l?.3:0);C>b&&(b=C,this.o.a=A(L))}}this.libre=!1,this.t0=this.t,this.a=this.o.a,this.va=0,this.zv=this.zoom=1,sn&&(this.pts.visible=!1,this.coupe.constant=999),this.lance()}teinte(t){let e={toit:"#b9553c",mur:"#f8ecd2",sol:"#a8c784",socle:"#fdfcf7",arbre:"#6aa35f"},n=new Yt;for(let s in e)this.mats?.[s]&&this.mats[s].color.set(this.gris[s]).lerp(n.set(e[s]),t)}colore(t){this.cv2=t?1:0,this.lance()}ecrit(t){if(this.txt=t,this.grav)for(let f of this.grav)f.material.map.dispose(),f.material.dispose(),f.geometry.dispose(),f.removeFromParent();let{du:e,dv:n}=this.dim,s=e>=n,r=s?e:n,a=1.6,o=document.createElement("canvas");o.width=2048,o.height=Math.round(2048*a/r);let l=o.getContext("2d");l.fillStyle="#fbfcfa",l.fillRect(0,0,o.width,o.height),l.fillStyle="#3c5a51";let c=o.height*.66;do l.font=`600 ${c}px "Bricolage Grotesque", sans-serif`,c*=.94;while(l.measureText(t).width>o.width*.86);l.textBaseline="middle",l.textAlign="center",l.fillText(t,o.width/2,o.height*.53);let h=new Ti(o);h.colorSpace=De,h.anisotropy=8,this.grav=[];for(let f of[1,-1]){let u=new _e(new en(r*.98,a*.98),new zn({map:h,roughness:.95})),d=.012;s?(u.position.set(0,-.92,f*(n/2+d)),f<0&&(u.rotation.y=Math.PI)):(u.position.set(f*(e/2+d),-.92,0),u.rotation.y=f*Math.PI/2),this.g.add(u),this.grav.push(u)}this.sale=!0,this.lance()}nord(t){let e=document.createElement("canvas");e.width=128,e.height=256;let n=e.getContext("2d");n.fillStyle="#ffc72c",n.beginPath(),n.moveTo(64,8),n.lineTo(104,116),n.lineTo(64,92),n.lineTo(24,116),n.fill(),n.font='700 104px "Bricolage Grotesque", sans-serif',n.textAlign="center",n.fillText("N",64,226);let s=new Ti(e);s.colorSpace=De;let r=new _e(new en(1.9,3.8),new Pn({map:s,transparent:!0,toneMapped:!1})),{du:a,dv:o}=this.dim;r.rotation.set(-Math.PI/2,0,-t),r.position.set(-a/2-3.2,-1.74,o/2-1.5),this.g.add(r)}heure(t){if(this.h0=t,!this.m)return;let e=(this.lat??46.5)*Math.PI/180,n=23.44*Math.PI/180,s=(t-13.85+(this.lon??2.5)/15)*Math.PI/12,r=Math.asin(Math.sin(e)*Math.sin(n)+Math.cos(e)*Math.cos(n)*Math.cos(s)),a=-Math.cos(n)*Math.sin(s),o=Math.cos(e)*Math.sin(n)-Math.sin(e)*Math.cos(n)*Math.cos(s),l=this.m.theta,c=a*Math.cos(l)+o*Math.sin(l),h=-a*Math.sin(l)+o*Math.cos(l),f=Math.max(.1,Math.sin(r)),u=this.rayon*2.2;this.ombre(this.rayon*1.25,[c*u,f*u,-h*u]);let d=Vn((.55-r)/.5);this.jour.color.set("#fff4df").lerp(new Yt("#ff9d52"),d),this.jour.intensity=2.9-d*.7,this.ciel.intensity=1.6-d*.45,this.r.shadowMap.needsUpdate=!0,this.lance()}anime(t){if(this.balai){let r=this.balai.userData.c;this.balai.position.z=Math.sin(this.t*2.1)*r/2;return}if(xi&&this.ck!==this.cv2&&(this.ck=this.cv2,this.teinte(this.ck)),this.ck!==this.cv2&&(this.ck=this.cv2>this.ck?Math.min(1,this.ck+t*5):Math.max(0,this.ck-t*5),this.teinte(this.ck)),this.rt>4)return;this.rt+=t,this.r.shadowMap.needsUpdate=!0;let e=this.rt,n=this.dim.zmax+.6;if(this.pts){let r=this.pts.geometry.attributes.position,a=r.array;if(e<1.5){for(let l=0;l<this.zn.length;l++){let c=qe.sortie(Vn((e-this.rd[l]*.6)/.85));a[l*3+2]=this.zn[l]+(1-c)*(12+this.rd[l]*9)}r.needsUpdate=!0}this.pts.material.opacity=1-Vn((e-2.35)/.7),this.pts.visible=e<3.05}let s=qe.entre(Vn((e-1.25)/1.35));if(this.coupe.constant=sn||e>2.7?999:-1.85+(n+1.95)*s,this.grav)for(let r of this.grav)r.visible=e>1.35;this.dr=1+(1-qe.sortie(Vn(e/2.6)))*.28}recul(){let t=this.o.fov*Math.PI/180,e=2*Math.atan(Math.tan(t/2)*this.w/this.h);return this.rayon/Math.sin(Math.min(t,e)/2)*(e<t?.97:1.03)}image(t=1600,e=1200){let n=this.w,s=this.h,r=this.r.getPixelRatio();this.r.setPixelRatio(1),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.clearViewOffset(),this.cam.updateProjectionMatrix(),this.dessine();let a=document.createElement("canvas");a.width=t,a.height=e;let o=a.getContext("2d");o.drawImage(this.cv,0,0),this.w=n,this.h=s,this.r.setPixelRatio(r),this.taille(),this.dessine(),o.save(),o.globalAlpha=.13,o.fillStyle="#fff",o.font='700 54px "Bricolage Grotesque", sans-serif',o.translate(t/2,e/2),o.rotate(-.42);for(let l=-6;l<=6;l++)for(let c=-3;c<=3;c++)o.fillText("Aper\xE7u",c*420+l%2*210-90,l*170);return o.restore(),o.fillStyle="rgba(18,48,42,.86)",o.fillRect(0,e-92,t,92),o.fillStyle="#fff",o.font='700 40px "Bricolage Grotesque", sans-serif',o.textBaseline="middle",o.fillText("bicoquette.fr",44,e-45),o.font='500 30px "Bricolage Grotesque", sans-serif',o.textAlign="right",o.fillText("Votre maison en 3D, \xE0 partir de son adresse",t-44,e-45),a}},Yo=class extends Ds{nord(){}prepare(t,e,n){this.gros=.46,this.h0=11,this.montre(t,"Arbois",{toit:"#b4583f",mur:"#f8edd6",sol:"#a8c784",socle:"#fdfcf7",arbre:"#6aa35f",trait:"#5a4a3c"});let[s,r]=t.centre,a=t.theta,o=Math.cos(a),l=Math.sin(a),c=(v,m)=>[(v-s)*o+(m-r)*l,-(v-s)*l+(m-r)*o],h=n.n/2,f=new Be(e);f.colorSpace=De,f.needsUpdate=!0,this.ph=new _e(new en(h,h),new Pn({map:f,transparent:!0,toneMapped:!1})),this.ph.position.set(...c(0,0),-1.7),this.ph.rotation.z=-a,this.G.add(this.ph);let u=n.contour.map(v=>c(v[0]+t.recalage[0],v[1]+t.recalage[1])),d=[];u.forEach((v,m)=>{let g=u[(m+1)%u.length],M=Math.ceil(Math.hypot(g[0]-v[0],g[1]-v[1])/.5),T=Math.hypot(g[0]-v[0],g[1]-v[1]),E=(g[1]-v[1])/T*.17,A=-(g[0]-v[0])/T*.17;for(let b=0;b<M;b++){let p=[v[0]+(g[0]-v[0])*b/M,v[1]+(g[1]-v[1])*b/M],w=[v[0]+(g[0]-v[0])*(b+1)/M,v[1]+(g[1]-v[1])*(b+1)/M];d.push(p[0]-E,p[1]-A,0,w[0]-E,w[1]-A,0,w[0]+E,w[1]+A,0,p[0]-E,p[1]-A,0,w[0]+E,w[1]+A,0,p[0]+E,p[1]+A,0)}});let x=new ke;x.setAttribute("position",new be(d,3)),this.tr=new _e(x,new Pn({color:"#ffc72c",side:fn,transparent:!0,toneMapped:!1})),this.tr.position.z=-1.6,this.G.add(this.tr),this.nt=d.length/3,this.a0=-a,this.d0=this.d,this.k=[0,0,0,0],this.etat=-1,this.etape(0,!0)}etape(t,e){if(t===this.etat)return;this.etat=t,this.vise=[[1,1,0,0],[.3,1,1,0],[0,0,1,1]][t];let n=[[1.25,0,1.42],[.62,.35,1.12],[.42,.8,1.02]][t];this.ve=n[0],this.o.a=this.a0+n[1],this.vd=n[2],this.libre&&(this.libre=!1),(e||sn)&&(this.k=[...this.vise],this.e=this.ve,this.a=this.ab=this.o.a,this.dr=this.vd,this.fait=!1,!sn&&t===0&&(this.k[1]=0)),this.t0=this.t,this.lance()}anime(t){if(!this.ph)return;let e=[.9,1.1,.62,.7],n=!1;for(let c=0;c<4;c++){let h=this.vise[c];c===3&&this.k[2]<.8&&(h=Math.min(h,0)),c===0&&!h&&this.k[3]<.35&&(h=Math.min(this.k[0],.3));let f=h-this.k[c];f&&(this.k[c]+=Math.sign(f)*Math.min(Math.abs(f),t*e[c]*(f<0?1.8:1)),n=!0)}this.libre||(this.e+=(this.ve-this.e)*Math.min(1,t*2.6),this.ab=(this.ab??this.o.a)+(this.o.a-(this.ab??this.o.a))*Math.min(1,t*2.4)),this.dr+=(this.vd-this.dr)*Math.min(1,t*2.4);let[s,r,a,o]=this.k,l=this.pts.geometry.attributes.position.array;if(this.ph.material.opacity=s,this.ph.visible=s>0,this.tr.visible=r>0,this.tr.material.opacity=Math.min(1,s*3.4),s||(this.tr.visible=!1),this.tr.geometry.setDrawRange(0,Math.round(qe.entre(r)*this.nt/6)*6),n||!this.fait){this.fait=!0;for(let h=0;h<this.zn.length;h++){let f=qe.sortie(Vn((a*1.7-this.rd[h]*.7)/1));l[h*3+2]=this.zn[h]+(1-f)*(14+this.rd[h]*10)}this.pts.geometry.attributes.position.needsUpdate=!0,this.pts.material.opacity=Math.min(1,a*5)*(1-Vn((o-.72)/.28)),this.pts.visible=this.pts.material.opacity>.01;let c=this.dim.zmax+2.5;this.coupe.constant=o>=1?999:-1.85+c*qe.entre(o);for(let h of this.grav)h.visible=o>.12;this.r.shadowMap.needsUpdate=!0}}pas(t){let e=this.o.a;this.ab!==void 0&&!this.libre&&(this.o.a=this.ab),super.pas(t),this.libre||(this.o.a=e)}};var Zo="https://data.geopf.fr",Jo=async(i,t={},e="json")=>{let n=new AbortController,s=setTimeout(()=>n.abort(),2e4);t.signal?.addEventListener("abort",()=>n.abort());try{let r=await fetch(i,{signal:n.signal});if(!r.ok)throw new Error("ign-"+r.status);return await r[e]()}finally{clearTimeout(s)}};async function Ko(i,t){return(await Jo(`${Zo}/geocodage/search?limit=6&autocomplete=1&q=${encodeURIComponent(i)}`,{signal:t})).features.map(n=>({label:n.properties.label,type:n.properties.type,score:n.properties.score,x:n.properties.x,y:n.properties.y,cp:n.properties.postcode||"",lon:n.geometry.coordinates[0],lat:n.geometry.coordinates[1]}))}async function $u(i,t){try{return(await Jo(`${Zo}/geocodage/reverse?limit=1&index=address&lon=${i}&lat=${t}`)).features[0]?.properties.label||""}catch{return""}}function jo(i,t){let e=.08181919104281579,n=.725607765053267,s=11754255426096e-6,r=t*Math.PI/180,a=Math.log(Math.tan(Math.PI/4+r/2)*Math.pow((1-e*Math.sin(r))/(1+e*Math.sin(r)),e/2)),o=s*Math.exp(-n*a),l=n*(i-3)*Math.PI/180;return[7e5+o*Math.sin(l),12655612049876e-6-o*Math.cos(l)]}async function td(i,t,e){let n=await Jo(`${Zo}/wfs/ows?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetFeature&TYPENAMES=BDTOPO_V3:batiment&OUTPUTFORMAT=application/json&SRSNAME=EPSG:2154&BBOX=${i-e},${t-e},${i+e},${t+e},EPSG:2154&COUNT=400`),s=[];for(let r of n.features){let a=r.geometry;a&&(a.type==="Polygon"?[a.coordinates]:a.coordinates).forEach((o,l)=>{let c=o[0].slice(0,-1).map(h=>[h[0],h[1]]);c.length>2&&s.push({id:r.properties.cleabs+(l?"-"+l:""),ring:c,aire:Math.abs(c.reduce((h,f,u)=>{let d=c[(u+1)%c.length];return h+f[0]*d[1]-d[0]*f[1]},0)/2),usage:r.properties.usage_1||""})})}return s}var ed=(i,t,e,n,s)=>`${Zo}/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=${i}&STYLES=&CRS=EPSG:2154&BBOX=${t.join(",")}&WIDTH=${e}&HEIGHT=${n}&FORMAT=${s}`,Pr=(i,t,e,n)=>ed("HR.ORTHOIMAGERY.ORTHOPHOTOS",[i-e,t-e,i+e,t+e],n,n,"image/jpeg"),Zi=i=>new Promise((t,e)=>{let n=new Image;n.crossOrigin="anonymous",n.onload=()=>t(n),n.onerror=()=>e(new Error("photo")),n.src=i});async function nd(i,t,e){let n=e/4,s=async o=>{let l=await Jo(ed(`IGNF_LIDAR-HD_${o}_ELEVATION.ELEVATIONGRIDCOVERAGE.LAMB93`,[i-n,t-n,i+n,t+n],e,e,"image/x-bil;bits=32"),{},"arrayBuffer");if(l.byteLength!==e*e*4)throw new Error("hors-couverture");return new Float32Array(l)},[r,a]=await Promise.all([s("MNS"),s("MNT")]);return{mns:r,mnt:a}}async function id(i){let t=Uint8Array.from(atob(i.z),a=>a.charCodeAt(0)),e=new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer()),n=i.n,s=n*n,r=[];for(let a=0;a<2;a++){let o=new Float32Array(s),l=e.subarray(a*2*s),c=h=>(l[h]|l[s+h]<<8)<<16>>16;for(let h=0;h<n;h++){let f=0;for(let u=0;u<n;u++){let d=h*n+u;f=u?f+c(d):(h?Math.round((o[d-n]-i.z0)*50):0)+c(d),o[d]=f/50+i.z0}}r.push(o)}return{mns:r[0],mnt:r[1]}}var sd=(i,t,e)=>{let n=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){let a=e[s],o=e[r];a[1]>t!=o[1]>t&&i<(o[0]-a[0])*(t-a[1])/(o[1]-a[1])+a[0]&&(n=!n)}return n},rd=(i,t,e)=>{if(sd(i,t,e))return 0;let n=1e9;return e.forEach((s,r)=>{let a=e[(r+1)%e.length],o=a[0]-s[0],l=a[1]-s[1],c=Math.max(0,Math.min(1,((i-s[0])*o+(t-s[1])*l)/(o*o+l*l||1e-9)));n=Math.min(n,Math.hypot(i-s[0]-c*o,t-s[1]-c*l))}),n},ad=(i,t,e)=>i.map(n=>({b:n,s:rd(t,e,n.ring)+(n.usage==="Annexe"?12:0)+(n.aire<35?15:0)})).sort((n,s)=>n.s-s.s)[0];function Mx(i,t,e=2.5,n=46.5){for(let s=0;s<6;s++){let[r,a]=jo(e,n),o=111320,l=Math.cos(n*Math.PI/180),c=.725607765*(e-3)*Math.PI/180,h=i-r,f=t-a;e+=(h*Math.cos(c)+f*Math.sin(c))/(o*l),n+=(f*Math.cos(c)-h*Math.sin(c))/o}return[e,n]}function Sx(i){let[t,e]=i[0],n=0,s=0,r=0;if(i.forEach((l,c)=>{let h=i[(c+1)%i.length],f=(l[0]-t)*(h[1]-e)-(h[0]-t)*(l[1]-e);n+=f,s+=(l[0]+h[0]-2*t)*f,r+=(l[1]+h[1]-2*e)*f}),s=t+s/(3*n),r=e+r/(3*n),sd(s,r,i))return[s,r];let a=i.flatMap((l,c)=>{let h=i[(c+1)%i.length];return l[1]>r!=h[1]>r?[l[0]+(r-l[1])/(h[1]-l[1])*(h[0]-l[0])]:[]}).sort((l,c)=>l-c),o=0;for(let l=0;l+1<a.length;l+=2)a[l+1]-a[l]>o&&(o=a[l+1]-a[l],s=(a[l]+a[l+1])/2);return[s,r]}var Cc=i=>i.map(t=>Mx(...Sx(t.ring)).map(e=>e.toFixed(6)).join(",")).join(";"),od=i=>{let t=/^#maison=(-?[\d.]+,-?[\d.]+(?:;-?[\d.]+,-?[\d.]+){0,3})$/.exec(i);return t&&t[1].split(";").map(e=>e.split(",").map(Number))},ld=(i,t,e)=>[...new Set((t.plus||[]).map(([n,s])=>{let[r,a]=jo(n,s);return i.find(o=>o!==e&&rd(r,a,o.ring)<.5)}).filter(Boolean))];var Ex=0;function Ic(i,t){let e=i.querySelector("input[name=adresse]"),n="sugg"+ ++Ex,s=document.createElement("ul"),r=i.querySelector(".champ-msg"),a=[],o=-1,l,c,h=null;s.id=n,s.className="suggestions",s.setAttribute("role","listbox"),s.setAttribute("aria-label","Adresses propos\xE9es"),s.hidden=!0,e.parentElement.append(s);for(let[m,g]of Object.entries({role:"combobox","aria-autocomplete":"list","aria-controls":n,"aria-expanded":"false",autocomplete:"off",autocapitalize:"off",spellcheck:"false",enterkeyhint:"search"}))e.setAttribute(m,g);let f=(m,g)=>{r&&(r.textContent=m||"",r.classList.toggle("erreur",!!g))},u=()=>{s.hidden=!0,o=-1,e.setAttribute("aria-expanded","false"),e.removeAttribute("aria-activedescendant")},d=()=>{s.replaceChildren(...a.map((m,g)=>{let M=document.createElement("li"),T=e.value.trim().toLowerCase(),E=m.label,A=E.toLowerCase().indexOf(T);if(M.id=`${n}-${g}`,M.setAttribute("role","option"),M.setAttribute("aria-selected",g===o),A>=0&&T){let b=document.createElement("b");b.textContent=E.slice(A,A+T.length),M.append(E.slice(0,A),b,E.slice(A+T.length))}else M.textContent=E;return M.addEventListener("pointerdown",b=>{b.preventDefault(),x(m)}),M})),s.hidden=!a.length,e.setAttribute("aria-expanded",String(!!a.length)),o>=0?e.setAttribute("aria-activedescendant",`${n}-${o}`):e.removeAttribute("aria-activedescendant")},x=m=>{h=m,e.value=m.label,clearTimeout(c),l?.abort(),a=[],u(),f(""),t(m,i)},v=async(m,g)=>{l?.abort(),l=new AbortController;let M=l.signal;try{let T=await Ko(m,M);return M.aborted?null:T}catch{return M.aborted||g||f("Le service d\u2019adresses ne r\xE9pond pas. V\xE9rifiez votre connexion, puis r\xE9essayez.",!0),null}};return e.addEventListener("input",()=>{h=null,f(""),clearTimeout(c);let m=e.value.trim();if(m.length<4){l?.abort(),a=[],u();return}c=setTimeout(async()=>{let g=await v(m,!0);g&&document.activeElement===e&&(a=g,o=-1,d())},170)}),e.addEventListener("keydown",m=>{if(m.key==="Escape")return u();(m.key==="ArrowDown"||m.key==="ArrowUp")&&a.length?(m.preventDefault(),s.hidden=!1,o=(o+(m.key==="ArrowDown"?1:-1)+a.length+(o<0&&m.key==="ArrowUp"?1:0))%a.length,d()):m.key==="Enter"&&o>=0&&a[o]&&(m.preventDefault(),x(a[o]))}),e.addEventListener("blur",()=>setTimeout(u,120)),i.addEventListener("submit",async m=>{m.preventDefault(),clearTimeout(c);let g=e.value.trim();if(h&&h.label===g)return x(h);if(g.length<4){f("\xC9crivez le num\xE9ro, la rue et la commune.",!0),e.focus();return}i.classList.add("cherche");let M=await v(g);if(i.classList.remove("cherche"),!!M){if(!M.length||M[0].score<.35){f("Nous ne trouvons pas cette adresse. V\xE9rifiez la rue et la commune.",!0),e.focus();return}x(M[0])}}),{valeur:()=>h,pose:m=>{h=m,e.value=m.label}}}var wx="http://www.w3.org/2000/svg",Qo=class{constructor(t,e){this.el=t,this.change=e,this.img=t.querySelector("img"),this.svg=t.querySelector("svg"),this.B=new Map,this.sel=new Set,this.r=32,this.prise(),t.querySelector('[data-z="1"]').addEventListener("click",()=>this.vers(this.x,this.y,Math.max(20,this.r/1.5))),t.querySelector('[data-z="-1"]').addEventListener("click",()=>this.vers(this.x,this.y,Math.min(150,this.r*1.5)))}prise(){let t=null,e=this.el;e.addEventListener("pointerdown",s=>{s.target.closest("button")||(t={x:s.clientX,y:s.clientY,dx:0,dy:0,id:s.pointerId,cible:s.target.closest("[data-id]")?.dataset.id})}),e.addEventListener("pointermove",s=>{!t||s.pointerId!==t.id||(t.dx=s.clientX-t.x,t.dy=s.clientY-t.y,Math.hypot(t.dx,t.dy)>7&&!t.g&&(t.g=!0,e.setPointerCapture(t.id),e.classList.add("tenu")),t.g&&this.plan(t.dx,t.dy))});let n=s=>{if(!t||s.pointerId!==t.id)return;let r=t;if(t=null,e.classList.remove("tenu"),r.g){let a=2*this.r/this.el.clientWidth;this.vers(this.x-r.dx*a,this.y+r.dy*a,this.r)}else s.type==="pointerup"&&r.cible&&this.touche(r.cible)};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),this.svg.addEventListener("keydown",s=>{let r=s.target.dataset?.id;r&&(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),this.touche(r))})}plan(t,e){this.img.style.translate=this.svg.style.translate=`${t}px ${e}px`}touche(t){this.plusieurs&&this.sel.size?this.sel.has(t)?this.sel.size>1&&this.sel.delete(t):this.sel.size<4&&this.sel.add(t):this.sel=new Set([t]),this.dessine(),this.change([...this.sel].map(e=>this.B.get(e)))}async vers(t,e,n){this.x=t,this.y=e,this.r=n;let s=this.j=(this.j||0)+1,r=Math.min(900,Math.round(this.el.clientWidth*Math.min(2,devicePixelRatio||1))||600);this.el.classList.add("charge");let[a,o]=await Promise.allSettled([Zi(Pr(t,e,n,r)),td(t,e,n*1.15)]);if(s===this.j){if(this.el.classList.remove("charge"),a.status==="fulfilled"&&(this.img.src=a.value.src),o.status==="fulfilled")for(let l of o.value)this.B.set(l.id,l);else if(!this.B.size)throw o.reason;return this.plan(0,0),this.dessine(),o.value}}fixe(t,e){this.x=t.x,this.y=t.y,this.r=t.n/4,this.img.src=e,this.B=new Map;let n=s=>s.map(r=>[r[0]+t.x,r[1]+t.y]);this.B.set(t.id,{id:t.id,ring:n(t.contour),aire:211}),t.voisins.forEach((s,r)=>this.B.set("v"+r,{id:"v"+r,ring:n(s),aire:0})),this.sel=new Set([t.id]),this.plan(0,0),this.dessine()}dessine(){let t=this.r,e=document.activeElement?.dataset?.id;this.svg.setAttribute("viewBox",`${-t} ${-t} ${2*t} ${2*t}`),this.svg.replaceChildren(...[...this.B.values()].filter(n=>n.ring.some(s=>Math.abs(s[0]-this.x)<t*1.2&&Math.abs(s[1]-this.y)<t*1.2)).map(n=>{let s=document.createElementNS(wx,"path");s.setAttribute("d","M"+n.ring.map(a=>`${(a[0]-this.x).toFixed(2)} ${(this.y-a[1]).toFixed(2)}`).join("L")+"Z"),s.dataset.id=n.id;let r=this.sel.has(n.id);return s.setAttribute("class",r?"choisi":""),s.setAttribute("tabindex","0"),s.setAttribute("role","button"),s.setAttribute("aria-pressed",r),s.setAttribute("aria-label",`B\xE2timent de ${Math.round(n.aire)} m\xB2`),s})),e&&this.svg.querySelector(`[data-id="${e}"]`)?.focus()}};var hd=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Ji=i=>{let t=[...i].sort((e,n)=>e-n);return t.length?t[t.length>>1]:0},Ze=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2},wn=(i,t,e)=>{let n=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){let a=e[s],o=e[r];a[1]>t!=o[1]>t&&i<(o[0]-a[0])*(t-a[1])/(o[1]-a[1])+a[0]&&(n=!n)}return n},Di=(i,t,e)=>{let n=1e9;for(let s=0;s<e.length;s++){let r=e[s],a=e[(s+1)%e.length],o=a[0]-r[0],l=a[1]-r[1],c=o*o+l*l||1e-9,h=Math.max(0,Math.min(1,((i-r[0])*o+(t-r[1])*l)/c));n=Math.min(n,Math.hypot(i-r[0]-h*o,t-r[1]-h*l))}return n};function Tx(i,t){let e=0,n=0,s=-1;for(let a=0;a<i.length;a++)for(let o=a+1;o<i.length;o++){let l=Math.hypot(i[a][0]-i[o][0],i[a][1]-i[o][1]);l>s&&(s=l,e=a,n=o)}let r=a=>{if(a.length<3)return a;let o=a[0],l=a[a.length-1],c=Math.hypot(l[0]-o[0],l[1]-o[1])||1e-9,h=0,f=0;for(let u=1;u<a.length-1;u++){let d=Math.abs((l[0]-o[0])*(o[1]-a[u][1])-(o[0]-a[u][0])*(l[1]-o[1]))/c;d>h&&(h=d,f=u)}return h>t?[...r(a.slice(0,f+1)).slice(0,-1),...r(a.slice(f))]:[o,l]};return[...r(i.slice(e,n+1)).slice(0,-1),...r([...i.slice(n),...i.slice(0,e+1)]).slice(0,-1)]}function Ax(i){let t=0,e=0;for(let n=0;n<i.length;n++){let s=i[n],r=i[(n+1)%i.length],a=Math.hypot(r[0]-s[0],r[1]-s[1]),o=4*Math.atan2(r[1]-s[1],r[0]-s[0]);t+=a*a*Math.cos(o),e+=a*a*Math.sin(o)}return Math.atan2(e,t)/4}function cd(i){let t=Tx(i,.3);Ze(t)<0&&t.reverse();let e=t.map((o,l)=>{let c=t[(l+1)%t.length],h=c[0]-o[0],f=c[1]-o[1],u=Math.hypot(h,f),d=Math.abs(Math.atan2(f,h))*180/Math.PI;return d<16||d>164?{t:"h",k:(o[1]+c[1])/2,L:u,a:o,b:c}:Math.abs(d-90)<16?{t:"v",k:(o[0]+c[0])/2,L:u,a:o,b:c}:{t:"o",L:u,a:o,b:c,n:[f/u,-h/u],c:(f*o[0]-h*o[1])/u}}).filter(o=>o.L>.05);for(let o=0;o<12;o++){let l=!1;for(let c=0;c<e.length&&e.length>4;c++){let h=e[(c+e.length-1)%e.length],f=e[c],u=e[(c+1)%e.length];if(f.L<.9&&f.t!=="o"&&h.t===u.t&&h.t!==f.t&&h.t!=="o"&&Math.abs(h.k-u.k)<.9){let d={...h,k:(h.k*h.L+u.k*u.L)/(h.L+u.L),L:h.L+u.L,b:u.b},x=e.indexOf(h);e[x]=d,e=e.filter(v=>v!==f&&v!==u),l=!0;break}}if(!l){for(let c=0;c<e.length;c++){let h=e[c],f=e[(c+1)%e.length];if(h===f)break;if(h.t===f.t&&h.t!=="o"){if(Math.abs(h.k-f.k)<.45||e.length<5)e[c]={...h,k:(h.k*h.L+f.k*f.L)/(h.L+f.L),L:h.L+f.L,b:f.b},e=e.filter(u=>u!==f);else{let u=h.b;e.splice(c+1,0,{t:h.t==="h"?"v":"h",k:h.t==="h"?u[0]:u[1],L:Math.abs(h.k-f.k),a:u,b:u})}l=!0;break}}if(!l)break}}let n=o=>o.t==="h"?[0,1,o.k]:o.t==="v"?[1,0,o.k]:[o.n[0],o.n[1],o.c],s=[];for(let o=0;o<e.length;o++){let l=n(e[o]),c=n(e[(o+1)%e.length]),h=l[0]*c[1]-l[1]*c[0];if(Math.abs(h)<.05){s.push(e[o].b);continue}s.push([(l[2]*c[1]-l[1]*c[2])/h,(l[0]*c[2]-l[2]*c[0])/h])}let r=Math.abs(Ze(s))/Math.abs(Ze(t)),a=s.some(o=>Di(o[0],o[1],t)>1.2);return s.length>=3&&r>.86&&r<1.16&&!a?s:t}function $o(i){let t=0,e=0,n=0,s=0,r=0,a=0,o=0,l=0,c=0;for(let d of i)t++,e+=d.u,n+=d.v,s+=d.z;e/=t,n/=t,s/=t;for(let d of i){let x=d.u-e,v=d.v-n,m=d.z-s;r+=x*x,a+=x*v,o+=v*v,l+=x*m,c+=v*m}let h=r*o-a*a;if(h<1e-6)return null;let f=(l*o-c*a)/h,u=(c*r-l*a)/h;return{a:f,b:u,c:s-f*e-u*n}}function Dc(i,t){let e=Math.hypot(i.a,i.b),n=0,s=0,r=0;for(let d of t)n+=d.u,s+=d.v,r+=d.z;let a=t.length;if(n/=a,s/=a,r/=a,e<.055)return{a:0,b:0,c:Ji(t.map(d=>d.z)),cale:1};let o=Math.atan2(i.b,i.a),l=Math.round(o/(Math.PI/2))*Math.PI/2;if(Math.abs(o-l)>14*Math.PI/180)return{...i,cale:0};let c=[Math.round(Math.cos(l)),Math.round(Math.sin(l))],h=0,f=0;for(let d of t){let x=(d.u-n)*c[0]+(d.v-s)*c[1];h+=x*x,f+=x*(d.z-r)}let u=h>1e-6?f/h:e;return{a:u*c[0],b:u*c[1],c:r-u*(n*c[0]+s*c[1]),cale:1}}var mn=(i,t,e)=>i.a*t+i.b*e+i.c;function Rx(i){let t=0,e=0;for(let o of i)t+=o.u,e+=o.v;t/=i.length,e/=i.length;let n=0,s=0,r=0;for(let o of i)n+=(o.u-t)**2,s+=(o.u-t)*(o.v-e),r+=(o.v-e)**2;n/=i.length,s/=i.length,r/=i.length;let a=(n+r)/2-Math.sqrt(((n-r)/2)**2+s*s);return Math.sqrt(Math.max(0,12*a))+.1}function Cx(i,t,e=1){let n=hd(7),s=(f,u)=>f*4096+u,r=new Map;i.forEach(f=>r.set(s(f.i,f.j),f));let a=new Set(i),o=[],l=(f,u)=>{let d=.11+.1*Math.min(1,Math.hypot(f.a,f.b)),x=new Set([u]),v=[u];for(;v.length;){let m=v.pop();for(let g=-1;g<=1;g++)for(let M=-1;M<=1;M++){let T=r.get(s(m.i+g,m.j+M));T&&a.has(T)&&!x.has(T)&&Math.abs(T.z-mn(f,T.u,T.v))<d&&(x.add(T),v.push(T))}}return x},c=Math.max(9,Math.min(22,.025*t))*e,h=0;for(let f=0;f<14&&a.size>c;f++){let u=[...a],d=null;for(let g=0;g<260;g++){let M=u[n()*u.length|0],T=[];for(let p=0;p<14&&T.length<5;p++){let w=r.get(s(M.i+Math.round((n()-.5)*9),M.j+Math.round((n()-.5)*9)));w&&a.has(w)&&w!==M&&T.push(w)}if(T.length<4)continue;let E=$o([M,...T]);if(!E||Math.hypot(E.a,E.b)>2.2)continue;let A=.1+.1*Math.hypot(E.a,E.b);if([M,...T].some(p=>Math.abs(p.z-mn(E,p.u,p.v))>A))continue;let b=l(E,M);(!d||b.size>d.C.size)&&(d={P:E,C:b,p:M})}if(!d||d.C.size<c)break;for(let g=0;g<4;g++){let M=[...d.C],T=$o(M);if(!T)break;let E=Dc(T,M),A=null;for(let p of d.C)if(Math.abs(p.z-mn(E,p.u,p.v))<.08){A=p;break}if(!A)break;let b=l(E,A);if(b.size<d.C.size*.75)break;d={P:E,C:b,p:A}}for(let g of d.C)a.delete(g);let x=[...d.C],v=Rx(x),m=Math.hypot(d.P.a,d.P.b);if(v<1.15||m>1.3&&(v<1.35||x.length<14)||m>1.7&&(v<1.9||x.length<30)){if(h++,h>8)break;f--;continue}o.push({...d.P,pts:x})}for(let f=0;f<o.length;f++)for(let u=o.length-1;u>f;u--){let d=o[f],x=o[u];if(Math.hypot(d.a-x.a,d.b-x.b)<.07&&Ji(x.pts.map(m=>Math.abs(m.z-mn(d,m.u,m.v))))<.16){let m=[...d.pts,...x.pts],g=$o(m);g&&(o[f]={...Dc(g,m),pts:m},o.splice(u,1))}}for(let f=0;f<o.length;f++)for(let u=f+1;u<o.length;u++){let d=o[f],x=o[u];if(!d.cale||!x.cale)continue;let v=Math.hypot(d.a,d.b),m=Math.hypot(x.a,x.b);if(v>.1&&m>.1&&Math.abs(v-m)<.07){let g=(v*d.pts.length+m*x.pts.length)/(d.pts.length+x.pts.length);for(let[M,T]of[[d,v],[x,m]])M.a*=g/T,M.b*=g/T,M.c=Ji(M.pts.map(E=>E.z-M.a*E.u-M.b*E.v))}}return o}function Ix(i,t,e){let n=[],s=[];for(let r=0;r<i.length;r++){let a=i[r],o=i[(r+1)%i.length],l=t[0]*a[0]+t[1]*a[1]-e,c=t[0]*o[0]+t[1]*o[1]-e;if(l>=-1e-7&&n.push(a),l<=1e-7&&s.push(a),l>1e-7&&c<-1e-7||l<-1e-7&&c>1e-7){let h=l/(l-c),f=[a[0]+h*(o[0]-a[0]),a[1]+h*(o[1]-a[1])];n.push(f),s.push(f)}}return[n,s]}function Px(i,t){let e=i.length,n=i.map((s,r)=>{let a=i[(r+1)%e],o=Math.hypot(a[0]-s[0],a[1]-s[1])||1e-9,l=[(a[1]-s[1])/o,-(a[0]-s[0])/o];return[l[0],l[1],l[0]*s[0]+l[1]*s[1]+t[r]]});return i.map((s,r)=>{let a=n[(r+e-1)%e],o=n[r],l=a[0]*o[1]-a[1]*o[0];return Math.abs(l)<.05?[s[0]+o[0]*t[r],s[1]+o[1]*t[r]]:[(a[2]*o[1]-a[1]*o[2])/l,(a[0]*o[2]-a[2]*o[0])/l]})}var Pc=i=>Math.round(i[0]*1e3)+"|"+Math.round(i[1]*1e3);function Lx(i,t){let e=new Map,n=0;i.forEach((a,o)=>{if(!t(a))return;let l=Ze(a.p)>0,c=a.p.map((h,f)=>{let u=a.vo.find(d=>d.i===f);return!u||!t(i[u.o])});a.p.forEach((h,f)=>{if(!c[f])return;let u=a.p[(f+1)%a.p.length],[d,x]=l?[h,u]:[u,h],v=Pc(d);Pc(x)!==v&&(e.has(v)||e.set(v,[]),e.get(v).push([d,x]),n++)})});let s=null,r=0;for(;n>0;){let a=null;for(let[c,h]of e)if(h.length){a=c;break}if(!a)break;let o=[],l=a;for(let c=0;c<5e3;c++){let h=e.get(l);if(!h||!h.length)break;let[f,u]=h.pop();if(n--,o.push(f),l=Pc(u),l===a)break}o.length>2&&Ze(o)>r&&(r=Ze(o),s=o)}return s?s.filter((a,o)=>{let l=s[(o+s.length-1)%s.length],c=s[(o+1)%s.length];return Math.abs((a[0]-l[0])*(c[1]-a[1])-(a[1]-l[1])*(c[0]-a[0]))>1e-5*(1+Math.hypot(c[0]-l[0],c[1]-l[1]))}):null}var tl=(i,t,e,n)=>i.push(t[0],t[1],t[2],e[0],e[1],e[2],n[0],n[1],n[2]),Tn=(i,t,e,n,s)=>{tl(i,t,e,n),tl(i,t,n,s)},Lc=(i,t,e,n,s,r,a)=>{let o=t-n/2,l=t+n/2,c=e-s/2,h=e+s/2;Tn(i,[o,c,r],[l,c,r],[l,c,a],[o,c,a]),Tn(i,[l,c,r],[l,h,r],[l,h,a],[l,c,a]),Tn(i,[l,h,r],[o,h,r],[o,h,a],[l,h,a]),Tn(i,[o,h,r],[o,c,r],[o,c,a],[o,h,a]),Tn(i,[o,c,a],[l,c,a],[l,h,a],[o,h,a])};function Dx({contour:i,voisins:t,mns:e,mnt:n,n:s,H:r,rug:a,solXY:o,calage:l,options:c={}}){let h=s*.5/2,f=98,u=l;if(!u){let N=i.map(tt=>tt[0]),G=i.map(tt=>tt[1]),V=Math.min(...N)-5,y=Math.max(...N)+5,_=Math.min(...G)-5,U=Math.max(...G)+5,st=[];for(let tt=0;tt<s;tt++)for(let X=0;X<s;X++){let $=(X+.5)*.5-h,gt=h-(tt+.5)*.5,dt=tt*s+X;$>V&&$<y&&gt>_&&gt<U&&st.push([$,gt,r[dt]<1.5?0:a[dt]<.17?1:.35])}let W=-1e9;u=[0,0];let et=(tt,X)=>t.some($=>wn(tt,X,$));for(let tt=-3;tt<=3;tt+=.5)for(let X=-3;X<=3;X+=.5){let $=0,gt=0,dt=0,I=0;for(let[ft,pt,St]of st){let yt=ft-tt,zt=pt-X,mt=wn(yt,zt,i),Xt=Di(yt,zt,i);mt&&Xt>.3?($+=St,gt++):!mt&&Xt>.5&&Xt<1.7&&!et(yt,zt)&&(dt+=St,I++)}let nt=(gt?$/gt:0)-(I?dt/I:0)-.012*Math.hypot(tt,X)-.012*(tt*tt+X*X);nt>W&&(W=nt,u=[tt,X])}}let d=i.map(N=>[N[0]+u[0],N[1]+u[1]]);Ze(d)<0&&d.reverse();let x=Ax(d),v=Math.cos(x),m=Math.sin(x),g=(Math.min(...d.map(N=>N[0]))+Math.max(...d.map(N=>N[0])))/2,M=(Math.min(...d.map(N=>N[1]))+Math.max(...d.map(N=>N[1])))/2,T=(N,G)=>[(N-g)*v+(G-M)*m,-(N-g)*m+(G-M)*v],E=(N,G)=>[g+N*v-G*m,M+N*m+G*v],A=(N,G)=>o(...E(N,G)),b=cd(d.map(N=>T(N[0],N[1])));Ze(b)<0&&b.reverse();let p=t.map(N=>N.map(G=>T(G[0]+u[0],G[1]+u[1]))),w=[],L=new Map,C=b.map(N=>N[0]),B=b.map(N=>N[1]),q=Math.min(...C)-1,F=Math.max(...C)+1,Z=Math.min(...B)-1,Q=Math.max(...B)+1;for(let N=0;N<s;N++)for(let G=0;G<s;G++){let[V,y]=T((G+.5)*.5-h,h-(N+.5)*.5),_=N*s+G;V>q&&V<F&&y>Z&&y<Q&&w.push({i:G,j:N,u:V,v:y,z:e[_],h:r[_],bas:r[_]<1.3,r:a[_]})}let ct=N=>{let G=w.filter(V=>wn(V.u,V.v,N)&&Di(V.u,V.v,N)>(V.bas?.6:.3)&&(V.bas||V.h>1.7));return L.clear(),G.forEach(V=>L.set(V.i*4096+V.j,V)),G},J=ct(b),ht=Math.abs(Ze(b)),it=J.filter(N=>!N.bas);if(it.length*.5*.5<.3*ht)throw new Error("batiment-absent");let ot=Cx(it,it.length,c.gros||1);ot.length||(ot=[{a:0,b:0,c:Ji(it.map(N=>N.z)),pts:it,cale:1}]);let k=N=>{let G=N.pts.map(V=>V.z).sort((V,y)=>V-y);return N.lo=G[G.length*.02|0],N.hi=G[G.length*.98|0],N};ot.forEach(k);let R=J.filter(N=>N.bas).length*.5*.5>3.5,D=new Map;ot.forEach((N,G)=>N.pts.forEach(V=>D.set(V,G))),J.forEach(N=>{N.bas&&D.set(N,f)}),(()=>{let N=J.filter(G=>!D.has(G));for(let G=0;G<5;G++)for(let V of N){if(D.has(V))continue;let y=-1,_=.7;for(let U=-1;U<=1;U++)for(let st=-1;st<=1;st++){let W=L.get((V.i+U)*4096+V.j+st);if(W&&D.has(W)){let et=D.get(W);if(et===f)continue;let tt=Math.abs(V.z-mn(ot[et],V.u,V.v));tt<_&&(_=tt,y=et)}}y>=0&&D.set(V,y)}})();let H=(N,G,V)=>{let y=0;for(let _=0;_<N.p.length;_++){let U=N.p[_],st=N.p[(_+1)%N.p.length],W=(st[0]-U[0])*(V-U[1])-(st[1]-U[1])*(G-U[0]);if(!(Math.abs(W)<1e-9)){if(!y)y=Math.sign(W);else if(Math.sign(W)!==y)return!1}}return!0},at=(N,G,V,y)=>{let _=[],U=(ut,Et,Ct,Rt=.12)=>{let Dt=Math.hypot(ut,Et);if(!(Dt<1e-9)){ut/=Dt,Et/=Dt,Ct/=Dt,(ut<-1e-6||Math.abs(ut)<1e-6&&Et<0)&&(ut=-ut,Et=-Et,Ct=-Ct);for(let jt of _)if(Math.abs(jt[0]-ut)+Math.abs(jt[1]-Et)<.02&&Math.abs(jt[2]-Ct)<Rt)return;_.push([ut,Et,Ct])}};for(let ut of[N,G,...y])ut.forEach((Et,Ct)=>{let Rt=ut[(Ct+1)%ut.length],Dt=Rt[0]-Et[0],jt=Rt[1]-Et[1];Math.hypot(Dt,jt)>.02&&U(jt,-Dt,jt*Et[0]-Dt*Et[1],.02)});let st=new Map;for(let ut of J)for(let[Et,Ct]of[[1,0],[0,1]]){let Rt=L.get((ut.i+Et)*4096+ut.j+Ct);if(!Rt||!D.has(ut)||!D.has(Rt))continue;let Dt=D.get(ut),jt=D.get(Rt);if(Dt===jt)continue;let Vt=Math.min(Dt,jt)*99+Math.max(Dt,jt);st.has(Vt)||st.set(Vt,[]),st.get(Vt).push([(ut.u+Rt.u)/2,(ut.v+Rt.v)/2])}for(let[ut,Et]of st){if(Et.length<3)continue;let Ct=Et;if(ut%99!==f){let Rt=V[ut/99|0],Dt=V[ut%99],jt=Rt.a-Dt.a,Vt=Rt.b-Dt.b,Te=Dt.c-Rt.c,Ye=Math.hypot(jt,Vt);if(Ye>.09){let an=Et.filter(An=>Math.abs(jt*An[0]+Vt*An[1]-Te)/Ye<.9);an.length>=Math.max(3,.25*Et.length)&&(U(jt,Vt,Te),Ct=Et.filter(An=>!an.includes(An)))}}for(let Rt=0;Rt<3&&Ct.length>=4;Rt++){let Dt=null;for(let Vt of[0,1])for(let Te of Ct){let Ye=Ct.filter(an=>Math.abs(an[Vt]-Te[Vt])<.55);(!Dt||Ye.length>Dt.pr.length)&&(Dt={ax:Vt,pr:Ye})}if(Dt.pr.length<4)break;let jt=Ji(Dt.pr.map(Vt=>Vt[Dt.ax]));for(let Vt of _)if(Math.abs(Vt[Dt.ax])>.999&&Math.abs(Vt[2]-jt)<.65){jt=Vt[2];break}U(Dt.ax?0:1,Dt.ax?1:0,jt),Ct=Ct.filter(Vt=>!Dt.pr.includes(Vt))}}let W=G.map(ut=>ut[0]),et=G.map(ut=>ut[1]),tt=Math.min(...W)-.5,X=Math.max(...W)+.5,$=Math.min(...et)-.5,gt=Math.max(...et)+.5,dt=[[[tt,$],[X,$],[X,gt],[tt,gt]]];for(let ut of _){let Et=[];for(let Ct of dt){let[Rt,Dt]=Ix(Ct,ut,ut[2]);Rt.length>2&&Math.abs(Ze(Rt))>1e-4&&Et.push(Rt),Dt.length>2&&Math.abs(Ze(Dt))>1e-4&&Et.push(Dt)}if(dt=Et,dt.length>4e3)break}dt=dt.map(ut=>{let Et=[ut.reduce((Ct,Rt)=>Ct+Rt[0],0)/ut.length,ut.reduce((Ct,Rt)=>Ct+Rt[1],0)/ut.length];return{p:Ze(ut)<0?ut.reverse():ut,c:Et,S:Math.abs(Ze(ut)),int:wn(Et[0],Et[1],N),ext:wn(Et[0],Et[1],G),lab:-1}});let I=(ut,Et)=>Math.round((ut[0]+Et[0])*500)*1e6+Math.round((ut[1]+Et[1])*500),nt=new Map;dt.forEach((ut,Et)=>ut.p.forEach((Ct,Rt)=>{let Dt=I(Ct,ut.p[(Rt+1)%ut.p.length]);nt.has(Dt)||nt.set(Dt,[]),nt.get(Dt).push(Et)})),dt.forEach((ut,Et)=>{ut.vo=ut.p.map((Ct,Rt)=>{let Dt=ut.p[(Rt+1)%ut.p.length],jt=nt.get(I(Ct,Dt)),Vt=jt.length>1?jt[0]===Et?jt[1]:jt[0]:-1;return{i:Rt,o:Vt,a:Ct,b:Dt,L:Math.hypot(Ct[0]-Dt[0],Ct[1]-Dt[1])}}).filter(Ct=>Ct.o>=0)});let ft=V.length,pt=ft+(R?1:0),St=ut=>ut===ft?f:ut;dt.forEach(ut=>{ut.cout=new Float64Array(pt),ut.n=0,ut.bb=[Math.min(...ut.p.map(Et=>Et[0])),Math.max(...ut.p.map(Et=>Et[0])),Math.min(...ut.p.map(Et=>Et[1])),Math.max(...ut.p.map(Et=>Et[1]))]});let yt=dt.map((ut,Et)=>Et).filter(ut=>dt[ut].int);for(let ut of J)for(let Et of yt){let Ct=dt[Et],Rt=Ct.bb;if(!(ut.u<Rt[0]-.13||ut.u>Rt[1]+.13||ut.v<Rt[2]-.13||ut.v>Rt[3]+.13)){for(let[Dt,jt]of[[-.125,-.125],[.125,-.125],[-.125,.125],[.125,.125]])if(H(Ct,ut.u+Dt,ut.v+jt)){Ct.n++;for(let Vt=0;Vt<pt;Vt++)Ct.cout[Vt]+=(Vt===ft?ut.bas?0:.55:ut.bas?.55:Math.min(.55,Math.abs(ut.z-mn(V[Vt],ut.u,ut.v))))/4}}}for(let ut of yt){let Et=dt[ut];V.forEach((Ct,Rt)=>{let Dt=0,jt=.35+.95*Math.hypot(Ct.a,Ct.b);for(let Te of Et.p){let Ye=mn(Ct,Te[0],Te[1]);Dt=Math.max(Dt,Ye-Ct.hi-jt,Ct.lo-Ye-jt)}Dt>0&&(Et.cout[Rt]+=Math.min(2.5,Dt)*(.4+1.5*Et.S));let Vt=1e9;for(let Te of Ct.pts)Vt=Math.min(Vt,Math.hypot(Te.u-Et.c[0],Te.v-Et.c[1]));Vt>1.6&&(Et.cout[Rt]+=Math.min(3,Vt-1.6)*(.1+.16*Et.S))})}let zt=hd(11),mt=(ut,Et)=>ut===ft?-9:mn(V[ut],Et[0],Et[1]);dt.forEach((ut,Et)=>ut.vo.forEach(Ct=>{Ct.t=new Float64Array(pt*pt);for(let Rt=0;Rt<pt;Rt++)for(let Dt=0;Dt<pt;Dt++)Rt!==Dt&&(Ct.t[Rt*pt+Dt]=Ct.L*(.1+.42*(Math.min(1.3,Math.abs(mt(Rt,Ct.a)-mt(Dt,Ct.a)))+Math.min(1.3,Math.abs(mt(Rt,Ct.b)-mt(Dt,Ct.b))))))}));let Xt=(ut,Et)=>{let Ct=dt[ut],Rt=Ct.cout[Et];for(let Dt of Ct.vo){let jt=dt[Dt.o];jt.int&&(Rt+=Dt.t[Et*pt+jt.lab])}return Rt};for(let ut of yt){let Et=1e18,Ct=dt[ut];for(let Rt=0;Rt<pt;Rt++)Ct.cout[Rt]<Et&&(Et=Ct.cout[Rt],Ct.lab=Rt)}let Ft=()=>{let ut=0;for(let Et of yt){let Ct=dt[Et];ut+=Ct.cout[Ct.lab];for(let Rt of Ct.vo)dt[Rt.o].int&&Rt.o>Et&&(ut+=Rt.t[Ct.lab*pt+dt[Rt.o].lab])}return ut},At=()=>{for(let ut=0;ut<12;ut++){let Et=0;for(let Rt of yt){let Dt=dt[Rt].lab,jt=Xt(Rt,Dt);for(let Vt=0;Vt<pt;Vt++){let Te=Xt(Rt,Vt);Te<jt-1e-9&&(jt=Te,Dt=Vt)}Dt!==dt[Rt].lab&&(dt[Rt].lab=Dt,Et++)}let Ct=new Set;for(let Rt of yt){if(Ct.has(Rt))continue;let Dt=[],jt=[Rt],Vt=dt[Rt].lab;for(Ct.add(Rt);jt.length;){let on=jt.pop();Dt.push(on);for(let ln of dt[on].vo)dt[ln.o].int&&!Ct.has(ln.o)&&dt[ln.o].lab===Vt&&(Ct.add(ln.o),jt.push(ln.o))}let Te=new Set(Dt),Ye=on=>{let ln=0;for(let vi of Dt){ln+=dt[vi].cout[on];for(let $i of dt[vi].vo)dt[$i.o].int&&!Te.has($i.o)&&(ln+=$i.t[on*pt+dt[$i.o].lab])}return ln},an=Vt,An=Ye(Vt);for(let on=0;on<pt;on++){let ln=Ye(on);ln<An-1e-9&&(An=ln,an=on)}if(an!==Vt){for(let on of Dt)dt[on].lab=an;Et++}}if(!Et)break}};At();let $t=dt.map(ut=>ut.lab),Ce=Ft();if(pt>1)for(let ut=0;ut<3;ut++){let Et=Math.min(26e3,yt.length*160);for(let Rt=0;Rt<Et;Rt++){let Dt=1.6*Math.pow(.02,Rt/Et),jt=yt[zt()*yt.length|0],Vt=dt[jt],Te;if(zt()<.85){let an=Vt.vo[zt()*Vt.vo.length|0];if(!an||!dt[an.o].int)continue;Te=dt[an.o].lab}else Te=zt()*pt|0;if(Te===Vt.lab)continue;let Ye=Xt(jt,Te)-Xt(jt,Vt.lab);(Ye<0||zt()<Math.exp(-Ye/Dt))&&(Vt.lab=Te)}At();let Ct=Ft();Ct<Ce-1e-6&&(Ce=Ct,$t=dt.map(Rt=>Rt.lab))}return dt.forEach((ut,Et)=>{ut.lab=St($t[Et]),ut.int&&ut.lab===f&&(ut.int=!1,ut.vide=!0),delete ut.cout,ut.vo.forEach(Ct=>{delete Ct.t})}),{cells:dt,energie:Ce}},xt=(N,G)=>{D.clear();for(let V of J){if(V.bas){D.set(V,f);continue}let y=N.find(_=>(_.int||_.auv)&&H(_,V.u,V.v));y&&(V.e=Math.abs(V.z-mn(G[y.lab],V.u,V.v)),D.set(V,y.lab))}},lt=N=>Px(N,N.map((G,V)=>_t(N)[V]?.03:c.debord??.34)),_t=N=>N.map((G,V)=>{let y=N[(V+1)%N.length],_=Math.hypot(y[0]-G[0],y[1]-G[1])||1,U=(y[1]-G[1])/_,st=-(y[0]-G[0])/_,W=0;for(let et of[.2,.5,.8]){let tt=G[0]+et*(y[0]-G[0])+U*.7,X=G[1]+et*(y[1]-G[1])+st*.7;p.some($=>wn(tt,X,$))&&W++}return W>=2}),{cells:bt}=at(b,lt(b),ot,[]),vt=b;{let N=w.filter(G=>!wn(G.u,G.v,b)&&!p.some(V=>wn(G.u,G.v,V)));for(let G of bt)if(!(G.int||G.vide)){if(G.c[0]<q+1||G.c[0]>F-1||G.c[1]<Z+1||G.c[1]>Q-1){G.hors=!0;continue}G.q=N.filter(V=>V.u>G.bb[0]&&V.u<G.bb[1]&&V.v>G.bb[2]&&V.v<G.bb[3]&&H(G,V.u,V.v))}for(let G=0;G<30;G++){let V=0;for(let y of bt){if(y.int||y.vide||y.hors||y.auv)continue;let _={},U=0,st=0;for(let W of y.vo){let et=bt[W.o];st+=W.L,(et.int||et.auv)&&(_[et.lab]=(_[et.lab]||0)+W.L,U+=W.L)}if(U)for(let W of Object.keys(_).sort((et,tt)=>_[tt]-_[et])){let et=y.q.filter(tt=>tt.h>1.7&&tt.r<.3&&Math.abs(tt.z-mn(ot[W],tt.u,tt.v))<.24).length;if(y.q.length>=3?et>=.72*y.q.length:U>.5*st&&et>=.6*y.q.length){y.auv=!0,y.lab=+W,V++;break}}}if(!V)break}if(bt.some(G=>G.auv||G.vide)){let G=Lx(bt,V=>V.int||V.auv);if(G){let V=cd(G);Ze(V)<0&&V.reverse();let y=_=>_.reduce((U,st,W)=>{let et=_[(W+1)%_.length],tt=Math.abs(st[0]-et[0]),X=Math.abs(st[1]-et[1]);return U+(Math.min(tt,X)>.35?Math.hypot(tt,X):0)},0);Ze(V)>.4*ht&&Ze(V)<1.8*ht&&y(V)<=y(b)+.3&&V.length<=b.length+2&&(vt=V)}}}let Gt=lt(vt);{J=ct(vt),xt(bt,ot),R=!1,J=J.filter(V=>!V.bas),L.clear(),J.forEach(V=>L.set(V.i*4096+V.j,V));let N=ot.map(()=>[]);for(let[V,y]of D)y!==f&&V.e<.3&&N[y].push(V);let G=ot.map((V,y)=>y).filter(V=>N[V].length>=8);if(G.length){let V=new Map(G.map((et,tt)=>[et,tt]));for(let[et,tt]of[...D])V.has(tt)?D.set(et,V.get(tt)):D.delete(et);let y=G.map(et=>({...ot[et]})),_=G.map(et=>{let tt=N[et],X=$o(tt);return k({...X?Dc(X,tt):ot[et],pts:tt})});for(let et=0;et<_.length;et++)for(let tt=et+1;tt<_.length;tt++){let X=_[et],$=_[tt];if(!X.cale||!$.cale)continue;let gt=Math.hypot(X.a,X.b),dt=Math.hypot($.a,$.b);if(gt>.1&&dt>.1&&Math.abs(gt-dt)<.07){let I=(gt*X.pts.length+dt*$.pts.length)/(X.pts.length+$.pts.length);for(let[nt,ft]of[[X,gt],[$,dt]])nt.a*=I/ft,nt.b*=I/ft,nt.c=Ji(nt.pts.map(pt=>pt.z-nt.a*pt.u-nt.b*pt.v))}}let U=vt===b?[]:[b],st=at(vt,Gt,_,U),W=at(vt,Gt,y,U);W.energie<st.energie*.97?(ot=y,bt=W.cells):(ot=_,bt=st.cells)}}bt.forEach(N=>{if(N.int){N.mur=vt===b||wn(N.c[0],N.c[1],b);return}if(!N.ext)return;let G=0,V={};for(let y of N.vo){let _=bt[y.o];_.int&&(V[_.lab]=(V[_.lab]||0)+y.L)}for(let y in V)V[y]>G&&(G=V[y],N.lab=+y)});for(let N=0;N<6;N++){let G=[];if(bt.forEach(V=>{if(!V.ext||V.int||V.lab>=0)return;let y=1e9,_=-1;for(let U of V.vo){let st=bt[U.o];if(!(st.ext||st.int)||st.lab<0)continue;let W=mn(ot[st.lab],...V.c);W<y&&(y=W,_=st.lab)}_>=0&&G.push([V,_])}),!G.length)break;for(let[V,y]of G)V.lab=y}let Ht=N=>N&&(N.int||N.ext)&&N.lab>=0&&!N.vide,kt={toit:[],mur:[]},ce=[],Zt=.2,Me=(N,G)=>mn(ot[N.lab],G[0],G[1]),fe=N=>[N[0],N[1],A(N[0],N[1])-.05];bt.forEach((N,G)=>{if(!Ht(N))return;let V=N.p.map(y=>[y[0],y[1],Me(N,y)]);for(let y=1;y<V.length-1;y++)tl(kt.toit,V[0],V[y],V[y+1]);if(!N.mur){let y=V.map(_=>[_[0],_[1],_[2]-Zt]).reverse();for(let _=1;_<y.length-1;_++)tl(kt.toit,y[0],y[_],y[_+1])}N.p.forEach((y,_)=>{let U=N.p[(_+1)%N.p.length],st=N.vo.find(gt=>gt.i===_),W=st&&Ht(bt[st.o])?bt[st.o]:null,et=Me(N,y),tt=Me(N,U);if(N.mur&&!(W&&W.mur)&&Tn(kt.mur,fe(y),fe(U),[U[0],U[1],tt-(W?.02:Zt)],[y[0],y[1],et-(W?.02:Zt)]),!W){Tn(kt.toit,[y[0],y[1],et-Zt],[U[0],U[1],tt-Zt],[U[0],U[1],tt],[y[0],y[1],et]),ce.push([y[0],y[1],et,U[0],U[1],tt]);return}if(W.lab===N.lab)return;let X=Me(W,y),$=Me(W,U);if(et>X+.04||tt>$+.04){let gt=(dt,I)=>N.mur?Math.min(dt,I):Math.max(Math.min(dt,I),dt-Zt);Tn(N.mur?kt.mur:kt.toit,[y[0],y[1],gt(et,X)],[U[0],U[1],gt(tt,$)],[U[0],U[1],tt],[y[0],y[1],et]),ce.push([y[0],y[1],et,U[0],U[1],tt])}else Math.abs(et-X)<.05&&Math.abs(tt-$)<.05&&G<st.o&&ce.push([y[0],y[1],et,U[0],U[1],tt])})});let Je=[];vt!==b&&vt.forEach((N,G)=>{let V=vt[(G+vt.length-1)%vt.length],y=vt[(G+1)%vt.length];if((N[0]-V[0])*(y[1]-N[1])-(N[1]-V[1])*(y[0]-N[0])<=0||Di(N[0],N[1],b)<.7||wn(N[0],N[1],b))return;let U=Math.hypot(V[0]-N[0],V[1]-N[1]),st=Math.hypot(y[0]-N[0],y[1]-N[1]),W=N[0]+.18*((V[0]-N[0])/U+(y[0]-N[0])/st),et=N[1]+.18*((V[1]-N[1])/U+(y[1]-N[1])/st),tt=bt.find(X=>Ht(X)&&H(X,W,et));tt&&(Lc(kt.mur,W,et,.24,.24,A(W,et)-.05,Me(tt,[W,et])-.1),Je.push({u:W,v:et,z:Me(tt,[W,et])-.1}))});let ee=[],We=(N,G)=>bt.find(V=>V.int&&H(V,N,G)),Ne=J.filter(N=>{let G=We(N.u,N.v);return G?(N.dz=N.z-mn(ot[G.lab],N.u,N.v),N.pan=G.lab,N.dz>.38&&N.dz<3&&Di(N.u,N.v,vt)>.25):!1}),Fe=new Set(Ne),z=new Map(Ne.map(N=>[N.i*4096+N.j,N]));for(let N of Ne){if(!Fe.has(N))continue;let G=[],V=[N];for(Fe.delete(N);V.length;){let W=V.pop();G.push(W);for(let et=-1;et<=1;et++)for(let tt=-1;tt<=1;tt++){let X=z.get((W.i+et)*4096+W.j+tt);X&&Fe.has(X)&&(Fe.delete(X),V.push(X))}}let y=G.map(W=>W.u),_=G.map(W=>W.v),U=Math.max(...y)-Math.min(...y)+.5,st=Math.max(..._)-Math.min(..._)+.5;if(G.length>=2&&G.length<=9&&U<=2.1&&st<=2.1){let W=y.reduce((X,$)=>X+$,0)/G.length,et=_.reduce((X,$)=>X+$,0)/G.length,tt=Math.max(...G.map(X=>X.z));ee.push({u:W,v:et,du:Math.max(.55,U-.55),dv:Math.max(.55,st-.55),z:tt,base:mn(ot[N.pan],W,et)-.6})}}ee.sort((N,G)=>G.z-G.base-N.z+N.base);for(let N=0;N<ee.length;N++)for(let G=ee.length-1;G>N;G--)Math.hypot(ee[N].u-ee[G].u,ee[N].v-ee[G].v)<2.2&&ee.splice(G,1);ee.splice(3);for(let N of ee)Lc(kt.mur,N.u,N.v,N.du,N.dv,N.base,N.z),Lc(kt.toit,N.u,N.v,N.du+.16,N.dv+.16,N.z,N.z+.12);let Ue=0,he=0,me=0;for(let N of J){let G=We(N.u,N.v);if(!G)continue;let V=Math.abs(N.z-mn(ot[G.lab],N.u,N.v));V<.25&&me++,V<.4&&(Ue++,he+=V*V)}let Mt=Math.max(...bt.filter(Ht).flatMap(N=>N.p.map(G=>Me(N,G))));{let N=new Map;bt.forEach((G,V)=>{Ht(G)&&N.set(V,N.size)}),bt.forEach(G=>{Ht(G)&&(G.nv=G.p.map((V,y)=>{let _=G.vo.find(U=>U.i===y);return _&&N.has(_.o)?N.get(_.o):-1}))})}return{T:kt,lignes:ce,mur:b,couv:vt,ext:Gt,poteaux:Je,cells:bt.filter(Ht),pans:ot,pts:J,cheminees:ee,recalage:u,theta:x,centre:[g,M],versUV:T,versXY:E,zmax:Mt,stats:{surface:Math.abs(Ze(vt)),hauteur:Mt-Ji(b.map(N=>A(...N))),pans:new Set(bt.filter(N=>N.int&&N.S>.05).map(N=>N.lab)).size,ecart:Math.sqrt(he/Math.max(1,Ue)),net:me/Math.max(1,J.length)}}}function ud({contours:i,voisins:t=[],mns:e,mnt:n,n:s,options:r}){let a=s*.5/2,o=[];for(let R=0;R<s*s;R+=97)n[R]>-500&&e[R]>-500&&o.push(n[R]);if(o.length<s*s/97*.7)throw new Error("hors-couverture");let l=new Float32Array(s*s),c=new Float32Array(s*s).fill(9);for(let R=0;R<s*s;R++)l[R]=e[R]>-500&&n[R]>-500?e[R]-n[R]:0;for(let R=1;R<s-1;R++)for(let D=1;D<s-1;D++){let P=0,H=0,at=0;for(let lt=-1;lt<=1;lt++)for(let _t=-1;_t<=1;_t++){let bt=e[(R+lt)*s+D+_t];P+=bt,H+=_t*bt,at+=lt*bt}P/=9,H/=6,at/=6;let xt=0;for(let lt=-1;lt<=1;lt++)for(let _t=-1;_t<=1;_t++)xt+=(e[(R+lt)*s+D+_t]-P-H*_t-at*lt)**2;c[R*s+D]=Math.sqrt(xt/9)}let h=(R,D)=>{let P=(R+a)/.5-.5,H=(a-D)/.5-.5;P=Math.max(0,Math.min(s-1.001,P)),H=Math.max(0,Math.min(s-1.001,H));let at=P|0,xt=H|0,lt=P-at,_t=H-xt;return(n[xt*s+at]*(1-lt)+n[xt*s+at+1]*lt)*(1-_t)+(n[(xt+1)*s+at]*(1-lt)+n[(xt+1)*s+at+1]*lt)*_t},f=(R,D)=>(h(R,D)*2+h(R+.6,D)+h(R-.6,D)+h(R,D+.6)+h(R,D-.6))/6,u=[];i.forEach((R,D)=>{try{u.push(Dx({contour:R,voisins:[...t,...i.filter((P,H)=>H!==D)],mns:e,mnt:n,n:s,H:l,rug:c,solXY:f,calage:D?u[0].recalage:null,options:r}))}catch(P){if(!D)throw P}});let d=u[0],x=R=>R===d?null:D=>{let[P,H]=R.versXY(D[0],D[1]);return d.versUV(P,H)},v=r?.marge??3.6,m=u.flatMap(R=>{let D=x(R);return R.ext.map(P=>D?D(P):P)}),g=a-1,M=Math.min(...m.map(R=>R[0]))-v,T=Math.max(...m.map(R=>R[0]))+v,E=Math.min(...m.map(R=>R[1]))-v,A=Math.max(...m.map(R=>R[1]))+v,b=Math.max(8,Math.round((T-M)/.6)),p=Math.max(8,Math.round((A-E)/.6)),w=[];for(let R=0;R<=p;R++)for(let D=0;D<=b;D++)w.push(f(...d.versXY(M+(T-M)*D/b,E+(A-E)*R/p)));let L=Math.min(...w),C=(R,D)=>f(...d.versXY(R,D))-L,B={toit:[],mur:[],sol:[],socle:[]},q=[];for(let R of u){let D=x(R);for(let P of["toit","mur"]){let H=R.T[P];for(let at=0;at<H.length;at+=3){let xt=D?D([H[at],H[at+1]]):[H[at],H[at+1]];B[P].push(xt[0],xt[1],H[at+2]-L)}}for(let P of R.lignes){let H=D?D([P[0],P[1]]):[P[0],P[1]],at=D?D([P[3],P[4]]):[P[3],P[4]];q.push([H[0],H[1],P[2]-L,at[0],at[1],P[5]-L])}}let F=(R,D)=>[M+(T-M)*R/b,E+(A-E)*D/p,w[D*(b+1)+R]-L],Z=-1.75,Q=R=>[R[0],R[1],Z];for(let R=0;R<p;R++)for(let D=0;D<b;D++)Tn(B.sol,F(D,R),F(D+1,R),F(D+1,R+1),F(D,R+1));for(let R=0;R<b;R++)Tn(B.socle,Q(F(R,0)),Q(F(R+1,0)),F(R+1,0),F(R,0)),Tn(B.socle,Q(F(R+1,p)),Q(F(R,p)),F(R,p),F(R+1,p));for(let R=0;R<p;R++)Tn(B.socle,Q(F(b,R)),Q(F(b,R+1)),F(b,R+1),F(b,R)),Tn(B.socle,Q(F(0,R+1)),Q(F(0,R)),F(0,R),F(0,R+1));let ct=[],J=[],ht=u.map(R=>{let D=x(R);return R.ext.map(P=>D?D(P):P)}),it=t.map(R=>R.map(D=>d.versUV(D[0]+d.recalage[0],D[1]+d.recalage[1])));for(let R=2;R<s-2;R++)for(let D=2;D<s-2;D++){let P=R*s+D,H=l[P];if(H<2.2||c[P]<.11)continue;let[at,xt]=d.versUV((D+.5)*.5-a,a-(R+.5)*.5);if(at<M+.9||at>T-.9||xt<E+.9||xt>A-.9||ht.some(_t=>wn(at,xt,_t)||Di(at,xt,_t)<.9)||it.some(_t=>wn(at,xt,_t)||Di(at,xt,_t)<.8))continue;let lt=!0;for(let _t=-1;_t<=1;_t++)for(let bt=-1;bt<=1;bt++)l[(R+_t)*s+D+bt]>H&&(lt=!1);lt&&J.push({u:at,v:xt,h:H})}J.sort((R,D)=>D.h-R.h);for(let R of J){if(ct.length>=9)break;let D=Math.min(1.7,.35+.19*R.h),P=Math.min(D,...ht.map(H=>Di(R.u,R.v,H)+.25),R.u-M,T-R.u,R.v-E,A-R.v);P<.45||ct.some(H=>Math.hypot(H.u-R.u,H.v-R.v)<H.r+P*.6)||ct.push({u:R.u,v:R.v,h:Math.min(R.h,9),r:P,z:C(R.u,R.v)})}let ot=[];for(let R=0;R<s;R++)for(let D=0;D<s;D++){let[P,H]=d.versUV((D+.5)*.5-a,a-(R+.5)*.5);P>M&&P<T&&H>E&&H<A&&ot.push(P,H,e[R*s+D]-L,ht.some(at=>wn(P,H,at))?1:0)}let k=Math.max(...u.map(R=>R.zmax))-L;return{T:B,lignes:q.flat(),nuage:ot,arbres:ct,zs:L,grille:{nu:b,nv:p,z:w.map(R=>R-L)},theta:d.theta,centre:d.centre,recalage:d.recalage,bornes:{U0:M,U1:T,V0:E,V1:A,zb:Z,zmax:k},stats:{surface:d.stats.surface,hauteur:d.stats.hauteur,pans:d.stats.pans,ecart:d.stats.ecart,net:d.stats.net,cheminees:d.cheminees.length},detail:u}}var Ns,fd,Nc=0,Us=new Map,pd=(i,t,e)=>setTimeout(()=>{try{t(ud(i))}catch(n){e(n)}},40),dd=()=>{fd=!0,Ns=null;let i=[...Us.values()];Us.clear();for(let[t,e,n]of i)pd(n,t,e)},Uc=i=>new Promise((t,e)=>{if(fd)return pd(i,t,e);try{Ns||(Ns=new Worker(URL.createObjectURL(new Blob([`(()=>{var ie=i=>()=>{i|=0,i=i+1831565813|0;let u=Math.imul(i^i>>>15,1|i);return u=u+Math.imul(u^u>>>7,61|u)^u,((u^u>>>14)>>>0)/4294967296},Vt=i=>{let u=[...i].sort((f,g)=>f-g);return u.length?u[u.length>>1]:0},rt=i=>{let u=0;for(let f=0;f<i.length;f++){let g=i[f],r=i[(f+1)%i.length];u+=g[0]*r[1]-r[0]*g[1]}return u/2},bt=(i,u,f)=>{let g=!1;for(let r=0,E=f.length-1;r<f.length;E=r++){let a=f[r],n=f[E];a[1]>u!=n[1]>u&&i<(n[0]-a[0])*(u-a[1])/(n[1]-a[1])+a[0]&&(g=!g)}return g},St=(i,u,f)=>{let g=1e9;for(let r=0;r<f.length;r++){let E=f[r],a=f[(r+1)%f.length],n=a[0]-E[0],m=a[1]-E[1],p=n*n+m*m||1e-9,b=Math.max(0,Math.min(1,((i-E[0])*n+(u-E[1])*m)/p));g=Math.min(g,Math.hypot(i-E[0]-b*n,u-E[1]-b*m))}return g};function be(i,u){let f=0,g=0,r=-1;for(let a=0;a<i.length;a++)for(let n=a+1;n<i.length;n++){let m=Math.hypot(i[a][0]-i[n][0],i[a][1]-i[n][1]);m>r&&(r=m,f=a,g=n)}let E=a=>{if(a.length<3)return a;let n=a[0],m=a[a.length-1],p=Math.hypot(m[0]-n[0],m[1]-n[1])||1e-9,b=0,x=0;for(let d=1;d<a.length-1;d++){let c=Math.abs((m[0]-n[0])*(n[1]-a[d][1])-(n[0]-a[d][0])*(m[1]-n[1]))/p;c>b&&(b=c,x=d)}return b>u?[...E(a.slice(0,x+1)).slice(0,-1),...E(a.slice(x))]:[n,m]};return[...E(i.slice(f,g+1)).slice(0,-1),...E([...i.slice(g),...i.slice(0,f+1)]).slice(0,-1)]}function Me(i){let u=0,f=0;for(let g=0;g<i.length;g++){let r=i[g],E=i[(g+1)%i.length],a=Math.hypot(E[0]-r[0],E[1]-r[1]),n=4*Math.atan2(E[1]-r[1],E[0]-r[0]);u+=a*a*Math.cos(n),f+=a*a*Math.sin(n)}return Math.atan2(f,u)/4}function fe(i){let u=be(i,.3);rt(u)<0&&u.reverse();let f=u.map((n,m)=>{let p=u[(m+1)%u.length],b=p[0]-n[0],x=p[1]-n[1],d=Math.hypot(b,x),c=Math.abs(Math.atan2(x,b))*180/Math.PI;return c<16||c>164?{t:"h",k:(n[1]+p[1])/2,L:d,a:n,b:p}:Math.abs(c-90)<16?{t:"v",k:(n[0]+p[0])/2,L:d,a:n,b:p}:{t:"o",L:d,a:n,b:p,n:[x/d,-b/d],c:(x*n[0]-b*n[1])/d}}).filter(n=>n.L>.05);for(let n=0;n<12;n++){let m=!1;for(let p=0;p<f.length&&f.length>4;p++){let b=f[(p+f.length-1)%f.length],x=f[p],d=f[(p+1)%f.length];if(x.L<.9&&x.t!=="o"&&b.t===d.t&&b.t!==x.t&&b.t!=="o"&&Math.abs(b.k-d.k)<.9){let c={...b,k:(b.k*b.L+d.k*d.L)/(b.L+d.L),L:b.L+d.L,b:d.b},X=f.indexOf(b);f[X]=c,f=f.filter(Y=>Y!==x&&Y!==d),m=!0;break}}if(!m){for(let p=0;p<f.length;p++){let b=f[p],x=f[(p+1)%f.length];if(b===x)break;if(b.t===x.t&&b.t!=="o"){if(Math.abs(b.k-x.k)<.45||f.length<5)f[p]={...b,k:(b.k*b.L+x.k*x.L)/(b.L+x.L),L:b.L+x.L,b:x.b},f=f.filter(d=>d!==x);else{let d=b.b;f.splice(p+1,0,{t:b.t==="h"?"v":"h",k:b.t==="h"?d[0]:d[1],L:Math.abs(b.k-x.k),a:d,b:d})}m=!0;break}}if(!m)break}}let g=n=>n.t==="h"?[0,1,n.k]:n.t==="v"?[1,0,n.k]:[n.n[0],n.n[1],n.c],r=[];for(let n=0;n<f.length;n++){let m=g(f[n]),p=g(f[(n+1)%f.length]),b=m[0]*p[1]-m[1]*p[0];if(Math.abs(b)<.05){r.push(f[n].b);continue}r.push([(m[2]*p[1]-m[1]*p[2])/b,(m[0]*p[2]-m[2]*p[0])/b])}let E=Math.abs(rt(r))/Math.abs(rt(u)),a=r.some(n=>St(n[0],n[1],u)>1.2);return r.length>=3&&E>.86&&E<1.16&&!a?r:u}function Gt(i){let u=0,f=0,g=0,r=0,E=0,a=0,n=0,m=0,p=0;for(let c of i)u++,f+=c.u,g+=c.v,r+=c.z;f/=u,g/=u,r/=u;for(let c of i){let X=c.u-f,Y=c.v-g,_=c.z-r;E+=X*X,a+=X*Y,n+=Y*Y,m+=X*_,p+=Y*_}let b=E*n-a*a;if(b<1e-6)return null;let x=(m*n-p*a)/b,d=(p*E-m*a)/b;return{a:x,b:d,c:r-x*f-d*g}}function Wt(i,u){let f=Math.hypot(i.a,i.b),g=0,r=0,E=0;for(let c of u)g+=c.u,r+=c.v,E+=c.z;let a=u.length;if(g/=a,r/=a,E/=a,f<.055)return{a:0,b:0,c:Vt(u.map(c=>c.z)),cale:1};let n=Math.atan2(i.b,i.a),m=Math.round(n/(Math.PI/2))*Math.PI/2;if(Math.abs(n-m)>14*Math.PI/180)return{...i,cale:0};let p=[Math.round(Math.cos(m)),Math.round(Math.sin(m))],b=0,x=0;for(let c of u){let X=(c.u-g)*p[0]+(c.v-r)*p[1];b+=X*X,x+=X*(c.z-E)}let d=b>1e-6?x/b:f;return{a:d*p[0],b:d*p[1],c:E-d*(g*p[0]+r*p[1]),cale:1}}var ht=(i,u,f)=>i.a*u+i.b*f+i.c;function me(i){let u=0,f=0;for(let n of i)u+=n.u,f+=n.v;u/=i.length,f/=i.length;let g=0,r=0,E=0;for(let n of i)g+=(n.u-u)**2,r+=(n.u-u)*(n.v-f),E+=(n.v-f)**2;g/=i.length,r/=i.length,E/=i.length;let a=(g+E)/2-Math.sqrt(((g-E)/2)**2+r*r);return Math.sqrt(Math.max(0,12*a))+.1}function ge(i,u,f=1){let g=ie(7),r=(x,d)=>x*4096+d,E=new Map;i.forEach(x=>E.set(r(x.i,x.j),x));let a=new Set(i),n=[],m=(x,d)=>{let c=.11+.1*Math.min(1,Math.hypot(x.a,x.b)),X=new Set([d]),Y=[d];for(;Y.length;){let _=Y.pop();for(let N=-1;N<=1;N++)for(let F=-1;F<=1;F++){let K=E.get(r(_.i+N,_.j+F));K&&a.has(K)&&!X.has(K)&&Math.abs(K.z-ht(x,K.u,K.v))<c&&(X.add(K),Y.push(K))}}return X},p=Math.max(9,Math.min(22,.025*u))*f,b=0;for(let x=0;x<14&&a.size>p;x++){let d=[...a],c=null;for(let N=0;N<260;N++){let F=d[g()*d.length|0],K=[];for(let Q=0;Q<14&&K.length<5;Q++){let ct=E.get(r(F.i+Math.round((g()-.5)*9),F.j+Math.round((g()-.5)*9)));ct&&a.has(ct)&&ct!==F&&K.push(ct)}if(K.length<4)continue;let O=Gt([F,...K]);if(!O||Math.hypot(O.a,O.b)>2.2)continue;let st=.1+.1*Math.hypot(O.a,O.b);if([F,...K].some(Q=>Math.abs(Q.z-ht(O,Q.u,Q.v))>st))continue;let T=m(O,F);(!c||T.size>c.C.size)&&(c={P:O,C:T,p:F})}if(!c||c.C.size<p)break;for(let N=0;N<4;N++){let F=[...c.C],K=Gt(F);if(!K)break;let O=Wt(K,F),st=null;for(let Q of c.C)if(Math.abs(Q.z-ht(O,Q.u,Q.v))<.08){st=Q;break}if(!st)break;let T=m(O,st);if(T.size<c.C.size*.75)break;c={P:O,C:T,p:st}}for(let N of c.C)a.delete(N);let X=[...c.C],Y=me(X),_=Math.hypot(c.P.a,c.P.b);if(Y<1.15||_>1.3&&(Y<1.35||X.length<14)||_>1.7&&(Y<1.9||X.length<30)){if(b++,b>8)break;x--;continue}n.push({...c.P,pts:X})}for(let x=0;x<n.length;x++)for(let d=n.length-1;d>x;d--){let c=n[x],X=n[d];if(Math.hypot(c.a-X.a,c.b-X.b)<.07&&Vt(X.pts.map(_=>Math.abs(_.z-ht(c,_.u,_.v))))<.16){let _=[...c.pts,...X.pts],N=Gt(_);N&&(n[x]={...Wt(N,_),pts:_},n.splice(d,1))}}for(let x=0;x<n.length;x++)for(let d=x+1;d<n.length;d++){let c=n[x],X=n[d];if(!c.cale||!X.cale)continue;let Y=Math.hypot(c.a,c.b),_=Math.hypot(X.a,X.b);if(Y>.1&&_>.1&&Math.abs(Y-_)<.07){let N=(Y*c.pts.length+_*X.pts.length)/(c.pts.length+X.pts.length);for(let[F,K]of[[c,Y],[X,_]])F.a*=N/K,F.b*=N/K,F.c=Vt(F.pts.map(O=>O.z-F.a*O.u-F.b*O.v))}}return n}function pe(i,u,f){let g=[],r=[];for(let E=0;E<i.length;E++){let a=i[E],n=i[(E+1)%i.length],m=u[0]*a[0]+u[1]*a[1]-f,p=u[0]*n[0]+u[1]*n[1]-f;if(m>=-1e-7&&g.push(a),m<=1e-7&&r.push(a),m>1e-7&&p<-1e-7||m<-1e-7&&p>1e-7){let b=m/(m-p),x=[a[0]+b*(n[0]-a[0]),a[1]+b*(n[1]-a[1])];g.push(x),r.push(x)}}return[g,r]}function ve(i,u){let f=i.length,g=i.map((r,E)=>{let a=i[(E+1)%f],n=Math.hypot(a[0]-r[0],a[1]-r[1])||1e-9,m=[(a[1]-r[1])/n,-(a[0]-r[0])/n];return[m[0],m[1],m[0]*r[0]+m[1]*r[1]+u[E]]});return i.map((r,E)=>{let a=g[(E+f-1)%f],n=g[E],m=a[0]*n[1]-a[1]*n[0];return Math.abs(m)<.05?[r[0]+n[0]*u[E],r[1]+n[1]*u[E]]:[(a[2]*n[1]-a[1]*n[2])/m,(a[0]*n[2]-a[2]*n[0])/m]})}var Nt=i=>Math.round(i[0]*1e3)+"|"+Math.round(i[1]*1e3);function de(i,u){let f=new Map,g=0;i.forEach((a,n)=>{if(!u(a))return;let m=rt(a.p)>0,p=a.p.map((b,x)=>{let d=a.vo.find(c=>c.i===x);return!d||!u(i[d.o])});a.p.forEach((b,x)=>{if(!p[x])return;let d=a.p[(x+1)%a.p.length],[c,X]=m?[b,d]:[d,b],Y=Nt(c);Nt(X)!==Y&&(f.has(Y)||f.set(Y,[]),f.get(Y).push([c,X]),g++)})});let r=null,E=0;for(;g>0;){let a=null;for(let[p,b]of f)if(b.length){a=p;break}if(!a)break;let n=[],m=a;for(let p=0;p<5e3;p++){let b=f.get(m);if(!b||!b.length)break;let[x,d]=b.pop();if(g--,n.push(x),m=Nt(d),m===a)break}n.length>2&&rt(n)>E&&(E=rt(n),r=n)}return r?r.filter((a,n)=>{let m=r[(n+r.length-1)%r.length],p=r[(n+1)%r.length];return Math.abs((a[0]-m[0])*(p[1]-a[1])-(a[1]-m[1])*(p[0]-a[0]))>1e-5*(1+Math.hypot(p[0]-m[0],p[1]-m[1]))}):null}var Ot=(i,u,f,g)=>i.push(u[0],u[1],u[2],f[0],f[1],f[2],g[0],g[1],g[2]),Mt=(i,u,f,g,r)=>{Ot(i,u,f,g),Ot(i,u,g,r)},Jt=(i,u,f,g,r,E,a)=>{let n=u-g/2,m=u+g/2,p=f-r/2,b=f+r/2;Mt(i,[n,p,E],[m,p,E],[m,p,a],[n,p,a]),Mt(i,[m,p,E],[m,b,E],[m,b,a],[m,p,a]),Mt(i,[m,b,E],[n,b,E],[n,b,a],[m,b,a]),Mt(i,[n,b,E],[n,p,E],[n,p,a],[n,b,a]),Mt(i,[n,p,a],[m,p,a],[m,b,a],[n,b,a])};function xe({contour:i,voisins:u,mns:f,mnt:g,n:r,H:E,rug:a,solXY:n,calage:m,options:p={}}){let b=r*.5/2,x=98,d=m;if(!d){let t=i.map(w=>w[0]),e=i.map(w=>w[1]),o=Math.min(...t)-5,l=Math.max(...t)+5,y=Math.min(...e)-5,q=Math.max(...e)+5,I=[];for(let w=0;w<r;w++)for(let A=0;A<r;A++){let P=(A+.5)*.5-b,ot=b-(w+.5)*.5,R=w*r+A;P>o&&P<l&&ot>y&&ot<q&&I.push([P,ot,E[R]<1.5?0:a[R]<.17?1:.35])}let j=-1e9;d=[0,0];let S=(w,A)=>u.some(P=>bt(w,A,P));for(let w=-3;w<=3;w+=.5)for(let A=-3;A<=3;A+=.5){let P=0,ot=0,R=0,gt=0;for(let[Et,$,Kt]of I){let ut=Et-w,yt=$-A,Bt=bt(ut,yt,i),Lt=St(ut,yt,i);Bt&&Lt>.3?(P+=Kt,ot++):!Bt&&Lt>.5&&Lt<1.7&&!S(ut,yt)&&(R+=Kt,gt++)}let ft=(ot?P/ot:0)-(gt?R/gt:0)-.012*Math.hypot(w,A)-.012*(w*w+A*A);ft>j&&(j=ft,d=[w,A])}}let c=i.map(t=>[t[0]+d[0],t[1]+d[1]]);rt(c)<0&&c.reverse();let X=Me(c),Y=Math.cos(X),_=Math.sin(X),N=(Math.min(...c.map(t=>t[0]))+Math.max(...c.map(t=>t[0])))/2,F=(Math.min(...c.map(t=>t[1]))+Math.max(...c.map(t=>t[1])))/2,K=(t,e)=>[(t-N)*Y+(e-F)*_,-(t-N)*_+(e-F)*Y],O=(t,e)=>[N+t*Y-e*_,F+t*_+e*Y],st=(t,e)=>n(...O(t,e)),T=fe(c.map(t=>K(t[0],t[1])));rt(T)<0&&T.reverse();let Q=u.map(t=>t.map(e=>K(e[0]+d[0],e[1]+d[1]))),ct=[],lt=new Map,Tt=T.map(t=>t[0]),kt=T.map(t=>t[1]),Xt=Math.min(...Tt)-1,J=Math.max(...Tt)+1,It=Math.min(...kt)-1,xt=Math.max(...kt)+1;for(let t=0;t<r;t++)for(let e=0;e<r;e++){let[o,l]=K((e+.5)*.5-b,b-(t+.5)*.5),y=t*r+e;o>Xt&&o<J&&l>It&&l<xt&&ct.push({i:e,j:t,u:o,v:l,z:f[y],h:E[y],bas:E[y]<1.3,r:a[y]})}let jt=t=>{let e=ct.filter(o=>bt(o.u,o.v,t)&&St(o.u,o.v,t)>(o.bas?.6:.3)&&(o.bas||o.h>1.7));return lt.clear(),e.forEach(o=>lt.set(o.i*4096+o.j,o)),e},nt=jt(T),qt=Math.abs(rt(T)),Rt=nt.filter(t=>!t.bas);if(Rt.length*.5*.5<.3*qt)throw new Error("batiment-absent");let W=ge(Rt,Rt.length,p.gros||1);W.length||(W=[{a:0,b:0,c:Vt(Rt.map(t=>t.z)),pts:Rt,cale:1}]);let Yt=t=>{let e=t.pts.map(o=>o.z).sort((o,l)=>o-l);return t.lo=e[e.length*.02|0],t.hi=e[e.length*.98|0],t};W.forEach(Yt);let s=nt.filter(t=>t.bas).length*.5*.5>3.5,M=new Map;W.forEach((t,e)=>t.pts.forEach(o=>M.set(o,e))),nt.forEach(t=>{t.bas&&M.set(t,x)}),(()=>{let t=nt.filter(e=>!M.has(e));for(let e=0;e<5;e++)for(let o of t){if(M.has(o))continue;let l=-1,y=.7;for(let q=-1;q<=1;q++)for(let I=-1;I<=1;I++){let j=lt.get((o.i+q)*4096+o.j+I);if(j&&M.has(j)){let S=M.get(j);if(S===x)continue;let w=Math.abs(o.z-ht(W[S],o.u,o.v));w<y&&(y=w,l=S)}}l>=0&&M.set(o,l)}})();let V=(t,e,o)=>{let l=0;for(let y=0;y<t.p.length;y++){let q=t.p[y],I=t.p[(y+1)%t.p.length],j=(I[0]-q[0])*(o-q[1])-(I[1]-q[1])*(e-q[0]);if(!(Math.abs(j)<1e-9)){if(!l)l=Math.sign(j);else if(Math.sign(j)!==l)return!1}}return!0},D=(t,e,o,l)=>{let y=[],q=(h,v,z,k=.12)=>{let L=Math.hypot(h,v);if(!(L<1e-9)){h/=L,v/=L,z/=L,(h<-1e-6||Math.abs(h)<1e-6&&v<0)&&(h=-h,v=-v,z=-z);for(let U of y)if(Math.abs(U[0]-h)+Math.abs(U[1]-v)<.02&&Math.abs(U[2]-z)<k)return;y.push([h,v,z])}};for(let h of[t,e,...l])h.forEach((v,z)=>{let k=h[(z+1)%h.length],L=k[0]-v[0],U=k[1]-v[1];Math.hypot(L,U)>.02&&q(U,-L,U*v[0]-L*v[1],.02)});let I=new Map;for(let h of nt)for(let[v,z]of[[1,0],[0,1]]){let k=lt.get((h.i+v)*4096+h.j+z);if(!k||!M.has(h)||!M.has(k))continue;let L=M.get(h),U=M.get(k);if(L===U)continue;let B=Math.min(L,U)*99+Math.max(L,U);I.has(B)||I.set(B,[]),I.get(B).push([(h.u+k.u)/2,(h.v+k.v)/2])}for(let[h,v]of I){if(v.length<3)continue;let z=v;if(h%99!==x){let k=o[h/99|0],L=o[h%99],U=k.a-L.a,B=k.b-L.b,tt=L.c-k.c,it=Math.hypot(U,B);if(it>.09){let pt=v.filter(Ct=>Math.abs(U*Ct[0]+B*Ct[1]-tt)/it<.9);pt.length>=Math.max(3,.25*v.length)&&(q(U,B,tt),z=v.filter(Ct=>!pt.includes(Ct)))}}for(let k=0;k<3&&z.length>=4;k++){let L=null;for(let B of[0,1])for(let tt of z){let it=z.filter(pt=>Math.abs(pt[B]-tt[B])<.55);(!L||it.length>L.pr.length)&&(L={ax:B,pr:it})}if(L.pr.length<4)break;let U=Vt(L.pr.map(B=>B[L.ax]));for(let B of y)if(Math.abs(B[L.ax])>.999&&Math.abs(B[2]-U)<.65){U=B[2];break}q(L.ax?0:1,L.ax?1:0,U),z=z.filter(B=>!L.pr.includes(B))}}let j=e.map(h=>h[0]),S=e.map(h=>h[1]),w=Math.min(...j)-.5,A=Math.max(...j)+.5,P=Math.min(...S)-.5,ot=Math.max(...S)+.5,R=[[[w,P],[A,P],[A,ot],[w,ot]]];for(let h of y){let v=[];for(let z of R){let[k,L]=pe(z,h,h[2]);k.length>2&&Math.abs(rt(k))>1e-4&&v.push(k),L.length>2&&Math.abs(rt(L))>1e-4&&v.push(L)}if(R=v,R.length>4e3)break}R=R.map(h=>{let v=[h.reduce((z,k)=>z+k[0],0)/h.length,h.reduce((z,k)=>z+k[1],0)/h.length];return{p:rt(h)<0?h.reverse():h,c:v,S:Math.abs(rt(h)),int:bt(v[0],v[1],t),ext:bt(v[0],v[1],e),lab:-1}});let gt=(h,v)=>Math.round((h[0]+v[0])*500)*1e6+Math.round((h[1]+v[1])*500),ft=new Map;R.forEach((h,v)=>h.p.forEach((z,k)=>{let L=gt(z,h.p[(k+1)%h.p.length]);ft.has(L)||ft.set(L,[]),ft.get(L).push(v)})),R.forEach((h,v)=>{h.vo=h.p.map((z,k)=>{let L=h.p[(k+1)%h.p.length],U=ft.get(gt(z,L)),B=U.length>1?U[0]===v?U[1]:U[0]:-1;return{i:k,o:B,a:z,b:L,L:Math.hypot(z[0]-L[0],z[1]-L[1])}}).filter(z=>z.o>=0)});let Et=o.length,$=Et+(s?1:0),Kt=h=>h===Et?x:h;R.forEach(h=>{h.cout=new Float64Array($),h.n=0,h.bb=[Math.min(...h.p.map(v=>v[0])),Math.max(...h.p.map(v=>v[0])),Math.min(...h.p.map(v=>v[1])),Math.max(...h.p.map(v=>v[1]))]});let ut=R.map((h,v)=>v).filter(h=>R[h].int);for(let h of nt)for(let v of ut){let z=R[v],k=z.bb;if(!(h.u<k[0]-.13||h.u>k[1]+.13||h.v<k[2]-.13||h.v>k[3]+.13)){for(let[L,U]of[[-.125,-.125],[.125,-.125],[-.125,.125],[.125,.125]])if(V(z,h.u+L,h.v+U)){z.n++;for(let B=0;B<$;B++)z.cout[B]+=(B===Et?h.bas?0:.55:h.bas?.55:Math.min(.55,Math.abs(h.z-ht(o[B],h.u,h.v))))/4}}}for(let h of ut){let v=R[h];o.forEach((z,k)=>{let L=0,U=.35+.95*Math.hypot(z.a,z.b);for(let tt of v.p){let it=ht(z,tt[0],tt[1]);L=Math.max(L,it-z.hi-U,z.lo-it-U)}L>0&&(v.cout[k]+=Math.min(2.5,L)*(.4+1.5*v.S));let B=1e9;for(let tt of z.pts)B=Math.min(B,Math.hypot(tt.u-v.c[0],tt.v-v.c[1]));B>1.6&&(v.cout[k]+=Math.min(3,B-1.6)*(.1+.16*v.S))})}let yt=ie(11),Bt=(h,v)=>h===Et?-9:ht(o[h],v[0],v[1]);R.forEach((h,v)=>h.vo.forEach(z=>{z.t=new Float64Array($*$);for(let k=0;k<$;k++)for(let L=0;L<$;L++)k!==L&&(z.t[k*$+L]=z.L*(.1+.42*(Math.min(1.3,Math.abs(Bt(k,z.a)-Bt(L,z.a)))+Math.min(1.3,Math.abs(Bt(k,z.b)-Bt(L,z.b))))))}));let Lt=(h,v)=>{let z=R[h],k=z.cout[v];for(let L of z.vo){let U=R[L.o];U.int&&(k+=L.t[v*$+U.lab])}return k};for(let h of ut){let v=1e18,z=R[h];for(let k=0;k<$;k++)z.cout[k]<v&&(v=z.cout[k],z.lab=k)}let ae=()=>{let h=0;for(let v of ut){let z=R[v];h+=z.cout[z.lab];for(let k of z.vo)R[k.o].int&&k.o>v&&(h+=k.t[z.lab*$+R[k.o].lab])}return h},re=()=>{for(let h=0;h<12;h++){let v=0;for(let k of ut){let L=R[k].lab,U=Lt(k,L);for(let B=0;B<$;B++){let tt=Lt(k,B);tt<U-1e-9&&(U=tt,L=B)}L!==R[k].lab&&(R[k].lab=L,v++)}let z=new Set;for(let k of ut){if(z.has(k))continue;let L=[],U=[k],B=R[k].lab;for(z.add(k);U.length;){let vt=U.pop();L.push(vt);for(let dt of R[vt].vo)R[dt.o].int&&!z.has(dt.o)&&R[dt.o].lab===B&&(z.add(dt.o),U.push(dt.o))}let tt=new Set(L),it=vt=>{let dt=0;for(let he of L){dt+=R[he].cout[vt];for(let _t of R[he].vo)R[_t.o].int&&!tt.has(_t.o)&&(dt+=_t.t[vt*$+R[_t.o].lab])}return dt},pt=B,Ct=it(B);for(let vt=0;vt<$;vt++){let dt=it(vt);dt<Ct-1e-9&&(Ct=dt,pt=vt)}if(pt!==B){for(let vt of L)R[vt].lab=pt;v++}}if(!v)break}};re();let le=R.map(h=>h.lab),Ht=ae();if($>1)for(let h=0;h<3;h++){let v=Math.min(26e3,ut.length*160);for(let k=0;k<v;k++){let L=1.6*Math.pow(.02,k/v),U=ut[yt()*ut.length|0],B=R[U],tt;if(yt()<.85){let pt=B.vo[yt()*B.vo.length|0];if(!pt||!R[pt.o].int)continue;tt=R[pt.o].lab}else tt=yt()*$|0;if(tt===B.lab)continue;let it=Lt(U,tt)-Lt(U,B.lab);(it<0||yt()<Math.exp(-it/L))&&(B.lab=tt)}re();let z=ae();z<Ht-1e-6&&(Ht=z,le=R.map(k=>k.lab))}return R.forEach((h,v)=>{h.lab=Kt(le[v]),h.int&&h.lab===x&&(h.int=!1,h.vide=!0),delete h.cout,h.vo.forEach(z=>{delete z.t})}),{cells:R,energie:Ht}},Z=(t,e)=>{M.clear();for(let o of nt){if(o.bas){M.set(o,x);continue}let l=t.find(y=>(y.int||y.auv)&&V(y,o.u,o.v));l&&(o.e=Math.abs(o.z-ht(e[l.lab],o.u,o.v)),M.set(o,l.lab))}},et=t=>ve(t,t.map((e,o)=>H(t)[o]?.03:p.debord??.34)),H=t=>t.map((e,o)=>{let l=t[(o+1)%t.length],y=Math.hypot(l[0]-e[0],l[1]-e[1])||1,q=(l[1]-e[1])/y,I=-(l[0]-e[0])/y,j=0;for(let S of[.2,.5,.8]){let w=e[0]+S*(l[0]-e[0])+q*.7,A=e[1]+S*(l[1]-e[1])+I*.7;Q.some(P=>bt(w,A,P))&&j++}return j>=2}),{cells:G}=D(T,et(T),W,[]),at=T;{let t=ct.filter(e=>!bt(e.u,e.v,T)&&!Q.some(o=>bt(e.u,e.v,o)));for(let e of G)if(!(e.int||e.vide)){if(e.c[0]<Xt+1||e.c[0]>J-1||e.c[1]<It+1||e.c[1]>xt-1){e.hors=!0;continue}e.q=t.filter(o=>o.u>e.bb[0]&&o.u<e.bb[1]&&o.v>e.bb[2]&&o.v<e.bb[3]&&V(e,o.u,o.v))}for(let e=0;e<30;e++){let o=0;for(let l of G){if(l.int||l.vide||l.hors||l.auv)continue;let y={},q=0,I=0;for(let j of l.vo){let S=G[j.o];I+=j.L,(S.int||S.auv)&&(y[S.lab]=(y[S.lab]||0)+j.L,q+=j.L)}if(q)for(let j of Object.keys(y).sort((S,w)=>y[w]-y[S])){let S=l.q.filter(w=>w.h>1.7&&w.r<.3&&Math.abs(w.z-ht(W[j],w.u,w.v))<.24).length;if(l.q.length>=3?S>=.72*l.q.length:q>.5*I&&S>=.6*l.q.length){l.auv=!0,l.lab=+j,o++;break}}}if(!o)break}if(G.some(e=>e.auv||e.vide)){let e=de(G,o=>o.int||o.auv);if(e){let o=fe(e);rt(o)<0&&o.reverse();let l=y=>y.reduce((q,I,j)=>{let S=y[(j+1)%y.length],w=Math.abs(I[0]-S[0]),A=Math.abs(I[1]-S[1]);return q+(Math.min(w,A)>.35?Math.hypot(w,A):0)},0);rt(o)>.4*qt&&rt(o)<1.8*qt&&l(o)<=l(T)+.3&&o.length<=T.length+2&&(at=o)}}}let Pt=et(at);{nt=jt(at),Z(G,W),s=!1,nt=nt.filter(o=>!o.bas),lt.clear(),nt.forEach(o=>lt.set(o.i*4096+o.j,o));let t=W.map(()=>[]);for(let[o,l]of M)l!==x&&o.e<.3&&t[l].push(o);let e=W.map((o,l)=>l).filter(o=>t[o].length>=8);if(e.length){let o=new Map(e.map((S,w)=>[S,w]));for(let[S,w]of[...M])o.has(w)?M.set(S,o.get(w)):M.delete(S);let l=e.map(S=>({...W[S]})),y=e.map(S=>{let w=t[S],A=Gt(w);return Yt({...A?Wt(A,w):W[S],pts:w})});for(let S=0;S<y.length;S++)for(let w=S+1;w<y.length;w++){let A=y[S],P=y[w];if(!A.cale||!P.cale)continue;let ot=Math.hypot(A.a,A.b),R=Math.hypot(P.a,P.b);if(ot>.1&&R>.1&&Math.abs(ot-R)<.07){let gt=(ot*A.pts.length+R*P.pts.length)/(A.pts.length+P.pts.length);for(let[ft,Et]of[[A,ot],[P,R]])ft.a*=gt/Et,ft.b*=gt/Et,ft.c=Vt(ft.pts.map($=>$.z-ft.a*$.u-ft.b*$.v))}}let q=at===T?[]:[T],I=D(at,Pt,y,q),j=D(at,Pt,l,q);j.energie<I.energie*.97?(W=l,G=j.cells):(W=y,G=I.cells)}}G.forEach(t=>{if(t.int){t.mur=at===T||bt(t.c[0],t.c[1],T);return}if(!t.ext)return;let e=0,o={};for(let l of t.vo){let y=G[l.o];y.int&&(o[y.lab]=(o[y.lab]||0)+l.L)}for(let l in o)o[l]>e&&(e=o[l],t.lab=+l)});for(let t=0;t<6;t++){let e=[];if(G.forEach(o=>{if(!o.ext||o.int||o.lab>=0)return;let l=1e9,y=-1;for(let q of o.vo){let I=G[q.o];if(!(I.ext||I.int)||I.lab<0)continue;let j=ht(W[I.lab],...o.c);j<l&&(l=j,y=I.lab)}y>=0&&e.push([o,y])}),!e.length)break;for(let[o,l]of e)o.lab=l}let At=t=>t&&(t.int||t.ext)&&t.lab>=0&&!t.vide,zt={toit:[],mur:[]},Ft=[],Ut=.2,wt=(t,e)=>ht(W[t.lab],e[0],e[1]),Zt=t=>[t[0],t[1],st(t[0],t[1])-.05];G.forEach((t,e)=>{if(!At(t))return;let o=t.p.map(l=>[l[0],l[1],wt(t,l)]);for(let l=1;l<o.length-1;l++)Ot(zt.toit,o[0],o[l],o[l+1]);if(!t.mur){let l=o.map(y=>[y[0],y[1],y[2]-Ut]).reverse();for(let y=1;y<l.length-1;y++)Ot(zt.toit,l[0],l[y],l[y+1])}t.p.forEach((l,y)=>{let q=t.p[(y+1)%t.p.length],I=t.vo.find(ot=>ot.i===y),j=I&&At(G[I.o])?G[I.o]:null,S=wt(t,l),w=wt(t,q);if(t.mur&&!(j&&j.mur)&&Mt(zt.mur,Zt(l),Zt(q),[q[0],q[1],w-(j?.02:Ut)],[l[0],l[1],S-(j?.02:Ut)]),!j){Mt(zt.toit,[l[0],l[1],S-Ut],[q[0],q[1],w-Ut],[q[0],q[1],w],[l[0],l[1],S]),Ft.push([l[0],l[1],S,q[0],q[1],w]);return}if(j.lab===t.lab)return;let A=wt(j,l),P=wt(j,q);if(S>A+.04||w>P+.04){let ot=(R,gt)=>t.mur?Math.min(R,gt):Math.max(Math.min(R,gt),R-Ut);Mt(t.mur?zt.mur:zt.toit,[l[0],l[1],ot(S,A)],[q[0],q[1],ot(w,P)],[q[0],q[1],w],[l[0],l[1],S]),Ft.push([l[0],l[1],S,q[0],q[1],w])}else Math.abs(S-A)<.05&&Math.abs(w-P)<.05&&e<I.o&&Ft.push([l[0],l[1],S,q[0],q[1],w])})});let $t=[];at!==T&&at.forEach((t,e)=>{let o=at[(e+at.length-1)%at.length],l=at[(e+1)%at.length];if((t[0]-o[0])*(l[1]-t[1])-(t[1]-o[1])*(l[0]-t[0])<=0||St(t[0],t[1],T)<.7||bt(t[0],t[1],T))return;let q=Math.hypot(o[0]-t[0],o[1]-t[1]),I=Math.hypot(l[0]-t[0],l[1]-t[1]),j=t[0]+.18*((o[0]-t[0])/q+(l[0]-t[0])/I),S=t[1]+.18*((o[1]-t[1])/q+(l[1]-t[1])/I),w=G.find(A=>At(A)&&V(A,j,S));w&&(Jt(zt.mur,j,S,.24,.24,st(j,S)-.05,wt(w,[j,S])-.1),$t.push({u:j,v:S,z:wt(w,[j,S])-.1}))});let mt=[],te=(t,e)=>G.find(o=>o.int&&V(o,t,e)),Qt=nt.filter(t=>{let e=te(t.u,t.v);return e?(t.dz=t.z-ht(W[e.lab],t.u,t.v),t.pan=e.lab,t.dz>.38&&t.dz<3&&St(t.u,t.v,at)>.25):!1}),Dt=new Set(Qt),ue=new Map(Qt.map(t=>[t.i*4096+t.j,t]));for(let t of Qt){if(!Dt.has(t))continue;let e=[],o=[t];for(Dt.delete(t);o.length;){let j=o.pop();e.push(j);for(let S=-1;S<=1;S++)for(let w=-1;w<=1;w++){let A=ue.get((j.i+S)*4096+j.j+w);A&&Dt.has(A)&&(Dt.delete(A),o.push(A))}}let l=e.map(j=>j.u),y=e.map(j=>j.v),q=Math.max(...l)-Math.min(...l)+.5,I=Math.max(...y)-Math.min(...y)+.5;if(e.length>=2&&e.length<=9&&q<=2.1&&I<=2.1){let j=l.reduce((A,P)=>A+P,0)/e.length,S=y.reduce((A,P)=>A+P,0)/e.length,w=Math.max(...e.map(A=>A.z));mt.push({u:j,v:S,du:Math.max(.55,q-.55),dv:Math.max(.55,I-.55),z:w,base:ht(W[t.pan],j,S)-.6})}}mt.sort((t,e)=>e.z-e.base-t.z+t.base);for(let t=0;t<mt.length;t++)for(let e=mt.length-1;e>t;e--)Math.hypot(mt[t].u-mt[e].u,mt[t].v-mt[e].v)<2.2&&mt.splice(e,1);mt.splice(3);for(let t of mt)Jt(zt.mur,t.u,t.v,t.du,t.dv,t.base,t.z),Jt(zt.toit,t.u,t.v,t.du+.16,t.dv+.16,t.z,t.z+.12);let ee=0,oe=0,ne=0;for(let t of nt){let e=te(t.u,t.v);if(!e)continue;let o=Math.abs(t.z-ht(W[e.lab],t.u,t.v));o<.25&&ne++,o<.4&&(ee++,oe+=o*o)}let se=Math.max(...G.filter(At).flatMap(t=>t.p.map(e=>wt(t,e))));{let t=new Map;G.forEach((e,o)=>{At(e)&&t.set(o,t.size)}),G.forEach(e=>{At(e)&&(e.nv=e.p.map((o,l)=>{let y=e.vo.find(q=>q.i===l);return y&&t.has(y.o)?t.get(y.o):-1}))})}return{T:zt,lignes:Ft,mur:T,couv:at,ext:Pt,poteaux:$t,cells:G.filter(At),pans:W,pts:nt,cheminees:mt,recalage:d,theta:X,centre:[N,F],versUV:K,versXY:O,zmax:se,stats:{surface:Math.abs(rt(at)),hauteur:se-Vt(T.map(t=>st(...t))),pans:new Set(G.filter(t=>t.int&&t.S>.05).map(t=>t.lab)).size,ecart:Math.sqrt(oe/Math.max(1,ee)),net:ne/Math.max(1,nt.length)}}}function ce({contours:i,voisins:u=[],mns:f,mnt:g,n:r,options:E}){let a=r*.5/2,n=[];for(let s=0;s<r*r;s+=97)g[s]>-500&&f[s]>-500&&n.push(g[s]);if(n.length<r*r/97*.7)throw new Error("hors-couverture");let m=new Float32Array(r*r),p=new Float32Array(r*r).fill(9);for(let s=0;s<r*r;s++)m[s]=f[s]>-500&&g[s]>-500?f[s]-g[s]:0;for(let s=1;s<r-1;s++)for(let M=1;M<r-1;M++){let C=0,V=0,D=0;for(let et=-1;et<=1;et++)for(let H=-1;H<=1;H++){let G=f[(s+et)*r+M+H];C+=G,V+=H*G,D+=et*G}C/=9,V/=6,D/=6;let Z=0;for(let et=-1;et<=1;et++)for(let H=-1;H<=1;H++)Z+=(f[(s+et)*r+M+H]-C-V*H-D*et)**2;p[s*r+M]=Math.sqrt(Z/9)}let b=(s,M)=>{let C=(s+a)/.5-.5,V=(a-M)/.5-.5;C=Math.max(0,Math.min(r-1.001,C)),V=Math.max(0,Math.min(r-1.001,V));let D=C|0,Z=V|0,et=C-D,H=V-Z;return(g[Z*r+D]*(1-et)+g[Z*r+D+1]*et)*(1-H)+(g[(Z+1)*r+D]*(1-et)+g[(Z+1)*r+D+1]*et)*H},x=(s,M)=>(b(s,M)*2+b(s+.6,M)+b(s-.6,M)+b(s,M+.6)+b(s,M-.6))/6,d=[];i.forEach((s,M)=>{try{d.push(xe({contour:s,voisins:[...u,...i.filter((C,V)=>V!==M)],mns:f,mnt:g,n:r,H:m,rug:p,solXY:x,calage:M?d[0].recalage:null,options:E}))}catch(C){if(!M)throw C}});let c=d[0],X=s=>s===c?null:M=>{let[C,V]=s.versXY(M[0],M[1]);return c.versUV(C,V)},Y=E?.marge??3.6,_=d.flatMap(s=>{let M=X(s);return s.ext.map(C=>M?M(C):C)}),N=a-1,F=Math.min(..._.map(s=>s[0]))-Y,K=Math.max(..._.map(s=>s[0]))+Y,O=Math.min(..._.map(s=>s[1]))-Y,st=Math.max(..._.map(s=>s[1]))+Y,T=Math.max(8,Math.round((K-F)/.6)),Q=Math.max(8,Math.round((st-O)/.6)),ct=[];for(let s=0;s<=Q;s++)for(let M=0;M<=T;M++)ct.push(x(...c.versXY(F+(K-F)*M/T,O+(st-O)*s/Q)));let lt=Math.min(...ct),Tt=(s,M)=>x(...c.versXY(s,M))-lt,kt={toit:[],mur:[],sol:[],socle:[]},Xt=[];for(let s of d){let M=X(s);for(let C of["toit","mur"]){let V=s.T[C];for(let D=0;D<V.length;D+=3){let Z=M?M([V[D],V[D+1]]):[V[D],V[D+1]];kt[C].push(Z[0],Z[1],V[D+2]-lt)}}for(let C of s.lignes){let V=M?M([C[0],C[1]]):[C[0],C[1]],D=M?M([C[3],C[4]]):[C[3],C[4]];Xt.push([V[0],V[1],C[2]-lt,D[0],D[1],C[5]-lt])}}let J=(s,M)=>[F+(K-F)*s/T,O+(st-O)*M/Q,ct[M*(T+1)+s]-lt],It=-1.75,xt=s=>[s[0],s[1],It];for(let s=0;s<Q;s++)for(let M=0;M<T;M++)Mt(kt.sol,J(M,s),J(M+1,s),J(M+1,s+1),J(M,s+1));for(let s=0;s<T;s++)Mt(kt.socle,xt(J(s,0)),xt(J(s+1,0)),J(s+1,0),J(s,0)),Mt(kt.socle,xt(J(s+1,Q)),xt(J(s,Q)),J(s,Q),J(s+1,Q));for(let s=0;s<Q;s++)Mt(kt.socle,xt(J(T,s)),xt(J(T,s+1)),J(T,s+1),J(T,s)),Mt(kt.socle,xt(J(0,s+1)),xt(J(0,s)),J(0,s),J(0,s+1));let jt=[],nt=[],qt=d.map(s=>{let M=X(s);return s.ext.map(C=>M?M(C):C)}),Rt=u.map(s=>s.map(M=>c.versUV(M[0]+c.recalage[0],M[1]+c.recalage[1])));for(let s=2;s<r-2;s++)for(let M=2;M<r-2;M++){let C=s*r+M,V=m[C];if(V<2.2||p[C]<.11)continue;let[D,Z]=c.versUV((M+.5)*.5-a,a-(s+.5)*.5);if(D<F+.9||D>K-.9||Z<O+.9||Z>st-.9||qt.some(H=>bt(D,Z,H)||St(D,Z,H)<.9)||Rt.some(H=>bt(D,Z,H)||St(D,Z,H)<.8))continue;let et=!0;for(let H=-1;H<=1;H++)for(let G=-1;G<=1;G++)m[(s+H)*r+M+G]>V&&(et=!1);et&&nt.push({u:D,v:Z,h:V})}nt.sort((s,M)=>M.h-s.h);for(let s of nt){if(jt.length>=9)break;let M=Math.min(1.7,.35+.19*s.h),C=Math.min(M,...qt.map(V=>St(s.u,s.v,V)+.25),s.u-F,K-s.u,s.v-O,st-s.v);C<.45||jt.some(V=>Math.hypot(V.u-s.u,V.v-s.v)<V.r+C*.6)||jt.push({u:s.u,v:s.v,h:Math.min(s.h,9),r:C,z:Tt(s.u,s.v)})}let W=[];for(let s=0;s<r;s++)for(let M=0;M<r;M++){let[C,V]=c.versUV((M+.5)*.5-a,a-(s+.5)*.5);C>F&&C<K&&V>O&&V<st&&W.push(C,V,f[s*r+M]-lt,qt.some(D=>bt(C,V,D))?1:0)}let Yt=Math.max(...d.map(s=>s.zmax))-lt;return{T:kt,lignes:Xt.flat(),nuage:W,arbres:jt,zs:lt,grille:{nu:T,nv:Q,z:ct.map(s=>s-lt)},theta:c.theta,centre:c.centre,recalage:c.recalage,bornes:{U0:F,U1:K,V0:O,V1:st,zb:It,zmax:Yt},stats:{surface:c.stats.surface,hauteur:c.stats.hauteur,pans:c.stats.pans,ecart:c.stats.ecart,net:c.stats.net,cheminees:c.cheminees.length},detail:d}}self.onmessage=i=>{let{id:u,o:f}=i.data;try{let g=ce(f);delete g.detail,self.postMessage({id:u,m:g})}catch(g){self.postMessage({id:u,err:g.message})}};})();
`],{type:"text/javascript"}))),Ns.onmessage=n=>{let{id:s,m:r,err:a}=n.data,o=Us.get(s);Us.delete(s),o&&(a?o[1](new Error(a)):o[0](r))},Ns.onerror=n=>{n.preventDefault?.(),dd()}),Us.set(++Nc,[t,e,i]),Ns.postMessage({id:Nc,o:i})}catch{Us.set(++Nc,[t,e,i]),dd()}});var Lr=()=>window.BICOQUETTE||{},md=i=>i==null?{nullValue:null}:typeof i=="string"?{stringValue:i}:typeof i=="boolean"?{booleanValue:i}:typeof i=="number"?Number.isInteger(i)?{integerValue:String(i)}:{doubleValue:i}:i.octets?{bytesValue:i.octets}:Array.isArray(i)?{arrayValue:{values:i.map(md)}}:{mapValue:{fields:gd(i)}},gd=i=>Object.fromEntries(Object.entries(i).filter(([,t])=>t!==void 0).map(([t,e])=>[t,md(e)])),xd=()=>!!(Lr().firebase?.projectId&&Lr().firebase?.apiKey),el=i=>Lr().paiement?.[i]||"",Fc=()=>Lr().email||"contact@bicoquette.fr",_d=(i="BQ")=>i+"-"+[...crypto.getRandomValues(new Uint8Array(10))].map(t=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[t%32]).join("");async function vd(i,t,e){let n=Lr().firebase,s=await fetch(`https://firestore.googleapis.com/v1/projects/${n.projectId}/databases/(default)/documents/${i}?documentId=${t}&key=${n.apiKey}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fields:gd(e)})});if(!s.ok)throw new Error("depot-"+s.status)}var Oc=(i,t)=>`mailto:${Fc()}?subject=${encodeURIComponent(i)}&body=${encodeURIComponent(t.filter(Boolean).join(`
`))}`,yd=(i,t)=>{try{t===void 0?localStorage.removeItem("bicoquette."+i):localStorage.setItem("bicoquette."+i,JSON.stringify(t))}catch{}};var zc=["youtube","instagram","facebook","tiktok","google","moteur","ia","reddit","film","site","direct"],Ux=()=>window.BICOQUETTE?.firebase||{projectId:"bicoquettefr",apiKey:"AIzaSyCNLG5JXiAK9MjKaXJzzL1UeS-Z3UYjLY4"},Fx=[[/(^|\.)(youtube\.com|youtu\.be)$|^com\.google\.android\.youtube$/,"youtube"],[/(^|\.)instagram\.com$|^com\.instagram\./,"instagram"],[/(^|\.)(facebook\.com|fb\.com|fb\.me|messenger\.com)$|^com\.facebook\./,"facebook"],[/(^|\.)tiktok\.com$|^com\.zhiliaoapp\./,"tiktok"],[/(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|claude\.ai|mistral\.ai)$|^(gemini\.google|copilot\.microsoft)\.com$/,"ia"],[/(^|\.)reddit\.com$|^com\.reddit\./,"reddit"],[/^((www|images|news|m)\.)?google\.[a-z]{2,3}(\.[a-z]{2})?$|^com\.google\.android\.googlequicksearchbox$/,"google"],[/(^|\.)(bing\.com|duckduckgo\.com|ecosia\.org|qwant\.com|yahoo\.com|yahoo\.fr|startpage\.com|yandex\.[a-z]+|search\.brave\.com|lilo\.org)$/,"moteur"]],Sd=i=>{try{return new URL(i)}catch{return null}},kc=i=>zc.includes(i)?i:"";function Ox(i,t,e){let n=Sd(i)?.hostname||"";return n&&(n===e||/(^|\.)(bicoquette\.fr|stripe\.com)$/.test(n))?"":/Instagram/.test(t)?"instagram":/\bFB(AN|AV|_IAB)\b/.test(t)?"facebook":/musical_ly|Bytedance|TikTok/i.test(t)?"tiktok":n?Fx.find(([s])=>s.test(n))?.[1]||"site":"direct"}var nl=new URL(location.href),Dr=nl.searchParams,bd=zc.find(i=>Dr.has(i))||"",Ed=kc(Dr.get("de")),Bc=Ox(document.referrer,navigator.userAgent,location.hostname),Gc=Ed||Bc&&bd||Bc||kc(Sd(document.referrer)?.searchParams.get("de"))||"direct",Bx=!Ed&&!!Bc;if(bd||Dr.has("de")){zc.forEach(i=>Dr.delete(i)),Dr.delete("de");try{history.replaceState(history.state,"",nl.pathname+nl.search+nl.hash)}catch{}}var wd=()=>Gc,zx=i=>{let t=new URL(i,location.href);return t.origin===location.origin&&t.searchParams.set("de",Gc),t.href};for(let i of["click","auxclick"])addEventListener(i,t=>{if(t.type==="auxclick"&&t.button!==1)return;let e=t.target.closest?.("a[href]");e&&e.origin===location.origin&&e.pathname!==location.pathname&&(e.href=zx(e.href))},!0);var kx=()=>{try{if(localStorage.getItem("bicoquette.atelier"))return!1}catch{}return/(^|\.)bicoquette\.fr$/.test(location.hostname)&&!navigator.webdriver&&!/(^|[^u])bot\b|crawl|spider|headless|lighthouse/i.test(navigator.userAgent)&&navigator.doNotTrack!=="1"&&!navigator.globalPrivacyControl},Md=new Set;function Ni(i,t=Gc){if(Md.has(i)||!kx())return;Md.add(i);let e=Ux(),n=`projects/${e.projectId}/databases/(default)/documents`,s=new Date().toLocaleDateString("sv-SE",{timeZone:"Europe/Paris"});fetch(`https://firestore.googleapis.com/v1/${n}:commit?key=${e.apiKey}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({writes:[{update:{name:`${n}/compteurs/${s}_${i}_${kc(t)||"direct"}`,fields:{}},updateMask:{fieldPaths:[]},updateTransforms:[{fieldPath:"n",increment:{integerValue:"1"}}]}]})}).catch(()=>{})}function Td(){if(!Bx||/reload|back_forward/.test(performance.getEntriesByType("navigation")[0]?.type))return;let i=()=>{document.visibilityState==="visible"&&(document.removeEventListener("visibilitychange",i),Ni("arrivee"))};document.addEventListener("visibilitychange",i);let t=()=>setTimeout(i,600);document.readyState==="complete"?t():addEventListener("load",t,{once:!0})}var rn={label:"Maison d\u2019enfance de Louis Pasteur, Arbois",x:910760,y:6648850,lat:46.90666,lon:5.76951,n:92,z0:270.841,id:"BATIMENT0000000314698849",contour:[[-9.6,3.7],[1.5,10.5],[2.1,9.2],[9.2,-6.4],[-.4,-10.5],[-2.9,-6.4],[-5.3,-2.4],[-6,-2.7]],voisins:[[[-.7,39.9],[-6.9,37.1],[-2.2,25.3],[1.8,27]],[[-21.9,18.2],[-23.6,20.1],[-16.7,24.6],[-19.5,28.4],[-19.9,29.1],[-11.1,34.3],[-4.9,24.2],[-15,14.7],[-18.7,19.6],[-21.3,17.4]],[[23,-20.6],[20.4,-12.8],[19.1,-2],[26.6,.6],[34,2.5],[34.2,1.7],[38.5,-15.5]],[[12.2,-18.5],[-2.6,-27.3],[-11.2,-32.3],[-10.9,-32.6],[-14.4,-34.8],[-16.8,-30.7],[-9.9,-24.9],[-4.5,-23.6],[-5.7,-20.4],[-.7,-18.2],[-3,-13.6],[9.8,-8.2],[12.2,-13.3],[10.2,-14.3]],[[-21.9,18.2],[-21.3,17.4],[-18.7,19.6],[-15,14.7],[-23.1,7.1],[-27.9,12.7]],[[-3,-13.6],[-15.2,-18.7],[-22.1,-22.4],[-19.5,-27.7],[-11.1,-22.4],[-5.7,-20.4],[-.7,-18.2]],[[-27.9,24],[-27.4,23.6],[-23.6,20.1],[-21.9,18.2],[-27.9,12.7],[-28.6,16.2],[-28.1,19.2],[-30.3,22]],[[.9,-33.7],[-.8,-30.7],[-2.6,-27.3],[12.2,-18.5],[15.4,-25.1]],[[-9.6,3.7],[-6,-2.7],[-5.3,-2.4],[-2.9,-6.4],[-5.2,-7.8],[-10.8,2.9]],[[38.5,-15.5],[23,-20.6],[25.6,-27.9],[40.2,-21.8]],[[18.2,-32.4],[5.8,-39.9],[2.9,-41.6],[-1.1,-34.8],[.9,-33.7],[15.4,-25.1]],[[-26.2,32],[-22.9,26.4],[-19.5,28.4],[-19.9,29.1],[-11.1,34.3],[-14.1,39.3]],[[-11.1,-11.2],[-9.7,-14.3],[-11.9,-15.3],[-13.4,-12.3]],[[-22.9,26.4],[-26.2,32],[-31.9,28.6],[-27.9,24],[-27.4,23.6]]],z:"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"};var il="data:image/webp;base64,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";var It=(i,t=document)=>t.querySelector(i),Wn=(i,t=document)=>[...t.querySelectorAll(i)];Td();var Vx={silhouette:19,portrait:49},Cd={silhouette:"19",portrait:"49"},Id={silhouette:"la Silhouette",portrait:"le Portrait"},Ad=(i,t=0)=>i.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),Wx=new Promise(i=>{for(let t of["scroll","pointerdown","keydown"])addEventListener(t,i,{once:!0,passive:!0})}),Vc=(i,t,e)=>{let n=!1,s=[],r=()=>{n||(n=!0,s.forEach(o=>o.disconnect()),t())},a=(o,l)=>{let c=new IntersectionObserver(h=>{h.some(f=>f.isIntersecting)&&l()},{rootMargin:o});s.push(c),c.observe(i)};a(e||"0px",r),e||a("500px",()=>Wx.then(r))},Pd=()=>{let i=It(".heros .scene"),t=It("#scene-heros");if(!i||It("img",i))return;let e=new Image(1600,864);e.alt="Maquette 3D d\u2019une maison de famille : toit de tuiles, volets bleus, balan\xE7oire dans le jardin",e.src=`images/maquette-3d-maison-familiale${i.clientWidth<620?"-mobile":""}.webp`,t.style.display="none",i.prepend(e)},Ld=(i="portrait")=>{let t=It("#duo .scene");t&&document.documentElement.classList.contains("sans3d")&&(t.style.background=`url(images/formule-${i}-1200.webp) center/contain no-repeat`)},sl=i=>{try{return i()}catch(t){let e=document.documentElement.classList;if(!e.contains("sans3d")){e.add("sans3d"),Pd();let n=It("#comment .scene");n&&(n.style.background="url(images/maquette-3d-silhouette-maison.webp) center/cover"),Ld()}return console.warn("3D indisponible",t),null}},Hc=i=>i>=900,Rd=()=>xi?Pd():sl(()=>new Xo(It("#scene-heros"),{decal:i=>Hc(i)?[-.232,-.02]:[0,-.035],dist:(i,t)=>Math.max(Hc(i)?52:44,(Hc(i)?48:25.5)/(.4617*i/t))}));document.fonts.ready.then(()=>"requestIdleCallback"in window?requestIdleCallback(Rd,{timeout:500}):setTimeout(Rd,80));var Xx,Dd=()=>Xx||=id(rn).then(i=>Uc({contours:[rn.contour],voisins:rn.voisins,...i,n:rn.n}));Vc(It("#comment"),async()=>{let i=sl(()=>new Yo(It("#scene-etapes"),{zoom:!1,berce:.12}));if(!i)return;let t,e;try{[t,e]=await Promise.all([Dd(),Zi(il)])}catch(a){console.warn(a);return}It("#comment").classList.add("vivant"),i.lat=rn.lat,i.lon=rn.lon,i.prepare(t,e,rn);let n=Wn("#comment li"),s=matchMedia("(max-width:900px)"),r=new IntersectionObserver(()=>{let a=innerHeight*(s.matches?.72:.55),o=0;n.forEach((l,c)=>{l.getBoundingClientRect().top<a&&(o=c)}),n.forEach((l,c)=>l.classList.toggle("la",c===o)),i.etape(o)},{threshold:[...Array(21)].map((a,o)=>o/20)});n.forEach(a=>r.observe(a))});var Fs,qx="portrait",Nd=!1,Bs=(i,t)=>{t&&(Nd=!0),qx=i,Wn("#duo article").forEach(e=>e.classList.toggle("actif",e.dataset.formule===i)),Wn("[data-voir]").forEach(e=>e.setAttribute("aria-pressed",e.dataset.voir===i)),Fs?.choisit(i==="portrait"),Ld(i)};Vc(It("#duo"),()=>{Fs=sl(()=>new qo(It("#scene-formules"),{dist:(i,t)=>Math.max(39,(i<640?29:25.2)/(.4617*i/t)),decal:()=>[0,.03]})),!(!Fs||sn)&&(Fs.but=0,Fs.dt=0,Fs.m.detaille(0),Bs("silhouette"),Vc(It("#scene-formules"),()=>setTimeout(()=>{Nd||Bs("portrait")},1500),"-35% 0px"))});Wn("[data-voir]").forEach(i=>i.addEventListener("click",()=>Bs(i.dataset.voir,!0)));Wn("#duo article").forEach(i=>{i.addEventListener("click",t=>{t.target.closest("button")||Bs(i.dataset.formule,!0)}),i.addEventListener("focusin",()=>Bs(i.dataset.formule,!0)),matchMedia("(hover:hover)").matches&&i.addEventListener("pointerenter",()=>Bs(i.dataset.formule,!0))});var le={sec:It("#apercu"),titre:It("#t-apercu"),etat:It("#etat"),faits:It("#faits"),note:It("#note"),suite:It("#suite"),choix:It("#choix"),mot:It("#mot")},Pe,ri,xe=null,Ln=0,Yx={"hors-couverture":"Le relev\xE9 laser de l\u2019IGN n\u2019est pas encore publi\xE9 pour cette commune. Il avance chaque mois : r\xE9essayez un peu plus tard.","batiment-absent":"Le laser ne voit pas de toit ici. La maison est peut-\xEAtre plus r\xE9cente que le relev\xE9, ou cach\xE9e par des arbres. Touchez un autre b\xE2timent sur la photo.",grand:"Ce b\xE2timent est trop grand pour l\u2019aper\xE7u automatique. \xC9crivez-nous, nous regarderons ensemble.",outremer:"Bicoquette couvre la m\xE9tropole et la Corse. L\u2019outre-mer viendra plus tard.",vide:"Aucun b\xE2timent \xE0 cet endroit. Faites glisser la photo jusqu\u2019\xE0 la maison."},Qi=i=>{le.etat.textContent=i||""},Ud=i=>new Promise(t=>setTimeout(t,i));function Fd(i){le.sec.hidden=!1,le.titre.textContent=i,le.faits.hidden=le.note.hidden=le.suite.hidden=It("#lumiere").hidden=It("#zoom3d").hidden=It("#couleurs").hidden=!0,Pe||=sl(()=>new Ds(It("#scene-apercu"))),ri||(ri=new Qo(It("#carte"),t=>{xe.reperes=Cc(t),Bd(t)}),It("#plusieurs").addEventListener("change",t=>{ri.plusieurs=t.target.checked})),le.sec.scrollIntoView({behavior:sn?"auto":"smooth",block:"start"})}function Nr(i){Ni("rate");let t=Yx[i]||"Les donn\xE9es de l\u2019IGN n\u2019arrivent pas. V\xE9rifiez votre connexion, puis r\xE9essayez.";Qi(""),le.note.textContent=t,le.note.hidden=!1,le.faits.hidden=le.suite.hidden=!0,Pe&&(Pe.vide(),Pe.dessine()),i!=="hors-couverture"&&i!=="outremer"&&Od("Choisissez la maison sur la photo")}var Od=i=>{It("#choix-t").textContent=i,le.choix.open=!0};async function Wc(i){let t=++Ln;if(xe={...i},Fd(i.label||"Votre maison"),/^97/.test(i.cp||""))return Nr("outremer");Qi("Recherche de la maison\u2026");let e=!i.type||i.type==="housenumber",n;try{n=await(le.choix.open=!e,ri.B=new Map,ri.sel=new Set,ri.vers(i.x,i.y,e?32:60))}catch{t===Ln&&Nr("reseau");return}if(t!==Ln)return;if(!e){Qi(""),Od("Touchez la maison sur la photo"),le.note.textContent="L\u2019adresse n\u2019a pas de num\xE9ro : touchez la bonne maison sur la photo, juste en dessous.",le.note.hidden=!1,Zi(Pr(i.x,i.y,60,900)).then(a=>{t===Ln&&Pe?.attente(a,240,!0)}).catch(()=>{});return}It("#choix-t").textContent="Ce n\u2019est pas la bonne maison ?";let s=n?.length?ad(n,i.x,i.y):null;if(!s||s.s>45)return Nr("vide");let r=[s.b,...ld(n,i,s.b)];ri.sel=new Set(r.map(a=>a.id)),ri.dessine(),r.length>1&&(xe.reperes=Cc(r)),Bd(r)}async function Bd(i){let t=++Ln;le.note.hidden=!0;let e=i.flatMap(u=>u.ring),n=e.map(u=>u[0]),s=e.map(u=>u[1]),r=Math.max(Math.max(...n)-Math.min(...n),Math.max(...s)-Math.min(...s));if(r>78)return Nr("grand");let a=Math.round((Math.max(...n)+Math.min(...n))/2),o=Math.round((Math.max(...s)+Math.min(...s))/2),l=Math.min(200,Math.max(96,4*Math.ceil((r+22)/2))),c=l/4,h=u=>u.map(d=>[d[0]-a,d[1]-o]);Qi("Lecture du relev\xE9 laser\u2026"),le.suite.hidden=le.faits.hidden=It("#lumiere").hidden=It("#zoom3d").hidden=It("#couleurs").hidden=!0;let f=performance.now();Zi(Pr(a,o,c,768)).then(u=>{t===Ln&&!le.suite.dataset.ok&&Pe?.attente(u,l)}).catch(()=>{}),delete le.suite.dataset.ok;try{let u=[...ri.B.values()].filter(v=>!i.includes(v)&&v.ring.some(m=>Math.abs(m[0]-a)<c+6&&Math.abs(m[1]-o)<c+6)).map(v=>h(v.ring)),d=await nd(a,o,l);if(t!==Ln)return;Qi("Montage de la maquette\u2026");let x=await Uc({contours:i.map(v=>h(v.ring)),voisins:u,...d,n:l});if(await Ud(Math.max(0,1500-(performance.now()-f))),t!==Ln)return;xe.x=a,xe.y=o,xe.bat=i.map(v=>v.id),xe.contours=i.map(v=>h(v.ring)),zd(x)}catch(u){t===Ln&&Nr(u.message)}}function zd(i){xe.exemple||Ni("apercu"),le.suite.dataset.ok=1,Qi(""),xe.m=i,Xc();let t=i.stats;xe.stats={pans:t.pans,hauteur:Math.round(t.hauteur*10)/10,surface:Math.round(t.surface),net:Math.round(t.net*100)},Pe&&(Pe.lat=xe.lat,Pe.lon=xe.lon,Pe.montre(i,le.mot.value.trim()||"bicoquette.fr"),It("#lumiere").hidden=It("#zoom3d").hidden=It("#couleurs").hidden=!1),le.faits.innerHTML=[[Ad(t.hauteur,1)+" m","du sol au fa\xEEtage"],[Ad(t.surface)+" m\xB2","sous le toit"],[t.pans,t.pans>1?"pans de toit":"pan de toit"]].map(([n,s])=>`<li><b>${n}</b>${s}</li>`).join(""),le.faits.hidden=le.suite.hidden=!1;let e=t.net<.8;if(le.note.hidden=!e,e&&(le.note.textContent="Votre toit est complexe : cet aper\xE7u en simplifie une partie. Le Portrait la reprend d\u2019apr\xE8s vos photos."),xe.lon){let n=xe.reperes||`${xe.lon.toFixed(6)},${xe.lat.toFixed(6)}`;It("#b-ciel").href=`voir-ma-maison-vue-du-ciel.html#lieu=${n.split(";")[0]},95,1950`,It("#b-toit").href=`calculer-surface-toiture.html#maison=${n}`;try{history.replaceState(null,"",`#maison=${n}`)}catch{}}}async function Zx(){let i=++Ln;xe={label:rn.label,x:rn.x,y:rn.y,contours:[rn.contour],exemple:!0,lat:rn.lat,lon:rn.lon},Fd("La maison d\u2019enfance de Louis Pasteur, \xE0 Arbois"),le.choix.open=!1,It("#choix-t").textContent="Voir la photo a\xE9rienne",ri.fixe(rn,il),Qi("Lecture du relev\xE9 laser\u2026");let[t,e]=await Promise.all([Dd(),Zi(il)]);i===Ln&&(Pe?.attente(e,rn.n),await Ud(sn?0:1700),i===Ln&&(xe.lon0=xe.lon,zd(t)))}It("[data-exemple]").addEventListener("click",Zx);Wn("[data-chercheur]").forEach(i=>Ic(i,t=>Wc(t)));le.mot.addEventListener("input",()=>Pe?.ecrit(le.mot.value.trim()||"bicoquette.fr"));It("#heure").addEventListener("input",i=>{let t=+i.target.value,e=Math.round(t%1*60);It("#heure-v").textContent=`${Math.floor(t)} h${e?" "+String(e).padStart(2,"0"):""}`,Pe?.heure(t)});Wn("#zoom3d button").forEach(i=>i.addEventListener("click",()=>{Pe&&(Pe.zv=Math.max(.45,Math.min(1.7,Pe.zv*i.dataset.pas)),Pe.lance())}));{let i=It("#couleurs"),t=e=>{Pe?.colore(e),i.setAttribute("aria-pressed",e)};i.addEventListener("pointerdown",e=>{i.setPointerCapture(e.pointerId),t(!0)});for(let e of["pointerup","pointercancel","blur"])i.addEventListener(e,()=>t(!1));i.addEventListener("contextmenu",e=>e.preventDefault()),i.addEventListener("keydown",e=>{(e.key===" "||e.key==="Enter")&&(e.preventDefault(),t(!0))}),i.addEventListener("keyup",()=>t(!1))}It("#b-image").addEventListener("click",()=>{Pe&&Pe.image().toBlob(async i=>{let t=new File([i],"ma-maison-bicoquette.jpg",{type:"image/jpeg"});if(matchMedia("(pointer:coarse)").matches&&navigator.canShare?.({files:[t]}))try{await navigator.share({files:[t]});return}catch(n){if(n.name==="AbortError")return}let e=document.createElement("a");e.href=URL.createObjectURL(i),e.download=t.name,e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),4e3)},"image/jpeg",.92)});It("#b-lien").addEventListener("click",async i=>{let t=i.currentTarget,e=location.href;try{await navigator.clipboard.writeText(e),t.textContent="Lien copi\xE9"}catch{prompt("Le lien de cette maison :",e)}setTimeout(()=>{t.textContent="Copier le lien"},2200)});{let i=od(location.hash),t=/^#adresse=(.+)$/.exec(location.hash);if(i){let[[e,n],...s]=i,[r,a]=jo(e,n);$u(e,n).then(o=>Wc({label:o||"La maison qu\u2019on vous a envoy\xE9e",x:r,y:a,lon:e,lat:n,plus:s}))}else if(t){let e=decodeURIComponent(t[1]);It("#a1").value=e,Ko(e).then(n=>n[0]&&Wc(n[0])).catch(()=>{})}}var Jx={ici:"Ici, vue du ciel",meme:"La m\xEAme vue, aujourd\u2019hui",auj:"Aujourd\u2019hui",laser:"Mesur\xE9e au laser, par avion",voici:"La voici en 3D",en3d:"en 3D",votre:"Et la v\xF4tre ?",gratuit:"L\u2019aper\xE7u est gratuit.",source:"Photos a\xE9riennes et relev\xE9 laser : IGN",site:"bicoquette.fr"},ye={zone:It("#petit-film"),b:It("#b-film"),cours:It("#film-cours"),pret:It("#film-pret"),p:It("#film-p"),t:It("#film-t"),dit:It("#film-dit"),v:It("#film-pret video")},Ur=null,Ki="";function Xc(){Ur?.abort(),Ur=null,Ki&&(ye.v.removeAttribute("src"),ye.v.load(),URL.revokeObjectURL(Ki),Ki=""),ye.zone.hidden=!Pe,ye.b.hidden=!1,ye.b.textContent="Cr\xE9er le film",ye.cours.hidden=ye.pret.hidden=ye.dit.hidden=!0}It("#film-stop").addEventListener("click",Xc);le.mot.addEventListener("input",()=>{Ki&&(ye.b.hidden=!1,ye.b.textContent="Refaire le film avec ce texte")});ye.b.addEventListener("click",async()=>{Xc();let i=Ur=new AbortController,t=xe;ye.b.hidden=ye.dit.hidden=ye.pret.hidden=!0,ye.cours.hidden=!1,ye.p.value=0,ye.t.textContent="Recherche des photos\u2026",Pe?.sommeil();try{let{filme:e}=await import(new URL(ye.zone.dataset.js,document.baseURI).href),[n,s]=t.m.recalage||[0,0],r=await e({THREE:{Texture:Be,Mesh:_e,PlaneGeometry:en,MeshBasicMaterial:Pn,SRGBColorSpace:De},Apercu:Ds,m:t.m,x:t.x,y:t.y,lat:t.lat,lon:t.lon,contours:t.contours.map(c=>c.map(h=>[h[0]+n,h[1]+s])),mot:le.mot.value.trim(),T:Jx,leger:xi},{signal:i.signal,suivi:c=>{ye.p.value=c,ye.t.textContent=`Fabrication : ${Math.round(c*100)} %`}});if(i.signal.aborted||t!==xe)return;t.exemple||Ni("film");let a=new File([r.blob],`ma-maison-bicoquette.${r.ext}`,{type:r.blob.type});Ki=URL.createObjectURL(a),ye.v.src=Ki,ye.cours.hidden=!0,ye.pret.hidden=!1,ye.v.play().catch(()=>{}),It("#film-ok").onclick=()=>{let c=document.createElement("a");c.href=Ki,c.download=a.name,c.click()};let o=It("#film-envoi"),l=(()=>{try{return matchMedia("(pointer:coarse)").matches&&!!navigator.canShare?.({files:[a]})}catch{return!1}})();o.hidden=!l,o.onclick=()=>navigator.share({files:[a],text:"La maison vue du ciel, hier et aujourd\u2019hui, puis en 3D. Fait gratuitement sur https://bicoquette.fr/?film"}).catch(()=>{})}catch(e){if(i.signal.aborted)return;console.warn(e),ye.cours.hidden=!0,ye.b.hidden=!1,ye.b.textContent="R\xE9essayer",ye.dit.hidden=!1,ye.dit.textContent=e.message==="video-impossible"?"Ce navigateur ne sait pas fabriquer la vid\xE9o. Ouvrez la page dans Chrome, Safari ou Edge, \xE0 jour.":"Le film n\u2019a pas pu \xEAtre fabriqu\xE9. V\xE9rifiez votre connexion, puis r\xE9essayez."}finally{(Ur===i||!Ur)&&Pe?.reveil()}});var _i=It("#commande"),ai=It("#f-com"),Os=It(".err",ai),ji=null,Kx=Ic(Object.assign(It("#com-adresse"),{}),i=>{ji={label:i.label,x:i.x,y:i.y}}),kd=()=>ai.elements.formule.value,qc=()=>{let i=kd(),t=!!el(i);Wn("[data-si]",ai).forEach(e=>{e.hidden=e.dataset.si==="vente"!==t}),It("#g-facade").hidden=It("#g-toit").hidden=i==="portrait",It("#g-photos").hidden=i!=="portrait",It("#b-com").textContent=t?`Commander et payer ${Cd[i]} \u20AC`:`Pr\xE9commander ${Id[i]}`};Wn('a[href*="#exemple"]').forEach(i=>i.addEventListener("click",()=>Ni("exemple")));Wn("[data-commande]").forEach(i=>i.addEventListener("click",()=>{Ni("formule"),ai.elements.formule.value=i.dataset.commande,xe?.stats&&!xe.exemple&&(ji={label:xe.label,x:xe.x,y:xe.y,bat:xe.bat,stats:xe.stats},Kx.pose({label:xe.label}),It("#a3").value=xe.label),le.mot.value&&(ai.elements.mot.value=le.mot.value),Os.textContent="",ai.hidden=!1,It(".fait",_i).hidden=!0,qc(),_i.showModal(),_i.scrollTop=0,(It("#a3").value?It("#mail"):It("#a3")).focus({preventScroll:!0})}));ai.addEventListener("change",qc);Wn(".fermer",_i).forEach(i=>i.addEventListener("click",()=>_i.close()));_i.addEventListener("pointerdown",i=>{i.target===_i&&_i.close()});It("#a3").addEventListener("input",()=>{ji&&It("#a3").value!==ji.label&&(ji=null)});ai.addEventListener("submit",async i=>{i.preventDefault(),Os.textContent="";let t=ai.elements,e=kd(),n=!!el(e),s=t.email.value.trim(),r=It("#a3").value.trim(),a=(d,x)=>{Os.textContent=d,x.focus()};if(t.site.value)return;if(r.length<6)return a("Indiquez l\u2019adresse de la maison.",It("#a3"));if(!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(s))return a("V\xE9rifiez votre e-mail : c\u2019est l\xE0 que nous envoyons la maquette.",t.email);if(n&&!t.cgv.checked)return a("Cochez l\u2019accord sur les conditions de vente pour continuer.",t.cgv);if(n&&!t.renonce.checked)return a("Cochez la demande de fabrication imm\xE9diate pour continuer.",t.renonce);let o=_d(),l=ji?.label===r?ji:null,c={formule:e,prix:Vx[e],statut:n?"a-payer":"precommande",email:s,adresse:r,x:l?.x,y:l?.y,batiments:l?.bat||[],pans:l?.stats?.pans,hauteur:l?.stats?.hauteur,surface:l?.stats?.surface,nettete:l?.stats?.net,facade:e==="silhouette"?t.facade.value:"",toit:e==="silhouette"?t.toit.value:"",mot:t.mot.value.trim(),remarque:t.remarque.value.trim(),cgv:n&&t.cgv.checked,renonce:n&&t.renonce.checked,le:new Date().toISOString()},h=It("#b-com"),f=h.textContent,u=[`Commande ${o}`,`Formule : ${Id[e]} (${Cd[e]} \u20AC)`,`Maison : ${r}`,c.batiments.length&&`B\xE2timents : ${c.batiments.join(", ")}`,l&&`Position (Lambert 93) : ${Math.round(l.x)}, ${Math.round(l.y)}`,`E-mail : ${s}`,c.facade&&`Fa\xE7ades : ${c.facade}`,c.toit&&`Toit : ${c.toit}`,c.mot&&`Socle : ${c.mot}`,c.remarque&&`Remarque : ${c.remarque}`];if(!xd())return location.href=Oc(`Bicoquette, ${n?"commande":"pr\xE9commande"} ${o}`,u),jx("Il reste un geste","Votre messagerie vient de s\u2019ouvrir avec la commande d\xE9j\xE0 \xE9crite : envoyez ce message et nous vous r\xE9pondons. Rien ne s\u2019ouvre ? \xC9crivez \xE0 "+Fc()+".");h.disabled=!0,h.textContent="Un instant\u2026",n&&Ni("depart");try{await vd("commandes",o,c)}catch{h.disabled=!1,h.textContent=f,Os.innerHTML="",Os.append("La commande n\u2019est pas partie. R\xE9essayez, ou ");let d=document.createElement("a");d.href=Oc(`Bicoquette, commande ${o}`,u),d.textContent="envoyez-la par e-mail",Os.append(d,".");return}if(h.disabled=!1,h.textContent=f,yd("commande",{id:o,formule:e,email:s,adresse:r,vente:n,origine:wd()}),n){let d=new URL(el(e));d.searchParams.set("prefilled_email",s),d.searchParams.set("client_reference_id",o),d.searchParams.set("locale","fr"),location.href=d.href;return}location.href="merci.html"});function jx(i,t){ai.hidden=!0;let e=It(".fait",_i);e.hidden=!1,It("#fait-t").textContent=i,It("#fait-p").textContent=t,It("#fait-t").focus()}qc();})();
